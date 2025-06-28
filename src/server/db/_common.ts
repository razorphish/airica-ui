// drizzle/schema/_common.ts
import { text, timestamp } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const baseColumns = {
  createdBy: text("created_by").notNull().default("system"),
  updatedBy: text("updated_by").notNull().default("system"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull()
    .$onUpdate(() => new Date()),
  deletedAt: timestamp("deleted_at"),
};

//export const baseColumns = {
//   createdBy: text("created_by"),
//   createdAt: timestamp("created_at").defaultNow(),
//   updatedAt: timestamp("updated_at")
//     .default(sql`now()`)
//     .$onUpdate(() => new Date()),
//   deletedAt: timestamp("deleted_at"),
// };
//createdAt: d
//.timestamp({ withTimezone: true })
//.default(sql`CURRENT_TIMESTAMP`)
//.notNull(),
//updatedAt: d.timestamp({ withTimezone: true }).$onUpdate(() => new Date()),
