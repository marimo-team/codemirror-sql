import { expect, it } from "vitest";
import { DuckDBDialect } from "./duckdb.js";

it("highlights DuckDB 2 types without reclassifying SQL keywords", () => {
  const sql = [
    "WITH data AS (SELECT CAST(value AS VARIANT)) SELECT ts AT TIME ZONE 'UTC' FROM data",
    "SELECT ARRAY[1] UNION ALL SELECT ARRAY[2]",
    "CREATE TYPE mood AS ENUM ('happy')",
  ].join("; ");
  const tree = DuckDBDialect.language.parser.parse(sql);
  const tokenKinds = new Map<string, string>();

  tree.iterate({
    enter(node) {
      if (node.name === "Keyword" || node.name === "Type") {
        tokenKinds.set(sql.slice(node.from, node.to), node.name);
      }
    },
  });

  for (const keyword of ["WITH", "ZONE", "ARRAY", "UNION", "TYPE"]) {
    expect(tokenKinds.get(keyword), keyword).toBe("Keyword");
  }
  expect(tokenKinds.get("VARIANT")).toBe("Type");
});
