"Shared Solveit dialog fixture builders for `dev/` generators."

import hashlib
from aidialog.dialog import Dialog, Message
from fastcore.xml import Table, Tbody, Td, Th, Thead, Tr, to_xml

__all__ = ['Dialog', 'Message', 'cid', 'note', 'code', 'prompt', 'raw', 'stream_out', 'html_out', 'img_out',
    'tb_out', 'img_md', 'md_tbl', 'html_tbl']


def cid(tag: str) -> str: return hashlib.sha1(tag.encode()).hexdigest()[:8]
def note(tag: str, src: str, **meta) -> Message: return Message(src, id=cid(tag), msg_type='note', meta=meta or None)
def code(tag: str, src: str, outputs=None, **meta) -> Message:
    return Message(src, output=outputs or [], id=cid(tag), msg_type='code', meta=meta or None)
def prompt(tag: str, prompt_txt: str, reply_md: str, **meta) -> Message:
    return Message(prompt_txt, output=reply_md, id=cid(tag), msg_type='prompt', meta=meta or None)
def raw(tag: str, src: str, **meta) -> Message: return Message(src, id=cid(tag), msg_type='raw', meta=meta or None)
def stream_out(text: str) -> dict: return dict(output_type='stream', name='stdout', text=text)
def html_out(html: str, plain: str = '<HTML Table>') -> dict:
    return dict(output_type='display_data', data={'text/html': html, 'text/plain': plain}, metadata={})
def img_out(b64: str, alt: str = '<PNG Image>') -> dict:
    return dict(output_type='display_data', data={'image/png': b64, 'text/plain': alt}, metadata={})
def tb_out(ename: str, evalue: str, cell: str, frames: list[str]) -> dict:
    "Error output with an IPython-style ANSI traceback raised at `cell` (e.g. `In[9], line 3`) through source `frames`."
    head = ['\x1b[0;31m' + '-' * 75 + '\x1b[0m', f'\x1b[0;31m{ename}\x1b[0m{" " * (42 - len(ename))}Traceback (most recent call last)',
        f'Cell \x1b[0;32m{cell}\x1b[0m']
    return dict(output_type='error', ename=ename, evalue=evalue, traceback=[*head, *frames, f'\x1b[0;31m{ename}\x1b[0m: {evalue}'])
def img_md(b64: str, alt: str) -> str: return f'![{alt}](data:image/png;base64,{b64})'


def md_tbl(hdrs: list[str], rows: list, aligns: list[str] = None) -> str:
    sep = aligns or ['---'] * len(hdrs)
    body = ['| ' + ' | '.join(str(v) for v in r) + ' |' for r in rows]
    return '\n'.join(['| ' + ' | '.join(hdrs) + ' |', '| ' + ' | '.join(sep) + ' |', *body])


def _td(ri: int, ci: int, v, style_fn):
    st = style_fn(ri, ci, v) if style_fn else ''
    return Td(str(v), style=st) if st else Td(str(v))


def html_tbl(hdrs: list[str], rows: list, klass: str = 'dataframe', multi_hdr=None, style_fn=None) -> str:
    head = ([Tr(*[Th(lbl, colspan=cs) if cs > 1 else Th(lbl) for lbl, cs in grp]) for grp in multi_hdr]
        if multi_hdr else [Tr(*[Th(h) for h in hdrs])])
    trs = [Tr(*[_td(ri, ci, v, style_fn) for ci, v in enumerate(r)]) for ri, r in enumerate(rows)]
    return to_xml(Table(Thead(*head), Tbody(*trs), cls=klass), indent=False)
