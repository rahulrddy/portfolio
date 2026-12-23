#!/usr/bin/env python3
"""Generate the public-facing résumé from authorized portfolio facts only.
No phone number, identity documents, internal architecture details, or unpublished metrics.
Requires reportlab and Liberation Sans fonts; see README for future updates.
"""
from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable, KeepTogether
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'public' / 'resume.pdf'
for n, f in [('Liberation','LiberationSans-Regular.ttf'),('LiberationBold','LiberationSans-Bold.ttf')]:
    pdfmetrics.registerFont(TTFont(n, f'/usr/share/fonts/truetype/liberation/{f}'))
# Semantic text is real and selectable; simple one-column visual/reading order.
ink=colors.HexColor('#16233b'); accent=colors.HexColor('#264f9d'); muted=colors.HexColor('#34465e')
styles = {
    'name':ParagraphStyle('Name',fontName='LiberationBold',fontSize=26,leading=28,textColor=ink,spaceAfter=2),
    'title':ParagraphStyle('Title',fontName='LiberationBold',fontSize=12,leading=14,textColor=accent,spaceAfter=4),
    'contact':ParagraphStyle('Contact',fontName='Liberation',fontSize=9.6,leading=12.5,textColor=muted,spaceAfter=9),
    'section':ParagraphStyle('Section',fontName='LiberationBold',fontSize=11.2,leading=14,textColor=accent,spaceBefore=10,spaceAfter=4),
    'body':ParagraphStyle('Body',fontName='Liberation',fontSize=10.45,leading=13.5,textColor=ink,spaceAfter=4),
    'role':ParagraphStyle('Role',fontName='LiberationBold',fontSize=10.8,leading=13.7,textColor=ink,spaceAfter=2,spaceBefore=5,keepWithNext=True),
    'bullet':ParagraphStyle('Bullet',fontName='Liberation',fontSize=10.15,leading=13,textColor=ink,leftIndent=9,firstLineIndent=-8,spaceAfter=3),
}
def para(t,k='body'):return Paragraph(t,styles[k])
def text(t,k='body'):return para(escape(t),k)
def bullet(t):return text('• '+t,'bullet')
def role(t,items):return [text(t,'role')]+[bullet(x) for x in items]

story=[text('RAHUL ORIGANTI','name'),text('Senior Software Engineer  |  Frontend, Full-stack & Developer Experience','title'),para('O’Fallon, Missouri  ·  <link color="#264f9d" href="mailto:Rahul.origanti@gmail.com">Rahul.origanti@gmail.com</link>  ·  <link color="#264f9d" href="https://www.linkedin.com/in/rahuloriganti/">LinkedIn</link>  ·  <link color="#264f9d" href="https://github.com/rahulrddy">GitHub</link>','contact'),HRFlowable(width='100%',thickness=1,color=colors.HexColor('#a5b7d2'),spaceAfter=2),text('PROFESSIONAL SUMMARY','section'),text('Senior software engineer with a decade of experience across frontend architecture, Java/Spring services, enterprise platforms and developer experience, including approximately 6.5 years in payments. Focused on maintainable, accessible interfaces, reliable delivery, testing standards and engineering productivity.'),text('PROFESSIONAL EXPERIENCE','section')]
story += role('Mastercard  |  Senior Software Engineer  ·  Mar 2022 – Present',[
    'Designed and built three internal developer platforms, including self-service provisioning and repeatable test-data tooling. Environment setup went from days to one action.',
    'Led the Karma/Jasmine to Jest migration, increasing frontend unit-test coverage from 23% to 99% and enforcing the threshold in CI; built Playwright end-to-end coverage.',
    'Initiated Angular modernization, delivered full-stack payment enablement work, and mentored engineers on design and quality standards.'
])
story += role('Nationwide Pet Insurance  |  Application Developer  ·  Aug 2019 – Mar 2022',[
    'Modernized the customer quote experience from AngularJS to Angular and migrated SOAP services to REST APIs.',
    'Built the Flutter VetHelpline mobile application for iOS and Android; contributed to centralized authentication, API security and Azure DevOps delivery pipelines.'
])
story += role('Vanguard  |  Software Engineer  ·  May 2019 – Aug 2019',[
    'Rebuilt advisor-facing Angular experiences, led Adobe Experience Manager analytics and coordinated distributed engineering delivery.'
])
story += role('Mastercard  |  Software Engineer  ·  May 2017 – May 2019',[
    'Delivered Java, Spring, Oracle and Angular features for digital wallet issuer onboarding; built configurable HTML5 Canvas card-art experiences.'
])
story += role('Thermo Fisher Scientific  |  Associate Software Engineer  ·  Nov 2016 – May 2017',[
    'Built document processing and a customizable PDF reader for scientific technical documents.'
])
story += [text('TECHNICAL SKILLS','section'),text('Frontend: Angular, TypeScript, JavaScript, RxJS, HTML5, CSS, Flutter, Jest, Playwright, WCAG.  Backend & data: Java, Spring Boot, REST, Oracle, PostgreSQL, OAuth/OIDC, JWT, SAML.  Delivery: Docker, Jenkins, Azure DevOps, CI/CD, Flyway, Cloud Foundry, Splunk, Dynatrace.'),text('EDUCATION','section'),text('Master’s degree, Computer Science  ·  San Francisco Bay University'),text('Bachelor’s degree, Computer Science  ·  JNTUH College of Engineering Hyderabad')]
# ReportLab PDF properties expose only intended public identity and document title.
doc=SimpleDocTemplate(str(OUT),pagesize=letter,leftMargin=44,rightMargin=44,topMargin=38,bottomMargin=35,
  title='Rahul Origanti — Senior Software Engineer',author='Rahul Origanti',subject='Public professional résumé',creator='Rahul Origanti Portfolio')
doc.build(story)
print(OUT)
