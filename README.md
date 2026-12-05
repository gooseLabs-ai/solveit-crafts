# craft\_dev

`craft_dev` is a `fastship` toolkit for authoring, building, testing, and deploying `solve-it-crafts` customizations for Solveit.

## Install in a Solveit instance

Run this command from any directory in a Solveit terminal for a first-time install of the UI assets (`CRAFT.css`, `CRAFT.js`, `.craft-assets/*`) and user-space `zsh` with `oh-my-zsh`:

```bash
(tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT; git clone --depth=1 https://github.com/gooseLabs-ai/solveit-crafts.git "$tmp" && bash "$tmp/setup.sh" && bash "$tmp/zsh-setup.sh")
```

Reload the Solveit page to load the updated CSS and JS, and open a new terminal for `zsh`. The temporary clone is removed automatically when the command finishes.

### Update or hard-reset an existing instance

Run this command from any directory in a Solveit terminal to overwrite installed CRAFT assets with the latest versions and re-apply the `zsh` dotfiles:

```bash
(tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT; git clone --depth=1 https://github.com/gooseLabs-ai/solveit-crafts.git "$tmp" && bash "$tmp/setup.sh" --replace && bash "$tmp/zsh-setup.sh")
```

`setup.sh --replace` saves replaced files under `~/.craft-backups/` before activating the repo versions. `zsh-setup.sh` keeps your original `.bashrc.solveit-bak`, `.bash_profile.solveit-bak`, and `.zshrc.solveit-bak` backups untouched.

To also reset saved CRAFT browser preferences (theme, fonts, hotkeys, file-tree state, and feature toggles) back to defaults, run this in the browser DevTools console on your Solveit page:

```js
for (const s of [localStorage, sessionStorage]) Object.keys(s).filter(k => /^(?:craft-|solveit-(?:hotkeys|file-tree):)/.test(k)).forEach(k => s.removeItem(k)); location.reload();
```

## Notebook layout

- `ship/01_cdp.ipynb` -\> `craft_dev/cdp.py`: `fastcdp` route interception on top of `solveit-connect`, [`inspect_dialog()`](https://gooseLabs-ai.github.io/solveit-crafts/cdp.html#inspect_dialog), [`smoke_dialog()`](https://gooseLabs-ai.github.io/solveit-crafts/cdp.html#smoke_dialog), [`verify_dialog()`](https://gooseLabs-ai.github.io/solveit-crafts/cdp.html#verify_dialog), [`profile_dialog()`](https://gooseLabs-ai.github.io/solveit-crafts/cdp.html#profile_dialog)
- `ship/02_cli.ipynb` -\> `craft_dev/cli.py`: `craft-cdp` CLI entry point
- `ship/03_build.ipynb` -\> `craft_dev/build.py`: asset builder ([`build_dist()`](https://gooseLabs-ai.github.io/solveit-crafts/build.html#build_dist), [`sync_dist_to_root()`](https://gooseLabs-ai.github.io/solveit-crafts/build.html#sync_dist_to_root), [`deploy_dist()`](https://gooseLabs-ai.github.io/solveit-crafts/build.html#deploy_dist), [`default_fixture_nb()`](https://gooseLabs-ai.github.io/solveit-crafts/build.html#default_fixture_nb), [`provision_review_app()`](https://gooseLabs-ai.github.io/solveit-crafts/build.html#provision_review_app))
- `ship/craft/00_architecture.ipynb`: UI architecture map, load-order layers, and Solveit DOM contracts
- `ship/craft/01_theme_and_tokens.ipynb` .. `20_diagnostics.ipynb`: feature notebooks ordered by load and cascade layer

## Quick start

1. Log in once via Chrome or Vivaldi (Google OAuth works natively):

```bash
uv run craft-cdp auth
```

2. **Inner loop (standing dev instance, no deploy):** Edit `ship/craft/*.ipynb`, compile `dist/`, and run the 4-viewport mobile/desktop check (`320x568`, `375x667`, `390x844`, `1440x900`) with local `dist/` interception:

```bash
uv run craft-cdp build                                                              # compile ship/craft/ -> dist/ and run node --check
uv run craft-cdp verify --name craft-test --dialog ui_fixture --assets-dir dist     # auto-wakes instance; pass --screenshot-dir <dir> for captures
uv run craft-cdp inspect --name craft-test --dialog ui_fixture --assets-dir dist --screenshot .craft-debug/dialog.png
uv run craft-cdp smoke --name craft-test --dialog ui_fixture --assets-dir dist
uv run ship-test --file-re '0[123]_'                                                # offline build/CLI/CDP notebook tests
```

`inspect`, `smoke`, `verify`, and `deploy` auto-wake stopped instances when `--name` is passed (use `--no-wake` to disable).

3. **Outer loop (canonical UI staging review app and release):** `glabs-ui-staging` is our canonical UI staging review app (created on demand with `connect=False`, leaving `~/.config/clikernel/gateways.toml` and `~/.ssh/config` untouched, and reused on subsequent runs). Running `review-app --verify` builds `dist/`, deploys the current working tree and fixture dialog to `glabs-ui-staging`, and verifies unintercepted live assets:

```bash
uv run craft-cdp review-app --verify                 # deploy current branch + fixture to glabs-ui-staging and verify live
uv run craft-cdp review-app --name <other> --verify  # provision or update a separate named review app
uv run craft-cdp stop                                # power off glabs-ui-staging when finished (pass --name <other> for another)
uv run craft-cdp deploy --name <instance>            # deploy dist/ to an existing instance
uv run craft-cdp build --sync                        # build dist/ and sync shipped assets to repo root
```

Because `solve-it-crafts` is browser-side CSS and JavaScript, test UI layout with `craft-cdp` (`fastcdp`), not a remote Solveit Python kernel. Use `clikernel` (`list_kernels` then `use_kernel`) only when debugging Python code or FastHTML servers running inside a Solveit dialog.

End-user installations via `bash setup.sh` copy only the runtime UI assets (`CRAFT.css`, `CRAFT.js`, `.craft-assets/*`) and never install `ship/`, `craft_dev/`, or `dev/` into Solveit.

<!-- WARNING: THIS FILE WAS AUTOGENERATED! DO NOT EDIT! -->
