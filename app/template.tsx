// Remounts on every navigation, so each page fades up as you arrive (.page-in in globals.css).
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in flex flex-1 flex-col">{children}</div>;
}
