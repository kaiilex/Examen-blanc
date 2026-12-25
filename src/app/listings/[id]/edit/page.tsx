import { db } from "@/db";
import { annonces } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import { FormulaireAnnonce } from "../../components/Annonce";

export const dynamic = "force-dynamic";

async function modifierAnnonce(formData: FormData) {
  "use server";

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id < 1 || id > 2147483647) return;

  const titre = formData.get("titre");
  if (typeof titre !== "string" || !titre.trim()) return;

  const description = formData.get("description");
  if (typeof description !== "string" || !description.trim()) return;

  const prixSaisi = formData.get("prix");
  if (typeof prixSaisi !== "string" || !prixSaisi.trim()) return;
  const prix = Number(prixSaisi);
  if (!Number.isInteger(prix) || prix < 0 || prix > 2147483647) return;

  await db
    .update(annonces)
    .set({
      titre: titre.trim(),
      description: description.trim(),
      prix: prix,
    })
    .where(eq(annonces.id, id));

  revalidatePath("/listings");
  revalidatePath("/listings/" + id);
  revalidatePath("/listings/" + id + "/edit");
  redirect("/listings/" + id);
}

export default async function ModifierAnnonce({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1 || id > 2147483647) notFound();

  const [annonce] = await db.select().from(annonces).where(eq(annonces.id, id));
  if (!annonce) notFound();

  return (
    <main className="container">
      <h1>Modifier l’annonce</h1>
      <FormulaireAnnonce action={modifierAnnonce} annonce={annonce} />
    </main>
  );
}
