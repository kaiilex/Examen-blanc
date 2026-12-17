//cd demo-app
//npm run dev
//node --env-file=.env scripts/migrate.mjs      Cette commande lit DATABASE_URL dans ton .env et applique la migration à cette base.

import { db } from "@/db";
import { books } from "@/db/schema";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

async function enregistrerLivre(formData: FormData) {
  "use server";

  const title = formData.get("title");
  if (typeof title !== "string" || !title.trim()) return;

  const author = formData.get("author");
  if (typeof author !== "string" || !author.trim()) return;

  const summary = formData.get("summary");
  if (typeof summary !== "string" || !summary.trim()) return;

  await db.insert(books).values({
    titre: title.trim(),
    auteur: author.trim(),
    résumé: summary.trim(),
  });

  revalidatePath("/");
  redirect("/");
}

export default function ExamenBlancPage() {
  return (
    <main>
      <h1>Examen blanc</h1>

      <form action={enregistrerLivre}>
        <label>
          Titre <input name="title" required />
        </label>

        <label>
          auteur <input name="author" required />
        </label>

        <label>
          Résumé <textarea name="summary" required />{" "}
          {/*textarea pour pourvoir écrire un plus long mess*/}
          écrire plusieurs lignes
        </label>

        <button type="submit">Enregistrer</button>
      </form>
    </main>
  );
}
