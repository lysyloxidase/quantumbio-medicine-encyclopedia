import Link from "next/link";

interface TOCItem {
  href: string;
  label: string;
}

interface TOCProps {
  items: TOCItem[];
}

export function TOC({ items }: TOCProps) {
  return (
    <aside className="toc">
      <p className="eyebrow">Contents</p>
      <ul className="list-clean">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href}>{item.label}</Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
