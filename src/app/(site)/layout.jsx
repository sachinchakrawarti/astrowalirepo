import Shell from "@/components/section/Shell";

// Every page of the site: its header, its footer and the owner's settings. /admin has a frame of its own.
export default function SiteLayout({ children }) {
  return <Shell>{children}</Shell>;
}
