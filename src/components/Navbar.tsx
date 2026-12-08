"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Navigation principale">
        <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>
          Accueil
        </Link>
        <Link
          href="/taches"
          aria-current={pathname === "/taches" ? "page" : undefined}
        >
          Tâches
        </Link>
      </nav>
    </header>
  );
}
