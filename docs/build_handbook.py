"""Render the editable handbook. Documentation only, no application/ML behavior."""
from pathlib import Path
import re
import html
import textwrap
import reportlab
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.platypus import BaseDocTemplate, PageTemplate, Frame, Paragraph, Spacer, PageBreak, CondPageBreak, Table, TableStyle, Image, KeepTogether
from reportlab.platypus.tableofcontents import TableOfContents
from reportlab.graphics.shapes import Drawing, Rect, String, Line, Polygon

ROOT = Path(__file__).resolve().parent
PAGE_W, PAGE_H = A4
WIDTH = PAGE_W - 100
styles = getSampleStyleSheet()
font_root = Path(reportlab.__file__).parent / 'fonts'
pdfmetrics.registerFont(TTFont('HandbookSans', str(font_root / 'Vera.ttf')))
pdfmetrics.registerFont(TTFont('HandbookBold', str(font_root / 'VeraBd.ttf')))
pdfmetrics.registerFontFamily('HandbookSans', normal='HandbookSans', bold='HandbookBold', italic='HandbookSans', boldItalic='HandbookBold')
styles.add(ParagraphStyle(name='Body', fontName='HandbookSans', fontSize=10, leading=15, spaceAfter=9, textColor=colors.HexColor('#262626'), splitLongWords=True))
styles.add(ParagraphStyle(name='Chapter', fontName='HandbookBold', fontSize=23, leading=29, spaceAfter=22, textColor=colors.HexColor('#161616'), keepWithNext=True))
styles.add(ParagraphStyle(name='Section', fontName='HandbookBold', fontSize=14, leading=19, spaceBefore=15, spaceAfter=9, keepWithNext=True))
styles.add(ParagraphStyle(name='Subsection', fontName='HandbookBold', fontSize=11, leading=15, spaceBefore=11, spaceAfter=7, keepWithNext=True))
styles.add(ParagraphStyle(name='CodeLine', fontName='Courier', fontSize=8, leading=11, backColor=colors.HexColor('#f4f4f4'), leftIndent=7, rightIndent=7, spaceAfter=0))
styles.add(ParagraphStyle(name='Cell', fontName='HandbookSans', fontSize=8, leading=11, splitLongWords=True))
styles.add(ParagraphStyle(name='Caption', fontName='HandbookSans', fontSize=9, leading=13, textColor=colors.HexColor('#525252'), spaceAfter=16))


def inline(text):
    text = html.escape(text.replace('\u2014', '-'))
    text = re.sub(r'`([^`]+)`', r'<font name="Courier">\1</font>', text)
    text = re.sub(r'\*\*([^*]+)\*\*', r'<b>\1</b>', text)
    text = re.sub(r'https?://[^\s<>]+', lambda m: '<link href="' + m.group(0).rstrip('.,') + '" color="#002d9c">' + m.group(0).rstrip('.,') + '</link>', text)
    return text


class Handbook(BaseDocTemplate):
    def afterFlowable(self, flowable):
        if isinstance(flowable, Paragraph) and flowable.style.name == 'Chapter' and flowable.getPlainText().startswith('Chapter '):
            title = flowable.getPlainText()
            key = 'chapter-' + title.split('.')[0].replace(' ', '-')
            self.canv.bookmarkPage(key)
            self.canv.addOutlineEntry(title, key, 0)
            self.notify('TOCEntry', (0, title, self.page, key))


def page_chrome(canvas, doc):
    if doc.page == 1:
        return
    canvas.saveState()
    canvas.setStrokeColor(colors.HexColor('#c6c6c6'))
    canvas.line(50, PAGE_H - 39, PAGE_W - 50, PAGE_H - 39)
    canvas.setFont('HandbookSans', 8)
    canvas.setFillColor(colors.HexColor('#525252'))
    canvas.drawString(50, PAGE_H - 29, 'SENTINELAI / TECHNICAL HANDBOOK')
    canvas.drawString(50, 29, 'Specification 4.1 | Development foundation | 30 November 2026')
    canvas.drawRightString(PAGE_W - 50, 29, str(doc.page))
    canvas.restoreState()


def architecture_drawing():
    drawing = Drawing(WIDTH, 145)
    for y, labels in [(100, ['React pages', 'Local fixture JSON', 'Rendered dashboard']), (35, ['HTTP client', 'FastAPI + validation', 'Fixtures / HTTP 501'])]:
        for i, label in enumerate(labels):
            x = i * 170
            drawing.add(Rect(x, y, 150, 32, fillColor=colors.HexColor('#f4f4f4'), strokeColor=colors.HexColor('#a8a8a8'), rx=3))
            drawing.add(String(x + 75, y + 12, label, textAnchor='middle', fontName='HandbookSans', fontSize=9))
            if i < 2:
                drawing.add(Line(x + 150, y + 16, x + 167, y + 16, strokeColor=colors.HexColor('#525252')))
                drawing.add(Polygon([x + 167,y + 16,x + 162,y + 19,x + 162,y + 13], fillColor=colors.HexColor('#525252'), strokeColor=None))
    return drawing


def parse_markdown(source):
    lines = source.splitlines()
    story = []
    index = 0
    while index < len(lines):
        line = lines[index]
        if not line.strip():
            index += 1
            continue
        if line.startswith('# Chapter '):
            title = line[2:]
            if title.startswith('Chapter 1.'):
                story.append(PageBreak())
            else:
                story.extend([CondPageBreak(280), Spacer(1, 24)])
            story.append(Paragraph(inline(title), styles['Chapter']))
            if title.startswith('Chapter 3.'):
                story.extend([architecture_drawing(), Paragraph('Current architecture: two independent paths. No frontend API connection.', styles['Caption'])])
            index += 1
            continue
        if line.startswith('#'):
            level = len(line) - len(line.lstrip('#'))
            story.append(Paragraph(inline(line.lstrip('#').strip()), styles['Section' if level <= 2 else 'Subsection']))
            index += 1
            continue
        if line.startswith('```'):
            language = line[3:].strip()
            index += 1
            story.append(Spacer(1, 5))
            while index < len(lines) and not lines[index].startswith('```'):
                raw = lines[index]
                for part in textwrap.wrap(raw, 88, replace_whitespace=False, drop_whitespace=False) or [' ']:
                    value = html.escape(part).replace(' ', '&#160;')
                    color = '#526b43' if part.lstrip().startswith('#') else '#002d9c' if language in ['json','sql'] and (':' in part or part.startswith('CREATE')) else '#262626'
                    story.append(Paragraph(f'<font color="{color}">{value}</font>', styles['CodeLine']))
                index += 1
            story.append(Spacer(1, 10))
            index += 1
            continue
        if line.startswith('|'):
            rows = []
            while index < len(lines) and lines[index].startswith('|'):
                cells = [cell.strip() for cell in lines[index].strip('|').split('|')]
                if not all(re.fullmatch(r'[-: ]+', cell) for cell in cells):
                    rows.append([Paragraph(inline(cell), styles['Cell']) for cell in cells])
                index += 1
            count = max(len(row) for row in rows)
            rows = [row + [''] * (count-len(row)) for row in rows]
            table = Table(rows, colWidths=[WIDTH/count]*count, repeatRows=1, hAlign='LEFT')
            table.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),colors.HexColor('#e5e5e5')),('VALIGN',(0,0),(-1,-1),'TOP'),('LINEBELOW',(0,0),(-1,-1),.35,colors.HexColor('#c6c6c6')),('LEFTPADDING',(0,0),(-1,-1),7),('RIGHTPADDING',(0,0),(-1,-1),7),('TOPPADDING',(0,0),(-1,-1),7),('BOTTOMPADDING',(0,0),(-1,-1),7)]))
            story.extend([table, Spacer(1, 12)])
            continue
        match = re.fullmatch(r'!\[(.*?)\]\((.*?)\)',line)
        if match:
            path = ROOT / match.group(2)
            img = Image(str(path))
            ratio = min(WIDTH/img.imageWidth, 570/img.imageHeight)
            img.drawWidth = img.imageWidth*ratio
            img.drawHeight = img.imageHeight*ratio
            story.append(KeepTogether([img, Spacer(1,8), Paragraph(inline(match.group(1)), styles['Caption'])]))
            index += 1
            continue
        paragraph = [line]
        index += 1
        if not re.match(r'^(\d+\.|-) ',line):
            while index<len(lines) and lines[index].strip() and not re.match(r'^(#|```|\||!\[|\d+\. |\- )',lines[index]):
                paragraph.append(lines[index]); index+=1
        story.append(Paragraph(inline(' '.join(paragraph)),styles['Body']))
    return story


def main():
    target = ROOT / 'SentinelAI-Technical-Handbook.pdf'
    doc = Handbook(str(target), pagesize=A4, leftMargin=50, rightMargin=50, topMargin=58, bottomMargin=52, title='SentinelAI Technical Handbook', author='SentinelAI capstone documentation')
    doc.addPageTemplates(PageTemplate(id='normal', frames=[Frame(50,52,WIDTH,PAGE_H-110,id='body',leftPadding=0,rightPadding=0,topPadding=0,bottomPadding=0)], onPage=page_chrome))
    cover = [Spacer(1,85), Paragraph('SentinelAI',ParagraphStyle(name='Cover',fontName='HandbookBold',fontSize=42,leading=50)),Spacer(1,24),Paragraph('Technical handbook',styles['Chapter']),Paragraph('Product design, software foundation<br/>and manual integration guide',styles['Section']),Spacer(1,50),Paragraph('Specification 4.1<br/>Application 0.1.0<br/>30 November 2026',styles['Body']),Spacer(1,80),Paragraph('An educational development foundation.<br/>Synthetic data. Deliberate learning boundaries.<br/>No operational security claims.',styles['Body']),PageBreak(),Paragraph('Contents',styles['Chapter'])]
    toc = TableOfContents()
    toc.levelStyles=[ParagraphStyle(name='TOC',fontName='HandbookSans',fontSize=10,leading=15,spaceBefore=2,leftIndent=0)]
    cover.append(toc)
    source=(ROOT/'project-handbook.md').read_text(encoding='utf-8')
    source=source[source.index('# Chapter 1.'):]
    doc.multiBuild(cover+parse_markdown(source))
    print(target)


if __name__=='__main__':
    main()

