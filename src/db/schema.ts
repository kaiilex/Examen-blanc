import {
  pgTable,
  serial,
  text,
  boolean,
  timestamp,
  integer,
} from "drizzle-orm/pg-core";

// Après chaque modification de ce schéma, exécuter dans le terminal VS Code :
// npm run db:generate       // Génère la migration SQL dans le dossier drizzle/
// docker compose up --build // Reconstruit l'application et applique la migration au démarrage

export const tasks = pgTable("tasks", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  completed: boolean("completed").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const books = pgTable("books", {
  id: serial("id").primaryKey(),
  titre: text("title").notNull(),
  auteur: text("author").notNull(),
  résumé: text("summary").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const annonces = pgTable("annonces", {
  id: serial("id").primaryKey(),
  titre: text("titre").notNull(),
  description: text("description").notNull(),
  prix: integer("prix").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});
