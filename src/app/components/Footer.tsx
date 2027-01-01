import Link from "next/link";
export default function Footer() {
  const items = [{title:"Home",href:"/"},{title:"Questions",href:"/questions"},{title:"Ask",href:"/questions/ask"},{title:"Login",href:"/login"}];
  return (
    <footer className="border-t border-white/10 py-10 text-center text-sm text-neutral-400">
      <ul className="mb-4 flex flex-wrap items-center justify-center gap-5 px-4">
        {items.map(i => <li key={i.href}><Link href={i.href} className="hover:text-white">{i.title}</Link></li>)}
      </ul>
      <p className="text-xs">&copy; {new Date().getFullYear()} <span className="font-medium text-white">StackFlow</span>. Crafted by Shiv Kant.</p>
    </footer>);
}
