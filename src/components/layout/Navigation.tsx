"use client";

import { Activity, Atom, BookOpen, Clock, FlaskConical, Home, Info, Library, Table2 } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TierFilter } from "@/components/layout/TierFilter";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/foundations", label: "Foundations", icon: BookOpen },
  { href: "/applications", label: "Applications", icon: Activity },
  { href: "/computation", label: "Computation", icon: Atom },
  { href: "/decisive-studies", label: "Studies", icon: Table2 },
  { href: "/controversies", label: "Debates", icon: FlaskConical },
  { href: "/glossary", label: "Glossary", icon: Library },
  { href: "/timeline", label: "Timeline", icon: Clock },
  { href: "/about", label: "About", icon: Info }
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="nav-shell">
      <div className="nav-inner">
        <Link className="brand" href="/">
          <span className="brand-mark">
            <Atom aria-hidden="true" size={18} />
          </span>
          QuantumBio Medicine
        </Link>
        <div className="nav-links">
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link className={`nav-link ${pathname === href ? "active" : ""}`} href={href} key={href}>
              <Icon aria-hidden="true" />
              {label}
            </Link>
          ))}
        </div>
        <TierFilter />
      </div>
    </nav>
  );
}
