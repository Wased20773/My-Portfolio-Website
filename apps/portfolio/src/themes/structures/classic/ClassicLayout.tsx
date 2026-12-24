import Header from "./Header";
import type { LayoutProps } from "../types";
import QuickLinks from "./QuickLinks";
import Terminal from "./Terminal";
import OutputScreen from "./outputPanel/OutputScreen";
import BackArrow from "@/themes/shared/icons/BackArrow";

export default function ClassicLayout({ terminal }: LayoutProps) {
  return (
    <div className="flex flex-1 flex-col">
      <Header />

      <main className="bg-main-background border-t-[0.3rem] border-main-border-separator px-5 pt-5">
        {/* quick nav links to terminal window */}
        <QuickLinks
          openQuickLink={terminal.openQuickLink}
          busy={terminal.busy}
        />

        {/* Terminal window */}
        <div className="relative z-10 max-w-[1200px] mx-auto rounded-lg py-5 mb-10 border-[0.15rem] border-monitor-border bg-monitor shadow-monitor-glow">
          <div className="mx-5 mb-2 flex items-center gap-2">
            {terminal.backTo && (
              <button
                type="button"
                onClick={terminal.goBack}
                disabled={terminal.busy}
                aria-label={`Back to ${terminal.backTo}`}
                className="flex items-center gap-2 font-mono rounded-sm bg-chip px-2 py-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <BackArrow className="h-4 w-6" />
              </button>
            )}
            <button
              className="ml-auto font-mono rounded-sm bg-chip text-chip-ink disabled:opacity-50 disabled:cursor-not-allowed px-2 py-1"
              type="button"
              onClick={terminal.toggleTerminalMode}
              disabled={terminal.busy}
            >
              Terminal Mode: {terminal.terminalMode ? "ON" : "OFF"}
            </button>
          </div>
          {terminal.terminalMode && (
            <Terminal
              run={terminal.run}
              prompt={terminal.prompt}
              history={terminal.history}
              complete={terminal.complete}
              recall={terminal.recall}
              busy={terminal.busy}
            />
          )}
          <OutputScreen
            output={terminal.output}
            terminalMode={terminal.terminalMode}
            nav={{
              openFolder: terminal.openFolder,
              openFile: terminal.openFile,
            }}
          />
        </div>
      </main>
      <footer className="grow min-h-24 bg-footer-background">
        this is the footer
      </footer>
    </div>
  );
}
