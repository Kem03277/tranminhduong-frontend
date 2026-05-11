import { adminMenu } from "@/data/adminMenu";

export default function Sidebar() {
  return (
    <aside className="h-full bg-slate-800 text-slate-100 p-4 rounded-xl">
      <div className="mb-4">
        <h2 className="text-2xl font-bold">Admin</h2>
      </div>
      <nav className="flex flex-col gap-2">
        {adminMenu.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="block rounded-md px-3 py-2 text-sm text-slate-200 hover:bg-slate-700"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}
