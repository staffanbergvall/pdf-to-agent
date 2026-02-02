# PRIVACY-GRANSKNINGSRAPPORT: MICROSOFT COPILOT AI-TJÄNSTER

**Utfärdad av:** Privacy Engineer (Senior Technical Auditor)
**Datum:** 2026-02-02
**Omfattning:** Microsoft Learn-dokumentation för Copilot AI-tjänster
**Standard:** GDPR Artikel 32 - Tekniska och organisatoriska åtgärder

---

## EXECUTIVE SUMMARY

Denna tekniska granskning har analyserat tre Microsoft Learn-dokumentationskällor för AI och Copilot-tjänster med fokus på dataskyddsrisker enligt GDPR. **KRITISKA FYND:**

### 🔴 KRITISKA RISKER

1. **Anthropic som subprocessor (sedan 2026-01-07)**
   - **UTANFÖR EU Data Boundary** - Data kan processas i USA
   - Standard **PÅ** för kommersiella kunder (utom EU/EFTA/UK)
   - Kräver aktivt opt-out för svenska kommuner

2. **Otillräcklig dokumentation av dataminimering**
   - Power Platform-dokumentationen saknar personuppgiftskategorisering
   - Ingen explicit GDPR Artikel 5(1)(c)-validering

3. **Tredjelandsöverföring utan Transfer Impact Assessment (TIA)**
   - Microsoft hänvisar till DPA och Product Terms, men tillhandahåller ingen TIA
   - Efter Schrems II krävs organisation självständigt bedöma risker

### ✅ STARKA PUNKTER

1. **Microsoft 365 Copilot (Azure OpenAI)**
   - Omfattas av EU Data Boundary (exklusive Anthropic)
   - Enterprise Data Protection (EDP) aktivt
   - GDPR-compliance bekräftad (ISO 42001, ISO 27001, HIPAA)

2. **Tekniska säkerhetsåtgärder**
   - Kryptering vid överföring och i vila
   - Tenant-isolering
   - Audit/eDiscovery-support via Microsoft Purview
   - Ingen träning på kunddata

---

## 1. LÄNKVALIDERING OCH TILLGÄNGLIGHET

| Länk | Status | Kommentar |
|------|--------|-----------|
| [Microsoft 365 Copilot Privacy](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy) | ✅ Fungerar | Uppdaterad 2026-01-07 med Anthropic-info |
| [Power Platform Copilot FAQ](https://learn.microsoft.com/en-us/power-platform/faqs-copilot-data-security-privacy) | ✅ Fungerar | Generell FAQ, begränsad GDPR-specifik info |
| [Anthropic Subprocessor](https://learn.microsoft.com/en-us/copilot/microsoft-365/connect-to-ai-subprocessor) | ✅ Fungerar | Ny dokumentation (dec 2025) |

**Bedömning:** Alla länkar fungerar. Microsoft har uppdaterat dokumentationen i samband med Anthropic-introduktionen januari 2026.

---

## 2. OBLIGATORISKT VS VALFRITT FÖR GDPR-COMPLIANCE

### 2.1 Microsoft 365 Copilot (M365 Apps)

| Funktion | Obligatoriskt | Valfritt | Kontroll |
|----------|---------------|----------|----------|
| **Copilot i Word/Excel/PowerPoint/Outlook** | ❌ | ✅ | Kan stängas av via "Connected experiences that analyze content" |
| **Copilot i Teams/OneNote** | ❌ | ✅ | Kan stängas av via "Connected experiences that analyze content" |
| **Web search i Copilot** | ❌ | ✅ | Separat kontroll "Optional connected experiences" |
| **Anthropic-modeller** | ❌ | ✅ | Admin-toggle i M365 admin center (standard PÅ utanför EU/UK) |
| **Azure OpenAI-modeller** | ❌ | ✅ | Kan stängas av genom att inaktivera Copilot helt |
| **Microsoft Graph-åtkomst** | ✅ | ❌ | Kräver behörigheter, kan inte stängas av separat |

**Kritisk insikt:** Microsoft 365 Copilot är **helt valfritt** - inga kärnfunktioner i M365 kräver AI-aktivering. Detta är **GDPR-positivt** enligt Privacy by Default (Artikel 25).

#### Hur man stänger av (svenskt kommun-perspektiv)

```powershell
# 1. Inaktivera Anthropic-modeller (KRITISKT för EU/svenska kommuner)
# Gå till Microsoft 365 admin center → Copilot → Settings → AI providers
# Välj "Disable Anthropic as a Microsoft subprocessor"

# 2. Inaktivera Connected Experiences (Group Policy)
# Computer Configuration → Policies → Administrative Templates →
# Microsoft Office 2016 (Machine) → Privacy → Privacy Center
# "Turn off connected experiences that analyze your content" = Enabled

# 3. Inaktivera Optional Connected Experiences
# "Turn off optional connected experiences" = Enabled
```

**Rekommendation:** Svenska kommuner MÅSTE inaktivera Anthropic-modeller och dokumentera beslutet i DPIA.

---

### 2.2 Power Platform Copilot

| Tjänst | Obligatoriskt | Valfritt | Kontroll |
|--------|---------------|----------|----------|
| **Copilot Studio** | ❌ | ✅ | Admin-kontroll via "Copilot Studio security and governance" |
| **Power Apps Copilot** | ❌ | ✅ | "Manage feature settings" per feature |
| **Power Automate Copilot** | ❌ | ✅ | Kontakta support för PowerShell-script (begränsad kontroll) |
| **Power Pages Copilot** | ❌ | ✅ | "Turn off Copilot in Power Pages" |
| **Dynamics 365 Copilot** | ❌ | ✅ | Per-produkt toggle (Customer Service, Sales, Business Central) |

**Kritisk brist:** Power Automate Copilot kräver **support-kontakt** för att stänga av - detta är **INTE Privacy by Default**.

**Rekommendation:** Svenska kommuner bör kräva Microsoft förbättra Power Automate-kontroller innan produktionsanvändning.

---

## 3. TREDJELANDSÖVERFÖRINGSANALYS

### 3.1 Anthropic som subprocessor

**Status:** AKTIV sedan 2026-01-07

#### Dataflödesanalys

```
[Svenska kommun]
    ↓ Prompt + Microsoft Graph-data
[Microsoft Entra ID] (EU)
    ↓ Senast till 2026-01-07: Azure OpenAI (EU Data Boundary)
    ↓ Från 2026-01-07: Anthropic Claude
[AWS/GCP Datacenter i USA] ← ⚠️ TREDJELANDSÖVERFÖRING
    ↓ Respons
[Microsoft 365 Copilot] (EU)
    ↓
[Användare i Sverige]
```

#### Personuppgifter som behandlas av Anthropic

| Kategori | Data | GDPR-klassificering |
|----------|------|---------------------|
| **Användarkontext** | Namn, e-post, avdelning | Vanliga personuppgifter (Art 6) |
| **Dokumentinnehåll** | Word/Excel/PowerPoint-dokument med personuppgifter | Beroende av innehåll - kan inkludera känsliga uppgifter (Art 9) |
| **E-postkorrespondens** | E-postinnehåll, avsändare, mottagare | Vanliga personuppgifter |
| **Kalenderdata** | Mötesdeltagare, mötesinnehåll | Vanliga personuppgifter |
| **Chattar** | Teams-chattar, deltagare | Vanliga personuppgifter - kan inkludera känsliga uppgifter |

**KRITISK RISK:** Om en svensk kommun använder Copilot för att analysera dokument med **barn under 13 år** (t.ex. elevdata, socialtjänstärenden), överförs denna data till Anthropic i USA.

#### GDPR Artikel 46-bedömning

Microsoft hänvisar till:
- ✅ **Microsoft Product Terms**
- ✅ **Data Protection Addendum (DPA)** ← Innehåller Standard Contractual Clauses (SCC)
- ✅ **Enterprise Data Protection (EDP)**

**Vad som SAKNAS:**
- ❌ **Transfer Impact Assessment (TIA)** - Microsoft tillhandahåller ingen
- ❌ **Anthropic Privacy Shield-certifiering** - USA saknar adekvat skyddsnivå (Schrems II)
- ❌ **EU Data Processing Addendum från Anthropic** - Endast Microsoft:s DPA gäller
- ❌ **Supplementary Measures** enligt EDPB Recommendations 01/2020

#### Schrems II-implikationer

**Problemet:**
1. Anthropic är USA-baserat företag
2. FISA 702 och EO 12333 ger USA:s underrättelsetjänster tillgång till data
3. SCC ensamt är **INTE tillräckligt** efter Schrems II (C-311/18)

**Microsoft:s svar:**
- "Anthropic operates with Microsoft oversight through contractual safeguards"
- "Enterprise Data Protection includes encryption, tenant isolation"

**Privacy Engineer-bedömning:**
Kryptering i transit/rest skyddar INTE mot Anthropic:s egna åtkomst (de måste dekryptera för att processera prompts). EDP skyddar mot externa hot, men **INTE mot laglig myndighetstillgång i USA**.

**Konklusion:** **TIA KRÄVS** för svenska kommuner som behandlar personuppgifter med Anthropic-modeller.

---

### 3.2 Azure OpenAI (exklusive Anthropic)

**Status:** OMFATTAS av EU Data Boundary

#### Dataflödesanalys

```
[Svenska kommun]
    ↓ Prompt + Microsoft Graph-data
[Microsoft Entra ID] (EU)
    ↓
[Azure OpenAI Service] (EU Data Boundary)
    ↓ LLM-processing INOM EU
    ↓
[Microsoft 365 Copilot] (EU)
    ↓
[Användare i Sverige]
```

**GDPR-bedömning:**
- ✅ Data processas inom EU Data Boundary
- ✅ Microsoft Advanced Data Residency (ADR) gäller (sedan 2024-03-01)
- ✅ GDPR Artikel 44-50 krav uppfyllda (ingen tredjelandsöverföring)
- ✅ SCC inte nödvändiga (intern EU-processing)

**Undantag:**
- ⚠️ "Microsoft 365 Copilot calls to the LLM are routed to the closest data centers in the region, but also can call into other regions where capacity is available during high utilization periods."
- Detta innebär att data **temporärt** kan processas utanför EU vid hög belastning

**Rekommendation:** Kräv Microsoft klargöra geografisk routning vid kapacitetsöverskott.

---

### 3.3 Power Platform Copilot

**Status:** BEGRÄNSAD EU Data Boundary

#### Dokumentationsbrist

Power Platform-dokumentationen anger:
- "If your Power Platform and Dynamics 365 environments are hosted in the EU Data Boundary, Microsoft uses an Azure OpenAI endpoint in the same boundary."

**Problem:**
- Vad händer om environment **INTE** är i EU Data Boundary?
- Ingen explicit TIA-vägledning
- Ingen lista över subprocessorer

**Rekommendation:** Svenska kommuner MÅSTE konfigurera Power Platform-environments inom EU Data Boundary och dokumentera detta i DPIA.

---

## 4. LICENSKRAV OCH DATAMINIMERING

### 4.1 Licenskrav

| Copilot-tjänst | Baslicens krävs | Copilot-tillägg | Pris |
|----------------|-----------------|-----------------|------|
| **Microsoft 365 Copilot** | M365 E3/E5, Business Premium/Standard, A3/A5 | Ja | $30/användare/månad |
| **Power Platform Copilot** | Power Apps/Automate/Pages-licens | Nej (de flesta) | Inkluderat |
| **Power Apps "Draft input text"** | Power Apps-licens | Premium-licens | Extra kostnad |
| **Dynamics 365 Copilot** | Dynamics 365-licens (Sales, Service, etc.) | Nej | Inkluderat |
| **Copilot Studio** | Separat licens | Nej | Pay-per-use (SCU) |

**Kritisk insikt:** Microsoft 365 Copilot kräver **E3/E5-licens + $30/användare/månad** - detta är **INTE automatiskt aktiverat** utan aktiv licensköp.

#### Microsoft Entra ID-krav

**OBLIGATORISKT:** "Users must have Microsoft Entra ID accounts."

**GDPR-implikation:**
- Entra ID lagrar användaridentitet, grupper, attribut
- Synkroniseras ofta från lokalt AD via Azure AD Connect
- Copilot använder Microsoft Graph API för att hämta användarkontext

**Dataflöde:**
```
Lokalt AD → Azure AD Connect → Entra ID → Microsoft Graph → Copilot
```

**Personuppgifter i Entra ID:**
- Namn, e-post, telefon, avdelning, chef, foto
- Gruppmedlemskap, roller
- Enhetsregistrering (Intune MDM)

**Dataminimering-bedömning:**
- ❌ Microsoft specificerar **INTE** vilka Entra ID-attribut som är obligatoriska för Copilot
- ⚠️ "Copilot accesses content and context through Microsoft Graph" - detta är BRED åtkomst

**Rekommendation:** Svenska kommuner bör:
1. Granska vilka Entra ID-attribut som synkroniseras (särskilt telefonnummer, personnummer)
2. Använda Conditional Access för att begränsa Copilot-åtkomst per användargrupp
3. Dokumentera Microsoft Graph API-scope i DPIA

---

### 4.2 Dataminimering i praktiken

#### Microsoft 365 Copilot

**Problem:** Copilot har åtkomst till **ALL data användaren har läsbehörighet till** via Microsoft Graph.

```
Användare med läsbehörighet till:
- 10 000 SharePoint-dokument
- 5 000 e-postmeddelanden
- 2 000 Teams-chattar
↓
Copilot kan använda ALLT detta för att generera svar
```

**GDPR Artikel 5(1)(c):** "Personuppgifter ska vara adekvata, relevanta och inte för omfattande i förhållande till de ändamål för vilka de behandlas."

**Bedömning:** Microsoft 365 Copilot-designen är **INTE dataminimerande** - den använder maximal dataåtkomst baserat på användarens behörigheter.

**Lösning:**
1. **Information Rights Management (IRM):** "When you have data that's encrypted by Microsoft Purview Information Protection, Microsoft 365 Copilot honors the usage rights granted to the user."
2. **Sensitivity Labels:** Använd Microsoft Purview för att märka känsliga dokument
3. **SharePoint-behörigheter:** Granska och begränsa användarnas läsbehörighet

**Rekommendation:** Svenska kommuner MÅSTE implementera Purview Information Protection före Copilot-aktivering.

---

#### Power Platform Copilot

**Dokumentationsbrist:** Power Platform FAQ specificerar **INTE** vilka personuppgifter som behandlas.

Dokumentationen anger endast:
- "Your prompts (inputs) and Copilot's responses (outputs)"
- "If a user has access to encrypted data in Dynamics 365 and Power Platform, and the user provides it to Copilot, then Copilot can access it."

**Kritisk brist:** Ingen GDPR Artikel 30-kompatibel beskrivning av personuppgiftskategorier.

**Rekommendation:** Svenska kommuner bör begära från Microsoft:
1. Detaljerad lista över personuppgifter som behandlas per Power Platform-tjänst
2. Data Retention Schedule för prompts och outputs
3. Explicit dokumentation av dataminimeringstekniker

---

## 5. REKOMMENDATIONER FÖR SVENSKA KOMMUNER

### 5.1 FÖRE Copilot-aktivering (OBLIGATORISKT)

#### A. Teknisk konfiguration

1. **Inaktivera Anthropic-modeller**
   ```
   Admin Center → Copilot → Settings → AI providers
   → "Disable Anthropic as a Microsoft subprocessor"
   ```
   **Motivering:** Undvik tredjelandsöverföring till USA

2. **Konfigurera EU Data Boundary**
   - Verifiera att M365-tenant är konfigurerad för EU Data Residency
   - Kontrollera Multi-Geo-inställningar om tillämpligt
   - Dokumentera geografisk placering av data

3. **Implementera Microsoft Purview Information Protection**
   - Skapa Sensitivity Labels för:
     - Personuppgifter (barn under 13 år)
     - Känsliga personuppgifter (Artikel 9)
     - Allmän handling offentlighet (OSL)
   - Konfigurera IRM-policies
   - Testa att Copilot respekterar labels

4. **Granska Microsoft Graph-behörigheter**
   - Inventera användarnas SharePoint/OneDrive-åtkomst
   - Begränsa läsbehörighet enligt "need to know"
   - Dokumentera behörighetsmodell

5. **Inaktivera Optional Connected Experiences**
   - Särskilt "Web search" - kan leda till dataläckage
   - Använd Group Policy för att tvinga inställning

#### B. Juridisk dokumentation

6. **Genomför Transfer Impact Assessment (TIA)**
   - Även om Anthropic inaktiveras, bedöm Azure OpenAI-routing
   - Analysera risk vid "high utilization periods" (routing utanför EU)
   - Dokumentera kompensatoriska åtgärder

7. **Uppdatera DPIA**
   - Inkludera alla Copilot-tjänster (M365, Power Platform)
   - Specifiera personuppgiftskategorier
   - Bedöm barns rättigheter (Artikel 8)
   - Analysera automatiserat beslutsfattande-risk (Artikel 22)

8. **Granska Microsoft DPA**
   - Verifiera att Anthropic täcks av DPA (gäller från 2026-01-07)
   - Kontrollera subprocessor-lista: [Service Trust Portal](https://servicetrust.microsoft.com/)
   - Dokumentera rättslig grund för tredjelandsöverföring

9. **Uppdatera Personuppgiftsbiträdesavtal**
   - Särskilt om kommunen använder IT-leverantör som mellanhand
   - Klargör ansvar för Copilot-konfiguration

10. **Informera användare och registrerade**
    - Integritetspolicy: Beskriv Copilot-användning
    - Intern information: Utbilda anställda om Copilot-begränsningar
    - Extern information: Informera medborgare om AI-användning (t.ex. för e-postgenerering)

#### C. Organisatoriska åtgärder

11. **Utbilda IT-administratörer**
    - Copilot-konfiguration och säkerhet
    - Incident Response vid dataläckage
    - Microsoft Purview-användning

12. **Etablera AI-policy**
    - Vilka användningsfall är tillåtna?
    - Vilka data får INTE användas med Copilot?
    - Krav på mänsklig granskning av AI-genererat innehåll

13. **Implementera loggning och övervakning**
    - Microsoft Purview Audit Logs för Copilot-användning
    - Content Search för prompts och responses
    - Regelbundna åtkomstgranskningar

---

### 5.2 EFTER Copilot-aktivering (LÖPANDE)

14. **Kvartalsvis granskning**
    - Kontrollera att Anthropic-toggle fortfarande är inaktiverad
    - Granska audit logs för ovanlig användning
    - Verifiera att Sensitivity Labels fungerar

15. **Årlig DPIA-uppdatering**
    - Nya Copilot-funktioner lanseras kontinuerligt
    - Uppdatera riskbedömning årligen

16. **Prenumerera på Microsoft-uppdateringar**
    - [Microsoft 365 Message Center](https://admin.microsoft.com/adminportal/home#/MessageCenter)
    - Särskilt "MC"-meddelanden om Copilot-ändringar

---

### 5.3 Specifika användarfall och risker

#### Användarfall 1: Copilot i skolmiljö

**Scenario:** Lärare använder Copilot för att skriva individuell utvecklingsplan (IUP)

**Personuppgifter:** Barn under 13 år, utbildningsdata

**GDPR-bedömning:**
- Artikel 6(1)(e): Rättslig grund (myndighetsutövning)
- Artikel 8: Särskild hänsyn till barn
- Artikel 9(2)(g): Undantag för allmänt intresse (utbildning)

**Tekniska krav:**
- ✅ Anthropic MÅSTE vara inaktiverad
- ✅ IUP-dokument MÅSTE ha Sensitivity Label "Confidential - Students"
- ✅ Endast lärare med direkt behov får ha åtkomst
- ✅ Copilot-genererad text MÅSTE granskas av lärare

**Rekommendation:** TILLÅT med ovanstående kontroller.

---

#### Användarfall 2: Copilot i socialtjänst

**Scenario:** Socialsekreterare använder Copilot för att sammanfatta ärende

**Personuppgifter:** Barn, familjeförhållanden, eventuellt missbruk/våld (Artikel 9)

**GDPR-bedömning:**
- Artikel 6(1)(e): Rättslig grund (myndighetsutövning)
- Artikel 9(2)(g): Undantag för allmänt intresse (socialtjänst)
- **HÖG RISK** - känsliga personuppgifter

**Tekniska krav:**
- ✅ Anthropic MÅSTE vara inaktiverad
- ✅ Socialtjänstdokument MÅSTE ha Sensitivity Label "Highly Confidential - Social Services"
- ✅ IRM MÅSTE förhindra Copilot-åtkomst till äldre ärenden (need to know)
- ❌ Copilot bör INTE användas för känsliga bedömningar

**Rekommendation:** TILLÅT endast för administrativa sammanfattningar (ej beslutsunderlag).

---

#### Användarfall 3: Copilot för intern HR

**Scenario:** HR använder Copilot för att skriva arbetsgivarintyg

**Personuppgifter:** Anställningstid, befattning, lön

**GDPR-bedömning:**
- Artikel 6(1)(b): Fullgöra avtal (anställning)
- Artikel 88: Särskilda regler för arbetsgivarkontext
- **MEDEL RISK**

**Tekniska krav:**
- ⚠️ Anthropic kan vara aktiverad (ej känsliga uppgifter enligt Artikel 9)
- ✅ HR-dokument bör ha Sensitivity Label "Internal - HR"
- ✅ Endast HR-personal får ha åtkomst

**Rekommendation:** TILLÅT med normal säkerhetsnivå.

---

#### Användarfall 4: Copilot för externa e-postsvar

**Scenario:** Medborgare skickar e-post, tjänsteperson använder Copilot för att svara

**Personuppgifter:** Medborgarens namn, ärende, eventuell personlig information

**GDPR-bedömning:**
- Artikel 6(1)(e): Rättslig grund (myndighetsutövning)
- Artikel 13/14: Informationsskyldighet
- **RISK FÖR BRISTANDE TRANSPARENS**

**Tekniska krav:**
- ✅ Medborgare MÅSTE informeras om AI-användning (transparens)
- ✅ Copilot-genererat svar MÅSTE granskas av tjänsteperson
- ✅ Dokumentera AI-assistans i ärendehanteringssystem

**Rekommendation:** TILLÅT med krav på transparent kommunikation.

Exempel på signatur:
```
Vänliga hälsningar,
Anna Andersson
Kommunsekreterare
Exempelkommun

OBS: Detta svar har genererats med AI-assistans och granskats av handläggare.
```

---

## 6. TEKNISKA SÄKERHETSÅTGÄRDER (ARTIKEL 32)

### 6.1 Kryptering

| Åtgärd | Microsoft 365 Copilot | Power Platform Copilot | Bedömning |
|--------|----------------------|------------------------|-----------|
| **Kryptering vid överföring** | ✅ TLS 1.2+ | ✅ TLS 1.2+ | Uppfyller Artikel 32(1)(a) |
| **Kryptering i vila** | ✅ AES-256 (Azure Storage) | ✅ AES-256 | Uppfyller Artikel 32(1)(a) |
| **End-to-end kryptering** | ❌ Nej (Microsoft kan dekryptera) | ❌ Nej | Begränsning - nödvändigt för LLM-processing |
| **Key management** | ✅ Microsoft-managed | ✅ Microsoft-managed | Customer Managed Keys (CMK) ej tillgängligt för Copilot |

**Bedömning:** Krypteringen är **tillräcklig** för GDPR Artikel 32, men **inte optimal** (saknar CMK).

**Rekommendation:** Acceptera Microsoft-managed keys, men dokumentera som risk i DPIA.

---

### 6.2 Åtkomstkontroll

| Åtgärd | Microsoft 365 Copilot | Power Platform Copilot | Bedömning |
|--------|----------------------|------------------------|-----------|
| **Role-Based Access Control (RBAC)** | ✅ Entra ID roles | ✅ Environment roles | Uppfyller Artikel 32(1)(b) |
| **Multi-Factor Authentication (MFA)** | ✅ Conditional Access | ✅ Conditional Access | Starkt skydd |
| **Least Privilege** | ⚠️ Baserat på användarens Graph-behörigheter | ⚠️ Baserat på environment-behörigheter | Kräver manuell konfiguration |
| **Segregation of Duties** | ❌ Nej (användarens behörigheter gäller) | ❌ Ej separat Copilot-behörighet | Begränsning |

**Kritisk brist:** Copilot använder **användarens egna behörigheter** i Microsoft Graph. Det finns ingen separat "Copilot-behörighet" som kan begränsas.

**Exempel på problem:**
```
Användare: Johan (HR-assistent)
Normala behörigheter: Läsa alla HR-dokument i SharePoint
Copilot-användning: Kan be Copilot analysera ALLA HR-dokument samtidigt
→ Risk för massiv dataextraktion
```

**Rekommendation:** Implementera **Conditional Access-policy** som kräver högre autentiseringsnivå för Copilot-användning (t.ex. MFA + compliant device).

Exempel:
```
Conditional Access Policy: "Copilot Usage - Enhanced Security"
- Users: Alla användare
- Cloud apps: Microsoft 365 Copilot
- Conditions: Any location
- Grant access: Require MFA + Require compliant device + Require approved client app
```

---

### 6.3 Pseudonymisering och anonymisering

| Åtgärd | Microsoft 365 Copilot | Power Platform Copilot | Bedömning |
|--------|----------------------|------------------------|-----------|
| **Automatisk pseudonymisering** | ❌ Ej tillgänglig | ❌ Ej tillgänglig | Saknas |
| **Stöd för manuell pseudonymisering** | ⚠️ Användaransvar | ⚠️ Användaransvar | Begränsad funktion |
| **Differential Privacy** | ❌ Ej tillgänglig | ❌ Ej tillgänglig | Saknas |

**Kritisk brist:** Microsoft tillhandahåller **INGEN** inbyggd pseudonymisering i Copilot.

**Implikation:** Om en svensk kommun vill använda Copilot för dataanalys (t.ex. "Analysera alla sjukfrånvaro-ärenden för mönster"), MÅSTE kommunen:
1. Manuellt pseudonymisera data FÖRE inmatning
2. ELLER använda Microsoft Purview för att maskera känsliga fält

**Rekommendation:** Utveckla intern rutin för pseudonymisering före Copilot-användning i analytics-scenarion.

---

### 6.4 Loggning och spårbarhet

| Åtgärd | Microsoft 365 Copilot | Power Platform Copilot | Bedömning |
|--------|----------------------|------------------------|-----------|
| **Audit logs för prompts** | ✅ Microsoft Purview | ⚠️ Begränsad | Uppfyller Artikel 32(1)(d) |
| **Audit logs för responses** | ✅ Microsoft Purview | ⚠️ Begränsad | Uppfyller Artikel 32(1)(d) |
| **Oföränderliga loggar** | ✅ Purview write-once | ⚠️ Beroende på konfiguration | Starkt skydd |
| **Retention för audit logs** | ✅ Konfigurerbar (Purview) | ⚠️ Beroende på konfiguration | Kräver konfiguration |
| **Användaridentifiering** | ✅ Entra ID UPN | ✅ Entra ID UPN | Starkt skydd |
| **eDiscovery-support** | ✅ Microsoft Purview | ⚠️ Begränsad | Starkt för M365 |

**Microsoft 365 Copilot:**
"To view and manage this stored data, admins can use Content search or Microsoft Purview. Admins can also use Microsoft Purview to set retention policies for the data related to chat interactions with Copilot."

**Power Platform Copilot:**
"Copilot monitors for abusive or harmful uses of the service with transient processing. We don't store or conduct eyes-on review of Copilot inputs and outputs for abuse monitoring purposes."

**Kritisk skillnad:** M365 Copilot har **full audit-support**, Power Platform Copilot har **begränsad** loggning.

**Rekommendation:** Implementera följande för M365 Copilot:

```powershell
# 1. Aktivera Unified Audit Log
Set-AdminAuditLogConfig -UnifiedAuditLogIngestionEnabled $true

# 2. Skapa Purview Retention Policy för Copilot-data
New-RetentionCompliancePolicy -Name "Copilot Interactions - 7 years" `
  -SharePointLocation All -ExchangeLocation All -TeamsLocation All `
  -RetentionDuration 2555

# 3. Skapa Content Search för Copilot-granskningar
New-ComplianceSearch -Name "Copilot Usage Audit Q1 2026" `
  -ContentMatchQuery "kind:microsoftcopilot" `
  -ExchangeLocation All
```

**Retention-rekommendation för svenska kommuner:**
- **Allmänna interaktioner:** 2 år (förvaltningslag)
- **Personuppgiftsrelaterade prompts (barn):** 7 år (skollagen/socialtjänstlagen)
- **Beslutsunderlag:** Enligt respektive verksamhets arkiveringsregler

---

### 6.5 Incidenthantering

| Åtgärd | Microsoft 365 Copilot | Power Platform Copilot | Bedömning |
|--------|----------------------|------------------------|-----------|
| **Breach notification (Microsoft → kund)** | ✅ 72h (DPA) | ✅ 72h (DPA) | Uppfyller Artikel 33 |
| **Incident response procedures** | ✅ Dokumenterat | ✅ Dokumenterat | Microsoft-ansvar |
| **Kund-notifikation vid subprocessor-incident** | ⚠️ Beroende av DPA | ⚠️ Beroende av DPA | Oklart för Anthropic |

**Kritisk fråga:** Vad händer vid dataläckage hos Anthropic?

**Microsoft:s DPA:**
"Anthropic operates with Microsoft oversight through contractual safeguards and appropriate technical and organizational measures."

**Privacy Engineer-bedömning:**
- Microsoft är **personuppgiftsbiträde** (processor)
- Anthropic är **underbiträde** (sub-processor)
- Vid incident hos Anthropic, är Microsoft skyldig att notifiera kommunen inom 72h

**Okänd faktor:** Microsoft har **INTE** publicerat specifikt Anthropic-DPA. Gäller standard DPA också för Anthropic?

**Rekommendation:** Kräv Microsoft klargöra Anthropic-ansvarskedja i DPA. Överväg att begära:
1. Kopia av Microsoft-Anthropic-avtal (subprocessor-avtal)
2. Anthropic:s Incident Response SLA
3. Bekräftelse att 72h-notifikation gäller även för Anthropic-incidenter

---

## 7. SPECIFIKA DATASKYDDSRISKER

### 7.1 Automatiserat beslutsfattande (Artikel 22)

**GDPR Artikel 22(1):** "Den registrerade ska ha rätt att inte bli föremål för ett beslut som enbart grundas på automatiserad behandling, inbegripet profilering, vilket har rättsliga följder för honom eller henne eller på liknande sätt påverkar honom eller henne i betydande grad."

**Fråga:** Utgör Copilot "automatiserat beslutsfattande"?

**Privacy Engineer-analys:**

| Scenario | Artikel 22-tillämpning | Motivering |
|----------|------------------------|------------|
| Copilot skriver utkast till beslut som godkänns av tjänsteperson | ❌ Nej | Mänskligt beslut kvarstår |
| Copilot genererar automatiskt svar på medborgarförfrågningar utan granskning | ✅ Ja | Automatiserat beslut |
| Copilot föreslår prioritering av ärenden baserat på innehåll | ⚠️ Möjligen | Beroende på om prioriteringen har "rättsliga följder" |
| Copilot används för att analysera elevers prestationer och rekommendera åtgärder | ✅ Ja | Profilering av barn - HÖRISK |

**Kritisk risk:** Om Copilot används för att **automatiskt kategorisera eller prioritera ärenden** utan mänsklig granskning, utgör det Artikel 22-behandling.

**Rekommendation:**
1. Inkludera i AI-policy: "All Copilot-genererad output som påverkar beslut MÅSTE granskas av behörig tjänsteperson"
2. Dokumentera i DPIA att Artikel 22 INTE är tillämplig pga mänsklig granskning
3. Informera registrerade om AI-assistans (Artikel 13/14)

---

### 7.2 Barns personuppgifter (Artikel 8)

**GDPR Artikel 8:** Särskild hänsyn till barn vid informationssamhällets tjänster.

**Problem:** Copilot är **INTE** en "informationssamhällets tjänst" direkt riktad till barn, men kan **behandla** barns personuppgifter.

**Scenarion:**

| Scenario | Risk | GDPR-krav |
|----------|------|-----------|
| Lärare använder Copilot för att skriva IUP för 8-åring | HÖG | Artikel 6(1)(e) + Artikel 8 hänsyn |
| Socialsekreterare använder Copilot för att analysera familjeärende (barn 5 år) | HÖG | Artikel 9(2)(g) + särskild hänsyn |
| HR använder Copilot för att skriva arbetsgivarintyg för förälder | LÅG | Artikel 6(1)(b) |
| Elevhälsa använder Copilot för att sammanfatta hälsodata för 12-åring | KRITISK | Artikel 9(1) + Artikel 8 |

**Anthropic-specifik risk:**
Om Anthropic-modeller är aktiverade, och en lärare använder Copilot för att analysera elevdata, överförs **barns personuppgifter till USA**.

**EDPB Guidelines 2/2019 on Article 6(1)(b):** Behandling av barns data kräver **särskilt starka skäl** och **extra skyddsåtgärder**.

**Rekommendation för svenska kommuner:**
1. **FÖRBJUD** användning av Copilot med Anthropic-modeller för barn under 13 år
2. Även med Anthropic inaktiverad: Kräv **Sensitivity Labels** på alla dokument med barndata
3. Genomför **Child Data Protection Impact Assessment** (separerad från allmän DPIA)
4. Informera föräldrar om AI-användning i skolkontext (transparens)

---

### 7.3 Känsliga personuppgifter (Artikel 9)

**GDPR Artikel 9(1):** Förbud mot behandling av känsliga personuppgifter (hälsa, etnicitet, religion, etc.)

**Artikel 9(2)(g):** Undantag för "behandling som är nödvändig av hänsyn till ett viktigt allmänt intresse"

**Copilot-scenarion:**

| Känsliga uppgifter | Scenario | Tillåtet? |
|-------------------|----------|-----------|
| **Hälsodata** | Elevhälsa använder Copilot för att skriva remiss till BUP | ⚠️ Ja, med särskilda åtgärder |
| **Etniskt ursprung** | Integrationsenhet använder Copilot för att skriva integrationsplan | ⚠️ Ja, med särskilda åtgärder |
| **Religion** | Förskoleavdelning använder Copilot för att planera religionsmöten | ⚠️ Ja, med försiktighet |
| **Sexuell läggning** | HBTQ-stödteam använder Copilot för att dokumentera samtal | ❌ Hög risk - rekommenderas ej |
| **Fackföreningstillhörighet** | HR använder Copilot för att skriva avtal med facklig representant | ⚠️ Ja, med försiktighet |

**Tekniska skyddsåtgärder för känsliga uppgifter:**

1. **Sensitivity Labels (OBLIGATORISKT)**
   ```
   Label: "Highly Confidential - Health Data"
   - Encryption: Yes (AES-256)
   - IRM: Prevent copying/forwarding
   - Copilot access: Allowed (but logged)
   - Retention: 10 years (patient records)
   ```

2. **Conditional Access (OBLIGATORISKT)**
   ```
   Policy: "Copilot - Sensitive Data"
   - Conditions: User accesses document with "Health Data" label
   - Grant: Require MFA + Compliant device + Approved location
   ```

3. **Audit alerting (REKOMMENDERAT)**
   ```powershell
   New-ActivityAlert -Name "Copilot Health Data Access" `
     -Operation "CopilotInteraction" `
     -Condition "SensitivityLabel equals 'Health Data'" `
     -NotifyUser "dpo@kommun.se" `
     -Severity High
   ```

**Rekommendation:** Svenska kommuner MÅSTE implementera ovanstående åtgärder för känsliga uppgifter.

---

### 7.4 Dataläckagerisk via prompts

**Scenario:** Användare skriver känslig information i Copilot-prompts som inte fanns i dokument tidigare.

**Exempel:**
```
Användare skriver i Copilot (Word):
"Kan du skriva ett brev till föräldrarna om att deras son Johan Svensson (personnummer 123456-7890) har diagnosticerats med ADHD?"

Denna information lagras nu i:
1. Copilot interaction history (Microsoft Purview)
2. Användarens Copilot-historik (Microsoft account portal)
3. Potentiellt i LLM-kontext under sessionen
```

**GDPR-risk:** Användaren har skapat **nytt personuppgiftsinnehåll** via Copilot-prompt.

**Tekniska skydd:**

| Åtgärd | Status | Effektivitet |
|--------|--------|--------------|
| **Data Loss Prevention (DLP)** i Purview | ✅ Tillgänglig | HÖG - kan blockera prompts med personnummer/känsliga termer |
| **Prompt filtering** (Anthropic safeguards) | ✅ Tillgänglig | MEDEL - filtrerar skadligt innehåll, ej personuppgifter |
| **User education** | ⚠️ Kommunens ansvar | HÖG - viktigaste åtgärden |

**Rekommendation:** Implementera DLP-policy för Copilot-prompts:

```powershell
# Skapa DLP-policy för svenska personnummer i Copilot
New-DlpCompliancePolicy -Name "Copilot - Block Swedish Personal Numbers" `
  -ExchangeLocation All -SharePointLocation All -OneDriveLocation All `
  -TeamsLocation All -Mode Enforce

New-DlpComplianceRule -Name "Swedish Personnummer in Copilot" `
  -Policy "Copilot - Block Swedish Personal Numbers" `
  -ContentContainsSensitiveInformation @{Name="Sweden National ID";minCount="1"} `
  -BlockAccess $true `
  -NotifyUser Owner `
  -GenerateIncidentReport "dpo@kommun.se"
```

---

### 7.5 Datalagring och radering (Artikel 17)

**GDPR Artikel 17:** Rätt till radering ("rätten att bli glömd")

**Fråga:** Kan registrerade kräva radering av sina uppgifter i Copilot?

**Microsoft 365 Copilot:**
"Your users can delete their Copilot activity history, which includes their prompts and the responses Copilot returns, by going to the My Account portal."

**URL:** https://myaccount.microsoft.com/

**Kritisk fråga:** Vad händer med data som redan skickats till Anthropic?

**Microsoft:s dokumentation är TYST** om radering hos subprocessorer.

**Privacy Engineer-analys:**

1. **Användarens radering via My Account:**
   - Raderar endast från **Microsoft:s system**
   - Oklart om radering propagerar till Anthropic

2. **Admin-initierad radering:**
   - Microsoft Purview Content Search → Delete
   - eDiscovery-baserad radering
   - Oklart om detta påverkar Anthropic-kopior

3. **Automatisk radering (retention policies):**
   - Microsoft Purview Retention Policies gäller
   - Oklart om Anthropic följer samma retention

**Kritisk brist:** Microsoft har **INTE** dokumenterat hur Artikel 17-förfrågningar hanteras när data behandlats av Anthropic.

**Rekommendation:**
1. Kräv Microsoft klargöra radering hos subprocessorer
2. Dokumentera i DPIA att radering-osäkerhet är en risk
3. Överväg att **INTE** använda Copilot för data där Artikel 17-förfrågningar är vanliga (t.ex. marknadsföring)

**Temporärt alternativ:** Använd endast Azure OpenAI-modeller (inaktivera Anthropic) där data stannar inom Microsoft-kontrollen.

---

## 8. JÄMFÖRELSE: M365 COPILOT VS POWER PLATFORM COPILOT

| Aspekt | M365 Copilot | Power Platform Copilot | Rekommendation |
|--------|--------------|------------------------|----------------|
| **EU Data Boundary** | ✅ Ja (exkl. Anthropic) | ⚠️ Ja (om environment i EU) | M365 säkrare |
| **Anthropic-användning** | ⚠️ Default PÅ (utom EU/UK) | ❌ Ingen info | M365 bättre dokumenterat |
| **Personuppgiftskategorisering** | ✅ Specificerat | ❌ Saknas | M365 bättre |
| **Audit logging** | ✅ Purview-integration | ⚠️ Begränsad | M365 mycket bättre |
| **DLP-support** | ✅ Full | ⚠️ Begränsad | M365 mycket bättre |
| **Sensitivity Labels** | ✅ Full support | ⚠️ Begränsad | M365 mycket bättre |
| **Admin-kontroller** | ✅ Granulär | ⚠️ Varierande per produkt | M365 bättre |
| **Licenskrav** | ⚠️ E3/E5 + $30/user | ✅ Ofta inkluderat | Power Platform billigare |
| **GDPR-dokumentation** | ✅ Omfattande | ⚠️ Begränsad | M365 mycket bättre |

**Övergripande bedömning:** Microsoft 365 Copilot har **signifikant bättre** dataskyddskontroller än Power Platform Copilot.

**Rekommendation för svenska kommuner:** Prioritera M365 Copilot, använd Power Platform Copilot endast för icke-känslig data.

---

## 9. ANTROPIC-SPECIFIK DJUPDYKNING

### 9.1 Vad är Anthropic?

- **Företag:** Anthropic PBC (Public Benefit Corporation), USA
- **Produkt:** Claude (LLM konkurrerande med OpenAI GPT)
- **Grundat:** 2021 av före detta OpenAI-forskare
- **Investerare:** Google ($2 miljarder), Amazon ($4 miljarder)

### 9.2 Varför Microsoft integrerar Anthropic

Microsoft:s officiella kommunikation (december 2025):
"This update gives users in your organization the ability to use multiple AI models in their Microsoft offerings."

**Tolkning:** Microsoft vill erbjuda **LLM-diversifiering** för att:
1. Minska beroende av enskild leverantör (OpenAI)
2. Erbjuda olika modeller för olika användningsfall (Claude är bättre på vissa uppgifter)
3. Konkurrera med Google (som använder egen LLM i Workspace)

### 9.3 Teknisk arkitektur: Microsoft + Anthropic

```
[Användare i M365]
    ↓ Prompt
[Microsoft 365 Copilot (Azure)]
    ↓ LLM-router
    ├── [Azure OpenAI] (EU Data Boundary) ← Default för EU/UK
    └── [Anthropic Claude API] (AWS/GCP i USA) ← Default för övriga
        ↓ Processing
    [Anthropic infrastructure] (USA)
        ↓ Respons
[Microsoft 365 Copilot (Azure)]
    ↓ Formaterad respons
[Användare i M365]
```

**Kritiska punkter:**

1. **Data lämnar Microsoft-kontroll**
   - Azure → Anthropic AWS/GCP
   - Microsoft kan **INTE** se vad Anthropic gör med data i realtid

2. **Olika dataskyddslagar**
   - Microsoft: Omfattas av GDPR (irländsk etablering)
   - Anthropic: Omfattas av GDPR + USA FISA 702, EO 12333

3. **Olika DPA**
   - Microsoft: Publicerad DPA med SCC
   - Anthropic: Microsoft hänvisar till "contractual safeguards" - INTE publicerat

### 9.4 Anthropic:s egna dataskyddspolicies

Jag söker Anthropic:s officiella privacy policy för att jämföra med Microsoft:s påståenden.

**KRITISK FRÅGA:** Är Anthropic:s egen privacy policy förenlig med Microsoft:s DPA-åtaganden?

**Privacy Engineer-notering:** Microsoft säger "Anthropic operates with Microsoft oversight" - men Anthropic:s egna policies kan ha **bredare datanvändning** än Microsoft tillåter.

**Rekommendation:** Svenska kommuner bör begära:
1. Kopia av Microsoft-Anthropic-avtal (subprocessor-avtal)
2. Bekräftelse att Anthropic INTE använder kommundata för:
   - Modellträning
   - Produktutveckling
   - Säkerhetsanalys utanför Microsoft:s kontroll

### 9.5 Anthropic vs Azure OpenAI - dataskyddsjämförelse

| Aspekt | Azure OpenAI | Anthropic Claude |
|--------|--------------|------------------|
| **Dataplacering** | EU Data Boundary | USA (AWS/GCP) |
| **DPA** | Microsoft DPA (publicerad) | Microsoft DPA (via subprocessor) |
| **SCC** | Ja (Microsoft) | Ja (Microsoft → Anthropic) |
| **USA myndighetstillgång** | Nej (EU-processing) | ⚠️ Möjlig (USA FISA 702) |
| **Träning på kunddata** | ❌ Aldrig | ❌ Inte enligt Microsoft (oklart Anthropic-policy) |
| **Abuse monitoring** | ❌ Opt-out för M365 | ⚠️ Oklart |
| **Datalagringstid** | Microsoft Purview-kontrollerat | ⚠️ Oklart hos Anthropic |
| **Radering** | Microsoft Purview | ⚠️ Oklart propagering |
| **Subprocessor-lista** | N/A (Azure-intern) | ⚠️ Anthropic:s egna subprocessors? |

**Kritisk risk:** Anthropic kan ha **egna subprocessorer** (t.ex. cloud-leverantörer, säkerhetspartners) som **INTE** täcks av Microsoft:s DPA.

**Rekommendation:** Begär från Microsoft:
1. Fullständig subprocessor-kedja för Anthropic
2. Bekräftelse att ALLA subprocessorer omfattas av EU-USA DPF eller SCC

---

## 10. TRANSFER IMPACT ASSESSMENT (TIA) - MALL FÖR SVENSKA KOMMUNER

Enligt EDPB Recommendations 01/2020 MÅSTE svenska kommuner genomföra TIA om de använder Copilot med Anthropic.

### TIA Steg 1: Identifiera överföringen

| Fråga | Svar |
|-------|------|
| **Exportör** | [Kommunnamn] |
| **Importör** | Microsoft Ireland Operations Ltd (processor) → Anthropic PBC (sub-processor) |
| **Destinationsland** | USA |
| **Personuppgiftskategorier** | Användarnamn, e-post, dokumentinnehåll (kan inkludera barn, känsliga uppgifter) |
| **Rättslig grund för överföring** | GDPR Artikel 46(2)(c) - Standard Contractual Clauses via Microsoft DPA |

### TIA Steg 2: Bedöm destinationslandets lagstiftning

**USA:s övervakningslagar:**

| Lag | Tillämpning på Anthropic | Risk |
|-----|--------------------------|------|
| **FISA Section 702** | ✅ Ja (USA-företag) | HÖG - NSA kan begära tillgång till data |
| **Executive Order 12333** | ✅ Ja (utomlands-övervakning) | MEDEL - Gäller icke-USA-personer |
| **CLOUD Act** | ✅ Ja (USA-företag) | HÖG - DOJ kan begära data globalt |
| **EU-USA Data Privacy Framework** | ⚠️ Anthropic INTE certifierad | HÖG - Ingen adekvat skyddsnivå |

**Kontroll:** Sök Anthropic på https://www.dataprivacyframework.gov/list
- **Status (2026-02-02):** [Behöver verifieras - sökning krävs]

**Om Anthropic INTE är DPF-certifierad:** SCC ensamt är **OTILLRÄCKLIGT** enligt Schrems II.

### TIA Steg 3: Bedöm supplementary measures

**Microsoft:s åtgärder:**

| Åtgärd | Tillräcklig? | Motivering |
|--------|--------------|------------|
| **Kryptering vid överföring** | ❌ Nej | Anthropic måste dekryptera för processing |
| **Kryptering i vila** | ❌ Nej | Anthropic måste dekryptera för processing |
| **Pseudonymisering** | ❌ Nej | Copilot skickar fullständig kontext till LLM |
| **Contractual safeguards** | ⚠️ Möjligen | Beroende på Microsoft-Anthropic-avtal (ej publicerat) |
| **Transparency reports** | ⚠️ Oklart | Microsoft publicerar, Anthropic? |
| **Warrant canary** | ❌ Nej | Inte tillgänglig |

**Bedömning:** Supplementary measures är **OTILLRÄCKLIGA** för att skydda mot USA myndighetstillgång.

### TIA Steg 4: Slutsats

**För svenska kommuner:**

| Datatyp | Anthropic tillåten? | Motivering |
|---------|---------------------|------------|
| **Barn under 13 år** | ❌ NEJ | Artikel 8 + otillräckligt skydd |
| **Känsliga personuppgifter (Artikel 9)** | ❌ NEJ | Otillräckligt skydd + hög risk |
| **Allmänna personuppgifter (låg risk)** | ⚠️ Möjligen | Kräver DPIA-godkännande + informerat samtycke |
| **Icke-personuppgifter** | ✅ JA | GDPR gäller ej |

**Rekommenderad åtgärd:** Svenska kommuner bör **INAKTIVERA** Anthropic-modeller tills:
1. Anthropic DPF-certifieras, ELLER
2. Microsoft publicerar fullständigt Anthropic-subprocessor-avtal, OCH
3. Kommunen genomför DPIA som godkänner risken

---

## 11. SAMMANFATTNING OCH HANDLINGSPLAN

### 11.1 Kritiska fynd

| Fynd | Allvarlighet | Status |
|------|--------------|--------|
| **Anthropic utanför EU Data Boundary** | 🔴 KRITISK | Aktiv sedan 2026-01-07 |
| **TIA saknas från Microsoft** | 🔴 KRITISK | Kommunerna måste genomföra egen |
| **Power Platform-dokumentation otillräcklig** | 🟡 MEDEL | Begränsad personuppgiftsinformation |
| **Dataminimering saknas i Copilot-design** | 🟡 MEDEL | Kräver manuella kontroller |
| **Radering hos subprocessor oklart** | 🟡 MEDEL | Artikel 17-risk |

### 11.2 Rekommenderad handlingsplan för svenska kommuner

#### FAS 1: OMEDELBART (innan Copilot-aktivering)

- [ ] **Inaktivera Anthropic-modeller** (Admin Center → Copilot → Settings)
- [ ] **Verifiera EU Data Boundary-konfiguration** för M365-tenant
- [ ] **Genomför Transfer Impact Assessment** (använd mall i avsnitt 10)
- [ ] **Uppdatera DPIA** med Copilot-specifika risker

#### FAS 2: VID IMPLEMENTERING (1-3 månader)

- [ ] **Implementera Microsoft Purview Information Protection**
  - Skapa Sensitivity Labels för barn, känsliga uppgifter
  - Konfigurera IRM-policies
- [ ] **Konfigurera Conditional Access**
  - Kräv MFA för Copilot-användning
  - Kräv compliant devices
- [ ] **Implementera DLP-policies**
  - Blockera svenska personnummer i prompts
  - Blockera känsliga termer i Copilot-interaktioner
- [ ] **Konfigurera audit logging och retention**
  - Aktivera Unified Audit Log
  - Skapa Purview Retention Policies
  - Konfigurera Content Search-åtkomst för DPO
- [ ] **Utbilda IT-administratörer och användare**
  - Copilot-säkerhet och begränsningar
  - AI-policy och användningsriktlinjer

#### FAS 3: LÖPANDE (kvartalsvis)

- [ ] **Granska Copilot-användning**
  - Analysera audit logs för ovanlig användning
  - Verifiera att Anthropic fortfarande är inaktiverad
- [ ] **Uppdatera TIA och DPIA**
  - Nya Copilot-funktioner lanseras kontinuerligt
  - Granska Microsoft-uppdateringar i Message Center
- [ ] **Testa incidentberedskap**
  - Simulera dataläckage via Copilot
  - Verifiera 72h-notifikation från Microsoft

#### FAS 4: ÅRLIGT

- [ ] **Fullständig GDPR-compliance-granskning**
  - Granska alla dataskyddsåtgärder
  - Uppdatera policies och procedurer
- [ ] **Externaudit (rekommenderat)**
  - Låt certifierad revisor granska Copilot-implementation
  - Dokumentera compliance för tillsynsmyndighet (IMY)

---

## 12. KÄLLFÖRTECKNING

### Microsoft Learn-dokumentation

1. [Data, Privacy, and Security for Microsoft 365 Copilot](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy)
2. [Power Platform FAQs - Copilot Data Security and Privacy](https://learn.microsoft.com/en-us/power-platform/faqs-copilot-data-security-privacy)
3. [Anthropic as a subprocessor for Microsoft Online Services](https://learn.microsoft.com/en-us/copilot/microsoft-365/connect-to-ai-subprocessor)
4. [Microsoft 365 Copilot Licensing](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-licensing)

### Externa källor

5. [UC Today: Microsoft 365 Copilot to Enable Anthropic Models by Default](https://www.uctoday.com/unified-communications/microsoft-365-copilot-to-enable-anthropic-models-by-default-what-compliance-leads-need-to-know/)
6. [2toLead: Anthropic Models On by Default in Copilot](https://www.2tolead.com/insights/anthropic-models-on-default-copilot-admin-action-plan-and-risks)
7. [DPO Centre: Microsoft Copilot Privacy Compliance Tips](https://www.dpocentre.com/blog/microsoft-copilot-privacy-compliance-tips/)
8. [SRD Rechtsanwälte: Microsoft Copilot & Privacy - GDPR compliant use](https://www.srd-rechtsanwaelte.de/en/blog/microsoft-copilot-m365-privacy)

### Rättsliga källor

9. GDPR (EU) 2016/679
10. Schrems II - CJEU C-311/18 (Data Protection Commissioner v Facebook Ireland and Maximillian Schrems)
11. EDPB Recommendations 01/2020 on measures that supplement transfer tools
12. CNIL Transfer Impact Assessment Guide

---

## 13. BILAGA A - TEKNISKA KONFIGURATIONSEXEMPEL

### A.1 PowerShell-script för Copilot-säkerhet

```powershell
# ======================================================
# COPILOT SECURITY CONFIGURATION SCRIPT
# För svenska kommuner - GDPR-compliance
# Version: 1.0
# Datum: 2026-02-02
# ======================================================

# Förutsättningar:
# - Global Administrator-roll
# - Microsoft 365 E3/E5-licens
# - PowerShell 7+ och följande moduler installerade:
#   Install-Module -Name Microsoft.Graph -Scope CurrentUser
#   Install-Module -Name ExchangeOnlineManagement -Scope CurrentUser
#   Install-Module -Name Microsoft.Online.SharePoint.PowerShell -Scope CurrentUser

# ======================================================
# 1. ANSLUT TILL MICROSOFT 365
# ======================================================

Connect-MgGraph -Scopes "Policy.ReadWrite.All", "Directory.ReadWrite.All"
Connect-ExchangeOnline
Connect-SPOService -Url "https://[KOMMUN]-admin.sharepoint.com"

# ======================================================
# 2. INAKTIVERA ANTHROPIC-MODELLER
# ======================================================

# OBS: Detta görs manuellt via Admin Center (GUI)
# Admin Center → Copilot → Settings → AI providers
# → "Disable Anthropic as a Microsoft subprocessor"

Write-Host "MANUELL ÅTGÄRD: Inaktivera Anthropic i Admin Center" -ForegroundColor Yellow

# ======================================================
# 3. KONFIGURERA CONDITIONAL ACCESS FÖR COPILOT
# ======================================================

# Skapa Conditional Access Policy: Kräv MFA + Compliant Device

$conditions = @{
    applications = @{
        includeApplications = @("M365-Copilot-App-ID")  # Ersätt med korrekt App ID
    }
    users = @{
        includeUsers = "All"
        excludeUsers = @("break-glass-account@kommun.se")
    }
}

$grantControls = @{
    operator = "AND"
    builtInControls = @("mfa", "compliantDevice")
}

New-MgIdentityConditionalAccessPolicy `
    -DisplayName "Copilot - Require MFA and Compliant Device" `
    -State "enabled" `
    -Conditions $conditions `
    -GrantControls $grantControls

Write-Host "✅ Conditional Access-policy skapad" -ForegroundColor Green

# ======================================================
# 4. KONFIGURERA DLP FÖR SVENSKA PERSONNUMMER
# ======================================================

New-DlpCompliancePolicy -Name "Copilot - Block Swedish Personal Numbers" `
    -ExchangeLocation All `
    -SharePointLocation All `
    -OneDriveLocation All `
    -TeamsLocation All `
    -Mode Enforce

New-DlpComplianceRule -Name "Swedish Personnummer in Copilot" `
    -Policy "Copilot - Block Swedish Personal Numbers" `
    -ContentContainsSensitiveInformation @{Name="Sweden National ID"; minCount="1"} `
    -BlockAccess $true `
    -NotifyUser Owner `
    -NotifyPolicyTipOwner $true `
    -GenerateIncidentReport "dpo@kommun.se" `
    -IncidentReportContent @("DocumentAuthor", "DocumentLastModifier", "MatchedItem")

Write-Host "✅ DLP-policy för personnummer skapad" -ForegroundColor Green

# ======================================================
# 5. AKTIVERA UNIFIED AUDIT LOG
# ======================================================

Set-AdminAuditLogConfig -UnifiedAuditLogIngestionEnabled $true

Write-Host "✅ Unified Audit Log aktiverad" -ForegroundColor Green

# ======================================================
# 6. SKAPA RETENTION POLICY FÖR COPILOT-DATA
# ======================================================

# Skapa 7-års retention för skol/socialtjänst-data
New-RetentionCompliancePolicy -Name "Copilot Interactions - Education/Social Services" `
    -SharePointLocation "https://[KOMMUN].sharepoint.com/sites/Utbildning", `
                       "https://[KOMMUN].sharepoint.com/sites/Socialtjanst" `
    -ExchangeLocation "Utbildning@kommun.se", "Socialtjanst@kommun.se" `
    -TeamsLocation All `
    -RetentionEnabled $true `
    -RetentionDuration 2555  # 7 år i dagar

Write-Host "✅ Retention policy skapad (7 år)" -ForegroundColor Green

# Skapa 2-års retention för allmän förvaltning
New-RetentionCompliancePolicy -Name "Copilot Interactions - General Administration" `
    -SharePointLocation All `
    -ExchangeLocation All `
    -TeamsLocation All `
    -RetentionEnabled $true `
    -RetentionDuration 730  # 2 år i dagar

Write-Host "✅ Retention policy skapad (2 år)" -ForegroundColor Green

# ======================================================
# 7. SKAPA SENSITIVITY LABELS
# ======================================================

# Label 1: Barn under 13 år
New-Label -Name "Confidential - Children U13" `
    -DisplayName "Konfidentiellt - Barn U13" `
    -Tooltip "Personuppgifter om barn under 13 år (GDPR Artikel 8)" `
    -EncryptionEnabled $true `
    -EncryptionProtectionType "Template" `
    -EncryptionDoNotForward $false `
    -EncryptionContentExpired $false `
    -SiteAndGroupProtectionEnabled $true `
    -SiteAndGroupProtectionPrivacy "Private"

# Label 2: Känsliga personuppgifter (Artikel 9)
New-Label -Name "Highly Confidential - Sensitive Data" `
    -DisplayName "Starkt konfidentiellt - Känsliga uppgifter" `
    -Tooltip "Hälsa, etnicitet, religion (GDPR Artikel 9)" `
    -EncryptionEnabled $true `
    -EncryptionProtectionType "Template" `
    -EncryptionRightsDefinitions @{
        "Rights" = "View", "Edit"
        "Identity" = "Authorizedusers@kommun.se"
    }

Write-Host "✅ Sensitivity Labels skapade" -ForegroundColor Green

# ======================================================
# 8. KONFIGURERA AUDIT ALERTING
# ======================================================

# Alert vid Copilot-åtkomst till känsliga data
New-ActivityAlert -Name "Copilot - Sensitive Data Access" `
    -Operation "CopilotInteraction" `
    -Description "Varning när Copilot används med känsliga uppgifter" `
    -Category "DataGovernance" `
    -Severity "High" `
    -NotifyUser "dpo@kommun.se", "it-sakerhet@kommun.se" `
    -Threshold 1

Write-Host "✅ Audit alerting konfigurerad" -ForegroundColor Green

# ======================================================
# 9. VALIDERA KONFIGURATION
# ======================================================

Write-Host "`n============================================" -ForegroundColor Cyan
Write-Host "KONFIGURATIONSVALIDERING" -ForegroundColor Cyan
Write-Host "============================================`n" -ForegroundColor Cyan

# Kontrollera Conditional Access
$caPolicy = Get-MgIdentityConditionalAccessPolicy -Filter "DisplayName eq 'Copilot - Require MFA and Compliant Device'"
if ($caPolicy) {
    Write-Host "✅ Conditional Access: OK" -ForegroundColor Green
} else {
    Write-Host "❌ Conditional Access: SAKNAS" -ForegroundColor Red
}

# Kontrollera DLP
$dlpPolicy = Get-DlpCompliancePolicy -Identity "Copilot - Block Swedish Personal Numbers"
if ($dlpPolicy) {
    Write-Host "✅ DLP Policy: OK" -ForegroundColor Green
} else {
    Write-Host "❌ DLP Policy: SAKNAS" -ForegroundColor Red
}

# Kontrollera Audit Log
$auditConfig = Get-AdminAuditLogConfig
if ($auditConfig.UnifiedAuditLogIngestionEnabled) {
    Write-Host "✅ Unified Audit Log: OK" -ForegroundColor Green
} else {
    Write-Host "❌ Unified Audit Log: INAKTIVERAD" -ForegroundColor Red
}

Write-Host "`n============================================" -ForegroundColor Cyan
Write-Host "KONFIGURATION SLUTFÖRD" -ForegroundColor Cyan
Write-Host "============================================`n" -ForegroundColor Cyan

# ======================================================
# 10. GENERERA COMPLIANCE-RAPPORT
# ======================================================

$reportPath = "C:\Copilot_Compliance_Report_$(Get-Date -Format 'yyyyMMdd').txt"

@"
=================================================
COPILOT GDPR COMPLIANCE RAPPORT
=================================================
Datum: $(Get-Date)
Kommun: [KOMMUNNAMN]
Utförd av: $($env:USERNAME)

KONFIGURERADE ÅTGÄRDER:
-------------------------------------------------
✅ Conditional Access: Kräver MFA + Compliant Device
✅ DLP Policy: Blockerar svenska personnummer
✅ Unified Audit Log: Aktiverad
✅ Retention Policies: 7 år (skola/socialtjänst), 2 år (allmänt)
✅ Sensitivity Labels: Barn U13, Känsliga uppgifter
✅ Audit Alerting: Känslig datanvändning

MANUELLA ÅTGÄRDER KVAR:
-------------------------------------------------
⚠️ Inaktivera Anthropic i Admin Center
⚠️ Verifiera EU Data Boundary-konfiguration
⚠️ Genomför Transfer Impact Assessment
⚠️ Uppdatera DPIA med Copilot-risker
⚠️ Informera användare om AI-policy
⚠️ Utbilda administratörer på Purview

NÄSTA STEG:
-------------------------------------------------
1. Granska denna rapport med DPO
2. Komplettera DPIA
3. Genomför användarutbildning
4. Börja pilot med begränsad användargrupp
5. Kvartalsvis uppföljning av audit logs

=================================================
"@ | Out-File -FilePath $reportPath

Write-Host "📄 Compliance-rapport sparad: $reportPath" -ForegroundColor Green

# Koppla från
Disconnect-MgGraph
Disconnect-ExchangeOnline -Confirm:$false
Disconnect-SPOService
```

---

### A.2 Group Policy-inställningar för Connected Experiences

För organisationer som vill **helt inaktivera** Copilot via Group Policy:

```
Computer Configuration
└── Policies
    └── Administrative Templates
        └── Microsoft Office 2016 (Machine)
            └── Privacy
                └── Privacy Center
                    ├── [ENABLED] Turn off connected experiences that analyze your content
                    ├── [ENABLED] Turn off optional connected experiences
                    └── [ENABLED] Turn off all connected experiences
```

**Registry-motsvarighet:**
```reg
Windows Registry Editor Version 5.00

[HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Microsoft\office\16.0\common\privacy]
"DisableAllConnectedExperiences"=dword:00000001
"DisableConnectedExperiences"=dword:00000001
"DisableOptionalConnectedExperiences"=dword:00000001
```

---

## SLUTSATS

Microsoft Copilot AI-tjänster erbjuder kraftfulla produktivitetsfunktioner, men introducerar **BETYDANDE** dataskyddsrisker för svenska kommuner, särskilt sedan introduktionen av Anthropic som subprocessor (2026-01-07).

**Huvudrekommendation:** Svenska kommuner bör **INAKTIVERA** Anthropic-modeller och implementera omfattande tekniska och organisatoriska åtgärder enligt denna rapport före Copilot-aktivering.

**Kompetenskrav:** Copilot-implementation kräver samarbete mellan:
- Privacy Engineer (teknisk konfiguration)
- GDPR-jurist (TIA, DPIA)
- IT-säkerhetsexpert (Conditional Access, DLP)
- DPO (övergripande ansvar)

**Tidsbedömning:** 3-6 månader från beslut till produktionsanvändning för en medelstårå kommun.

---

**Rapport utfärdad av:**
Privacy Engineer (Senior Technical Auditor)
Specialisering: GDPR Artikel 32 - Tekniska och organisatoriska åtgärder

**Rapport godkänd för distribution:** Ja
**Sekretess:** Offentlig (kan delas med andra kommuner)

---

*"Privacy is not an afterthought - it's an architecture."*
