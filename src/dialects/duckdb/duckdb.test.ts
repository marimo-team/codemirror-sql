import { expect, it } from "vitest";
import { DuckDBDialect } from "./duckdb.js";

it("highlights DuckDB 2 types without reclassifying SQL keywords", () => {
  const sql = "WITH data AS (SELECT CAST(value AS VARIANT)) SELECT ts AT TIME ZONE 'UTC' FROM data";
  const tree = DuckDBDialect.language.parser.parse(sql);
  const tokenKinds = new Map<string, string>();

  tree.iterate({
    enter(node) {
      if (node.name === "Keyword" || node.name === "Type") {
        tokenKinds.set(sql.slice(node.from, node.to), node.name);
      }
    },
  });

  expect(tokenKinds.get("WITH")).toBe("Keyword");
  expect(tokenKinds.get("ZONE")).toBe("Keyword");
  expect(tokenKinds.get("VARIANT")).toBe("Type");
});
