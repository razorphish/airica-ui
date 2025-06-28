// drizzle/schema/_tableCreator.ts
import { pgTableCreator } from "drizzle-orm/pg-core";

export const createTable = pgTableCreator((name) => `airica_${name}`);
