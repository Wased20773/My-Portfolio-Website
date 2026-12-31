// Where terminal cmd output lives

import { Fragment } from "react";
import { commands, withCode, type CommandTypes } from "@/lib/commands";
import { formatDate, projectDates } from "@/lib/dates";
import RichText from "@/themes/shared/RichText";
import type { Directory, FileNode, Output } from "@/data/type";
import type { Nav } from "./OutputScreen";

export default function RightPanel({
  output,
  nav,
}: {
  output: Output;
  nav: Nav;
}) {
  if (!output) return null;

  switch (output.kind) {
    case "error":
      return <p className="font-mono text-danger">{output.message}</p>;

    case "help":
      return <HelpView cmd={output.cmds} />;

    case "ls":
      return <Listing dir={output.dir} nav={nav} />;

    case "file":
      return <FileView file={output.file} />;
  }
}

// ---------- help ----------
function HelpView({ cmd }: { cmd: CommandTypes | "all" }) {
  if (cmd === "all") {
    return (
      <div className="motion-safe:animate-fade-in-content font-mono text-ink">
        <div className="mb-5">
          <div className="flex flex-col gap-5">
            <p>
              A mock version of the Linux experience with my personal custom
              made features & UI. Not everything is 1:1 like how output is
              rendered with <code>ls</code>. I plan to make more features as I
              continue developing this portfolio!
            </p>
            <div>
              <p>To catch up on the latest features go to my newsletter:</p>
              <p>
                - <code>cd ~/newsletter</code>
              </p>
              <p>
                - <code>cat</code> the latest post with the subject{" "}
                <span className="font-semibold">Terminal</span>
              </p>
            </div>

            <div>
              <p>
                Type <code>help</code> to see this list.
              </p>
              <p>
                Type <code>help [command]</code> to get more info about the
                command.
              </p>
            </div>
          </div>
        </div>

        <dl className="grid grid-cols-[auto_1fr] gap-x-5">
          {Object.entries(commands).map(([name, c]) => (
            <Fragment key={name}>
              <dt className="font-semibold">{c.usage}</dt>
              <dd>{c.description}</dd>
            </Fragment>
          ))}
        </dl>
      </div>
    );
  }

  // help [command] -> details + examples for just that one

  const c = commands[cmd];

  return (
    <div className="motion-safe:animate-fade-in-content font-mono text-ink">
      <h2>{c.usage}</h2>
      <p className="mb-5">{withCode(c.details)}</p>

      <dl className="grid grid-cols-[auto_1fr] gap-x-5">
        {c.info.map((ex) => (
          <Fragment key={ex.usage}>
            <dt className="font-semibold">{ex.usage}</dt>
            <dd>{ex.description}</dd>
          </Fragment>
        ))}
      </dl>
    </div>
  );
}

// ---------- ls ----------

function Listing({ dir, nav }: { dir: Directory; nav: Nav }) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono">
      {dir.files.map((f, i) =>
        f._type === "aboutMe" ? (
          <li
            key={f._id}
            // --i: CSS Variable
            style={{ "--i": i } as React.CSSProperties}
            className="relative motion-safe:animate-slide-in-left motion-safe:[animation-delay:calc(var(--i)*var(--stagger))] rounded-md bg-card px-2 py-1"
          >
            <FileName
              file={f}
              dirPath={dir.cwd}
              nav={nav}
              className="font-semibold text-card-ink"
            />
          </li>
        ) : f._type === "project" ? (
          <li
            key={f._id}
            // --i: CSS Variable
            style={{ "--i": i } as React.CSSProperties}
            className="relative motion-safe:animate-slide-in-left motion-safe:[animation-delay:calc(var(--i)*var(--stagger))] flex flex-col justify-between rounded-md bg-card px-2 py-1"
          >
            <FileName
              file={f}
              dirPath={dir.cwd}
              nav={nav}
              className="font-semibold text-card-ink"
            />
            {/* {f.tech && (
              <ul className="flex flex-wrap gap-2" aria-label="Tech stack"></ul>
            )} */}
            <p className="text-card-muted">{projectDates(f)}</p>
          </li>
        ) : f._type === "post" ? (
          <li
            key={f._id} // --i: CSS Variable
            style={{ "--i": i } as React.CSSProperties}
            className="relative motion-safe:animate-slide-in-left motion-safe:[animation-delay:calc(var(--i)*var(--stagger))] rounded-2xl bg-card-alt p-3"
          >
            <div className="flex justify-between gap-3">
              <div className="min-w-0">
                <FileName
                  file={f}
                  dirPath={dir.cwd}
                  nav={nav}
                  className="font-semibold text-card-alt-ink"
                />
                {f.publishedAt && (
                  <time
                    dateTime={f.publishedAt}
                    className="text-card-alt-faint"
                  >
                    {formatDate(f.publishedAt, {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </time>
                )}
              </div>
              <Subject
                text={f.subject}
                className="bg-card-alt-subject text-card-alt-ink"
              />
            </div>

            <p className="text-card-alt-muted line-clamp-5 mt-5">
              {f.shortDescription}
            </p>
          </li>
        ) : f._type === "script" ? (
          <li
            key={f._id}
            // --i: CSS Variable
            style={{ "--i": i } as React.CSSProperties}
            className="relative motion-safe:animate-slide-in-left motion-safe:[animation-delay:calc(var(--i)*var(--stagger))] rounded-md bg-card px-2 py-1"
          >
            <FileName
              file={f}
              dirPath={dir.cwd}
              nav={nav}
              className="font-semibold text-card-ink"
            />
          </li>
        ) : (
          // File type was unable to be defined
          <li key={i}>Could not identify file type</li>
        ),
      )}
    </ul>
  );
}

// A post's subject in a circle, used by both ls and cat.
// className = its colors, since each one sits on a different background
function Subject({ text, className }: { text: string; className: string }) {
  return (
    <span
      className={`flex size-12 shrink-0 items-center justify-center rounded-full font-mono text-xs ${className}`}
    >
      {text}
    </span>
  );
}

// ---------- cat ----------

// Avoids writing it to other types
function FileName({
  file,
  dirPath,
  nav,
  className,
}: {
  file: FileNode;
  dirPath: string;
  nav: Nav;
  className: string;
}) {
  return (
    <p className={className}>
      {nav ? (
        <button
          type="button"
          onClick={() => nav.openFile(dirPath, file)}
          className="text-left outline-none after:absolute after:inset-0 after:rounded-[inherit]"
        >
          {file.name}
        </button>
      ) : (
        file.name
      )}
    </p>
  );
}

function FileView({ file }: { file: FileNode }) {
  switch (file._type) {
    case "aboutMe":
      return (
        <article className="motion-safe:animate-fade-in-content">
          <h2 className="text-ink mb-5">{file.name}</h2>
          <dl>
            {(["who", "what", "when", "where", "why"] as const).map(
              (key) =>
                file[key] && (
                  <div key={key}>
                    <dt className="text-ink font-semibold capitalize">{key}</dt>
                    <dd className="text-ink">{file[key]}</dd>
                  </div>
                ),
            )}
          </dl>
          <RichText blocks={file.body} />
        </article>
      );

    case "project":
      return (
        <article className="motion-safe:animate-fade-in-content">
          <h2 className="text-ink">{file.title}</h2>
          <p className="text-muted">{projectDates(file)}</p>
          {file.tech && (
            <ul className="flex flex-wrap gap-2 mb-2" aria-label="Tech stack">
              {file.tech.map((t) => (
                <li key={t} className="bg-pill text-pill-ink rounded-full px-3">
                  {t}
                </li>
              ))}
            </ul>
          )}
          <ul className="mb-5" aria-label="Project links">
            {file.links ? (
              file.links.map((l, idx) => (
                <li key={idx}>
                  <a
                    className="text-link"
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="text-ink font-semibold">{l.kind}: </span>
                    {l.label ?? l.url}
                  </a>
                </li>
              ))
            ) : (
              <li className="font-semibold text-ink">
                This project has no links
              </li>
            )}
          </ul>
          <RichText blocks={file.description} />
        </article>
      );

    case "post":
      return (
        <article className="motion-safe:animate-fade-in-content">
          <div className="flex justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-ink">{file.title}</h2>
              {file.publishedAt && (
                <time dateTime={file.publishedAt} className="text-muted">
                  {formatDate(file.publishedAt, {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </time>
              )}
            </div>
            <Subject
              text={file.subject}
              className="bg-card text-card-ink"
            />
          </div>
          {file.shortDescription && (
            <p className="italic text-ink font-semibold mb-5">
              {file.shortDescription}
            </p>
          )}
          <RichText blocks={file.body} />
        </article>
      );
  }
}
