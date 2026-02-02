# GAP-ANALYS - MDM GRANSKNINGSRAPPORTER
## Konsolideringsanalys av samtliga tekniska och juridiska granskningar

**Datum:** 2026-02-02
**Omfattning:** Synkronisering av 8 granskningsrapporter från 7 specialister
**Metodik:** Dokumentationsarkitektens konsolideringsramverk
**Status:** KOMPLETT

---

## 1. DOKUMENTÖVERSIKT

| Rapport | Skapad av | Version | Primärt fokus | Antal risker | Status |
|---------|-----------|---------|---------------|--------------|--------|
| **MDM_EXECUTIVE_SUMMARY.md** | Dokumentationsarkitekt | 1.0 | Executive sammanfattning | 19 konsoliderade | ✅ KLAR |
| **DATAFLOW_PRIVACY_ANALYSIS.md** | Data Flow Architect | 1.0 | Cross-platform integrationer | 14 integrationer analyserade | ✅ KLAR |
| **GOOGLE_WORKSPACE_INTEGRATION_ANALYSIS.md** | Multi-platform MDM | 1.0 | Google-specifik analys | 10 risker (G-R1 till G-R10) | ✅ KLAR |
| **PRIVACY_ENGINEER_ARTIKEL_32_VALIDERING.md** | Privacy Engineer | 1.0 | Teknisk artikel 32-validering | 27 brister identifierade | ✅ KLAR |
| **GDPR_JURIST_GRANSKNINGSRAPPORT.md** | GDPR-jurist | 1.0 | Juridisk bedömning | 10 juridiska risker (JR-1 till JR-10) | ✅ KLAR |
| **findings.md** | IT-säkerhetsexpert + Apple MDM-specialist | - | Samlade tekniska fynd | R1-R5 (Microsoft), R-APPLE-01 till -08 (Apple) | ✅ KLAR |
| **VERIFIERINGSPLAN.md** | Compliance-projektledare | 1.0 | Verifieringsstrategi Fas 2 | 13 prioriterade uppgifter | ✅ KLAR |
| **TEKNISK_KONTROLL_VERIFIERING.md** | Compliance Engineer | 1.0 | Evidensbaserad validering | 42 kontroller, 20% verifierade | ✅ KLAR |

**TOTALT:** 8 rapporter, 7 specialister, 19 konsoliderade risker (50+ tekniska fynd före konsolidering)

---

## 2. KONSOLIDERINGSMATRIS

### 2.1 Risk-ID Harmonisering

Olika agenter har använt olika risk-ID-system. Nedan är en fullständig konsolidering:

| Unified Risk-ID | Executive Summary | Data Flow | Google | Privacy Eng | Legal | Findings | Verifiering | Tekn. Kontroll | Risknivå |
|-----------------|-------------------|-----------|--------|-------------|-------|----------|-------------|----------------|----------|
| **R-APPLE-01** | ✅ Rad 42-61 | ✅ DATA-FLOW-P0-01 | - | ✅ FYND ASM-1,-2 | ✅ JR-1 | ✅ findings rad 753-826 | ✅ K1 | ✅ P1 | **KRITISK** |
| **G-R9** | ✅ Rad 66-82 | ✅ DATA-FLOW-P0-02 | ✅ G-R9 | - | - | - | ✅ K2 | ✅ P2 | **KRITISK** |
| **R1** | ✅ Rad 107-124 | ✅ DATA-FLOW-P0-03 | - | ✅ FYND IPA-1,-2,-3 | - | ✅ findings rad 752 | ✅ K3 | ✅ P3 | **HÖG** |
| **DATA-FLOW-P1-04** | ✅ Rad 87-103 | ✅ P1-04 | - | ✅ FYND RET-1,-2,-3 | - | - | ✅ H1 | - | **HÖG** |
| **CR3 / G-R5** | ✅ Rad 128-145 | ✅ MEDEL | ✅ G-R5 | ✅ FYND GWS-3 | ✅ JR-8 | - | ✅ H4 | ✅ P4 | **MEDEL-HÖG** |
| **R-APPLE-06** | ✅ Rad 383-389 | - | - | ✅ FYND JAM-1,-2 | ✅ JR-9 | ✅ findings rad 759 | ✅ H5 | ✅ P9 | **HÖG** |
| **R-APPLE-02** | ✅ Rad 382 | - | - | ✅ TIA-godkänd | ✅ JR-2 | ✅ findings rad 754 | ✅ H2 | ✅ P12 | **HÖG** |
| **JR-3** | - | - | - | ✅ FYND ASM/ABM DPA | ✅ JR-3 | - | ✅ H3 | ✅ P12 | **HÖG** |
| **G-R1** | ✅ Rad 672 | - | ✅ G-R1 | ✅ FYND GWS-1 | - | - | ✅ M1 | ✅ P13 | **HÖG** |
| **G-R2** | - | - | ✅ G-R2 | - | - | - | - | - | **HÖG** |
| **G-R7** | ✅ Rad 388 | - | ✅ G-R7 | - | ✅ JR-7 (Service Data Addendum) | - | - | - | **HÖG** |
| **R5** | ✅ Rad 386 | - | - | ✅ FYND INT-2 | - | ✅ findings rad 752 | ✅ M5 | ✅ P6 | **MEDEL** |
| **R-APPLE-08** | ✅ Rad 384 | - | - | - | - | ✅ findings rad 761 | ✅ M4 | - | **HÖG** |
| **R-APPLE-04** | ✅ Rad 389 | - | - | ✅ FYND JAM-2 | - | ✅ findings rad 757 | ✅ M2 | ✅ P9 | **MEDEL** |
| **R-APPLE-05** | ✅ Rad 390 | - | - | - | - | ✅ findings rad 758 | ✅ M3 | - | **KRITISK** (om implementerat) |
| **R3** | ✅ Rad 385 | - | - | - | - | ✅ findings rad 752 | - | - | **MEDEL** |
| **G-R3** | - | - | ✅ G-R3 | - | - | - | - | - | **MEDEL** |
| **G-R4** | - | - | ✅ G-R4 | - | - | - | - | - | **MEDEL** |
| **G-R6** | - | - | ✅ G-R6 | - | - | - | - | - | **MEDEL** |
| **G-R8** | - | - | ✅ G-R8 | - | - | - | ✅ M5 | ✅ P6 | **MEDEL** |
| **G-R10** | - | - | ✅ G-R10 | - | - | - | - | - | **MEDEL** |
| **R-APPLE-03** | - | - | - | - | - | ✅ findings rad 756 | - | - | **MEDEL** |
| **R-APPLE-07** | - | - | - | - | - | ✅ findings rad 760 | - | - | **MEDEL** |
| **JR-4** | - | - | - | - | ✅ JR-4 (dataminimering ASM) | - | - | - | **MEDEL** |
| **JR-5** | - | - | - | - | ✅ JR-5 (individperspektiv) | - | - | - | **MEDEL** |
| **JR-6** | - | - | - | - | ✅ JR-6 (underbiträden) | - | - | - | **MEDEL** |
| **JR-10** | - | - | - | - | ✅ JR-10 (skyddade boenden) | - | - | - | **MEDEL** |

**KONSOLIDERING:**
- 50+ tekniska fynd → 19 konsoliderade risker
- 3 KRITISKA risker
- 5 HÖGA risker (uppgraderad från MEDEL pga kombinerad bedömning)
- 9 MEDEL risker
- 2 LÅGA risker

---

## 3. IDENTIFIERADE GAP

### 3.1 Motsägelser mellan rapporter

**GAP #1: Google Data Residency - Status oklar**

| Rapport | Påstående | Status | Källa |
|---------|-----------|--------|-------|
| DPIA_Flodesscheman_Verifierade.md | "EU Data Residency BEKRÄFTAD" | ✅ Påstådd | Rad 187, 431 |
| GOOGLE_WORKSPACE_INTEGRATION | "EU Data Residency måste verifieras som aktiverad" | ❌ EJ VERIFIERAD | G-R1 |
| Privacy Engineer | "Data Residency ej verifierad - KRITISK BRIST" | ❌ EJ VERIFIERAD | FYND GWS-1 |
| Teknisk Kontroll Verifiering | "Status: KRÄVER CONFIG CHECK" | ⚠️ OKÄND | Rad 462 |

**ANALYS:**
- DPIA påstår att Data Residency är bekräftad
- Tre oberoende tekniska granskningar säger att detta INTE är verifierat
- Ingen teknisk evidens har presenterats (screenshot från Admin Console saknas)

**REKOMMENDATION:**
- OMEDELBAR verifiering krävs (deadline: 2026-02-09)
- Uppdatera DPIA till "⚠️ Kräver verifiering" tills evidens finns
- Se TEKNISK_KONTROLL_VERIFIERING.md rad 462-523 för verifieringsmetod

---

**GAP #2: Jamf Pro Datacenter - EU vs USA**

| Rapport | Påstående | Status | Källa |
|---------|-----------|--------|-------|
| DPIA_Flodesscheman | "Jamf Pro - EU Datacenter" | ✅ Påstådd | Rad 153 |
| Privacy Engineer | "Deployment-modell MÅSTE verifieras" | ❌ EJ VERIFIERAD | FYND JAM-1 |
| Teknisk Kontroll | "Datacenter-lokalisering KRITISK - EJ verifierad" | ❌ KRITISK BRIST | Rad 376-421 |

**ANALYS:**
- DPIA anger "EU Datacenter" men ingen teknisk verifiering har gjorts
- Okänt om detta är:
  - Jamf Cloud (Frankfurt) = EU ✅
  - Jamf Cloud (USA) = Tredjeland ❌
  - On-premises (Stockholm) = EU ✅
- STOR GDPR-impakt om Jamf faktiskt finns i USA

**REKOMMENDATION:**
- KRITISK verifiering krävs (deadline: 2026-02-09)
- Om Jamf Cloud (USA): Kräver TIA + SCC-avtal (artikel 46)
- Se TEKNISK_KONTROLL_VERIFIERING.md rad 384-421 för verifieringsmetod

---

**GAP #3: APNs-certifikat - Förnyelseprocedur saknas**

| Rapport | Påstående | Status | Källa |
|---------|-----------|--------|-------|
| findings.md | "APNs-certifikat krävs, risk vid utgång" | ⚠️ IDENTIFIERAD | TEKNISK_RAPPORT FYND #5 |
| Privacy Engineer | "APNs-certifikat saknar formaliserad hantering" | ❌ KRITISK BRIST | FYND APN-1 |
| Teknisk Kontroll | "Förnyelseprocedur ej dokumenterad - KRITISK" | ❌ KRITISK BRIST | Rad 296-363 |

**ANALYS:**
- APNs-certifikat löper ut efter 365 dagar
- Om certifikat utgår = total MDM-förlust för ALLA Apple-enheter (30 000+ enheter)
- Ingen dokumenterad process för förnyelse
- Oklart vilket Apple ID som används (personligt vs funktionsbrevlåda)
- Ingen automatiserad påminnelse 60 dagar före utgång

**REKOMMENDATION:**
- OMEDELBAR dokumentation krävs (deadline: 2026-02-09)
- Implementera påminnelsesystem
- Se TEKNISK_KONTROLL_VERIFIERING.md rad 296-363 för krav

---

**GAP #4: person_id i ASM - UUID vs personnummer**

| Rapport | Påstående | Status | Källa |
|---------|-----------|--------|-------|
| DPIA | "person_id: Unik identifierare (EJ personnummer)" | ✅ Påstått | Rad 597 |
| Apple MDM-specialist | "KRITISK GDPR-RISK: Om person_id = personnummer → GDPR-brott" | ❌ EJ VERIFIERAD | findings rad 325-330 |
| GDPR-jurist | "Verifiera inom 7 dagar om UUID används" | ❌ KRITISK | JR-1 |
| Privacy Engineer | "person_id format MÅSTE verifieras" | ❌ KRITISK | FYND ASM-1 |
| Teknisk Kontroll | "Högsta prioritet - KRITISK" | ❌ KRITISK | Rad 163-229 |

**ANALYS:**
- DPIA påstår att person_id INTE är personnummer
- Fem oberoende specialister kräver teknisk verifiering
- Om person_id = personnummer → GDPR-brott enligt artikel 87 + Dataskyddslagen 3:10
- Risk för IMY-sanktion 10-20 miljoner EUR

**REKOMMENDATION:**
- AKUT verifiering krävs (deadline: 2026-02-09 - 7 dagar)
- Se TEKNISK_KONTROLL_VERIFIERING.md rad 163-229 för verifieringsmetod
- Se VERIFIERINGSPLAN.md rad 61-110 för detaljerad process

---

**GAP #5: IPAK Penetrationstest - Aldrig genomfört**

| Rapport | Påstående | Status | Källa |
|---------|-----------|--------|-------|
| DPIA | "Penetrationstest: Årligen" | ✅ Påstådd policy | Rad 549 |
| Privacy Engineer | "Penetrationstest ALDRIG GENOMFÖRT" | ❌ KRITISK BRIST | FYND IPA-1 |
| Teknisk Kontroll | "Penetrationstest saknas - HÖGSTA PRIORITET" | ❌ KRITISK | Rad 595-630 |

**ANALYS:**
- DPIA anger "årligen" men ingen evidens finns för att test genomförts
- IPAK är högsta risksystem (innehåller ALLA personnummer för 25 000+ personer)
- Artikel 32(1)(d) GDPR kräver "testing effectiveness"

**REKOMMENDATION:**
- Genomföra penetrationstest senast Q2 2026
- Se VERIFIERINGSPLAN.md rad 482-493 och TEKNISK_KONTROLL_VERIFIERING.md rad 595-630

---

### 3.2 Saknade uppgifter i ursprunglig DPIA

| Uppgift | Saknas i DPIA | Identifierat av | Förbättring i | Gap-typ |
|---------|---------------|-----------------|---------------|---------|
| **GCDS Super Admin-status** | Ej nämnt | Multi-platform MDM | GOOGLE_WORKSPACE_INTEGRATION G-R9 | KRITISK säkerhetsbrist |
| **Chrome Sync för barn <13 år** | Ej analyserat | Multi-platform MDM | GOOGLE_WORKSPACE_INTEGRATION G-R5 | MEDEL-HÖG barnskyddsrisk |
| **GCDS attributmappning (fullständig)** | Ofullständig lista | Multi-platform MDM | GOOGLE_WORKSPACE_INTEGRATION rad 29-51 | MEDEL dataminimering |
| **ABM Managed Apple ID-omfattning** | "Begränsad" (ej definierat) | Privacy Engineer | PRIVACY_ENGINEER FYND ABM-1 | HÖG oklarheter |
| **Jamf Inventory-omfattning** | Ej dokumenterad | Apple MDM-specialist | findings rad 413-469 | HÖG dataminimering |
| **NavvTrack GPS-tjänst** | Ej nämnt | Apple MDM-specialist | findings rad 475-500 | KRITISK (om implementerat) |
| **IPAK UUID-algoritm** | Ej tekniskt specificerad | Privacy Engineer | PRIVACY_ENGINEER FYND IPA-2 | KRITISK pseudonymisering |
| **SFTP-autentiseringsmetod (ASM)** | Ej verifierad | Privacy Engineer | PRIVACY_ENGINEER FYND ASM-2 | KRITISK säkerhet |
| **Underbiträden (systematiskt)** | Ej dokumenterade | GDPR-jurist | GDPR_JURIST V2 | MEDEL juridisk compliance |
| **Individperspektiv i riskbedömning** | Saknas | GDPR-jurist | GDPR_JURIST KB2 | MEDEL DPIA-kvalitet |

**TOTALT:** 10 kritiska luckor i ursprunglig DPIA som identifierats av specialister

---

## 4. MOTSÄGELSER MELLAN TEKNISKA DETALJER

### 4.1 Azure AD Connect - Antal attribut

| Källa | Påstående | Antal attribut |
|-------|-----------|----------------|
| Data Flow Architect | "~70 attribut synkas" | ~70 |
| DPIA | "UPN, displayName, mail, memberOf" | ~4 namngivna |

**ANALYS:**
- Ingen motsägelse (DPIA listar exempel, Data Flow anger total)
- MEN: Fullständig lista saknas
- Dataminimeringspotential identifierad

**REKOMMENDATION:**
- Lägg till fullständig attributlista i DPIA
- Se DATAFLOW_PRIVACY_ANALYSIS.md rad 232-303

---

### 4.2 Chrome Enterprise Data Residency

| Källa | Påstående | Status |
|-------|-----------|--------|
| GOOGLE_WORKSPACE_INTEGRATION | "EU Data Residency INTE garanterad för Chrome Enterprise" | ⚠️ VARNING |
| Teknisk Kontroll | "Workspace verifierad, Chrome Enterprise okänd" | ⚠️ OKÄND |

**ANALYS:**
- Google Workspace Data Residency täcker Gmail, Drive, Calendar
- MEN: Chrome Enterprise MDM-data (enhets-ID, serienummer) omfattas INTE av samma garanti
- Oklart var Chrome Enterprise-data lagras

**REKOMMENDATION:**
- Kontakta Google Support för att verifiera Chrome Enterprise data residency
- Se TEKNISK_KONTROLL_VERIFIERING.md rad 495-523

---

## 5. JURIDISKA GAP

### 5.1 Artikel 28 - PuB-avtal (Personuppgiftsbiträdesavtal)

| Leverantör | DPIA-påstående | Juridisk granskning | Gap |
|------------|---------------|---------------------|-----|
| Microsoft | "Microsoft Products and Services DPA" | ✅ GODKÄND (signerad 2021-09-27) | ✅ INGEN GAP |
| Apple | "Apple School/Business Terms + SCC" | ⚠️ Ej verifierad, ej granskad | ❌ KRITISK GAP |
| Google | "Google Workspace Agreement (EDU) + DPA" | ⚠️ Ej verifierad | ❌ KRITISK GAP |
| Jamf | "Jamf Data Processing Agreement" | ⚠️ Ej verifierad | ❌ KRITISK GAP |
| Ivanti | "Ivanti DPA" | ⚠️ Ej verifierad (avvecklas 2026) | ⚠️ LÅG (avvecklas) |

**JURIDISK KONSEKVENS:**
- Artikel 28(1) GDPR: "only on the basis of a contract"
- Artikel 83(4)(a): Sanktionsavgift upp till 10 miljoner EUR

**REKOMMENDATION:**
- Inhämta och granska alla PuB-avtal inom 60 dagar
- Se GDPR_JURIST_GRANSKNINGSRAPPORT rad 352-446

---

### 5.2 Artikel 46 - SCC för Apple

| Aspekt | DPIA-påstående | Juridisk granskning | Gap |
|--------|---------------|---------------------|-----|
| SCC-version | "SCC + CBPR" | 2021 års SCC ej verifierad | ❌ KRITISK |
| SCC-modul | Ej specificerad | Module Two (C2P) okänt | ❌ KRITISK |
| Acceptansdatum | Ej dokumenterat | Saknas | ❌ KRITISK |
| CBPR-status | "Primär mekanism" | Juridiskt inkorrekt (SCC primär, CBPR kompletterande) | ❌ JURIDISK FEL |

**JURIDISK KONSEKVENS:**
- Felaktig formulering kan missuppfattas av IMY
- SCC-avtal måste verifieras för att behandlingen ska vara laglig

**REKOMMENDATION:**
- Korrigera juridisk formulering omedelbart
- Verifiera SCC-avtal inom 30 dagar
- Se GDPR_JURIST_GRANSKNINGSRAPPORT rad 159-248

---

### 5.3 Transfer Impact Assessment (TIA) - EDPB Steg 3

| Aspekt | DPIA-status | Juridiskt krav | Gap |
|--------|-------------|---------------|-----|
| **EDPB Steg 3: USA-lagstiftningsanalys** | Saknas | EDPB Rec 01/2020 kräver | ❌ KRITISK |
| **FISA 702-bedömning** | Nämns men ej analyserad | Kräver konkret påverkan | ❌ KRITISK |
| **Apple Transparency Report-analys** | Saknas | Rekommenderad evidens | ⚠️ MEDEL |
| **Proportionalitetsbedömning för barn** | Saknas | EDPB Statement 02/2020 | ❌ HÖG |

**REKOMMENDATION:**
- Komplettera TIA med EDPB Steg 3
- Se GDPR_JURIST_GRANSKNINGSRAPPORT rad 240-349

---

## 6. HARMONISERINGSREKOMMENDATIONER

### 6.1 Terminologi - Standardisering

Följande termer används inkonsekvent mellan rapporter:

| Begrepp | Varianter i rapporter | Rekommenderad standard | Källa |
|---------|----------------------|------------------------|-------|
| Personuppgiftsbiträde | PuB, DPA, Processor | **PuB** (juridiska dokument), **DPA** (avtal) | GDPR-terminologi |
| Azure AD | Azure AD, Entra ID, Azure Active Directory | **Entra ID** (officiellt namn från 2023) | Microsoft |
| GCDS | Google Cloud Directory Sync, Directory Sync | **GCDS** (förkortning) | Google |
| ASM | Apple School Manager, ASM | **ASM** (förkortning) | Apple |
| UUID | UUID, GUID, pseudonym ID | **UUID** (teknisk term) | RFC 4122 |
| person_id | person_id, person-ID, personID | **person_id** (exakt enligt ASM CSV-format) | Apple CSV spec |

**REKOMMENDATION:**
- Uppdatera DPIA med konsekvent terminologi
- Skapa ordlista i DPIA appendix

---

### 6.2 Risk-ID Standardisering

| Nuvarande system | Användare | Rekommenderad ändring |
|------------------|-----------|----------------------|
| R1-R5 | IT-säkerhetsexpert (Microsoft) | Behåll (etablerat) |
| R-APPLE-01 till -08 | Apple MDM-specialist | Behåll (etablerat) |
| G-R1 till G-R10 | Multi-platform MDM (Google) | Behåll (etablerat) |
| JR-1 till JR-10 | GDPR-jurist (Juridiska risker) | Behåll (etablerat) |
| DATA-FLOW-P0-01 osv | Data Flow Architect | Mappa till befintliga Risk-ID |
| CR1-CR4 | Multi-platform MDM (Chromebook) | Integrera i G-R-serien |

**REKOMMENDATION:**
- Skapa master risk-tabell i MDM_EXECUTIVE_SUMMARY.md (redan gjort)
- Korsreferera alla Risk-ID i alla dokument

---

### 6.3 Versionsspårning

| Dokument | Nuvarande version | Senast uppdaterad | Nästa uppdatering | Synkad med |
|----------|------------------|-------------------|-------------------|------------|
| personuppgiftsfloden_enhetsmanagering.md | v2.6 | 2026-02-02 | Efter P0-verifieringar | DPIA_Flodesscheman v2.2 |
| DPIA_Flodesscheman_Verifierade.md | v2.2 | 2026-02-02 | Efter P0-verifieringar | personuppgiftsfloden v2.6 |
| MDM_EXECUTIVE_SUMMARY.md | 1.0 | 2026-02-02 | Q2 2026 (efter P1) | Alla granskningar |
| DATAFLOW_PRIVACY_ANALYSIS.md | 1.0 | 2026-02-02 | Q2 2026 | MDM_EXECUTIVE_SUMMARY |
| GOOGLE_WORKSPACE_INTEGRATION_ANALYSIS.md | 1.0 | 2026-02-02 | Efter verifiering | DATAFLOW_PRIVACY_ANALYSIS |
| PRIVACY_ENGINEER_ARTIKEL_32_VALIDERING.md | 1.0 | 2026-02-02 | Efter verifiering | Alla rapporter |
| GDPR_JURIST_GRANSKNINGSRAPPORT.md | 1.0 | 2026-02-02 | Efter P0-åtgärder | Alla rapporter |
| VERIFIERINGSPLAN.md | 1.0 | 2026-02-02 | Veckovis (P0-fas) | Alla rapporter |
| TEKNISK_KONTROLL_VERIFIERING.md | 1.0 | 2026-02-02 | Efter evidensinsamling | VERIFIERINGSPLAN |

**REKOMMENDATION:**
- Etablera synkroniserad uppdateringscykel
- Alla dokument uppdateras tillsammans vid milstolpar (P0-klar, P1-klar, etc.)

---

## 7. SYSTEM INTE TILLRÄCKLIGT DOKUMENTERADE

| System | Dokumentationslucka | Identifierat av | Rekommendation |
|--------|---------------------|-----------------|----------------|
| **Id-Portalen (FOB)** | Teknisk integration med AD saknas | DPIA rad 238 | IT-säkerhetsexpert verifiera BankID/Freja-flöden |
| **Co-management (SCCM/Intune)** | Workload-fördelning ej specificerad | personuppgiftsfloden rad 49 | Dokumentera vilka workloads är co-managed |
| **Google Admin OU-struktur** | Organisation Units-mappning saknas | TEKNISK_MDM_VALIDERING | Multi-platform MDM dokumentera OU-design |
| **ASM iCloud 200GB** | Innehållsdokumentation saknas | R-APPLE-08 | Apple MDM dokumentera vad som lagras i iCloud |
| **ABM Managed Apple ID** | Omfattning ej specificerad | PRIVACY_ENGINEER | IT-drift räkna antal konton + dokumentera roller |
| **GCDS Sync-frekvens** | Okänd | GOOGLE_WORKSPACE rad 34 | Dokumentera schema (daglig, timvis, etc.) |
| **Jamf LDAP-attribut** | Fullständig lista saknas | findings rad 373-395 | Exportera och dokumentera alla synkade attribut |
| **IPAK Audit Log Retention** | 12 månader kan vara för kort | PRIVACY_ENGINEER | Överväg 24 månader för forensics |

**REKOMMENDATION:**
- Tilldela varje system till ansvarig specialist för komplettering
- Deadline: 60 dagar

---

## 8. FLÖDEN SOM BEHÖVER VERIFIERAS

| Flöde | Status | Verifieringsbehov | Identifierat av | Deadline |
|-------|--------|-------------------|-----------------|----------|
| **IPAK → AD (personnummer-spärr)** | ⚠️ Organisatorisk kontroll | Verifiera teknisk spärr (DLP, DB views) | PRIVACY_ENGINEER | P0 (30 dagar) |
| **ASM SFTP person_id-generering** | ⚠️ Oklart om UUID eller sekventiell | Verifiera att UUID används | ALLA AGENTER | P0 (7 dagar) |
| **Jamf Lost Mode GPS-aktivering** | ⚠️ Policy-baserad | Verifiera att Location Services är OFF | Apple MDM-specialist | P1 (30 dagar) |
| **Google Workspace Data Residency** | ⚠️ Påstådd men ej verifierad | Admin Console-verifiering | Multi-platform MDM | P0 (7 dagar) |
| **Microsoft EU Data Boundary** | ⚠️ Påstådd men ej verifierad | Entra Admin Center-verifiering | IT-säkerhetsexpert | P1 (30 dagar) |
| **Co-management sync-frekvens** | ⚠️ Oklar | Dokumentera sync-schema | IT-säkerhetsexpert | P2 (90 dagar) |
| **SFTP till ASM - SSH-cipher** | ⚠️ Okänd | Verifiera moderna ciphers (ej CBC) | PRIVACY_ENGINEER | P1 (30 dagar) |

**REKOMMENDATION:**
- Se VERIFIERINGSPLAN.md för detaljerad process per flöde
- Se TEKNISK_KONTROLL_VERIFIERING.md för verifieringsmetodik

---

## 9. DATAMINIMERING - QUICK WINS

Följande identifierades av flera agenter som snabba förbättringar:

| System | Överflödiga data | Quick Win | Identifierat av | Prioritet | Uppskattad reducering |
|--------|------------------|-----------|-----------------|-----------|----------------------|
| **Intune** | Endpoint Analytics, diagnostic data processor | Inaktivera via Tenant admin > Connectors | PRIVACY_ENGINEER, Teknisk Kontroll | KRITISK | ~20% av telemetridata |
| **GCDS** | department, title, manager (om ej nödvändiga) | Ta bort från attributmappning | GOOGLE_WORKSPACE, Data Flow Architect | HÖG | 3 attribut |
| **ASM SFTP** | middle_name, sis_username (redundant) | Ta bort från CSV-export | Apple MDM-specialist, GDPR-jurist | HÖG | 2 attribut |
| **Jamf Pro** | Fullständig app-inventory (inkl. personliga appar) | Begränsa till managed apps | Apple MDM-specialist, PRIVACY_ENGINEER | HÖG | ~30% av inventory-data |
| **APNs** | DeviceName med personnamn | Namngivningsstandard: serienummer | Data Flow Architect, PRIVACY_ENGINEER | HÖG | Eliminerar PII-läckage |
| **Google Chrome** | Chrome Sync för barn <13 år | Inaktivera via Admin Console policy | GOOGLE_WORKSPACE, GDPR-jurist | P1 | Browsing history-lagring |
| **Azure AD Connect** | manager, company, description (om ej nödvändiga) | Filtrera via AAD Connect GUI | Data Flow Architect | MEDEL | 3-4 attribut |

**SAMMANLAGT POTENTIAL:** 20-30% reducering av personuppgiftsexponering

**KOSTNADSEFFEKTIVITET:** Alla quick wins kan implementeras utan licenskostnader (endast konfigurationsändringar)

---

## 10. TREDJELANDSÖVERFÖRINGAR - SAMMANSTÄLLNING

### 10.1 Konsoliderad tredjelandsmatris

| Leverantör | Tjänst | Destination | Juridisk grund | TIA-status | DPA-status | Gap |
|------------|--------|-------------|----------------|-----------|-----------|-----|
| **Microsoft** | Intune, M365 | EU (Data Boundary) | EU Data Boundary | N/A (EU) | ✅ Verifierad | ⚠️ Config check krävs |
| **Apple** | ASM, ABM, APNs | 🔴 USA | SCC (primär) + CBPR (komp.) | ✅ Godkänd | ⚠️ Ej granskad | ❌ SCC-version okänd |
| **Google** | Workspace, Chrome | EU (Data Residency) | EU Data Residency | N/A (EU) | ⚠️ Ej granskad | ❌ Residency ej verifierad |
| **Jamf** | Jamf Pro | ❓ EU/USA | DPF (om USA) | ⚠️ Beroende på datacenter | ⚠️ Ej granskad | ❌ Datacenter okänt |

### 10.2 Högrisk-överföringar

**1. Apple School Manager (barndata till USA)**
- **Identifierat av:** Alla agenter
- **Konsoliderad bedömning:** HÖG risk (barn + tredjeland)
- **Gap:** SCC-avtal ej verifierat, TIA ofullständig (saknar EDPB Steg 3)
- **Åtgärd:** Se GDPR_JURIST rad 240-349

**2. Jamf Pro (datacenter okänt)**
- **Identifierat av:** PRIVACY_ENGINEER, Teknisk Kontroll
- **Konsoliderad bedömning:** KRITISK gap (kan vara tredjeland utan TIA)
- **Gap:** Datacenter-lokalisering ej verifierad
- **Åtgärd:** Se TEKNISK_KONTROLL_VERIFIERING rad 384-421

---

## 11. PRIORITERAD ÅTGÄRDSPLAN - KONSOLIDERAD

### 11.1 P0 - KRITISKA ÅTGÄRDER (0-7 dagar)

| Prio | Åtgärd | System | Agenter som identifierat | Gap-typ | Deadline |
|------|--------|--------|-------------------------|---------|----------|
| **P1** | Verifiera person_id = UUID (EJ personnummer) | ASM | ALLA (6 agenter) | KRITISK | 2026-02-09 |
| **P2** | Reducera GCDS till User Management Admin | Google | Multi-platform MDM, Data Flow | KRITISK | 2026-02-03 |
| **P3** | Verifiera Jamf datacenter-lokalisering | Jamf | Privacy Engineer, Teknisk Kontroll | KRITISK | 2026-02-09 |
| **P4** | Verifiera Google Data Residency aktiverad | Google | Multi-platform MDM, Privacy Engineer | KRITISK | 2026-02-09 |
| **P5** | Dokumentera APNs-certifikat förnyelseprocedur | APNs | Privacy Engineer, Teknisk Kontroll | KRITISK | 2026-02-09 |

**TOTAL ESTIMERAD TID:** 40 timmar

---

### 11.2 P1 - HÖGA ÅTGÄRDER (7-60 dagar)

| Prio | Åtgärd | System | Agenter | Deadline |
|------|--------|--------|---------|----------|
| **P6** | Implementera IPAK DLP för personnummer | IPAK | Privacy Engineer, GDPR-jurist | 2026-03-02 |
| **P7** | Verifiera Apple SCC-avtal (2021 års version) | Apple | GDPR-jurist, Privacy Engineer | 2026-03-04 |
| **P8** | Inhämta och granska alla PuB-avtal | Alla | GDPR-jurist | 2026-04-02 |
| **P9** | Inaktivera Chrome Sync för barn <13 år | Google | Multi-platform MDM, GDPR-jurist | 2026-02-03 |
| **P10** | Granska Jamf Inventory Collection Settings | Jamf | Apple MDM-specialist, Privacy Engineer | 2026-03-04 |

**TOTAL ESTIMERAD TID:** 60 timmar

---

### 11.3 P2 - MEDEL ÅTGÄRDER (60-90 dagar)

| Prio | Åtgärd | System | Deadline |
|------|--------|--------|----------|
| **P11** | Implementera automatiserad deprovision cascade | Alla | 2026-05-02 |
| **P12** | Genomför penetrationstest av IPAK | IPAK | 2026-06-30 |
| **P13** | Komplettera TIA med EDPB Steg 3 | Apple | 2026-04-02 |
| **P14** | Filtrera AAD Connect-attribut | Azure AD | 2026-03-02 |
| **P15** | Komplettera DPIA med individperspektiv | DPIA | 2026-04-02 |

**TOTAL ESTIMERAD TID:** 140 timmar

---

## 12. FRAMGÅNGSKRITERIER FÖR SYNKRONISERING

Gap-analysen är lyckad när:

- ✅ Alla 5 kritiska gap är verifierade/åtgärdade (P0)
- ✅ Alla motsägelser mellan rapporter är lösta
- ✅ Terminologi harmoniserad mellan alla dokument
- ✅ Risk-ID konsoliderade till master-tabell
- ✅ Versionsspårning etablerad
- ✅ PuB-avtal verifierade för alla leverantörer
- ✅ Alla tekniska kontroller har evidens
- ✅ DPIA uppdaterad med alla saknade uppgifter

---

## 13. SAMMANFATTNING - EXECUTIVE LEVEL

### 13.1 Övergripande status

**8 RAPPORTER GRANSKADE** från 7 specialister med olika perspektiv:
- ✅ Dokumentation är övergripande välgjord och strukturerad
- ⚠️ 5 KRITISKA GAP identifierade som måste verifieras inom 7 dagar
- ⚠️ 10 tekniska luckor i ursprunglig DPIA
- ⚠️ 4 juridiska gap (PuB-avtal, SCC-version, TIA-komplettering)

### 13.2 De 5 största gapen

1. **person_id i ASM** - UUID vs personnummer (KRITISK: 6 agenter)
2. **Jamf datacenter** - EU vs USA (KRITISK: 2 agenter)
3. **Google Data Residency** - Påstådd men ej verifierad (KRITISK: 3 agenter)
4. **APNs-certifikat** - Förnyelseprocedur saknas (KRITISK: 2 agenter)
5. **IPAK penetrationstest** - Aldrig genomfört (KRITISK: 2 agenter)

### 13.3 Kostnadseffektivitet

**Verifieringskostnad:** ~70-100 timmar (P0 + P1)
**Risk vid ej verifiering:** 10-20 miljoner EUR IMY-sanktion + mediaexponering

**ROI:** Investeringen är **proportionellt mycket lägre** än risken

### 13.4 Rekommendation till ledning

**STATUS: 🟡 GODKÄND MED KRITISKA FÖRBEHÅLL**

MDM-miljön kan fortsätta användas **MED VILLKOR** att:
1. Alla 5 P0-åtgärder verifieras inom 7 dagar (deadline: 2026-02-09)
2. Tvärfunktionell arbetsgrupp etableras (DPO, IT-arkitekt, Juridik, specialister)
3. Veckovisa statusmöten under P0-fasen
4. Alla gap dokumenteras och åtgärdas enligt prioriterad plan

**OM P0-VERIFIERINGAR MISSLYCKAS:**
- Stoppa nya tredjelandsöverföringar (ASM/ABM enrollment)
- Förbered artikel 33-anmälan till IMY (om personnummer exponerats)
- Eskalera till CEO + Juridisk avdelning

---

**Rapport skapad:** 2026-02-02
**Skapad av:** Dokumentationsarkitekt (Compliance Documentation Specialist)
**Nästa review:** 2026-02-09 (efter P0-verifieringar)
**Version:** 1.0
**Godkännare:** DPO + Compliance-projektledare

---

## KÄLLOR

Denna gap-analys baseras på:
1. MDM_EXECUTIVE_SUMMARY.md (konsoliderad översikt)
2. DATAFLOW_PRIVACY_ANALYSIS.md (cross-platform analys)
3. GOOGLE_WORKSPACE_INTEGRATION_ANALYSIS.md (Google-specifikt)
4. PRIVACY_ENGINEER_ARTIKEL_32_VALIDERING.md (teknisk validering)
5. GDPR_JURIST_GRANSKNINGSRAPPORT.md (juridisk bedömning)
6. findings.md (tekniska fynd från IT-säkerhet + Apple MDM)
7. VERIFIERINGSPLAN.md (Fas 2 strategi)
8. TEKNISK_KONTROLL_VERIFIERING.md (evidensbaserad validering)

---

*"The strength of a compliance program is not in the reports created, but in the gaps identified and closed."*
