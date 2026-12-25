import { db } from "@/db";
import { annonces } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { InfosAnnonce } from "../components/Annonce";

export const dynamic = "force-dynamic";

async function supprimerAnnonce(formData: FormData) {
  "use server";

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id < 1 || id > 2147483647) return;

  await db.delete(annonces).where(eq(annonces.id, id));
  revalidatePath("/listings");
  revalidatePath("/listings/" + id);
  revalidatePath("/listings/" + id + "/edit");
  redirect("/listings");
}

export default async function DetailAnnonce({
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
      <article className="card">
        <h1>{annonce.titre}</h1>
        <InfosAnnonce annonce={annonce} />
        <p style={{ whiteSpace: "pre-wrap" }}>{annonce.description}</p>

        <Link href={"/listings/" + id + "/edit"}>Modifier</Link>
        <form action={supprimerAnnonce}>
          <input type="hidden" name="id" value={id} />
          <button type="submit" className="btn btn-danger">
            Supprimer
          </button>
        </form>
      </article>
    </main>
  );
}
