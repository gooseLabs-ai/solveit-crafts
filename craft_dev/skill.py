"""Build, intercept, deploy, and verify `solve-it-crafts` UI assets on Solveit instances (`craft-cdp`).

### Feature notebooks (`ship/craft/`)

- load order: `ship/craft/*.ipynb` concatenate by numeric prefix; duplicates raise `ValueError`
- directives (raw JS/CSS need `#| eval: false`): `#| export_{js,css} <file>`; `#| export_js_iife <file> [group]` (shared IIFE across cells); `#| export_ft <file>`
- `#| export_ft`: evaluates `TEMPLATES` (`{name: FT | str}` in `window.__craftTpl`) and `CONFIG` (`dict` in `window.__craftCfg`) with `fastcore.xml`, `answerui` components, and every `craft_dev.build` name starting with `craft_`, `svg_`, `lucide_`, `ft_` or `CELL_`
- CSS scope: `@scope (.craft-ui)` isolates `answerui` layers from host page

### Workflow (`craft-cdp`, `craft_dev.build`, `craft_dev.cdp`)

- inner loop: `build_dist()` writes `dist/`; `mode='local'` intercepts `/rusty/files/CRAFT.*` and `.craft-assets/*` from `dist/` (and patches legacy inlined Classic HTML)
- modes: `'local'`, `'live'` (deployed assets, unintercepted), `'vanilla'` (CRAFT stripped)
- staging (`glabs-ui-staging`): `provision_review_app()` creates or reuses instance with `connect=False`    /keeps local `gateways.toml` and `~/.ssh/config` untouched
- `/app/data/` layout: `CRAFT.{css,js,ipynb}` at root; sub-assets, `cm6/`, `vscode-icons/` under `.craft-assets/`
- async/sync: `a*` coroutines pair with sync wrappers; check browser UI via `fastcdp`, not remote Python kernels
"""

from . import build as _build, cdp as _cdp
from .build import *
from .cdp import *

__base_url__ = 'https://gooseLabs-ai.github.io/solveit-crafts/'

__all__ = _build.__all__ + _cdp.__all__
