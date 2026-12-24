// The buttons above the terminal window. Edit this list to change them.
export type QuickLink = {
  name: string; // the text on the button
  fileName: string; // the file it opens, exactly as it shows in the terminal (its folder is found for you)
};

export const quickLinks: QuickLink[] = [
  { name: "About Me", fileName: "about-me.md" },
  { name: "Contact Me", fileName: "contact.sh" },
  {
    name: "Business Platform App",
    fileName: "multi-tenant-business-platform-app.md",
  },
  { name: "Capstone Project", fileName: "akkadian-capstone-project.md" },
  {
    name: "Freelance work",
    fileName: "freelance-web-developer-tacos-el-guero.md",
  },
  { name: "Latest Update", fileName: "clickable-interface.md" },
];
