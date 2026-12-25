import { db } from "@/db";
import { annonces } from "@/db/schema";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { FormulaireAnnonce } from "../components/Annonce";

async function enregistrerAnnonce(formData: FormData) {
  "use server";

  const titre = formData.get("titre");
  if (typeof titre !== "string" || !titre.trim()) return;

  const description = formData.get("description");
  if (typeof description !== "string" || !description.trim()) return;

  const prixSaisi = formData.get("prix");
  if (typeof prixSaisi !== "string" || !prixSaisi.trim()) return;
  const prix = Number(prixSaisi);
  if (!Number.isInteger(prix) || prix < 0 || prix > 2147483647) return;

  await db.insert(annonces).values({
    titre: titre.trim(),
    description: description.trim(),
    prix: prix,
  });

  revalidatePath("/listings");
  redirect("/listings");
}

export default function NouvelleAnnonce() {
  return (
    <main className="container">
      <h1>Nouvelle annonce</h1>
      <FormulaireAnnonce action={enregistrerAnnonce} />
    </main>
  );
}
