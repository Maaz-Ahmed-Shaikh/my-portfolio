#!/usr/bin/env python3
"""Build Maaz Ahmed Shaikh resume PDF in a clean Dawar-style one-page layout."""

from __future__ import annotations

import os

from reportlab.lib.colors import HexColor, black
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY, TA_LEFT, TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    Flowable,
    HRFlowable,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "public",
    "Maaz_Ahmed_Shaikh_Resume.pdf",
)

ACCENT = HexColor("#5B9BD5")  # light blue like the reference


def pick_fonts() -> tuple[str, str]:
    candidates = [
        (
            "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
            "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
            "DejaVu",
            "DejaVu-Bold",
        ),
        (
            "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
            "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
            "Liberation",
            "Liberation-Bold",
        ),
    ]
    for regular, bold, reg_name, bold_name in candidates:
        if os.path.exists(regular) and os.path.exists(bold):
            pdfmetrics.registerFont(TTFont(reg_name, regular))
            pdfmetrics.registerFont(TTFont(bold_name, bold))
            return reg_name, bold_name
    return "Helvetica", "Helvetica-Bold"


class ContactLine(Flowable):
    """Centered email + phone with small accent icons (Dawar-style)."""

    def __init__(self, email: str, phone: str, font: str, width: float):
        super().__init__()
        self.email = email
        self.phone = phone
        self.font = font
        self.width = width
        self.height = 16

    def draw(self):
        c = self.canv
        email_w = c.stringWidth(self.email, self.font, 9.5)
        phone_w = c.stringWidth(self.phone, self.font, 9.5)
        gap = 28
        icon = 10
        total = icon + 4 + email_w + gap + icon + 4 + phone_w
        x = (self.width - total) / 2
        y = 3

        # envelope icon
        c.setStrokeColor(ACCENT)
        c.setFillColor(ACCENT)
        c.setLineWidth(1)
        c.rect(x, y, 10, 7, stroke=1, fill=0)
        c.line(x, y + 7, x + 5, y + 3.5)
        c.line(x + 10, y + 7, x + 5, y + 3.5)
        x += icon + 4
        c.setFillColor(black)
        c.setFont(self.font, 9.5)
        c.drawString(x, y + 1, self.email)
        x += email_w + gap

        # phone icon (simple handset)
        c.setStrokeColor(ACCENT)
        c.setFillColor(ACCENT)
        c.roundRect(x + 2.5, y, 5, 9, 1.5, stroke=1, fill=0)
        c.line(x + 3.5, y + 7.5, x + 6.5, y + 7.5)
        x += icon + 4
        c.setFillColor(black)
        c.setFont(self.font, 9.5)
        c.drawString(x, y + 1, self.phone)


def build(path: str = OUT) -> str:
    font_reg, font_bold = pick_fonts()
    os.makedirs(os.path.dirname(path), exist_ok=True)

    doc = SimpleDocTemplate(
        path,
        pagesize=A4,
        leftMargin=0.55 * inch,
        rightMargin=0.55 * inch,
        topMargin=0.38 * inch,
        bottomMargin=0.35 * inch,
    )

    navy = HexColor("#111111")
    muted = HexColor("#222222")
    rule = HexColor("#222222")

    styles = getSampleStyleSheet()
    styles.add(
        ParagraphStyle(
            name="RName",
            fontName=font_bold,
            fontSize=16,
            leading=19,
            alignment=TA_CENTER,
            textColor=navy,
            spaceAfter=6,
        )
    )
    styles.add(
        ParagraphStyle(
            name="RSummary",
            fontName=font_reg,
            fontSize=9.5,
            leading=12.2,
            alignment=TA_JUSTIFY,
            textColor=muted,
            spaceAfter=8,
        )
    )
    styles.add(
        ParagraphStyle(
            name="RSection",
            fontName=font_bold,
            fontSize=10.5,
            leading=13,
            alignment=TA_LEFT,
            textColor=ACCENT,
            spaceBefore=8,
            spaceAfter=2,
        )
    )
    styles.add(
        ParagraphStyle(
            name="ROrg",
            fontName=font_bold,
            fontSize=10,
            leading=12,
            alignment=TA_LEFT,
            textColor=navy,
        )
    )
    styles.add(
        ParagraphStyle(
            name="RDate",
            fontName=font_reg,
            fontSize=9.5,
            leading=12,
            alignment=TA_RIGHT,
            textColor=muted,
        )
    )
    styles.add(
        ParagraphStyle(
            name="RDetail",
            fontName=font_reg,
            fontSize=9.5,
            leading=11.5,
            alignment=TA_LEFT,
            textColor=muted,
            spaceAfter=1,
        )
    )
    styles.add(
        ParagraphStyle(
            name="RBullet",
            fontName=font_reg,
            fontSize=9.5,
            leading=11.8,
            alignment=TA_LEFT,
            textColor=muted,
            leftIndent=10,
            spaceBefore=0,
            spaceAfter=0,
        )
    )
    styles.add(
        ParagraphStyle(
            name="RSkill",
            fontName=font_reg,
            fontSize=9.5,
            leading=12,
            alignment=TA_LEFT,
            textColor=muted,
            leftIndent=10,
            spaceBefore=0.5,
            spaceAfter=0.5,
        )
    )

    story: list = []

    def section(title: str) -> None:
        story.append(Paragraph(title, styles["RSection"]))
        story.append(
            HRFlowable(
                width="100%",
                thickness=1,
                color=rule,
                spaceBefore=0,
                spaceAfter=4,
            )
        )

    def org_date(org: str, when: str) -> None:
        data = [
            [
                Paragraph(org, styles["ROrg"]),
                Paragraph(when, styles["RDate"]),
            ]
        ]
        table = Table(data, colWidths=[doc.width * 0.72, doc.width * 0.28])
        table.setStyle(
            TableStyle(
                [
                    ("VALIGN", (0, 0), (-1, -1), "BOTTOM"),
                    ("LEFTPADDING", (0, 0), (-1, -1), 0),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                    ("TOPPADDING", (0, 0), (-1, -1), 3),
                    ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
                ]
            )
        )
        story.append(table)

    def bullets(items: list[str]) -> None:
        for item in items:
            story.append(Paragraph(f"• {item}", styles["RBullet"]))

    story.append(Paragraph("MAAZ AHMED SHAIKH", styles["RName"]))
    story.append(
        Paragraph(
            "Final-year Information Science &amp; Engineering student (Graduating 2026) with strong skills in "
            "AWS, Docker, Kubernetes, CI/CD, Linux, and Node.js. Developed scalable projects including Acquisitions "
            "API and Wanderlust on AWS EKS using fullstack and DevOps technologies. Strong interest in Cloud "
            "Engineering and DevOps. Passionate about building secure, reliable, and scalable systems. Adaptable, "
            "collaborative, and eager to contribute to agile engineering teams in fast-paced environments.",
            styles["RSummary"],
        )
    )
    story.append(
        ContactLine(
            "maazshaikh1231902f@gmail.com",
            "+91-8792389891",
            font_reg,
            doc.width,
        )
    )
    story.append(Spacer(1, 6))

    section("EDUCATION")
    org_date(
        "Dayananda Sagar Academy of Technology and Management",
        "Expected 2026",
    )
    story.append(Paragraph("B.E | Information Science &amp; Engineering", styles["RDetail"]))
    org_date("R N Shetty Institute", "Completed in 2023")
    story.append(Paragraph("Diploma | Electrical &amp; Electronics Engineering", styles["RDetail"]))

    section("EXPERIENCE")
    org_date(
        "Android App Development Intern (Generative AI) — MindMatrix (Remote)",
        "Feb 2026 — May 2026",
    )
    bullets(
        [
            "Built Android apps with Kotlin + Jetpack Compose — UI, testing and deployment.",
            "Integrated generative models via Google AI Studio; received excellent performance rating.",
        ]
    )

    section("PROJECTS")
    story.append(Paragraph("Acquisitions API — Backend · Security · CI/CD", styles["ROrg"]))
    story.append(Spacer(1, 2))
    bullets(
        [
            "Production-oriented Node.js API with JWT auth, Arcjet security, and PostgreSQL (Drizzle ORM).",
            "Dockerised development environment and GitHub Actions lint/test workflow on every push.",
            "Tech Stack: Node.js, Express.js, PostgreSQL, Drizzle ORM, JWT, Arcjet, Docker, GitHub Actions",
        ]
    )
    story.append(Spacer(1, 3))
    story.append(Paragraph("Wanderlust Mega Project — MERN · AWS EKS · GitOps", styles["ROrg"]))
    story.append(Spacer(1, 2))
    bullets(
        [
            "End-to-end MERN app on AWS EKS with Jenkins CI, SonarQube/Trivy gates, and ArgoCD GitOps.",
            "Added Prometheus and Grafana monitoring via Helm for cluster visibility.",
            "Tech Stack: MERN, AWS EKS, Docker, Jenkins, SonarQube, Trivy, ArgoCD, Helm, Prometheus, Grafana",
        ]
    )
    story.append(Spacer(1, 3))
    story.append(Paragraph("Kubernetes Demo — Architecture · Minikube", styles["ROrg"]))
    story.append(Spacer(1, 2))
    bullets(
        [
            "Containerised API on Minikube with Deployment, Service, replicas, and readiness/liveness probes.",
            "Tech Stack: Docker, Kubernetes, Minikube, kubectl",
        ]
    )

    section("SKILLS")
    for line in [
        "<b>Languages:</b> JavaScript, SQL, Kotlin, Bash",
        "<b>Web Development:</b> Node.js, Express.js, REST APIs, React (basics)",
        "<b>Cloud and DevOps:</b> AWS, Docker, Kubernetes, Helm, Jenkins, GitHub Actions, ArgoCD, Linux, Terraform (basics)",
        "<b>Observability &amp; Security:</b> Prometheus, Grafana, JWT, Arcjet, SonarQube, Trivy",
        "<b>Databases:</b> PostgreSQL, Drizzle ORM, MongoDB",
        "<b>Tools &amp; Platforms:</b> Git, GitHub, Postman, VS Code",
        "<b>Soft Skills:</b> Leadership, Problem-Solving, Communication, Teamwork, Initiative",
    ]:
        story.append(Paragraph(f"• {line}", styles["RSkill"]))

    section("LANGUAGE")
    story.append(Paragraph("English, Hindi", styles["RDetail"]))

    doc.build(story)

    from pypdf import PdfReader

    pages = len(PdfReader(path).pages)
    if pages != 1:
        raise SystemExit(f"Resume must be 1 page; got {pages}. Tighten content and rebuild.")
    return path


if __name__ == "__main__":
    print(build())
