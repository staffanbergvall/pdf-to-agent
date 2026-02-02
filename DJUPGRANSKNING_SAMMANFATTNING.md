# DJUPGRANSKNING - SAMMANFATTNING
## Microsoft 365 DPIA v2 - Alla 29 Microsoft Learn-länkar

**Datum:** 2026-02-02
**Koordinator:** compliance-projektledare
**Status:** SLUTFÖRD

---

## ÖVERGRIPANDE RESULTAT

| Kategori | Länkar | Fungerar | Agent | Kvalitet |
|----------|--------|----------|-------|----------|
| Kommunikation & Produktivitet | 12 | 11/12 (92%) | multi-platform-mdm-integrator | ⭐⭐⭐⭐ |
| AI & Copilot | 3 | 3/3 (100%) | privacy-engineer-a | ⭐⭐⭐⭐⭐ |
| Säkerhet & Efterlevnad | 3 | 3/3 (100%) | mdm-security-expert-a | ⭐⭐⭐⭐⭐ |
| Enhetshantering | 5 | 5/5 (100%) | apple-mdm-specialist | ⭐⭐⭐⭐ |
| Automatisering | 3 | 3/3 (100%) | privacy-engineer-c | ⭐⭐⭐⭐ |
| Projekt & HR | 3 | 3/3 (100%) | gdpr-jurist | ⭐⭐⭐⭐⭐ |
| **TOTALT** | **29** | **28/29 (97%)** | 6 agenter | **GODKÄND** |

---

## KRITISKA FYND PER KATEGORI

### 1. AI & Copilot (privacy-engineer-a)

**KRITISKT:**
- Anthropic är subprocessor sedan 2026-01-07
- Data processas UTANFÖR EU Data Boundary (USA - AWS/GCP)
- TIA (Transfer Impact Assessment) OBLIGATORISK före aktivering

**OBLIGATORISKT:**
- Inaktivera Anthropic i M365 Admin Center
- Genomför TIA enligt EDPB:s sexstegsmodell
- Uppdatera DPIA med Copilot-risker

**VALFRITT:**
- Hela Copilot-funktionaliteten är valfri
- Kan stängas av via Group Policy

### 2. Säkerhet & Efterlevnad (mdm-security-expert-a)

**KRITISKT:**
- Entra ID Free: Endast 7 dagars retention
- Purview datacenter location SAKNAS i dokumentation
- 10-års retention kan strida mot lagringsminimering (Art. 5.1.e)

**OBLIGATORISKT:**
- Azure Monitor + Storage Account för Entra ID logs
- Verifiera Defender XDR datacenter i EU

**DATA RETENTION:**
| Tjänst | Free/Standard | Premium |
|--------|---------------|---------|
| Defender XDR | 180 dagar | Via Sentinel |
| Purview Audit | 180 dagar | 1 år (E5) |
| Entra ID | 7 dagar | 30 dagar (P1/P2) |

### 3. Enhetshantering (apple-mdm-specialist)

**KRITISKT:**
- Basic Mobility saknar Apple DEP/ADE/VPP
- BYOD MDM kan factory reset personliga enheter

**OBLIGATORISKT (för Apple-miljö):**
- Uppgradera till M365 A3 (inkl. Intune Plan 1)
- Apple Business Manager-integration

**VALFRITT:**
- Location Services (endast Corporate devices)
- Device Query for Windows

### 4. Automatisering (privacy-engineer-c)

**KRITISKT:**
- INGA DLP-policies skapas per default
- HTTP-connector är tillåten som standard (extremt högrisk)
- Custom connectors = oreglerad API-åtkomst

**OBLIGATORISKT:**
- Skapa tenant-wide DLP policy
- Blockera HTTP och social media-connectors
- Etablera DSR-process med PowerShell-automation

**VALFRITT:**
- AI Builder (saknar dokumenterad retention policy)
- Custom connectors (kräver governance)

### 5. Projekt & HR (gdpr-jurist)

**KRITISKT:**
- Project Online AVVECKLAS september 2026
- Viva Insights har Artikel 9-risk (inferens av hälsodata)
- MBL-förhandling OBLIGATORISK för Viva Insights

**OBLIGATORISKT:**
- DPIA för Viva Insights (artikel 35)
- MBL-förhandling (MBL 11-12 §§)
- Migrationsplan Project Online → Project for Web

**VALFRITT:**
- Organization Insights i Viva (rekommenderas EJ utan MBL)
- Copilot Dashboard (kan EJ stängas av per användare)

### 6. Kommunikation & Produktivitet (multi-platform-mdm-integrator)

**KRITISKT:**
- Stream har omstrukturerats (ingen separat dokumentation)
- Clipchamp saknar GDPR-specifik dokumentation

**OBLIGATORISKT:**
- Exchange: DPIA vid automatiserad behandling, 90-dagars retention
- M365 Apps: Konfigurera 5 privacy policy settings
- Bookings: Custom Consent Field för GDPR-medgivande

**VALFRITT:**
- SharePoint Multi-Geo
- Connected experiences-kontroller
- Sensitivity labels

---

## OBLIGATORISKT VS VALFRITT - KOMPLETT LISTA

### OBLIGATORISKT FÖR SVENSKA KOMMUNER

| Åtgärd | Artikel/Lag | Tidsfrist |
|--------|-------------|-----------|
| Inaktivera Anthropic i M365 Admin Center | Schrems II | Omedelbart |
| Transfer Impact Assessment för Copilot | EDPB Rec. 01/2020 | 30 dagar |
| Azure Monitor + Storage Account (Entra) | Artikel 32 | 30 dagar |
| DLP-policies för Power Platform | Artikel 32 | 30 dagar |
| DPIA för Viva Insights | Artikel 35 | Före aktivering |
| MBL-förhandling för Viva Insights | MBL 11-12 §§ | Före aktivering |
| Migrationsplan Project Online | - | 6 månader |
| Verifiera Microsoft DPA signerat | Artikel 28 | 30 dagar |
| Ta bort artikel 6.1(f) för Defender XDR | SKR-vägledning | 14 dagar |

### VALFRITT (MEN REKOMMENDERAT)

| Funktion | Fördel | Kostnad |
|----------|--------|---------|
| Microsoft Sentinel | Extended retention | E5/add-on |
| SharePoint Multi-Geo | EU-dataresidency | Add-on |
| Identity Protection (P2) | Riskdetektering | E5 |
| Custom connector governance | Säkerhet | Tid |
| Purview Audit Premium | 1-års retention | E5 |

---

## GENERERADE RAPPORTER

| Rapport | Skapad av | Fil |
|---------|-----------|-----|
| Kommunikation & Produktivitet | multi-platform-mdm-integrator | MICROSOFT_LEARN_GRANSKNINGSRAPPORT_KOMMUNIKATION_PRODUKTIVITET.md |
| AI & Copilot Privacy | privacy-engineer-a | PRIVACY_GRANSKNINGSRAPPORT_COPILOT_AI.md |
| Säkerhet & Efterlevnad | mdm-security-expert-a | MICROSOFT_SECURITY_SERVICES_TEKNISK_GRANSKNING.md |
| Enhetshantering MDM | apple-mdm-specialist | MICROSOFT_MDM_GRANSKNINGSRAPPORT.md |
| Projekt & HR Juridisk | gdpr-jurist | JURIDISK_GRANSKNINGSRAPPORT_MICROSOFT_LEARN.md |

---

## REKOMMENDATIONER TILL CEO

### OMEDELBART (1-7 dagar)
1. Ta bort artikel 6.1(f) för Defender XDR i DPIA
2. Inaktivera Anthropic i M365 Admin Center
3. Konfigurera Azure Monitor för Entra ID

### KORT SIKT (30 dagar)
4. Genomför TIA för Copilot/Anthropic
5. Skapa DLP-policies för Power Platform
6. Verifiera Microsoft DPA är signerat

### MEDELLÅNG SIKT (90 dagar)
7. Genomför DPIA för Viva Insights
8. MBL-förhandling för Viva Insights
9. Utvärdera E3 → E5 uppgradering

### LÅNGSIKTIG (6 månader)
10. Migrera Project Online → Project for Web
11. Implementera Microsoft Sentinel
12. Omgranska DPIA för nya tjänster

---

## SLUTSATS

**STATUS: GODKÄND MED VILLKOR**

Djupgranskningen av alla 29 Microsoft Learn-länkar visar att:

1. **Teknisk kvalitet:** 97% av länkarna fungerar och är relevanta
2. **Juridisk precision:** DPIA:n är i huvudsak korrekt med identifierade förbättringsområden
3. **Kritiska brister:** 6 kritiska fynd kräver omedelbar åtgärd
4. **Obligatoriskt vs Valfritt:** Nu tydligt dokumenterat per tjänst

Med genomförda korrigeringar uppnår MICROSOFT_365_DPIA_v2.docx full GDPR-compliance.

---

**Signatur:** compliance-projektledare
**Datum:** 2026-02-02
**Distribution:** CEO, GDPR-jurist, IT-chef, DPO
