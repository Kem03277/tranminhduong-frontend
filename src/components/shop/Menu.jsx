import Link from "next/link";

export default function Menu({ items }) {
  return (
    <nav className="flex gap-3">
      {items.map((item) => (
        <Link
        key={item.href} href={item.href}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}