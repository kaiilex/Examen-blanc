import Link from "next/link";

export function Navbar() {
  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Navigation principale">
        <Link href="/">Accueil</Link>

        <Link href="/taches">Tâches</Link>

        <Link href="/test00">Test 00</Link>

        <Link href="/examen_blanc">Examen blanc</Link>

        <Link href="/listings">Annonces</Link>

        <Link href="/listings/new">Nouvelle annonce</Link>
      </nav>
    </header>
  );
}
