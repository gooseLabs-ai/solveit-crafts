"""Generate 7 extensive Solveit dialog fixtures under `dev/fixtures/`.

Fixtures:
- ml_workflow.ipynb: ML training loop, metrics, plots, traceback, debugging prompts
- data_analysis.ipynb: EDA, DataFrames, SQL/pandas queries, charts, prompt analysis
- long_form_essay.ipynb: multi-chapter essay (H1-H4), prose, quotes, lists, editorial prompts
- tech_project_chat.ipynb: 22-turn technical project chat with fenced code blocks and trade-offs
- image_studio.ipynb: prompts, markdown notes, and code outputs with 16+ real PNG images
- tables_showcase.ipynb: 20+ Markdown and HTML DataFrame tables (narrow, wide, multi-index, styled)
- mermaid_and_latex.ipynb: 6 Mermaid diagrams and extensive LaTeX (`$$...$$`, `\[...\]`, `$...$`, `\(...\)`)
"""

import base64, hashlib, math, random, struct, zlib
from aidialog.dialog import Dialog, Message
from fastcore.script import call_parse, is_cli
from fastcore.utils import Path, dumps
from fastcore.xml import Table, Thead, Tbody, Tr, Th, Td, to_xml

DEFAULT_OUT_DIR = Path(__file__).resolve().parent / 'fixtures'


def _cid(tag: str) -> str:
    return hashlib.sha1(tag.encode()).hexdigest()[:8]


def _note(tag: str, src: str, **meta): return Message(src, id=_cid(tag), msg_type='note', meta=meta or None)
def _code(tag: str, src: str, outputs=None, **meta): return Message(src, output=outputs or [], id=_cid(tag), msg_type='code', meta=meta or None)
def _prompt(tag: str, prompt_txt: str, reply_md: str, **meta): return Message(prompt_txt, output=reply_md, id=_cid(tag), msg_type='prompt', meta=meta or None)
def _stream(text: str) -> dict: return {'output_type': 'stream', 'name': 'stdout', 'text': text}
def _html_out(html: str, plain: str = '<HTML Table>') -> dict:
    return {'output_type': 'display_data', 'data': {'text/html': html, 'text/plain': plain}, 'metadata': {}}


def _err_out(ename: str, evalue: str, lines: list[str]) -> dict:
    return {'output_type': 'error', 'ename': ename, 'evalue': evalue, 'traceback': lines}


def _png_bytes(w: int, h: int, px_fn) -> bytes:
    raw = bytearray()
    for y in range(h):
        raw.append(0)
        for x in range(w):
            r, g, b = px_fn(x, y)
            raw.extend((max(0, min(255, int(r))), max(0, min(255, int(g))), max(0, min(255, int(b)))))
    def _chunk(tag: bytes, data: bytes) -> bytes:
        return struct.pack('>I', len(data)) + tag + data + struct.pack('>I', zlib.crc32(tag + data) & 0xffffffff)
    ihdr = struct.pack('>IIBBBBB', w, h, 8, 2, 0, 0, 0)
    return b'\x89PNG\r\n\x1a\n' + _chunk(b'IHDR', ihdr) + _chunk(b'IDAT', zlib.compress(bytes(raw), 6)) + _chunk(b'IEND', b'')


def _png_b64(w: int, h: int, px_fn) -> str:
    return base64.b64encode(_png_bytes(w, h, px_fn)).decode('ascii')


def _img_out(b64: str, alt: str = '<PNG Image>') -> dict:
    return {'output_type': 'display_data', 'data': {'image/png': b64, 'text/plain': alt}, 'metadata': {}}


def _img_md(b64: str, alt: str) -> str:
    return f'![{alt}](data:image/png;base64,{b64})'


def _plot_png(w: int, h: int, curves: list[tuple[list[float], tuple[int, int, int]]], bars: list[float] = None) -> str:
    pad = 18
    pw, ph = w - 2 * pad, h - 2 * pad
    bg = (22, 24, 34)
    grid = (42, 46, 66)
    axis = (120, 130, 165)
    buf = [[bg for _ in range(w)] for _ in range(h)]
    for i in range(5):
        gy = pad + int(ph * i / 4)
        for x in range(pad, w - pad): buf[gy][x] = grid
    for x in range(pad, w - pad): buf[h - pad][x] = axis
    for y in range(pad, h - pad): buf[y][pad] = axis
    if bars:
        mx = max(bars) or 1.0
        bw = max(2, pw // len(bars) - 3)
        for i, v in enumerate(bars):
            x0 = pad + 4 + i * (pw // len(bars))
            bh = int((v / mx) * (ph - 4))
            for y in range(h - pad - bh, h - pad):
                for x in range(x0, min(w - pad, x0 + bw)): buf[y][x] = (122, 162, 247)
    for ys, col in curves:
        lo, hi = min(ys), max(ys)
        span = (hi - lo) or 1.0
        pts = [(pad + int(i * (pw - 1) / max(1, len(ys) - 1)), h - pad - int(((v - lo) / span) * (ph - 6)) - 3) for i, v in enumerate(ys)]
        for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
            steps = max(abs(x1 - x0), abs(y1 - y0), 1)
            for s in range(steps + 1):
                x = x0 + (x1 - x0) * s // steps
                y = y0 + (y1 - y0) * s // steps
                for dy in (-1, 0, 1):
                    for dx in (-1, 0, 1):
                        if 0 <= y + dy < h and 0 <= x + dx < w: buf[y + dy][x + dx] = col
    return _png_b64(w, h, lambda x, y: buf[y][x])


def _heatmap_png(w: int, h: int, mat: list[list[float]]) -> str:
    rows, cols = len(mat), len(mat[0])
    mx = max(max(r) for r in mat) or 1.0
    def px(x, y):
        r, c = min(rows - 1, y * rows // h), min(cols - 1, x * cols // w)
        if x % (w // cols) < 2 or y % (h // rows) < 2: return (26, 27, 38)
        t = mat[r][c] / mx
        return (30 + 170 * t, 45 + 145 * t, 90 + 155 * (1 - 0.3 * t))
    return _png_b64(w, h, px)


def _pattern_png(w: int, h: int, mode: str) -> str:
    pal = [(122, 162, 247), (158, 206, 106), (224, 175, 104), (247, 118, 142), (187, 154, 247), (125, 207, 255)]
    def px(x, y):
        u, v = x / max(1, w - 1), y / max(1, h - 1)
        if mode == 'gradient': return (40 + 185 * u, 60 + 140 * v, 190 - 90 * u)
        if mode == 'checker':
            c = ((x // 16) + (y // 16)) % 2
            return (122, 162, 247) if c else (30, 34, 52)
        if mode == 'waves':
            s = 0.5 + 0.5 * math.sin(u * 14 + math.cos(v * 8))
            return (35 + 150 * s, 90 + 120 * (1 - s), 160 + 80 * s)
        if mode == 'palette': return pal[min(len(pal) - 1, int(u * len(pal)))]
        if mode == 'radial':
            d = math.hypot(u - 0.5, v - 0.5) * 2
            t = max(0.0, 1.0 - d)
            return (247 * t + 24 * (1 - t), 118 * t + 28 * (1 - t), 142 * t + 48 * (1 - t))
        if mode == 'sepia':
            r, g, b = 40 + 185 * u, 60 + 140 * v, 190 - 90 * u
            return (0.39 * r + 0.77 * g + 0.19 * b, 0.35 * r + 0.69 * g + 0.17 * b, 0.27 * r + 0.53 * g + 0.13 * b)
        if mode == 'invert': return (215 - 185 * u, 195 - 140 * v, 65 + 90 * u)
        if mode == 'edges':
            d = abs(math.sin(u * 12) * math.cos(v * 12))
            e = 240 if d < 0.08 else 22
            return (e * 0.55, e * 0.85, e)
        if mode == 'mosaic':
            idx = ((x // 20) * 7 + (y // 20) * 13) % len(pal)
            return pal[idx]
        if mode == 'stripes':
            return pal[(x // 12 + y // 24) % len(pal)]
        return (80, 100, 140)
    return _png_b64(w, h, px)


def _md_tbl(hdrs: list[str], rows: list[list[str]], aligns: list[str] = None) -> str:
    sep = aligns or ['---'] * len(hdrs)
    lines = ['| ' + ' | '.join(hdrs) + ' |', '| ' + ' | '.join(sep) + ' |']
    lines.extend('| ' + ' | '.join(str(v) for v in r) + ' |' for r in rows)
    return '\n'.join(lines)


def _html_tbl(hdrs: list[str], rows: list[list[str]], klass: str = 'dataframe', multi_hdr=None, style_fn=None) -> str:
    if multi_hdr:
        head_rows = [Tr(*[Th(lbl, colspan=cs) if cs > 1 else Th(lbl) for lbl, cs in grp]) for grp in multi_hdr]
    else:
        head_rows = [Tr(*[Th(h) for h in hdrs])]
    trs = []
    for ri, r in enumerate(rows):
        tds = [Td(str(v), style=style_fn(ri, ci, v)) if style_fn and style_fn(ri, ci, v) else Td(str(v)) for ci, v in enumerate(r)]
        trs.append(Tr(*tds))
    return to_xml(Table(Thead(*head_rows), Tbody(*trs), klass=klass), indent=False)


def mk_ml_workflow() -> list[Message]:
    rng = random.Random(101)
    tr_loss = [round(2.35 * math.exp(-0.24 * e) + 0.14 + rng.uniform(-0.02, 0.02), 4) for e in range(18)]
    va_loss = [round(2.40 * math.exp(-0.20 * e) + 0.24 + (0.015 * max(0, e - 11)), 4) for e in range(18)]
    va_acc = [round(min(0.955, 0.42 + 0.54 * (1 - math.exp(-0.27 * e))), 4) for e in range(18)]
    loss_png = _plot_png(360, 180, [(tr_loss, (122, 162, 247)), (va_loss, (247, 118, 142))])
    acc_png = _plot_png(360, 180, [(va_acc, (158, 206, 106))])
    cm_mat = [[412, 18, 9, 4], [14, 389, 22, 11], [7, 19, 405, 16], [5, 12, 14, 428]]
    cm_png = _heatmap_png(220, 220, cm_mat)

    sweep_rows = [
        ['run-01', '3e-4', '32', '0.01', 'cosine', '0.418', '0.884', '14.2m'],
        ['run-02', '1e-3', '32', '0.01', 'cosine', '0.362', '0.912', '14.1m'],
        ['run-03', '1e-3', '64', '0.05', 'onecycle', '0.291', '0.938', '10.8m'],
        ['run-04', '2e-3', '64', '0.05', 'onecycle', '0.314', '0.931', '10.7m'],
        ['run-05', '1e-3', '128', '0.10', 'onecycle', '0.349', '0.919', '8.4m'],
        ['run-06', '5e-4', '64', '0.05', 'cosine', '0.305', '0.934', '10.9m'],
    ]
    cls_rows = [
        ['0: invoice', '443', '0.941', '0.930', '0.935', '0.018'],
        ['1: receipt', '436', '0.888', '0.892', '0.890', '0.029'],
        ['2: contract', '447', '0.900', '0.906', '0.903', '0.024'],
        ['3: memo', '459', '0.932', '0.932', '0.932', '0.015'],
    ]
    epoch_log = '\n'.join(f'epoch {e+1:02d}/18 | train_loss={tr_loss[e]:.4f} | val_loss={va_loss[e]:.4f} | val_acc={va_acc[e]:.3%}' for e in range(18))

    return [
        _note('ml-h1', '# Machine Learning Workflow: Document Classifier Fine-Tuning\n\nEnd-to-end experiment notebook covering dataset stratification, PyTorch training loop, hyperparameter sweep, calibration plots, and gradient-stability debugging.'),
        _note('ml-h2-data', '## 1. Dataset Split & Class Balance\n\nStratified 80/10/10 split across 17,850 labeled documents with length bucketing to minimize padding waste.'),
        _code('ml-c-split', "from collections import Counter\nsplits = {'train': 14280, 'valid': 1785, 'test': 1785}\nfor k, n in splits.items(): print(f'{k:5s}: {n:,} docs')",
              [_stream('train: 14,280 docs\nvalid: 1,785 docs\ntest : 1,785 docs\n'), _html_out(_html_tbl(['class', 'support', 'precision', 'recall', 'f1', 'ece'], cls_rows), '<Class Summary>')]),
        _prompt('ml-p-leak', 'Check whether document-template IDs can leak across train and valid splits if we stratify only by label.',
                'Yes—if multiple invoices come from the same vendor template, a label-only split puts near-identical layouts in both `train` and `valid` and inflates validation F1 by 3–6 points.\n\nUse `StratifiedGroupKFold` grouped by `vendor_hash`:\n\n```python\nfrom sklearn.model_selection import StratifiedGroupKFold\n\nsgkf = StratifiedGroupKFold(n_splits=10)\ntrain_idx, valid_idx = next(sgkf.split(df, df["label"], groups=df["vendor_hash"]))\nassert set(df.iloc[train_idx]["vendor_hash"]).isdisjoint(df.iloc[valid_idx]["vendor_hash"])\n```\n\nRe-run the split audit cell after switching so the baseline metrics reflect true out-of-vendor generalization.'),
        _note('ml-h2-train', '## 2. Training Loop & Learning Curves\n\nAdamW with cosine/OneCycle schedules, bf16 autocast, and gradient norm clipping at `1.0`.'),
        _code('ml-c-train', 'for epoch in range(1, 19):\n    tr = train_one_epoch(model, train_dl, opt, sched)\n    va, acc = evaluate(model, valid_dl)\n    history.append((epoch, tr, va, acc))',
              [_stream(epoch_log + '\n')]),
        _code('ml-c-curves', 'plot_learning_curves(history)  # blue=train_loss, red=val_loss; green=val_acc',
              [_img_out(loss_png, '<Train vs Val Loss Curve>'), _img_out(acc_png, '<Validation Accuracy Curve>')]),
        _note('ml-h2-sweep', '## 3. Hyperparameter Sweep\n\n' + _md_tbl(['Run', 'LR', 'Batch', 'WD', 'Schedule', 'Val Loss', 'Val Acc', 'Wall'], sweep_rows, ['---', '---:', '---:', '---:', '---', '---:', '---:', '---:'])),
        _code('ml-c-cm', 'plot_confusion_matrix(y_true, y_pred, labels=CLASSES)', [_img_out(cm_png, '<4x4 Confusion Matrix>')]),
        _note('ml-h2-err', '## 4. Debugging Gradient Explosion at LR=5e-3'),
        _code('ml-c-err', 'opt = torch.optim.AdamW(model.parameters(), lr=5e-3)\nloss = step_batch(model, batch)\nif not torch.isfinite(loss): raise FloatingPointError(f"Non-finite loss at step 412: {loss}")',
              [_err_out('FloatingPointError', 'Non-finite loss at step 412: nan', [
                  '\x1b[0;31m---------------------------------------------------------------------------\x1b[0m',
                  '\x1b[0;31mFloatingPointError\x1b[0m                        Traceback (most recent call last)',
                  'Cell \x1b[0;32mIn[9], line 3\x1b[0m',
                  '\x1b[1;32m----> 3\x1b[0m if not torch.isfinite(loss): raise FloatingPointError(f"Non-finite loss at step 412: {loss}")',
                  '\x1b[0;31mFloatingPointError\x1b[0m: Non-finite loss at step 412: nan',
              ])]),
        _prompt('ml-p-nan', 'Why did `lr=5e-3` diverge at step 412 even with gradient clipping at 1.0?',
                'Two causes usually compound here:\n\n1. **No warmup steps:** Large early AdamW updates push LayerNorm scales into saturation before second-moment estimates stabilize.\n2. **Clipping after fp16 overflow:** If you used `float16` instead of `bfloat16` without `GradScaler.unscale_(opt)` before `clip_grad_norm_`, infinities survive clipping.\n\nFix both:\n\n```python\nscaler.unscale_(opt)\ngrad_norm = torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0)\nscaler.step(opt)\nscaler.update()\n```\n\nAdd a 5% linear warmup (`pct_start=0.05`) and log `grad_norm` every 25 steps.'),
        _note('ml-h2-export', '## 5. Checkpoint Export & Quantization Notes\n\nSelected `run-03` (`val_acc=0.938`, `val_loss=0.291`). Exported ONNX fp16 weights (`114 MB`) and verified `<0.15%` accuracy drift on the held-out test set.'),
    ]


def mk_data_analysis() -> list[Message]:
    rng = random.Random(202)
    months = [f'2026-{m:02d}' for m in range(1, 13)]
    rev = [round(410 + 28 * i + (45 if i in (10, 11) else 0) - (55 if i == 7 else 0) + rng.uniform(-12, 12), 1) for i in range(12)]
    churn = [round(3.1 + (1.9 if i == 7 else 0.0) + rng.uniform(-0.25, 0.25), 2) for i in range(12)]
    ts_png = _plot_png(380, 180, [(rev, (122, 162, 247)), ([c * 120 for c in churn], (247, 118, 142))])
    hist_png = _plot_png(380, 160, [], bars=[12, 28, 49, 86, 112, 95, 64, 41, 23, 14, 8, 5])

    cohort_rows = [[m, f'{1200 + i * 95:,}', f'{rev[i]:.1f}k', f'{churn[i]:.2f}%', f'{100 - churn[i] * 3:.1f}%', f'${rev[i]*1000/(1200+i*95):.0f}'] for i, m in enumerate(months)]
    reg_rows = [
        ['North America', '6,420', '$3,280k', '2.8%', '44.2%', '+14.1%'],
        ['Europe', '4,890', '$2,190k', '3.1%', '38.7%', '+11.6%'],
        ['LATAM', '2,310', '$780k', '4.4%', '31.5%', '+22.8%'],
        ['APAC', '3,140', '$1,410k', '3.5%', '35.9%', '+18.4%'],
    ]
    return [
        _note('da-h1', '# Exploratory Data Analysis: SaaS Revenue & Retention (FY 2026)\n\nInvestigating monthly ARR growth, regional conversion, and the August churn anomaly.'),
        _note('da-h2-ingest', '## 1. Schema Audit & Monthly Rollup'),
        _code('da-c-sql', "SELECT month, active_orgs, arr_k, churn_pct, nrr_pct, arpu\nFROM analytics.monthly_saas_rollup\nWHERE year = 2026\nORDER BY month;",
              [_html_out(_html_tbl(['month', 'active_orgs', 'arr', 'churn_pct', 'nrr_pct', 'arpu'], cohort_rows), '<Monthly Rollup DF>')]),
        _code('da-c-ts', 'plot_revenue_and_churn(df)  # blue=ARR($k), red=scaled churn%', [_img_out(ts_png, '<Monthly Revenue vs Churn>')]),
        _note('da-h2-reg', '## 2. Regional Breakdown\n\n' + _md_tbl(['Region', 'Active Orgs', 'ARR', 'Monthly Churn', 'Activation', 'YoY Growth'], reg_rows, ['---', '---:', '---:', '---:', '---:', '---:'])),
        _code('da-c-hist', 'plot_session_duration_hist(events)  # 12 buckets (0..60m)', [_img_out(hist_png, '<Session Duration Histogram>')]),
        _prompt('da-p-aug', 'Why did churn jump to 5.0% in 2026-08 while ARR dipped by ~$55k?',
                "Segmenting cancellations by plan tier and billing event shows 68% of the August churn came from annual-to-monthly self-serve accounts hit by the July 28 seat-pricing migration without a grace banner.\n\nQuick verification query:\n\n```sql\nSELECT migration_cohort, count(*) AS cancels, round(sum(mrr_lost), 1) AS mrr_lost\nFROM billing.cancellations\nWHERE canceled_at BETWEEN '2026-08-01' AND '2026-08-31'\nGROUP BY 1\nORDER BY mrr_lost DESC;\n```\n\nCohort retention rebounded to baseline (`3.1%`) in September once the 30-day grandfathering credit rolled out."),
        _code('da-c-cohort', "df.groupby('migration_cohort')[['cancels', 'mrr_lost']].sum()",
              [_html_out(_html_tbl(['migration_cohort', 'cancels', 'mrr_lost_k', 'recovered_sep'], [
                  ['legacy_seat_migrated', '142', '$37.4k', '51%'],
                  ['annual_renewal_unassisted', '38', '$11.2k', '24%'],
                  ['organic_voluntary', '29', '$6.8k', '10%'],
              ]), '<Cancellation Cohort DF>')]),
        _note('da-h2-summary', '## 3. Recommendations\n\n- Gate future billing migrations behind a 30-day in-app notice and automated proration preview.\n- Prioritize LATAM onboarding localization (+22.8% YoY growth despite highest churn at 4.4%).\n- Track weekly activation cohorts alongside monthly ARR so friction shows up 3 weeks earlier.'),
    ]


def mk_long_form_essay() -> list[Message]:
    paras = [
        ('## 1. The Illusion of Static Code',
         'For half a century, software engineering organized itself around the file as a frozen artifact. We edit dead text in one window, hand it to a compiler or interpreter in another, and reconstruct the living behavior of the program inside our own heads. That separation made sense when memory was measured in kilobytes and terminal redraws ran at 300 baud. Every byte of state had to be earned, and the cheapest possible representation of a program was a linear strip of ASCII characters.\n\n'
         'Yet the moment a system grows past a few thousand lines, the gap between static text and runtime behavior becomes the dominant cost of comprehension. Engineers spend far more hours reconstructing invariants—what values actually arrive at a boundary, which branch executes on real traffic, how a layout engine resolves a subtle constraint—than typing new syntax. Legibility is therefore not merely a typographic virtue; it is an architectural property of how closely a medium keeps intention, execution, and evidence in the same field of view.'),
        ('### 1.1 Literate Lineage and Notebooks',
         'Donald Knuth proposed literate programming as an inversion of priorities: write primarily for a human reader, and let a mechanical tangle pass assemble the source order demanded by the compiler. Decades later, computational notebooks rediscovered a complementary axis: interleaving prose, executable fragments, and live outputs—tables, plots, traces—directly in the document.\n\n'
         '> "Instead of imagining that our main task is to instruct a computer what to do, let us concentrate rather on explaining to human beings what we want a computer to do." — Donald Knuth\n\n'
         'When notebooks fail, they rarely fail because prose and code live together. They fail because hidden mutable state, unreviewed cell order, and noisy JSON diffs erode trust. Solving those mechanical problems—clean exports, deterministic execution, hash-verified cell edits—lets the medium keep its explanatory power without sacrificing engineering rigor.'),
        ('## 2. Ergonomics as First-Class Architecture',
         'Every tool encodes an implicit theory of attention. A cluttered toolbar steals vertical space on a small screen; an inconsistent shortcut forces a micro-pause hundreds of times a day; a sluggish scroll handler breaks the illusion that you are manipulating physical ink on paper. Small frictions compound nonlinearly because they interrupt working memory right when a complex mental model is most fragile.\n\n'
         '#### 2.1 Four Principles for Responsive Interfaces\n\n'
         '1. **Direct manipulation over modal indirection:** controls should sit beside the object they act on rather than behind three nested menus.\n'
         '2. **Graceful density across viewports:** desktop screens reward peripheral context (outlines, trees, split panes), while mobile screens demand uncluttered reading flow and thumb-reachable primary actions.\n'
         '3. **Honest feedback:** every visual affordance—an icon, a checkmark, a focus ring—must correspond to the actual side effect that occurred.\n'
         '4. **Zero-surprise recovery:** destructive actions need explicit confirmation or instant undo; async transitions should never leave stale UI chrome stranded.'),
        ('## 3. Collaborative Dialogs with Models',
         'Interactive dialogs with language models introduce a third voice into the document: neither pure author prose nor deterministic program output, but an iterative collaborator that proposes code, critiques assumptions, and synthesizes evidence. Treating prompts and replies as first-class cells changes the rhythm of exploration.\n\n'
         '- Exploratory questions stay anchored to the exact code and outputs that motivated them.\n'
         '- Useful derivations can be promoted into clean library cells, while dead ends can be collapsed or omitted from context.\n'
         '- Readers returning weeks later see not only the final artifact, but the design constraints and falsified hypotheses that shaped it.'),
        ('## 4. Epilogue: Craft at Human Scale',
         'The best software tools feel quieter the longer you use them. Their rough edges disappear because someone cared enough to measure a scroll offset on a 390-pixel viewport, verify that a copy icon really writes to the clipboard, and keep the underlying codebase small enough to hold in one mind. Craft is not ornament layered on top of engineering; it is what remains when every accidental obstacle between thought and result has been removed.'),
    ]
    cells = [_note('es-h1', '# The Architecture of Legible Software\n\n*An essay on literate systems, attention economics, and human-scale software tools.*')]
    for i, (hdr, body) in enumerate(paras):
        cells.append(_note(f'es-s{i}', f'{hdr}\n\n{body}'))
    cells.append(_prompt('es-p1', 'Tighten the transition between Section 1.1 and Section 2 so the jump from notebook mechanics to UI ergonomics feels earned.',
                         'Add a one-sentence bridge at the end of Section 1.1:\n\n> Once the document model is trustworthy, the remaining bottleneck shifts from storage semantics to the tactile ergonomics of reading, navigating, and editing live cells.\n\nThat connects deterministic notebook tooling directly to attention and interface design in Section 2.'))
    cells.append(_prompt('es-p2', 'Suggest two concrete historical counterexamples I should acknowledge in Section 1.',
                         '1. **Smalltalk-80 image browsers:** kept live objects and source together decades before web notebooks, though image opacity created its own version-control friction.\n2. **Spreadsheets (VisiCalc / Excel):** the most widely adopted live-reactive programming medium in history, proving non-programmers thrive when values and formulas share a canvas.'))
    return cells


def mk_tech_project_chat() -> list[Message]:
    turns = [
        ('We are building `chronos-queue`, a lightweight durable task queue backed by SQLite + `asyncio`. Should we use WAL mode with a single writer loop or multiple pooled connections?',
         'Use **WAL mode (`PRAGMA journal_mode=WAL`)** with a **single serialized writer coroutine** (or dedicated writer connection) plus read-only connections for dashboard/status queries.\n\n```sql\nPRAGMA journal_mode = WAL;\nPRAGMA synchronous = NORMAL;\nPRAGMA busy_timeout = 5000;\n```\n\nThat eliminates `SQLITE_BUSY` write contention completely while letting status endpoints read without blocking job claims.'),
        ('Show me the minimal schema for `jobs` supporting delayed runs, retries with exponential backoff, and dead-letter inspection.',
         "```sql\nCREATE TABLE IF NOT EXISTS jobs (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  queue TEXT NOT NULL DEFAULT 'default',\n  payload TEXT NOT NULL,\n  state TEXT NOT NULL DEFAULT 'queued', -- queued|running|done|dead\n  run_at REAL NOT NULL,\n  attempts INTEGER NOT NULL DEFAULT 0,\n  max_attempts INTEGER NOT NULL DEFAULT 5,\n  lease_until REAL,\n  last_error TEXT,\n  created_at REAL NOT NULL\n);\nCREATE INDEX IF NOT EXISTS idx_jobs_claim ON jobs(queue, state, run_at);\n```"),
        ('How do we claim the next ready job atomically in SQLite 3.35+ without double-dispatching?',
         "Use `UPDATE ... RETURNING` with a subquery ordered by `run_at, id`:\n\n```sql\nUPDATE jobs\nSET state = 'running', attempts = attempts + 1, lease_until = :now + :lease_s\nWHERE id = (\n  SELECT id FROM jobs\n  WHERE queue = :queue AND state = 'queued' AND run_at <= :now\n  ORDER BY run_at, id LIMIT 1\n)\nRETURNING *;\n```\n\nBecause SQLite executes the `UPDATE` under a write lock, two workers can never claim the same row."),
        ('What happens if a worker crashes mid-job while `state = running`?',
         "Run a lightweight reaper every ~15 seconds that re-queues expired leases (or dead-letters rows that exhausted `max_attempts`):\n\n```sql\nUPDATE jobs\nSET state = CASE WHEN attempts >= max_attempts THEN 'dead' ELSE 'queued' END,\n    run_at = :now + 5,\n    lease_until = NULL,\n    last_error = COALESCE(last_error, 'lease expired')\nWHERE state = 'running' AND lease_until < :now;\n```"),
        ('Should long-running jobs extend their lease via a heartbeat task?',
         'Yes—spawn a child `asyncio.Task` per active job that bumps `lease_until = now + lease_s` every `lease_s / 3` seconds, and cancel it in a `finally:` block when the handler returns or raises.'),
        ('Write the Python `Worker` claim-and-execute loop with graceful SIGTERM shutdown.',
         '```python\nclass Worker:\n    def __init__(self, store, handlers, concurrency=4, lease_s=30.0):\n        self.store, self.handlers, self.sem, self.lease_s = store, handlers, asyncio.Semaphore(concurrency), lease_s\n        self.stopping = asyncio.Event()\n\n    async def run(self):\n        tasks = set()\n        while not self.stopping.is_set():\n            await self.sem.acquire()\n            job = await self.store.claim(lease_s=self.lease_s)\n            if not job:\n                self.sem.release()\n                await asyncio.sleep(0.25)\n                continue\n            t = asyncio.create_task(self._exec(job))\n            tasks.add(t)\n            t.add_done_callback(lambda fut: (tasks.discard(fut), self.sem.release()))\n        if tasks: await asyncio.gather(*tasks, return_exceptions=True)\n```'),
        ('Wait: if `self.stopping` fires while `await self.sem.acquire()` is blocked, shutdown hangs until a slot frees up.',
         'Good catch. Wait on both `self.sem.acquire()` and `self.stopping.wait()` (or let active tasks finish, which naturally releases the semaphore). Even simpler: only call `sem.acquire()` inside a short loop or check `stopping` immediately after waking.'),
        ('How should we compute exponential backoff with jitter so a downed upstream does not cause thundering herds?',
         'Use full jitter capped at `max_delay`:\n\n```python\ndef backoff_delay(attempt: int, base: float = 2.0, cap: float = 300.0) -> float:\n    return random.uniform(0.0, min(cap, base * (2 ** max(0, attempt - 1))))\n```'),
        ('What if we need idempotency keys so duplicate webhook deliveries do not enqueue the same work twice?',
         "Add a nullable `idempotency_key TEXT` column with a partial unique index:\n\n```sql\nCREATE UNIQUE INDEX IF NOT EXISTS idx_jobs_idem\nON jobs(queue, idempotency_key)\nWHERE idempotency_key IS NOT NULL AND state IN ('queued', 'running');\n```\n\nThen `INSERT OR IGNORE` cleanly deduplicates in-flight work while allowing a later retry after completion."),
        ('Should payloads be JSON text or MessagePack blobs?',
         "JSON text. You get `json_extract(payload, '$.user_id')` in SQLite queries for ad-hoc debugging and dead-letter inspection, and the overhead is negligible compared to network/disk I/O."),
        ('How do we expose queue depth and p95 wait latency without scanning the full `jobs` table on every scrape?',
         "Maintain an in-memory rolling ring buffer (last 500 `started_at - created_at` samples) for p95 latency, and query `SELECT state, count(*) FROM jobs WHERE state IN ('queued', 'running', 'dead') GROUP BY state` using the `(queue, state, run_at)` index."),
        ('Can we archive completed jobs after 24 hours without causing a big WAL spike?',
         'Delete in small batches (`LIMIT 1000`) every 5 minutes inside a short transaction, followed by `PRAGMA wal_checkpoint(PASSIVE)` when WAL exceeds 32 MB.'),
        ('What is the cleanest way to test lease expiry and retry backoff without sleeping real seconds?',
         'Inject a `clock=time.time` callable into `JobStore` and `Worker`. Tests pass a mutable `FakeClock` and advance `now += 35.0` deterministically in milliseconds.'),
        ('Draft the `FakeClock` test helper and a lease-recovery test case.',
         '```python\nclass FakeClock:\n    def __init__(self, t=1000.0): self.t = t\n    def __call__(self): return self.t\n    def advance(self, dt): self.t += dt\n\nasync def test_reaper_requeues_expired_lease(tmp_path):\n    clk = FakeClock()\n    store = JobStore(tmp_path / "q.db", clock=clk)\n    jid = await store.enqueue("email", {"to": "a@b.com"})\n    job = await store.claim("email", lease_s=10.0)\n    clk.advance(11.0)\n    assert await store.reap_expired() == 1\n    job2 = await store.claim("email", lease_s=10.0)\n    assert job2.id == jid and job2.attempts == 2\n```'),
        ('What if a handler raises a permanent error (like 400 Bad Request) that should skip retries and go straight to `dead`?',
         'Define a `PermanentError(Exception)` base class. In `_exec`, catch `PermanentError` and call `store.mark_dead(job.id, str(err))` immediately without scheduling a retry.'),
        ('Should we support priority queues or separate named queues?',
         "Start with separate named queues (`high`, `default`, `bulk`) and let workers pass an ordered list `queues=['high', 'default']` checked in order. It avoids priority starvation complexity while covering 95% of real workloads."),
        ('How does a worker avoid busy-polling when all queues are empty?',
         'Use an in-process `asyncio.Event` triggered on `enqueue()` (for single-process deployments) with a fallback `asyncio.wait_for(ev.wait(), timeout=0.5)` so multi-process producers still get picked up within 500 ms.'),
        ('What structured log fields should every job lifecycle event emit?',
         'Emit `job_id`, `queue`, `attempt`, `state`, `wait_ms`, `exec_ms`, and `error_type` (never raw secrets from `payload`).'),
        ('How should we size `concurrency` for mixed CPU-bound and I/O-bound jobs?',
         'Keep I/O-bound handlers on the `asyncio` loop (`concurrency=16..64`), and route CPU-bound handlers to a separate queue/worker backed by `ProcessPoolExecutor(max_workers=os.cpu_count())`.'),
        ('Summarize the final v0.1 architecture as a compact decision table.',
         _md_tbl(['Area', 'Choice', 'Rationale'], [
             ['Storage', 'SQLite WAL + single writer', 'Zero external broker, zero write contention'],
             ['Claiming', 'UPDATE ... RETURNING', 'Atomic single-statement dequeue'],
             ['Crash recovery', 'Lease + 15s reaper', 'Bounded recovery without manual intervention'],
             ['Deduplication', 'Partial unique index', 'Idempotent enqueue for in-flight jobs'],
             ['Testing', 'Injected FakeClock', 'Deterministic millisecond lease/backoff tests'],
         ])),
        ('Any security footguns to watch out for before shipping the admin dead-letter view?',
         'Three things: (1) redact bearer tokens / API keys before rendering `payload` or `last_error` in HTML, (2) require CSRF + auth on replay/delete POST endpoints, and (3) cap replay-all batch sizes so a bad poison pill cannot flood the live queue.'),
        ('Perfect—give me a 5-step rollout checklist for staging.',
         '1. Enable WAL + `busy_timeout` and verify `PRAGMA integrity_check` on boot.\n2. Deploy one worker with `concurrency=4` on the `staging` queue and inject a forced SIGKILL mid-job to verify lease recovery.\n3. Run the `FakeClock` suite plus a 10k-job throughput soak test.\n4. Wire Prometheus/JSON metrics for queue depth, dead-letter count, and p95 wait latency.\n5. Turn on batched 24h archive pruning and confirm WAL size stays below 32 MB.'),
    ]
    cells = [_note('ch-h1', '# Technical Project Chat: Designing `chronos-queue`\n\nAn extensive 22-turn architecture and implementation discussion covering SQLite WAL, atomic job claims, leases, backoff, idempotency, and rollout.')]
    for i, (q, a) in enumerate(turns, 1):
        cells.append(_prompt(f'ch-p{i:02d}', q, a))
    return cells


def mk_image_studio() -> list[Message]:
    specs = [
        ('gradient', 320, 180, 'Linear RGB Gradient (320x180)'),
        ('sepia', 320, 180, 'Sepia Tone Filter (320x180)'),
        ('invert', 320, 180, 'Color-Inverted Output (320x180)'),
        ('waves', 360, 200, 'Procedural Wave Interference (360x200)'),
        ('edges', 360, 200, 'Sobel-Style Edge Map (360x200)'),
        ('radial', 220, 220, 'Radial Glow Sprite (220x220)'),
        ('checker', 220, 220, 'Alpha-Style Checkerboard (220x220)'),
        ('mosaic', 260, 180, 'Tokyo Night Mosaic Tiles (260x180)'),
        ('palette', 420, 90, '6-Color Theme Swatch Bar (420x90)'),
        ('stripes', 480, 130, 'Wide Panoramic Banner (480x130)'),
        ('gradient', 150, 320, 'Tall Portrait Crop (150x320)'),
        ('waves', 150, 320, 'Tall Wave Poster (150x320)'),
        ('radial', 96, 96, 'Thumbnail 96x96 A'),
        ('checker', 96, 96, 'Thumbnail 96x96 B'),
        ('mosaic', 96, 96, 'Thumbnail 96x96 C'),
        ('edges', 96, 96, 'Thumbnail 96x96 D'),
    ]
    imgs = [(_pattern_png(w, h, m), lbl) for m, w, h, lbl in specs]
    return [
        _note('im-h1', '# Image Manipulation & Creation Studio\n\nStress-testing image rendering across prompts, Markdown notes, and multi-image code outputs with varied aspect ratios (wide banners, tall portraits, square sprites, and thumbnail strips).'),
        _note('im-n1', '## 1. Reference Palette & Source Canvas\n\nEmbedded Markdown images (data-URI PNGs):\n\n' + _img_md(*imgs[8]) + '\n\n' + _img_md(*imgs[0])),
        _prompt('im-p1', 'Apply a warm sepia tone and an inverted color negative to the base gradient canvas so we can compare them side by side.',
                'Here are both transformed variants generated from the same 320x180 source canvas:\n\n**Sepia variant:**\n\n' + _img_md(*imgs[1]) + '\n\n**Inverted variant:**\n\n' + _img_md(*imgs[2]) + '\n\n```python\nsepia = apply_matrix(img, SEPIA_3X3)\ninverted = 255 - img\n```'),
        _note('im-h2-code', '## 2. Procedural Synthesis & Filter Pipeline (Code Outputs)'),
        _code('im-c1', 'display(render_waves(360, 200), render_edges(360, 200))', [_img_out(*imgs[3]), _img_out(*imgs[4])]),
        _code('im-c2', 'display(render_radial(220, 220), render_checker(220, 220), render_mosaic(260, 180))',
              [_img_out(*imgs[5]), _img_out(*imgs[6]), _img_out(*imgs[7])]),
        _prompt('im-p2', 'Generate a wide panoramic header banner (`480x130`) and two tall mobile portrait cards (`150x320`) to verify responsive scaling without horizontal overflow.',
                'Generated all three aspect ratios below:\n\n' + _img_md(*imgs[9]) + '\n\n' + _img_md(*imgs[10]) + '\n\n' + _img_md(*imgs[11])),
        _note('im-h2-thumbs', '## 3. Multi-Thumbnail Batch Output (4 Images in One Cell)'),
        _code('im-c3', 'for mode in ["radial", "checker", "mosaic", "edges"]:\n    display(render_thumb(96, 96, mode))',
              [_img_out(*imgs[12]), _img_out(*imgs[13]), _img_out(*imgs[14]), _img_out(*imgs[15])]),
        _note('im-n2', '## 4. Inline Markdown Gallery Summary\n\n' + ' '.join(_img_md(*imgs[i]) for i in (12, 13, 14, 15))),
    ]


def mk_tables_showcase() -> list[Message]:
    rng = random.Random(303)
    cells = [_note('tb-h1', '# Tables Showcase: Markdown & HTML Code Outputs\n\n20+ tables spanning narrow, aligned, wide (16–22 columns), wrapped-prose, multi-index, and heatmap-styled HTML DataFrames.')]

    cells.append(_note('tb-m1', '## 1. Compact & Numeric-Aligned Markdown Tables\n\n' + _md_tbl(
        ['Model', 'Params', 'MMLU', 'SWE-bench', 'Latency (ms)', 'Cost / 1M'],
        [['Model-A', '8B', '71.4%', '34.2%', '140', '$0.15'], ['Model-B', '32B', '82.1%', '51.8%', '310', '$0.60'], ['Model-C', '70B', '86.9%', '62.4%', '520', '$1.80'], ['Model-D', 'MoE', '89.3%', '68.1%', '390', '$1.20']],
        ['---', '---:', '---:', '---:', '---:', '---:'])))

    wide16_h = ['ID', 'Service', 'Region', 'Tier', 'QPS', 'p50_ms', 'p95_ms', 'p99_ms', 'Err_%', 'CPU_%', 'Mem_GB', 'Disk_IO', 'Net_MBs', 'Pods', 'Version', 'Owner']
    wide16_r = [[f'SVC-{i:02d}', f'`svc-{i}`', ['us-east', 'eu-west', 'ap-south', 'sa-east'][i % 4], ['prod', 'stage'][i % 2],
                 f'{rng.randint(80, 9500):,}', f'{rng.uniform(2, 40):.1f}', f'{rng.uniform(40, 180):.1f}', f'{rng.uniform(90, 420):.1f}',
                 f'{rng.uniform(0, 1.8):.2f}%', f'{rng.randint(15, 88)}%', f'{rng.uniform(1.2, 32):.1f}', f'{rng.randint(20, 800)}',
                 f'{rng.uniform(5, 320):.1f}', str(rng.randint(2, 24)), f'v2.{i}.0', f'team-{(i % 5) + 1}'] for i in range(1, 15)]
    cells.append(_note('tb-m2', '## 2. Wide 16-Column Service Telemetry Table\n\n' + _md_tbl(wide16_h, wide16_r)))

    wide22_h = ['Key'] + [f'M{m:02d}' for m in range(1, 21)] + ['Total']
    wide22_r = [[f'Metric-{r:02d}'] + [f'{rng.uniform(10, 99):.1f}' for _ in range(20)] + [f'{rng.uniform(900, 1400):.1f}'] for r in range(1, 11)]
    cells.append(_note('tb-m3', '## 3. Ultra-Wide 22-Column Matrix\n\n' + _md_tbl(wide22_h, wide22_r)))

    cells.append(_note('tb-m4', '## 4. Long Wrapped Prose & Code Links\n\n' + _md_tbl(
        ['Rule', 'Target Selector', 'Behavior Description', 'Status'],
        [['Anchor bulge', '`body > .craft-edge-bulge`', 'Tracks `anchor(top)` and `anchor(bottom)` directly without pre-scroll layout clamping so tall prompt outputs stay reachable on mobile.', 'Fixed'],
         ['Fence copy', '`.pane.output [prose] pre > .craft-fence-copy`', 'Copies the fenced code block text via `navigator.clipboard.writeText` with an offscreen textarea fallback and flashes `.copied`.', 'Fixed'],
         ['Help button', '`html.craft-mobile .craft-bug-help-btn`', 'Renders at bottom-right above `#craft-mbar`, slides above `#craft-scroll-bottom`, and lifts automatically above the soft keyboard via `--craft-kb`.', 'Fixed']])))

    for k in range(5, 11):
        rows = [[f'R{k}-{r:02d}', f'module_{r % 6}', f'{rng.uniform(0.1, 99.9):.2f}', f'{rng.randint(10, 9999):,}', ['pass', 'warn', 'skip'][r % 3], f'Check #{r} on batch {k}'] for r in range(1, 13)]
        cells.append(_note(f'tb-m{k}', f'### Markdown Table Batch {k}\n\n' + _md_tbl(['Row', 'Module', 'Score', 'Count', 'State', 'Notes'], rows)))

    cells.append(_prompt('tb-p1', 'Compare the top 5 storage engines in a Markdown table.',
                         _md_tbl(['Engine', 'Model', 'Transactions', 'Best Fit', 'Max Node Size'], [
                             ['SQLite', 'Embedded B-tree', 'ACID (WAL)', 'Local-first & edge apps', '~1 TB'],
                             ['Postgres', 'MVCC Relational', 'Full ACID', 'General OLTP & analytics', 'Multi-TB'],
                             ['DuckDB', 'Columnar OLAP', 'Snapshot', 'In-process analytical queries', 'Parquet lakes'],
                             ['Redis', 'In-memory KV', 'Atomic ops', 'Caches, queues, rate limits', 'RAM bound'],
                             ['ClickHouse', 'MergeTree OLAP', 'Eventual', 'High-ingest telemetry logs', 'Petabyte'],
                         ])))

    multi_hdr = [[('Identity', 2), ('Latency (ms)', 3), ('Resources', 3)], [('ID', 1), ('Name', 1), ('p50', 1), ('p95', 1), ('p99', 1), ('CPU%', 1), ('RAM_MB', 1), ('Status', 1)]]
    mh_rows = [[str(i), f'worker-{i:02d}', f'{rng.uniform(3, 18):.1f}', f'{rng.uniform(20, 75):.1f}', f'{rng.uniform(80, 210):.1f}', f'{rng.randint(12, 92)}%', f'{rng.randint(128, 2048)}', 'ok' if i % 4 else 'hot'] for i in range(1, 15)]
    cells.append(_code('tb-h-multi', 'df_multi_index_summary()', [_html_out(_html_tbl([], mh_rows, multi_hdr=multi_hdr), '<MultiIndex DF>')]))

    def _heat(ri, ci, v):
        if ci == 0: return ''
        val = float(v)
        bg = '#9ece6a33' if val >= 85 else '#e0af6833' if val >= 65 else '#f7768e33'
        return f'background:{bg};text-align:right;font-variant-numeric:tabular-nums'

    hm_rows = [[f'cohort-{r:02d}'] + [f'{rng.uniform(45, 99):.1f}' for _ in range(8)] for r in range(1, 13)]
    cells.append(_code('tb-h-heat', 'df_retention.style.background_gradient()', [_html_out(_html_tbl(['cohort'] + [f'W{w}' for w in range(1, 9)], hm_rows, style_fn=_heat), '<Styled Heatmap DF>')]))

    for k in range(3, 11):
        nrows = 35 if k == 3 else 18 if k == 4 else 12
        ncols = 18 if k == 4 else 10
        hdrs = ['idx', 'entity', 'region', 'rev_k', 'cost_k', 'margin', 'users', 'sessions', 'p95_ms', 'err_rate'] + [f'f{j}' for j in range(10, ncols)]
        rows = [[str(r), f'ent-{k}-{r:02d}', ['NA', 'EU', 'APAC', 'LATAM'][r % 4], f'{rng.uniform(10, 500):.1f}', f'{rng.uniform(5, 250):.1f}',
                 f'{rng.uniform(15, 72):.1f}%', str(rng.randint(50, 9000)), str(rng.randint(200, 40000)), f'{rng.uniform(8, 190):.1f}', f'{rng.uniform(0, 2.5):.2f}%']
                + [f'{rng.uniform(-5, 5):+.2f}' for _ in range(ncols - 10)] for r in range(nrows)]
        cells.append(_code(f'tb-h{k}', f'load_html_table(batch={k}, rows={nrows}, cols={ncols})', [_html_out(_html_tbl(hdrs, rows), f'<HTML Table {k}>')]))
    return cells


def mk_mermaid_and_latex() -> list[Message]:
    return [
        _note('mlt-h1', '# Mermaid Diagrams & LaTeX Math Reference\n\nTests 6 Mermaid diagram types (in both notes and prompt replies) alongside extensive LaTeX using `$$ ... $$`, `\\[ ... \\]`, `$ ... $`, and `\\( ... \\)` delimiters.'),
        _note('mlt-m1', '## 1. System Architecture Flowchart\n\n```mermaid\nflowchart TD\n    U["User Action (Mobile / Desktop)"] --> R["Event Router"]\n    R -->|"Edit Cell"| CM["CodeMirror 6 Host"]\n    R -->|"Run Prompt"| API["FastHTML / Solveit Backend"]\n    CM -->|"Debounced Save"| API\n    API -->|"SSE Stream"| DOM["Svelteit Message DOM"]\n    DOM --> OB["CRAFT MutationObserver"]\n    OB -->|"Sync Bulges & Copy"| U\n```'),
        _note('mlt-m2', '## 2. Request Lifecycle Sequence Diagram\n\n```mermaid\nsequenceDiagram\n    participant B as Browser (CRAFT)\n    participant S as Solveit Server\n    participant K as Python Kernel\n    B->>S: POST /run_cell (cell_id, source)\n    S->>K: execute_request\n    K-->>S: stream(stdout) + display_data\n    S-->>B: SSE chunk updates\n    B->>B: followCell() & syncBulges()\n```'),
        _note('mlt-l1', r"""## 3. Linear Algebra & Spectral Decomposition (`$$` and `\[` syntax)

For any real matrix $A \in \mathbb{R}^{m \times n}$ of rank $r$, the singular value decomposition is written in double-dollar form:

$$
A = U \Sigma V^\top = \sum_{i=1}^{r} \sigma_i u_i v_i^\top, \qquad \sigma_1 \ge \sigma_2 \ge \dots \ge \sigma_r > 0.
$$

And the same Eckart–Young low-rank approximation in bracket display syntax with inline \(\|\cdot\|_F\):

\[
A_k = \arg\min_{\operatorname{rank}(B) \le k} \|A - B\|_F^2 = \sum_{i=1}^{k} \sigma_i u_i v_i^\top, \qquad \|A - A_k\|_F = \sqrt{\sum_{i=k+1}^{r} \sigma_i^2}.
\]

Block matrix inversion via the Schur complement \(S = D - C A^{-1} B\):

\[
\begin{bmatrix} A & B \\ C & D \end{bmatrix}^{-1}
=
\begin{bmatrix}
A^{-1} + A^{-1} B S^{-1} C A^{-1} & -A^{-1} B S^{-1} \\
-S^{-1} C A^{-1} & S^{-1}
\end{bmatrix}.
\]"""),
        _note('mlt-m3', '## 4. Cell Editing State Machine\n\n```mermaid\nstateDiagram-v2\n    [*] --> Idle\n    Idle --> Selected: Tap Cell\n    Selected --> Editing: Double Tap / Edit\n    Editing --> Running: Run Action\n    Running --> Selected: Stream Complete\n    Editing --> Selected: Done / Escape\n    Selected --> MultiSelect: Select Mode\n    MultiSelect --> Idle: Select Done\n```'),
        _note('mlt-l2', r"""## 5. Variational Inference & Information Theory

Given observations $x$ and latent variables $z$, the evidence lower bound (ELBO) decomposes the log-marginal likelihood:

$$
\begin{aligned}
\log p_\theta(x)
&= \mathbb{E}_{q_\phi(z \mid x)}\!\left[\log \frac{p_\theta(x, z)}{q_\phi(z \mid x)}\right] + D_{\mathrm{KL}}\!\left(q_\phi(z \mid x) \,\|\, p_\theta(z \mid x)\right) \\
&\ge \mathbb{E}_{q_\phi(z \mid x)}[\log p_\theta(x \mid z)] - D_{\mathrm{KL}}\!\left(q_\phi(z \mid x) \,\|\, p(z)\right).
\end{aligned}
$$

For two multivariate Gaussians \(\mathcal{N}(\mu_0, \Sigma_0)\) and \(\mathcal{N}(\mu_1, \Sigma_1)\) in \(\mathbb{R}^d\):

\[
D_{\mathrm{KL}}(\mathcal{N}_0 \,\|\, \mathcal{N}_1) = \frac{1}{2}\left(\operatorname{tr}(\Sigma_1^{-1}\Sigma_0) + (\mu_1 - \mu_0)^\top \Sigma_1^{-1} (\mu_1 - \mu_0) - d + \ln\frac{\det \Sigma_1}{\det \Sigma_0}\right).
\]"""),
        _note('mlt-m4', '## 6. Domain Class & Entity-Relationship Diagrams\n\n```mermaid\nclassDiagram\n    class Dialog {\n      +Path path\n      +list~Message~ msgs\n      +save()\n      +validate()\n    }\n    class Message {\n      +str id\n      +str msg_type\n      +str content\n      +list outputs\n    }\n    Dialog "1" *-- "many" Message\n```\n\n```mermaid\nerDiagram\n    WORKSPACE ||--o{ DIALOG : contains\n    DIALOG ||--o{ MESSAGE : has\n    MESSAGE ||--o{ ATTACHMENT : embeds\n    USER ||--o{ WORKSPACE : owns\n```'),
        _note('mlt-l3', r"""## 7. Calculus, Fourier Analysis & Physics Equations

Continuous Fourier transform pair with frequency \(\xi \in \mathbb{R}\):

$$
\hat{f}(\xi) = \int_{-\infty}^{\infty} f(t) e^{-2\pi i \xi t}\,dt, \qquad
f(t) = \int_{-\infty}^{\infty} \hat{f}(\xi) e^{2\pi i \xi t}\,d\xi.
$$

Maxwell's equations in differential form using `\[ ... \]`:

\[
\nabla \cdot \mathbf{E} = \frac{\rho}{\varepsilon_0}, \qquad
\nabla \cdot \mathbf{B} = 0, \qquad
\nabla \times \mathbf{E} = -\frac{\partial \mathbf{B}}{\partial t}, \qquad
\nabla \times \mathbf{B} = \mu_0 \mathbf{J} + \mu_0 \varepsilon_0 \frac{\partial \mathbf{E}}{\partial t}.
\]

Euler–Lagrange stationarity condition for action \(S[q] = \int_{t_0}^{t_1} L(q, \dot{q}, t)\,dt\):

\[
\frac{\partial L}{\partial q_i} - \frac{d}{dt}\left(\frac{\partial L}{\partial \dot{q}_i}\right) = 0 \qquad (i = 1, \dots, n).
\]"""),
        _prompt('mlt-p1', r'Derive scaled dot-product attention and draw the dataflow as a Mermaid diagram, using both `$$` and `\[` math blocks.',
                r"""Scaled dot-product attention prevents the dot-product variance from growing as $O(d_k)$ when keys and queries have unit-variance components:

$$
\operatorname{Attention}(Q, K, V) = \operatorname{softmax}\!\left(\frac{Q K^\top}{\sqrt{d_k}} + M\right) V.
$$

For multi-head attention with \(h\) heads and projection matrices \(W_i^Q, W_i^K, W_i^V, W^O\):

\[
\operatorname{MultiHead}(Q, K, V) = \operatorname{Concat}(\mathrm{head}_1, \dots, \mathrm{head}_h)\,W^O, \qquad
\mathrm{head}_i = \operatorname{Attention}(Q W_i^Q, K W_i^K, V W_i^V).
\]

```mermaid
flowchart LR
    Q["Q (T x d)"] --> MM1["Q K^T / sqrt(d_k)"]
    K["K (T x d)"] --> MM1
    MM1 --> MSK["+ Causal Mask M"]
    MSK --> SM["Softmax"]
    SM --> MM2["Weights x V"]
    V["V (T x d)"] --> MM2
    MM2 --> OUT["Output (T x d)"]
```"""),
        _prompt('mlt-p2', r'Write out the AdamW parameter update equations in `\[ ... \]` form and explain why decoupled weight decay differs from L2 regularization.',
                r"""At step \(t \ge 1\) with gradient \(g_t = \nabla_\theta \mathcal{L}(\theta_{t-1})\):

\[
\begin{aligned}
m_t &= \beta_1 m_{t-1} + (1 - \beta_1) g_t, & \hat{m}_t &= \frac{m_t}{1 - \beta_1^t}, \\
v_t &= \beta_2 v_{t-1} + (1 - \beta_2) g_t^2, & \hat{v}_t &= \frac{v_t}{1 - \beta_2^t}, \\
\theta_t &= (1 - \eta_t \lambda)\,\theta_{t-1} - \eta_t \frac{\hat{m}_t}{\sqrt{\hat{v}_t} + \epsilon}.
\end{aligned}
\]

With coupled L2 regularization, \(\lambda \theta_{t-1}\) enters \(g_t\) and gets rescaled by \(1/\sqrt{\hat{v}_t}\), weakening decay on parameters with large historical gradients; decoupled decay applies \((1 - \eta_t \lambda)\) uniformly."""),
        _code('mlt-c1', 'import math\ndef softmax(xs):\n    m = max(xs); ex = [math.exp(x - m) for x in xs]; s = sum(ex)\n    return [round(v / s, 4) for v in ex]\nprint("softmax([2.0, 1.0, 0.1]):", softmax([2.0, 1.0, 0.1]))',
              [_stream('softmax([2.0, 1.0, 0.1]): [0.659, 0.2424, 0.0986]\n')]),
    ]


FIXTURES = {
    'ml_workflow': mk_ml_workflow,
    'data_analysis': mk_data_analysis,
    'long_form_essay': mk_long_form_essay,
    'tech_project_chat': mk_tech_project_chat,
    'image_studio': mk_image_studio,
    'tables_showcase': mk_tables_showcase,
    'mermaid_and_latex': mk_mermaid_and_latex,
}


@call_parse
def build_fixtures(
    out_dir: Path = DEFAULT_OUT_DIR, # Output directory for generated `.ipynb` fixtures
) -> dict:
    "Generate all 7 extensive Solveit dialog fixtures into `out_dir`."
    out_dir = Path(out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    summary = {}
    for name, fn in FIXTURES.items():
        dlg = Dialog(fn())
        path = out_dir / f'{name}.ipynb'
        dlg.save(path)
        summary[name] = dict(path=str(path), cells=len(dlg), bytes=path.stat().st_size)
    if is_cli(): print(dumps(summary, indent=2))
    return summary
