"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createTask, deleteTask, updateTask } from "@/db/tasks";

function lireId(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
    redirect("/taches?erreur=enregistrement");
  }
  return id;
}

async function enregistrer(modification: () => Promise<unknown>) {
  try {
    const tache = await modification();
    if (!tache) throw new Error("Tâche introuvable");
  } catch (error) {
    console.error("Impossible de modifier les tâches :", error);
    redirect("/taches?erreur=enregistrement");
  }

  revalidatePath("/taches");
  redirect("/taches");
}

export async function ajouterTache(formData: FormData) {
  const valeur = formData.get("titre");
  const titre = typeof valeur === "string" ? valeur.trim() : "";
  if (!titre || titre.length > 200) redirect("/taches?erreur=titre");

  await enregistrer(() => createTask(titre));
}
