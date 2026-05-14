# sql-formatter

A zero-config, fully offline SQL formatter that runs entirely in the browser.

**Demo:** https://maatumo.github.io/sql-formatter/

## Features

- Format SQL across 19 dialects: Standard SQL, MySQL, MariaDB, PostgreSQL, SQLite, BigQuery, Snowflake, Redshift, DuckDB, ClickHouse, DB2, Hive, Spark, N1QL, PL/SQL, TiDB, T-SQL, Trino/Presto, SingleStoreDB
- Configurable indent (2/4 spaces or tab), keyword case (UPPER/lower/preserve), and logical-operator newline position
- Auto-format on input with debouncing, plus `Ctrl/Cmd+Shift+F` shortcut
- Copy to clipboard, sample query, JP/EN UI
- No build, no CDN, no tracking — works from `file://` and on GitHub Pages

## Usage

Open `index.html` in any modern browser, or visit the demo above. Paste SQL, pick a dialect, and the result is updated as you type.

## Stack

- Vanilla HTML / CSS / JS
- [`sql-formatter`](https://github.com/sql-formatter-org/sql-formatter) v15.7.4 (MIT) bundled at `vendor/sql-formatter.min.js`

## Acknowledgements

- Formatting engine: [sql-formatter](https://github.com/sql-formatter-org/sql-formatter) (MIT)
- Built end-to-end with [Claude Code](https://claude.com/claude-code)

## License

[MIT](LICENSE). Bundled third-party software and their upstream license texts are listed in [NOTICE](NOTICE).
