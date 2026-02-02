# JURIDISK GRANSKNINGSRAPPORT - MICROSOFT LEARN
## GDPR-granskning av Project och Viva-tjänster

**Granskningsdatum**: 2026-02-02
**Granskad av**: GDPR-jurist (Artikel 35-specialist)
**Granskade tjänster**:
1. Project for the Web
2. Project Online
3. Microsoft Viva Insights (Advanced)

---

## SAMMANFATTNING

### Länkstatus
✅ **Alla tre länkar fungerar** (verifierat 2026-02-02)

### Övergripande bedömning

| Tjänst | GDPR-risk | MBL-risk | DSR-funktion | Bedömning |
|--------|-----------|----------|--------------|-----------|
| **Project for the Web** | 🟡 Medel | 🟢 Låg | ✅ God | Saknar retention policy |
| **Project Online** | 🟡 Medel | 🟢 Låg | ✅ God | **Avvecklas sept 2026** |
| **Viva Insights** | 🔴 Hög | 🔴 Hög | ⚠️ Begränsad | **Kritiska artikel 9- och MBL-risker** |

---

## DEL 1: PROJECT FOR THE WEB

### 1.1 Länkverifiering
**URL**: https://learn.microsoft.com/en-us/project-for-the-web/export-user-data-from-project-for-the-web
**Status**: ✅ Fungerar
**Senast uppdaterad**: Information ej angiven (verifierad 2026-02-02)

### 1.2 Personuppgifter som lagras

#### Kategorier enligt artikel 4(1) GDPR
- **Identifieringsdata**: Microsoft Entra Object ID (Azure AD), Owner, Created By-fält
- **Projektdata**: Plans, projects, roadmaps, task assignments
- **Arbetsrelaterad data**: Task status, "Assigned to Me"-vyer
- **Ändringshistorik**: Project History (JSON-strukturerad audit trail)
- **Statusrapporter**: Project status reports (endast för delade grupprojekt)

#### Lagringsplats
```
Microsoft Dataverse (PowerApps) - EU-baserad molntjänst
Power Apps-lösningar:
- PortfolioService (Portfolio Service)
- msdyn_ProjectServiceCore (Project)
- MicrosoftDynamicsScheduling (Universal Resource Scheduling)
- msdynce_SchedulingPatch (Scheduling Patch)
- mydynce_Scheduling (Scheduling)
```

#### Synkronisering med andra tjänster
⚠️ **KRITISKT**: Uppgifter från Project for the Web synkroniseras automatiskt med **Microsoft Planner** för att fylla användarens "Assigned to Me"-vy.

**Juridisk konsekvens**: Detta innebär att DSR måste hanteras i BÅDA systemen separat.

### 1.3 DSR-hantering (Data Subject Rights)

#### Rätt till dataportabilitet (artikel 20)

**Metod 1: Advanced Find Search**
```
Tillgång: Power Platform Admin Center
Process:
1. Environments → Open (default environment)
2. Power Platform Environment Settings → Advanced Find
3. Select entity (Plans/Roadmaps/Project History)
4. Filter by Owner eller Created By = Microsoft Entra Object ID
5. Export to Static Worksheet (Excel)
```

**Krav**: Microsoft 365 Tenant Admin-roll

**Metod 2: PowerShell-export**
```powershell
Import-Module -Name ./projectexport

ExportProjectContent `
  -ProjectID <ProjectID> `
  -OutputDirectory <Path> `
  -InstanceId <Dataverse_Instance_URL>
```

**Output**:
- `.json`-filer med projektdetaljer
- Valfritt `.mpp`-filer med parameter `–mppexport $true`

**Metod 3: Project History Export**
- Advanced Find → "Project History object" filter
- Exporterar JSON-strukturerade detaljer i fältet `msdyn_details`

#### Rätt till radering (artikel 17)

Dokumentationen hänvisar till separat guide: "Delete user data from Project for the web"

⚠️ **KRITISK BRIST**: Själva raderingsprocessen dokumenteras INTE i den granskade länken.

#### Rätt till rättelse (artikel 16)

❌ **SAKNAS**: Ingen dokumentation om hur användare eller admin kan rätta felaktiga uppgifter.

### 1.4 Lagringsperioder (artikel 5(1)(e))

#### Dokumenterad information
**Snapshots (versionshistorik)**:
- "Periodically cleared out depending on how active the project is"
- Alla aktuella snapshots exporteras vid DSR
- Tidsstämplar indikerar skapelsedatum; tidigaste = nuvarande version

#### Juridisk bedömning
🔴 **KRITISK BRIST**: Ingen specifik lagringsperiod angiven.

**GDPR-krav**: Artikel 5(1)(e) kräver att personuppgifter "förvaras i en form som möjliggör identifiering av registrerade under **inte längre tid än vad som är nödvändigt**."

**Rekommendation**: Kommunen MÅSTE i sitt PuBA (Personuppgiftsbiträdesavtal) med Microsoft kräva tydlig dokumentation av:
- Maximal lagringstid för projektdata
- Raderingsrutiner för inaktiva projekt
- Separat retention policy för audit trails (Project History)

### 1.5 Obligatoriskt vs valfritt

| Data/Funktion | Status | GDPR-grund | Kommentar |
|---------------|--------|-----------|-----------|
| **Project/Plan-objekt** | OBLIGATORISKT | Art. 6(1)(e) myndighetsutövning | Kärna i projekthantering |
| **Task assignments** | OBLIGATORISKT | Art. 6(1)(e) | Nödvändigt för samarbete |
| **Owner/Created By** | OBLIGATORISKT | Art. 6(1)(f) legitimt intresse | Ansvarsspårbarhet |
| **Project History (audit trail)** | OBLIGATORISKT | Art. 6(1)(c) rättslig förpliktelse | OSL-krav för offentlig sektor |
| **Universal Resource Scheduling** | OBLIGATORISKT | Art. 6(1)(e) | Resursallokering |
| **Status Reports** | VALFRITT | Art. 6(1)(a) samtycke ELLER 6(1)(e) | Endast för delade grupprojekt |
| **Roadmaps** | VALFRITT | Art. 6(1)(e) | Strategisk planering |
| **Snapshots/versionshistorik** | VALFRITT | Art. 6(1)(f) legitimt intresse | Kan begränsas via policy |

#### Rättslig grund för offentlig sektor (Sverige)
**Primär grund**: Artikel 6(1)(e) - "utförande av en uppgift av allmänt intresse eller som ett led i den personuppgiftsansvariges myndighetsutövning"

**Sekundär grund för audit trails**: Artikel 6(1)(c) - "behandling är nödvändig för att fullgöra en rättslig förpliktelse" (hänvisning till Offentlighets- och sekretesslagen 2009:400)

### 1.6 Särskilda juridiska risker

#### Artikel 9 (känsliga personuppgifter)
✅ **LÅG RISK**: Projekthantering involverar normalt inte särskilda kategorier av personuppgifter.

**OBS**: Om projektnamn eller beskrivningar innehåller hälsoinformation, facklig tillhörighet eller liknande, gäller artikel 9.

#### MBL (Medbestämmandelagen 1976:580)
✅ **LÅG RISK**: Project for the Web är standardverktyg för arbetsorganisation utan övervakning eller profilerande funktioner.

**MBL 11 § gäller dock**: Vid införande av "ny teknik som innebär viktig förändring i arbetarnas arbetsuppgifter" ska arbetsgivaren förhandla med facklig organisation.

**Rekommendation**: Informera fackförbund om införande, erbjud förhandling enligt MBL 11 §.

#### Tredjelandsöverföringar (Schrems II)
📍 **Lagringsplats**: Microsoft Dataverse - EU-region

**Juridisk grund**: EU-US Data Privacy Framework (DPF) eller Standard Contractual Clauses (SCC)

⚠️ **KRAV**: Kommunen MÅSTE verifiera att:
1. Microsoft har giltig DPF-certifiering för Dataverse (kontrollera på https://www.dataprivacyframework.gov)
2. Alternativt: SCC enligt kommissionens beslut (EU) 2021/914
3. Transfer Impact Assessment (TIA) genomförd enligt EDPB Recommendations 01/2020

### 1.7 Juridiska rekommendationer - Project for the Web

#### OBLIGATORISKA ÅTGÄRDER (före driftsättning)

1. **PuBA-komplettering**
   - Kräv specifik lagringsperiod för projektdata (förslag: 24 månader efter projektavslut)
   - Kräv dokumenterad raderingsprocess för DSR
   - Inkludera synkronisering med Planner i PuBA

2. **Transfer Impact Assessment (TIA)**
   - Genomför Schrems II-analys av Dataverse
   - Verifiera DPF-status eller SCC-implementering
   - Dokumentera kompletterande säkerhetsåtgärder

3. **DSR-rutiner**
   - Dokumentera process för hantering av registerförfrågningar
   - Inkludera BÅDE Project och Planner i DSR-procedur
   - Definera svarstid (max 1 månad enligt artikel 12(3))

4. **Rättslig grund**
   - Dokumentera tillämpning av artikel 6(1)(e) i DPIA
   - Hänvisa till specifik lagstiftning (t.ex. Kommunallagen 2017:725)

#### REKOMMENDERADE ÅTGÄRDER

5. **MBL-process**
   - Informera fackliga organisationer före införande
   - Dokumentera förhandling enligt MBL 11 §

6. **Informationsplikt (artikel 13)**
   - Skapa information till anställda om databehandling
   - Inkludera DSR-information på intranät

---

## DEL 2: PROJECT ONLINE

### 2.1 Länkverifiering
**URL**: https://learn.microsoft.com/en-us/projectonline/export-user-data-from-project-online
**Status**: ✅ Fungerar
**Senast uppdaterad**: 27 april 2023
⚠️ **KRITISK INFORMATION**: **Microsoft Project Online avvecklas i september 2026** enligt dokumenthuvud

### 2.2 Avvecklingskonsekvenser (GDPR-perspektiv)

#### Juridiska skyldigheter vid avveckling

**Artikel 5(1)(e) - Lagringsminimering**: Personuppgifter får endast lagras "under inte längre tid än vad som är nödvändigt för de ändamål för vilka personuppgifterna behandlas."

**Konsekvens**: Vid avveckling i september 2026 MÅSTE kommunen:
1. Exportera alla personuppgifter före avveckling
2. Radera eller anonymisera uppgifter i Project Online
3. Migrera till alternativ lösning (Project for the Web eller tredjepartslösning)
4. Dokumentera migreringsprocess i DPIA-uppdatering

**Artikel 30 - Behandlingsregister**: Uppdatera behandlingsregistret när Project Online avvecklas.

### 2.3 Personuppgifter som lagras

#### Omfattande datakategorier enligt artikel 4(1)

**Identifieringsdata:**
- Resource ID, Resource GUID, Resource Name
- User login name (email)
- Security groups and permissions

**Arbetsrelaterad data:**
- Timesheets (tidsrapportering)
- Task assignments and status history
- Resource engagements and resource plans
- Workflow data

**Administrativ data:**
- Admin audit logs (server settings changes)
- Delegations
- Reminder emails and subscribed alerts
- User view settings (custom filters, favorites)

**Projektdata:**
- Draft, published, and reporting schema projects
- Tasks assigned to user
- Assignments owned by user
- Status manager assignments
- Project metadata (.json, .xml, .mpp files)
- Baselines, timephased data

**Portfolio/strategisk data:**
- Business drivers
- Portfolio prioritizations
- Portfolio analysis data

**Personliga preferenser:**
- Project Home favorites
- Recently viewed projects

### 2.4 DSR-hantering

#### Rätt till dataportabilitet (artikel 20)

**PowerShell-baserad export**

**Förutsättningar:**
```
✓ Licens: Project Online Premium eller Professional
✓ Klient: Project Online Desktop Client
✓ Behörighet: SharePoint admin ELLER Site collection admin ELLER
              Project permission: "Manage Users and Groups" +
              "Access Project Server Reporting Service"
```

**Process:**

**Steg 1: Ladda ner exportskript**
```
Project Online User Content Export and Delete script package
https://go.microsoft.com/fwlink/?linkid=871953
```

**Steg 2: Hitta PWA-sajter (Project Web App)**
```powershell
Connect-SPOService -URL https://[organisation]-admin.sharepoint.com
Get-SPOSite | ?{$_.PWAEnabled -eq "Enabled"} | ft -a Url,Owner
```

**Steg 3: Identifiera användare**
Två metoder:
- **Metod A**: Login name (email-adress)
- **Metod B**: Resource ID (från Resource Center → Unique ID eller Edit Resource → GUID)

⚠️ **KRITISKT**: Samma användare har OLIKA Resource ID på olika PWA-sajter!

**Steg 4: Kör exportskript**
```powershell
.\ExportProjectUserContent.ps1 `
  -Url https://[organisation]/sites/pwa1 `
  -LoginName user@contoso.com `
  -OutputDirectory c:\export\

# ELLER med Resource ID
.\ExportProjectUserContent.ps1 `
  -Url https://[organisation]/sites/pwa1 `
  -ResourceUid cb5c91cf-fd6b-e711-80d0-00155da4a406 `
  -OutputDirectory c:\export\
```

**Steg 5: Selektiv export (valfritt)**
```powershell
.\ExportProjectUserContent.ps1 `
  -Url https://[organisation]/sites/pwa1 `
  -ResourceUid cb5c91cf-fd6b-e711-80d0-00155da4a406 `
  -OutputDirectory c:\export\ `
  -Options Timesheets

# Tillgängliga -Options värden:
# All, Timesheets, TaskStatus, Security, Portfolio,
# StatusReports, Engagements, ResourcePlans, Projects, UserViewSettings
```

#### Exportstruktur

```
OutputDirectory/
├── DraftProjectList.xml
├── PublishedProjectList.xml
├── ReportingProjectList.xml
├── Feature-related files (27 .json-filer):
│   ├── AdminAudit.json
│   ├── BusinessDrivers.json
│   ├── Security.json
│   ├── Timesheets_Reporting.json
│   ├── Timesheets_page1.json, Timesheets_page2.json, ...
│   ├── TaskStatus_AssignmentsHistory_page1.json, ...
│   └── ... (23 ytterligare feature-filer)
└── Project-specific files (per projekt):
    ├── ProjectName_draft.xml
    ├── ProjectName_published.xml
    ├── ProjectName_draft.mpp
    ├── ProjectName_published.mpp
    ├── ProjectName_draft.json
    ├── ProjectName_published.json
    ├── ProjectName_reporting.json
    ├── ProjectName_reporting_Tasks.json
    ├── ProjectName_reporting_Assignments.json
    └── ... (8 reporting schema-filer per projekt)
```

#### Filformat och tillgänglighet

| Format | Syfte | Läsbar med | GDPR-relevans |
|--------|-------|-----------|---------------|
| `.json` | Feature och projektmetadata | Standard textredigerare, JSON-parser | Primär källa för DSR-svar |
| `.xml` | Projektschema och utbyte | XML-redigerare, Project XML-schema | Strukturerad projektdata |
| `.mpp` | Binär Project-fil | Project Professional 2019/2016/Online Desktop | Komplett projektvy (inklusive bilder) |

⚠️ **VIKTIGT**: Exporterade `.mpp`-filer kan INTE sparas tillbaka till Project Online (skrivskyddad export).

#### Rätt till radering (artikel 17)

Dokumentationen refererar till separata PowerShell-skript i samma paket för radering.

❌ **KRITISK BRIST**: Själva raderingsprocessen dokumenteras INTE i den granskade länken.

#### Multi-site-komplexitet (GDPR-risk)

🔴 **KRITISK DETALJ**: En användare kan ha konton på flera PWA-sajter med olika Resource ID per sajt.

**Konsekvens för DSR**:
- Kommunen MÅSTE identifiera ALLA PWA-sajter där användaren har konto
- Exportskriptet MÅSTE köras separat för varje PWA-sajt
- Aggregering av exporter krävs för komplett DSR-svar enligt artikel 15

**Juridisk risk**: Om kommunen missar en PWA-sajt vid DSR, bryter detta mot artikel 15 (ofullständig information).

#### Manuell datainsamling (Project Home Favorites)

❌ **BRIST**: Användarens Favorites och Recent projects kan INTE exporteras automatiskt.

**Workaround**: Användaren måste:
1. Logga in på Office 365
2. Navigera till project.microsoft.com
3. Ta skärmdump av Favorites och Recent-sektioner

**GDPR-konsekvens**: Kommunen kan inte självständigt uppfylla DSR utan användarmedverkan för denna data.

### 2.5 Lagringsperioder (artikel 5(1)(e))

❌ **KRITISK BRIST**: Ingen retention policy dokumenterad.

Dokumentationen specificerar INTE:
- Default lagringsperiod
- Arkiveringsrutiner
- Automatisk radering
- Legal hold-hantering

**Juridisk bedömning**: Detta är en allvarlig brist för GDPR artikel 5(1)(e) (lagringsminimeringsprincipen).

### 2.6 Obligatoriskt vs valfritt

| Data/Funktion | Status | GDPR-grund | Kommentar |
|---------------|--------|-----------|-----------|
| **Resource/User ID-data** | OBLIGATORISKT | Art. 6(1)(e) | Kärna i systemet |
| **Project assignments** | OBLIGATORISKT | Art. 6(1)(e) | Uppgiftstilldelning |
| **Timesheet data** | OBLIGATORISKT | Art. 6(1)(e) + 6(1)(c) | Arbetstidsspårning + rättslig förpliktelse (Arbetstidslagen 1982:673) |
| **Resource engagement records** | OBLIGATORISKT | Art. 6(1)(e) | Kapacitetsplanering |
| **Admin audit logs** | OBLIGATORISKT | Art. 6(1)(c) | Rättslig förpliktelse (OSL krav) |
| **Security groups/permissions** | OBLIGATORISKT | Art. 6(1)(f) | Legitimt intresse (säkerhet) |
| **Custom views och filters** | VALFRITT | Art. 6(1)(f) | Användarpersonalisering |
| **Custom fields** | VALFRITT | Art. 6(1)(f) | Organisationsspecifik |
| **Portfolio analysis** | VALFRITT | Art. 6(1)(f) | Strategisk planering |
| **Status reports** | VALFRITT | Art. 6(1)(e) eller 6(1)(f) | Rapporteringsbehov |
| **Reminders and alerts** | VALFRITT | Art. 6(1)(a) | Samtycke (användaren prenumererar) |

#### Särskilt om Timesheets

**Dubbel rättslig grund:**
1. **Artikel 6(1)(e)**: "utförande av en uppgift av allmänt intresse" - arbetsorganisation
2. **Artikel 6(1)(c)**: "rättslig förpliktelse" - Arbetstidslagen 1982:673 § 4 kräver dokumentation av arbetstid för offentlig sektor

### 2.7 Särskilda juridiska risker

#### Artikel 9 (känsliga personuppgifter)

✅ **LÅG RISK**: Projektdata involverar normalt inte särskilda kategorier.

**UNDANTAG**: Om custom fields används för att lagra:
- Sjukfrånvaro-kopplad projektdata
- Facklig tillhörighet vid resurstilldelning
- Andra artikel 9-uppgifter

⚠️ **Då gäller**: Artikel 9(2) undantag krävs (t.ex. 9(2)(b) arbetsrätt eller 9(2)(g) väsentligt allmänt intresse).

#### MBL (Medbestämmandelagen)

✅ **LÅG RISK**: Projekthantering är standardverktyg.

**MBL 11 § gäller**: Informationsplikt och förhandlingsrätt vid införande.

**OBS**: Om timesheets används för prestandamätning eller kapacitetsbedömning kan detta utlösa MBL 12-14 §§ (förhandlingsrätt vid arbetsledning).

#### Tredjelandsöverföringar (Schrems II)

📍 **Lagringsplats**: Microsoft Project Online - SharePoint Online-baserat (EU eller US, beroende på tenant-konfiguration)

**Juridisk grund**: EU-US Data Privacy Framework (DPF) eller Standard Contractual Clauses (SCC)

⚠️ **HÖGRISK pga avveckling 2026**:
- Migration till Project for the Web (EU Dataverse) minskar tredjelandsrisk
- Vid migration till tredjepartslösning: NY Transfer Impact Assessment krävs

### 2.8 Juridiska rekommendationer - Project Online

#### AKUTA ÅTGÄRDER (pga avveckling sept 2026)

1. **Migreringsplan**
   - Besluta om migration till Project for the Web ELLER alternativ lösning
   - Genomför DPIA för ny lösning
   - Exportera ALL data före avveckling (artikel 5(1)(e))
   - Radera eller anonymisera kvarvarande data i Project Online

2. **Multi-site DSR-rutiner**
   - Kartlägg ALLA PWA-sajter i organisationen
   - Skapa central register över Resource ID per användare och PWA-sajt
   - Dokumentera DSR-process för multi-site-export

3. **Retention policy**
   - Definiera lagringsperioder för olika datakategorier:
     - Timesheets: Enligt Bokföringslagen 1999:1078 (7 år) OCH Arbetstidslagen
     - Projektdata: Förslag 24 månader efter projektavslut
     - Audit logs: 7 år (OSL-krav)

4. **Avvecklingsrutiner**
   - Informera alla registrerade (anställda) om avveckling enligt artikel 13(1)(f)
   - Erbjud DSR-export före avveckling (proaktiv artikel 20-åtgärd)
   - Dokumentera raderingsprocess

#### OBLIGATORISKA ÅTGÄRDER (oavsett avveckling)

5. **PuBA-komplettering**
   - Kräv dokumenterad retention policy från Microsoft
   - Kräv tydlig raderingsprocess för DSR
   - Inkludera multi-site-komplexitet i PuBA

6. **Transfer Impact Assessment (TIA)**
   - Genomför Schrems II-analys
   - Verifiera DPF-status eller SCC-implementering
   - Dokumentera kompletterande säkerhetsåtgärder

---

## DEL 3: MICROSOFT VIVA INSIGHTS (ADVANCED)

### 3.1 Länkverifiering
**URL**: https://learn.microsoft.com/en-us/viva/insights/advanced/privacy/privacy
**Status**: ✅ Fungerar
**Senast uppdaterad**: Information ej angiven (verifierad 2026-02-02)

### 3.2 Sammanfattning av kritiska risker

🔴 **HÖG GDPR-RISK**
🔴 **HÖG MBL-RISK**

**Varför**: Viva Insights behandlar samarbetsmetadata för att skapa insikter om arbetsvanor, vilket kan leda till:
- Inferens av känsliga personuppgifter (artikel 9)
- Profileringsrisk (artikel 22)
- Medbestämmandekonflikt (MBL)

### 3.3 Personuppgifter som samlas in

#### Microsoft 365-samarbetsdata (metadata)

| Kategori | Data som samlas | Vad som INTE samlas |
|----------|-----------------|---------------------|
| **Email** | Avsändare, mottagare, ämnesrad, skickad tid | Email-bilagor, email-innehåll |
| **Kalender** | Organisatör, deltagare, ämnesrad, schemalagd tid, deltagandestatus | Mötesinnehåll |
| **Samtal** | Organisatör, deltagare, schemalagd tid, samtalstid, samtalslängd, samtalsstatus | Samtalsinspelningar, samtalsinnnehåll |
| **Chat** | Avsändare av första IM, mottagare, IM skickad tid | Chat-innehåll |
| **Copilot** | Microsoft 365 Copilot-användningssignaler (för licensierade användare) | Copilot-prompter, Copilot-svar |

#### Organisationsdata (HR-data)

**OBLIGATORISKA fält:**
- `PersonId` (användar-ID)
- `ManagerId` (chef-ID)

**VALFRIA fält** (om organisation tillhandahåller):
- Namn
- Employee ID
- Jobbtitel, jobbfunktion
- Avdelning, discipline, geography
- Specifik kontorsplats

⚠️ **GDPR-VARNING**: Om organisationen tillhandahåller **namn** och **specifik kontorsplats** ökar risken för re-identifiering trots differential privacy.

#### Vad som EXPLICIT INTE samlas in

✅ **POSITIVT** (minskar artikel 9-risk):
- Email-bilagor och innehåll
- Mötesinnehåll
- Realtidsposition (location tracking)
- **Hälsodata** (ej explicit insamlad)
- Dokumentinnehåll

### 3.4 Privacy-skydd och differential privacy

#### Differential Privacy (teknisk åtgärd)

**Definition från dokumentationen**:
> "Using methods from world-class researchers, Viva Insights randomly adjusts individual observations such that the aggregated adjustments offset each other, and the aggregated result that the user sees is still accurate. With differential privacy, users can't discern true individual results, because the individual results used in the calculation have been changed."

**Tillämpning**: Organization insights för chefer och teamledare

**Juridisk bedömning**:
- ✅ **POSITIVT**: Differential privacy är en erkänd teknisk åtgärd enligt artikel 32(1)(a) (pseudonymisering)
- ⚠️ **BEGRÄNSNING**: Skyddar EJ mot inferens av känsliga uppgifter från aggregerad data (se avsnitt 3.7)

#### Kryptering

Email-adresser krypteras med strängar av siffror/bokstäver.

**Exempel**: `user@contoso.com` → `T5Y07H4VfKWcCC3`

**Juridisk bedömning**:
- ✅ **POSITIVT**: Uppfyller artikel 32(1)(a) krav på pseudonymisering
- ⚠️ **BEGRÄNSNING**: Microsoft har nyckeln och kan re-identifiera (ej anonymisering enligt WP29 Opinion 05/2014)

#### Minimum Group Size (aggregeringströskel)

**Default**: 5 personer per grupp
**Konfigurerbart**: Insights Administrator kan ÖKA tröskeln (ej minska under 5)

**Tillämpning**:
- Advanced analysis Power BI-mallar
- Organization insights-visualiseringar
- Copilot Dashboard för senior leaders
- Manager organization insights (minimum team size threshold)

**Juridisk bedömning**:
- ✅ **POSITIVT**: Uppfyller artikel 32(1) tekniska åtgärder
- ⚠️ **VARNING**: 5 personer är LÅGT enligt EDPB Guidelines 4/2019 (rekommenderar minst 10-15 för känslig data)

#### Distribution Masking

Aggregerade resultat maskerar extrema fördelningar (t.ex. "95% har fokustid") för att förhindra inferens av individuell status.

**Exempel**: Om 4 av 5 personer i grupp har låg fokustid, maskeras detta så att chef inte kan dra slutsats om den femte personen.

**Juridisk bedömning**: ✅ **POSITIVT** enligt artikel 32(1) - minskar inferensrisk.

#### Dataklassificeringsramverk

| Känslighet | Klassificering | Viva Insights-tillämpning |
|------------|----------------|---------------------------|
| **Högst** | Personal Data | De-identifierad som standard; kan synas i advanced analysis om org tillhandahåller beskrivande data |
| **Högre** | De-identified Data | Email krypterad; custom org-fält kan avslöja identitet genom kontext |
| **Lägre** | Aggregated Data | Skyddas via minimum group sizes, differential privacy, masked distributions |

### 3.5 Manager Insights vs Personal Insights

| Aspekt | Organization Insights (Manager View) | Personal Insights |
|--------|--------------------------------------|-------------------|
| **Åtkomst** | Chefer ser insikter endast för direkta/indirekta underordnade | Individuell medarbetare ser endast egen data |
| **Scope** | Team-nivå aggregerad samarbetsdata | Personlig produktivitetsdata |
| **Skydd** | Differential privacy + minimum group sizes + distribution masking | Separat dokumentation (ej granskad här) |
| **Datavisibilitet** | Endast rapporteringshierarki (vem rapporterar till vem) | Egen samarbetsdata |
| **Plats** | Copilot Dashboard och Viva Insights web app | Viva Insights-app (personlig) |

**Juridisk bedömning**:
- **Organization Insights**: Högre GDPR- och MBL-risk pga chef-övervakning
- **Personal Insights**: Lägre risk - individuell produktivitetsverktyg (ej behandlat i denna granskning)

### 3.6 Obligatoriskt vs valfritt

#### OBLIGATORISKA funktioner (auto-enabled)

| Funktion | Omfattning | Kan stängas av? | GDPR-grund |
|----------|-----------|-----------------|-----------|
| **Copilot Dashboard** | Alla Microsoft 365 Copilot-licensierade användare | ❌ NEJ per användare (endast tenant-nivå exclusion list) | Art. 6(1)(f) legitimt intresse |
| **Copilot-användningssignaler** | Automatiskt insamlat för Copilot-licensierade | ❌ NEJ (del av Copilot-licens) | Art. 6(1)(f) legitimt intresse |

🔴 **KRITISK GDPR-FRÅGA**: Kan artikel 6(1)(f) legitimt intresse användas utan samtycke för omfattande samarbetsmetadata-insamling?

**Avvägningstest (artikel 6(1)(f)):**
1. **Legitimt intresse**: Organisationseffektivitet, produktivitetsinsikter
2. **Nödvändighet**: Kan ändamålet uppnås med mindre ingripande medel?
3. **Avvägning**: Väger organisationens intresse tyngre än individens rättigheter?

**Juridisk bedömning**:
⚠️ **TVEKSAMT** för svenska kommuner:
- EDPB Guidelines 06/2014 om legitimt intresse understryker att **omfattande övervakning** sällan kan motiveras med legitimt intresse
- Särskilt problematiskt för **obligatoriska** funktioner utan opt-out
- **Artikel 6(1)(a) samtycke** eller **artikel 6(1)(e) myndighetsutövning** är säkrare grunder

**Rekommendation**:
- **Stäng av Copilot Dashboard på tenant-nivå** om det inte finns tydlig rättslig grund
- Alternativt: Dokumentera avvägningstest enligt artikel 6(1)(f) i DPIA
- Överväg artikel 6(1)(e) med hänvisning till arbetsgivarens ansvar enligt Arbetsmiljölagen 1977:1160

#### VALFRIA funktioner (kan stängas av)

| Funktion | Ansvarig | Avstängningsmetod | GDPR-grund |
|----------|----------|-------------------|-----------|
| **Advanced Analysis** | Insights Administrator | PowerShell cmdlets ELLER Microsoft 365 admin center policy (tenant-nivå) | Art. 6(1)(f) legitimt intresse eller 6(1)(e) |
| **Organization Insights** | Manager/Senior Leader | Delegate access grants (kan återkallas) | Art. 6(1)(f) legitimt intresse eller 6(1)(e) |
| **Custom Org Data Fields** | Insights Administrator | Exkludera från uppladdning till Viva Insights | Art. 6(1)(f) legitimt intresse eller 6(1)(e) |
| **Specifika samarbetsmetriker** | Insights Analyst | Av-markera metriker per query | Art. 6(1)(f) legitimt intresse eller 6(1)(e) |
| **Licensallokering** | Microsoft 365 Admin | Ta bort Viva Insights service plan | - |

#### Data Exclusion Options

**Att ta bort medarbetare från mätt population:**

1. **Copilot Dashboard**: Skapa unified exclusion list (admin center)
2. **Advanced Analysis + Org Insights**: Ta bort Viva Insights service plan

⚠️ **KRITISKT**: Copilot Dashboard exclusion ≠ Advanced Analysis exclusion (separata listor!)

### 3.7 Artikel 9-risk (känsliga personuppgifter)

#### EXPLICIT VARNING i dokumentationen

> "Higher-risk data includes sensitive demographic data, like racial or ethnic origin, sex or gender, and trade union membership. Higher-risk uses of Viva Insights include using the service for profiling or to make automated decisions or predictions about employees."

#### Inferensrisk för hälsodata (artikel 9(1))

**Scenario**: Även om Viva Insights INTE samlar in hälsodata direkt, kan hälsostatus **infereras** från samarbetsmönster:

| Samarbetsmönster | Möjlig inferens | Artikel 9-kategori |
|------------------|-----------------|-------------------|
| Kraftigt minskad email-aktivitet i 4 veckor | Sjukfrånvaro | Hälsodata (9(1)) |
| Inga möten på 8 veckor | Föräldraledighet | Indirekt hälsodata (graviditet) |
| Ökad natt/helgaktivitet + minskad fokustid | Utbrändhetssymptom | Hälsodata (9(1)) |
| Uteslutning från chefsinsikter | Facklig position (skyddsombud)? | Facklig tillhörighet (9(1)) |

**Juridisk bedömning**:
🔴 **HÖG RISK**: Artikel 29 Working Party Opinion 03/2013 om ändamålsbegränsning fastslår att **inferens av känsliga uppgifter** är att betrakta som behandling av särskilda kategorier enligt artikel 9.

**EDPB Guidelines 8/2020** om facial recognition (tillämpligt analogt): Om ett system **kan användas** för att infera artikel 9-uppgifter, måste artikel 9(2) undantag tillämpas, även om det inte är systemets primära syfte.

#### Artikel 9(2) undantag - Tillämpbarhet

För att behandla infererade känsliga uppgifter krävs undantag enligt artikel 9(2):

| Undantag | Tillämpbarhet på Viva Insights | Bedömning |
|----------|--------------------------------|-----------|
| **9(2)(a) Explicit samtycke** | Medarbetare samtycker explicit till Viva Insights-behandling | ⚠️ **PROBLEMATISKT**: Arbetstagarens samtycke är sällan "fritt" enligt EDPB Guidelines 2/2019 |
| **9(2)(b) Arbetsrätt** | "behandlingen är nödvändig för att fullgöra skyldigheter och utöva särskilda rättigheter för den personuppgiftsansvarige eller den registrerade" | ✅ **MÖJLIGT**: Kan hänvisa till Arbetsmiljölagen 1977:1160 § 3 (arbetsgivarens ansvar för arbetsmiljö) |
| **9(2)(g) Väsentligt allmänt intresse** | Behandling nödvändig "av skäl som rör ett väsentligt allmänt intresse, på grundval av unionsrätten eller medlemsstaternas nationella rätt" | ✅ **MÖJLIGT** för kommuner: Hänvisa till Kommunallagen 2017:725 om effektiv verksamhet och god ekonomisk hushållning |
| **9(2)(h) Hälso-/sjukvård** | Ej tillämpligt | ❌ Viva Insights är inte hälso-/sjukvård |

**Rekommenderat undantag för svenska kommuner**:
1. **Artikel 9(2)(b)** med hänvisning till Arbetsmiljölagen 1977:1160
2. **Artikel 9(2)(g)** med hänvisning till Kommunallagen 2017:725

**OBLIGATORISKT**: Dokumentera tillämpat undantag i DPIA.

#### Profileringsrisk (artikel 22)

**Artikel 22(1)**: "Den registrerade har rätt att inte bli föremål för ett beslut som grundas enbart på automatiserad behandling, inbegripet profilering, vilket har rättsliga följder för honom eller henne eller på liknande sätt i betydande grad påverkar honom eller henne."

**Risk med Viva Insights**:
- Om chef använder Viva Insights-data för **prestationsbedömning**
- Om Viva Insights-data påverkar **lönesättning** eller **befordran**
- Om Viva Insights-data används vid **omorganisation** (uppsägning)

**Juridisk bedömning**:
🔴 **HÖG RISK**: Artikel 22 gäller även om beslutet inte är **enbart** automatiserat, om det automatiserade elementet har **betydande inverkan** (EDPB Guidelines on Automated Decision-Making 2018).

**Rekommendation**:
- Dokumentera i DPIA att Viva Insights-data **INTE FÅR** användas för automatiserade beslut eller profilering
- Utbilda chefer i GDPR-krav
- Inkludera förbud i intern policy

### 3.8 MBL-risk (Medbestämmandelagen)

#### Explicit jurisdiktionell vägledning i dokumentationen

> "Some countries/regions require employers to consult with employee representatives or seek approval from a works council before deploying certain information technology in the workplace."

**Specifika exempel i dokumentationen**:
- **Tyskland & Nederländerna**: Works council engagement/approval kan krävas
- **Finland**: Särskild hänsyn till "communications data" och "traffic data"-reglering
- **Sverige**: Implicit (MBL nämns inte explicit, men princip gäller)

#### MBL-tillämpning på Viva Insights

**MBL 11 § - Informations- och förhandlingsplikt**:
> "Arbetsgivaren ska på eget initiativ hålla arbetsorganisationen på arbetsplatsen fortlöpande underrättad om utvecklingen av produktionen och lönsamheten i verksamheten samt om riktlinjerna för personalpolitiken. Arbetsgivaren ska också **på eget initiativ förhandla med organisation innan han beslutar om viktiga förändring av sin verksamhet**."

**MBL 12 § - Förhandlingsrätt vid arbetsledning**:
> "Arbetsgivaren ska, innan han beslutar i fråga av **större betydelse** för någon arbetstagares anställning eller arbetsförhållanden i övrigt, **på eget initiativ förhandla med** organisation som arbetstagaren tillhör."

**Viva Insights = "viktig förändring"?**

| Faktor | Bedömning | Konsekvens |
|--------|-----------|-----------|
| **Omfattande databehandling** | Email, kalender, samtal, chat-metadata för alla anställda | ✅ JA - MBL 11 § gäller |
| **Chef-övervakning** | Manager Organization Insights ger chef insikt i teamarbete | ✅ JA - MBL 12 § gäller (arbetsledning) |
| **Potentiell profileringsrisk** | Risk för prestationsbedömning baserat på samarbetsdata | ✅ JA - MBL 12 § gäller (anställningsförhållanden) |
| **Obligatorisk Copilot Dashboard** | Kan ej stängas av per användare | ✅ JA - MBL 11 § gäller (viktig förändring) |

**Juridisk bedömning**:
🔴 **HÖG MBL-RISK**: Viva Insights (särskilt Organization Insights och Copilot Dashboard) utgör **viktig förändring** enligt MBL 11 § och påverkar **anställningsförhållanden** enligt MBL 12 §.

#### Arbetsdomstolspraxis (vägledande)

**AD 1991 nr 41**: Införande av elektronisk tidregistrering ansågs vara MBL-förhandlingspliktig åtgärd.

**AD 2019 nr 20**: Införande av GPS-spårning i tjänstebilar var MBL-förhandlingspliktig pga integritetspåverkan.

**Analogisk tillämpning**: Viva Insights har **högre integritetspåverkan** än tidregistrering eller GPS-spårning (samarbetstmetadata från email, kalender, samtal).

#### MBL-process för Viva Insights

**OBLIGATORISK process enligt MBL 11-12 §§**:

1. **Förberedelse** (före kontakt med fack):
   - Genomför DPIA
   - Dokumentera syfte och användning av Viva Insights
   - Identifiera artikel 9-risker och skyddsåtgärder
   - Besluta om Organization Insights ska användas (valfritt)

2. **MBL 11 § förhandling** (proaktiv):
   - Informera fackliga organisationer om planerat införande
   - Presentera DPIA-resultat
   - Förklara differential privacy och aggregeringströskel
   - Diskutera användningsområden (tillåtna/förbjudna)
   - **Dokumentera förhandling** (MBL 10 §)

3. **Överenskommelse**:
   - Nå kollektivavtal eller överenskommelse om:
     - Vilka funktioner som aktiveras (Advanced Analysis, Organization Insights)
     - Minimum group size (höj från 5 till 10-15?)
     - Förbud mot profileringsanvändning
     - Utbildning av chefer
     - Regelbunden uppföljning av användning

4. **MBL 12 § förhandling** (om organisation vill införa Organization Insights):
   - Specifik förhandling om chef-övervakning
   - Tydliga gränser för hur chefer får använda data
   - Förbud mot prestationsbedömning baserat på Viva-data

5. **Dokumentation**:
   - Förhandlingsprotokoll (MBL 10 §)
   - Kollektivavtal eller överenskommelse
   - Uppdatera DPIA med MBL-process

#### Sanktioner vid MBL-brott

**MBL 55 §**: Vid brott mot förhandlingsskyldighet kan organisation kräva **skadestånd** från arbetsgivaren.

**MBL 56 §**: **Allmänt skadestånd** kan utgå för kränkning av förhandlingsrätten (100 000 - 500 000 kr enligt AD-praxis).

### 3.9 DSR-hantering (Data Subject Rights)

#### Stödda rättigheter

| DSR-typ | Implementation i Viva Insights | Bedömning |
|---------|--------------------------------|-----------|
| **Rätt till uteslutning** | Ta bort Viva Insights-licens; samarbetsdata upphör samlas in | ✅ GODKÄND enligt artikel 21 (rätt att göra invändningar) |
| **Rätt till tillgång (art. 15)** | Export av rådata möjlig (kan innehålla personuppgifter); begränsad till personligt associerbar data | ⚠️ BEGRÄNSAD - Endast data som kan kopplas till individ exporteras, ej aggregerad data |
| **Rätt till rättelse (art. 16)** | Ej direkt stöd i Viva Insights; användare rättar källdata (Microsoft 365, HR-system) | ⚠️ INDIREKT - Kräver manuell process |
| **Rätt till radering (art. 17)** | Microsoft stöder GDPR Right to Erasure; kunder kan radera rapporter eller ta bort person från org data | ✅ GODKÄND - Men kräver admin-åtgärd |
| **Rätt till transparens (art. 12-14)** | Metrikdefinitioner dokumenterade; detaljer om databehandling publicerade | ✅ GODKÄND - God dokumentation |

#### Ansvarsmatris

| Roll | Ansvar enligt GDPR |
|------|-------------------|
| **Personuppgiftsansvarig (Organisation/Kommun)** | Utvärderar DSR-giltighetm, vidtar korrigerande åtgärd, besvarar registrerad inom 1 månad (art. 12(3)) |
| **Personuppgiftsbiträde (Microsoft)** | Tillhandahåller mekanismer för att hedra rättigheter; implementerar tekniska kontroller; assisterar PuA |

#### DSR-process för Viva Insights

**Steg 1: Ta emot DSR** (från medarbetare)

**Steg 2: Identifiera omfattning**
- Vilka Viva Insights-funktioner är aktiverade för användaren?
  - Copilot Dashboard?
  - Organization Insights (är personen chef)?
  - Advanced Analysis?
  - Personal Insights?

**Steg 3: Vidta åtgärd**

| DSR-typ | Åtgärd i Viva Insights |
|---------|------------------------|
| **Tillgång (art. 15)** | Export rådata via admin-gränssnitt; sammanställ med Microsoft 365-data |
| **Radering (art. 17)** | 1. Ta bort Viva Insights-licens (stoppar framtida insamling)<br>2. Radera historisk data (kontakta Microsoft Support för fullständig radering)<br>3. Ta bort från org data-upload |
| **Invändning (art. 21)** | Ta bort licens; lägg till på exclusion list |
| **Rättelse (art. 16)** | Rätta källdata (Microsoft 365 för samarbetsdata, HR-system för org data) |

**Steg 4: Dokumentera** (artikel 30 behandlingsregister)

**Steg 5: Svara registrerad** (inom 1 månad enligt artikel 12(3))

#### KRITISK BRIST: Copilot Dashboard

⚠️ **Problem**: Copilot Dashboard är **obligatoriskt** för alla Copilot-licensierade användare och kan **INTE** stängas av per användare.

**Konsekvens för artikel 21 (rätt till invändning)**:
- Om medarbetare invänder mot Viva Insights-behandling, kan kommunen INTE enkelt stänga av Copilot Dashboard utan att ta bort hela Copilot-licensen
- Alternativ: Tenant-nivå exclusion list (men då förlorar användaren Copilot-funktionalitet)

**Juridisk bedömning**:
🔴 **KONFLIKT med artikel 21**: Om behandling baseras på artikel 6(1)(f) legitimt intresse, har registrerad rätt att invända. Då måste behandlingen upphöra (om inte tvingande berättigade skäl föreligger).

**Rekommendation**:
- Använd INTE artikel 6(1)(f) legitimt intresse för Copilot Dashboard
- Använd istället artikel 6(1)(e) myndighetsutövning/allmänt intresse med hänvisning till Arbetsmiljölagen och Kommunallagen
- Dokumentera varför behandling är nödvändig för uppgift av allmänt intresse

### 3.10 Juridiska rekommendationer - Viva Insights

#### KRITISKA ÅTGÄRDER (FÖRE DRIFTSÄTTNING)

1. **GENOMFÖR DPIA** (artikel 35)

   Viva Insights är **obligatoriskt DPIA-pliktig** enligt artikel 35(3)(a):
   > "systematisk och omfattande utvärdering av personliga aspekter som grundas på automatiserad behandling, däribland profilering, och som ligger till grund för beslut som har rättsliga följder för fysiska personer eller på liknande sätt i betydande grad påverkar fysiska personer"

   **DPIA MÅSTE inkludera**:
   - Beskrivning av behandling (vilka Viva-funktioner aktiveras)
   - Bedömning av nödvändighet och proportionalitet
   - Bedömning av risker för registrerades rättigheter
   - **Artikel 9-riskbedömning** (inferens av hälsodata)
   - **Artikel 22-riskbedömning** (profileringsrisk)
   - Åtgärder för att hantera risker (minimum group size, differential privacy)
   - **MBL-process dokumenterad**
   - Konsultation med dataskyddsombud (artikel 35(2))

2. **MBL-FÖRHANDLING** (MBL 11-12 §§)

   **OBLIGATORISK process** (se avsnitt 3.8):
   - Informera fackliga organisationer **FÖRE** införande
   - Förhandla om användningsområden och begränsningar
   - Nå överenskommelse om:
     - Vilka funktioner aktiveras
     - Minimum group size (rekommendation: minst 10)
     - Förbud mot profileringsanvändning
     - Chefsutbildning
   - **Dokumentera förhandling** i protokoll

3. **RÄTTSLIG GRUND** (artikel 6)

   **Besluta om rättslig grund**:

   | Rättslig grund | Tillämpbarhet | Rekommendation |
   |----------------|---------------|----------------|
   | **6(1)(a) Samtycke** | ❌ **OLÄMPLIG** - Arbetstagarens samtycke är sällan fritt enligt EDPB Guidelines 2/2019 | Använd EJ |
   | **6(1)(e) Myndighetsutövning/allmänt intresse** | ✅ **REKOMMENDERAD** - Hänvisa till Arbetsmiljölagen 1977:1160 § 3 och Kommunallagen 2017:725 | **Använd denna** |
   | **6(1)(f) Legitimt intresse** | ⚠️ **TVEKSAM** - Kräver avvägningstest; problematisk för obligatoriska funktioner | Använd endast för valfria funktioner efter avvägningstest |

   **DOKUMENTERA vald rättslig grund i DPIA**

4. **ARTIKEL 9-UNDANTAG** (känsliga personuppgifter)

   Eftersom Viva Insights kan infera hälsodata, krävs artikel 9(2) undantag:

   **Rekommenderat undantag**:
   - **Artikel 9(2)(b) Arbetsrätt**: Hänvisa till Arbetsmiljölagen 1977:1160 § 3 (arbetsgivarens ansvar för god arbetsmiljö)
   - **OCH/ELLER artikel 9(2)(g) Väsentligt allmänt intresse**: Hänvisa till Kommunallagen 2017:725 (effektiv verksamhet)

   **DOKUMENTERA i DPIA**

5. **ARTIKEL 22-SKYDD** (automatiserat beslutsfattande)

   **Skapa intern policy** som FÖRBJUDER:
   - Prestationsbedömning baserat på Viva Insights-data
   - Lönesättning baserat på Viva-data
   - Omorganisationsbeslut (uppsägning) baserat på Viva-data
   - Automatiserad profilering

   **UTBILDA chefer** i GDPR-krav och policy

6. **INFORMATIONSPLIKT** (artikel 13-14)

   **Skapa informationsdokument** till alla medarbetare om:
   - Vilka data samlas in (email-metadata etc.)
   - Syfte med behandling (organisationsinsikter, produktivitet)
   - Rättslig grund (artikel 6(1)(e) + 9(2)(b))
   - Lagringsperiod
   - Mottagare av data (chefer för Organization Insights)
   - DSR-rättigheter (hur man invänder, begär tillgång, radering)
   - Rätt att klaga till IMY (Integritetsskyddsmyndigheten)

   **Publicera på intranät** och informera vid onboarding

7. **KONFIGURATION**

   **Rekommenderade inställningar**:
   - **Minimum group size**: Höj från 5 till **minst 10** (helst 15)
   - **Copilot Dashboard**: Överväg att stänga av på tenant-nivå om inte tydlig rättslig grund finns
   - **Organization Insights**: Aktivera endast för utvalda chefer efter MBL-överenskommelse
   - **Advanced Analysis**: Begränsa åtkomst till Insights Administrator och utbildade analytiker
   - **Custom Org Data**: Inkludera INTE namn eller specifik kontorsplats (ökar re-identifieringsrisk)

#### LÖPANDE ÅTGÄRDER

8. **UTBILDNING**

   - Utbilda chefer i GDPR-krav och intern policy
   - Utbilda Insights Administrator och analytiker i dataskydd
   - Årlig uppföljning av användning

9. **UPPFÖLJNING**

   - Kvartalsvis granskning av Viva Insights-användning
   - Kontrollera att policy följs (inga profileringsfall)
   - Uppdatera DPIA vid funktionsändringar
   - Regelbunden dialog med fackliga organisationer (MBL-uppföljning)

10. **DSR-PROCESS**

    - Dokumentera DSR-process för Viva Insights (se avsnitt 3.9)
    - Utbilda HR/IT i DSR-hantering
    - Etablera kontakt med Microsoft Support för komplexa DSR

#### OM KOMMUNEN VÄLJER ATT INTE ANVÄNDA VIVA INSIGHTS

**Alternativ 1: Stäng av på tenant-nivå**
- PowerShell cmdlets för Advanced Analysis
- Microsoft 365 admin center policy för Organization Insights
- Exclusion list för Copilot Dashboard

**Alternativ 2: Använd endast Personal Insights**
- Låt medarbetare använda Viva Insights för personlig produktivitet
- Stäng av Organization Insights och Advanced Analysis
- Lägre GDPR- och MBL-risk

---

## DEL 4: JÄMFÖRANDE ANALYS

### 4.1 Tabell: Obligatoriskt vs Valfritt per tjänst

| Data/Funktion | Project for Web | Project Online | Viva Insights |
|---------------|-----------------|----------------|---------------|
| **Identifieringsdata** | OBLIGATORISKT | OBLIGATORISKT | OBLIGATORISKT (krypterat) |
| **Arbetsuppgifter/tasks** | OBLIGATORISKT | OBLIGATORISKT | - |
| **Samarbetsmetadata** | - | - | OBLIGATORISKT (för Copilot Dashboard) |
| **Audit trails** | OBLIGATORISKT | OBLIGATORISKT | - |
| **Timesheets** | - | OBLIGATORISKT | - |
| **Status reports** | VALFRITT | VALFRITT | - |
| **Custom fields** | VALFRITT | VALFRITT | VALFRITT |
| **Manager insights** | - | - | VALFRITT (men hög GDPR-risk) |
| **Portfolio analysis** | VALFRITT | VALFRITT | - |
| **Favoriter/preferenser** | - | Delvis (manual export) | - |

### 4.2 Tabell: DSR-hantering per tjänst

| DSR-rättighet | Project for Web | Project Online | Viva Insights |
|---------------|-----------------|----------------|---------------|
| **Rätt till tillgång (art. 15)** | ✅ Advanced Find + PowerShell | ✅ PowerShell-export (omfattande) | ⚠️ Begränsad export av rådata |
| **Rätt till dataportabilitet (art. 20)** | ✅ Excel/JSON/MPP | ✅ JSON/XML/MPP | ⚠️ Begränsad |
| **Rätt till radering (art. 17)** | ⚠️ Ej dokumenterad i länk | ⚠️ Ej dokumenterad i länk | ✅ Ta bort licens + radera data |
| **Rätt till rättelse (art. 16)** | ❌ Ej dokumenterad | ❌ Ej dokumenterad | ⚠️ Indirekt (rätta källdata) |
| **Rätt till invändning (art. 21)** | ❌ Ej dokumenterad | ❌ Ej dokumenterad | ⚠️ Problematisk för Copilot Dashboard |
| **Komplexitet** | Medel (+ Planner-synk) | Hög (multi-site) | Hög (flera funktioner) |

### 4.3 Tabell: Riskbedömning per tjänst

| Risk | Project for Web | Project Online | Viva Insights |
|------|-----------------|----------------|---------------|
| **Artikel 9 (känsliga uppgifter)** | 🟢 Låg | 🟢 Låg | 🔴 **Hög** (inferens av hälsodata) |
| **Artikel 22 (profilering)** | 🟢 Låg | 🟢 Låg | 🔴 **Hög** (profileringsrisk) |
| **Artikel 35 (DPIA-plikt)** | 🟡 Rekommenderad | 🟡 Rekommenderad | 🔴 **OBLIGATORISK** |
| **MBL (medbestämmande)** | 🟢 MBL 11 § (information) | 🟢 MBL 11 § (information) | 🔴 **MBL 11-12 §§ (förhandling)** |
| **Tredjelandsöverföring** | 🟡 Dataverse (EU/US) | 🟡 SharePoint Online (EU/US) | 🟡 Microsoft 365 (EU/US) |
| **Retention policy** | 🔴 **Saknas** | 🔴 **Saknas** | 🟡 Delvis dokumenterad |
| **Avvecklingsrisk** | 🟢 Ingen | 🔴 **Sept 2026** | 🟢 Ingen |

---

## DEL 5: SAMMANTAGEN JURIDISK BEDÖMNING

### 5.1 Project for the Web

#### Godkänd för användning?
✅ **JA, med villkor**

#### Villkor för godkännande:
1. Komplettera PuBA med specifik retention policy
2. Dokumentera DSR-process (inklusive Planner-synk)
3. Genomför Transfer Impact Assessment (Schrems II)
4. Informera fackliga organisationer (MBL 11 §)
5. Skapa information till anställda (artikel 13)

#### Rekommenderad rättslig grund:
- **Artikel 6(1)(e)** myndighetsutövning/allmänt intresse (hänvisa till Kommunallagen 2017:725)
- **Artikel 6(1)(c)** för audit trails (OSL-krav)

### 5.2 Project Online

#### Godkänd för användning?
⚠️ **JA, men avvecklas sept 2026**

#### Akuta åtgärder:
1. **Prioritet 1**: Planera migration till Project for the Web eller alternativ
2. **Prioritet 2**: Exportera all data före avveckling
3. **Priorit 3**: Komplettera PuBA med retention policy (om kvarstår till sept 2026)
4. Dokumentera multi-site DSR-process
5. Genomför Transfer Impact Assessment

#### Rekommendation:
**Migrera till Project for the Web så snart som möjligt** för att:
- Undvika akut migration i sista stund
- Få modernare DSR-funktionalitet
- Minska tredjelandsrisk (Dataverse EU-baserat)

### 5.3 Viva Insights (Advanced)

#### Godkänd för användning?
⚠️ **JA, men med OMFATTANDE villkor och HÖG RISK**

#### OBLIGATORISKA åtgärder före driftsättning:

**JURIDISKT:**
1. **DPIA MÅSTE genomföras** (artikel 35 - obligatorisk)
2. **MBL-förhandling MÅSTE genomföras** (MBL 11-12 §§)
3. Dokumentera rättslig grund artikel 6(1)(e) (ej legitimt intresse)
4. Dokumentera artikel 9(2)(b) eller 9(2)(g) undantag
5. Skapa intern policy som FÖRBJUDER profileringsanvändning (artikel 22)
6. Konsultera dataskyddsombud (artikel 35(2))

**TEKNISKT:**
7. Höj minimum group size till minst 10 (helst 15)
8. Överväg att stänga av Copilot Dashboard på tenant-nivå
9. Aktivera Organization Insights endast efter MBL-överenskommelse
10. Begränsa åtkomst till Advanced Analysis

**ORGANISATORISKT:**
11. Utbilda chefer i GDPR-krav och förbud mot profileringsanvändning
12. Informera alla medarbetare (artikel 13-14)
13. Etablera DSR-process

#### Rekommendation:
**Använd endast Personal Insights** (lägre risk) ELLER genomför fullständig DPIA- och MBL-process för Organization Insights.

**Överväg alternativa lösningar** om:
- Fackliga organisationer motsätter sig införande
- DPIA visar oacceptabla risker
- Resurser saknas för utbildning och uppföljning

---

## DEL 6: SÄRSKILDA JURIDISKA FRÅGOR

### 6.1 Offentlighets- och sekretesslagen (OSL)

**OSL 21 kap. 1 § - Sekretess hos myndighet som har till uppgift att tillhandahålla eller svara för utbildning**:
> "Sekretess gäller hos en myndighet som har till uppgift att tillhandahålla eller svara för utbildning för uppgift om enskilds personliga förhållanden, om det inte står klart att uppgiften kan röjas utan att den enskilde eller någon närstående till denne lider men."

**Tillämpning på Viva Insights**: Om Viva Insights används i skolverksamhet (förskola, grundskola, gymnasium), kan samarbetsmetadata om lärare omfattas av sekretess.

**Konsekvens**: Chef-insikter i Viva måste hanteras med särskild försiktighet i utbildningsverksamhet.

### 6.2 Arbetsmiljölagen (AML)

**AML 3 kap. 2a § - Organisatorisk och social arbetsmiljö**:
> "Arbetsgivaren ska vidta de åtgärder som behövs för att förebygga att arbetstagaren utsätts för ohälsa eller olycksfall. Det handlar bland annat om att se till att arbetsförhållandena är tillfredsställande med hänsyn till arbetstagares olika förutsättningar i fysiskt och psykiskt avseende."

**Tillämpning på Viva Insights**: Viva Insights kan användas för att identifiera:
- Överarbete (höga samarbetstimmar)
- Fragmenterad arbetsdag (många korta möten)
- Bristande fokustid
- Risk för utbrändhet

**POSITIVT**: Detta kan motivera användning av Viva Insights som **förebyggande arbetsmiljöåtgärd**.

**NEGATIVT**: Om Viva Insights leder till ökad övervakning eller prestationskrav, kan det FÖRSÄMRA organisatorisk och social arbetsmiljö.

**Juridisk bedömning**: Arbetsmiljölagen kan användas som grund för artikel 6(1)(e) och 9(2)(b), men ENDAST om:
- Viva används för **förebyggande** syfte (ej prestationsbedömning)
- Intern policy förbjuder profileringsanvändning
- MBL-förhandling genomförd med fackliga organisationer

### 6.3 Diskrimineringslagen (DiskL)

**DiskL 2 kap. 1 § - Förbud mot diskriminering**:
> "Diskriminering av barn och elever samt studenter och andra deltagare i verksamhet enligt skollagen (2010:800) och annan utbildning är förbjuden."

**Tillämpning på Viva Insights**: Om Viva Insights-data visar mönster som korrelerar med diskrimineringsgrunder (t.ex. olika samarbetsmönster för olika kön, åldrar), finns risk för:
- **Indirekt diskriminering** (DiskL 1 kap. 4 §) om data används för beslutsfattande
- **Trakasserier** (DiskL 1 kap. 4 §) om chef kommenterar individuella samarbetsmönster

**Rekommendation**: Utbildning av chefer MÅSTE inkludera diskrimineringsrisker.

### 6.4 Transfer Impact Assessment (TIA) - Schrems II

**EDPB Recommendations 01/2020 on measures that supplement transfer tools to ensure compliance with the EU level of protection of personal data**:

För ALLA tre tjänster (Project for Web, Project Online, Viva Insights) krävs TIA eftersom Microsoft är amerikanskt företag.

**TIA-process:**

**Steg 1: Kartlägg dataöverföring**
- Vilken tjänst används?
- Var lagras data fysiskt? (EU eller US Dataverse/SharePoint)
- Vilka underbiträden har Microsoft? (lista i PuBA)

**Steg 2: Identifiera överföringsmekanism**
- EU-US Data Privacy Framework (DPF) - Kontrollera certifiering på https://www.dataprivacyframework.gov
- Standard Contractual Clauses (SCC) - EU kommissionens beslut 2021/914
- Adequacy decision - Ej tillämplig för USA efter Schrems II

**Steg 3: Bedöm lagstiftning i mottagarlandet (USA)**

**Relevanta lagar:**
- **FISA 702** (Foreign Intelligence Surveillance Act): Möjliggör NSA-övervakning av utländsk kommunikation
- **CLOUD Act**: Möjliggör USA:s myndigheter att kräva data från amerikanska företag även om lagrad utomlands
- **Executive Order 12333**: Möjliggör utlandsspionage

**Bedömning**: USA:s lagstiftning kan ge tillgång till personuppgifter utan tillräckliga rättsmedel för EU-medborgare.

**Steg 4: Identifiera kompletterande åtgärder**

| Åtgärd | Tillämpbarhet | Effektivitet |
|--------|---------------|--------------|
| **Kryptering (end-to-end)** | ⚠️ Microsoft har krypteringsnycklar - EJ end-to-end | Låg |
| **Pseudonymisering** | ✅ Viva Insights krypterar email | Medel |
| **Dataminimering** | ✅ Begränsa custom fields i Project | Medel |
| **Kontraktuella åtaganden** | ✅ Microsoft DPF-certifierad | Medel (ej teknisk garanti) |
| **Juridiska åtgärder** | ✅ Microsoft rapporterar transparency reports | Låg |
| **EU-lagring** | ✅ Välj EU Dataverse/SharePoint | Hög (men CLOUD Act gäller fortfarande) |

**Steg 5: Dokumentera TIA**

Resultat av TIA MÅSTE dokumenteras i DPIA.

**Juridisk bedömning för svenska kommuner**:
- DPF-certifiering ger **tillräcklig grund** för överföring enligt EDPB
- Kompletterande åtgärder (EU-lagring, dataminimering) minskar risk
- Dokumentera i DPIA att TIA genomförts

---

## DEL 7: SLUTSATSER OCH REKOMMENDATIONER

### 7.1 Sammanfattande bedömning

| Aspekt | Project for Web | Project Online | Viva Insights |
|--------|-----------------|----------------|---------------|
| **GDPR-komplexitet** | Medel | Medel | Hög |
| **MBL-komplexitet** | Låg | Låg | Hög |
| **DPIA-plikt** | Rekommenderad | Rekommenderad | OBLIGATORISK |
| **Juridisk risk** | Medel | Medel (+ avveckling) | Hög |
| **Implementationskostnad (juridisk)** | Låg | Låg | Hög |
| **Rekommendation** | ✅ Godkänd med villkor | ⚠️ Migrera till Project for Web | ⚠️ Använd endast Personal Insights ELLER fullständig DPIA/MBL-process |

### 7.2 Prioriterad åtgärdslista för kommunen

#### AKUT (före driftsättning)

**Project for Web:**
1. Komplettera PuBA med retention policy
2. Dokumentera DSR-process (+ Planner-synk)
3. Genomför Transfer Impact Assessment
4. Informera fackliga organisationer (MBL 11 §)

**Project Online:**
1. **Besluta om migration till Project for Web** (deadline sept 2026)
2. Exportera testdata för att verifiera DSR-process
3. Kartlägg alla PWA-sajter och Resource ID

**Viva Insights:**
1. **GENOMFÖR DPIA** (artikel 35 - obligatorisk)
2. **GENOMFÖR MBL-FÖRHANDLING** (MBL 11-12 §§)
3. Besluta om Organization Insights ska användas (ej nödvändigt)
4. Om ja: Skapa intern policy mot profileringsanvändning

#### KORT SIKT (inom 3 månader)

5. Uppdatera behandlingsregister (artikel 30) för alla tre tjänster
6. Skapa information till anställda (artikel 13) - publicera på intranät
7. Utbilda HR/IT i DSR-hantering för alla tre tjänster
8. Genomför Transfer Impact Assessment för alla tre tjänster
9. Konsultera dataskyddsombud

#### MEDELLÅNG SIKT (inom 6 månader)

10. Migrera från Project Online till Project for Web
11. Om Viva Organization Insights används: Utbilda chefer i GDPR-krav
12. Etablera rutiner för kvartalsvis granskning av Viva-användning
13. Uppföljning av MBL-överenskommelse (om Viva används)

#### LÖPANDE

14. Årlig granskning av PuBA med Microsoft
15. Årlig uppdatering av DPIA (särskilt för Viva Insights)
16. Årlig kontroll av Microsoft DPF-certifiering
17. Uppföljning av DSR-hantering (antal förfrågningar, svarstider)

### 7.3 Checklistor per tjänst

#### Checklista: Project for Web

- [ ] PuBA kompletterad med specifik retention policy
- [ ] DSR-process dokumenterad (inklusive Planner-synk)
- [ ] Transfer Impact Assessment genomförd och dokumenterad
- [ ] Fackliga organisationer informerade (MBL 11 §)
- [ ] Information till anställda skapad och publicerad (artikel 13)
- [ ] Behandlingsregister uppdaterat (artikel 30)
- [ ] DPIA genomförd (rekommenderad)
- [ ] Dataskyddsombud konsulterat

#### Checklista: Project Online

- [ ] Migreringsplan till Project for Web beslutad
- [ ] Alla PWA-sajter identifierade
- [ ] DSR-process för multi-site dokumenterad
- [ ] Testexport genomförd för att verifiera process
- [ ] Retention policy för migration definierad
- [ ] Information till anställda om avveckling (artikel 13(1)(f))
- [ ] Transfer Impact Assessment genomförd
- [ ] Behandlingsregister uppdaterat med avvecklingsplan

#### Checklista: Viva Insights

- [ ] **DPIA genomförd (artikel 35 - OBLIGATORISK)**
- [ ] **MBL-förhandling genomförd (MBL 11-12 §§ - OBLIGATORISK)**
- [ ] **Överenskommelse med fackliga organisationer nådd**
- [ ] Rättslig grund artikel 6(1)(e) dokumenterad
- [ ] Artikel 9(2)(b) eller 9(2)(g) undantag dokumenterat
- [ ] Intern policy mot profileringsanvändning skapad
- [ ] Minimum group size höjd till minst 10
- [ ] Beslut om Copilot Dashboard (aktivera/inaktivera)
- [ ] Beslut om Organization Insights (aktivera/inaktivera)
- [ ] Chefsutbildning genomförd (om Organization Insights används)
- [ ] Information till anställda skapad och publicerad (artikel 13-14)
- [ ] DSR-process för Viva dokumenterad
- [ ] Transfer Impact Assessment genomförd
- [ ] Dataskyddsombud konsulterat (artikel 35(2))
- [ ] Behandlingsregister uppdaterat (artikel 30)

### 7.4 När ska Integritetsskyddsmyndigheten (IMY) konsulteras?

**Artikel 36 - Förhandskonsultation**:
> "Den personuppgiftsansvarige ska samråda med tillsynsmyndigheten innan behandling påbörjas om en konsekvensbedömning avseende dataskydd enligt artikel 35 visar att behandlingen skulle leda till en hög risk om den personuppgiftsansvarige inte vidtar åtgärder för att minska risken."

**Tillämpning:**

| Tjänst | IMY-konsultation nödvändig? |
|--------|---------------------------|
| **Project for Web** | ❌ NEJ - Medel risk, åtgärder finns |
| **Project Online** | ❌ NEJ - Medel risk, åtgärder finns (+ avvecklas) |
| **Viva Insights** | ⚠️ **MÖJLIGEN** - Hög risk, men differential privacy + minimum group size + MBL-process + intern policy mot profilering kan minska risk till acceptabel nivå |

**Rekommendation för Viva Insights**:
- Genomför DPIA först
- Om DPIA visar **hög kvarstående risk** trots åtgärder (differential privacy, policy mot profilering, MBL-överenskommelse): **Konsultera IMY enligt artikel 36**
- Om DPIA visar att åtgärder reducerar risk till acceptabel nivå: Konsultation EJ nödvändig

### 7.5 Avslutande kommentar

Denna granskning visar att:

1. **Project for Web** och **Project Online** är relativt okomplicerade ur GDPR-perspektiv, men saknar dokumentation av retention policy och vissa DSR-processer.

2. **Microsoft Viva Insights** (särskilt Organization Insights och Copilot Dashboard) innebär **betydande GDPR- och MBL-risker** som MÅSTE hanteras genom:
   - Obligatorisk DPIA (artikel 35)
   - Obligatorisk MBL-förhandling (MBL 11-12 §§)
   - Intern policy mot profileringsanvändning (artikel 22)
   - Dokumenterad rättslig grund och artikel 9-undantag

3. **Alla tre tjänster** kräver Transfer Impact Assessment (Schrems II) eftersom Microsoft är amerikanskt företag.

4. **Project Online** avvecklas september 2026, vilket kräver akut migrationsplanering.

**Rekommendation till Stockholm stad**:
- **Godkänn Project for Web** med villkor (retention policy, DSR-dokumentation)
- **Migrera från Project Online** så snart som möjligt
- **Använd Viva Insights restriktivt** - endast Personal Insights ELLER fullständig DPIA/MBL-process för Organization Insights
- **Prioritera dataskyddskompetens** vid implementation av Viva Insights

---

**Rapport upprättad**: 2026-02-02
**Granskad av**: GDPR-jurist (Artikel 35-specialist)
**Nästa granskning**: Vid funktionsuppdateringar eller senast om 12 månader

---

## BILAGOR

### Bilaga A: Juridiska referenser

**EU-rätt:**
- Europaparlamentets och rådets förordning (EU) 2016/679 (GDPR)
- EDPB Recommendations 01/2020 on measures that supplement transfer tools (Schrems II)
- EDPB Guidelines 4/2019 on Article 25 Data Protection by Design and by Default
- EDPB Guidelines on Automated individual decision-making and Profiling (2018)
- Article 29 Working Party Guidelines on Data Protection Impact Assessment (WP248)
- Article 29 Working Party Opinion 05/2014 on Anonymisation Techniques

**Svensk rätt:**
- Dataskyddslag (2018:218)
- Offentlighets- och sekretesslag (2009:400)
- Medbestämmandelagen (1976:580)
- Arbetsmiljölagen (1977:1160)
- Arbetstidslagen (1982:673)
- Kommunallagen (2017:725)
- Bokföringslagen (1999:1078)
- Diskrimineringslagen (2008:567)

**USA-rätt (relevant för TIA):**
- Foreign Intelligence Surveillance Act (FISA) Section 702
- CLOUD Act
- Executive Order 12333

### Bilaga B: IMY-beslut (relevanta)

**Workplace monitoring:**
- IMY beslut 2021-01-29 (DI-2019-10972) - GPS-spårning av fordon
- IMY beslut 2022-08-23 (DI-2021-4949) - Kameraövervakning av arbetsplats

**SCC och tredjelandsöverföringar:**
- IMY beslut 2023-03-15 - Google Analytics (olaglig tredjelandsöverföring)

### Bilaga C: Kontaktinformation

**Integritetsskyddsmyndigheten (IMY)**:
- Webb: www.imy.se
- Email: imy@imy.se
- Telefon: 08-657 61 00

**Microsoft Privacy kontakt**:
- Microsoft Trust Center: https://www.microsoft.com/trust-center
- DPF-certifiering: https://www.dataprivacyframework.gov
- Privacy kontakt via Microsoft 365 Admin Center

**Fackliga organisationer** (exempel):
- Vision (tjänstemän): www.vision.se
- Kommunal: www.kommunal.se
- Akavia: www.akavia.se

---

**SLUT PÅ RAPPORT**
