type Annonce = {
  id: number;
  titre: string;
  prix: number;
  description: string;
  createdAt: Date;
};

type Props = {
  action: (formData: FormData) => Promise<void>;
  annonce?: Annonce;
};

export function FormulaireAnnonce({ action, annonce }: Props) {
  return (
    <form action={action} className="card">
      {annonce && <input type="hidden" name="id" value={annonce.id} />}

      <p>
        <label>
          Titre{" "}
          <input
            className="input"
            name="titre"
            defaultValue={annonce?.titre}
            required
          />
        </label>
      </p>
      <p>
        <label>
          Prix en euros
          <input
            className="input"
            type="number"
            name="prix"
            min="0"
            step="1"
            defaultValue={annonce?.prix}
            required
          />
        </label>
      </p>
      <p>
        <label>
          Description
          <textarea
            className="input"
            name="description"
            defaultValue={annonce?.description}
            required
          />
        </label>
      </p>
      <button type="submit" className="btn btn-primary">
        Enregistrer
      </button>
    </form>
  );
}

export function InfosAnnonce({ annonce }: { annonce: Annonce }) {
  return (
    <p>
      {annonce.prix} € ·{" "}
      {annonce.createdAt.toLocaleDateString("fr-BE", {
        timeZone: "Europe/Brussels",
      })}
    </p>
  );
}
