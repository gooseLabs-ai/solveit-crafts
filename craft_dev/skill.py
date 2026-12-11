"""Build, intercept, deploy, and verify `solve-it-crafts` UI assets on Solveit instances (`craft-cdp`).

### Feature notebooks (`ship/craft/`)

- load order: `ship/craft/*.ipynb` concatenate by numeric prefix; duplicates raise `ValueError`
- directives (raw JS/CSS need `#| eval: false`): `#| export_{js,css} <file>`; `#| export_js_iife <file> [group]` (shared IIFE across cells); `#| export_ft <file>`
- `#| export_ft`: evaluates `TEMPLATES` (`{name: FT | str}` in `window.__craftTpl`) and `CONFIG` (`dict` in `window.__craftCfg`) with `fastcore.xml`, `answerui` components, and every `craft_dev.build` name starting with `craft_`, `svg_`, `lucide_`, `ft_` or `CELL_`
- CSS: CRAFT widgets carry the `craft-ui` class; `01_theme_and_tokens` maps CRAFT's theme onto `answerui` variables under `html .craft-ui`

### Workflow (`craft-cdp`, `craft_dev.build`, `craft_dev.cdp`)

- inner loop: `build_dist()` writes `dist/`; `mode='local'` intercepts `/rusty/files/CRAFT.*` and `.craft-assets/*` browser requests from `dist/`, and replaces Solveit's inlined `CRAFT.css`/`CRAFT.js` blocks
- modes: `'local'`, `'live'` (deployed assets, unintercepted), `'vanilla'` (CRAFT stripped)
- staging (`glabs-ui-staging`): `provision_review_app()` creates or reuses instance with `connect=False`    /keeps local `gateways.toml` and `~/.ssh/config` untouched
- `/app/data/` layout: `CRAFT.{css,js,ipynb}` at root; sub-assets, `cm6/`, `vscode-icons/` under `.craft-assets/`
- async/sync: `a*` coroutines pair with sync wrappers; check browser UI via `fastcdp`, not remote Python kernels

### Agent replay (`ship/craft/22_trajectory.ipynb`, `ship/04_steps.ipynb`)

- split: the browser draws (`craft_trajectory.js`); Python in the dialog's own kernel computes. `kcall(fn, ...args)` runs `fn(dialog_path, *args)` from `~/.craft-assets/craft_steps.py` (built from `04_steps`) in a silent `execute_request` and returns its JSON
- `craft_steps.py` loads from the instance's disk: `mode='local'` does not intercept it; after editing `04_steps`, `craft-cdp build` then deploy, or upload `dist/craft_steps.py` with `SolveitTarget.write_file`
- tool results: `result_view` types each one (`web`, `page`, `diff`, `term`, `api`, `error`, `file`, `matches`, `value`, `md`, `text`); the JS `RESULTS` table draws each type; new tool views need both
- context cells (Next turn): instructions = pinned note with meta `craft_context: instructions`, edited via `sv.messages`; kernel profile = `window.craftCustomKernel.use`; kernel state = rebuild
- kernel rebuild: `kernel_ledger` (code cells that ran + `py` calls, `code_names` per entry) -> `rebuild_plan(drop)` -> `kernel_stash` (pickle carried names) -> `POST /rusty/api/kernels/{id}/restart` -> `kernel_restore` (rerun setup statements, unpickle, redo overwritten code without side effects); a note with meta `craft_context: rebuild` lists dropped ids so later ledgers skip them
- kernel-side `dialoghelper` calls from a silent execute deadlock the kernel; write dialog messages from the browser (`sv.messages`)
"""

from . import build as _build, cdp as _cdp
from .build import *
from .cdp import *

__base_url__ = 'https://gooseLabs-ai.github.io/solveit-crafts/'

__all__ = _build.__all__ + _cdp.__all__
