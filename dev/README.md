# `craft_dev`: fastship Build & `fastcdp` Testing Toolkit

`craft_dev` is a `fastship` package in this repository that exports CRAFT `dist/` builders plus `fastcdp` CRAFT interception and smoke-testing helpers on top of the sibling `solveit-connect` package.

## Layout

- `ship/index.ipynb`: overview and quickstart
- `ship/01_cdp.ipynb` -> `craft_dev/cdp.py`: CRAFT `Fetch` route interception on top of `solveit-connect`, `open_solveit()`, `inspect_dialog()`, `smoke_dialog()`
- `ship/02_cli.ipynb` -> `craft_dev/cli.py`: `craft-cdp` (and `craft-pw`) CLI entry point (delegates auth/tunneling to `solveit-connect`; also shimmed by `dev/craft_pw.py`)
- `ship/03_build.ipynb` -> `craft_dev/build.py`: `#| export_js` / `export_js_iife` / `export_css` / `export_ft` notebook extractor, `build_dist()`, `sync_dist_to_root()`, and `deploy_dist()`
- `ship/craft/*.ipynb`: modular CRAFT feature notebooks (`00_architecture` through `20_diagnostics`)
- `pyproject.toml` (`[tool.fastship]`): `fastship` configuration and editable install (`craft-dev`)

After editing any notebook in `ship/`, export updated Python modules with:

```bash
uv run ship-export
```

## 1. One-command login (Chrome/Vivaldi + Google OAuth)

```bash
uv run craft-cdp auth --url "https://your-instance.solve.it.com/dialog_?name=CRAFT"
```

This launches Chrome (or Vivaldi with `--browser vivaldi`) via `solveit-connect` using a dedicated persistent profile under `~/.config/solveit-connect/` (or `$SOLVEIT_AUTH_DIR`), captures session cookies (`0600`), saves the default URL, and closes the temporary window.

To refresh an expired session later, run `uv run craft-cdp auth` with no flags. You can also import cookies with `uv run craft-cdp auth-cookie` or `uv run craft-cdp auth-import --cookies <file>`.

## 2. Use from a notebook or async Python script

```python
from craft_dev.cdp import open_solveit, inspect_dialog

# Uses .auth/solveit-state.json and intercepts local CRAFT.js, CRAFT.css, and .craft-assets/*
async with open_solveit(mode="local", auto_auth=True) as (page, intercepted, page_errors):
    print(await page.eval("document.title"), len(intercepted), page_errors)
```

## 3. CLI commands & `ship-test`

```bash
uv run craft-cdp build                                              # compile ship/craft/*.ipynb -> dist/
uv run craft-cdp build --sync                                       # build dist/, sync root assets
uv run craft-cdp auth-status                                        # verify saved session headlessly
uv run craft-cdp inspect --screenshot .craft-debug/dialog.png --json
uv run craft-cdp inspect --mode vanilla                             # compare against base Solveit
uv run craft-cdp inspect --assets-dir dist                          # test a built dist/ folder
uv run craft-cdp smoke                                              # live CDP UI smoke checks
uv run craft-cdp tunnel                                             # bring up Tailscale + rustygate tunnel (--down to stop)
uv run craft-cdp deploy                                             # build dist/ and deploy atomically over the tunnel

# Offline notebook tests (no browser)
uv run ship-test

# Offline + live fastcdp UI tests (uses saved .auth/config.json URL or SOLVEIT_TEST_URL)
uv run ship-test --flags live
```
