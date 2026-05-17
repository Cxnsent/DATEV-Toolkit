import Link from "next/link";
const links = ["dashboard","customers","products","invoices","e-invoices","corrections","settings","audit-log"];
export function Sidebar(){return <aside className="w-64 border-r border-zinc-800 p-4"><h1 className="font-bold mb-4">DATEV Tool-Kit</h1><nav className="space-y-2">{links.map(l=><Link className="block hover:text-cyan-400" key={l} href={`/app/${l}`}>{l}</Link>)}</nav></aside>}
