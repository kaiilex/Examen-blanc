import { desc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { tasks } from "@/db/schema";

export const dynamic = "force-dynamic";

async function ajouterTache(formData: FormData) {
  "use server";

  const valeur = formData.get("titre");
  const titre = typeof valeur === "string" ? valeur.trim() : "";
  if (!titre || titre.length > 200) return;

  await db.insert(tasks).values({ title: titre });
  revalidatePath("/taches");
}

async function supprimerTache(formData: FormData) {
  "use server";

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id < 1) return;

  await db.delete(tasks).where(eq(tasks.id, id));
  revalidatePath("/taches");
}

export default async function PageTaches() {
  const taches = await db.select().from(tasks).orderBy(desc(tasks.id));

  return (
    <main className="container">
      <header className="header">
        <h1>Tâches</h1>
      </header>

      <section className="card">
        <form className="form" action={ajouterTache}>
          <input
            className="input"
            name="titre"
            aria-label="Nouvelle tâche"
            placeholder="Nouvelle tâche"
            maxLength={200}
            required
          />
          <button className="btn btn-primary" type="submit">
            Ajouter
          </button>
        </form>

        <ul className="task-list">
          {taches.map((tache) => (
            <li className="task-item" key={tache.id}>
              {tache.title}
              <form action={supprimerTache}>
                <input type="hidden" name="id" value={tache.id} />
                <button className="btn btn-danger" type="submit">
                  Supprimer
                </button>
              </form>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
