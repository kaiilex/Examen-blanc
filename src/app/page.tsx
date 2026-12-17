import { desc } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/db";
import { books } from "@/db/schema";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const livres = await db.select().from(books).orderBy(desc(books.createdAt));

  return (
    <main>
      <h1>Ma Bibliothèque</h1>
      <ul>
        {livres.map((livre) => (
          <li key={livre.id}>
            <Link href={"/books/" + livre.id}>{livre.titre}</Link>
            <p>
              {livre.auteur} ·{" "}
              {livre.createdAt.toLocaleDateString("fr-BE", {
                timeZone: "Europe/Brussels",
              })}
            </p>
            <p>{livre.résumé.slice(0, 120)}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
