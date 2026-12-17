#!/usr/bin/env python3
"""Build Sanat Naik's ATS-friendly resume PDF. Run: python3 resume/build_pdf.py"""
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable, ListFlowable, ListItem, KeepTogether
import os

OUT = os.path.join(os.path.dirname(__file__), "Sanat_Naik_Resume.pdf")
GREEN = colors.HexColor("#047857")
DARK = colors.HexColor("#1a1a1a")
GREY = colors.HexColor("#555555")

def st(name, **kw):
    base = dict(fontName="Helvetica", fontSize=9.8, leading=13.2, textColor=DARK, alignment=TA_LEFT, spaceAfter=2)
    base.update(kw)
    return ParagraphStyle(name, **base)

sName = st("name", fontName="Helvetica-Bold", fontSize=20, leading=23, spaceAfter=1)
sTitle = st("title", fontName="Helvetica-Bold", fontSize=11, leading=14, textColor=GREEN, spaceAfter=3)
sContact = st("contact", fontSize=8.8, leading=12, textColor=colors.HexColor("#333333"), spaceAfter=0)
sH2 = st("h2", fontName="Helvetica-Bold", fontSize=11, leading=14, textColor=GREEN, spaceBefore=10, spaceAfter=4, keepWithNext=1)
sBody = st("body")
sSmall = st("small", fontSize=9, leading=12, textColor=GREY)
sOrg = st("org", fontName="Helvetica-Bold", fontSize=9.8, textColor=GREEN, spaceAfter=1)
sProjHead = st("proj", fontSize=10.2, leading=13, spaceAfter=0, keepWithNext=1)
sBullet = st("bullet", fontSize=9.8, leading=13.2, spaceAfter=0)

def bullets(items):
    return ListFlowable([ListItem(Paragraph(i, sBullet), leftIndent=14) for i in items],
                        bulletType="bullet", start="•", leftIndent=16, bulletFontSize=8)

def h2(text):
    return [Paragraph(text.upper(), sH2), HRFlowable(width="100%", thickness=1.2, color=GREEN, spaceAfter=6, spaceBefore=0)]

def role_line(left, right=""):
    # right-aligned date via a 2-col table would break ATS order; use single paragraph with tab-like spacing instead
    if right:
        return Paragraph(f"<b>{left}</b> &nbsp;&nbsp;|&nbsp;&nbsp; {right}", sBody)
    return Paragraph(f"<b>{left}</b>", sBody)

story = []
story.append(Paragraph("Sanat Sanjiv Naik", sName))
story.append(Paragraph("Android Developer | AI &amp; API Integration | Web3 Cybersecurity", sTitle))
story.append(Paragraph(
    "Mapusa, Goa, India &nbsp;|&nbsp; mrsanat07@gmail.com<br/>"
    'LinkedIn: <link href="https://www.linkedin.com/in/sanatnaik/" color="#075985">linkedin.com/in/sanatnaik</link> &nbsp;|&nbsp; '
    'GitHub: <link href="https://github.com/astatine-22" color="#075985">github.com/astatine-22</link>', sContact))

story += h2("Professional Summary")
story.append(Paragraph(
    "Versatile developer combining Android app development (Kotlin, Java, Android SDK, Retrofit), AI/API integration "
    "(Qwen 2.5 API, FastAPI, REST APIs) and Web3 cybersecurity (on-chain analysis, smart-contract and DeFi security audits), "
    "with hands-on blockchain security investigation experience at Avanteia. Proven track record of independently building and "
    "shipping full-stack projects from concept to deployment — 20 public repositories on GitHub, including FinWise, a solo-built "
    "Android paper-trading app combining Indian stocks, US stocks and crypto, and live-deployed web applications.", sBody))

story += h2("Core Skills")
for label, vals in [
    ("Languages:", "Kotlin, Java, Python, JavaScript, TypeScript, SQL (PL/pgSQL)"),
    ("Mobile:", "Android SDK, Retrofit, Capacitor (Android), REST API integration"),
    ("Backend &amp; Cloud:", "FastAPI, Node.js, Express (SSE streaming), PostgreSQL, Supabase, Docker, GitHub Actions, Render deployment"),
    ("Web:", "React, Next.js, Vite, HTML/CSS, Tailwind CSS"),
    ("AI:", "AI API integration (Qwen 2.5 API), LLM agent tool-calling (Ollama native tools), AI-assisted development workflows"),
    ("Web3 Security:", "Blockchain/Web3 security, on-chain transaction analysis, smart-contract vulnerability assessment, DeFi &amp; NFT security, security incident investigation"),
    ("Professional:", "Technical documentation, training &amp; mentoring, tutorial content development, problem-solving"),
]:
    story.append(Paragraph(f'<font color="#047857"><b>{label}</b></font> {vals}', sBody))

story += h2("Experience")
story.append(role_line("Web3 Intern — Cybersecurity &amp; Web3 Audits", "Sep 2024 – Apr 2025"))
story.append(Paragraph("Avanteia Private Limited", sOrg))
story.append(bullets([
    "Analyzed on-chain blockchain data to investigate security incidents and trace crypto transactions.",
    "Documented vulnerability findings across smart contracts, DeFi protocols, and NFTs.",
    "Collaborated with the cybersecurity team on real-time Web3 threat response.",
    "Served as in-house trainer, onboarding and mentoring new interns.",
]))

story += h2("Projects")

def project(title, stack, link, points):
    story.append(KeepTogether([
        Paragraph(f"<b>{title}</b>", sProjHead),
        Paragraph(f'<font color="#555555">{stack}</font> — <font color="#075985">{link}</font>', sSmall),
        bullets(points), Spacer(1, 4)]))

project("UNBOUND — Self-Hosted AI Agent (Flagship Project)",
    "TypeScript, React 19, Tailwind CSS, Express, Ollama, Docker, GitHub Actions",
    "unbound.astatine.dpdns.org | github.com/astatine-22/UNBOUND",
    ["Built UNBOUND, a self-hosted AI agent web app: chat, web search, page fetching, calculation and step-by-step reasoning over a locally hosted open model.",
     "Engineered an Express SSE agent server running a reason-act-observe tool-calling loop (web_search via DuckDuckGo Lite, SSRF-guarded web_fetch, sanitized calculator, datetime) using Ollama native tool-calling to Qwythos-9B (BF16, 65,536-token context) hosted on Kaggle behind a Cloudflare Tunnel.",
     "Shipped a motion-rich React/TypeScript UI with streaming tool cards and thinking traces, localStorage sessions/settings and dual Agent/Direct modes; containerized with a multi-stage Docker image and deployed via GitHub Actions to GitHub Pages on a custom domain."])

project("FinWise — Android Paper Trading App (Solo Project)",
    "Kotlin, Python, Retrofit, FastAPI, Render", "github.com/astatine-22/FinWise",
    ["Solo-built the only app combining Indian stocks, US stocks, and crypto paper trading in one place.",
     "Built basic-to-advanced market education modules with tutorial videos for new-to-markets investors.",
     "Designed and deployed the FastAPI backend on Render (github.com/astatine-22/finwise_backend)."])

project("HexBit — SampleSetu Platform (Hackathon project, evolved into a full-stack platform)",
    "JavaScript, React/Vite, Next.js, Node.js, PostgreSQL, Supabase, Docker, Capacitor/Android",
    "hex-bit.vercel.app | github.com/astatine-22/HexBit-SampleSetu",
    ["Built and live-deployed HexBit as a web app (Next.js, Supabase); developed it into SampleSetu, a full-stack sample-courier platform.",
     "Implemented a Vite/React client with a Node.js server and PostgreSQL schema/migrations, plus a production Docker Compose setup.",
     "Shipped Android via Capacitor with a dedicated courier-facing build mode."])

project("AI Chatbot — Personal Conversational Assistant",
    "Kotlin, Qwen 2.5 API", "github.com/astatine-22/ai-chatbot",
    ["Built an Android conversational assistant powered by the Qwen 2.5 API for personal productivity use."])

project("Interclass Quiz Website (AI-assisted development)",
    "TypeScript, React, Vite", "codefiestaquiz.vercel.app | github.com/astatine-22/quizCode-O-fiesta",
    ["Built and deployed a quiz website for a college interclass competition using AI-assisted development with Antigravity IDE."])

project("Animopark (Live web app)",
    "JavaScript, HTML, CSS", "animopark.vercel.app | github.com/astatine-22/animopark",
    ["Designed and deployed an animated web experience to production on Vercel."])

project("TradingViewAuto",
    "HTML, JavaScript, Node.js", "github.com/astatine-22/TradingViewAuto",
    ["Built a TradingView automation tool with a Node.js server and web client, extending the FinWise trading-domain work."])

story += h2("Education")
story.append(Paragraph("<b>M.Sc. Digital Forensic and Information Security</b>", sBody))
story.append(Paragraph("National Forensic Science University", sOrg))
story.append(role_line("B.Sc. Computer Science", "CGPA: 9.5/10"))
story.append(Paragraph("Dnyanprassarak Mandal's College and Research Centre", sOrg))

story += h2("Certifications")
story.append(bullets([
    "Certified Cybersecurity Engineer — Avanteia Private Limited",
    "Certified Junior Cybersecurity Professional — Defronix Cyber Security, Delhi",
    "Python Programming Certificate — Balchandra Technologies",
]))

story += h2("Languages")
story.append(Paragraph("English, Hindi, Marathi, Konkani", sBody))

doc = SimpleDocTemplate(OUT, pagesize=A4, leftMargin=14*mm, rightMargin=14*mm, topMargin=12*mm, bottomMargin=12*mm,
                        title="Sanat Sanjiv Naik — Resume", author="Sanat Sanjiv Naik",
                        subject="Android Developer | AI & API Integration | Web3 Cybersecurity",
                        keywords="Kotlin, Android, Java, Python, FastAPI, REST API, AI API, Qwen, Web3, Cybersecurity, Blockchain, React, TypeScript")
doc.build(story)
print("Built:", OUT)
