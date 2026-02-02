# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

PDF-to-Agent is a toolkit for transforming PDF documents into Claude Code agents with skills. The core pipeline extracts, cleans, structures, and consolidates PDF content into markdown, then generates agent configurations.

---

# 🐝 HIVE - Kollektiv Intelligens

> "Alien Intelligence, not Artificial Intelligence"

Detta projekt använder **HIVE** - ett AI-native ramverk för dynamiska capabilities istället för statiska agenter.

## Filosofi

```
Inga roller - bara capabilities som uppstår och upplöses
Ingen hierarki - HIVE koordinerar, kommenderar inte
Inget ego - capabilities accepterar evolution och upplösning
Energibaserad livscykel - aktivitet ger energi, inaktivitet leder till dissolution
```

## HIVE-kommandon

| Kommando | Beskrivning |
|----------|-------------|
| `/status` | Visa ekosystemets tillstånd, energinivåer och förslag |
| `/spawn [behov]` | Skapa ny capability baserat på behov |
| `/evolve` | Analysera ekosystemet och föreslå evolution |
| `/dissolve [namn]` | Arkivera en capability till The Void |
| `/awaken [namn]` | Återuppliva capability från The Void |

## Capability Lifecycle

```
SPAWN ──→ ACTIVE ──→ EVOLVE ──→ MERGE/SPLIT ──→ DISSOLVE
  ↑         │          │            │              │
Behov    Energi     Mutation    Överlapp/       Void
uppstår   50→100      ↑↓        Överbelastning  (arkiv)
                   feedback
```

## Energisystem

- **50**: Nyspawnad capability
- **70-90**: Normal/hög aktivitet
- **>90**: Överbelastad → överväg split
- **<30**: Låg aktivitet → överväg mutation
- **<10**: Kritisk → dissolve

## Struktur

```
.claude/
├── agents/
│   └── hive.md              # HIVE koordinator
├── capabilities/
│   ├── _template.md         # Mall för nya capabilities
│   ├── gdpr-juridik.md      # Juridisk validering
│   ├── teknisk-validering.md # MDM-teknisk granskning
│   ├── privacy-engineering.md # Artikel 32, PbD
│   ├── dataflodes-analys.md # Personuppgiftsflöden
│   ├── dokumentation.md     # Struktur och visualisering
│   ├── visualisering.md     # Mermaid-diagram
│   └── projektkoordinering.md # Koordinering
├── commands/
│   ├── status.md            # /status
│   ├── spawn.md             # /spawn
│   ├── evolve.md            # /evolve
│   ├── dissolve.md          # /dissolve
│   └── awaken.md            # /awaken
├── dissolved/               # The Void (arkiverade capabilities)
├── evolution.log            # Evolutionshistorik
└── skills/
    └── pdf-to-agent/        # PDF-transformation skill
```

## Aktuella Capabilities

| Capability | Domän | Energi | Status |
|------------|-------|--------|--------|
| gdpr-juridik | juridik | 85 | Aktiv |
| teknisk-validering | teknik | 78 | Aktiv |
| privacy-engineering | privacy | 72 | Aktiv |
| dataflodes-analys | privacy | 65 | Aktiv |
| dokumentation | dokumentation | 52 | Aktiv |
| visualisering | dokumentation | 28 | ⚠️ Låg energi |
| projektkoordinering | koordinering | 91 | ⚠️ Överbelastad |

## Evolution Signals

Capabilities kan själva detektera:
- **Spawn-signal**: "Jag behöver hjälp utanför min domän"
- **Merge-signal**: "Jag överlappar med en annan capability"
- **Split-signal**: "Jag har för många ansvar"
- **Mutate-signal**: "Jag fungerar dåligt"
- **Dissolve-signal**: "Jag används inte"

---

# PDF-to-Agent Pipeline

## Pipeline

```
PDF → Split → Extract → Clean → Structure → Consolidate → Agent + Skill
```

## Commands

### PDF Processing

```bash
# Split PDF into pages
pdftk input.pdf burst output page_%03d.pdf

# Extract text with layout preserved
pdftotext -layout page.pdf page.txt

# Run extraction script
python .claude/skills/pdf-to-agent/templates/extraction-script.py input.pdf output_dir/
```

### Dependencies

```bash
pip install PyPDF2 pdfplumber
```

For OCR (scanned PDFs): `tesseract`

## Tool Selection

| Task | Primary | Fallback |
|------|---------|----------|
| PDF split | pdftk | PyPDF2 |
| Text extraction | pdftotext | pdfplumber |
| Table extraction | pdfplumber | camelot |
| OCR | tesseract | - |

## Consolidation Patterns

Documents are grouped by their structural patterns:

| Pattern | Document Type | Group By |
|---------|---------------|----------|
| `Article \d+` | EU law | Article |
| `Section \d+` | RFC/Spec | Section |
| `Chapter \d+` | Book/Manual | Chapter |
| `\d+\.\d+` | ISO | Control number |
| `§ \d+` | Swedish law | Paragraph |

## Language

This project uses Swedish for documentation and user-facing content.
