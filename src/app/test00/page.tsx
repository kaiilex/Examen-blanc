import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Julie Bernard | Parcours professionnel",
  description:
    "Les expériences et la formation de Julie Bernard, de l’aide à la personne à un stage auprès de la Mission belge à l’ONU.",
};

export default function Test00Page() {
  return (
    <main className="container">
      <header className="header">
        <h1>Julie Bernard</h1>
        <p>
          Après avoir travaillé dans l’aide à la personne, Julie Bernard s’est
          formée à la communication politique internationale en Belgique et au
          Québec. Elle a ensuite effectué un stage auprès de la Mission belge à
          l’ONU, à New York.
        </p>
        <a
          className="btn btn-primary"
          href="https://www.linkedin.com/in/julie-bernard-berju/"
          style={{ display: "inline-block", marginTop: "1rem", textDecoration: "none" }}
        >
          Consulter son profil LinkedIn
        </a>
      </header>

      <div style={{ display: "grid", gap: "1rem" }}>
        <section className="card" aria-labelledby="experiences">
          <h2 id="experiences">Expériences professionnelles</h2>
          <div style={{ display: "grid", gap: "1rem", marginTop: "0.75rem" }}>
            <article>
              <h3>Stage à la Mission permanente de la Belgique auprès de l’ONU</h3>
              <p className="subtitle">Avril à juin 2026 · New York, États-Unis</p>
              <p>
                Elle a contribué aux travaux de la Mission sur l’aide
                humanitaire, le développement durable, les dossiers Blue &amp;
                Green et la migration.
              </p>
            </article>

            <article>
              <h3>Service technique au Home Philippin</h3>
              <p className="subtitle">Juillet 2022 à août 2024 · Érezée, Belgique</p>
              <p>
                Dans cette maison de repos de 120 résidents, elle a participé
                à l’entretien des lieux et accompagné les résidents au
                quotidien, en leur apportant de l’aide et de la compagnie.
              </p>
            </article>
          </div>
        </section>

        <section className="card" aria-labelledby="formation">
          <h2 id="formation">Formation</h2>
          <p>Master en communication politique internationale et risques démocratiques</p>
          <div style={{ display: "grid", gap: "1rem", marginTop: "0.75rem" }}>
            <article>
              <h3>Master 1 à l’UCLouvain</h3>
              <p className="subtitle">Janvier à juin 2025</p>
            </article>

            <article>
              <h3>Master 2 à l’Université de Sherbrooke</h3>
              <p className="subtitle">Août à décembre 2025</p>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}
