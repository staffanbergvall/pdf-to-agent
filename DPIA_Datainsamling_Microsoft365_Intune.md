# DPIA-underlag: Datainsamling i Microsoft 365 och Intune

**Version:** 2.0
**Datum:** 2026-02-01
**Granskad av:** GDPR-jurist, Dataskyddsexpert, IT-säkerhetsexpert
**Status:** Komplett DPIA-underlag enligt artikel 35

---

## Sammanfattning

Detta dokument beskriver:
1. **Vilka datatyper** som samlas in av Microsoft 365 och Intune
2. **Administrativa inställningar** för att begränsa datainsamling
3. **Juridisk analys** (rättslig grund, Controller/Processor, tredjeland)
4. **Privacy by Design-bedömning** av standardinställningar
5. **Riskbedömning** per datakategori

---

## Innehållsförteckning

1. [Systematisk beskrivning av behandlingen](#1-systematisk-beskrivning)
2. [Exakta datatyper som samlas in](#2-exakta-datatyper)
3. [Rättslig grund per datakategori](#3-rättslig-grund)
4. [Controller vs Processor-analys](#4-controller-processor)
5. [Tredjelandsöverföring](#5-tredjelandsöverföring)
6. [Microsoft Intune - Inställningar](#6-microsoft-intune)
7. [Microsoft 365 Apps - Privacy Controls](#7-m365-apps)
8. [Microsoft 365 Admin Center](#8-admin-center)
9. [Windows Telemetri via Intune](#9-windows-telemetri)
10. [Microsoft Defender for Endpoint](#10-defender)
11. [Microsoft 365 Copilot](#11-copilot)
12. [Viva Insights](#12-viva-insights)
13. [Beroenden och konflikter](#13-beroenden)
14. [Privacy by Design-analys](#14-privacy-by-design)
15. [Riskbedömning](#15-riskbedömning)
16. [Registrerades rättigheter](#16-registrerades-rättigheter)
17. [Informationsplikt](#17-informationsplikt)
18. [Sammanfattande rekommendationer](#18-rekommendationer)

---

## 1. Systematisk beskrivning av behandlingen

### 1.1 Ändamål

| Behandling | Ändamål | Nödvändighet |
|------------|---------|--------------|
| MDM-hantering | Säker enhetshantering och policyefterlevnad | Nödvändig |
| Diagnostikdata (Required) | Säkerhet och uppdateringar | Nödvändig |
| Diagnostikdata (Optional) | Produktförbättring | Valfri |
| Endpoint Analytics | Prestandaövervakning | Valfri |
| Connected Experiences | Utökad funktionalitet | Valfri |
| Usage Analytics | Organisationsinsikter | Valfri |

### 1.2 Kategorier av registrerade

- Anställda (FOB)
- Pedagogisk personal (SPV)
- Elever/barn (SPV) - **utsatt grupp enligt GDPR**

---

## 2. Exakta datatyper som samlas in

### 2.1 Endpoint Analytics - Fullständig datainsamling

| Datapunkt | Klassificering | Personuppgift? | Exempel |
|-----------|---------------|----------------|---------|
| `logOnId` | Identifierande | **JA** | `S-1-5-21-3623811015-...` |
| `aaddeviceid` | Pseudonymiserad | **JA** | Entra device GUID |
| `localId` (MachineId) | Pseudonymiserad | **JA** | Unik enhets-ID |
| `gpLogonDurationInMilliseconds` | Identifierande | **JA** | Kopplad till användares inloggning |
| `topProcesses` | **Identifierande** | **JA** | Innehåller användarnamn i sökvägar |
| `coreBootTimeInMilliseconds` | Teknisk | Nej | Prestandadata |
| `totalBootTimeInMilliseconds` | Teknisk | Nej | Prestandadata |

**KRITISK OBSERVATION:**
`topProcesses` innehåller fullständiga sökvägar som kan avslöja användarnamn:
```
C:\Users\AnnaAndersson\AppData\Local\Microsoft\Teams\current\Teams.exe
```

### 2.2 Windows Required Telemetry (OBLIGATORISK)

Denna data samlas **ALLTID** in och kan inte stängas av:

| Datakategori | Specifika datapunkter | Personuppgift? |
|--------------|----------------------|----------------|
| Enhetsattribut | Kameraupplösning, skärmtyp, batterityp | Nej |
| Nätverksattribut | Antal nätverkskort, hastighet, **IMEI-nummer** | **JA (IMEI)** |
| Processor/minne | Antal kärnor, arkitektur, hastighet | Nej |
| OS-attribut | Windows-edition, virtualiseringsstatus | Nej |
| Lagring | Antal enheter, typ, storlek | Nej |
| Kringutrustning | Anslutna skrivare, externa lagringsenheter | Nej |
| Appkrascher | Appstatus, processortid, minnesanvändning | Nej |

**KRITISKT: IMEI-nummer samlas OBLIGATORISKT** - detta är en direkt identifierare som inte kan inaktiveras.

### 2.3 Windows Optional Telemetry (VALFRI)

| Datakategori | Integritetspåverkan | Varning |
|--------------|---------------------|---------|
| Webbhistorik (Edge/IE) | **HÖG** | Besökta webbplatser |
| Söktermer | **HÖG** | Sökningar i Microsoft-webbläsare |
| Appaktivitet | **HÖG** | Vilka program, hur länge, responstid |
| Kraschrapporter | **KRITISK** | **Kan innehålla dokumentinnehåll** |
| Diagnostikloggar | **HÖG** | Fullständiga systemloggar |

**KRITISK VARNING från Microsoft:**
> "Crash data... may unintentionally contain personal data, such as portions of memory from a document and a web page"

### 2.4 Company Portal Usage Data

| Datapunkt | Klassificering | Personuppgift? |
|-----------|---------------|----------------|
| Microsoft Entra user ID | Identifierande | **JA** |
| Device ID | Pseudonymiserad | **JA** |
| User Session ID | Identifierande | **JA** |
| User language | Indirekt identifierande | Möjligen |
| User time zone | Indirekt identifierande | Möjligen |
| Page views/actions | **Beteendedata** | **JA** |
| Compliance status | Indirekt identifierande | **JA** |

### 2.5 Connected Experiences - Data som skickas till Microsoft

| Funktion | Data som skickas | Microsofts roll |
|----------|------------------|-----------------|
| **Translator** | Markerad text eller hela dokumentet | Processor |
| **Editor** | Text som analyseras | Processor |
| **PowerPoint Designer** | Bildinnehåll och layout | Processor |
| **Smart Lookup** | Markerat ord + kontext | **Controller** |
| **Similarity Checker** | **HELA Word-dokumentet** | **Controller** |
| **Research** | Söktermer + dokumentkontext | **Controller** |
| **Speaker Coach** | **Mikrofonljud under övning** | Processor |
| **Transcribe** | Ljudinspelning | Processor |
| **Weather Bar** | Platsdata | Controller |
| **LinkedIn Resume Assistant** | CV-innehåll + karriärdata | **Controller** |

---

## 3. Rättslig grund per datakategori

### 3.1 Required Data

| Datakategori | Rättslig grund | GDPR-artikel | Motivering |
|--------------|---------------|--------------|------------|
| Enhetsinformation för MDM | Berättigat intresse | Art. 6.1(f) | Nödvändigt för IT-säkerhet |
| Säkerhetsrelaterad telemetri | Berättigat intresse | Art. 6.1(f) | Nödvändigt för nätverksskydd |
| Licensvalidering | Avtal | Art. 6.1(b) | Fullgöra tjänsteavtal |
| Grundläggande feldiagnostik | Berättigat intresse | Art. 6.1(f) | Systemstabilitet |

### 3.2 Optional Data

| Datakategori | Rättslig grund | Kommentar |
|--------------|---------------|-----------|
| Endpoint Analytics | Art. 6.1(f) eller 6.1(a) | Kräver dokumenterad intresseavvägning |
| Enhanced Device Inventory | Art. 6.1(f) | Behov måste motiveras |
| Connected Experiences (analyze) | Art. 6.1(a) | **Problematiskt i arbetsgivarrelation** |
| Optional Telemetry | Art. 6.1(a) | Kan innehålla känslig data |

### 3.3 Särskilda kategorier (Artikel 9)

**Connected Experiences som analyserar innehåll** kan potentiellt behandla särskilda kategorier om dokumentinnehåll avslöjar:
- Hälsoinformation
- Politiska åsikter
- Fackföreningsmedlemskap

**Kräver:** Artikel 9.2-undantag (typiskt 9.2(a) uttryckligt samtycke eller 9.2(b) arbetsrättsliga skyldigheter)

---

## 4. Controller vs Processor-analys

### 4.1 Microsoft som Processor

| Scenario | Artikel 28 tillämplig | Organisationens kontroll |
|----------|----------------------|-------------------------|
| Intune service data | JA | Full kontroll via DPA |
| Windows diagnostic data MED processor config | JA | Kan ge instruktioner |
| Customer Data (M365) | JA | Full kontroll |

### 4.2 Microsoft som Controller

| Scenario | Artikel 28 tillämplig | Organisationens kontroll |
|----------|----------------------|-------------------------|
| Windows diagnostic data UTAN processor config | **NEJ** | **Begränsad** |
| Optional diagnostic data för produktförbättring | **NEJ** | **Begränsad** |
| Smart Lookup, Similarity Checker, Research | **NEJ** | **Ingen** |
| LinkedIn Resume Assistant | **NEJ** | **Ingen** |

### 4.3 Juridiska konsekvenser av Controller-status

När Microsoft är Controller:
1. **Organisationen behöver egen rättslig grund** för överföringen till Microsoft
2. **Artikel 26** kan bli aktuell (gemensamt personuppgiftsansvariga)
3. **Organisationen har begränsad kontroll** över vidarebehandling
4. **Informationsplikt enligt art. 13/14** - registrerade måste informeras

---

## 5. Tredjelandsöverföring

### 5.1 EU Data Boundary - Omfattning och undantag

| Datatyp | Inom EU Data Boundary | Kommentar |
|---------|----------------------|-----------|
| Customer Data | **JA** | Från 1 januari 2023 |
| Service Generated Data | Delvis | Viss pseudonymiserad data kan överföras |
| Diagnostic Data | **NEJ** (med undantag) | Kan överföras till USA |
| Support Data | **NEJ** | Kan överföras vid supportärenden |

### 5.2 Överföringsmekanismer

Microsoft använder:
- **EU Standard Contractual Clauses (SCC)** enligt Kommissionens beslut 2021/914
- **EU-US Data Privacy Framework** (för DPF-certifierade tjänster)

### 5.3 Processor Configuration - Påverkan

| Inställning | Diagnostikdata lagras | Microsofts roll |
|-------------|----------------------|-----------------|
| Processor config **AV** | Kan överföras till USA | **Controller** |
| Processor config **PÅ** | Inom EU Data Boundary | **Processor** |

**Rekommendation:** Aktivera "Windows diagnostic data processor configuration" för att behålla data inom EU och säkerställa att Microsoft agerar som Processor.

---

## 6. Microsoft Intune - Inställningar

### 6.1 Tenant-nivå: Windows Diagnostic Data

| Inställning | Sökväg | Rekommendation | Funktionspåverkan |
|------------|--------|----------------|-------------------|
| **Enable features that require Windows diagnostic data in processor configuration** | Tenant admin > Connectors > Windows data | **Off** (standard) | Inaktiverar: Windows feature update device readiness, compatibility risks, driver updates, expedited update reports |
| **Windows license verification** | Tenant admin > Connectors > Windows data | **Off** | Inaktiverar kompatibilitetsrapporter |

**Sökväg:**
```
Microsoft Intune admin center > Tenant administration > Connectors and tokens > Windows data
```

### 6.2 Endpoint Analytics

| Inställning | Sökväg | Rekommendation | Funktionspåverkan |
|------------|--------|----------------|-------------------|
| **Intune data collection policy** | Devices > Configuration profiles | Ta bort tilldelning | Inaktiverar datainsamling |
| **Windows Health Monitoring** | Devices > Configuration | **Disable** | Stoppar startup performance, app reliability |
| **Consent to share anonymized data** | Reports > Analytics > Endpoint analytics > Settings | **Avmarkera** | Stoppar baseline-delning |

**OBS:** Vid återkallande av samtycke försvinner historisk data efter 60 dagar.

### 6.3 Device Query och Enhanced Inventory

| Inställning | Krav | Rekommendation |
|-------------|------|----------------|
| Device Query | Intune Suite add-on | Aktivera inte om ej nödvändigt |
| Enhanced Device Inventory | Intune Suite add-on | Aktivera inte |

### 6.4 Company Portal - Användarnivå

| Plattform | Inställning | Sökväg |
|-----------|-------------|--------|
| **Windows** | Usage Data | Company Portal > Settings > Usage Data = **No** |
| **Android** | Usage Data | Menu > Settings > Usage Data = **Off** |
| **iOS** | Usage Data | Settings > Apps > Company Portal > Usage Data = **Off** |
| **iOS** | Advanced Logging | Settings > Apps > Company Portal > Diagnostics > Enable Advanced Logging = **Off** |

---

## 7. Microsoft 365 Apps - Privacy Controls

### 7.1 Cloud Policy / Group Policy

| Policy | Värde för dataminimering | Registry-nyckel | Värde |
|--------|-------------------------|-----------------|-------|
| **Diagnostic data level** | **Required** eller **Neither** | `SendTelemetry` | 1=Required, 3=Neither |
| **Connected experiences (analyze content)** | **Disabled** | `UserContentDisabled` | 2 |
| **Connected experiences (download content)** | **Disabled** | `DownloadContentDisabled` | 2 |
| **Optional connected experiences** | **Disabled** | `ControllerConnectedServicesEnabled` | 2 |
| **All connected experiences** | **Disabled** | `DisconnectedState` | 2 |

**Sökvägar:**
```
Group Policy: User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center

Cloud Policy: config.office.com > Customization > Policy Management

Registry: HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy
```

### 7.2 Registry-fil för maximal dataminimering

```reg
Windows Registry Editor Version 5.00

[HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy]
"disconnectedstate"=dword:00000002
"usercontentdisabled"=dword:00000002
"downloadcontentdisabled"=dword:00000002
"controllerconnectedservicesenabled"=dword:00000002

[HKEY_CURRENT_USER\Software\Policies\Microsoft\office\common\clienttelemetry]
"sendtelemetry"=dword:00000003
```

### 7.3 Funktionspåverkan

| Inaktiverad inställning | Påverkade funktioner |
|------------------------|---------------------|
| Analyze content | PowerPoint Designer, Translator, Editor, Smart Lookup, Data Types |
| Download content | Office Templates, QuickStarter, Online Pictures, 3D Models |
| Optional connected | 3D Maps, LinkedIn Resume Assistant, Weather Bar |
| **All connected** | **Alla ovan + Coauthoring, Online storage, Real-time collaboration, COPILOT** |

---

## 8. Microsoft 365 Admin Center

### 8.1 Usage Analytics och Reports

| Inställning | Sökväg | Rekommendation |
|------------|--------|----------------|
| **Display concealed user names** | Settings > Org Settings > Reports | **Avmarkerad** (standard) |
| **Make report data available to Power BI** | Settings > Org Settings > Reports | **Avmarkerad** |
| **Search & Intelligence filtering** | Settings > Org Settings > Search | **Begränsa** |

### 8.2 Adoption Score

| Inställning | Rekommendation |
|-------------|----------------|
| Exclude specific users via group | Exkludera känsliga grupper |
| People experiences insights | Kan inaktiveras |

### 8.3 Viva Connections Analytics

```powershell
Set-SPOTenant -DisableVivaConnectionsAnalytics $True
```

---

## 9. Windows Telemetri via Intune

### 9.1 Telemetrinivåer (uppdaterad terminologi 2025)

| Värde | Namn | Beskrivning |
|-------|------|-------------|
| 0 | Security | Endast Enterprise/Education/IoT |
| 1 | **Required** (tidigare "Basic") | Minimum för säkerhet och uppdateringar |
| 3 | **Optional** (tidigare "Full") | Full telemetri inkl. valfri data |

**OBS:** Värde 2 (Enhanced) är **deprecated** och bör inte användas.

### 9.2 Settings Catalog

| Inställning | Kategori | Rekommenderat värde |
|------------|----------|---------------------|
| Allow Telemetry | System | **1 (Required)** |
| Configure Telemetry Opt In Settings Ux | System | **1 (Disabled)** |
| Configure Telemetry Opt In Change Notification | System | **1 (Disabled)** |
| Allow device name in diagnostic data | System | **0 (Not Allowed)** |
| Disable Advertising ID | Privacy | **Off** |
| Allow Activity Feed | Privacy | **Disabled** |
| Publish User Activities | Privacy | **Block** |

### 9.3 OMA-URI (validerat 2026)

| Inställning | OMA-URI | Värde |
|------------|---------|-------|
| Allow Telemetry | `./Device/Vendor/MSFT/Policy/Config/System/AllowTelemetry` | 1 |
| Disable Telemetry Opt-in UI | `./Device/Vendor/MSFT/Policy/Config/System/ConfigureTelemetryOptInSettingsUx` | 1 |
| Disable Telemetry Change Notification | `./Device/Vendor/MSFT/Policy/Config/System/ConfigureTelemetryOptInChangeNotification` | 1 |
| Disable Device Name in Diagnostic | `./Device/Vendor/MSFT/Policy/Config/System/AllowDeviceNameInDiagnosticData` | 0 |

---

## 10. Microsoft Defender for Endpoint

### 10.1 Telemetriinställningar

| Inställning | Sökväg | Rekommendation |
|-------------|--------|----------------|
| Diagnostic data level | Defender Security Settings | **Required** |
| Cloud-delivered protection | Defender policies | Utvärdera (rekommenderas för säkerhet) |
| Automatic sample submission | Defender policies | **Safe** (inga personuppgifter) |
| Custom data collection | Defender portal | **Disable** om ej nödvändigt |

### 10.2 Sample Submission-nivåer

| Nivå | Beskrivning | Rekommendation |
|------|-------------|----------------|
| None | Inga samples skickas | Sämre skydd |
| Safe | Endast filer utan personuppgifter | **Rekommenderad** |
| All | Alla misstänkta filer | Kan innehålla PII |

---

## 11. Microsoft 365 Copilot

### 11.1 Data som Copilot hanterar

| Datatyp | Lagring | Microsofts roll |
|---------|---------|-----------------|
| Prompts (användarfrågor) | Exchange Online mailbox | Processor |
| Responses (Copilot-svar) | Exchange Online mailbox | Processor |
| Web search queries (om aktiverat) | Microsoft som Controller | **Controller** |

### 11.2 Admin-kontroller

| Inställning | Sökväg | Effekt |
|-------------|--------|--------|
| Allow web search in Copilot | Cloud Policy | Inaktivera för att stoppa Bing-sökningar |
| Connected experiences (analyze content) | Cloud Policy | **KRÄVS för Copilot** |

### 11.3 KRITISKT BEROENDE

```
Om "Allow the use of connected experiences in Office that analyze content" = Disabled
    → Microsoft 365 Copilot INAKTIVERAS i Word, Excel, PowerPoint, OneNote, Outlook
```

### 11.4 Användarens rättigheter

Användare kan radera Copilot-historik via:
- My Account portal: https://myaccount.microsoft.com
- Admin kan använda Purview Content Search

---

## 12. Viva Insights

### 12.1 Inställningar

| Inställning | Sökväg | Rekommendation |
|-------------|--------|----------------|
| Personal insights opt-in/out | M365 Admin > Viva Insights | Konfigurera per användare |
| Meeting effectiveness surveys | M365 Admin > Viva Insights | Kan inaktiveras tenant-wide |
| Manager insights | Viva Insights admin | Minimum 9 direct reports |
| Minimum group size | Privacy settings | Standard 5, kan ökas |

### 12.2 PowerShell

```powershell
# Inaktivera per användare
Set-MyAnalyticsFeatureConfig -Identity user@domain.com -PrivacyMode opt-out
```

---

## 13. Beroenden och konflikter

### 13.1 Connected Experiences och Copilot

```
DisconnectedState = 2 (alla connected experiences av)
    → Microsoft 365 Copilot: INAKTIVERAD
    → Coauthoring: INAKTIVERAD
    → Online file storage: INAKTIVERAD
    → Real-time collaboration: INAKTIVERAD
```

**Rekommendation för Copilot-miljöer:**
- Aktivera: Connected experiences
- Aktivera: Analyze content
- Inaktivera: Optional connected experiences

### 13.2 Windows Telemetry Dependencies

```
AllowTelemetry = 0 (Security/Off)
    → Windows Update for Business reports: FUNGERAR INTE
    → Windows Autopatch: FUNGERAR INTE
    → Endpoint Analytics: FUNGERAR INTE
```

### 13.3 Processor Configuration Dependency

```
Windows diagnostic data processor configuration = On
    Kräver:
    - AllowTelemetry >= 1 (Required)
    - Enhet ansluten till Microsoft Entra tenant
```

---

## 14. Privacy by Design-analys

### 14.1 Bryter standardinställningarna mot Privacy by Default?

| Inställning | Standard | Privacy by Default? | Problem |
|-------------|----------|---------------------|---------|
| Windows Diagnostic Data | Required | DELVIS OK | IMEI samlas fortfarande |
| Connected Experiences | **ALLA PÅ** | **NEJ - BRYTER** | Skickar dokumentinnehåll |
| Endpoint Analytics | All Devices | **NEJ - BRYTER** | Opt-out istället för opt-in |
| Company Portal Usage | **PÅ** | **NEJ - BRYTER** | Måste aktivt stängas av |
| Device name in diagnostic | Ej konfigurerat | **NEJ - BRYTER** | Måste explicit blockeras |

### 14.2 Dataminimeringsbrister

1. **Endpoint Analytics tilldelad till "All Devices"** - bör endast tilldelas vid behov
2. **topProcesses samlar hela processlistan** - innehåller användarnamn
3. **IMEI samlas obligatoriskt** - kan inte stängas av

---

## 15. Riskbedömning

### 15.1 Endpoint Analytics

| Riskfaktor | Sannolikhet | Konsekvens | Risknivå | Åtgärd |
|------------|-------------|------------|----------|--------|
| Profilskapande av anställda | Medium | Hög | **HÖG** | Inaktivera eller begränsa |
| Användarnamn i sökvägar | Hög | Medium | **HÖG** | Informera registrerade |
| Tredjelandsöverföring | Låg | Medium | Medium | Aktivera processor config |

### 15.2 Windows Diagnostic Data (utan processor config)

| Riskfaktor | Sannolikhet | Konsekvens | Risknivå | Åtgärd |
|------------|-------------|------------|----------|--------|
| Förlust av kontroll | Hög | Medium | **HÖG** | Aktivera processor config |
| IMEI-insamling | Hög | Medium | **HÖG** | Accepterad risk |
| Sekundär användning | Hög | Låg | Medium | Informera registrerade |

### 15.3 Connected Experiences (analyze content)

| Riskfaktor | Sannolikhet | Konsekvens | Risknivå | Åtgärd |
|------------|-------------|------------|----------|--------|
| Dokumentinnehåll till Microsoft | Hög | Hög | **KRITISK** | Inaktivera eller samtycke |
| Särskilda kategorier i dokument | Medium | Hög | **HÖG** | Art. 9-bedömning |
| Microsoft som Controller | Hög | Medium | **HÖG** | Informera registrerade |

### 15.4 Optional Telemetry (kraschdata)

| Riskfaktor | Sannolikhet | Konsekvens | Risknivå | Åtgärd |
|------------|-------------|------------|----------|--------|
| Dokumentinnehåll i kraschminne | Medium | Hög | **HÖG** | Inaktivera Optional |

---

## 16. Registrerades rättigheter

### 16.1 Rätt till radering (Artikel 17)

| Inställning | Påverkan på raderingsrätt |
|-------------|--------------------------|
| Processor config **AV** | Microsoft som Controller bestämmer; begränsad kontroll |
| Processor config **PÅ** | Kan begära radering via DPA |
| Endpoint Analytics | Aggregerad data; individuell radering kan vara svår |

### 16.2 Dataportabilitet (Artikel 20)

| Datakategori | Portabilitetskrav |
|--------------|-------------------|
| Required data (berättigat intresse) | **NEJ** |
| Optional data (samtycke) | **JA** |
| Controller-behandling hos Microsoft | Registrerade vänder sig till Microsoft |

---

## 17. Informationsplikt

### 17.1 Vad måste anställda informeras om

1. **Personuppgiftsansvariga:**
   - Stockholm stad för MDM-hantering
   - Microsoft Corporation för produktförbättring (när processor config är av)

2. **Kategorier av personuppgifter:**
   - Enhetsidentifierare (inkl. IMEI)
   - Prestandadata och felloggar
   - Användningsmönster (om Endpoint Analytics aktivt)
   - **Dokumentinnehåll** (om Connected Experiences analyze content aktivt)

3. **Mottagare:**
   - Microsoft Ireland Operations Ltd (Processor)
   - Microsoft Corporation (Controller för diagnostik)

4. **Överföring till tredjeland:**
   - USA, skyddat av EU-US DPF och SCC

5. **Lagringstid:**
   - Diagnostikdata: Upp till 30 dagar (Required) / 18 månader (Optional)
   - Endpoint Analytics: Enligt retention policy

---

## 18. Sammanfattande rekommendationer

### 18.1 Kritiska åtgärder (PRIORITET: HÖG)

| Åtgärd | Effekt |
|--------|--------|
| Aktivera Windows diagnostic data processor configuration | Microsoft som Processor, data i EU |
| Inaktivera Optional Telemetry (sätt Required) | Eliminerar kraschminne, webbhistorik |
| Inaktivera Connected Experiences (analyze content) | Stoppar dokumentinnehåll till Microsoft |
| Inaktivera Endpoint Analytics (om ej nödvändigt) | Stoppar processlista, bootdata |
| Blockera Device Name i diagnostik | Minskar identifierbarhet |

### 18.2 Medelprioriterade åtgärder

| Åtgärd | Effekt |
|--------|--------|
| Inaktivera Advertising ID | Stoppar spårning |
| Inaktivera Company Portal Usage Data | Stoppar beteendespårning |
| Inaktivera Activity Feed/Timeline | Stoppar aktivitetshistorik |
| Konfigurera Viva Insights opt-out | Skyddar anställda |

### 18.3 Data som INTE KAN stängas av

Följande samlas **ALLTID** om enheten är Intune-hanterad:

- Enhets-ID och Entra-ID
- OS-version och enhetsmodell
- Licensvalideringsdata
- Grundläggande MDM-data
- **IMEI-nummer** (mobila enheter)
- Grundläggande säkerhetstelemetri

---

## 19. Åtgärdsplan

| Prioritet | Åtgärd | Ansvarig | Tidplan | Status |
|-----------|--------|----------|---------|--------|
| **KRITISK** | Aktivera processor configuration | IT-drift | Q1 2026 | ⬜ |
| **KRITISK** | Inaktivera Optional Telemetry | IT-drift | Q1 2026 | ⬜ |
| **HÖG** | Inaktivera Connected Experiences (analyze) | IT-drift | Q1 2026 | ⬜ |
| **HÖG** | Inaktivera Endpoint Analytics | IT-drift | Q1 2026 | ⬜ |
| **HÖG** | Uppdatera informationstext till anställda | DPO | Q1 2026 | ⬜ |
| **MEDEL** | Konfigurera Viva Insights | IT-drift | Q2 2026 | ⬜ |
| **MEDEL** | Verifiera Defender-inställningar | IT-säkerhet | Q2 2026 | ⬜ |

---

## 20. Referenser

### Microsoft Learn
- [Data collection in Intune](https://learn.microsoft.com/en-us/intune/intune-service/protect/privacy-data-collect)
- [Optional diagnostic data from Intune Client apps](https://learn.microsoft.com/en-us/intune/intune-service/protect/client-apps-optional-data)
- [Enable use of Windows diagnostic data by Intune](https://learn.microsoft.com/en-us/intune/intune-service/protect/data-enable-windows-data)
- [Endpoint analytics data collection](https://learn.microsoft.com/en-us/intune/endpoint-analytics/data-collection)
- [Privacy controls for Microsoft 365 Apps](https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/manage-privacy-controls)
- [Connected experiences in Office](https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/connected-experiences)
- [Windows Privacy Compliance Guide](https://learn.microsoft.com/en-us/windows/privacy/windows-privacy-compliance-guide)
- [Configure Windows diagnostic data](https://learn.microsoft.com/en-us/windows/privacy/configure-windows-diagnostic-data-in-your-organization)
- [Microsoft 365 Copilot data protection](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy)
- [Viva Insights privacy](https://learn.microsoft.com/en-us/viva/insights/privacy/privacy)

### GDPR-artiklar
- Artikel 5 - Grundläggande principer
- Artikel 6 - Rättslig grund
- Artikel 9 - Särskilda kategorier
- Artikel 13/14 - Informationsplikt
- Artikel 17 - Rätt till radering
- Artikel 25 - Privacy by Design/Default
- Artikel 28 - Personuppgiftsbiträde
- Artikel 35 - Konsekvensbedömning
- Artikel 44-49 - Tredjelandsöverföring

---

*Dokument version 2.0*
*Senast uppdaterad: 2026-02-01*
*Granskad av: GDPR-jurist, Dataskyddsexpert, IT-säkerhetsexpert*
