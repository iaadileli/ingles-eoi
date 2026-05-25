"""
Genera el PDF rellenable del Día 1 del curso de inglés EOI.

Uso: python3 generar_pdf.py
Salida: ./lecciones/dia-01.pdf
"""
from pathlib import Path
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import cm
from reportlab.lib import colors
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, Flowable
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_LEFT, TA_JUSTIFY
from reportlab.pdfbase.pdfform import textFieldRelative

OUT = Path(__file__).parent / "lecciones" / "dia-01.pdf"
OUT.parent.mkdir(exist_ok=True)

# Colores cálidos tipo "papel"
CREMA = colors.HexColor("#f4efe5")
PAPEL = colors.HexColor("#fbf7ee")
TERRACOTA = colors.HexColor("#c75d3b")
OLIVA = colors.HexColor("#4d7a3a")
TINTA = colors.HexColor("#2b2520")
BORDE = colors.HexColor("#ddd4c0")
MUTED = colors.HexColor("#7a6f60")

PAGE_W, PAGE_H = A4
MARGIN = 1.8 * cm

styles = getSampleStyleSheet()

H1 = ParagraphStyle("H1", parent=styles["Heading1"],
                    textColor=TERRACOTA, fontSize=22, leading=26,
                    spaceAfter=8, fontName="Helvetica-Bold")
H2 = ParagraphStyle("H2", parent=styles["Heading2"],
                    textColor=TINTA, fontSize=14, leading=18,
                    spaceBefore=14, spaceAfter=6, fontName="Helvetica-Bold")
H3 = ParagraphStyle("H3", parent=styles["Heading3"],
                    textColor=OLIVA, fontSize=11, leading=14,
                    spaceBefore=8, spaceAfter=4, fontName="Helvetica-Bold")
P = ParagraphStyle("P", parent=styles["BodyText"],
                   textColor=TINTA, fontSize=10.5, leading=15,
                   spaceAfter=6, fontName="Helvetica", alignment=TA_LEFT)
SMALL = ParagraphStyle("SMALL", parent=P, fontSize=9, textColor=MUTED, leading=12)
QUOTE = ParagraphStyle("Q", parent=P, fontSize=10, leftIndent=10,
                       textColor=MUTED, fontName="Helvetica-Oblique")
LBL = ParagraphStyle("LBL", parent=P, fontSize=10, fontName="Helvetica-Bold",
                     textColor=TINTA, spaceAfter=2)


# ===== Estructura del documento =====

class FormDoc(SimpleDocTemplate):
    """Doc que mete las cajas de formulario después de cada flowable que las
    pida (ver TextField). Las cajas se posicionan en flow."""
    pass


class TextField(Flowable):
    """Flowable que reserva espacio y dibuja un campo de formulario rellenable."""
    def __init__(self, name, width, height, multiline=False):
        super().__init__()
        self.name = name
        self.width = width
        self.height = height
        self.multiline = multiline

    def wrap(self, availWidth, availHeight):
        return (self.width, self.height + 4)

    def draw(self):
        canv = self.canv
        x, y = 0, 0
        canv.saveState()
        # marco visual
        canv.setStrokeColor(BORDE)
        canv.setFillColor(PAPEL)
        canv.setLineWidth(0.6)
        canv.roundRect(x, y, self.width, self.height, 3, stroke=1, fill=1)
        # campo AcroForm
        form = canv.acroForm
        form.textfield(
            name=self.name,
            tooltip=self.name,
            x=x + 2, y=y + 2,
            width=self.width - 4, height=self.height - 4,
            borderStyle="inset", borderWidth=0,
            forceBorder=False,
            fillColor=colors.Color(0, 0, 0, alpha=0),
            textColor=TINTA,
            fontName="Helvetica", fontSize=10,
            fieldFlags="multiline" if self.multiline else "",
        )
        canv.restoreState()


# ===== Header / footer con fondo crema =====

def on_page(canv, doc):
    canv.saveState()
    # Fondo crema
    canv.setFillColor(CREMA)
    canv.rect(0, 0, PAGE_W, PAGE_H, fill=1, stroke=0)
    # Encabezado
    canv.setFillColor(TERRACOTA)
    canv.setFont("Helvetica-Bold", 9)
    canv.drawString(MARGIN, PAGE_H - 1.1 * cm, "INGLÉS EOI · Día 1 · 22 may 2026")
    canv.setFillColor(MUTED)
    canv.setFont("Helvetica", 9)
    canv.drawRightString(PAGE_W - MARGIN, PAGE_H - 1.1 * cm,
                         f"Página {doc.page}")
    # Línea decorativa
    canv.setStrokeColor(BORDE)
    canv.setLineWidth(0.5)
    canv.line(MARGIN, PAGE_H - 1.3 * cm, PAGE_W - MARGIN, PAGE_H - 1.3 * cm)
    canv.restoreState()


# ===== Contenido =====

story = []

story.append(Paragraph("Día 1 — Present Simple vs Present Continuous", H1))
story.append(Paragraph(
    "Por qué empezamos aquí: es la confusión nº1 de los hispanohablantes. "
    "En español usamos casi siempre el presente simple (\"trabajo\", \"vivo\"), "
    "pero en inglés hay que elegir entre dos formas.", QUOTE))
story.append(Spacer(1, 0.4 * cm))

# --- 1. Grammar Spot ---
story.append(Paragraph("1. Grammar Spot &nbsp;<font color='#7a6f60' size='9'>(15 min)</font>", H2))

story.append(Paragraph("Present Simple → rutinas, verdades, hechos permanentes", H3))
story.append(Paragraph("<b>Forma:</b> sujeto + verbo (3ª persona singular → +s/es)", P))
story.append(Paragraph(
    "• I <b>work</b> in Madrid.<br/>"
    "• She <b>works</b> in Madrid. (con -s)<br/>"
    "• They <b>don't live</b> in Barcelona.<br/>"
    "• <b>Does</b> he <b>speak</b> English?", P))
story.append(Paragraph(
    "<b>Cuándo:</b> rutinas (<i>I drink coffee every morning</i>), hechos generales "
    "(<i>Water boils at 100°C</i>), estados permanentes (<i>She lives in Sevilla</i>). "
    "Adverbios típicos: <b>always, usually, often, sometimes, never, every day</b>.", P))

story.append(Paragraph("Present Continuous → acciones AHORA o temporales", H3))
story.append(Paragraph("<b>Forma:</b> sujeto + am/is/are + verbo-ing", P))
story.append(Paragraph(
    "• I <b>am working</b> right now.<br/>"
    "• She <b>is studying</b> for an exam this week.<br/>"
    "• They <b>aren't coming</b> today.<br/>"
    "• <b>Are</b> you <b>watching</b> Netflix?", P))
story.append(Paragraph(
    "<b>Cuándo:</b> acción ahora (<i>I'm writing an email</i>), situación temporal "
    "(<i>He's living with his parents while he saves money</i>), tendencia "
    "(<i>The climate is getting warmer</i>), planes futuros concretos "
    "(<i>I'm meeting Sumaya tomorrow at 7</i>).", P))

# Tabla comparativa
story.append(Paragraph("Comparación rápida", H3))
tabla_data = [
    ["Español", "Inglés correcto", "Error común"],
    ["Trabajo en una editorial", "I work in a publishing house", "I am working in… (si es habitual)"],
    ["Estoy trabajando ahora mismo", "I am working right now", "I work right now"],
    ["¿Qué haces? (profesión)", "What do you do?", "What are you doing?"],
    ["¿Qué estás haciendo? (ahora)", "What are you doing?", "—"],
    ["Vivo en Madrid (siempre)", "I live in Madrid", "—"],
    ["Vivo en Madrid (este mes)", "I am living in Madrid", "—"],
]
t = Table(tabla_data, colWidths=[5 * cm, 6 * cm, 6 * cm])
t.setStyle(TableStyle([
    ("BACKGROUND", (0, 0), (-1, 0), TERRACOTA),
    ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
    ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
    ("FONTSIZE", (0, 0), (-1, -1), 9),
    ("BACKGROUND", (0, 1), (-1, -1), PAPEL),
    ("GRID", (0, 0), (-1, -1), 0.4, BORDE),
    ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
    ("LEFTPADDING", (0, 0), (-1, -1), 6),
    ("RIGHTPADDING", (0, 0), (-1, -1), 6),
    ("TOPPADDING", (0, 0), (-1, -1), 5),
    ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
]))
story.append(t)
story.append(Spacer(1, 0.3 * cm))

story.append(Paragraph("⚠ Verbos que NUNCA van en continuous (stative verbs)", H3))
story.append(Paragraph(
    "Verbos de estado, emoción, posesión: <b>know, want, like, love, hate, need, "
    "prefer, believe, understand, remember, own, belong</b>.<br/>"
    "✓ I <b>know</b> the answer. &nbsp;&nbsp; ✗ I am knowing<br/>"
    "✓ She <b>wants</b> coffee. &nbsp;&nbsp; ✗ She is wanting", P))

# --- 2. Ejercicio Grammar ---
story.append(PageBreak())
story.append(Paragraph("2. Ejercicio Grammar — traduce las 8 frases", H2))
story.append(Paragraph("Es normal dudar — eso es lo que estamos entrenando.", SMALL))
story.append(Spacer(1, 0.2 * cm))

ANCHO_INPUT = PAGE_W - 2 * MARGIN
frases_es = [
    "Mi hermana vive en Madrid.",
    "Estoy estudiando inglés esta semana.",
    "¿Qué haces los fines de semana?",
    "Él no entiende la pregunta.",
    "Estamos viendo una serie ahora mismo.",
    "Normalmente desayuno café y tostadas.",
    "¿Estás trabajando este mes?",
    "Ella no quiere salir hoy.",
]
for i, frase in enumerate(frases_es, 1):
    story.append(Paragraph(f"<b>{i}.</b> {frase}", P))
    story.append(TextField(name=f"grammar_{i}", width=ANCHO_INPUT, height=0.85 * cm))
    story.append(Spacer(1, 0.25 * cm))

# --- 3. Vocab Boost ---
story.append(PageBreak())
story.append(Paragraph("3. Vocab Boost &nbsp;<font color='#7a6f60' size='9'>(15 min)</font>", H2))
story.append(Paragraph(
    "Estas 15 palabras las oyes mil veces pero igual no las usas activamente. "
    "Léelas, fíjate en el ejemplo, y luego haz el ejercicio.", P))

vocab_data = [
    ["Verbo", "Significado", "Ejemplo"],
    ["to manage", "conseguir, gestionar", "I managed to finish the report."],
    ["to deal with", "lidiar con", "I deal with customer complaints."],
    ["to point out", "señalar, indicar", "She pointed out the mistake."],
    ["to figure out", "averiguar, entender", "I can't figure out this problem."],
    ["to look forward to", "tener ganas de", "I'm looking forward to the weekend."],
    ["to come up with", "ocurrírsele", "He came up with a great idea."],
    ["to give up", "rendirse, dejar de", "Don't give up so easily."],
    ["to take care of", "cuidar de", "She takes care of her grandmother."],
    ["to keep on", "seguir haciendo", "Keep on practicing every day."],
    ["to set up", "montar, configurar", "I set up a new email account."],
    ["to look after", "cuidar (sinónimo)", "Can you look after my dog?"],
    ["to put off", "posponer", "They put off the meeting."],
    ["to find out", "descubrir, enterarse", "I found out the truth yesterday."],
    ["to go on", "continuar, suceder", "What's going on here?"],
    ["to get along with", "llevarse bien con", "I get along with my colleagues."],
]
tv = Table(vocab_data, colWidths=[3.8 * cm, 4 * cm, 9.2 * cm])
tv.setStyle(TableStyle([
    ("BACKGROUND", (0, 0), (-1, 0), OLIVA),
    ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
    ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
    ("FONTSIZE", (0, 0), (-1, -1), 8.5),
    ("BACKGROUND", (0, 1), (-1, -1), PAPEL),
    ("GRID", (0, 0), (-1, -1), 0.4, BORDE),
    ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
    ("LEFTPADDING", (0, 0), (-1, -1), 5),
    ("RIGHTPADDING", (0, 0), (-1, -1), 5),
    ("TOPPADDING", (0, 0), (-1, -1), 3.5),
    ("BOTTOMPADDING", (0, 0), (-1, -1), 3.5),
    ("FONTNAME", (0, 1), (0, -1), "Helvetica-Bold"),
    ("FONTNAME", (2, 1), (2, -1), "Helvetica-Oblique"),
]))
story.append(tv)

story.append(Spacer(1, 0.4 * cm))
story.append(Paragraph(
    "<b>Ejercicio:</b> escribe 5 frases tuyas usando 5 verbos diferentes de la lista. "
    "Sobre lo que quieras (trabajo, familia, gustos…).", P))
for i in range(1, 6):
    story.append(Paragraph(f"<b>Frase {i}</b>", LBL))
    story.append(TextField(name=f"vocab_{i}", width=ANCHO_INPUT, height=0.85 * cm))
    story.append(Spacer(1, 0.2 * cm))

# --- 4. Output ---
story.append(PageBreak())
story.append(Paragraph("4. Output — Writing corto", H2))
story.append(Paragraph(
    "<b>Tarea:</b> escribe un párrafo de 60-90 palabras presentándote en inglés.", P))
story.append(Paragraph("Incluye obligatoriamente:", P))
story.append(Paragraph(
    "• Tu nombre y de dónde eres.<br/>"
    "• Dónde trabajas y qué haces (presente simple).<br/>"
    "• Algo que estás haciendo estos días (presente continuous).<br/>"
    "• Un hobby o algo que te gusta.", P))
story.append(Paragraph(
    "Truco: piensa frase a frase, no traduzcas párrafos enteros del español de cabeza.",
    QUOTE))
story.append(Spacer(1, 0.3 * cm))
story.append(Paragraph("<b>Tu párrafo:</b>", LBL))
story.append(TextField(name="output_writing", width=ANCHO_INPUT, height=7 * cm, multiline=True))

story.append(Spacer(1, 0.5 * cm))
story.append(Paragraph(
    "Cuando termines: guarda el PDF y dime en el chat que está listo. "
    "Lo abro, te corrijo los errores y mañana atacamos el Día 2 (pasado).", SMALL))

# ===== Render =====
doc = SimpleDocTemplate(
    str(OUT), pagesize=A4,
    leftMargin=MARGIN, rightMargin=MARGIN,
    topMargin=1.8 * cm, bottomMargin=1.5 * cm,
    title="Inglés EOI · Día 1",
    author="Curso EOI Madrid",
)
doc.build(story, onFirstPage=on_page, onLaterPages=on_page)
print(f"OK: {OUT}")
