import sys
sys.path.insert(0, "/home/hatch/workspace/.python-packages")
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor, white
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable, Table, TableStyle
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT

out = "/home/hatch/workspace/your_files/Kamran-Javed-CV.pdf"
navy = HexColor("#0f2040"); blue = HexColor("#2563eb"); gray = HexColor("#475569"); light = HexColor("#e2e8f0")

styles = {
 "name": ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=24, leading=28, textColor=navy),
 "title": ParagraphStyle("title", fontName="Helvetica-Bold", fontSize=12, leading=15, textColor=blue),
 "contact": ParagraphStyle("contact", fontName="Helvetica", fontSize=8.5, leading=12, textColor=gray),
 "h": ParagraphStyle("h", fontName="Helvetica-Bold", fontSize=11, leading=14, textColor=navy, spaceBefore=10, spaceAfter=4),
 "body": ParagraphStyle("body", fontName="Helvetica", fontSize=9.2, leading=13, textColor=HexColor("#1e293b")),
 "bullet": ParagraphStyle("bullet", parent=ParagraphStyle("b", fontName="Helvetica", fontSize=9.2, leading=13, textColor=HexColor("#1e293b")), leftIndent=12, bulletIndent=2, spaceAfter=2),
 "proj": ParagraphStyle("proj", fontName="Helvetica-Bold", fontSize=10, leading=13, textColor=HexColor("#1e293b"), spaceBefore=6),
}

def P(text, style="body"): return Paragraph(text, styles[style])
def B(text): return Paragraph(text, styles["bullet"], bulletText="•")
def H(text): return [P(text.upper(), "h"), HRFlowable(width="100%", thickness=0.7, color=light, spaceAfter=5)]

story = [
 P("Kamran Javed", "name"),
 P("Frontend Developer | React.js &amp; Next.js", "title"),
 Spacer(1, 3),
 P("Lahore, Pakistan &nbsp;|&nbsp; kamranjaved9990@gmail.com &nbsp;|&nbsp; 03060555102<br/>"
   "GitHub: github.com/kamranjaved590 &nbsp;|&nbsp; LinkedIn: linkedin.com/in/kamran-javed-0a9706436", "contact"),
]
story += H("Professional Summary")
story.append(P("Software Engineer and Frontend Developer. Over the past 7–9 months, I have gained practical experience through hands-on project development and continuous learning. "
 "I build modern, responsive, and user-friendly web applications with React.js, Next.js, TypeScript, and Tailwind CSS, "
 "focusing on clean code, reusable components, REST API integration, and smooth user experiences. "
 "Seeking a Frontend Developer internship or junior Frontend Developer position."))
story += H("Technical Skills")
skills = [
 ("Frontend", "HTML5, CSS3, JavaScript, TypeScript, React.js, Next.js"),
 ("Styling &amp; UI", "Tailwind CSS, shadcn/ui, Responsive Web Design"),
 ("State Management", "Redux, Context API"),
 ("Tools", "Git, GitHub, VS Code, npm"),
 ("Additional", "REST API Integration, Component Architecture, Performance Optimization, Debugging"),
]
t = Table([[P(f"<b>{a}</b>", "body"), P(b, "body")] for a,b in skills], colWidths=[38*mm, 132*mm])
t.setStyle(TableStyle([("VALIGN",(0,0),(-1,-1),"TOP"),("LEFTPADDING",(0,0),(-1,-1),2),("BOTTOMPADDING",(0,0),(-1,-1),3)]))
story.append(t)
story += H("Featured Projects")
story += [
 P("SmartHRX — AI-Powered Employee Management System &nbsp;<font color='#475569'>React.js, TypeScript, Supabase</font>", "proj"),
 B("Final-year Software Engineering team project: employee management, attendance, payroll, leave, recruitment, and reports."),
 B("AI assistant, role-based interfaces, dashboards, and analytics. GitHub: github.com/kamranjaved590/smarthrx"),
 P("Al-Madina Protein Farm &nbsp;<font color='#475569'>Next.js, Tailwind CSS</font>", "proj"),
 B("Professional poultry business website with products, gallery, farming process, and contact sections."),
 B("WhatsApp and Google Maps integration, with English/Urdu support and RTL layout for Urdu."),
 B("Live: poultryfarm1.vercel.app &nbsp;|&nbsp; GitHub: github.com/kamranjaved590/poultryfarm1"),
 P("Restaurant POS &nbsp;<font color='#475569'>React.js, Vite, Tailwind CSS</font>", "proj"),
 B("Role-based frontend demo for admin, waiter, and cashier workflows: tables, orders, checkout, and reports."),
 B("Built with reusable components and local demo data. GitHub: github.com/kamranjaved590/restaurant-pos-frontend"),
 P("Travel Wanderly &nbsp;<font color='#475569'>React.js, TypeScript, Tailwind CSS</font>", "proj"),
 B("Responsive travel landing page with a destination showcase and modern, reusable UI components."),
 B("Frontend showcase only. GitHub: github.com/kamranjaved590/wander-wise-trek"),
]
story += H("Experience")
story += [
 P("<b>Frontend Development — Practical Projects &amp; Learning</b> &nbsp;|&nbsp; 7–9 months", "body"),
 B("Built responsive websites and web applications using React.js, Next.js, TypeScript, and Tailwind CSS."),
 B("Applied reusable component architecture, state management, API integration, and Git/GitHub workflow."),
]
story += H("Education")
story += [
 P("<b>BS Software Engineering</b> — Superior University Lahore, Pakistan", "body"),
 P("Certification: MySQL — SoloLearn (2023)", "body"),
]

doc = SimpleDocTemplate(out, pagesize=A4, leftMargin=16*mm, rightMargin=16*mm, topMargin=14*mm, bottomMargin=12*mm,
                        title="Kamran Javed — Frontend Developer CV", author="Kamran Javed")
doc.build(story)
print("written", out)
