# Microsoft 365 - Juridisk GDPR-komplettering

**Dokumentversion:** 1.0
**Datum:** 2026-02-02
**Syfte:** Juridisk analys enligt GDPR för Microsoft 365-personuppgiftsbehandling
**Underlag:** MICROSOFT_365_PERSONUPPGIFTER_DPIA.md
**Målgrupp:** Dataskyddsombud, jurister och personuppgiftsansvariga

---

## Innehållsförteckning

1. [Sammanfattning](#sammanfattning)
2. [Rättslig grund (artikel 6)](#1-rättslig-grund-artikel-6)
3. [Personuppgiftsansvarig och biträde (artikel 28)](#2-personuppgiftsansvarig-och-biträde-artikel-28)
4. [Känsliga personuppgifter (artikel 9)](#3-känsliga-personuppgifter-artikel-9)
5. [Tredjelandsöverföringar (kapitel V - Schrems II)](#4-tredjelandsöverföringar-kapitel-v---schrems-ii)
6. [Rekommendationer och åtgärder](#5-rekommendationer-och-åtgärder)
7. [Referenser](#6-referenser)

---

## Sammanfattning

### Juridisk bedömning

**Status:** Stockholm stad kan använda Microsoft 365 under förutsättning att:
1. Korrekt rättslig grund fastställs för varje användningsfall
2. Giltigt personuppgiftsbiträdesavtal (DPA) finns på plats
3. Transfer Impact Assessment (TIA) genomförs för tredjelandsöverföringar
4. Kompletterande åtgärder implementeras enligt Schrems II

### Identifierade juridiska utmaningar

| Utmaning | Artikel | Prioritet | Status |
|----------|---------|-----------|--------|
| AI-tjänster (Anthropic) med USA-åtkomst | Kapitel V | Hög | Kräver TIA |
| Diagnostikdata till Microsoft Corp (USA) | Kapitel V | Medel | Kräver TIA |
| IMEI-nummer som särskild kategori | Artikel 9 | Medel | Kräver analys |
| Viva Insights arbetsmiljödata | Artikel 9 | Medel | Potentiell hälsodata |
| Rättslig grund för anställdas e-post | Artikel 6.1(e) vs (f) | Låg | Dokumentera |

---

## 1. Rättslig grund (artikel 6)

### 1.1 Ramverk för offentlig sektor

**Primär grund för Stockholm stad:**
- **Artikel 6.1(e)**: Behandling är nödvändig för att utföra en uppgift av allmänt intresse eller som ett led i den personuppgiftsansvariges myndighetsutövning.

**Grund enligt svensk lag:**
- **Offentlighets- och sekretesslagen (2009:400)** - Reglerar myndigheters hantering av allmänna handlingar
- **Lag om kommuners och regioners informationshantering (2022:818)** - Krav på systematisk informationshantering

**Konsekvens:** Stockholm stad behöver INTE samtycke från anställda för att behandla personuppgifter i tjänsteutövning, men måste säkerställa att behandlingen är nödvändig och proportionell enligt artikel 5.

---

### 1.2 Tjänstekategorisering per rättslig grund

#### A. Kommunikation & Samarbete

| Tjänst | Rättslig grund | Motivering |
|--------|----------------|------------|
| **Exchange Online** | 6.1(e) | Nödvändig för myndighetens kommunikation och dokumentation |
| **Microsoft Teams** | 6.1(e) | Nödvändig för intern samverkan och myndighetsutövning |
| **SharePoint Online** | 6.1(e) | Nödvändig för dokumenthantering enligt informationshanteringslagen |
| **OneDrive** | 6.1(e) | Nödvändig för arbetsrelaterad dokumentlagring |

**Juridisk motivering:**
- **Nödvändighet**: Kommunikation är en integrerad del av myndighetens uppgifter
- **Proportionalitet**: Ingen mindre integritetskränkande lösning finns för organisationskommunikation
- **Dokumenterat ändamål**: Tjänsteutövning och myndighetsinformation

**Kompletterande grund vid specifika användningar:**
- **6.1(c)** - Rättslig förpliktelse: Vid arkivering enligt Arkivlagen (1990:782)
- **6.1(f)** - Berättigat intresse: Kan tillämpas för BYOD-scenarios (ej primär)

---

#### B. AI & Copilot

| Tjänst | Rättslig grund | Motivering |
|--------|----------------|------------|
| **Microsoft 365 Copilot Chat** | 6.1(e) | Nödvändig för effektiv myndighetsutövning (produktivitet) |
| **Microsoft Copilot (M365)** | 6.1(e) | Nödvändig för effektiv dokumenthantering |
| **Microsoft Copilot (Power Platform)** | 6.1(e) | Nödvändig för applikationsutveckling i verksamheten |

**KRITISK JURIDISK NOTERING:**

⚠️ **AI-behandling kräver särskild hänsyn:**

1. **Automatiserat beslutsfattande (artikel 22)**
   - Om Copilot används för beslut som får rättslig verkan, krävs ytterligare garantier
   - Stockholm stad måste säkerställa mänsklig granskning av AI-genererade beslut

2. **Transparenskrav (artikel 13-14)**
   - Registrerade måste informeras om att AI används i handläggning
   - Särskilt viktigt vid externa interaktioner (medborgarkontakt)

3. **Förstärkta åtgärder:**
   - Dokumentera AI:ns roll i beslutsprocessen
   - Implementera "human-in-the-loop" för kritiska beslut
   - Regelbunden granskning av AI-utdata för bias och felaktigheter

**Rekommendation:** Skapa särskild AI-policy som definierar tillåtna användningsområden för Copilot i myndighetsutövning.

---

#### C. Produktivitetsappar

| Tjänst | Rättslig grund | Motivering |
|--------|----------------|------------|
| **Microsoft 365 Apps** | 6.1(e) | Nödvändig för dokumentproduktion i tjänsten |
| **Microsoft Forms** | 6.1(e) | Internt: myndighetsutövning<br>Externt: Kan kräva 6.1(a) samtycke |
| **Microsoft Bookings** | 6.1(e) (intern)<br>6.1(a) (extern) | Intern bokning: myndighetsutövning<br>Medborgarbokning: samtycke |
| **Microsoft Stream** | 6.1(e) | Nödvändig för utbildning och dokumentation |
| **Planner** | 6.1(e) | Nödvändig för projekthantering i verksamheten |
| **Sway** | 6.1(e) | Nödvändig för informationsförmedling |
| **Clipchamp** | 6.1(e) | Nödvändig för informationsproduktion |

**Särskilt om externa användare:**

När Stockholm stad samlar in personuppgifter från medborgare via Forms eller Bookings:
- **Rättslig grund beror på ändamål:**
  - Om obligatorisk myndighetshantering: 6.1(e) eller 6.1(c)
  - Om frivillig tjänst: 6.1(a) samtycke
- **Transparenskrav:** Tydlig information enligt artikel 13 vid insamling
- **Samtycke:** Måste vara frivilligt, specifikt, informerat och otvetydigt (artikel 4.11)

**Rekommendation:** Skapa standardmallar för sekretessinformation per tjänst.

---

#### D. Säkerhet & Compliance

| Tjänst | Rättslig grund | Motivering |
|--------|----------------|------------|
| **Microsoft Defender XDR** | 6.1(f) | Berättigat intresse: IT-säkerhet och skydd mot cyberhot |
| **Microsoft Purview** | 6.1(c) | Rättslig förpliktelse: Efterlevnad av GDPR och svensk lag |
| **Microsoft Entra** | 6.1(e) + 6.1(f) | Nödvändig för åtkomstkontroll och berättigat intresse för säkerhet |

**Juridisk motivering för berättigat intresse (artikel 6.1(f)):**

För säkerhetstjänster används ofta 6.1(f) berättigat intresse istället för 6.1(e):
- **Berättigat intresse**: Skydd av IT-system och data
- **Nödvändighet**: Ingen mindre integritetskränkande metod för säkerhet
- **Intresseavvägning**: Säkerhetsintresset överväger integritetsrisken

**VIKTIGT:** Stockholm stad måste dokumentera intresseavvägningen enligt artikel 6.1(f) (Legitimate Interest Assessment, LIA).

**Särskilt om Defender XDR:**
- Behandlar omfattande data (fildata, nätverksdata, platsdata)
- Kräver tydlig dokumentation av proportionalitet
- Personal ska informeras om säkerhetsövervakning

---

#### E. Enhetshantering

| Tjänst | Rättslig grund | Motivering |
|--------|----------------|------------|
| **Microsoft Intune** | 6.1(e) + 6.1(f) | Nödvändig för IT-säkerhet och enhetshantering |
| **Basic Mobility and Security** | 6.1(e) + 6.1(f) | Samma som Intune |
| **Windows 365** | 6.1(e) | Nödvändig för arbetsplatsinfrastruktur |
| **Windows Autopatch** | 6.1(f) | Berättigat intresse: Säkerhetsuppdateringar |
| **Universal Print** | 6.1(e) | Nödvändig för infrastruktur |

**Särskilt om BYOD (Bring Your Own Device):**

När anställdas privata enheter hanteras via Intune:
- **Rättslig grund:** 6.1(a) samtycke (ej myndighetsutövning på privat enhet)
- **Rekommendation:** Använd MAM (Mobile Application Management) istället för MDM
- **Alternativ:** Separera arbets- och privatdata med Android Enterprise Work Profile eller iOS MAM

**Särskilt om Enhanced Device Inventory:**
- Samlar in utökad hårdvarudata
- Kan anses oproportionerlig för grundläggande MDM
- **Rekommendation:** Stäng av om inte specifikt behov finns

---

#### F. Automatisering & Plattform

| Tjänst | Rättslig grund | Motivering |
|--------|----------------|------------|
| **Power Automate** | 6.1(e) | Nödvändig för automatisering av myndighetsuppgifter |
| **Power Apps** | 6.1(e) | Nödvändig för anpassade verksamhetssystem |
| **Power Platform** | 6.1(e) | Nödvändig för applikationsplattform |

**Juridiskt ansvar vid citizen development:**

När icke-IT-personal skapar appar och flöden:
- Stockholm stad förblir personuppgiftsansvarig
- Kräver styrning via DLP-policies och governance
- Skapare måste utbildas i dataskydd

**Rekommendation:** Implementera godkännandeprocess för appar som behandlar personuppgifter.

---

#### G. Projekt & HR

| Tjänst | Rättslig grund | Motivering |
|--------|----------------|------------|
| **Project for the Web** | 6.1(e) | Nödvändig för projekthantering i verksamheten |
| **Project Online** | 6.1(e) | Samma som ovan |
| **Microsoft Viva** | Varierar | Se nedan |

**Viva-tjänster kräver separat analys:**

| Viva-tjänst | Rättslig grund | Särskilda krav |
|-------------|----------------|----------------|
| **Viva Insights (personliga)** | 6.1(a) samtycke<br>ELLER<br>6.1(f) berättigat intresse | **KRITISKT:** Kräver intresseavvägning eller opt-in<br>Rekommendation: Använd opt-in för anställda |
| **Viva Insights (chef/org)** | 6.1(f) berättigat intresse | Aggregerad data, men kräver LIA och transparens |
| **Viva Glint** | 6.1(a) samtycke | Enkäter kräver frivilligt samtycke |

**SÄRSKILD JURIDISK ANALYS: Viva Insights**

Detta är en juridiskt komplex tjänst:

**Problem:**
- Behandlar metadata om arbetsbeteende (e-post, möten)
- Kan användas för prestandautvärdering
- Potentiell artikel 9-data om hälsa (överarbete, stress-indikatorer)

**Lösning:**
1. **Om organisationen har kollektivavtal**: Konsultera fackförbund och genomför MBL-förhandling
2. **Intresseavvägning krävs**: Dokumentera att nytta (arbetsmiljö) överväger risk (övervakning)
3. **Transparens**: Tydlig information till anställda om vad som mäts
4. **Opt-out-möjlighet**: Anställda ska kunna välja bort personliga insikter
5. **Begränsningar**: Chef-/organisationsinsikter ska ALDRIG användas för disciplinära åtgärder

**Rekommendation:** Använd INTE Viva Insights utan föregående rättslig bedömning och MBL-förhandling.

---

### 1.3 Dokumentationskrav

Enligt artikel 5.2 (ansvarsskyldighet) måste Stockholm stad dokumentera:

1. **För varje system:**
   - Vilken rättslig grund som används
   - Varför behandlingen är nödvändig
   - Proportionalitetsbedömning

2. **Vid användning av 6.1(f) berättigat intresse:**
   - Legitimate Interest Assessment (LIA)
   - Intresseavvägning dokumenterad
   - Registrerades intressen bedömda

3. **Vid användning av 6.1(a) samtycke:**
   - Samtycke är frivilligt (inga negativa konsekvenser vid avslag)
   - Samtycke är specifikt (tydligt vad som godkänns)
   - Samtycke är informerat (tydlig information getts)
   - Samtycke är otvetydigt (aktiv handling krävs)

**Verktyg för dokumentation:**
- Behandlingsregister enligt artikel 30
- DPIA enligt artikel 35 (krävs för Defender XDR, Viva Insights, AI-tjänster)

---

## 2. Personuppgiftsansvarig och biträde (artikel 28)

### 2.1 Rollfördelning

```
┌─────────────────────────────────────────────────────────────┐
│  PERSONUPPGIFTSANSVARIG (artikel 4.7)                       │
│  ═══════════════════════════════════════════════════════════│
│  Stockholm stad                                             │
│  - Bestämmer ändamål och medel                              │
│  - Juridiskt ansvarig enligt GDPR                           │
│  - Svarar mot registrerade (DSR)                            │
│  - Ansvarar för rättslig grund                              │
└─────────────────────────────────────────────────────────────┘
                          │
                          │ Personuppgiftsbiträdesavtal (DPA)
                          │ enligt artikel 28
                          ▼
┌─────────────────────────────────────────────────────────────┐
│  PERSONUPPGIFTSBITRÄDE (artikel 4.8)                        │
│  ═══════════════════════════════════════════════════════════│
│  Microsoft Corporation / Microsoft Ireland Operations Ltd  │
│  - Behandlar data på uppdrag av Stockholm stad              │
│  - Får ENDAST behandla enligt instruktioner                 │
│  - Måste ha PuBA enligt artikel 28.3                        │
│  - Ansvarar för säkerhetsåtgärder (artikel 32)             │
└─────────────────────────────────────────────────────────────┘
                          │
                          │ Underbiträdesavtal
                          │ enligt artikel 28.2 och 28.4
                          ▼
┌─────────────────────────────────────────────────────────────┐
│  UNDERBITRÄDEN (artikel 28.4)                               │
│  ═══════════════════════════════════════════════════════════│
│  - Anthropic (AI-modeller för Copilot)                     │
│  - Azure-underleverantörer (datacenterpartners)            │
│  - Tredjepartstjänster (specifika connectors)              │
│  - Måste godkännas av Stockholm stad                        │
│  - Samma skyldigheter som huvudbiträde                      │
└─────────────────────────────────────────────────────────────┘
```

---

### 2.2 Krav på personuppgiftsbiträdesavtal (PuBA/DPA)

**Juridisk grund:** Artikel 28.3 GDPR

**Obligatoriska avtalselement:**

| Krav enligt artikel 28.3 | Microsoft DPA | Verifiering nödvändig |
|--------------------------|---------------|-----------------------|
| **(a)** Behandla endast på dokumenterad instruktion | ✅ Avsnitt 3 | Kontrollera att stadens användning är inom instruktion |
| **(b)** Säkerställa sekretess för personer som behandlar data | ✅ Avsnitt 4 | - |
| **(c)** Säkerhetsåtgärder enligt artikel 32 | ✅ Avsnitt 6 | Verifiera att åtgärder är adekvata |
| **(d)** Villkor för underbiträden | ✅ Avsnitt 5 | **KRITISKT:** Granska underbiträdeslista |
| **(e)** Bistånd vid registrerades rättigheter | ✅ Avsnitt 8 | Testa DSR-process |
| **(f)** Bistånd vid säkerhetsincidenter och DPIA | ✅ Avsnitt 6, 7 | Verifiera incidenthanteringsprocess |
| **(g)** Radera eller återlämna data efter uppdrag | ✅ Avsnitt 11 | Testa borttagningsprocess |
| **(h)** Tillhandahålla information för revision | ✅ Avsnitt 9 | Granska revisionsrättigheter |

---

### 2.3 Microsofts personuppgiftsbiträdesavtal

**Aktuellt avtal:**
- **Microsoft Products and Services Data Protection Addendum (DPA)**
- **Version:** Senaste versionen publicerad på https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA
- **Omfattning:** Alla Microsoft 365-tjänster

**Avtalsstrukturen:**

```
Microsoft DPA
├── Core Terms (Huvudavtalet)
│   ├── Definitions
│   ├── Data Processing Terms (art. 28.3)
│   └── Security Practices
├── Attachment 1: Security Measures (art. 32)
├── Attachment 2: Data Transfers (Kapitel V)
│   ├── Standard Contractual Clauses (SCC)
│   └── EU Data Boundary Commitment
├── Attachment 3: Data Subject Requests (art. 15-22)
└── Product-Specific Terms
    ├── Microsoft 365
    ├── Azure
    └── Dynamics 365
```

**KRITISK GRANSKNING KRÄVS:**

⚠️ **Stockholm stad måste verifiera:**

1. **Att DPA:t är ingånget**
   - Kontrollera licensavtal
   - DPA är automatiskt inkluderat i Enterprise Agreement (EA) och Microsoft Customer Agreement (MCA)
   - **Åtgärd:** Be juridisk enhet bekräfta att DPA gäller för stadens avtal

2. **Att DPA:t följer aktuella SCC**
   - Microsoft uppdaterade till EU-kommissionens SCC 2021 (beslut 2021/914)
   - **Åtgärd:** Verifiera att Attachment 2 refererar till SCC 2021, INTE gamla Privacy Shield-mekanismen

3. **Att underbiträden är godkända**
   - Artikel 28.2: Biträde får inte anlita underbiträde utan föregående skriftligt godkännande
   - Microsoft använder "generellt godkännande" med opt-out-möjlighet
   - **Åtgärd:** Granska underbiträdeslista (se avsnitt 2.4)

---

### 2.4 Underbiträden (artikel 28.2 och 28.4)

**Juridisk ram:**

**Artikel 28.2:**
> "Personuppgiftsbiträdet får inte anlita ett annat personuppgiftsbiträde utan föregående särskilt eller generellt skriftligt godkännande av den personuppgiftsansvarige."

**Artikel 28.4:**
> "Om personuppgiftsbiträdet anlitar ett annat personuppgiftsbiträde för att utföra särskilda behandlingsaktiviteter för den personuppgiftsansvariges räkning, ska samma skyldigheter avseende dataskydd som fastställs i avtalet mellan den personuppgiftsansvarige och personuppgiftsbiträdet [...] åläggas det andra personuppgiftsbiträdet."

---

**Microsofts underbiträdesmodell:**

Microsoft använder **generellt godkännande** (artikel 28.2 andra stycket):
- Stockholm stad godkänner i förväg att Microsoft anlitar underbiträden
- Microsoft måste informera om ändringar minst 30 dagar i förväg
- Stockholm stad kan invända (opt-out) om ny underbiträde är oacceptabel

**KRITISKA UNDERBITRÄDEN FÖR MICROSOFT 365:**

| Underbiträde | Tjänst | Land | Datatyp | Juridisk utmaning |
|--------------|--------|------|---------|-------------------|
| **Anthropic** | Copilot (vissa modeller) | USA | Prompts, svar | Schrems II, FISA 702 |
| **OpenAI** | (Historiskt i Copilot) | USA | Prompts | Schrems II |
| **Azure-underleverantörer** | Infrastruktur | Globalt | Kunddata | EU Data Boundary-undantag |
| **Telemetri-partners** | Diagnostikdata | USA | Telemetri | Schrems II |
| **Power Platform-connectors** | Varierar | Varierar | Flödesdata | Per connector |

**Källdokument för underbiträden:**
- https://learn.microsoft.com/en-us/microsoft-365/enterprise/microsoft-365-sub-processors
- https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA (Bilaga om underbiträden)

---

**ÅTGÄRD KRÄVS:**

Stockholm stad måste:

1. **Granska aktuell underbiträdeslista:**
   - Ladda ner från Microsofts portal
   - Identifiera underbiträden i tredjeland (särskilt USA)
   - Dokumentera godkännande i behandlingsregister

2. **Implementera övervakningsprocess:**
   - Prenumerera på Microsofts notifieringstjänst för ändringar
   - Etablera process för att utvärdera nya underbiträden
   - Definiera kriterier för när invändning (opt-out) ska ske

3. **Särskilt för Anthropic (Copilot):**
   - Genomför Transfer Impact Assessment (se avsnitt 4)
   - Överväg att stänga av Copilot-funktioner som använder Anthropic
   - Alternativt: Dokumentera riskacceptans och kompletterande åtgärder

**Rekommendation:** Skapa underbiträdesregister som levande dokument.

---

### 2.5 Revisionsrättigheter (artikel 28.3(h))

**Juridisk grund:**
> "Personuppgiftsbiträdet ska [...] tillhandahålla all information som är nödvändig för att visa att de skyldigheter som fastställs i denna artikel har fullgjorts och ska tillåta och medverka till granskningar, inbegripet inspektioner, som utförs av den personuppgiftsansvarige eller en annan granskare som bemyndigats av denne."

**Microsofts erbjudande:**

| Revisionsmetod | Tillgängligt | Kommentar |
|----------------|--------------|-----------|
| **SOC 2 Type II-rapporter** | ✅ | Oberoende revision av säkerhetskontroller |
| **ISO 27001-certifiering** | ✅ | Internationell standard för informationssäkerhet |
| **Kundgranskningsverktyg** | ✅ | Compliance Manager, Secure Score |
| **On-site-revision** | ⚠️ Begränsad | Kräver särskilt avtal, oftast inte praktiskt |

**Praktisk tillämpning:**

Stockholm stad kan INTE rimligen genomföra fysisk revision av Microsofts datacenter, men kan:
1. Granska SOC 2-rapporter (begär från Microsoft-representant)
2. Använda Compliance Manager för att verifiera kontroller
3. Kräva årlig bekräftelse på efterlevnad av DPA

**Rekommendation:** Acceptera certifieringar som revisionsbevis, men dokumentera detta i behandlingsregister.

---

### 2.6 Incidenthantering (artikel 33-34)

**Ansvarsfördelning:**

| Aktivitet | Ansvarig | Tidsfrist |
|-----------|----------|-----------|
| Upptäcka säkerhetsincident | Microsoft (PuB) | Omedelbart |
| Notifiera Stockholm stad | Microsoft (PuB) | Utan onödigt dröjsmål |
| Bedöma om anmälan till IMY krävs | Stockholm stad (PuA) | Inom 72 timmar |
| Anmäla till IMY | Stockholm stad (PuA) | Inom 72 timmar |
| Informera registrerade | Stockholm stad (PuA) | Utan onödigt dröjsmål |

**Microsofts åtagande:**

Enligt DPA avsnitt 6 ska Microsoft notifiera Stockholm stad om:
- Arten av säkerhetsincidenten
- Kategorier och antal registrerade som påverkats
- Möjliga konsekvenser
- Åtgärder som vidtagits eller föreslås

**KRITISK ÅTGÄRD:**

Stockholm stad måste:
1. **Etablera incidentmottagning:**
   - Definiera kontaktpunkt för Microsofts notifieringar
   - Skapa beslutsprocess för IMY-anmälan
   - Testa kommunikationsväg (tabletop exercise)

2. **Dokumentera process:**
   - Flödesschema för incidenthantering
   - Mallar för IMY-anmälan
   - Mallar för information till registrerade

**Rekommendation:** Inkludera Microsoft-incident-scenario i stadens IT-säkerhetsövningar.

---

## 3. Känsliga personuppgifter (artikel 9)

**Juridisk grund:** Artikel 9.1 GDPR

> "Behandling av personuppgifter som avslöjar ras eller etniskt ursprung, politiska åsikter, religiös eller filosofisk övertygelse eller medlemskap i fackförening och behandling av genetiska uppgifter, biometriska uppgifter för att entydigt identifiera en fysisk person, uppgifter om hälsa eller uppgifter om en fysisk persons sexualliv eller sexuella läggning ska vara förbjuden."

**Undantag:** Artikel 9.2 listar specifika undantag som tillåter behandling.

---

### 3.1 Identifiering av artikel 9-uppgifter i Microsoft 365

| Uppgiftstyp | Tjänst | Artikel 9-kategori | Bedömning | Juridiskt undantag |
|-------------|--------|--------------------|-----------|--------------------|
| **IMEI-nummer** | Intune | Möjligen biometriska data | ⚠️ Gråzon | 9.2(b) Arbetsrätt |
| **Personnummer** | Alla (AD-attribut) | Känsligt enligt svensk lag | ⚠️ Högrisk | Databeskyttelsesförordningen art. 87 + SFS |
| **IP-adress + beteende** | Defender XDR | Möjligen profilering | ✅ Okänsligt (men särskild kategori under vissa omständigheter) | 9.2(f) Rättsliga anspråk |
| **E-post/mötesmetadata** | Viva Insights | Möjligen hälsodata (indirekt) | ⚠️ Högrisk | 9.2(b) Arbetsrätt + intresseavvägning |
| **Frånvarodata** | Outlook-kalender | Hälsodata (om sjukskrivning) | ⚠️ Högrisk | 9.2(b) Arbetsrätt |
| **Facial recognition** | INGA tjänster | Biometriska data | ✅ Ej tillämpligt | - |
| **Genetiska data** | INGA tjänster | Genetiska data | ✅ Ej tillämpligt | - |

---

### 3.2 Detaljerad analys per uppgiftstyp

#### A. IMEI-nummer (Intune)

**Vad är IMEI:**
International Mobile Equipment Identity - Unikt 15-siffrigt nummer för mobiltelefoner.

**Juridisk frågeställning:**
Utgör IMEI biometriska uppgifter enligt artikel 9?

**Analys:**

**Definition biometriska uppgifter (artikel 4.14):**
> "personuppgifter som är resultatet av en särskild teknisk behandling av uppgifter om en fysisk persons fysiska, fysiologiska eller beteendemässiga särdrag och som möjliggör eller bekräftar entydig identifiering av denna fysiska person, såsom ansiktsbilder eller daktyloskopiska uppgifter"

**Argument FÖR artikel 9-klassificering:**
- IMEI är kopplat till en specifik enhet som används av en specifik person
- Kan användas för att spåra en persons fysiska position
- I kombination med annan data kan det avslöja beteendemönster

**Argument MOT artikel 9-klassificering:**
- IMEI identifierar en ENHET, inte en person direkt
- IMEI är inte resultatet av biologiska eller fysiologiska särdrag
- WP29/EDPB har inte klassificerat IMEI som biometriska data

**EDPB:s vägledning:**
EDPB har inte explicit uttalat sig om IMEI, men Opinion 4/2007 om begreppet personuppgifter indikerar att enhetsidentifierare normalt INTE är artikel 9-data.

**Slutsats:**
**IMEI är INTE artikel 9-data, men är personuppgifter enligt artikel 4.1.**

**Konsekvens för Stockholm stad:**
- Artikel 6-behandling gäller (artikel 6.1(e) eller 6.1(f))
- Särskilda skyddsåtgärder rekommenderas ändå:
  - Begränsa tillgång till IMEI-data
  - Logga vem som läser IMEI
  - Använd endast för MDM-ändamål (inte marknadsföring eller profilering)

**Lagringstid:** Radera IMEI när enheten avregistreras från Intune.

---

#### B. Personnummer (Swedish Personal Identity Number)

**Vad är personnummer:**
Personnummer (ÅÅMMDD-XXXX) regleras av Folkbokföringslagen (1991:481).

**Juridisk status:**

**EU-nivå:**
Artikel 87 GDPR tillåter medlemsstater att "precisera villkoren" för behandling av nationella identifikationsnummer.

**Svensk lag:**
**Dataskyddsförordningens tillämplighet SFS 2018:218** och **Offentlighets- och sekretesslagen (2009:400)** reglerar personnummerhantering.

**Huvudregel:** Personnummer får ENDAST behandlas om det:
1. Är klart motiverat med hänsyn till ändamålet
2. Ändamålet inte kan tillgodoses på annat sätt
3. Är nödvändigt för säker identifiering

**Är personnummer artikel 9-data?**

**NEJ** - Personnummer är INTE särskild kategori enligt artikel 9, MEN:
- Personnummer är **särskilt skyddsvärt** enligt svensk lag
- Kräver **starkare motivering** än vanliga personuppgifter
- **Strukturerad behandling** (synligt i formulär, databaser) kräver extra försiktighet

**Användning i Microsoft 365:**

| Tjänst | Lagrar personnummer | Motivering | Godkänt |
|--------|---------------------|------------|---------|
| **Entra ID (Azure AD)** | Ja (som Employee ID) | Unik identifiering i HR-system | ✅ Om nödvändigt |
| **Exchange** | Ja (om i signatur/e-post) | Identifiering i myndighetsutövning | ⚠️ Undvik om möjligt |
| **SharePoint** | Ja (i dokument) | Ärendehantering, handläggning | ✅ Om nödvändigt |
| **Forms** | Nej | Insamling från medborgare | ❌ Undvik, använd alternativ ID |
| **Viva Glint** | Nej | Enkäter ska vara pseudonymiserade | ❌ Ej motiverat |

**Rekommendationer:**

1. **Dataminimering:**
   - Använd INTE personnummer i Entra ID om intern ID-kod fungerar
   - Maskera personnummer i loggar och gränssnitt (visa XXXXXX-XXXX)
   - Begränsa sökning på personnummer till specifika roller

2. **Tekniska åtgärder:**
   - Kryptera fält som innehåller personnummer
   - Logga all åtkomst till personnummer
   - Använd DLP-policies (Data Loss Prevention) för att förhindra läckage

3. **Organisatoriska åtgärder:**
   - Dokumentera varje system där personnummer används
   - Genomför regelbunden granskning: Behövs personnummer fortfarande?
   - Utbilda personal om särskild försiktighet med personnummer

**Rättsligt undantag vid nödvändighet:**
- **Artikel 6.1(e)**: Myndighetsutövning (om nödvändigt för identifiering)
- **Artikel 6.1(c)**: Rättslig förpliktelse (t.ex. Pensionsmyndigheten kräver personnummer)

---

#### C. Viva Insights - Arbetsmiljödata som potentiell hälsodata

**Juridisk frågeställning:**
Utgör metadata om arbetsbeteende (möten, e-post, arbetstid) hälsodata enligt artikel 9?

**Vad Viva Insights mäter:**
- Antal e-postmeddelanden skickade/mottagna
- Tid spenderad i möten
- Arbetstid utanför normal kontorstid
- Samarbetsmönster (vem arbetar med vem)
- "Focus time" (ostörd arbetsblockstid)

**Definition hälsodata (artikel 4.15):**
> "personuppgifter som rör en fysisk persons fysiska eller psykiska hälsa, inbegripet tillhandahållande av hälso- och sjukvårdstjänster, genom vilka information om dennes hälsostatus framkommer"

**Analys:**

**Metadata i sig är INTE hälsodata**, men:
- **Indirekt slutledning:** Omfattande övertid + få möten kan indikera stress eller utbrändhet
- **Kombination med annan data:** Om kopplat till frånvaro kan det avslöja hälsostatus
- **Arbetsgivares användning:** Om data används för att bedöma arbetsförmåga blir det hälsorelaterat

**EDPB:s vägledning:**
- **Guidelines 3/2019 on processing of personal data through video devices:** Beteendedata kan bli hälsodata om de används för att dra slutsatser om hälsa
- **WP29 Opinion 02/2017 on data processing at work:** Arbetsgivare måste vara försiktig med omfattande övervakning

**Juridisk slutsats:**

**Viva Insights-data är INTE per definition artikel 9-data, MEN:**

⚠️ **Högrisk-scenario:**
Om Stockholm stad använder Viva-data för:
- Prestandautvärdering
- Disciplinära åtgärder
- Identifiera "underpresterare"

Då kan data anses avslöja hälsa indirekt och kräver artikel 9.2-undantag.

**Rättsligt säkert scenario:**

Om Stockholm stad använder Viva-data för:
- Aggregerad analys (minst 5 personer, differential privacy)
- Individuella insikter ENDAST synliga för användaren själv
- Förbättring av arbetsmiljö (ej disciplinära åtgärder)

Då räcker artikel 6.1(f) berättigat intresse med intresseavvägning.

**Rekommendationer:**

1. **Tekniska åtgärder:**
   - Aktivera ENDAST personliga insikter (self-service)
   - STÄNG AV chef- och organisationsinsikter om inte MBL-förhandlat
   - Sätt minimum-tröskel till minst 10 personer (ej 5)
   - Aktivera differential privacy

2. **Organisatoriska åtgärder:**
   - Klargör i policy: "Viva-data får ALDRIG användas för prestandabedömning"
   - Genomför MBL-förhandling med fackförbund
   - Erbjud opt-out för anställda
   - Transparens: Informera vad som mäts och varför

3. **Rättslig grund:**
   - För personliga insikter: 6.1(f) berättigat intresse + intresseavvägning
   - För chef-insikter: 6.1(f) berättigat intresse + MBL-förhandling + DPIA
   - Om data kopplas till hälsa: Kräver artikel 9.2(b) undantag (arbetsrätt)

**Slutsats för Stockholm stad:**
**Använd INTE Viva Insights utan föregående juridisk granskning och arbetsmiljöförhandling.**

---

#### D. Frånvarodata och sjukskrivning

**Scenario:**
Outlook-kalender visar frånvaro, och anställda kan märka möten som "sjuk".

**Juridisk analys:**

**Klart hälsodata:**
- Information om sjukskrivning
- Läkarbesök i kalender
- Specifik diagnos (om angiven)

**Gråzon:**
- Allmän frånvaro utan orsak
- "Out of Office" utan specifikation

**Slutsats:**
**Sjukfrånvaro är ALLTID artikel 9-hälsodata.**

**Rättsligt undantag:**

**Artikel 9.2(b):**
> "Behandling är nödvändig för att den personuppgiftsansvarige eller den registrerade ska kunna fullgöra sina skyldigheter och utöva sina särskilda rättigheter inom arbetsrätten och rätten till social trygghet och socialt skydd"

**Kompletterande svensk lag:**
- **Lagen om behandling av personuppgifter i arbetslivet (anställningsdatalagen)** - Ej antagen ännu, men under diskussion
- **Arbetsmiljölagen (1977:1160)** - Arbetsgivare ska dokumentera sjukfrånvaro

**Stockholm stads ansvar:**

1. **Dataminimering:**
   - Samla ENDAST in att anställd är frånvarande
   - INTE varför (sjuk, vab, semester bör vara separata kategorier, men specificera inte diagnos)
   - Lagra sjukfrånvaro separat från kalender (HR-system, ej Exchange)

2. **Åtkomstkontroll:**
   - Endast HR och närmaste chef ska ha tillgång till frånvarorsak
   - Kollegor ska endast se "OOF" utan detaljer

3. **Lagringstid:**
   - Sjukfrånvaro: 2 år (Arbetsmiljöverket krav)
   - Personlig kalender: Användarens kontroll

**Rekommendation:**
Använd INTE Outlook-kalender för sjukfrånvarodokumentation. Använd dedikerat HR-system med bättre åtkomstkontroll.

---

### 3.3 Konsekvenser av artikel 9-klassificering

Om uppgifter klassificeras som artikel 9 krävs:

1. **Rättsligt undantag enligt artikel 9.2**
   - Dokumentera vilket undantag som används
   - Säkerställ att undantagets villkor är uppfyllda

2. **DPIA enligt artikel 35**
   - Artikel 9-behandling är "high-risk" och kräver DPIA
   - Stockholm stad måste genomföra DPIA för Viva Insights om chef-insikter används

3. **Förstärkta säkerhetsåtgärder (artikel 32)**
   - Kryptering av data vid vila och överföring
   - Striktare åtkomstkontroll
   - Särskild loggning och övervakning

4. **Information till registrerade (artikel 13-14)**
   - Klargör att känsliga uppgifter behandlas
   - Specificera rättsligt undantag
   - Tydliga lagringstider

---

### 3.4 Sammanfattande rekommendationer - Artikel 9

| Uppgiftstyp | Artikel 9-status | Åtgärd krävs |
|-------------|------------------|--------------|
| **IMEI** | Nej | Standard artikel 6-behandling, men begränsa åtkomst |
| **Personnummer** | Nej (men särskilt skyddsvärt) | Dataminimering, DLP-policies, dokumentera nödvändighet |
| **Viva Insights** | Potentiellt ja (om kopplat till hälsa) | MBL-förhandling, DPIA, opt-out, policy mot disciplinär användning |
| **Sjukfrånvaro** | Ja | Separat HR-system, strikt åtkomstkontroll, lagringstid 2 år |

---

## 4. Tredjelandsöverföringar (kapitel V - Schrems II)

### 4.1 Juridiskt ramverk

**Grundprincip (artikel 44):**
> "Alla bestämmelser i detta kapitel ska tillämpas för att säkerställa att den skyddsnivå för fysiska personer som säkerställs genom denna förordning inte undergrävs."

**Tredjeland:** Land utanför EES som INTE har adequacy decision från EU-kommissionen.

**USA är tredjeland:** Privacy Shield ogiltigförklarades i Schrems II (C-311/18, 2020-07-16).

---

### 4.2 Överföringsmekanismer (artikel 45-46)

| Mekanism | Artikel | Status för USA | Microsoft-tillämpning |
|----------|---------|----------------|----------------------|
| **Adequacy decision** | 45 | ❌ Nej (Privacy Shield ogiltigförklarad) | EU-US Data Privacy Framework (DPF) 2023 |
| **Standard Contractual Clauses (SCC)** | 46.2(c) | ✅ Ja | Inkluderat i Microsoft DPA |
| **Binding Corporate Rules (BCR)** | 46.2(b) | ✅ Ja | Microsoft har BCR |
| **Derogations** | 49 | ⚠️ Endast undantag | Ej tillämpligt för M365 |

---

### 4.3 Schrems II-domen och konsekvenser

**C-311/18 Data Protection Commissioner v Facebook Ireland and Maximillian Schrems (Schrems II)**

**Domslut (förenklat):**
1. **Privacy Shield ogiltigförklarad:** USA har inte adekvat skyddsnivå på grund av FISA 702 och E.O. 12333.
2. **SCC är fortfarande giltiga:** Men kräver case-by-case-bedömning (Transfer Impact Assessment, TIA).
3. **Personuppgiftsansvarig ansvar:** Exportören måste verifiera att skyddet är effektivt i mottagarlandet.
4. **Kompletterande åtgärder:** Om mottagarlandets lagar undergräver skyddet måste tekniska/organisatoriska åtgärder läggas till.

**Konsekvens för Stockholm stad:**
Stockholm stad kan INTE blint förlita sig på SCC. För varje överföring till USA krävs:
1. Transfer Impact Assessment (TIA)
2. Bedömning av amerikanska övervakningslagar
3. Kompletterande åtgärder om nödvändigt

---

### 4.4 EU-US Data Privacy Framework (DPF)

**Status:**
- **Antaget:** 10 juli 2023 (Commission Implementing Decision (EU) 2023/1795)
- **Ersätter:** Privacy Shield
- **Syfte:** Adequacy decision för USA-företag som certifierar sig

**Vad är DPF:**
- Amerikanska företag kan självcertifiera efterlevnad av DPF-principer
- Certifierade företag får adequacy-status för dataöverföringar
- Övervakas av Federal Trade Commission (FTC) och U.S. Department of Commerce

**Microsoft status:**
- ✅ Microsoft Corporation är certifierad under DPF
- ✅ Certifiering verifierad på: https://www.dataprivacyframework.gov/

**Juridisk osäkerhet:**

⚠️ **DPF kommer troligen att utmanas i domstol:**
- Samma strukturella problem som Privacy Shield (FISA 702, E.O. 12333)
- Max Schrems har redan aviserat "Schrems III"-talan
- Förväntas ogiltigförklaras inom 2-5 år

**Rekommendation:**
**Förlita dig INTE enbart på DPF. Genomför TIA även för DPF-certifierade företag.**

---

### 4.5 Amerikanska övervakningslagar

För att genomföra TIA måste Stockholm stad förstå relevanta amerikanska lagar:

#### A. Foreign Intelligence Surveillance Act (FISA)

**Section 702:**
- Tillåter NSA att övervaka icke-amerikanska medborgare utanför USA
- Riktar sig mot utländsk underrättelseverksamhet
- Ingen individuell domstolsprövning krävs
- Datatjänstleverantörer kan tvingas lämna ut data

**Relevans för Microsoft:**
Microsoft är "electronic communication service provider" under FISA 702 och kan tvingas lämna ut data.

**Begränsningar (införda efter Schrems II):**
- Executive Order 14086 (2022): Begränsar massövervakning
- Data Privacy Framework-certifiering: Microsoft måste rapportera FISA-förfrågningar

**Slutsats:** Risk finns fortfarande, men är begränsad.

#### B. Executive Order 12333

- Tillåter CIA och militär underrättelseverksamhet
- INGEN domstolsprövning
- Kan användas för att avlyssna datakablar utanför USA

**Relevans:** Om data transiterar genom USA kan E.O. 12333 användas.

#### C. CLOUD Act (Clarifying Lawful Overseas Use of Data Act)

- Ger amerikanska myndigheter rätt att kräva data lagrad utanför USA
- Gäller om företaget är "under USA:s jurisdiktion"
- Microsoft måste följa CLOUD Act även för data i EU

**Slutsats:** EU Data Boundary skyddar INTE mot CLOUD Act.

---

### 4.6 Transfer Impact Assessment (TIA) - Krav och process

**Juridisk grund:**
- **EDPB Recommendations 01/2020 on measures that supplement transfer tools**
- **Schrems II-domen** (C-311/18)

**TIA-process i sex steg:**

```
1. KARTLÄGG ÖVERFÖRINGEN
   ├── Vilka data överförs?
   ├── Till vilket land?
   ├── Till vilket företag?
   └── För vilket ändamål?

2. IDENTIFIERA ÖVERFÖRINGSVERKTYG
   ├── SCC?
   ├── DPF?
   ├── BCR?
   └── Adequacy decision?

3. BEDÖM MOTTAGARLANDETS LAGAR
   ├── Finns lagar som ger myndigheter åtkomst till data?
   ├── Hur omfattande är åtkomsten?
   ├── Finns rättsmedel för registrerade?
   └── Är skyddsnivån likvärdig med EU?

4. BEDÖM FAKTISK ÅTKOMSTRISK
   ├── Har mottagarlandet myndigheter begärt åtkomst tidigare?
   ├── Är data av intresse för underrättelsetjänster?
   ├── Omfattas mottagaren av övervakningslagar?
   └── Har mottagaren genomgått transparensrapport?

5. IDENTIFIERA KOMPLETTERANDE ÅTGÄRDER
   ├── Tekniska: kryptering, pseudonymisering
   ├── Organisatoriska: åtkomstkontroll, avtal
   └── Juridiska: avtalsklausuler, rätt att invända

6. DOKUMENTERA OCH BESLUTA
   ├── Kan överföringen genomföras säkert?
   ├── Är kompletterande åtgärder tillräckliga?
   └── Om nej: Stoppa överföringen eller använd alternativ leverantör
```

---

### 4.7 TIA för Microsoft 365-tjänster

#### TIA-mall för Stockholm stad

**ÖVERFÖRING 1: Diagnostikdata till Microsoft Corporation (USA)**

**1. KARTLÄGGNING**
- **Data:** Optional Diagnostic Data (telemetri, användningsstatistik, prestandamätning)
- **Mottagarland:** USA
- **Mottagare:** Microsoft Corporation, Redmond, WA
- **Ändamål:** Produktförbättring, felsökning

**2. ÖVERFÖRINGSVERKTYG**
- ✅ Standard Contractual Clauses (SCC 2021) - Microsoft DPA Attachment 2
- ✅ EU-US Data Privacy Framework (DPF) - Microsoft certifierad
- ✅ Microsoft Binding Corporate Rules (BCR)

**3. MOTTAGARLANDETS LAGAR**
- ⚠️ FISA Section 702 - Microsoft kan tvingas lämna ut data
- ⚠️ CLOUD Act - USA kan begära data även lagrad i EU
- ⚠️ Executive Order 12333 - Möjlig avlyssning vid transit

**4. FAKTISK ÅTKOMSTRISK**
- **Har Microsoft fått FISA-förfrågningar?** Ja (enligt transparensrapport)
- **Omfattas diagnostikdata?** Möjligen (om kopplat till "foreign intelligence")
- **Innehåller data känslig information?** NEJ (om "Required" diagnostic level)
- **Kan data identifiera Stockholms stads verksamhet?** JA (tenant-ID finns)

**Riskbedömning:** 🟡 MEDEL (om "Required"), 🔴 HÖG (om "Optional")

**5. KOMPLETTERANDE ÅTGÄRDER**

| Åtgärd | Typ | Effektivitet | Implementering |
|--------|-----|--------------|----------------|
| Sätt diagnostik till "Required" | Teknisk | Hög | Group Policy |
| Pseudonymisera tenant-identifierare | Teknisk | Medel | Ej möjligt för M365 |
| Avtal om notifiering vid FISA-förfrågan | Juridisk | Låg | Inkluderat i DPF |
| Årlig granskning av transparensrapport | Organisatorisk | Låg | Process etableras |
| Kräv att Microsoft invänder mot FISA | Juridisk | Medel | Inkluderat i DPF |

**6. BESLUT**

✅ **Överföringen kan godkännas under följande villkor:**
- Diagnostikdata MÅSTE sättas till "Required"-nivå
- Optional Diagnostic Data MÅSTE stängas av
- Stockholm stad ska årligen granska Microsofts transparensrapport
- Vid indikation på ökad FISA-användning ska överföringen omprövas

**Dokumenterat av:** [Dataskyddsombud/Jurist]
**Datum:** 2026-02-02
**Nästa granskning:** 2027-02-02

---

**ÖVERFÖRING 2: Copilot-data till Anthropic (USA)**

**1. KARTLÄGGNING**
- **Data:** Användarens prompts, Microsoft Graph-data, AI-genererade svar
- **Mottagarland:** USA
- **Mottagare:** Anthropic PBC, San Francisco, CA
- **Ändamål:** AI-modell inference (Claude-modeller)

**2. ÖVERFÖRINGSVERKTYG**
- ✅ Standard Contractual Clauses via Microsoft (kedjat biträdesavtal)
- ❌ EU-US Data Privacy Framework - Anthropic är INTE certifierad (verifierat 2026-02-02)
- ❌ Anthropic har INGA egna BCR

**3. MOTTAGARLANDETS LAGAR**
- ⚠️ FISA Section 702 - Anthropic kan omfattas som "electronic communication service provider"
- ⚠️ CLOUD Act - USA kan begära data
- ⚠️ Executive Order 12333 - Möjlig avlyssning

**4. FAKTISK ÅTKOMSTRISK**
- **Har Anthropic fått FISA-förfrågningar?** OKÄNT (ingen transparensrapport publicerad)
- **Omfattas prompts?** JA (kan innehålla "foreign intelligence" om myndighetsbeslut)
- **Innehåller data känslig information?** MÖJLIGEN (användare kan klistra in känslig data)
- **Kan data identifiera Stockholm stad?** JA (Microsoft-tenant kopplas till prompts)

**Riskbedömning:** 🔴 **HÖG**

**5. KOMPLETTERANDE ÅTGÄRDER**

| Åtgärd | Typ | Effektivitet | Implementering |
|--------|-----|--------------|----------------|
| Kryptera prompts end-to-end | Teknisk | Hög | ❌ EJ MÖJLIGT (AI behöver läsa prompts) |
| Använd endast EU-baserade AI-modeller | Teknisk | Hög | ⚠️ Microsofts "EU Data Boundary for Copilot" (begränsad tillgänglighet) |
| Förbjud känsliga uppgifter i Copilot | Organisatorisk | Medel | Policy, DLP |
| Använd differentiell privacy | Teknisk | Medel | ❌ EJ MÖJLIGT för Copilot |
| Anonymisera användaridentitet | Teknisk | Medel | ❌ EJ MÖJLIGT (Microsoft Graph-koppling) |
| Begränsa Copilot till icke-känslig verksamhet | Organisatorisk | Hög | Pilot-grupp |

**6. BESLUT**

⚠️ **Överföringen är HÖGRISK. Godkänns endast under strikta villkor:**

**Alternativ A: Begränsad användning (REKOMMENDERAS)**
1. Copilot får ENDAST användas i pilot-grupp (icke-känslig verksamhet)
2. FÖRBJUD användning för:
   - Myndighetsutövning och beslut
   - Känsliga personuppgifter (artikel 9)
   - Sekretessbelagd information
   - Medborgarkontakt
3. Implementera DLP-policy som blockerar känsliga uppgifter i Copilot
4. Tydlig användarutbildning: "Copilot är INTE godkänt för myndighetsbeslut"
5. Årlig omprövning när EU-baserade modeller blir tillgängliga

**Alternativ B: Vänta på EU Data Boundary för Copilot**
Microsoft har aviserat "EU Data Boundary for Copilot" (förväntad 2026):
- Vänta tills funktionen är tillgänglig
- Kräv att ALL Copilot-bearbetning sker i EU
- Verifiera att Anthropic-modeller INTE används, eller att Anthropic har EU-instans

**Alternativ C: Använd inte Copilot**
Den juridiskt säkraste lösningen.

**Rekommendation för Stockholm stad:** **Alternativ B** (vänta på EU Data Boundary) eller **Alternativ C** (använd inte Copilot).

**Dokumenterat av:** [Dataskyddsombud/Jurist]
**Datum:** 2026-02-02
**Nästa granskning:** 2026-06-02 (återkom när EU Data Boundary tillgänglig)

---

**ÖVERFÖRING 3: Microsoft Intune - Diagnostikdata**

**1. KARTLÄGGNING**
- **Data:** Enhets-ID, OS-version, appinventering, felloggar
- **Mottagarland:** USA (delvis), EU (primär)
- **Mottagare:** Microsoft Corporation / Microsoft Ireland Operations Limited
- **Ändamål:** Tjänsteleverans, felsökning

**2. ÖVERFÖRINGSVERKTYG**
- ✅ Standard Contractual Clauses (SCC 2021)
- ✅ EU-US Data Privacy Framework (DPF)
- ✅ EU Data Boundary (Intune-data lagras primärt i EU)

**3. MOTTAGARLANDETS LAGAR**
- ⚠️ CLOUD Act - Microsoft kan tvingas lämna ut data även från EU

**4. FAKTISK ÅTKOMSTRISK**
- **Omfattas Intune-data av EU Data Boundary?** JA (enligt Microsoft)
- **Kan USA-myndigheter begära åtkomst?** JA (via CLOUD Act)
- **Innehåller data känslig information?** NEJ (enhetsdata, ej dokumentinnehåll)
- **Risk för underrättelseintresse?** LÅG (kommunal IT-hantering ej målgrupp)

**Riskbedömning:** 🟢 **LÅG**

**5. KOMPLETTERANDE ÅTGÄRDER**
- Stäng av "Enhanced Device Inventory" (minskar datavolym)
- Stäng av "Device Query" (minskar realtidsåtkomst)
- Använd MAM för BYOD (minskar personlig data)

**6. BESLUT**
✅ **Överföringen godkänns.**

EU Data Boundary och DPF ger tillräckligt skydd för enhetsmanagering-data. Risk bedöms som acceptabel.

**Dokumenterat av:** [Dataskyddsombud/Jurist]
**Datum:** 2026-02-02
**Nästa granskning:** 2027-02-02

---

### 4.8 EU Data Boundary

**Vad är EU Data Boundary:**
Microsofts åtagande att lagra kunddata i vila inom EU för specifika tjänster.

**Omfattade tjänster (per 2026):**
- ✅ Exchange Online
- ✅ SharePoint Online
- ✅ OneDrive for Business
- ✅ Microsoft Teams (meddelanden, filer)
- ✅ Microsoft Intune (enhetsdata)
- ⚠️ Microsoft 365 Copilot (begränsad - vissa AI-modeller i USA)

**VIKTIGA BEGRÄNSNINGAR:**

1. **Data i vila, INTE i transit:**
   - Data kan transitera via USA under överföring
   - E.O. 12333 kan användas för avlyssning under transit

2. **Undantag för vissa tjänster:**
   - AI-tjänster (Anthropic-modeller)
   - Diagnostikdata
   - Supportdata (om Microsoft Support i USA öppnar ärende)

3. **CLOUD Act gäller fortfarande:**
   - USA kan begära data även lagrad i EU
   - Microsoft måste följa om domstolsbeslut föreligger

**Juridisk värdering:**

EU Data Boundary är en POSITIV kompletterande åtgärd, men:
- ❌ Det är INTE en överföringsmekanism enligt artikel 46
- ❌ Det befriar INTE från TIA
- ✅ Det minskar risk för FISA 702-övervakning (data stannar i EU)
- ⚠️ Det skyddar INTE mot CLOUD Act

**Rekommendation:** Inkludera EU Data Boundary som kompletterande åtgärd i TIA, men genomför TIA ändå.

---

### 4.9 Kompletterande tekniska åtgärder

**EDPB Recommendations 01/2020** föreslår följande tekniska åtgärder:

| Åtgärd | Effektivitet mot FISA/CLOUD Act | Tillämpligt för M365 | Stockholm stads kontroll |
|--------|----------------------------------|----------------------|--------------------------|
| **End-to-end-kryptering** | Hög (om mottagare saknar nyckel) | ⚠️ Begränsat (S/MIME, IRM) | Medel |
| **Pseudonymisering** | Medel | ❌ Svårt (funktionalitet påverkas) | Låg |
| **Data minimization** | Medel | ✅ Ja (Required diagnostic level) | Hög |
| **Kryptering i transit** | Låg (mot avlyssning, ej CLOUD Act) | ✅ Ja (TLS 1.2+) | Automatisk |
| **Kryptering at rest** | Låg (Microsoft har nycklar) | ✅ Ja (BitLocker, AES-256) | Låg |
| **Customer-managed keys** | Medel (fördröjer åtkomst) | ✅ Ja (Customer Key för M365) | Hög |
| **Tillåt endast EU-datacenters** | Medel (skyddar mot FISA 702) | ✅ Ja (EU Data Boundary) | Medel |
| **Split processing** (data bearbetas i EU) | Hög | ⚠️ Begränsat (vissa Copilot-modeller i USA) | Låg |

**Rekommenderade åtgärder för Stockholm stad:**

1. **Implementera Customer Key** (kräver E5-licens):
   - Stockholm stad hanterar krypteringsnycklar
   - Microsoft kan INTE läsa data utan stadens godkännande
   - Skyddar mot CLOUD Act (data är oläsbar för Microsoft)
   - **Kostnad:** Ingår i E5 eller tillköp
   - **Komplexitet:** Hög (kräver HSM eller Azure Key Vault)

2. **Aktivera Information Rights Management (IRM):**
   - Kryptera känsliga e-postmeddelanden och dokument
   - Endast mottagare med rätt kan dekryptera
   - Skyddar vid läckage eller myndighetsåtkomst

3. **Använd S/MIME för e-post:**
   - End-to-end-kryptering för e-post
   - Microsoft kan INTE läsa innehåll
   - Kräver PKI-infrastruktur

4. **Tvinga EU Data Boundary:**
   - Konfigurera i Microsoft 365 Admin Center
   - Verifiera regelbundet via Compliance Manager

5. **Dataminimering:**
   - Stäng av Optional Diagnostic Data
   - Begränsa loggar till minsta nödvändiga
   - Radera data när ej längre nödvändig

**Juridisk effekt:**

Med Customer Key + EU Data Boundary kan Stockholm stad argumentera:
- Data är OÅTKOMLIG för Microsoft utan stadens aktiva medverkan
- CLOUD Act kan INTE tillämpas praktiskt (data är krypterad)
- FISA 702 kan INTE användas (data stannar i EU)

Detta stärker TIA avsevärt.

---

### 4.10 Organisatoriska kompletterande åtgärder

| Åtgärd | Syfte | Implementation |
|--------|-------|----------------|
| **Policy: Förbjud känsliga uppgifter i specifika tjänster** | Minska risk vid överföring | Copilot, Forms, externa delningar |
| **DLP-policies (Data Loss Prevention)** | Teknisk begränsning av dataflöde | Blockera art. 9-data i Copilot |
| **Användarutbildning** | Medvetenhet om risker | "Använd INTE Copilot för myndighetsbeslut" |
| **Avtal: Microsoft ska notifiera vid FISA-förfrågan** | Transparens | Inkluderat i DPF |
| **Avtal: Microsoft ska invända mot olagliga förfrågningar** | Rättsligt skydd | Inkluderat i DPF och SCC |
| **Årlig granskning av transparensrapporter** | Övervakning | Process etableras |
| **Exit-strategi** | Beredskap vid rättslig förändring | Alternativ leverantör identifierad |

---

### 4.11 Sammanfattande beslut - Tredjelandsöverföringar

**GODKÄNDA ÖVERFÖRINGAR:**

| Tjänst | Land | Mekanism | Kompletterande åtgärd | Risk |
|--------|------|----------|----------------------|------|
| Exchange, SharePoint, Teams | EU (primary), USA (transit) | SCC + DPF + EU Data Boundary | Customer Key (rekommenderas) | 🟢 Låg |
| Intune | EU (primary) | SCC + DPF + EU Data Boundary | Stäng av Enhanced Inventory | 🟢 Låg |
| Diagnostikdata (Required) | USA | SCC + DPF | Sätt till "Required"-nivå | 🟡 Medel |
| Defender XDR | EU + USA | SCC + DPF | Minimera provinlämning | 🟡 Medel |
| Power Platform | EU (Spanien/Sverige) | SCC | Begränsa externa connectors | 🟢 Låg |

**HÖGRISK-ÖVERFÖRINGAR (kräver särskild hantering):**

| Tjänst | Problem | Rekommendation |
|--------|---------|----------------|
| **Copilot (Anthropic-modeller)** | Ej DPF-certifierat, ingen EU-instans | ❌ ANVÄND EJ eller vänta på EU Data Boundary för Copilot |
| **Diagnostikdata (Optional)** | Omfattande telemetri till USA | ❌ STÄNG AV Optional level |
| **Viva Insights (chef/org)** | Potentiell hälsodata + USA-överföring | ⚠️ Kräver DPIA + TIA + MBL |

**DOKUMENTATIONSKRAV:**

Stockholm stad måste dokumentera:
1. ✅ TIA för varje tredjelandsöverföring (se mallar ovan)
2. ✅ Årlig omprövning av TIA (vid rättslig förändring, ny Schrems-dom, etc.)
3. ✅ Lista över underbiträden och godkännande
4. ✅ Kompletterande åtgärder implementerade
5. ✅ Exit-strategi om TIA visar oacceptabel risk

---

## 5. Rekommendationer och åtgärder

### 5.1 Kritiska åtgärder (måste genomföras)

| Prioritet | Åtgärd | Artikel | Tidsfrist | Ansvarig |
|-----------|--------|---------|-----------|----------|
| 🔴 **1** | Genomför TIA för Copilot-tjänster (Anthropic) | Kapitel V | Omedelbart | Dataskyddsombud + IT |
| 🔴 **2** | Verifiera att Microsoft DPA är ingånget | Artikel 28 | 1 vecka | Juridisk avdelning |
| 🔴 **3** | Sätt diagnostikdata till "Required"-nivå | Artikel 5 (dataminimering) | 2 veckor | IT-avdelning |
| 🔴 **4** | Stäng av Optional Diagnostic Data | Artikel 5 | 2 veckor | IT-avdelning |
| 🔴 **5** | Dokumentera rättslig grund per tjänst | Artikel 6, 30 | 1 månad | Dataskyddsombud |
| 🔴 **6** | Genomför DPIA för Defender XDR | Artikel 35 | 1 månad | Dataskyddsombud + Säkerhet |
| 🔴 **7** | Besluta om Copilot-användning (Godkänn/Vänta/Förbjud) | Kapitel V | 2 veckor | IT-chef + Dataskyddsombud |

---

### 5.2 Höga prioritet (bör genomföras)

| Prioritet | Åtgärd | Artikel | Tidsfrist | Ansvarig |
|-----------|--------|---------|-----------|----------|
| 🟡 **8** | Granska underbiträdeslista från Microsoft | Artikel 28.2 | 1 månad | Dataskyddsombud |
| 🟡 **9** | Implementera DLP-policies för att blockera art. 9-data i Copilot | Artikel 9, 32 | 2 månader | IT-säkerhet |
| 🟡 **10** | Skapa policy för AI-användning i myndighetsutövning | Artikel 22 | 2 månader | Juridisk + IT |
| 🟡 **11** | MBL-förhandling om Viva Insights (om planeras) | Artikel 6, 9 | Före aktivering | HR + Fackförbund |
| 🟡 **12** | Genomför DPIA för Viva Insights | Artikel 35 | Före aktivering | Dataskyddsombud |
| 🟡 **13** | Implementera Customer Key för Exchange/SharePoint | Artikel 32, Kapitel V | 6 månader | IT-avdelning |
| 🟡 **14** | Skapa incidenthanteringsprocess för Microsoft-incidenter | Artikel 33-34 | 3 månader | IT-säkerhet |
| 🟡 **15** | Dokumentera Legitimate Interest Assessment för säkerhetstjänster | Artikel 6.1(f) | 2 månader | Dataskyddsombud |

---

### 5.3 Rekommenderade förbättringar (bör övervägas)

| Prioritet | Åtgärd | Syfte | Tidsfrist | Ansvarig |
|-----------|--------|-------|-----------|----------|
| 🟢 **16** | Stäng av Enhanced Device Inventory i Intune | Dataminimering | 3 månader | IT-avdelning |
| 🟢 **17** | Stäng av Viva Insights (personal + org) | Undvika hälsodata | Omedelbart | IT-avdelning |
| 🟢 **18** | Implementera S/MIME för känslig e-post | Kryptering | 6 månader | IT-säkerhet |
| 🟢 **19** | Använd MAM istället för MDM för BYOD | Integritetsskydd | 6 månader | IT-avdelning |
| 🟢 **20** | Skapa standardmallar för sekretessinformation (art. 13-14) | Transparens | 3 månader | Dataskyddsombud |
| 🟢 **21** | Etablera årlig granskning av Microsofts transparensrapport | Övervakning | Årlig process | Dataskyddsombud |
| 🟢 **22** | Identifiera alternativ leverantör (exit-strategi) | Riskhantering | 12 månader | IT-strategi |
| 🟢 **23** | Begränsa synliga profilegenskaper i SharePoint | Dataminimering | 3 månader | IT-avdelning |
| 🟢 **24** | Förkorta lagringstid för granskningsloggar | Dataminimering | 6 månader | Compliance-team |
| 🟢 **25** | Använd Information Rights Management (IRM) för känsliga dokument | Kryptering | 6 månader | IT-säkerhet |

---

### 5.4 Tekniska konfigurationer

**Group Policy / Cloud Policy:**

```powershell
# Sätt diagnostikdata till Required
Computer Configuration > Administrative Templates > Microsoft Office 2016 > Privacy > Privacy Settings
Policy: "Configure the level of diagnostic data sent to Microsoft"
Setting: "Required"

# Stäng av Connected Experiences (analyze content)
Computer Configuration > Administrative Templates > Microsoft Office 2016 > Privacy > Privacy Settings
Policy: "Allow the use of connected experiences in Office that analyze content"
Setting: "Disabled"

# Stäng av Optional Diagnostic Data
Computer Configuration > Administrative Templates > Microsoft Office 2016 > Privacy > Privacy Settings
Policy: "Allow the use of additional optional connected experiences in Office"
Setting: "Disabled"
```

**Microsoft 365 Admin Center:**

```
1. Viva Insights
   Admin Center > Settings > Org settings > Viva Insights
   - Personal insights: "Disabled" (eller "User choice" med opt-in)
   - Manager/Leader insights: "Disabled" (tills DPIA + MBL)

2. Microsoft 365 Copilot
   Admin Center > Settings > Org settings > Copilot
   - Web search: "Disabled" (rekommenderas)
   - Copilot availability: "Specific users" (pilot-grupp endast)

3. Forms
   Admin Center > Settings > Forms
   - Record name by default: "Disabled"
   - Phishing protection: "Enabled"
```

**Intune:**

```
1. Enhanced Device Inventory
   Intune Admin > Devices > Configuration profiles > Create profile
   Platform: Windows 10 and later
   Profile type: Settings catalog
   Setting: "Allow Enhanced Device Inventory" = "Disabled"

2. Device Query
   (Aktiveras inte i policy - endast vid behov)
```

---

### 5.5 Dokumentationspaket att skapa

Stockholm stad bör skapa följande dokument:

| Dokument | Syfte | Baserat på |
|----------|-------|------------|
| **1. Behandlingsregister (artikel 30)** | Lista alla behandlingar med rättslig grund | MICROSOFT_365_PERSONUPPGIFTER_DPIA.md + denna komplettering |
| **2. DPIA - Microsoft Defender XDR** | Konsekvensbedömning för säkerhetsövervakning | Artikel 35-mall |
| **3. DPIA - Microsoft 365 Copilot** | Konsekvensbedömning för AI-behandling | Artikel 35-mall + TIA |
| **4. DPIA - Viva Insights** (om används) | Konsekvensbedömning för arbetsmiljödata | Artikel 35-mall + hälsodata-analys |
| **5. TIA-sammanställning** | Alla tredjelandsöverföringar dokumenterade | Avsnitt 4.7 i detta dokument |
| **6. Legitimate Interest Assessment (LIA) - Säkerhetstjänster** | Intresseavvägning för Defender, Entra | Artikel 6.1(f)-mall |
| **7. Underbiträdesregister** | Lista över Microsofts underbiträden med godkännande | Microsofts lista + stadens beslut |
| **8. AI-användningspolicy** | Regler för Copilot i myndighetsutövning | Artikel 22 + transparensprinciper |
| **9. Incidenthanteringsplan** | Process för säkerhetsincidenter från Microsoft | Artikel 33-34 |
| **10. Sekretessinformation för anställda** | Artikel 13-information om M365-behandling | Artikel 13-mall |
| **11. Sekretessinformation för medborgare** | Artikel 13-information vid Forms/Bookings | Artikel 13-mall |

---

### 5.6 Beslutsträd för Copilot

```
┌────────────────────────────────────────────────────────────┐
│  Vill Stockholm stad använda Microsoft 365 Copilot?        │
└────────────────────┬───────────────────────────────────────┘
                     │
         ┌───────────┴───────────┐
         │                       │
    ┌────▼────┐            ┌────▼────┐
    │   JA    │            │   NEJ   │
    └────┬────┘            └────┬────┘
         │                      │
         │                      └──> ✅ Inget behov av TIA, Copilot används ej
         │
         ▼
┌────────────────────────────────────────────┐
│  Finns EU Data Boundary för Copilot?       │
│  (Verifiera med Microsoft)                 │
└────────────────┬───────────────────────────┘
                 │
     ┌───────────┴────────────┐
     │                        │
┌────▼────┐              ┌────▼────┐
│   JA    │              │   NEJ   │
└────┬────┘              └────┬────┘
     │                        │
     │                        └──> 🔴 Anthropic i USA används
     │                             │
     │                             ▼
     │                    ┌─────────────────────────┐
     │                    │  Genomför TIA           │
     │                    └────┬────────────────────┘
     │                         │
     │              ┌──────────┴──────────┐
     │              │                     │
     │         ┌────▼─────┐         ┌────▼─────┐
     │         │ Risk låg │         │Risk hög  │
     │         └────┬─────┘         └────┬─────┘
     │              │                    │
     │              ▼                    ▼
     │         Implementera         ❌ Använd EJ Copilot
     │         DLP + policy          ELLER
     │         + pilot-grupp         ⏸️ Vänta på EU Data Boundary
     │              │
     ▼              ▼
✅ Använd Copilot med EU-modeller
   - Verifiera EU-bearbetning i Admin Center
   - Dokumentera i TIA
```

---

## 6. Referenser

### 6.1 GDPR och EU-rätt

| Dokument | Referens |
|----------|----------|
| **GDPR (2016/679)** | https://eur-lex.europa.eu/eli/reg/2016/679/oj |
| **Schrems II-domen (C-311/18)** | https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62017CJ0311 |
| **EU-US Data Privacy Framework Adequacy Decision** | https://eur-lex.europa.eu/eli/dec_impl/2023/1795/oj |
| **Standard Contractual Clauses 2021 (2021/914)** | https://eur-lex.europa.eu/eli/dec_impl/2021/914/oj |
| **ePrivacy Directive (2002/58/EC)** | https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:32002L0058 |

### 6.2 EDPB-vägledning

| Dokument | Referens |
|----------|----------|
| **EDPB Recommendations 01/2020 on TIA** | https://edpb.europa.eu/our-work-tools/our-documents/recommendations/recommendations-012020-measures-supplement-transfer_en |
| **EDPB Guidelines 07/2020 on Article 25 (DPIA)** | https://edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-072020-concepts-controller-and-processor-gdpr_en |
| **WP29 Guidelines on DPIA (WP248rev.01)** | https://ec.europa.eu/newsroom/article29/items/611236 |
| **WP29 Opinion 02/2017 on data processing at work** | https://ec.europa.eu/newsroom/article29/items/610169 |
| **EDPB Guidelines 05/2020 on consent** | https://edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-052020-consent-under-regulation-2016679_en |

### 6.3 Svensk lagstiftning

| Lag | Referens |
|-----|----------|
| **Dataskyddslagen (2018:218)** | https://www.riksdagen.se/sv/dokument-lagar/dokument/svensk-forfattningssamling/lag-2018218-med-kompletterande-bestammelser_sfs-2018-218 |
| **Offentlighets- och sekretesslagen (2009:400)** | https://www.riksdagen.se/sv/dokument-lagar/dokument/svensk-forfattningssamling/offentlighets--och-sekretesslag-2009400_sfs-2009-400 |
| **Lag om kommuners och regioners informationshantering (2022:818)** | https://www.riksdagen.se/sv/dokument-lagar/dokument/svensk-forfattningssamling/lag-2022818-om-kommuners-och-regioners_sfs-2022-818 |
| **Folkbokföringslagen (1991:481)** | https://www.riksdagen.se/sv/dokument-lagar/dokument/svensk-forfattningssamling/folkbokforingslag-1991481_sfs-1991-481 |
| **Arkivlagen (1990:782)** | https://www.riksdagen.se/sv/dokument-lagar/dokument/svensk-forfattningssamling/arkivlag-1990782_sfs-1990-782 |

### 6.4 IMY-vägledning

| Dokument | Länk |
|----------|------|
| **IMY - Vägledning om rättslig grund** | https://www.imy.se/verksamhet/dataskydd/det-har-galler-enligt-gdpr/rattslig-grund/ |
| **IMY - Konsekvensbedömningar** | https://www.imy.se/verksamhet/dataskydd/det-har-galler-enligt-gdpr/konsekvensbedomar/ |
| **IMY - Tredjelandsöverföringar** | https://www.imy.se/verksamhet/dataskydd/det-har-galler-enligt-gdpr/overforing-till-tredjeland/ |
| **IMY - Personuppgiftsbiträde** | https://www.imy.se/verksamhet/dataskydd/det-har-galler-enligt-gdpr/personuppgiftsbetrade/ |

### 6.5 Microsoft-dokumentation

| Dokument | Länk |
|----------|------|
| **Microsoft DPA** | https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA |
| **Microsoft Trust Center** | https://www.microsoft.com/trust-center |
| **EU Data Boundary for M365** | https://learn.microsoft.com/en-us/privacy/eudb/eu-data-boundary-learn |
| **Microsoft Subprocessors** | https://learn.microsoft.com/en-us/microsoft-365/enterprise/microsoft-365-sub-processors |
| **Microsoft Transparency Reports** | https://www.microsoft.com/corporate-responsibility/law-enforcement-requests-report |
| **Microsoft 365 GDPR DPIA** | https://learn.microsoft.com/en-us/compliance/regulatory/gdpr-dpia-office365 |
| **Privacy controls for M365** | https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/overview-privacy-controls |

### 6.6 Amerikanska lagar

| Lag | Referens |
|-----|----------|
| **FISA Section 702** | 50 U.S.C. § 1881a |
| **Executive Order 12333** | https://www.archives.gov/federal-register/codification/executive-order/12333.html |
| **CLOUD Act** | 18 U.S.C. § 2713 |
| **Executive Order 14086** | https://www.whitehouse.gov/briefing-room/presidential-actions/2022/10/07/executive-order-on-enhancing-safeguards-for-united-states-signals-intelligence-activities/ |

### 6.7 DPF-resurser

| Resurs | Länk |
|--------|------|
| **EU-US Data Privacy Framework** | https://www.dataprivacyframework.gov/ |
| **Microsoft DPF-certifiering** | https://www.dataprivacyframework.gov/s/participant-search/participant-detail?id=a2zt0000000KzNaAAK |
| **DPF Principles** | https://www.dataprivacyframework.gov/s/article/DPFP-Principles-dpf |

---

## Bilaga A: Juridisk ordlista

| Term | Definition |
|------|------------|
| **Personuppgiftsansvarig (PuA)** | Den som ensam eller tillsammans med andra bestämmer ändamålen och medlen för behandlingen av personuppgifter (artikel 4.7) |
| **Personuppgiftsbiträde (PuB)** | Den som behandlar personuppgifter för den personuppgiftsansvarigas räkning (artikel 4.8) |
| **Personuppgiftsbiträdesavtal (PuBA/DPA)** | Avtal mellan PuA och PuB enligt artikel 28.3 |
| **Tredjeland** | Land utanför EES utan adequacy decision |
| **Adequacy decision** | EU-kommissionens beslut att ett land har adekvat dataskyddsnivå (artikel 45) |
| **Standard Contractual Clauses (SCC)** | EU-godkända avtalsmallar för tredjelandsöverföringar (artikel 46.2(c)) |
| **Transfer Impact Assessment (TIA)** | Bedömning av om tredjelandsöverföring är säker enligt Schrems II |
| **DPIA (Data Protection Impact Assessment)** | Konsekvensbedömning vid högrisk-behandling (artikel 35) |
| **Legitimate Interest Assessment (LIA)** | Intresseavvägning för rättslig grund 6.1(f) |
| **FISA 702** | Amerikansk lag som tillåter övervakning av icke-amerikanska medborgare |
| **CLOUD Act** | Amerikansk lag som ger åtkomst till data lagrad utomlands |
| **EU Data Boundary** | Microsofts åtagande att lagra data inom EU |
| **DPF (Data Privacy Framework)** | EU-US adequacy decision från 2023 (ersätter Privacy Shield) |

---

## Bilaga B: Kontaktpunkter

**Internt (Stockholm stad):**
- **Dataskyddsombud (DSO):** [Kontaktinformation]
- **IT-säkerhetsansvarig:** [Kontaktinformation]
- **Juridisk avdelning:** [Kontaktinformation]

**Microsoft:**
- **Microsoft Support:** https://admin.microsoft.com/
- **Microsoft Privacy Team:** privacy@microsoft.com
- **GDPR-relaterade frågor:** https://www.microsoft.com/concern/privacy

**Myndigheter:**
- **Integritetsskyddsmyndigheten (IMY):** imy@imy.se, 08-657 61 00
- **IMY anmälan om personuppgiftsincident:** https://www.imy.se/verksamhet/anmal/

**EU:**
- **EDPB (European Data Protection Board):** https://edpb.europa.eu/
- **EU-kommissionen (adequacy decisions):** https://commission.europa.eu/law/law-topic/data-protection_en

---

**DOKUMENTSLUT**

**Sammanfattning:**
Detta dokument kompletterar MICROSOFT_365_PERSONUPPGIFTER_DPIA.md med juridiska analyser enligt GDPR. Stockholm stad kan använda Microsoft 365 under förutsättning att:
1. Dokumenterad rättslig grund finns för varje behandling
2. Giltigt DPA med Microsoft är verifierat
3. Transfer Impact Assessment genomförs för tredjelandsöverföringar
4. Specifika högrisk-tjänster (Copilot, Viva Insights) hanteras med extra försiktighet

**Nästa steg:**
1. Genomför TIA för Copilot (prio 1)
2. Verifiera Microsoft DPA (prio 1)
3. Konfigurera diagnostikdata till "Required" (prio 1)
4. Besluta om Copilot-användning (godkänn/vänta/förbjud)
5. Skapa dokumentationspaket enligt avsnitt 5.5

**Juridisk granskning genomförd av:** GDPR-jurist (AI-assistent)
**Datum:** 2026-02-02
**Nästa granskning:** 2027-02-02 eller vid väsentlig rättslig förändring
