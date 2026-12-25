import { desc } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/db";
import { annonces } from "@/db/schema";
import { InfosAnnonce } from "./components/Annonce";

export const dynamic = "force-dynamic";

export default async function ListeAnnonces() {
  const liste = await db
    .select()
    .from(annonces)
    .orderBy(desc(annonces.createdAt));

  return (
    <main className="container">
      <header className="header">
        <h1>Petites Annonces</h1>
        <Link href="/listings/new">Nouvelle annonce</Link>
      </header>

      {liste.length === 0 && <p>Aucune annonce publiée.</p>}
      <ul className="task-list">
        {liste.map((annonce) => (
          <li key={annonce.id} className="card">
            <h2>
              <Link href={"/listings/" + annonce.id}>{annonce.titre}</Link>
            </h2>
            <InfosAnnonce annonce={annonce} />
            <p>{annonce.description.slice(0, 120)}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
