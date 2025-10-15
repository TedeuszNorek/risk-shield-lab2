#!/usr/bin/env python3
import os
import textwrap
import unicodedata
from pathlib import Path

PAGE_WIDTH = 595.0  # A4 width in points
PAGE_HEIGHT = 842.0  # A4 height in points
MARGIN_LEFT = 70.0
MARGIN_RIGHT = 70.0
MARGIN_TOP = 80.0
MARGIN_BOTTOM = 70.0

TITLE_SIZE = 28
SUBTITLE_SIZE = 18
META_SIZE = 12
BODY_SIZE = 14
LINE_GAP = 8

WRAP_WIDTH = 80


def normalize(text: str) -> str:
    return unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode("ascii")


def escape_pdf_text(text: str) -> str:
    normalized = normalize(text)
    return normalized.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")


def add_text(commands, x, y, size, text, font="F1"):
    commands.append(
        f"BT\n/{font} {size} Tf\n1 0 0 1 {x:.2f} {y:.2f} Tm\n({escape_pdf_text(text)}) Tj\nET"
    )


def wrap_lines(text: str, width: int = WRAP_WIDTH):
    if not text:
        return [""]
    return textwrap.wrap(text, width=width)


slides = [
    {
        "title": "Risk Shield Command Center",
        "subtitle": "Ochrona klientów i kapitału w czasie rzeczywistym",
        "meta": "Demo konceptu · Vortex Analytica · Październik 2025",
        "sections": [
            {"title": None, "items": ["Trendy zagrożeń", "Trzy scenariusze", "KPI & kolejne kroki"], "style": "capsules"},
            {"title": None, "items": ["Spotkanie 40 min + Q&A. Demo wykorzystuje wyłącznie dane syntetyczne i tryb read-only."], "style": "note"},
        ],
    },
    {
        "title": "Fraudy finansowe eskalują",
        "sections": [
            {"title": "Syntetyczne trendy", "items": ["Fraud kartowy: +35% r/r (straty kwartalne)", "Business Email Compromise: +18% r/r (incydenty krytyczne)", "Fraud kredytowy: +22% r/r (wnioski wysokiego ryzyka)"]},
            {"title": "Napięcia operacyjne", "items": ["Regulatorzy: PSD2, Rekomendacja D, pełna obserwowalność decyzji.", "Klient: oczekiwanie na natychmiastowe decyzje bez tarcia.", "Bank: rozproszone narzędzia spowalniają reakcję i podnoszą koszty."]},
            {"title": None, "items": ["Dane syntetyczne kalibrowane na podstawie warsztatów z bankami."], "style": "note"},
        ],
    },
    {
        "title": "Zwinny ekosystem antyfraudowy",
        "sections": [
            {"title": "Real-time Detection", "items": ["Reguły biznesowe + modele ML + graph analytics.", "Decyzje w czasie ~200 ms, pełna obserwowalność."]},
            {"title": "Inteligentne Reguły", "items": ["Studio reguł z wersjonowaniem i testami in-situ.", "Natychmiastowa publikacja, pełne wyjaśnienia scoringu."]},
            {"title": "Case Management", "items": ["Workspace dla analityków i managementu.", "SLA, playbooki, graf powiązań, raporty post-mortem."]},
            {"title": None, "items": ["Trzy scenariusze demo pokażą każdy filar w praktyce."], "style": "note"},
        ],
    },
    {
        "title": "Plan demonstracji",
        "subtitle": "Menu degustacyjne scenariuszy na danych syntetycznych",
        "sections": [
            {"title": "Kradzież karty — 10 min", "items": ["Ratowanie środków klienta w czasie rzeczywistym.", "Jan Kowalski, transakcje krajowe vs Lagos."]},
            {"title": "Business Email Compromise — 7 min", "items": ["Zapewnienie kontroli przy zmianie beneficjenta i wysokich kwotach.", "Szybka konfiguracja reguły w Rule Studio."]},
            {"title": "Fraud kredytowy — 8 min", "items": ["Ocena wniosków wysokiego ryzyka, workflow review.", "Persona Anna Nowak, dokumenty maskowane."]},
        ],
    },
    {
        "title": "Scenariusz A — Kradzież karty",
        "sections": [
            {"title": "Kontrast transakcji", "items": ["PLN 89,50 · Warszawa · Score 12 (APPROVE) — spójna geolokalizacja, typowy merchant.", "PLN 8 900 · Lagos · Score 96 (BLOCK) — zmiana geolokalizacji, velocity ×4, MCC high risk."]},
            {"title": "Silnik decyzyjny", "items": ["Reguły: geolokalizacja vs profil, velocity, lista high risk MCC.", "Model ML: device fingerprint 28%, merchant risk 24%, time delta 18%.", "Aktywacja: autoblock, powiadomienie klienta, case critical."]},
            {"title": None, "items": ["System blokuje 8 900 PLN w 2 sekundy, a RiskGauge i AlertsList pokazują alert w czasie rzeczywistym."], "style": "note"},
        ],
    },
    {
        "title": "Scenariusz B — Business Email Compromise",
        "sections": [
            {"title": "Reguła i sygnatury", "items": ["Kwota > 250 000 PLN, kraj = CZ, brak dual approval.", "Sygnatury: nietypowa pora, nowe IP, zmiana aliasu < 12 h."]},
            {"title": "Przepływ zdarzeń", "items": ["Nowy beneficjent bez historii wypłat.", "Transakcja 420 000 PLN → Status HOLD, scoring 82 po ML boost +18 pkt.", "Eskalacja: playbook komunikacji, SMS do CFO, zadanie w case managerze."]},
            {"title": "Rule Studio", "items": ["Wersjonowanie z podpisem cyfrowym i rollback w 1 kliknięciu.", "Shadow scoring na danych historycznych, heatmapa wpływu na FPR."]},
        ],
    },
    {
        "title": "Scenariusz C — Fraud kredytowy",
        "sections": [
            {"title": "Profil sprawy", "items": ["Anna Nowak · wniosek 75 000 PLN · Score 82 (REVIEW).", "Maskowanie danych wrażliwych, dokumenty z OCR."]},
            {"title": "Analiza", "items": ["Graf powiązań: IP łączy 4 wcześniejsze sprawy, współdzielone device ID.", "Feature importance: email age 24%, IP link 22%, dochód bez weryfikacji 18%."]},
            {"title": "Workflow", "items": ["Przypisanie do analityka, SLA 4h, akcja „Request docs”.", "Komentarze kontekstowe + pełny audit trail (Rekomendacja D)."]},
        ],
    },
    {
        "title": "Wyniki pilota (syntetyczne)",
        "sections": [
            {"title": "Kluczowe KPI", "items": ["False Positive Rate: 1.8%.", "Uratowane środki: 3.6 mln PLN.", "Średni czas zamknięcia sprawy: 2h 15m.", "Automatyzacja no-touch: 38%."]},
            {"title": "Trend", "items": ["Spadek strat vs baseline banku na fraudach kartowych, BEC i kredytowych.", "Wzrost satysfakcji klienta dzięki ograniczeniu false positive."]},
        ],
    },
    {
        "title": "Korzyści dla banku i klientów",
        "sections": [
            {"title": "Redukcja strat", "items": ["24% mniej strat fraudowych w pierwszym kwartale pilota."]},
            {"title": "Zgodność audytowa", "items": ["Pełne logi decyzyjne, audit trail, zgodność z Rekomendacją D."]},
            {"title": "Doświadczenie klienta", "items": ["Mniej false positive, szybsze decyzje, wyższy NPS."]},
        ],
    },
    {
        "title": "Jak kontynuujemy współpracę?",
        "sections": [
            {"title": "Warsztat discovery", "items": ["1 dzień z zespołami ryzyka i IT, mapowanie procesów, definicja danych."]},
            {"title": "Proof of Concept", "items": ["4 tygodnie na danych historycznych, shadow scoring, porównanie KPI."]},
            {"title": "Integracja API", "items": ["Tryb read-only, rozdział uprawnień, sandbox spełniający wymagania bezpieczeństwa."]},
            {"title": "KPI & Governance", "items": ["Wspólna definicja KPI, cykl ciągłego doskonalenia, raportowanie dla zarządu."]},
            {"title": None, "items": ["Wymagane: dostęp do środowiska testowego i lista restrykcji bezpieczeństwa."], "style": "note"},
            {"title": None, "items": ["Kontakt: vortexanalytica@gmail.com · vortexanalytica.com"], "style": "note"},
        ],
    },
]


def generate_page_content(slide):
    content = []
    y = PAGE_HEIGHT - MARGIN_TOP

    # Title
    add_text(content, MARGIN_LEFT, y, TITLE_SIZE, slide["title"])
    y -= TITLE_SIZE + LINE_GAP * 2

    # Subtitle
    subtitle = slide.get("subtitle")
    if subtitle:
        add_text(content, MARGIN_LEFT, y, SUBTITLE_SIZE, subtitle)
        y -= SUBTITLE_SIZE + LINE_GAP * 1.5

    meta = slide.get("meta")
    if meta:
        add_text(content, MARGIN_LEFT, y, META_SIZE, meta)
        y -= META_SIZE + LINE_GAP * 2

    for section in slide.get("sections", []):
        title = section.get("title")
        style = section.get("style", "default")
        if y < MARGIN_BOTTOM + 80:
            # start new column? for simplicity, leave blank space if overflow
            pass
        if title:
            add_text(content, MARGIN_LEFT, y, SUBTITLE_SIZE, title)
            y -= SUBTITLE_SIZE + LINE_GAP

        for item in section.get("items", []):
            wrapped = wrap_lines(item)
            for idx, line in enumerate(wrapped):
                if style == "capsules":
                    text = f"• {line}"
                elif style == "note":
                    text = line
                else:
                    prefix = "• " if idx == 0 else "  "
                    text = f"{prefix}{line}"
                add_text(content, MARGIN_LEFT + (20 if idx > 0 and style != 'capsules' else 0), y, BODY_SIZE, text)
                y -= BODY_SIZE + LINE_GAP
            y -= LINE_GAP / 2

        y -= LINE_GAP

    return "\n".join(content)


def build_pdf(pages):
    num_pages = len(pages)
    objects = []

    # Object 1: Catalog
    catalog_obj = "<< /Type /Catalog /Pages 2 0 R >>"
    objects.append(catalog_obj)

    # Placeholder for Pages object (object 2), will fill after we know kids
    objects.append(None)

    # Object 3: Font
    font_obj = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"
    objects.append(font_obj)

    # Prepare page and content objects
    page_objects = []
    content_objects = []

    for index, page_content in enumerate(pages):
        content_obj_id = 4 + num_pages + index
        page_obj = (
            f"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 {PAGE_WIDTH:.0f} {PAGE_HEIGHT:.0f}] "
            f"/Resources << /Font << /F1 3 0 R >> >> /Contents {content_obj_id} 0 R >>"
        )
        page_objects.append(page_obj)

        stream = page_content.encode("utf-8")
        content_objects.append(
            f"<< /Length {len(stream)} >>\nstream\n{page_content}\nendstream"
        )

    # Insert page objects
    objects.extend(page_objects)

    # Insert content objects
    objects.extend(content_objects)

    # Fill Pages object with kids references
    kids = [f"{4 + i} 0 R" for i in range(num_pages)]
    pages_obj = (
        f"<< /Type /Pages /Kids [{' '.join(kids)}] /Count {num_pages} /MediaBox [0 0 {PAGE_WIDTH:.0f} {PAGE_HEIGHT:.0f}] >>"
    )
    objects[1] = pages_obj

    # Build PDF bytes
    pdf_parts = ["%PDF-1.4\n%\xFF\xFF\xFF\xFF\n"]
    offsets = [0]
    for idx, obj in enumerate(objects, start=1):
        offsets.append(sum(len(part.encode("latin-1")) for part in pdf_parts))
        pdf_parts.append(f"{idx} 0 obj\n{obj}\nendobj\n")

    xref_start = sum(len(part.encode("latin-1")) for part in pdf_parts)
    pdf_parts.append("xref\n")
    pdf_parts.append(f"0 {len(objects) + 1}\n")
    pdf_parts.append("0000000000 65535 f \n")
    for offset in offsets[1:]:
        pdf_parts.append(f"{offset:010} 00000 n \n")
    pdf_parts.append("trailer\n")
    pdf_parts.append(f"<< /Size {len(objects) + 1} /Root 1 0 R >>\n")
    pdf_parts.append("startxref\n")
    pdf_parts.append(f"{xref_start}\n")
    pdf_parts.append("%%EOF\n")

    return "".join(pdf_parts).encode("latin-1")


def main():
    pages = [generate_page_content(slide) for slide in slides]
    pdf_data = build_pdf(pages)

    output_path = Path(__file__).resolve().parent.parent / "docs" / "demo_slides.pdf"
    output_path.write_bytes(pdf_data)
    print(f"Generated {output_path}")


if __name__ == "__main__":
    main()
