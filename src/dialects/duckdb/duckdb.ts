/* Copyright 2025 Marimo. All rights reserved. */
// Credit to https://github.com/sekuel/codemirror-sql-duckdb/blob/main/DuckDBDialect.js for the dialect spec

import { SQLDialect, type SQLDialectSpec } from "@codemirror/lang-sql";
import { duckdbKeywords, duckdbTypes } from "./tokens.js";

const DuckDBDialectSpec: SQLDialectSpec = {
  charSetCasts: true,
  doubleQuotedStrings: false,
  unquotedBitLiterals: true,
  hashComments: false,
  spaceAfterDashes: false,
  specialVar: "@?$",
  identifierQuotes: '"',
  caseInsensitiveIdentifiers: true,
  keywords: duckdbKeywords,
  types: duckdbTypes,
};

export const DuckDBDialect = SQLDialect.define(DuckDBDialectSpec);
