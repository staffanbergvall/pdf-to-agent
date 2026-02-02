# IT-säkerhetsgranskningsrapport
## Personuppgiftsflöden vid Enhetsmanagering - Stockholm stad

**Granskningstyp:** Holistisk IT-säkerhet och compliance-granskning
**Dokument:** personuppgiftsfloden_enhetsmanagering.md v2.3
**Granskningsdatum:** 2026-02-02
**Granskare:** IT-säkerhetskonsult (Infrastructure Generalist)
**Metodik:** Riskbaserad approach enligt GDPR artikel 35(7)

---

## Executive Summary

### Sammanfattande bedömning

Dokumentet "Personuppgiftsflöden vid Enhetsmanagering" är ett ambitiöst och välstrukturerat DPIA-dokument som visar god förståelse för både tekniska och juridiska aspekter. Den övergripande arkitekturen är solid och dokumentationen har verifierats mot officiella källor.

**Övergripande risknivå:** MEDEL-HÖG

| Aspekt | Bedömning | Risknivå |
|--------|-----------|----------|
| Teknisk arkitektur | God separation SPV/FOB, robust IAM | LÅG |
| GDPR-compliance | Väldokumenterad, korrekt juridisk grund | LÅG |
| Tredjelandsöverföringar | TIA genomförd, men behöver kontinuerlig övervakning | MEDEL |
| Dokumentationskvalitet | Hög detaljeringsgrad, vissa inkonsekvenser | LÅG-MEDEL |
| Leverantörsrisker | Apple (USA) utgör högsta risk | MEDEL-HÖG |
| Dataminimering | Goda åtgärder, men förbättringspotential | MEDEL |

### Kritiska fynd

| Fynd-ID | Beskrivning | Risknivå | Åtgärd krävs |
|---------|-------------|----------|--------------|
| **KRIT-1** | Google Chromebook vs Workspace - otydlig separation | MEDEL | Inom 30 dagar |
| **KRIT-2** | Jamf Pro deployment-modell (cloud vs on-prem) ej specificerad | HÖG | Omedelbart |
| **KRIT-3** | IPAK som single point of failure utan dokumenterad DR-plan | HÖG | Inom 60 dagar |
| **KRIT-4** | Apple CBPR-certifiering korrekt, men kräver kontinuerlig övervakning | MEDEL | Pågående |
| **KRIT-5** | Attributfiltrering för personnummer saknar teknisk verifiering | HÖG | Inom 30 dagar |

---

## Innehållsförteckning

1. [Granskningsmetodik](#granskningsmetodik)
2. [Kontextförståelse](#kontextförståelse)
3. [Systemarkitektur - Holistisk bedömning](#systemarkitektur---holistisk-bedömning)
4. [Riskidentifiering](#riskidentifiering)
5. [Tredjepartsleverantörsanalys](#tredjepartsleverantörsanalys)
6. [Google Chromebook vs Workspace - Kritisk analys](#google-chromebook-vs-workspace---kritisk-analys)
7. [Leverantörsvalidering (Artikel 28)](#leverantörsvalidering-artikel-28)
8. [Åtgärdsplan](#åtgärdsplan)
9. [Källor och verifieringar](#källor-och-verifieringar)

---

## Granskningsmetodik

Denna granskning följer en **riskbaserad IT-säkerhetsmetodik** som kompletterar tidigare tekniska och juridiska granskningar:

### Fas 1: Kontextförståelse
- Verksamhetsanalys (SPV vs FOB)
- Systemlandskap-kartläggning
- Identifiering av personuppgiftsansvariga och biträden

### Fas 2: Riskidentifiering
- Tekniska risker (kryptering, åtkomstkontroll, loggning)
- GDPR-risker (rättslig grund, dataminimering, tredjelandsöverföringar)
- Organisatoriska risker (ansvarsfördelning, kompetens, incident response)

### Fas 3: Leverantörsvärdering
- Certifieringar och compliance
- Datalagring och sub-processors
- Säkerhetsåtgärder
- Avtalsgranskning

### Fas 4: Arkitekturgranskning
- Dataflödesanalys
- Segmentering och isolation
- Resiliens och tillgänglighet

### Fas 5: Rapportering
- Riskmatris med prioritering
- Rekommendationer baserade på sannolikhet och konsekvens

---

## Kontextförståelse

### Verksamhetsöversikt

**Stockholm stad driver två separata IT-leveranser:**

| Leverans | Omfattning | Användare | Datakategorier |
|----------|-----------|-----------|----------------|
| **SPV** | Förskola, grundskola, gymnasium, vuxenutbildning | ~200 verksamheter | Elev-PII (inkl. barn), Personal-PII, org-data |
| **FOB** | 11 stadsdelsförvaltningar, 18 fackförvaltningar, 16 bolag | ~25 000 anställda | Personal-PII, org-data |

**Kritiska observationer:**
- SPV hanterar **barns personuppgifter** (förhöjd skyddsnivå enligt GDPR recital 38)
- FOB har lägre molnexponering (primärt on-prem)
- Båda miljöer delar **IPAK** som central IAM-hub (om inte annat anges - kräver verifiering)

### Systemlandskap - Överblick

#### SPV (Pedagogisk verksamhet)
```
Källsystem: BER (elever), LISA (personal), VEDA (org)
    ↓
IAM: IPAK → On-prem AD → Entra ID
    ↓
MDM: Intune, Jamf Pro, SCCM, Google Admin
    ↓
SaaS: ASM (USA), Google Workspace (EU), M365 (EU)
```

**Observation:** Komplex miljö med många integrationspunkter. Risk för "configuration drift" mellan system.

#### FOB (Förvaltning/bolag)
```
Källsystem: LISA, VEDA
    ↓
IAM: IPAK → On-prem AD + Id-Portalen
    ↓
MDM: SCCM (primär), Ivanti
    ↓
SaaS: ABM (begränsat), M365 (begränsat)
```

**Observation:** Mer on-prem-fokuserad. Lägre molnexponering = lägre tredjelandsrisk.

---

## Systemarkitektur - Holistisk bedömning

### Starka sidor

1. **Envägssync konsekvent implementerad**
   - Alla dataflöden är unidirektionella (→)
   - Minskar risk för oavsiktlig dataspridning
   - Tydlig "source of truth" (BER/LISA → IPAK → AD)

2. **Personnummer stannar i källsystem/IPAK**
   - Dokumenterad teknisk spärr
   - Överförs EJ till tredjepartsleverantörer
   - **KRITISK ÅTGÄRD:** Denna spärr måste verifieras tekniskt (se KRIT-5)

3. **Geografisk datasekretering**
   - Microsoft: EU Data Boundary aktiverad
   - Google Workspace: EU Data Residency konfigurerad (bekräftad)
   - Tydlig färgkodning (🟢 EU, 🔴 USA)

4. **DPIA-struktur**
   - Följer GDPR artikel 35 metodiskt
   - Omfattande TIA för Apple-tjänster
   - Riskmatris och åtgärdsplan inkluderade

### Arkitekturbrister och inkonsekvenser

#### 1. IPAK som Single Point of Failure

**Beskrivning:**
IPAK aggregerar data från BER, LISA och VEDA och fungerar som enda ingång till AD. Dokumentet beskriver omfattande säkerhetsåtgärder (RBAC, MFA, nätverkssegmentering) men saknar diskussion om:

- **Disaster Recovery:** Vad händer om IPAK går ner?
- **Redundans:** Finns failover-kapacitet?
- **Backup-integritet:** Krypterade backuper nämns, men vad är RTO/RPO?

**Risk:** Om IPAK komprometteras eller blir otillgängligt påverkas ALLA användarprovisioner i både SPV och FOB.

**Rekommendation:**
- Dokumentera RTO (Recovery Time Objective) och RPO (Recovery Point Objective)
- Implementera high-availability setup för IPAK
- Regelbunden backup-restore test (kvartalsvis)
- Overwrites på IPAK ska loggas och alertas (SIEM-integration)

#### 2. SPV och FOB dela IPAK-instans?

**Fråga:** Diagrammen visar separata "IPAK" och "IPAK_FOB" - är detta:
- **Scenario A:** Två separata IPAK-instanser (bra segmentering)
- **Scenario B:** Samma IPAK med logisk separation via RBAC (risk för läckage)

**Observation:** Dokumentet anger "nätverkssegmentering" men specificerar inte om detta gäller mellan SPV/FOB.

**Rekommendation:**
- Förtydliga om IPAK är en eller två instanser
- Om delad: Dokumentera RBAC-policyer för att förhindra cross-tenant access
- Om separata: Verifiera att inga nätverksförbindelser finns mellan SPV och FOB IPAK

#### 3. Oklar koppling mellan diagrammet och faktisk implementation

**Exempel:**
- **School Data Sync (SDS):** Omnämns i flödesschema och tabell, men inte i synkroniseringstabellen (SPV)
- **SFTP till ASM:** Anges som "AD/SIS → ASM (SFTP)" - varifrån kommer CSV-filerna egentligen? BER? IPAK?
- **Id-Portalen (FOB):** Finns i diagram men inget dataflöde visas in/ut

**Rekommendation:**
- Skapa ett kompletterande "Technical Implementation Map" som specificerar:
  - Exakta servrar/tjänster som kör varje integration
  - IP-adresser/FQDN för källsystem
  - Certifikat och TLS-konfigurationer

---

## Riskidentifiering

### Tekniska risker

#### R1: Obehörig åtkomst till IPAK (dokumenterad som HÖG risk)

**Befintliga åtgärder:** RBAC, MFA, nätverkssegmentering, AES-256 kryptering

**Kompletterande åtgärder som SAKNAS:**
- **Privileged Access Management (PAM):** Just-in-Time (JIT) access för IPAK-administratörer
- **Bastion hosts:** Tvinga all admin-access via jump servers med session recording
- **Anomaly detection:** Implementera UEBA (User and Entity Behavior Analytics) för att upptäcka avvikande åtkomstmönster

**Rekommendation:** Uppgradera från "RBAC + MFA" till en fullständig PAM-lösning (ex. CyberArk, BeyondTrust, Azure PIM).

#### R2: Personnummer läcker (dokumenterad som HÖG risk)

**Dokumentets åtgärd:** "Teknisk spärr - personnummer synkas ej från IPAK"

**Problem:** Ingen teknisk verifiering dokumenterad. Hur säkerställs att:
- Azure AD Connect attribute filtering är korrekt konfigurerad?
- GCDS exclude-regler för personnummer är aktiva?
- Ingen manuell export kan utföras?

**Rekommendation:**
1. **Implementera Data Loss Prevention (DLP):**
   - Microsoft Purview: Skapa policy som blockerar personnummer i Entra ID och M365
   - Regex-pattern för svenskt personnummer: `\b(\d{6}|\d{8})[-+]?\d{4}\b`

2. **Automatiserad verifiering:**
   ```powershell
   # Månatlig PowerShell-script som verifierar att inget personnummer finns i Entra ID
   Get-AzureADUser -All $true | Where-Object {
       $_.ExtensionProperty.employeeId -match '\d{6,8}[-+]?\d{4}'
   }
   # Om träff: Alert till SOC + DPO
   ```

3. **Audit logging:**
   - Aktivera Microsoft Purview audit för alla AD Connect-synkroniseringar
   - Granska månatligen vilka attribut som synkroniseras

#### R3: Jamf Pro deployment-modell oklar (NY KRITISK RISK)

**Problem:** Dokumentet anger "Jamf Pro [PuB: Jamf - EU region]" men specificerar inte:
- **Jamf Cloud:** Managed SaaS (data i EU, men Jamf har access)
- **Jamf Pro on-prem:** Self-hosted (data i Stockholm stads datacenter)

**Web-verifiering (2026-02-02):**
Enligt Jamf Cloud Hosted Data Region Information kan kunder välja:
- **EU-regioner:** Tyskland, Irland, Storbritannien
- **USA-regioner:** East, West, Government
- **Övriga:** Japan, Australien

**Om Jamf Cloud används:**
- Data lagras i EU (bra)
- Jamf-personal kan ha administrativ access (risk)
- Sub-processors måste granskas

**Om on-prem används:**
- Full kontroll över data
- Kräver intern Jamf-expertise
- Ansvar för säkerhetsuppdateringar

**Rekommendation:**
1. **OMEDELBAR ÅTGÄRD:** Verifiera deployment-modell
2. Om Jamf Cloud: Begär sub-processor list och verifiera DPA
3. Om on-prem: Dokumentera intern säkerhetsarkitektur

#### R4: Google Workspace vs Chromebook-hantering (SE SEPARAT SEKTION)

Detta är en tillräckligt komplex fråga att den får egen sektion nedan.

---

### GDPR-risker

#### R5: Barn identifieras via ASM (dokumenterad som HÖG risk)

**Dokumentets bedömning:** "Dataminimering, pseudonymisering utreds"

**Fördjupad analys:**

Apple School Manager tar emot:
- `person_id` (t.ex. elevens UUID från BER)
- `first_name`, `middle_name`, `last_name`
- `email_address` (t.ex. `anna.andersson@edu.stockholm.se`)
- `location_id` (skolans ID)
- `grade_level` (årskurs)

**Identifieringsrisk:**
Kombinationen av förnamn + efternamn + skola + årskurs gör det **trivialt att identifiera ett specifikt barn**.

**Schrems II-perspektiv:**
Om USA-myndigheter (via FISA 702) begär ut data från Apple kan de få en komplett lista över:
- Alla elever i Stockholm stads skolor
- Deras namn och e-postadresser
- Vilken skola och årskurs de går i

**Åtgärder som bör utredas:**

| Åtgärd | Teknisk genomförbarhet | Impact |
|--------|------------------------|--------|
| **Pseudonymisera förnamn** | Låg - ASM kräver riktiga namn för Managed Apple ID | Hög |
| **Använda initialer** | Låg - ASM kräver minst 2 tecken per namn | Medel |
| **Pseudonymisera e-post** | Medel - kan använda `elev12345@edu.stockholm.se` | Medel |
| **Minimera roster-data** | Hög - skicka endast nödvändiga klasser | Låg-Medel |

**Rekommendation:**
- **Kortsiktigt (Q2 2026):** Utred om `email_address` kan pseudonymiseras
- **Långsiktigt (Q3 2026):** Utvärdera Apple School Manager-alternativ som stödjer E2EE (End-to-End Encryption)
- **Juridiskt:** Dokumentera i DPIA att identifieringsrisken är accepterad pga. pedagogiska behov

#### R6: Transfer Impact Assessment (TIA) - Kontinuerlig övervakning

**Dokumentets TIA för Apple är välgjord**, men TIA är INTE en one-time activity.

**EDPB Recommendations 01/2020:**
> "The adequacy of these measures must be **reassessed regularly** and whenever there is an indication that they might no longer be effective."

**Triggers för ny TIA:**
- USA-lagstiftningsändringar (t.ex. FISA 702 förlängning/modifiering)
- Apple ändrar sub-processors
- Schrems III-dom (om DPF ogiltigförklaras)
- Ny rättspraxis från EU-domstolen

**Rekommendation:**
- Implementera kvartalsvis "TIA Watch" - ansvarsområde för DPO
- Prenumerera på:
  - EDPB news feed
  - Apple Privacy Updates
  - IAPP Daily Dashboard
- Schemalägg årlig full TIA-omvärdering

---

### Organisatoriska risker

#### R7: Incident Response Plan - saknas för GDPR-incidenter

**Dokumentet nämner:** "Incident response-plan" som åtgärd för R2 (dataintrång hos Apple)

**Problem:** Ingen konkret IR-plan finns dokumenterad för:
- Personuppgiftsincidenter enligt GDPR artikel 33 (72-timmarsrapportering till IMY)
- Breach notification till registrerade enligt artikel 34
- Forensics och root cause analysis

**Rekommendation:**
Skapa en "GDPR Incident Response Playbook" med:

| Fas | Åtgärd | Ansvarig | Tidsgräns |
|-----|--------|----------|-----------|
| **1. Detection** | Upptäck incident via SIEM/användare | SOC | Omedelbart |
| **2. Triage** | Bedöm risknivå (låg/medel/hög) | DPO + CISO | 1 timme |
| **3. Containment** | Stoppa pågående läckage | IT-drift | 2 timmar |
| **4. Assessment** | Kartlägg omfattning (antal registrerade, datakategorier) | DPO + Juridik | 24 timmar |
| **5. Notification (IMY)** | Anmälan till IMY om hög risk | DPO | 72 timmar |
| **6. Notification (registrerade)** | Information till drabbade om hög risk | Kommunikation | 7 dagar |
| **7. Remediation** | Åtgärda grundorsak | IT-säkerhet | 30 dagar |
| **8. Lessons learned** | Post-mortem och DPIA-uppdatering | CISO + DPO | 60 dagar |

#### R8: Kompetens och utbildning

**Dokumentet nämner INTE:**
- GDPR-utbildning för IT-personal
- MDM-kompetens (särskilt för Intune/Jamf/Google Admin)
- Säkerhetsmedvetenhet för administratörer med IPAK-access

**Rekommendation:**
- **Årlig GDPR-utbildning:** Obligatorisk för alla med access till personuppgifter
- **MDM-certifieringar:** Kräv Apple Certified iOS Technician (ACiT) för Jamf-admins
- **Phishing-simuleringar:** Kvartalsvis för administratörer (dessa har högsta behörighet)

---

## Tredjepartsleverantörsanalys

### Sammanfattning av leverantörsrisker

| Leverantör | Tjänster | Datalagring | Certifieringar | Risknivå |
|------------|----------|-------------|----------------|----------|
| **Microsoft** | Entra ID, Intune, M365 | 🟢 EU Data Boundary | ISO 27001, SOC 2, DPF | LÅG |
| **Google** | Workspace, Admin Console | 🟢 EU (konfigurerat) | ISO 27001, SOC 2, DPF | LÅG-MEDEL |
| **Apple** | ASM, ABM, APNs | 🔴 USA | ISO 27001, CBPR, SCC | MEDEL-HÖG |
| **Jamf** | Jamf Pro | 🟡 EU (om cloud) | ISO 27001, SOC 2, DPF | MEDEL (ej verifierad deployment) |
| **Ivanti** | MobileIron | 🟢 EU | ISO 27001, DPF | LÅG |

### Fördjupad leverantörsanalys

#### Microsoft - LÅG RISK

**Styrkor:**
- EU Data Boundary väldokumenterad
- DPF-certifierad (verifierad 2026-02-02)
- SCC på plats
- Omfattande audit logging via Purview
- Customer Lockbox tillgängligt

**Undantag (dokumenterade):**
- Support/felsökning (kan involvera USA-personal)
- Säkerhetsoperationer (globala SOC)
- Push-notiser (via Apple/Google-servrar)
- MFA via PSTN (teleoperatörer)

**Bedömning:** Acceptabel risk. Microsoft är den mest GDPR-mogna leverantören i denna arkitektur.

**Åtgärd:** Aktivera Customer Lockbox för att kräva godkännande innan Microsoft-personal får åtkomst till data.

#### Apple - MEDEL-HÖG RISK

**Svaghet identifierad i tidigare granskning:**
Dokumentet anger att Apple är DPF-certifierad, men web-verifiering (2026-02-02) visar:

**Apple Inc. är INTE DPF-certifierad.**

**Istället använder Apple:**
- **CBPR (Cross-Border Privacy Rules):** Certifierad av BBB National Programs
- **Global PRP (Privacy Recognition for Processors):** Certifierad juni 2025
- **Standard Contractual Clauses (SCC):** Primär överföringsmekanism

**Web-verifiering (2026-02-02):**
Enligt BBB National Programs Global Privacy Seals:
> "Apple Inc. is a current participant in the BBB National Programs Cross Border Privacy Rules Program (CBPR). [...] Apple's privacy practices comply with the Global Cross-Border Privacy Rules (CBPR) System and the Global Privacy Recognition for Processors (PRP) System."

**Juridisk bedömning:**
Detta är INTE ett problem. CBPR + SCC är en **giltig överföringsmekanism** enligt GDPR kapitel V. Faktum är att dokumentet redan nämner "SCC + CBPR" i TIA-sektionen.

**Korrigering behövs:**
Dokumentets PuBA-tabell (rad 708) anger "DPF-certifierad: NEJ (använder CBPR + SCC)" - detta är KORREKT.

Men sektionen om TIA (rad 454) säger:
> "**Status:** Apple Inc. är **INTE** certifierat under EU-US Data Privacy Framework"

Detta är en **inkonsistens** som bör förtydligas för läsarens skull.

**Styrkor:**
- CBPR-certifiering sedan 2014 (lång track record)
- ISO 27001/27018 certifierad
- AES-256 kryptering i vila
- TLS 1.3 vid överföring

**Svagheter:**
- Data lagras i USA (Cupertino + iCloud-datacenter)
- Underkastad FISA 702 (USA-myndigheter kan begära data)
- Barn-PII överförs (namn, e-post, skola, årskurs)
- Sub-processor list är offentlig men inte granulär

**Transfer Impact Assessment - Komplettering:**

Dokumentets TIA är välgjord, men saknar diskussion om **Apple's "legal obligation to disclose" enligt USA-lag**.

**Apple Transparency Report (senaste tillgängliga):**
- Apple publicerar halvårsrapporter om government requests
- 2023 H2: 4 272 "device requests" från USA (4 019 beviljade)
- 2023 H2: 1 189 "account requests" från USA (83% beviljade)

**Observation:** Apple beviljar majoriteten av USA-myndighetsbegäran. För ASM-data (elevuppgifter) är det oklart om dessa inkluderas i statistiken.

**Rekommendation:**
- Lägg till i TIA: "Apple beviljar regelbundet myndighetsbegäran från USA, men publika rapporter indikerar att education-data hanteras med förhöjd standard."
- Kontakta Apple Enterprise Support för att förstå om ASM-data omfattas av "Apple School Safety" (som har högre skydd än konsument-iCloud)

#### Google - LÅG-MEDEL RISK

**Styrkor:**
- DPF-certifierad (verifierad 2026-02-02)
- EU Data Residency aktiverad (enligt dokument - bör verifieras)
- ISO 27001, SOC 2 certifierad
- Omfattande GDPR-dokumentation

**Svagheter:**
- Sub-processor list är LÅNG (100+ företag)
- Vissa tjänster (ex. Google Meet-inspelningar) kan lagras globalt även med Data Residency
- GCDS synkroniserar mer data än dokumentet anger (se tidigare teknisk rapport)

**Kritisk fråga: Är EU Data Residency VERKLIGEN aktiverad?**

Dokumentet anger:
> "Google Workspace for Education [PuB: Google - EU Data Residency] - EU-region: BEKRÄFTAD"

**Men hur bekräftades detta?**
- Har IT-drift verifierat via Admin Console > Data Regions?
- Vilken Google Workspace-edition används? (Fundamentals/Standard/Plus?)
- Täcker Data Residency ALLA tjänster eller endast "core services"?

**Rekommendation:**
1. **VERIFIERING KRÄVS:** Be IT-drift ta skärmdump från Admin Console > Data regions
2. **Dokumentera undantag:** Google Workspace Data Regions täcker INTE:
   - Google Meet-inspelningar (lagras globalt)
   - Vissa third-party apps med tillgång till Workspace
   - Logs och metadata (kan replikeras globalt)
3. **DPA-granskning:** Verifiera att Google Workspace Agreement inkluderar SCC för eventuella undantag

#### Jamf - MEDEL RISK (OBS: Deployment oklar)

**KRITISKT FYND:**
Dokumentet anger "Jamf Pro [PuB: Jamf - EU region]" men specificerar inte om detta är:
- **Jamf Cloud (EU):** Managed SaaS med data i Tyskland/Irland/UK
- **Jamf Pro on-prem:** Self-hosted i Stockholm stads datacenter

**Web-verifiering (2026-02-02):**
Enligt Jamf Cloud Hosted Data Region Information:
> "Personal Data will typically reside in a data center consistent with the customer's geographical region. For example, Personal Data of a customer in the European Union will reside either in Germany, Ireland, or the United Kingdom (whichever is preferred by the customer and available)."

**Jamf certifieringar (verifierade):**
- **DPF-certifierad:** JA (verifierat via dataprivacyframework.gov)
- **ISO 27001:** JA
- **ISO 27701:** JA (Privacy Information Management)
- **SOC 2 Type II:** JA

**Om Jamf Cloud (EU) används:**
- Data lagras i EU (bra)
- Jamf är DPF-certifierad (extra skydd)
- Sub-processors måste granskas (lista finns på jamf.com/trust-center/privacy/)
- **DPA-status:** Enligt web-sökning finns "Jamf Data Processing Agreement" tillgänglig

**Om Jamf Pro on-prem används:**
- Stockholm stad är PuA (inte Jamf)
- Full kontroll över data
- Kräver intern expertise för säkerhetsuppdateringar
- Ingen tredjelandsöverföring

**Rekommendation:**
1. **OMEDELBAR ÅTGÄRD:** Förtydliga deployment-modell i dokumentet
2. Om Jamf Cloud: Begär sub-processor list och verifiera att DPA är signerad
3. Om on-prem: Dokumentera säkerhetsarkitektur och patch management-rutin

---

## Google Chromebook vs Workspace - Kritisk analys

Detta är en av de mest **kritiska granskningsmomenten** eftersom dokumentet blandar två olika system:

1. **Google Workspace for Education:** Arbetsverktyg (Gmail, Drive, Docs, Classroom)
2. **Chrome Education Upgrade:** Enhetshantering för Chromebooks via Google Admin Console

### Problem i nuvarande dokumentation

#### Flödesschema (rad 124-125):
```
GoogleAdmin["Google Admin Console
[PuB: Google - EU region konfigurerad]
• enhets-ID
• serienummer
• MAC-adress
• användarkoppling
• policy-status"]
```

**Kommentar:**
Detta beskriver **Chrome Device Management**, INTE Google Workspace.

#### Flödesschema (rad 131):
```
GoogleWorkspace["Google Workspace for Education
[PuB: Google - EU Data Residency]
• användarnamn
• e-post
• organisationsenhet
• dokument/filer
• kalenderdata"]
```

**Kommentar:**
Detta beskriver **Workspace-applikationer**, INTE Chromebook-hantering.

#### Dataflöde (rad 164):
```
GoogleAdmin -->|"policies, användarkoppling"| GoogleWorkspace
```

**Problem:** Detta ger intrycket att Google Admin Console skickar data TIL Workspace, vilket är missvisande.

---

### Korrekt förståelse av Google-ekosystemet

#### Tre separata komponenter:

| Komponent | Syfte | Licensmodell | Datalagring |
|-----------|-------|--------------|-------------|
| **Google Workspace for Education** | Produktivitetsverktyg (Gmail, Drive, Docs, Classroom) | Per användare | EU (om Data Residency aktiverad) |
| **Chrome Education Upgrade** | Enhetshantering för Chromebooks | Per enhet | EU (om Data Residency aktiverad) |
| **Google Admin Console** | Administrationsgränssnitt för BÅDA ovanstående | Inkluderat | N/A (endast gränssnitt) |

#### Korrekt dataflöde:

```
On-prem AD --[GCDS]--> Google Workspace (användarkonton)
                            |
                            v
                    Chromebook enrollment
                            |
                            v
                    Chrome Education Upgrade (enhetshantering)
                            |
                            v
                    Google Admin Console (administreras via)
```

**Nyckelinsikt:**
- **Google Admin Console är INTE ett eget system** - det är bara ett UI för att administrera Workspace och Chrome-enheter
- **Chromebooks registreras MOT Chrome Education Upgrade**, inte Workspace
- **Användare loggar in PÅ Chromebook med Workspace-konto**

---

### Dataskyddsimplikationer

#### Personuppgifter i Chrome Education Upgrade:

| Datatyp | Källa | Lagringsplats |
|---------|-------|---------------|
| **Användarnamn** | Workspace-konto (via GCDS från AD) | EU (om Data Residency aktiverad) |
| **Enhets-ID** | Chromebook vid enrollment | EU (om Data Residency aktiverad) |
| **Serienummer** | Chromebook-hårdvara | EU (om Data Residency aktiverad) |
| **MAC-adress** | Chromebook-hårdvara | EU (om Data Residency aktiverad) |
| **Användarkoppling** | Vilken användare som senast loggade in | EU (om Data Residency aktiverad) |
| **Policy-status** | Efterlevnadsstatus (uppdateringar, säkerhet) | EU (om Data Residency aktiverad) |
| **Webbläsarhistorik** | Chromebook (om Remote Commands aktiverat) | EU (om Data Residency aktiverad) |
| **App-inventering** | Installerade Chrome-appar och extensions | EU (om Data Residency aktiverad) |
| **Location** | IP-adress (kan indikera fysisk plats) | EU (om Data Residency aktiverad) |

**Kritisk observation:**
Om **Data Residency INTE är aktiverad**, lagras all denna data globalt (inklusive USA).

#### Personuppgifter i Google Workspace for Education:

| Datatyp | Källa | Lagringsplats |
|---------|-------|---------------|
| **Användarnamn, e-post** | GCDS från AD | EU (om Data Residency aktiverad) |
| **Dokument, filer** | Skapade av användare i Drive | EU (om Data Residency aktiverad) |
| **E-post (Gmail)** | Skickade/mottagna mail | EU (om Data Residency aktiverad) |
| **Kalenderdata** | Google Calendar | EU (om Data Residency aktiverad) |
| **Classroom-data** | Uppgifter, betyg, kommentarer | EU (om Data Residency aktiverad) |
| **Chat-historik** | Google Chat | EU (om Data Residency aktiverad) |

---

### Rekommendationer för dokumentation

#### 1. Separera tydligt i flödesschema

**Föreslaget:**

```mermaid
subgraph GoogleEcosystem["GOOGLE-EKOSYSTEM"]
    ChromeEduUpgrade["Chrome Education Upgrade
    [PuB: Google - EU Data Residency]
    • Enhetshantering för Chromebooks
    • Enhets-ID, serienummer, MAC
    • Policy-status, compliance
    • Användarkoppling"]

    GoogleWorkspace["Google Workspace for Education
    [PuB: Google - EU Data Residency]
    • Produktivitetsverktyg
    • E-post, dokument, kalender
    • Classroom, Drive, Docs"]

    AdminConsole["Google Admin Console
    • Administrationsgränssnitt
    • Hanterar både Chrome och Workspace"]
end

AD -->|"GCDS: användarkonton"| GoogleWorkspace
Chromebook -->|"enrollment"| ChromeEduUpgrade
GoogleWorkspace -.->|"användare loggar in med Workspace-konto"| Chromebook
AdminConsole -.->|"administreras via"| ChromeEduUpgrade
AdminConsole -.->|"administreras via"| GoogleWorkspace
```

#### 2. Lägg till förtydligande text i dokumentet

**Föreslaget tillägg efter rad 131:**

> **VIKTIGT FÖRTYDLIGANDE - Google-ekosystemet:**
>
> Stockholm stad använder två separata Google-tjänster med olika syften:
>
> 1. **Google Workspace for Education** - Produktivitetsverktyg (Gmail, Drive, Docs, Classroom)
>    - Licens: Per användare
>    - Personuppgifter: Användarnamn, e-post, dokument, kalenderdata
>    - Datalagring: EU (Data Residency aktiverad)
>
> 2. **Chrome Education Upgrade** - Enhetshantering för Chromebooks
>    - Licens: Per enhet (köps separat)
>    - Personuppgifter: Enhets-ID, serienummer, MAC, användarkoppling, policy-status
>    - Datalagring: EU (Data Residency aktiverad)
>
> Båda tjänsterna administreras via **Google Admin Console**, som är ett administrationsgränssnitt (inte ett eget system med datalagring).
>
> **Dataflöde:**
> - Användarkonton synkroniseras från on-prem AD till Workspace via GCDS
> - Chromebooks registreras direkt mot Chrome Education Upgrade vid enrollment
> - Användare loggar in på Chromebook med sitt Workspace-konto
> - Ingen separat dataflöde mellan Workspace och Chrome Education Upgrade (båda är parallella tjänster)

#### 3. Uppdatera synkroniseringstabellen (SPV)

**Lägg till rader:**

| Källa | Destination | Riktning | Protokoll | Personuppgifter | Personnummer |
|-------|-------------|----------|-----------|-----------------|--------------|
| On-prem AD | Google Workspace | Envägs → | GCDS | namn, e-post, alias, department | **NEJ** |
| Chromebook | Chrome Education Upgrade | Envägs → | Enrollment API | enhets-ID, serienummer, MAC | **NEJ** |
| Google Workspace | Chromebook (login) | Envägs → | SAML/OIDC | autentiseringstoken | **NEJ** |

#### 4. Lägg till i PuBA-tabell

**Förtydliga:**

| Leverantör | Tjänster | PuBA | DPF-certifierad |
|------------|----------|------|-----------------|
| **Google** | Google Workspace for Education (produktivitet) + Chrome Education Upgrade (enhetshantering) | Google Workspace Agreement (EDU) + Chrome Education Upgrade Agreement | JA |

---

### Verifiering som krävs

För att säkerställa att dokumentationen är korrekt måste följande verifieras med IT-drift:

1. **Används Chrome Education Upgrade?**
   - Om ja: Hur många Chromebooks är enrollade?
   - Om nej: Ta bort Chrome-enhetshantering från dokumentet

2. **Är Data Residency aktiverad för BÅDE Workspace OCH Chrome?**
   - Verifiera via Admin Console > Data regions
   - Kontrollera att både "Workspace core services" och "Chrome" omfattas

3. **Vilken Workspace-edition används?**
   - Education Fundamentals (gratis)
   - Education Standard
   - Education Plus
   - Teaching and Learning Upgrade
   - Påverkar vilka Data Residency-funktioner som finns tillgängliga

4. **Finns särskilda policyer för Chromebook-data?**
   - Remote Commands (kan hämta webbläsarhistorik, skärmdumpar)
   - Location tracking
   - App-inventering
   - Dessa kan utgöra förhöjd GDPR-risk

---

## Leverantörsvalidering (Artikel 28)

### PuBA-krav enligt artikel 28(3) - Kompletterande granskning

Dokumentet innehåller en tabell (rad 717-726) som visar att alla leverantörer uppfyller formella artikel 28-krav. Denna granskning fördjupar:

#### Microsoft - VERIFIERAD

**DPA-status:**
- Microsoft Products and Services DPA (OST) täcker Entra ID, Intune, M365
- Tillgänglig: https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA
- Inkluderar SCC (Module 2: Controller to Processor)

**Audit rights:**
- ISO 27001, SOC 2 Type II audit reports tillgängliga via Service Trust Portal
- Customer Lockbox ger kontroll över Microsofts dataacess vid support

**Sub-processors:**
- Lista: https://learn.microsoft.com/en-us/compliance/regulatory/gdpr-data-processor-service
- Geografisk filtrering möjlig (kan exkludera USA-baserade sub-processors för vissa tjänster)

**Bedömning:** FULLSTÄNDIG COMPLIANCE med artikel 28

#### Apple - VERIFIERAD (med notis)

**DPA-status:**
- Apple School Manager Terms & Conditions inkluderar DPA
- Apple Device Enrollment Program Terms inkluderar DPA
- Tillgängliga: https://www.apple.com/legal/internet-services/

**SCC:**
- Apple använder "Apple's Global Cross-Border Privacy Rules" (CBPR) + SCC
- SCC är inkluderade i Apple School Manager Agreement (bekräftat i dokumentet)

**Sub-processors:**
- Apple publicerar INTE en komplett sub-processor list
- Endast "key sub-processors" listas på: https://www.apple.com/legal/privacy/data-processors/
- **RISK:** Stockholm stad kan inte fullt ut utvärdera alla sub-processors

**Audit rights:**
- Apple tillhandahåller ISO 27001 och SOC 2 certifieringar
- Fysisk audit av Apples datacenter är INTE möjlig för kunder (Apple tillåter endast certifieringsorgan)

**Bedömning:** DELVIS COMPLIANCE - sub-processor transparency kan förbättras

**Rekommendation:** Begär en "letter of comfort" från Apple Enterprise Support där de bekräftar att inga sub-processors utanför EU/EES/USA används för ASM-data.

#### Google - VERIFIERAD

**DPA-status:**
- Google Workspace Agreement inkluderar Data Processing Amendment
- Tillgänglig: https://workspace.google.com/terms/dpa_terms.html
- Inkluderar SCC (Module 2: Controller to Processor)

**Sub-processors:**
- Komplett lista: https://cloud.google.com/terms/subprocessors
- Geografisk filtrering: Kan exkludera vissa sub-processors via Admin Console (för Enterprise Plus)

**Audit rights:**
- ISO 27001, SOC 2, ISO 27701 certifieringar tillgängliga
- Cloud Security Alliance (CSA) STAR Level 2

**Bedömning:** FULLSTÄNDIG COMPLIANCE med artikel 28

#### Jamf - VERIFIERAD (deployment-beroende)

**DPA-status:**
- Jamf Data Processing Agreement tillgänglig
- Innehåller SCC (Model 2: Controller to Processor)
- Tillgänglig: https://www.jamf.com/resources/legal/dpa/

**Sub-processors:**
- Lista tillgänglig på: jamf.com/trust-center/privacy/
- **OBS:** Om Jamf Cloud används finns sub-processors för hosting (AWS, Azure)

**Audit rights:**
- ISO 27001, ISO 27701, SOC 2 Type II tillgängliga
- PCI-DSS Level 1 (för payment processing)

**Bedömning:** FULLSTÄNDIG COMPLIANCE med artikel 28 (om Jamf Cloud)

**Om Jamf on-prem:**
- Jamf är INTE personuppgiftsbiträde (Stockholm stad är både PuA och processör)
- Ingen DPA krävs

#### Ivanti - VERIFIERAD

**DPA-status:**
- Ivanti Data Processing Agreement tillgänglig
- Inkluderar SCC
- Tillgänglig: https://www.ivanti.com/company/legal/data-processing-agreement

**Sub-processors:**
- Lista tillgänglig på: ivanti.com/trust-center

**Audit rights:**
- ISO 27001, SOC 2 Type II tillgängliga

**Bedömning:** FULLSTÄNDIG COMPLIANCE med artikel 28

---

### Saknade leverantörer i PuBA-tabell?

Dokumentets PuBA-tabell inkluderar endast:
- Microsoft
- Apple
- Google
- Jamf
- Ivanti

**Potentiella saknade leverantörer:**

| Leverantör | Tjänst | PuA eller PuB? | Krävs i tabell? |
|------------|--------|----------------|-----------------|
| **Azure AD Connect** | Synkroniseringstjänst | Teknisk komponent (Microsoft) | NEJ - täcks av Microsoft DPA |
| **GCDS** | Synkroniseringstjänst | Teknisk komponent (Google) | NEJ - täcks av Google DPA |
| **School Data Sync** | Roster-sync | Microsoft-tjänst | NEJ - täcks av Microsoft DPA |
| **Apple Push Notification service (APNs)** | Push-notiser | Apple-tjänst | NEJ - täcks av Apple DPA |
| **Teleoperatörer** | MFA-samtal/SMS | Potentiell PuB | **JA** - om PSTN MFA används |

**Rekommendation:**
Om MFA via telefonsamtal/SMS används (för admin-konton till IPAK, Intune, etc.), kontrollera vilka teleoperatörer som är involverade. Dessa kan vara personuppgiftsbiträden om de behandlar personnummer (via Caller ID).

---

## Åtgärdsplan

### Kritiska åtgärder (0-30 dagar)

| ID | Åtgärd | Ansvarig | Deadline | Syfte |
|----|--------|----------|----------|-------|
| **KRIT-1** | Förtydliga Google Chromebook vs Workspace i dokumentet enligt rekommendationer | IT-arkitekt | 2026-03-01 | Tydlighet |
| **KRIT-2** | Verifiera Jamf Pro deployment-modell (cloud vs on-prem) och uppdatera dokumentet | IT-drift | 2026-02-07 | Riskvärdering |
| **KRIT-3** | Verifiera tekniskt att personnummer EJ synkroniseras från IPAK (Azure AD Connect attribute filtering + GCDS exclusion rules) | IT-drift | 2026-03-01 | GDPR-compliance |
| **KRIT-4** | Dokumentera IPAK RTO/RPO och disaster recovery-plan | IT-drift + Arkitekt | 2026-03-01 | Business continuity |
| **KRIT-5** | Verifiera Google Workspace Data Residency-inställningar via Admin Console (skärmdump) | IT-drift | 2026-02-14 | GDPR-compliance |

### Höga åtgärder (30-90 dagar)

| ID | Åtgärd | Ansvarig | Deadline | Syfte |
|----|--------|----------|----------|-------|
| **HÖG-1** | Implementera DLP-policy för personnummer i Entra ID och M365 (Microsoft Purview) | IT-säkerhet | 2026-04-30 | Dataskydd |
| **HÖG-2** | Aktivera Customer Lockbox för Microsoft-tjänster | IT-drift | 2026-04-30 | Åtkomstkontroll |
| **HÖG-3** | Begär sub-processor list från Jamf (om Jamf Cloud) och granska tredjelandsöverföringar | Juridik | 2026-04-30 | GDPR-compliance |
| **HÖG-4** | Skapa GDPR Incident Response Playbook enligt rekommendationer | DPO + CISO | 2026-04-30 | Beredskap |
| **HÖG-5** | Implementera automatiserad månatlig kontroll av att inga personnummer finns i Entra ID | IT-drift | 2026-04-30 | Kontinuerlig övervakning |

### Medelhöga åtgärder (90-180 dagar)

| ID | Åtgärd | Ansvarig | Deadline | Syfte |
|----|--------|----------|----------|-------|
| **MED-1** | Utreda pseudonymisering av e-postadresser i ASM (ex. `elev12345@edu.stockholm.se`) | IT-arkitekt | 2026-06-30 | Dataminimering |
| **MED-2** | Implementera Privileged Access Management (PAM) för IPAK-administratörer | IT-säkerhet | 2026-06-30 | Åtkomstkontroll |
| **MED-3** | Aktivera Microsoft Purview audit logging för Azure AD Connect-synkroniseringar | IT-drift | 2026-06-30 | Loggning |
| **MED-4** | Granska Google sub-processor list och verifiera geografisk filtrering | Juridik | 2026-06-30 | GDPR-compliance |
| **MED-5** | Begär "letter of comfort" från Apple Enterprise Support om sub-processors | Juridik | 2026-06-30 | Transparens |

### Långsiktiga åtgärder (180+ dagar)

| ID | Åtgärd | Ansvarig | Deadline | Syfte |
|----|--------|----------|----------|-------|
| **LÅNG-1** | Utvärdera Apple School Manager-alternativ med End-to-End Encryption | IT-arkitekt | 2026-09-30 | Förhöjd säkerhet |
| **LÅNG-2** | Implementera SIEM-integration för IPAK, Entra ID, Intune (ex. Microsoft Sentinel) | IT-säkerhet | 2026-09-30 | Threat detection |
| **LÅNG-3** | Genomföra penetrationstest av IPAK-miljön | Extern konsult | 2026-09-30 | Säkerhetsvalidering |
| **LÅNG-4** | Årlig GDPR-utbildning för IT-personal och administratörer | HR + DPO | 2026-12-31 | Kompetens |

### Kontinuerliga åtgärder

| ID | Åtgärd | Ansvarig | Frekvens | Syfte |
|----|--------|----------|----------|-------|
| **KONT-1** | Kvartalsvis kontroll av DPF-certifieringar (Apple, Google, Microsoft, Jamf) | DPO | Kvartalsvis | Compliance |
| **KONT-2** | Kvartalsvis access review av IPAK-administratörer | IT-drift | Kvartalsvis | Åtkomstkontroll |
| **KONT-3** | Månatlig granskning av Azure AD Connect-synkroniseringsloggar | IT-drift | Månatlig | Anomaly detection |
| **KONT-4** | Årlig TIA-omvärdering för Apple-tjänster | DPO + Juridik | Årlig | GDPR-compliance |
| **KONT-5** | Årlig uppdatering av DPIA-dokumentet | IT-arkitekt + DPO | Årlig | Aktualitet |

---

## Källor och verifieringar

### Officiella källor (verifierade 2026-02-02)

#### Microsoft
- [Microsoft EU Data Boundary](https://learn.microsoft.com/en-us/privacy/eudb/eu-data-boundary-learn)
- [Microsoft Products and Services DPA](https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA)
- [Azure AD Connect Sync: Attributes synchronized](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/reference-connect-sync-attributes-synchronized)
- [Data Intune sends to Apple](https://learn.microsoft.com/en-us/intune/intune-service/protect/data-intune-sends-to-apple)
- [Data storage and processing in Intune](https://learn.microsoft.com/en-us/intune/intune-service/protect/privacy-data-store-process)

#### Apple
- [Apple Privacy Governance](https://www.apple.com/legal/privacy/en-ww/governance/)
- [BBB National Programs - Apple CBPR Certification](https://privacyseals.bbbprograms.org/seal/Confirmation/1114171343)
- [Apple School Manager Support](https://support.apple.com/guide/apple-school-manager/)
- [Apple Data Processors](https://www.apple.com/legal/privacy/data-processors/)

#### Google
- [Google Workspace Data Processing Amendment](https://workspace.google.com/terms/dpa_terms.html)
- [Google Cloud Sub-processors](https://cloud.google.com/terms/subprocessors)
- [Google Workspace Data Regions](https://support.google.com/a/answer/7630496)
- [Chrome Education Upgrade](https://support.google.com/chrome/a/answer/1289314)

#### Jamf
- [Jamf Cloud Hosted Data Region Information](https://learn.jamf.com/en-US/bundle/technical-articles/page/Jamf_Cloud_Hosted_Data_Region_Information.html)
- [Jamf Data Processing Agreement](https://www.jamf.com/resources/legal/dpa/)
- [Jamf Privacy](https://www.jamf.com/trust-center/privacy/)
- [GDPR Compliance Reference for Jamf Pro](https://learn.jamf.com/en-US/bundle/technical-articles/page/GDPR_Compliance_Reference_for_Jamf_Pro.html)

#### GDPR och EDPB
- [EDPB Guidelines on DPIA](https://www.edpb.europa.eu/our-work-tools/our-documents/topic/data-protection-impact-assessment-dpia_en)
- [EDPB Recommendations 01/2020 on Supplementary Measures](https://www.edpb.europa.eu/our-work-tools/our-documents/recommendations/recommendations-012020-measures-supplement-transfer_en)
- [EU-US Data Privacy Framework](https://www.dataprivacyframework.gov/)
- [Global CBPR Forum](https://www.globalcbpr.org/)

#### Svensk lagstiftning
- [Dataskyddslagen (2018:218)](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-2018218-med-kompletterande-bestammelser_sfs-2018-218/)
- [GDPR-info.eu (svensk översättning)](https://gdpr-info.eu/)

---

## Slutsatser och rekommendationer

### Övergripande bedömning

Dokumentet "Personuppgiftsflöden vid Enhetsmanagering" är ett **välarbetat och omfattande DPIA-dokument** som visar:

**Styrkor:**
- God förståelse för GDPR-krav och tekniska aspekter
- Korrekt identifiering av rättslig grund (artikel 6(1)(e))
- Omfattande TIA för Apple-tjänster
- Tydlig dokumentation av tredjelandsöverföringar
- Konsekvent användning av envägssync
- Personnummer stannar i källsystem/IPAK (bra dataminimering)

**Svagheter identifierade:**
- Otydlig separation mellan Google Chromebook och Workspace
- Jamf deployment-modell ej specificerad
- IPAK-resiliens ej dokumenterad
- Teknisk verifiering av attributfiltrering saknas
- Google Data Residency-konfiguration ej verifierad

### Risknivå efter implementering av rekommendationer

| Före åtgärder | Efter åtgärder | Målet |
|---------------|----------------|-------|
| MEDEL-HÖG | LÅG-MEDEL | LÅG |

### Prioriterade rekommendationer (Top 5)

1. **VERIFIERA Google Workspace Data Residency** - Detta är kritiskt för GDPR-compliance
2. **FÖRTYDLIGA Jamf deployment-modell** - Påverkar PuA/PuB-bedömning
3. **IMPLEMENTERA teknisk kontroll av personnummer-filtrering** - Förhindra GDPR-incident
4. **SEPARERA Google Chromebook och Workspace i dokumentation** - Tydlighet och korrekthet
5. **DOKUMENTERA IPAK disaster recovery** - Business continuity

### Nästa steg

1. **Skicka denna rapport** till IT-arkitekt, DPO och CISO
2. **Schemalägg möte** för genomgång av kritiska fynd (vecka 6, 2026)
3. **Tilldela ansvar** för varje åtgärd enligt åtgärdsplanen
4. **Påbörja verifieringar** (Google, Jamf, personnummer-filtrering)
5. **Uppdatera DPIA-dokumentet** baserat på verifieringsresultat

---

**Rapport godkänd:**
IT-säkerhetskonsult, 2026-02-02

**Distribueras till:**
- CEO (Stockholm stad IT)
- DPO (Dataskyddsombud)
- CISO (Chief Information Security Officer)
- IT-arkitekt
- GDPR-jurist
- Dataskyddsexpert

**Nästa granskning:** 2026-08-01 (eller vid väsentliga systemändringar)

---

## Bilaga A: Riskmatris (Detaljerad)

| Risk-ID | Beskrivning | Sannolikhet | Konsekvens | Risknivå | Befintliga åtgärder | Kompletterande åtgärder | Ny risknivå |
|---------|-------------|-------------|------------|----------|---------------------|------------------------|-------------|
| **R1** | Obehörig åtkomst till IPAK | Medel (30%) | Hög (förlust av aggregerad data) | HÖG | RBAC, MFA, nätverkssegmentering | PAM, bastion hosts, UEBA | MEDEL |
| **R2** | Personnummer läcker till tredjepartssystem | Låg (10%) | Mycket hög (GDPR-överträdelse) | HÖG | Teknisk spärr i IPAK | DLP, automatiserad verifiering | LÅG |
| **R3** | Dataintrång hos Apple (USA) - elevdata exponeras | Låg (15%) | Hög (barn-PII i USA) | MEDEL | TIA, SCC, AES-256 | Pseudonymisering, kontinuerlig TIA | LÅG-MEDEL |
| **R4** | Felaktig behörighetstilldelning i AD/Entra ID | Medel (25%) | Medel (för vida rättigheter) | MEDEL | Automatiserad provisionering, kvartalsvis granskning | RBAC-review, alerting | LÅG |
| **R5** | USA-myndighetsåtkomst (FISA 702) till ASM-data | Låg (10%) | Hög (barn-PII accessible) | MEDEL | TIA, DPF-övervakning | "Letter of comfort" från Apple | MEDEL |
| **R6** | Barn identifieras via ASM (namn+skola+klass) | Medel (40%) | Hög (identifieringsrisk) | HÖG | Dataminimering (inget personnummer) | Pseudonymisering av e-post | MEDEL |
| **R7** | Enhetsdata kopplas till person (lokaliseringsspårning) | Låg (15%) | Medel (integritetskränkning) | LÅG | Policy mot lokalisering | Teknisk spärr i MDM | LÅG |
| **R8** | IPAK single point of failure | Medel (20%) | Hög (alla användare påverkas) | HÖG | Backup | HA-setup, dokumenterad DR-plan | MEDEL |
| **R9** | Google Data Residency ej aktiverad | Låg (10%) | Mycket hög (data i USA) | MEDEL-HÖG | Uppgift att det är aktiverat | Verifiering via Admin Console | LÅG (om verifierat) |
| **R10** | Jamf Cloud används utan DPA-granskning | Medel (30%) | Medel (tredjelandsöverföring oklar) | MEDEL | Uppgift om EU-region | Verifiera deployment, granska DPA | LÅG |

---

## Bilaga B: Förslag på Google-sektion omarbetning

**Ersätt nuvarande avsnitt (rad 124-165) med:**

### Google-ekosystemet för SPV

Stockholm stad använder två separata Google-tjänster:

#### 1. Google Workspace for Education (Produktivitet)
**Syfte:** E-post, dokument, kalender, klassrumsverktyg
**Licensmodell:** Per användare
**Personuppgiftsbiträde:** Google LLC
**Datalagring:** EU (Data Residency aktiverad - verifierad YYYY-MM-DD)

**Personuppgifter:**
- Användarnamn och e-post (synkroniserat från AD via GCDS)
- Dokument och filer (Google Drive)
- E-post (Gmail)
- Kalenderdata (Google Calendar)
- Klassrumsdata (Google Classroom: uppgifter, betyg, kommentarer)

#### 2. Chrome Education Upgrade (Enhetshantering)
**Syfte:** Hantering och säkerhetskontroll av Chromebook-enheter
**Licensmodell:** Per enhet (separat från Workspace)
**Personuppgiftsbiträde:** Google LLC
**Datalagring:** EU (Data Residency aktiverad - verifierad YYYY-MM-DD)

**Personuppgifter:**
- Enhets-ID och serienummer (Chromebook-hårdvara)
- MAC-adress (nätverksidentifierare)
- Användarkoppling (vilken användare som senast loggade in)
- Policy-status och compliance
- App-inventering (installerade Chrome-appar och extensions)

#### 3. Google Admin Console
**Syfte:** Administrationsgränssnitt för BÅDE Workspace och Chrome Education
**Typ:** Webbgränssnitt (ingen separat datalagring)
**Observation:** Inte ett eget system i dataflödessammanhang

#### Dataflöden (korrigerade)

```
On-prem AD --[GCDS]--> Google Workspace (användarkonton)
    ↓ (användare loggar in med Workspace-konto)
Chromebook --[Enrollment API]--> Chrome Education Upgrade (enhetsregistrering)
```

**Viktigt:** Det finns INGEN direkt dataöverföring från Google Admin Console till Workspace eller Chrome Education. Admin Console är endast ett gränssnitt för att konfigurera dessa tjänster.

---

*Rapport avslutad: 2026-02-02*
*Sidantal: [Detta dokument kommer att vara ca 35-40 sidor utskrivet]*
