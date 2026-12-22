import { readFileSync } from "node:fs";

import ts from "typescript";
import { describe, expect, it } from "vitest";

import { LOCALE_LANGUAGES } from "./languages";
import { ARRANGEMENTS, FRAMES, MOTIFS, ORIGINS, TURNS } from "./parts";

const source = ts.createSourceFile("parts.ts", readFileSync(new URL("./parts.ts", import.meta.url), "utf8"), ts.ScriptTarget.Latest, true);

const entries = (node: ts.Node): [string, ts.Expression][] => {
  if (!ts.isObjectLiteralExpression(node)) throw new Error("NAMES and its tables are object literals");

  return node.properties.map((property) => {
    if (!ts.isPropertyAssignment(property) || !(ts.isIdentifier(property.name) || ts.isStringLiteral(property.name))) throw new Error(property.getText());

    return [property.name.text, property.initializer];
  });
};

const names = source.statements
  .flatMap((statement) => (ts.isVariableStatement(statement) ? [...statement.declarationList.declarations] : []))
  .find((declaration) => declaration.name.getText() === "NAMES")?.initializer;
const tables = new Map(names === undefined ? [] : entries(names));
const ids = [...FRAMES, ...MOTIFS, ...ARRANGEMENTS, ...TURNS, ...ORIGINS].map(({ id }) => id).sort();

describe("the parts' names in the extra languages", () => {
  it("has a table for each language", () => {
    expect([...tables.keys()].sort()).toEqual([...LOCALE_LANGUAGES].sort());
  });

  it.each(LOCALE_LANGUAGES)("%s names every part and nothing else", (lang) => {
    const table = entries(tables.get(lang) as ts.Expression);

    expect(table.map(([id]) => id).sort()).toEqual(ids);
    for (const [id, name] of table) expect(ts.isStringLiteral(name) && name.text.trim() !== "", id).toBe(true);
  });
});
