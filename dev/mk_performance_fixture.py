r"""Generate a heavy, realistic Solveit dialog fixture (`performance_fixture.ipynb`).

Covers:
- 16 rich tables (8 Markdown tables + 8 HTML output tables)
- 28 runnable pure-Python code cells (~60s total compute across all cells) with pre-populated outputs
- 36 Markdown note cells (headings, prose, lists, task lists, fences, tables)
- 12 Solveit prompt cells (`%%prompt`) with short, medium, and long AI responses
- Mixed cell states: skipped (hidden from AI), i_collapsed, o_collapsed, both collapsed, pinned,
  nbdev export, heading_collapsed, raw cells, and an ANSI traceback output.
"""

from collections import Counter
import math, random
from fastcore.script import call_parse, is_cli
from fastcore.utils import Path, dumps
from _fixture_common import Dialog, code, err_out, html_out, html_tbl, md_tbl, note, prompt, raw, stream_out

DEFAULT_OUT = Path(__file__).resolve().parent / 'performance_fixture.ipynb'
SECTION_SPECS = [('1. Ingestion & Parsing Benchmarks', 2.2, 18, 8), ('2. Table Layout & Sorting Stress', 2.1, 24, 10),
    ('3. Syntax Highlighting & Editor State', 2.2, 16, 9), ('4. Context Control & Visibility States', 2.0, 20, 10),
    ('5. Streaming Outputs & Prompt Replies', 2.3, 22, 8), ('6. Long-Session Memory & Layout Stability', 2.1, 26, 10)]


def _md_table(rows: int, cols: int, seed: int) -> str:
    rng = random.Random(seed)
    hdrs = ['ID', 'Component', 'Status', 'RSS_MB', 'Heap_MB', 'Nodes', 'Latency_ms', 'Delta_%', 'Owner', 'Region', 'Build', 'Notes'][:cols]
    comps = ['cm_core', 'file_tree', 'cell_chains', 'tables', 'code_c2', 'md_editor', 'context', 'nav_ref', 'history', 'mobile']
    stats = ['ok', 'warn', 'active', 'cached', 'idle']
    regions = ['us-east', 'eu-west', 'ap-south', 'sa-east']
    data = [[f'T{seed:02d}-{r+1:03d}', f'`{comps[(r + seed) % len(comps)]}`', stats[(r * 3 + seed) % len(stats)],
        f'{rng.uniform(12.0, 480.0):.1f}', f'{rng.uniform(1.5, 48.0):.2f}', f'{rng.randint(120, 45000):,}',
        f'{rng.uniform(0.4, 95.0):.2f}', f'{rng.uniform(-42.0, 28.0):+.1f}%', f'eng-{(r % 6) + 1}',
        regions[r % len(regions)], f'v0.{seed}.{r % 9}', f'sample row {r+1} metric check'][:cols] for r in range(rows)]
    return md_tbl(hdrs, data)


def _html_table(rows: int, cols: int, seed: int) -> str:
    rng = random.Random(seed + 1000)
    hdrs = ['idx', 'metric', 'baseline_ms', 'craft_ms', 'rss_mb', 'heap_mb', 'dom_nodes', 'layouts', 'ratio', 'status'][:cols]
    metrics = ['boot', 'scroll', 'edit_code', 'edit_md', 'htmx_swap', 'table_sort', 'filter_tree', 'outline_jump', 'ctx_meter', 'diff_view']
    data = []
    for r in range(rows):
        b_ms = rng.uniform(2.0, 120.0)
        c_ms = b_ms * rng.uniform(0.55, 1.15)
        data.append([str(r), metrics[(r + seed) % len(metrics)], f'{b_ms:.2f}', f'{c_ms:.2f}',
            f'{rng.uniform(210.0, 410.0):.1f}', f'{rng.uniform(8.0, 34.0):.2f}', str(rng.randint(4000, 62000)),
            str(rng.randint(0, 24)), f'{c_ms / b_ms:.2f}x', 'pass' if c_ms <= b_ms * 1.05 else 'watch'][:cols])
    return html_tbl(hdrs, data)


def _traceback_out() -> dict:
    tb = ['\x1b[0;31m---------------------------------------------------------------------------\x1b[0m',
        '\x1b[0;31mValueError\x1b[0m                                Traceback (most recent call last)',
        'Cell \x1b[0;32mIn[19], line 6\x1b[0m',
        '\x1b[1;32m      4\x1b[0m \x1b[38;5;28;01mdef\x1b[39;00m \x1b[38;5;21mcheck_budget\x1b[39;00m(tokens, limit=\x1b[38;5;241m120000\x1b[39;00m):',
        '\x1b[1;32m      5\x1b[0m     \x1b[38;5;28;01mif\x1b[39;00m tokens > limit: \x1b[38;5;28;01mraise\x1b[39;00m \x1b[38;5;167;01mValueError\x1b[39;00m(\x1b[38;5;124mf"budget threshold exceeded: {tokens} tokens > {limit} limit"\x1b[39;00m)',
        '\x1b[1;32m----> 6\x1b[0m check_budget(142850)',
        '\x1b[0;31mValueError\x1b[0m: budget threshold exceeded: 142850 tokens > 120000 limit']
    return err_out('ValueError', 'budget threshold exceeded: 142850 tokens > 120000 limit', tb)


def _timed_workload_code(idx: int, label: str, target_sec: float, extra_body: str = '') -> str:
    body = f"""# Workload {idx:02d}: {label} (calibrated to ~{target_sec:.1f}s)
t0 = time.perf_counter()
acc, iters = 0.0, 0
while time.perf_counter() - t0 < {target_sec:.2f}:
    h = hashlib.sha256(f'bench-{idx}-{{iters}}'.encode()).digest()
    acc += math.sin(h[0] + iters * 0.001) * math.cos(h[1])
    iters += 1
dt = time.perf_counter() - t0
print(f'[{idx:02d}] {label}: {{iters:,}} iters in {{dt:.2f}}s (checksum={{acc:.4f}})')
"""
    return body + (extra_body + '\n' if extra_body else '')


def _section_notes(s_idx: int, sec_title: str, base_sec: float, tbl_rows: int, tbl_cols: int, st: dict) -> list:
    h_meta = {'heading_collapsed': True} if s_idx == 4 else {}
    intro = f"""This section exercises **{sec_title.lower()}** with realistic prose, code fences, and multi-column tables. Each code block below is calibrated to run for roughly `{base_sec:.1f}s` of pure Python hashing and floating-point work so executing the full dialog takes about one minute without requiring external packages.

> Key invariant for section {s_idx}: DOM updates must remain bounded and idle frames must stay at zero layouts per second.

```python
def section_{s_idx}_summary(items):
    return {{k: round(sum(v)/len(v), 3) for k, v in items.items() if v}}
```"""
    out = [note(f'sec-{s_idx}-h2', f'## {sec_title}', **h_meta), note(f'sec-{s_idx}-intro', intro)]
    for t in range(2 if s_idx in (2, 6) else 1):
        st['md_tbl'] += 1
        r_cnt = tbl_rows if t == 0 else max(12, tbl_rows - 6)
        t_meta = {'skipped': True} if (s_idx == 4 and t == 0) else {}
        out.append(note(f'sec-{s_idx}-mdtbl-{t}',
            f"### Markdown Table {st['md_tbl']} ({r_cnt} rows x {tbl_cols} cols)\n\n{_md_table(r_cnt, tbl_cols, st['md_tbl'])}", **t_meta))
    notes_a = f"""### Subsection {s_idx}.1 — Operational Notes

1. Measure OS renderer RSS separately from V8 heap to catch font, image, and compositor memory.
2. Verify that collapsing inputs (`i_collapsed`) and outputs (`o_collapsed`) preserves cell chain borders.
3. Check sticky reference pane and outline rail scrolling across `{tbl_rows}`-row tables.

- [x] Baseline captured on vanilla Solveit
- [x] Re-measured with CRAFT deployed
- [ ] Compare with Chrome MV3 Monaco blocker active"""
    out.append(note(f'sec-{s_idx}-notes-a', notes_a, **({'i_collapsed': 1} if s_idx == 3 else {})))
    paras = ' '.join(f'Paragraph {p} in section {s_idx} simulates realistic technical documentation inside a Solveit dialog, mixing inline code like `window.__craftCMCore.onCells`, selectors like `.editable[data-mtype]`, and numeric metrics ({p * 17.4:.1f} ms).'
        for p in range(1, 5))
    out.append(note(f'sec-{s_idx}-notes-b', f'#### Deep Detail {s_idx}.1.a\n\n{paras}', **({'skipped': True} if s_idx in (2, 5) else {})))
    if s_idx in (1, 3, 5, 6):
        notes_c = f"""### Subsection {s_idx}.2 — Edge-Case Matrix

- Nested code block inside list:
  ```js
  const cells = document.querySelectorAll('#dialog-container > .editable');
  console.log('section {s_idx} cells:', cells.length);
  ```
- Secondary bullet with `inline_identifier_{s_idx}` and **emphasis**."""
        out.append(note(f'sec-{s_idx}-notes-c', notes_c))
    return out


def _code_meta(s_idx: int, j: int) -> dict:
    if j == 1 and s_idx in (1, 4): return dict(i_collapsed=1, o_collapsed=0)
    if j == 2 and s_idx in (1, 5): return dict(i_collapsed=0, o_collapsed=1)
    if j == 3 and s_idx in (2, 5): return dict(collapsed=True, i_collapsed=1, o_collapsed=1)
    if j == 1 and s_idx in (2, 6): return dict(skipped=1)
    if j == 3 and s_idx in (1, 3): return {'nbdev': {'export': 'true'}}
    if j == 2 and s_idx == 3: return dict(pinned=True)
    return {}


def _build_code_cell(s_idx: int, sec_title: str, base_sec: float, j: int, st: dict):
    c_idx = st['code']
    st['code'] += 1
    sec_dur = round(base_sec + (j % 3) * 0.15, 2)
    outs = [stream_out(f'[{c_idx:02d}] {sec_title} step {j+1}: 48,200 iters in {sec_dur:.2f}s (checksum={math.sin(c_idx):.4f})\n')]
    if (j == 0) or (s_idx in (2, 6) and j == 2):
        st['html_tbl'] += 1
        h_rows, h_cols = (28, 10) if s_idx in (2, 6) else (16, 8)
        extra = f"display(HTML('<table><thead><tr><th>k</th><th>v</th></tr></thead><tbody><tr><td>step</td><td>{c_idx}</td></tr></tbody></table>'))"
        src = _timed_workload_code(c_idx, f"{sec_title} / HTML table {st['html_tbl']}", sec_dur, extra)
        outs.append(html_out(_html_table(h_rows, h_cols, st['html_tbl']), f"HTML Table {st['html_tbl']} ({h_rows}x{h_cols})"))
    elif s_idx == 4 and j == 2:
        src = f"""# Workload {c_idx:02d}: Simulated budget guard check (~{sec_dur:.1f}s before guard)
time.sleep({sec_dur:.2f})
def check_budget(tokens, limit=120000):
    if tokens > limit: raise ValueError(f'budget threshold exceeded: {{tokens}} tokens > {{limit}} limit')
check_budget(142850)
"""
        outs = [_traceback_out()]
    else: src = _timed_workload_code(c_idx, f'{sec_title} step {j+1}', sec_dur)
    meta = _code_meta(s_idx, j)
    if 'nbdev' in meta: src = '#| export\n' + src
    if j == 3 and s_idx in (4, 6):
        outs.append(stream_out(''.join(f'2026-11-25 00:{s_idx:02d}:{k:02d} INFO  chunk={k:03d} nodes={1200 + k*37} heap_mb={14.2 + k*0.08:.2f}\n' for k in range(35))))
    return code(f'code-{c_idx:02d}', src, outputs=outs, **meta)


def _build_prompt_cell(s_idx: int, tbl_rows: int, tbl_cols: int, st: dict):
    st['prompt'] += 1
    p_idx = st['prompt']
    p_meta = (dict(skipped=True) if p_idx in (3, 9) else dict(i_collapsed=0, o_collapsed=1) if p_idx == 5
        else dict(pinned=True) if p_idx == 8 else dict(collapsed=True, i_collapsed=1, o_collapsed=1) if p_idx == 11 else {})
    if p_idx % 3 == 1:
        p_txt = f'Quick check #{p_idx}: summarize section {s_idx} status in two lines.'
        r_md = f'Section {s_idx} completed cleanly with `{tbl_rows}` table rows and zero idle layout churn.\n\nNo regressions detected in inline editing.'
    elif p_idx % 3 == 2:
        p_txt = f'Analyze the trade-offs in section {s_idx} and suggest one concrete optimization.'
        r_md = f"""### Findings for Section {s_idx}

Measuring renderer RSS alongside V8 heap isolates font and DOM costs from JavaScript allocations:

- **Observer scope:** Guarding unchanged attribute writes prevents `MutationObserver` feedback loops.
- **Table wrappers:** Wrapping wide `{tbl_cols}`-column tables avoids horizontal page overflow.
- **Code snippet:**
  ```python
  def ratio(after_mb, before_mb):
      return round((1 - after_mb / before_mb) * 100, 1)
  print(ratio(279.2, 472.0))
  ```
"""
    else:
        p_txt = f'Give a detailed performance breakdown for section {s_idx} including a comparison table and verification steps.'
        tbl = _md_table(8, 6, 50 + p_idx)
        r_md = f"""### Detailed Performance Breakdown (Prompt #{p_idx})

When a Solveit dialog grows past 80 cells with mixed tables and collapsed states, three subsystems dominate browser cost: initial webfont decoding, Blink layout trees for wide tables, and script initialization.

{tbl}

#### Recommended Verification

1. Load `performance_fixture` in vanilla Solveit and record renderer RSS after 15 seconds idle.
2. Load with CRAFT enabled and confirm idle layouts stay at `0`.
3. Load with the MV3 Monaco blocker and verify `monacoEditors === 0` and zero console errors.

```js
const stats = {{
  cells: document.querySelectorAll('#dialog-container > .editable').length,
  tables: document.querySelectorAll('#dialog-container table').length,
  fullEditor: Boolean(document.getElementById('full_editor')),
}};
console.table(stats);
```

All checks above are non-destructive and safe to run on live dialogs."""
    return prompt(f'prompt-{p_idx:02d}', p_txt, r_md, **p_meta)


@call_parse
def build_performance_fixture(
    out_path: Path = DEFAULT_OUT, # Output path for the generated Solveit dialog fixture
) -> dict:
    "Generate the heavy `performance_fixture.ipynb` Solveit dialog."
    hdr_md = """# Performance Stress Fixture (`performance_fixture`)

Heavy Solveit dialog designed to stress-test browser RAM, DOM rendering, table sorting, syntax highlighting, outline navigation, collapsed/skipped/pinned states, and live cell execution (~60s total compute across all code cells).

- [x] 16 rich tables (8 Markdown + 8 HTML DataFrame outputs)
- [x] 28 runnable Python code cells calibrated to ~60s total compute
- [x] 36 Markdown cells across nested heading levels
- [x] 12 prompt cells with short, medium, and long AI responses
- [x] Mixed visual states: `skipped`, `i_collapsed`, `o_collapsed`, both collapsed, `pinned`, `#| export`, `heading_collapsed`, `raw`, and ANSI traceback"""
    setup_src = """# Pinned benchmark helper
BENCH_RESULTS = []

def record(name, dt, rows=0):
    BENCH_RESULTS.append(dict(name=name, sec=round(dt, 3), rows=rows))
    return BENCH_RESULTS[-1]

print('Benchmark harness ready')"""
    cells = [note('hdr-0', hdr_md, pinned=True),
        code('setup-imports', 'import hashlib, math, time\nfrom IPython.display import HTML, display', pinned=True),
        code('setup-pinned', setup_src, outputs=[stream_out('Benchmark harness ready\n')], pinned=True),
        raw('raw-0', 'fixture: performance_fixture\ntarget_compute_seconds: 60\ntables: 16\ncode_cells: 28\nmarkdown_cells: 36\nprompt_cells: 12\n')]

    st = dict(code=1, md_tbl=0, html_tbl=0, prompt=0)
    for s_idx, (sec_title, base_sec, tbl_rows, tbl_cols) in enumerate(SECTION_SPECS, 1):
        cells.extend(_section_notes(s_idx, sec_title, base_sec, tbl_rows, tbl_cols, st))
        n_code = 5 if s_idx in (2, 5) else 4
        for j in range(n_code): cells.append(_build_code_cell(s_idx, sec_title, base_sec, j, st))
        for _ in range(2): cells.append(_build_prompt_cell(s_idx, tbl_rows, tbl_cols, st))

    cells.append(raw('raw-1', '[benchmark]\nname = "performance_fixture"\nexpected_runtime_s = 60\n'))
    cells.append(note('footer-note', '## Benchmark Summary\n\nUse `craft-cdp` or Chrome Task Manager to compare this dialog between vanilla Solveit and deployed CRAFT.'))

    out_path = Path(out_path)
    dlg = Dialog(messages=cells, meta={'solveit': dict(mode='learning', use_tools=True)})
    dlg.validate()
    dlg.save(out_path)
    counts = Counter(c.msg_type for c in cells)
    res = dict(path=str(out_path), total_cells=len(cells), code_cells=counts['code'], prompt_cells=counts['prompt'],
        markdown_cells=counts['note'], raw_cells=counts['raw'], md_tables=st['md_tbl'], html_tables=st['html_tbl'],
        size_kb=round(out_path.stat().st_size / 1024, 1))
    if is_cli(): print(dumps(res, indent=2))
    return res
