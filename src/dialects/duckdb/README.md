# DuckDB editor metadata

Run the generator from the repository root with [uv](https://docs.astral.sh/uv/):

```sh
uv run src/dialects/duckdb/spec_duckdb.py
```

The script uses the pinned DuckDB version to refresh both files:

- `src/dialects/duckdb/tokens.ts` provides tokens for highlighting and completion.
- `src/data/duckdb-keywords.json` provides example queries and descriptions for hover tooltips.

Use `--output-root /path/to/directory` to generate the same paths under a different directory. When changing the DuckDB version, review the token and tooltip diffs before committing the generated files. CodeMirror accepts single-token type names, so the generator excludes multiword aliases such as `timestamp with time zone`.
