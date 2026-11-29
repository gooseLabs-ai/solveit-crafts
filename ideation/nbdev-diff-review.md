# Live `nbdev` Diff Review Mode in Solveit

An agent handles a ticket with full freedom to edit notebooks, and delivers the branch into a Solveit review instance that renders a live `nbdev` diff:

- Deleted cells appear in red at their original positions and never execute on Run All, Run Above, or Run Below.
- Added cells and added lines appear in green in both read mode and edit mode.
- Content recolors live as the reviewer edits or reverts cells in the review instance.

## Existing Building Blocks

`nbdev` ships terminal diffing (`nbdev-diff`) and git three-way merge (`nbdev.merge`), with no Solveit UI. Its diff primitives already cover the data layer: `nbdev.diff.read_nb_from_git`, `nbs_pair`, `changed_cells`, and `cell_diffs` read notebooks at any git ref keyed by stable Jupyter cell ID, and `nbdev.diff._diff_order` places deleted cell IDs right after their surviving predecessor. `fastcore.diff.diff_lines` and `fastcore.nbio.diff_cells` return structured line-, word-, and cell-level diffs without parsing unified diff text.

In `craft-tickets`, `support/nbs/04_solveit.ipynb` (`SolveitProvisioner`, `build_review_bundle_zip`) and `support/nbs/05_orchestrator.ipynb` (`ReviewOrchestrator`) already provision per-branch Solveit instances and deploy compiled CRAFT assets into `/app/data/`.

In `solve-it-crafts`, `nbs/craft/04_cm_core.ipynb` provides the DOM reconciler (`onCells`), HTMX hooks (`onCellHtmx`), and raw source reader (`getCellInputText`). `nbs/craft/06_file_tree.ipynb` (`getCurrentContext`) resolves the active `.ipynb` path under `/app/data/` from `?name=`. `nbs/craft/10_code_editor_c2.ipynb` and `nbs/craft/11_markdown_editor.ipynb` expose CodeMirror 6 `buildExtensions` and static code rendering (`renderStaticHighlight`). `nbs/craft/17_cell_history.ipynb` already implements a pure-JavaScript line LCS differ (`renderLineDiff`) and diff CSS classes.

## Design Constraints

Solveit's native skip toggle (`h`) only hides cells from AI context; it does not stop Run All, Run Above, or Run Below from executing code cells. Deleted cells should stay out of the working `.ipynb` file and render as read-only red ghost cards (non-`.editable` DOM overlays in `#dialog-container`, similar to `craftOmit` placeholders in `nbs/craft/07_cell_presentation.ipynb`). That keeps them out of Run All, `nbdev-export`, `nbdev-test`, and git diffs by construction.

Solveit serves `/app/data/` under `/static/`. Writing base-branch notebook snapshots to `/app/data/.review-base/<relpath>.json` lets CRAFT fetch the baseline directly with zero changes to Solveit itself.

## Implementation Plan

1. **Generate and bundle base-branch notebook snapshots (`craft-tickets`)**
   - Extend `build_review_bundle_zip` in `craft-tickets/support/nbs/04_solveit.ipynb` and `05_orchestrator.ipynb` so provisioning includes the branch's reviewed `.ipynb` files and a baseline snapshot under `.review-base/<relpath>.json`.
   - Build each `.review-base/<relpath>.json` with `nbdev.diff.read_nb_from_git` against `base_branch`, storing `base_ref` and `cells: [{id, cell_type, source}]`. Add a `refresh_review_base` helper to regenerate `.review-base/` when new commits are pushed.
   - Add `craft_diff.js` to the fallback `CRAFT_SUB_ASSETS` list in `craft-tickets/support/nbs/04_solveit.ipynb`.

2. **Share the browser line-diff helper (`solve-it-crafts`)**
   - Extract the pure-JavaScript line LCS differ from `nbs/craft/17_cell_history.ipynb` into `window.__craftCMCore.diffLines` in `nbs/craft/04_cm_core.ipynb` so cell history and live `nbdev` diffing share one implementation.

3. **Add the lazy-loaded `nbdev` diff module (`solve-it-crafts`)**
   - Create `nbs/craft/20_nbdev_diff.ipynb` exporting:
     - A loader stub into `CRAFT.js` that resolves the active notebook's relative path from `?name=`, checks `/static/.review-base/<relpath>.json`, and lazy-loads `/static/.craft-assets/craft_diff.js` only when a baseline exists.
     - The runtime module (`craft_diff.js`) and CSS tokens/classes (`CRAFT.css`) for added cells, modified-cell markers, added/deleted lines, and red deleted ghost cards.
   - Match live `.editable` cards against the baseline by stable cell ID, with a content-similarity fallback when a cell was deleted and recreated with a new ID. Mark cells absent from the baseline as added (green).
   - Inject baseline cells absent from the live dialog into `#dialog-container` as non-`.editable` `.craft-diff-deleted-ghost` cards anchored after their surviving predecessor cell (mirroring `nbdev.diff._diff_order`). Add a Restore button on each ghost card wired to `SOLVEIT.api.addBelow` and `SOLVEIT.api.setContents`.
   - Subscribe via `CORE.onCells` and `CORE.onCellHtmx` (`setContents`, `rmMsg`, `addAbove`, `addBelow`, `splitAt`) so cell states and ghost cards survive user edits and Solveit's HTMX card swaps.

4. **Wire read-mode and live CodeMirror 6 line coloring (`solve-it-crafts`)**
   - In `nbs/craft/10_code_editor_c2.ipynb`, wrap rendered lines in `<span class="craft-code-line">` and call `window.craftDiff?.decorateStaticCode?.(card, codeEl, text)` right after `codeEl.replaceChildren(frag)` in `renderStaticHighlight` so added lines highlight green and deleted lines render inline as muted red blocks without re-lexing.
   - Append `...(window.craftDiff?.cmExtensions?.(...) || [])` to `buildExtensions` in `nbs/craft/10_code_editor_c2.ipynb` and `nbs/craft/11_markdown_editor.ipynb`. Provide a CodeMirror 6 `ViewPlugin` that runs `CORE.diffLines` on `u.docChanged` (debounced ~150 ms) against the in-memory baseline to update `Decoration.line` highlights (and optional deleted-line block widgets) live as you type or revert.

5. **Register, build, and verify**
   - Register `craft_diff.js` in `nbs/03_build.ipynb` (`CRAFT_SUB_ASSETS`), `setup.sh`, and `nbs/craft/00_architecture.ipynb`, then run `nbdev-export` and `uv run craft-cdp build --sync`.
   - Verify in a provisioned review app that deleted ghost cards render in red at their original positions and are skipped by Run All, added cells and lines render in green in both read and edit mode, typing or reverting lines recolors them live, and saving or running cells preserves diff styling across HTMX swaps.
