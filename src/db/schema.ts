import { pgTable, serial, text, boolean, timestamp } from "drizzle-orm/pg-core";

// Après chaque modification de ce schéma, exécuter dans le terminal VS Code :
// npm run db:generate       // Génère la migration SQL dans le dossier drizzle/
// docker compose up --build // Reconstruit l'application et applique la migration au démarrage

export const tasks = pgTable("tasks", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  completed: boolean("completed").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});
