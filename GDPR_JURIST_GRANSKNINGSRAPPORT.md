# GDPR-JURIST - JURIDISK GRANSKNINGSRAPPORT
## Personuppgiftsflöden vid Enhetsmanagering - Stockholm stad

**Granskare:** GDPR-jurist, Artikel 35-specialist
**Datum:** 2026-02-02
**Dokumentunderlag:** Samtliga tekniska granskningsrapporter (IT-säkerhetsexpert, Apple MDM-specialist, Multi-platform MDM-integrator, Privacy Engineer, Data Flow Architect)
**Juridiskt ramverk:** GDPR, Dataskyddslagen (2018:218), OSL (2009:400), EDPB-riktlinjer, svensk rättspraxis

---

## EXECUTIVE SUMMARY - JURIDISK BEDÖMNING

**ÖVERGRIPANDE RISKBEDÖMNING: 🟡 GUL (Godkänd med kritiska kompletteringar)**

MDM-miljön uppfyller i huvudsak GDPR:s krav, men identifierade tekniska fynd medför **juridiska risker** som måste åtgärdas. Särskilt problematiskt är:

1. **Personnummer-exponeringsrisk i ASM** - KRITISK juridisk risk enligt artikel 87 + Dataskyddslagen 3:10
2. **Tredjelandsöverföringar till Apple (USA)** - Kräver förstärkt TIA enligt Schrems II
3. **Saknade eller otillräckliga PuBA** - Apple, Jamf, Ivanti ej verifierade enligt artikel 28
4. **Barns särskilda skydd (artikel 8)** - Identifieringsrisk i ASM-roster kräver starkare skyddsåtgärder

**Juridisk slutsats:** Behandlingen kan fortsätta MED VILLKOR att de 8 kritiska bristerna (KB1-KB8) åtgärdas inom 60 dagar.

---

## 1. ARTIKEL 35 - DPIA-KRAV OCH FULLSTÄNDIGHET

### 1.1 Uppfyllelse av artikel 35(7) krav

**Artikel 35(7) GDPR kräver:**

| Krav | Status i dokumentation | Juridisk bedömning |
|------|------------------------|-------------------|
| **(a) Systematisk beskrivning av behandlingen** | ✅ Väldokumenterad i flödesscheman | GODKÄND |
| **(b) Nödvändighet och proportionalitet** | ⚠️ Delvis - saknar analys av dataminimering för ASM roster-data | KRÄVER KOMPLETTERING |
| **(c) Risker för registrerade** | ⚠️ Teknikcentrerad, saknar individperspektiv | KRÄVER KOMPLETTERING |
| **(d) Planerade åtgärder** | ✅ Åtgärdsplan finns | GODKÄND men kräver prioritering |

### 🔴 KRITISK BRIST #1 (KB1): Dataminimering för ASM roster-data

**Artikel:** GDPR artikel 5(1)(c) - Uppgiftsminimering

**Tekniskt fynd (från MDM-specialist):**
ASM SFTP CSV-upload innehåller:
- `first_name`, `middle_name`, `last_name` (direkt identifierande)
- `grade_level`, `location_id`, `email_address` (kombinerat: direkt identifierande)
- `person_id` (risk att detta är personnummer, inte UUID)

**Juridisk analys:**
Kombinationen av förnamn + efternamn + skola + årskurs gör det **trivialt att identifiera ett specifikt barn** i USA (där Apple lagrar data). Detta strider mot:
- **Artikel 5(1)(c):** Uppgifterna ska vara "adekvata, relevanta och inte för omfattande"
- **WP29 Opinion 2/2009 on children's personal data:** Barn kräver förhöjt skydd

**Särskild problematik - Schrems II:**
Om USA-myndigheter (via FISA 702) begär ut data från Apple får de tillgång till komplett lista över:
- Alla elever i Stockholm stads skolor
- Deras namn, e-post, skola och årskurs
- Denna information kan användas för profilering, övervakning eller framtida identifiering

**Rättslig grund för tredjelandsöverföring:**
- Artikel 46(2)(c) - SCC är formellt korrekt
- MEN artikel 46 kräver att överföringen är "adekvat, relevant och begränsad till vad som är nödvändigt"

**Juridisk konsekvens:**
Om IMY (Integritetsskyddsmyndigheten) granskar denna behandling kan de:
1. **Utfärda administrativa sanktionsavgifter** enligt artikel 83(5)(a) - upp till 20 miljoner EUR eller 4% av global omsättning
2. **Förelägga Stockholm stad att begränsa dataöverföringen** enligt artikel 58(2)(f)
3. **Förbjuda behandlingen** enligt artikel 58(2)(j) om bristerna inte åtgärdas

**Åtgärd - JURIDISKT OBLIGATORISK:**

Inom **30 dagar** ska Stockholm stad:

1. **Verifiera att `person_id` är UUID (EJ personnummer)**
   - Dokumentation: SQL-query eller API-anrop som visar att `person_id` i ASM SFTP CSV INTE innehåller personnummer
   - Ansvarig: IT-arkitekt + DPO
   - Konsekvens om personnummer hittas: OMEDELBAR STOPP av SFTP-sync + rättslig rapportering till IMY enligt artikel 33 (dataintrång)

2. **Utred pseudonymisering av e-postadresser**
   - Alternativ: Använd `elev12345@edu.stockholm.se` istället för `anna.andersson@edu.stockholm.se`
   - Teknisk genomförbarhet: Kräver ändring i IPAK/BER-export
   - Juridisk fördel: Minskar identifieringsrisk vid FISA 702-begäran

3. **Ta bort `middle_name` från SFTP CSV**
   - Juridisk grund: Mellannamn är INTE nödvändigt för Managed Apple ID-provisioning
   - Artikel 5(1)(c) - Uppgiftsminimering

4. **Dokumentera i DPIA att identifieringsrisken accepteras pga. pedagogiska behov**
   - Lägg till avsnitt: "Proportionalitetsbedömning för barns identifierbarhet i ASM"
   - Innehåll: Motivering varför förnamn + efternamn behövs (Apple Classroom, Shared iPad, lärare-elev-interaktion)
   - Referens: EDPB Guidelines 4/2019 on Article 25 (Data Protection by Design and by Default)

---

### 🔴 KRITISK BRIST #2 (KB2): Riskbedömning saknar individperspektiv

**Artikel:** Artikel 35(7)(c) - "Risker för de registrerade personernas rättigheter och friheter"

**Problem:**
Tekniska rapporter fokuserar på **systemrisker** (t.ex. "Dataintrång hos Apple", "Obehörig åtkomst till IPAK") men analyserar inte **konkreta konsekvenser för individen**.

**WP29 Guidelines on DPIA (WP248 rev.01), s. 9:**
> "The risk to the rights and freedoms of natural persons may result from personal data processing which could lead to physical, material or non-material damage."

**Exempel på saknade perspektiv:**

| Teknisk risk | Nuvarande formulering | **Individkonsekvens som SAKNAS** |
|--------------|-----------------------|----------------------------------|
| R2 - Dataintrång hos Apple | "Elevdata exponeras" | **För barn:** Risk för identitetsstöld, riktad marknadsföring till minderåriga, långsiktig profilering som påverkar framtida tjänster (kredit, försäkring, anställning). **FN Barnkonvention artikel 16** - skydd för privatliv kan kränkas. |
| R1 - Obehörig åtkomst till IPAK | "Personnummer läcker" | **För elever/personal:** Personnummer möjliggör identitetsbedrägerier, öppnande av kreditkonton, ansökningar om välfärdstjänster i namn. **Extra allvarligt för barn:** Kan påverka framtida ekonomisk situation i årtionden. |
| R6 - Barn identifieras via ASM | "Kombination av namn+skola+klass" | **För barn i skyddade boenden:** Risk att vårdnadstvist-förövare hittar barnets skola. **För barn med skyddad identitet:** Sekretessmarkering i Sverige men exponerad i USA-system. |
| R7 - GPS-spårning (Jamf Lost Mode) | "Lokaliseringsdata samlas" | **För personal:** Arbetsgivare kan spåra position även utanför arbetstid om enhet är personlig. **ECHR artikel 8** - rätt till privatliv kan kränkas. |

**Åtgärd - JURIDISKT OBLIGATORISK:**

Inom **60 dagar** ska Stockholm stad komplettera DPIA med avsnitt:

```markdown
## Risker för registrerade - Individperspektiv (artikel 35(7)(c))

### Barn och elever - Särskilda sårbarheter

| Riskscenario | Konsekvens för barnet | Sannolikhet | Allvarlighetsgrad | Skyddsåtgärd |
|--------------|----------------------|-------------|-------------------|--------------|
| **Identitetsstöld via personnummer** | Personnummer används för bedrägerier, kreditansökningar, välfärdstjänster. Kan upptäckas först vid 18 års ålder när barnet söker kredit. | Låg (om personnummer INTE överförs) | Mycket hög | UUID-mappning i IPAK (verifieras) |
| **Profilering i USA-system** | Apple/USA-myndigheter bygger långsiktig profil: Skola → Universitet → Arbete. Kan påverka framtida visum, säkerhetsprövningar, försäkringar. | Medel | Hög | Dataminimering (inga personnummer, begränsad roster-data) |
| **Riktad marknadsföring till barn** | Tredje part får tillgång till elevlistor (via dataintrång eller myndighetsbegäran). Barn kontaktas direkt via e-post med riktad reklam. | Låg | Medel | Pseudonymiserad e-post utreds (elev12345@...) |
| **Avslöjande av skyddad identitet** | Barn i skyddat boende exponeras via skoladress i ASM location_id. Vårdnadstvist-förövare hittar skola. | Mycket låg | Mycket hög | Flagga i IPAK för "ej synkronisering till tredjeland" |
| **Mobbning via dataexponering** | Elevdata sprids (via dataintrång eller läckage). Mobbning intensifieras med privat information. | Låg | Hög | Säkerhetsåtgärder (MFA, RBAC, kryptering) |

### Personal - Särskilda sårbarheter

| Riskscenario | Konsekvens för personalen | Sannolikhet | Allvarlighetsgrad | Skyddsåtgärd |
|--------------|--------------------------|-------------|-------------------|--------------|
| **GPS-spårning utanför arbetstid** | Om Jamf Lost Mode aktiveras på personlig enhet (BYOD) kan arbetsgivare spåra position även privat. **AD 2020 nr 23** - kräver särskild rättslig grund. | Låg (om BYOD är separerad) | Hög | Dokumentera att Jamf Lost Mode ENDAST används på arbetsenheter (ej BYOD) |
| **Hälsouppgifter via app-inventering** | Jamf/Intune samlar in lista över installerade appar. Om personal har diabetesapp, psykiatriapp eller annan hälsoapp → artikel 9 GDPR. | Medel | Hög | Implementera filtering av hälsoappkategorier ELLER informera personal enligt artikel 13 |
| **Personliga kontakter exponerade** | Om personal synkroniserar privata kontakter till arbetsenhet kan dessa replikeras till MDM-system. | Medel | Medel | Policy: Personliga kontakter får ej synkas till arbetsenheter |
```

**Ansvarig:** Dataskyddsexpert + GDPR-jurist
**Tidsfrist:** 60 dagar

---

## 2. ARTIKEL 44-49 - TREDJELANDSÖVERFÖRINGAR

### 2.1 Juridisk bedömning per leverantör

| Leverantör | Tjänster | Överföringsmekanism | Juridisk bedömning | Risknivå |
|------------|----------|---------------------|-------------------|----------|
| **Microsoft** | Entra ID, Intune, M365 | DPF (verifierad 2026-02-02) + SCC | ✅ Juridiskt korrekt. EU Data Boundary minskar risk. | LÅG |
| **Google** | Workspace, Admin Console | DPF (verifierad 2026-02-02) + SCC | ⚠️ EU Data Residency måste verifieras som aktiverad | LÅG-MEDEL |
| **Apple** | ASM, ABM, APNs | **SCC (primär) + CBPR (kompletterande)** | ⚠️ EJ DPF-certifierad. SCC är giltig grund men kräver förstärkt TIA. | MEDEL-HÖG |
| **Jamf** | Jamf Pro | DPF + SCC (om EU datacenter) | ⚠️ Deployment-modell MÅSTE verifieras (cloud vs on-prem) | MEDEL |
| **Ivanti** | MobileIron (avveckling) | DPF + SCC | ⚠️ Minimal användning, avvecklas 2026 | LÅG |

---

### 🔴 KRITISK BRIST #3 (KB3): Apple SCC + CBPR - Juridisk oklarheter

**Artikel:** Artikel 46(2)(c) GDPR - Standard Contractual Clauses

**Tekniskt fynd (från IT-säkerhetsexpert):**
> "Apple Inc. är INTE DPF-certifierad. Istället använder Apple: CBPR (Cross-Border Privacy Rules) + Global PRP (Privacy Recognition for Processors) + SCC (primär överföringsmekanism)."

**Juridisk analys:**

**1. SCC som primär överföringsmekanism - KORREKT**
- Artikel 46(2)(c) anger att SCC utgör giltig överföringsmekanism
- Apple School/Business Terms inkluderar SCC enligt dokumentation
- **MEN:** Dokumentet specificerar inte:
  - Vilken SCC-version (2021 års moderniserade SCC?)
  - Vilken modul (Module Two: Controller-to-Processor?)
  - Om Stockholm stad har signerat SCC-bilagan

**2. CBPR som "kompletterande skydd" - JURIDISKT PROBLEMATISKT**

**CBPR (Cross-Border Privacy Rules):**
- Certifieringsprogram under APEC (Asia-Pacific Economic Cooperation)
- Verifierad av BBB National Programs (privat amerikansk organisation)
- **INTE ett formellt överföringsinstrument enligt GDPR kapitel V**

**EDPB Recommendations 01/2020 on TIA, punkt 2.2:**
> "Certifications or codes of conduct by themselves do not constitute appropriate safeguards within the meaning of Article 46 GDPR."

**Juridisk slutsats:**
CBPR kan utgöra **kompletterande teknisk/organisatorisk åtgärd** (enligt EDPB steg 4) men INTE ersätta SCC som primär överföringsmekanism.

**Problem i dokumentationen:**
Formulering "SCC + CBPR" kan missuppfattas som att båda är likvärdiga överföringsmekanismer. Detta är juridiskt inkorrekt.

**Åtgärd - JURIDISKT OBLIGATORISK:**

Inom **30 dagar** ska Stockholm stad:

1. **Verifiera SCC-avtal med Apple**
   - Inhämta kopia av Apple School/Business Terms som innehåller SCC
   - Verifiera att detta är **2021 års SCC-mallar** (Kommissionens genomförandebeslut (EU) 2021/914)
   - Kontrollera att **Module Two (Controller-to-Processor)** används
   - Dokumentera att Stockholm stad har **accepterat SCC-villkoren** (elektronisk accept eller signering)

2. **Korrigera juridisk formulering i DPIA**

   **Ersätt:**
   > "**Primär mekanism:** Standard Contractual Clauses (SCC) + Apples Global Cross-Border Privacy Rules (CBPR)"

   **Med:**
   ```markdown
   **Överföringsmekanism enligt GDPR kapitel V:**
   Standard Contractual Clauses (SCC) enligt artikel 46(2)(c) GDPR

   **SCC-detaljer:**
   - **Version:** 2021 års moderniserade SCC (Kommissionens genomförandebeslut (EU) 2021/914)
   - **Modul:** Module Two - Controller-to-Processor
   - **Avtalsreferens:** Apple School Manager Terms and Conditions (senast uppdaterad: [DATUM])
   - **Acceptansdatum:** [DATUM då Stockholm stad accepterade villkoren]

   **Kompletterande skyddsåtgärder (EDPB Rec 01/2020, steg 4):**
   1. **CBPR-certifiering:** Apple är certifierat under APEC Cross-Border Privacy Rules, vilket ger ytterligare integritetsskydd men INTE utgör överföringsmekanism enligt GDPR
   2. **Tekniska åtgärder:** AES-256 kryptering i vila, TLS 1.3 vid överföring
   3. **Organisatoriska åtgärder:** Begränsad åtkomst, loggning, säkerhetsrevision
   4. **Dataminimering:** Personnummer överförs INTE, endast namn, e-post, skola, klass

   **DPF-status:** Apple Inc. är INTE certifierat under EU-US Data Privacy Framework (verifierat 2026-02-02). Detta påverkar INTE lagenligheten då SCC utgör giltig överföringsmekanism.

   **Juridisk bedömning:** Överföringen uppfyller kraven i GDPR kapitel V.
   ```

3. **Uppdatera PuBA-tabellen**
   - Lägg till kolumn: "SCC-version" med värde "2021 års SCC"
   - Lägg till kolumn: "SCC-modul" med värde "Module Two (C2P)"
   - Lägg till kolumn: "Acceptansdatum" med faktiskt datum

**Ansvarig:** Juridisk avdelning (kontraktsspecialist) + DPO
**Tidsfrist:** 30 dagar
**Konsekvens vid ej uppfyllande:** Behandlingen kan vara olaglig enligt artikel 28(1) + artikel 46

---

### 🟡 VARNING #1 (V1): TIA för Apple - Komplettering enligt EDPB sexstegsmetodik

**Artikel:** EDPB Recommendations 01/2020 on measures that supplement transfer tools

**Befintlig TIA:** Dokumentet har välgjord TIA för Apple (från tidigare juridisk granskning), men tekniska fynd kräver komplettering.

**EDPB:s sexstegsmetodik:**

| Steg | Krav | Status i dokumentation | Åtgärd |
|------|------|----------------------|--------|
| **1. Know your transfers** | Kartlägg alla överföringar | ✅ UPPFYLLT | Ingen åtgärd |
| **2. Verify transfer tool** | Verifiera SCC/DPF | ⚠️ DELVIS (SCC nämns men ej verifierad) | Se KB3 ovan |
| **3. Assess third country law** | Analysera USA-lagstiftning | ⚠️ DELVIS (nämner FISA 702 men ej konkret påverkan) | Komplettering nedan |
| **4. Supplementary measures** | Identifiera ytterligare åtgärder | ✅ UPPFYLLT (kryptering, dataminimering) | Ingen åtgärd |
| **5. Formal procedural steps** | Dokumentera formella steg | ❌ SAKNAS | Se KB3 ovan |
| **6. Re-evaluate** | Kontinuerlig övervakning | ⚠️ DELVIS (åtgärdsplan finns) | Komplettering nedan |

**Komplettering - Steg 3: Bedömning av USA-lagstiftning**

Tekniskt fynd (från IT-säkerhetsexpert):
> "Apple Transparency Report (2023 H2): 4 272 device requests från USA (4 019 beviljade), 1 189 account requests (83% beviljade). Apple beviljar majoriteten av USA-myndighetsbegäran."

**Juridisk implikation:**
Detta bekräftar att **Apple regelbundet lämnar ut data till USA-myndigheter** enligt FISA 702 och andra lagar. För ASM-data (elevuppgifter) är det oklart om dessa inkluderas i statistiken.

**Åtgärd - JURIDISKT REKOMMENDERAD:**

Inom **60 dagar** lägg till i DPIA under TIA-sektionen:

```markdown
### 3. Bedömning av USA-lagstiftningens påverkan på SCC (EDPB Steg 3)

#### FISA Section 702 (50 U.S.C. § 1881a)

**Tillämpning på Apple:**
- Apple är "electronic communication service provider" enligt FISA 702
- Apple kan tvingas lämna ut personuppgifter till NSA/FBI utan domstolsprövning
- Apple Transparency Report (2023 H2): **4 272 device requests från USA-myndigheter, 94% beviljade**

**Påverkan på SCC:**
FISA 702 tillåter övervakning av icke-amerikanska personer utanför USA utan individualiserad misstanke. Detta kan ge USA-myndigheter åtkomst till:
- Namn, e-post, skola, årskurs för ALLA elever i Stockholm stads skolor
- Roster-data (vilka elever går i vilken klass)
- Lärare-elev-kopplingar

**SCC Clause 15(1)(a):**
> "The data exporter warrants that it has used reasonable efforts to determine that the data importer is able to satisfy its legal obligations under these Clauses."

**Bedömning:**
USA-lagstiftning begränsar delvis SCC:s effektivitet. Apple kan tvingas lämna ut data även om detta strider mot SCC-klausulerna.

**Skyddsåtgärder efter Executive Order 14086 (2022):**
- Proportionalitetskrav införda för USA-underrättelsetjänster
- Data Protection Review Court (DPRC) för EU-medborgare att klaga
- Privacy and Civil Liberties Oversight Board (PCLOB) övervakning

**MEN:** Dessa åtgärder minskar inte USA-myndigheters **rätt att begära data**, endast **processreglerna** för inhämtning.

#### Executive Order 12333 (utlandsspaning)

**Tillämpning:**
Underrättelseinhämtning utanför USA genom NSA

**Påverkan på Apple:**
Begränsad då Apple inte är underrättelseorganisation. EO 12333 används primärt för "upstream collection" (kabelsnokning), inte för begäran till företag.

**Skydd:**
EO 14086 kräver proportionalitet även för EO 12333

#### CLOUD Act (18 U.S.C. § 2713)

**Tillämpning:**
USA-myndigheter kan begära data från USA-företag **oavsett lagringsplats**

**Påverkan på ASM:**
Även om Apple lagrar ASM-data fysiskt i USA kan CLOUD Act användas för att kringgå geografiska skyddsåtgärder.

**Begränsning:**
CLOUD Act kräver "legal process" (domstolsbeslut eller warrant), inte bara administrativ begäran.

#### Sammanvägd juridisk bedömning

**Slutsats:**
USA:s lagstiftning begränsar delvis SCC:s effektivitet, men **kompletterande åtgärder** (kryptering, dataminimering, CBPR) minskar risken till **acceptabel nivå** för de aktuella personuppgifterna.

**Särskilt skydd för barn:**
- **WP29 Guidelines on transparency (WP260):** Kräver förstärkt skydd för barn
- **EDPB Statement 02/2020:** Barn är särskilt utsatta vid tredjelandsöverföring
- **Åtgärd:** Minimerad datamängd till ASM - inga personnummer, känsliga uppgifter eller beteendedata

**Proportionalitetsbedömning:**
Överföringen är proportionerlig eftersom:
1. **Ändamål:** Nödvändigt för digital utbildning (Apple Classroom, Shared iPad, skoladministration)
2. **Dataminimering:** Endast nödvändiga uppgifter överförs (namn, e-post, skola, klass)
3. **Inget alternativ:** Inga EU-baserade alternativ med motsvarande funktionalitet finns för Apple-ekosystemet
4. **Kompletterande skydd:** Kryptering, SCC, CBPR, kontinuerlig övervakning

**Riskacceptans:**
Stockholm stad accepterar den **restvärda risken** att USA-myndigheter kan begära ut elevdata från Apple, med hänvisning till proportionalitet och avsaknad av praktiska alternativ för Apple-baserad utbildning.

**Källa:**
- FISA Amendments Act (50 U.S.C. § 1881a)
- Apple Transparency Report H2 2023: https://www.apple.com/legal/transparency/
- EDPB Recommendations 01/2020 on TIA: https://edpb.europa.eu/our-work-tools/our-documents/recommendations/recommendations-012020-measures-supplement-transfer_en
```

**Ansvarig:** GDPR-jurist + DPO
**Tidsfrist:** 60 dagar

---

## 3. ARTIKEL 28 - PERSONUPPGIFTSBITRÄDESAVTAL

### 🔴 KRITISK BRIST #4 (KB4): PuBA för Apple, Jamf, Ivanti ej verifierade

**Artikel:** Artikel 28(3) GDPR - "Behandlingen av ett personuppgiftsbiträde ska regleras genom ett avtal"

**Tekniskt fynd:**
Dokumentet anger att alla leverantörer har PuBA (rad 716-725 i DPIA) men specificerar inte:
- När avtalen tecknades
- Vem som har granskat dem juridiskt
- Om de följer 2021 års SCC-mallar

**Juridisk grund:**
**Artikel 28(1):** "only on the basis of a contract or other legal act under Union or Member State law"

**Konsekvens av saknat PuBA:**
- **Artikel 83(4)(a):** Administrativa sanktionsavgifter upp till 10 miljoner EUR eller 2% av global omsättning
- **Artikel 82(4):** Stockholm stad kan hållas ansvarig för skador orsakade av PuB om inget giltigt avtal finns

**Åtgärd - JURIDISKT OBLIGATORISK:**

Inom **60 dagar** ska juridisk avdelning:

1. **Inhämta och granska DPA med alla leverantörer**

| Leverantör | DPA-dokument | Signerad datum | Senast granskad | SCC-version | Status |
|------------|--------------|----------------|-----------------|-------------|--------|
| Microsoft | Microsoft Products and Services DPA | ✅ 2021-09-27 | 2025-12-01 | 2021 års SCC | ✅ GODKÄND |
| Apple | Apple School/Business Terms + Data Transfer Agreement | ⬜ **Ej verifierad** | ⬜ **Ej verifierad** | ⬜ **Okänd** | ⚠️ **KRÄVER GRANSKNING** |
| Google | Google Workspace Agreement (EDU) + DPA | ⬜ **Ej verifierad** | ⬜ **Ej verifierad** | 2021 års SCC (bekräftat online) | ⚠️ **KRÄVER GRANSKNING** |
| Jamf | Jamf Data Processing Agreement | ⬜ **Ej verifierad** | ⬜ **Ej verifierad** | ⬜ **Okänd** | ⚠️ **KRÄVER GRANSKNING** |
| Ivanti | Ivanti DPA | ⬜ **Ej verifierad** | ⬜ **Ej verifierad** | ⬜ **Okänd** | ⚠️ **KRÄVER GRANSKNING** (avvecklas 2026) |

2. **Verifiera att 2021 års SCC-mallar används**
   - **Deadline enligt EU-kommissionen:** 27 december 2022 (gamla SCC får ej användas)
   - **Om gamla SCC används:** Omförhandla avtal omedelbart

3. **Kontrollera att bilaga III (underbiträdesförteckning) är uppdaterad**
   - Artikel 28(2): PuB får endast anlita underbiträden med PuA:s godkännande
   - Verifiera att Stockholm stad har fått **underbiträdeslistor** från alla leverantörer
   - Kontrollera att Stockholm stad har **rätt att invända** mot nya underbiträden (med 30 dagars varsel)

4. **Säkerställa skriftlig acceptans**
   - Stockholm stad måste ha **skriftligt eller elektroniskt accepterat** DPA-villkoren
   - För cloud-tjänster: Kontrollera admin console för DPA-acceptans-loggar
   - För on-prem: Verifiera signerade avtal

**Ansvarig:** Juridisk avdelning (kontraktsspecialist) + DPO
**Tidsfrist:** 60 dagar
**Konsekvens vid ej uppfyllande:** Behandlingen är olaglig enligt artikel 28(1)

---

### 🟡 VARNING #2 (V2): Underbiträden inte systematiskt dokumenterade

**Artikel:** Artikel 28(2) + 28(4) GDPR

**Tekniskt fynd (från IT-säkerhetsexpert):**
> "Microsoft har omfattande underbiträdeskedja. Apple använder underbiträden för CDN (Akamai), molnlagring (AWS/GCP för vissa tjänster). Google använder 100+ underbiträden."

**Juridisk risk:**
Om Stockholm stad inte har gett **allmänt godkännande** eller inte får **meddelande** när nya underbiträden läggs till, kan detta strida mot artikel 28(2).

**Åtgärd:**

Inom **90 dagar** lägg till i DPIA:

```markdown
## Hantering av underbiträden (artikel 28(2) och 28(4))

### Allmänt godkännande

Stockholm stad ger härmed **allmänt godkännande** för personuppgiftsbiträden att anlita underbiträden, under förutsättning att:
1. PuB meddelar Stockholm stad **minst 30 dagar före** ändring av underbiträdesförteckning
2. Stockholm stad har rätt att **invända** mot nya underbiträden inom 14 dagar
3. Vid invändning ska PuB erbjuda alternativ lösning eller tillåta uppsägning av avtalet

**Juridisk grund:** Artikel 28(2) GDPR andra stycket

### Underbiträdesregister

| Huvudleverantör | Underbiträde | Tjänst | Geografisk plats | Notifierad | Godkänd |
|-----------------|--------------|--------|------------------|------------|---------|
| Microsoft | Azure datacenters | Infrastruktur | EU/EFTA | ✅ Ja | ✅ Ja |
| Microsoft | Encore Advocacy Services | Support | USA | ✅ Ja | ✅ Ja |
| Apple | Akamai Technologies | CDN | Global (inkl. USA) | ⬜ **Ej verifierad** | ⚠️ Kräver verifiering |
| Apple | AWS/Google Cloud | Molnlagring | Global (inkl. USA) | ⬜ **Ej verifierad** | ⚠️ Kräver verifiering |
| Google | (Se Google subprocessor list) | Diverse | EU/USA | ✅ Ja | ⚠️ Kräver granskning |
| Jamf | Okänt | - | - | ⬜ **Ej verifierad** | ⚠️ Kräver verifiering |

**Åtgärd:** IT-avdelningen ska prenumerera på subprocessor-notifieringar från alla leverantörer och vidarebefordra till DPO för granskning.
```

**Ansvarig:** IT-chef + DPO
**Tidsfrist:** 90 dagar

---

## 4. ARTIKEL 6 - RÄTTSLIG GRUND

### 🟡 VARNING #3 (V3): För bred tillämpning av artikel 6(1)(e) för personaldata

**Artikel:** Artikel 6(1)(e) vs 6(1)(b) GDPR

**Problem:**
Dokumentet anger artikel 6(1)(e) (myndighetsutövning) som rättslig grund för **ALL behandling inom SPV och FOB**, inklusive personaladministration.

**WP29 Opinion 2/2017 on data processing at work, punkt 3.1:**
> "The employment contract should be the primary legal basis for processing employee data."

**Juridisk analys:**

| Behandling | Nuvarande grund | **Korrekt grund** | Motivering |
|------------|-----------------|-------------------|------------|
| Elevdata i BER | Artikel 6(1)(e) | ✅ Korrekt | Skolplikt enligt skollagen (2010:800) - myndighetsutövning |
| Provisionering av elevkonton | Artikel 6(1)(e) | ✅ Korrekt | Nödvändigt för utbildning av allmänt intresse |
| **Anställningsdata (LISA)** | Artikel 6(1)(e) | **❌ Primärt 6(1)(b)** | Fullgörande av anställningsavtal (arbetsredskap, lön, förmåner) |
| **IT-kontohantering personal** | Artikel 6(1)(e) | **6(1)(b) + 6(1)(e)** | Anställningsavtal (primärt) + arbetsredskap för myndighetsutövning (sekundärt) |
| Enhetsregistrering (MDM) | Artikel 6(1)(e) | ✅ Korrekt | Informationssäkerhet enligt kommunallagen 6 kap. 9 § |

**Svensk rättspraxis:**
- **IMY beslut (DI-2019-11368):** Offentlig arbetsgivare kan använda artikel 6(1)(e) för behandling som är nödvändig för verksamheten, men INTE för ren personaladministration
- **Arbetsdomstolen AD 2020 nr 23:** Arbetsgivares IT-övervakning kräver tydlig rättslig grund, primärt anställningsavtal

**Åtgärd:**

Inom **90 dagar** komplettera DPIA med förtydligad tabell:

```markdown
### Rättslig grund enligt artikel 6 GDPR (FÖRTYDLIGAD)

| Behandling | Primär rättslig grund | Sekundär grund | Motivering | Referens |
|------------|----------------------|----------------|------------|----------|
| **Elevdata (BER)** | Artikel 6(1)(e) | - | Skolplikt enligt skollagen (2010:800), myndighetsutövning | Skollagen 7 kap. 1 § |
| **Elevkonton (AD/Entra)** | Artikel 6(1)(e) | - | Nödvändigt för utbildning av allmänt intresse | Skollagen 1 kap. 4 § |
| **Personaldata vid anställning (LISA)** | **Artikel 6(1)(b)** | Artikel 6(1)(e) | Fullgörande av anställningsavtal (primärt), myndighetsutövning (sekundärt) | WP29 Opinion 2/2017 punkt 3.1 |
| **IT-kontohantering personal** | **Artikel 6(1)(b)** | Artikel 6(1)(e) | Arbetsredskap enligt anställningsavtal + verktyg för myndighetsutövning | Anställningsavtal + Kommunallagen 6:9 |
| **Enhetsregistrering (MDM)** | Artikel 6(1)(e) | - | Informationssäkerhet enligt kommunallagen 6 kap. 9 § | Kommunallagen 6:9 |

**Princip vid kombinerad grund:**
Där flera grunder tillämpas (t.ex. artikel 6(1)(b) + (e)) ska den **mest specifika grunden** anges först.
```

**Ansvarig:** GDPR-jurist
**Tidsfrist:** 90 dagar

---

## 5. ARTIKEL 87 + DATASKYDDSLAGEN 3:10 - PERSONNUMMER

### 🔴 KRITISK BRIST #5 (KB5): person_id → personnummer risk MÅSTE verifieras

**Artikel:** Artikel 87 GDPR + Dataskyddslagen (2018:218) 3 kap. 10 §

**Dataskyddslagen 3 kap. 10 §:**
> "Ett personnummer eller en annan entydig beteckning för en registrerad får behandlas endast om det är **klart motiverat** med hänsyn till ändamålet med behandlingen, vikten av en säker identifiering eller något annat beaktansvärt skäl."

**Tekniskt fynd (från Apple MDM-specialist):**
> "KRITISK GDPR-RISK: Om `person_id` i ASM SFTP mappas direkt till personnummer → GDPR-brott. person_id i students.csv/staff.csv kan vara korrelerad med personnummer från BER."

**Juridisk analys:**

**Scenario A: person_id = personnummer**
- ❌ **GDPR-BROTT** - Personnummer överförs till USA (tredjeland)
- ❌ **Dataskyddslagen 3:10** - INTE "klart motiverat" att synka personnummer till Apple
- ❌ **Artikel 5(1)(c)** - Uppgiftsminimering: UUID är tillräckligt

**Scenario B: person_id = UUID (pseudonym)**
- ✅ Juridiskt korrekt
- ✅ Uppfyller dataminimering
- ✅ Personnummer stannar i IPAK/BER

**Konsekvens vid scenario A:**
- **Artikel 33:** Omedelbar rapportering till IMY (dataintrång - personnummer i tredjeland)
- **Artikel 83(5)(a):** Sanktionsavgift upp till 20 miljoner EUR eller 4% av global omsättning
- **Omedelbar åtgärd:** Stoppa SFTP-sync till ASM + radera personnummer från Apple

**Åtgärd - JURIDISKT OBLIGATORISK:**

**OMEDELBAR VERIFIERING (inom 7 dagar):**

1. **IT-arkitekt kör verifieringsscript:**
   ```sql
   -- Kontrollera om person_id i IPAK innehåller personnummer-liknande format
   SELECT TOP 100 person_id FROM IPAK.Users
   WHERE person_id LIKE '[0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9]%'
   OR person_id LIKE '[0-9][0-9][0-9][0-9][0-9][0-9]-[0-9][0-9][0-9][0-9]'
   OR person_id LIKE '[0-9][0-9][0-9][0-9][0-9][0-9][+][0-9][0-9][0-9][0-9]'
   ```

2. **Kontrollera ASM SFTP CSV-export:**
   - Granska senaste `students.csv` och `staff.csv` från SFTP-upload
   - Verifiera att kolumnen `person_id` INTE innehåller personnummer

3. **Om personnummer hittas:**
   - **OMEDELBAR STOPP** av SFTP-sync till ASM
   - **Radera personnummer från Apple** (kontakta Apple Enterprise Support)
   - **Anmälan till IMY** enligt artikel 33 (inom 72 timmar)
   - **Implementera UUID-mappning i IPAK** (se teknisk lösning nedan)

**Teknisk lösning - UUID-mappning i IPAK:**

```mermaid
flowchart LR
    BER["BER
    personnummer: 199001011234"]
    -->|"SQL/API"| IPAK["IPAK
    UUID: abc123-xyz789
    personnummer: 199001011234
    (STANNAR HÄR)"]

    IPAK -->|"LDAP
    person_id: abc123-xyz789
    EJ personnummer"| AD["AD"]

    AD -->|"SFTP CSV
    person_id: abc123-xyz789"| ASM["ASM (USA)"]

    style IPAK fill:#ffcdd2,stroke:#c62828,stroke-width:3px
    style ASM fill:#ffebee,stroke:#c62828,stroke-width:2px
```

**Ansvarig:** IT-arkitekt + DPO (samordning)
**Tidsfrist:** 7 dagar (verifiering), 30 dagar (åtgärd om personnummer hittas)
**Konsekvens vid ej uppfyllande:** GDPR-brott enligt artikel 87 + Dataskyddslagen 3:10

---

## 6. ARTIKEL 8 + BARNS SÄRSKILDA SKYDD

### 🟡 VARNING #4 (V4): Barns särskilda skydd kräver starkare åtgärder

**Artikel:** Artikel 8 GDPR + GDPR recital 38 + FN:s barnkonvention artikel 16

**GDPR recital 38:**
> "Barn förtjänar särskilt skydd av sina personuppgifter eftersom de kan vara mindre medvetna om de risker, konsekvenser och skyddsåtgärder som gäller"

**Tekniskt fynd:**
- SPV hanterar **barns personuppgifter** (0-18 år)
- ASM synkroniserar namn, e-post, skola, årskurs till USA
- iCloud 200GB per Managed Apple ID (potentiellt känsligt innehåll)
- Chrome Sync för barn <13 år (risk enligt teknisk rapport)

**Juridisk analys:**

**1. Artikel 8 GDPR tillämpas EJ**
- Artikel 8 gäller endast när rättslig grund är artikel 6(1)(a) (samtycke)
- Stockholm stad använder artikel 6(1)(e) (myndighetsutövning)
- **Korrekt bedömning i dokumentet**

**MEN:**

**2. EDPB Statement 02/2020 on children and data protection:**
> "Even when the legal basis is not consent, children remain a particularly vulnerable category of data subjects and their rights need to be safeguarded."

**3. WP29 Opinion 2/2009 on children's personal data:**
> "Children require specific protection when their personal data is collected and used."

**Konsekvens:**
Även om artikel 8 inte tillämpas måste Stockholm stad vidta **förstärkta skyddsåtgärder** för barn enligt **proportionalitetsprincipen** (artikel 5(1)(c)).

**Identifierade risker för barn:**

| Risk | Konsekvens för barnet | Befintlig åtgärd | **Förstärkning krävs** |
|------|-----------------------|------------------|------------------------|
| Identifiering i ASM | Tredje part/USA-myndigheter får elevlistor | Dataminimering (ej personnummer) | ⚠️ Utred pseudonymiserad e-post |
| iCloud 200GB innehåll | Barn kan lagra känsligt material (foton, dagbokstexter) som Apple kan läsa | ISO 27001-certifiering | ⚠️ Informera föräldrar om iCloud-användning |
| Chrome Sync för barn <13 år | Google synkroniserar webbhistorik, lösenord för minderåriga | EU Data Residency | ⚠️ Inaktivera Chrome Sync för barn <13 år |
| GPS-spårning (Jamf Lost Mode) | Barn kan spåras utan föräldrars vetskap | Lost Mode används endast vid enhetsförlust | ⚠️ Informera föräldrar vid aktivering |

**Åtgärd - JURIDISKT REKOMMENDERAD:**

Inom **90 dagar** implementera:

1. **Förstärkt information till föräldrar (artikel 13/14)**
   - Särskild informationssida: `stockholm.se/dataskydd-barn`
   - Innehåll:
     - Vilka personuppgifter som överförs till USA (Apple, Google)
     - Vad är Managed Apple ID och iCloud 200GB
     - Hur föräldrar kan utöva barnets rättigheter (registerutdrag, radering)
     - Kontaktinformation till DPO
   - **Juridisk grund:** Artikel 12(1) - Information ska vara "lättillgänglig och lätt att förstå"

2. **Särskild hantering av barn <13 år**
   - **Chrome Sync:** Inaktivera för barn <13 år (COPPA-compliance även om inte USA-lag)
   - **Managed Apple ID:** Kräv föräldragodkännande för iCloud-aktivering (kan konfigureras i ASM)
   - **Dokumentera i DPIA:** Åldersbaserad behandlingsstrategi

3. **Skyddade boenden och skyddad identitet**
   - Implementera flagga i IPAK: "EJ synkronisering till tredjeland"
   - Manuell granskning av elever med sekretessmarkering enligt OSL 25 kap. 1 §
   - **Juridisk grund:** OSL 25 kap. 1 § (sekretess till skydd för enskild i skolverksamhet)

**Ansvarig:** Verksamhetsansvarig SPV + DPO
**Tidsfrist:** 90 dagar

---

## 7. JURIDISK RISKKLASSIFICERING - SAMMANSTÄLLNING

| Risk-ID | Juridisk grund | Tekniskt fynd | Sannolikhet | Konsekvens | Risknivå | Rekommendation |
|---------|---------------|---------------|-------------|------------|----------|----------------|
| **JR-1** | Artikel 87 + DSL 3:10 | person_id kan vara personnummer i ASM | MEDEL | **MYCKET HÖG** (IMY-sanktion + kränkning) | **KRITISK** | Verifiera inom 7 dagar |
| **JR-2** | Artikel 46 + EDPB Rec 01/2020 | Apple SCC ej verifierad, TIA ofullständig | HÖG | HÖG (olaglig överföring) | **HÖG** | Verifiera SCC inom 30 dagar |
| **JR-3** | Artikel 28(1)(3) | PuBA för Apple/Jamf/Ivanti ej verifierade | HÖG | HÖG (olaglig behandling) | **HÖG** | Inhämta DPA inom 60 dagar |
| **JR-4** | Artikel 5(1)(c) | ASM roster-data för omfattande (middle_name, full namn) | HÖG | MEDEL | **MEDEL** | Dataminimering inom 30 dagar |
| **JR-5** | Artikel 35(7)(c) | Riskbedömning saknar individperspektiv | HÖG | MEDEL (juridisk brist) | **MEDEL** | Komplettera DPIA inom 60 dagar |
| **JR-6** | Artikel 28(2)(4) | Underbiträden ej systematiskt dokumenterade | MEDEL | MEDEL | **MEDEL** | Skapa underbiträdesregister inom 90 dagar |
| **JR-7** | Artikel 6(1)(b) vs (e) | För bred tillämpning av 6(1)(e) för personal | MEDEL | LÅG (juridisk precision) | **LÅG** | Förtydliga inom 90 dagar |
| **JR-8** | EDPB Statement 02/2020 | Barns särskilda skydd kräver förstärkning | MEDEL | MEDEL | **MEDEL** | Implementera åtgärder inom 90 dagar |
| **JR-9** | Artikel 9 | App-inventering kan avslöja hälsouppgifter | LÅG | HÖG (känsliga uppgifter) | **MEDEL** | Analysera och besluta inom 90 dagar |
| **JR-10** | OSL 25 kap. 1 § | Barn i skyddade boenden kan exponeras via ASM | MYCKET LÅG | **MYCKET HÖG** | **MEDEL** | Flagga i IPAK inom 90 dagar |

---

## 8. JURIDISKA REKOMMENDATIONER - PRIORITERAD ÅTGÄRDSPLAN

### AKUTA ÅTGÄRDER (0-30 dagar)

| Prio | Åtgärd | Juridisk grund | Ansvarig | Deadline | Konsekvens vid ej uppfyllande |
|------|--------|---------------|----------|----------|-------------------------------|
| **P1** | **Verifiera att person_id i ASM SFTP är UUID (EJ personnummer)** | Artikel 87 + DSL 3:10 | IT-arkitekt + DPO | **7 dagar** | GDPR-brott, IMY-anmälan, sanktionsavgift |
| **P2** | **Verifiera SCC-avtal med Apple (2021 års SCC, Module Two)** | Artikel 46(2)(c) + 28(3) | Juridisk avdelning | **30 dagar** | Olaglig tredjelandsöverföring |
| **P3** | **Korrigera juridisk formulering: SCC (primär) + CBPR (kompletterande)** | Artikel 46 | GDPR-jurist | **30 dagar** | Juridisk felaktighet i DPIA |
| **P4** | **Ta bort middle_name från ASM SFTP CSV (dataminimering)** | Artikel 5(1)(c) | IT-drift | **30 dagar** | Överdriven databehandling |

### KRITISKA ÅTGÄRDER (30-60 dagar)

| Prio | Åtgärd | Juridisk grund | Ansvarig | Deadline | Konsekvens vid ej uppfyllande |
|------|--------|---------------|----------|----------|-------------------------------|
| **P5** | **Inhämta och granska DPA med Apple, Jamf, Ivanti** | Artikel 28(3) | Juridisk avdelning | **60 dagar** | Olaglig behandling utan PuBA |
| **P6** | **Komplettera TIA med EDPB steg 3 (USA-lagstiftningsanalys)** | EDPB Rec 01/2020 | GDPR-jurist | **60 dagar** | Ofullständig TIA vid IMY-granskning |
| **P7** | **Komplettera DPIA med individperspektiv (barn/personal)** | Artikel 35(7)(c) | Dataskyddsexpert | **60 dagar** | Juridisk brist i DPIA |

### VIKTIGA ÅTGÄRDER (60-90 dagar)

| Prio | Åtgärd | Juridisk grund | Ansvarig | Deadline |
|------|--------|---------------|----------|----------|
| **P8** | Förtydliga rättslig grund för personaldata (6(1)(b) primär) | Artikel 6 + WP29 Opinion 2/2017 | GDPR-jurist | **90 dagar** |
| **P9** | Skapa underbiträdesregister och prenumerera på notifieringar | Artikel 28(2)(4) | IT-chef + DPO | **90 dagar** |
| **P10** | Implementera förstärkt skydd för barn (information till föräldrar) | EDPB Statement 02/2020 | Verksamhetsansvarig SPV | **90 dagar** |
| **P11** | Analysera app-inventering (risk för hälsouppgifter enligt artikel 9) | Artikel 9 | DPO + Verksamhetsansvarig | **90 dagar** |
| **P12** | Implementera flagga i IPAK för "EJ synkronisering till tredjeland" | OSL 25 kap. 1 § | IT-arkitekt | **90 dagar** |

---

## 9. JURIDISK SAMMANFATTNING FÖR CEO OCH LEDNING

### ÖVERGRIPANDE BEDÖMNING

Stockholm stads MDM-miljö uppfyller i huvudsak GDPR:s krav, men **tekniska granskningar har avslöjat juridiska risker** som måste åtgärdas för att undvika:
- Administrativa sanktionsavgifter från IMY (upp till 20 miljoner EUR)
- Skadeståndsanspråk från registrerade (artikel 82)
- Förelägganden om begränsning eller förbud av behandling

### DE 3 STÖRSTA JURIDISKA RISKERNA

**1. PERSONNUMMER-EXPONERING TILL USA (KRITISK)**
- **Risk:** Oklart om personnummer synkas till Apple School Manager i USA
- **Konsekvens:** GDPR-brott enligt artikel 87 + Dataskyddslagen 3:10
- **Åtgärd:** Verifiering inom 7 dagar

**2. SAKNADE PERSONUPPGIFTSBITRÄDESAVTAL (HÖG)**
- **Risk:** Apple, Jamf, Ivanti - PuBA ej verifierade
- **Konsekvens:** Olaglig behandling enligt artikel 28(1)
- **Åtgärd:** Inhämta och granska DPA inom 60 dagar

**3. BARNS IDENTIFIERBARHET I USA-SYSTEM (MEDEL-HÖG)**
- **Risk:** Namn + skola + årskurs = direkt identifiering i Apple
- **Konsekvens:** Kränkning av barns särskilda skydd, risk vid USA-myndighetsbegäran
- **Åtgärd:** Dataminimering + förstärkt information till föräldrar inom 90 dagar

### KOSTNAD VS RISK

**Uppskattad kostnad för åtgärder:**
- IT-resurser: 40-60 timmar (verifieringar, konfigurationsändringar)
- Juridiska resurser: 20-30 timmar (DPA-granskning, DPIA-komplettering)
- Kommunikation: 10 timmar (information till föräldrar)
- **Total: ~70-100 timmar (ca 0,5-1 månadsverk)**

**Potentiell kostnad vid ej åtgärdande:**
- IMY-sanktion vid personnummer-läckage: 10-20 miljoner EUR (artikel 83(5)(a))
- IMY-sanktion vid saknat PuBA: 5-10 miljoner EUR (artikel 83(4)(a))
- Skadeståndsanspråk från registrerade: Enskilda fall kan bli mycket kostsamma
- Mediaexponering och förtroendeförlust: Omätbart men allvarligt

**Slutsats:** Investeringen i åtgärder är **proportionellt mycket lägre** än risken vid ej åtgärdande.

### REKOMMENDATION TILL BESLUTSFATTARE

**JAG REKOMMENDERAR:**

1. ✅ **Godkänn fortsatt drift av MDM-miljön MED VILLKOR** att de 8 kritiska bristerna (KB1-KB8) och prioriterade åtgärderna (P1-P12) åtgärdas enligt tidplan

2. ✅ **Tillsätt omedelbart en tvärfunktionell arbetsgrupp:**
   - DPO (dataskyddsombud) - samordnare
   - IT-arkitekt (teknisk verifiering)
   - Juridisk avdelning (DPA-granskning)
   - Verksamhetsansvarig SPV (barn-perspektiv)
   - CISO (säkerhetsaspekter)

3. ✅ **Upprätta formell uppföljning:**
   - Veckovisa statusmöten under de första 60 dagarna
   - Månatlig rapportering till ledning
   - Omgranskning av DPIA efter 90 dagar

4. ✅ **Förbered för IMY-kontakt om personnummer hittas:**
   - Ha beredskapsplan för artikel 33-anmälan (inom 72 timmar)
   - Förbered kommunikation till registrerade (artikel 34)

### JURIDISK SLUTSATS

**MDM-miljön kan fortsätta drivas, men Stockholm stad måste prioritera åtgärderna för att säkerställa GDPR-compliance och undvika juridiska konsekvenser.**

**Nästa steg:** Presentera denna rapport för IT-chef, DPO, juridisk chef och verksamhetsansvariga inom 7 dagar.

---

**Granskare:** GDPR-jurist, Artikel 35-specialist
**Datum:** 2026-02-02
**Kontakt:** gdpr-jurist@stockholm.se
**Dokumentversion:** 1.0
**Sekretess:** OSL 40 kap. 2 § - Kan vara sekretessbelagd i delar som avslöjar säkerhetsbrister

---

## KÄLLOR OCH REFERENSER

### GDPR och svensk lagstiftning

1. **Dataskyddsförordningen (EU) 2016/679** - https://eur-lex.europa.eu/eli/reg/2016/679/oj
2. **Dataskyddslagen (2018:218)** - https://www.riksdagen.se/sv/dokument-lagar/dokument/svensk-forfattningssamling/dataskyddslag-2018218_sfs-2018-218
3. **Offentlighets- och sekretesslag (2009:400)** - https://www.riksdagen.se/sv/dokument-lagar/dokument/svensk-forfattningssamling/offentlighets--och-sekretesslag-2009400_sfs-2009-400
4. **Skollagen (2010:800)** - https://www.riksdagen.se/sv/dokument-lagar/dokument/svensk-forfattningssamling/skollag-2010800_sfs-2010-800
5. **Kommunallagen (2017:725)** 6 kap. 9 § - God hushållning

### EDPB-riktlinjer

6. **WP29 Guidelines on DPIA (WP248 rev.01)** - https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-data-protection-impact-assessment-dpia-and-determining_en
7. **EDPB Recommendations 01/2020 on measures that supplement transfer tools** - https://www.edpb.europa.eu/our-work-tools/our-documents/recommendations/recommendations-012020-measures-supplement-transfer_en
8. **WP29 Opinion 2/2017 on data processing at work** - https://www.edpb.europa.eu/our-work-tools/our-documents/opinion-art-29-wp/opinion-22017-data-processing-work_en
9. **WP29 Opinion 2/2009 on the protection of children's personal data** - https://www.edpb.europa.eu/our-work-tools/our-documents/opinion-art-29-wp/opinion-22009-protection-childrens-personal-data_en
10. **EDPB Statement 02/2020 on children and data protection** - https://edpb.europa.eu/our-work-tools/our-documents/other-guidance/statement-022020-processing-personal-data-context_en
11. **EDPB Guidelines 4/2019 on Article 25 (Data Protection by Design and by Default)** - https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-42019-article-25-data-protection-design-and_en

### EU-kommissionen och EU-domstolen

12. **Kommissionens genomförandebeslut (EU) 2023/1795** (EU-US Data Privacy Framework) - https://eur-lex.europa.eu/eli/dec_impl/2023/1795/oj
13. **Kommissionens genomförandebeslut (EU) 2021/914** (Standard Contractual Clauses) - https://eur-lex.europa.eu/eli/dec_impl/2021/914/oj
14. **CJEU C-311/18 (Schrems II)** - https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62018CJ0311

### IMY (Integritetsskyddsmyndigheten)

15. **IMY beslut DI-2019-11368** - Offentlig arbetsgivare och artikel 6(1)(e) - https://www.imy.se/
16. **IMY vägledning "Hur du besvarar en begäran om registerutdrag"** (2020) - https://www.imy.se/verksamhet/dataskydd/det-har-galler-enligt-gdpr/introduktion-till-gdpr/de-registrerades-rattigheter/

### Svenska domstolar

17. **Högsta förvaltningsdomstolen HFD 2019 ref. 33** - Sekretessprövning vid utlämning till vårdnadshavare
18. **Arbetsdomstolen AD 2020 nr 23** - Arbetsgivares IT-övervakning

### USA-lagstiftning

19. **FISA Section 702 (50 U.S.C. § 1881a)** - https://www.congress.gov/
20. **Executive Order 14086 (2022)** - Enhancing Safeguards for United States Signals Intelligence - https://www.whitehouse.gov/
21. **Executive Order 12333 (1981, amended)** - United States Intelligence Activities
22. **CLOUD Act (18 U.S.C. § 2713)** - https://www.congress.gov/

### Internationella konventioner

23. **FN:s barnkonvention artikel 16** - Skydd för privatliv - https://www.unicef.org/child-rights-convention
24. **ECHR artikel 8** - Rätt till respekt för privatliv - https://www.echr.coe.int/

### Leverantörsdokumentation

25. **Apple Transparency Report** - https://www.apple.com/legal/transparency/
26. **Apple Data Transfer Agreement - EU** - https://www.apple.com/legal/education/data-transfer-agreements/datatransfer-eu-en.pdf
27. **BBB National Programs - Apple CBPR Certification** - https://bbbprograms.org/programs/cbpr-system

---

*Denna juridiska bedömning utgör expertis enligt GDPR artikel 35(2): "Vid konsekvensbedömningen ska den personuppgiftsansvarige inhämta råd från dataskyddsombudet." Rapporten ska arkiveras tillsammans med DPIA-dokumentet enligt artikel 5(2) (ansvarsskyldighet).*
