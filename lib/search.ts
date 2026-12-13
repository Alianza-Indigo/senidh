import { sql, type SQL, type SQLWrapper } from "drizzle-orm";

const ACCENTED_CHARACTERS = "áàäâãåéèëêíìïîóòöôõúùüûñç";
const PLAIN_CHARACTERS = "aaaaaaeeeeiiiiooooouuuunc";

export function normalizeSearchText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("es-MX");
}

export function normalizedText(column: SQLWrapper): SQL<string> {
  return sql<string>`translate(lower(coalesce(${column}, '')), ${ACCENTED_CHARACTERS}, ${PLAIN_CHARACTERS})`;
}

export function accentInsensitiveContains(column: SQLWrapper, value: string): SQL {
  return sql`${normalizedText(column)} like ${`%${normalizeSearchText(value)}%`}`;
}
