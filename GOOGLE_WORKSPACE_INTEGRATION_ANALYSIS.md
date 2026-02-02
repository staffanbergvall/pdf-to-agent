# Google Workspace Integration Analysis
## Stockholm stad MDM-miljö

**Analyserad:** 2026-02-02
**Analyserad av:** Multi-platform MDM-integrator
**Fokus:** Google Cloud Directory Sync (GCDS), Chrome Enterprise, Google Workspace for Education, Classroom roster sync
**Status:** KOMPLETT

---

## Sammanfattning

Denna analys granskar Google Workspace-integrationer för Stockholm stads MDM-miljö med fokus på:
- GCDS attributmappning från Active Directory
- Chrome Enterprise enhetshantering och datainsamling
- Google Classroom roster-synkronisering
- Google Admin Console audit logs och administratörsåtkomst
- Data Processing Agreement (DPA) och EU Data Residency
- Tredjelandsöverföringar till USA

**Huvudfynd:**
- 10 identifierade risker (4 höga, 6 medelstora)
- 12 konkreta dataminimeringsrekommendationer
- 10 kritiska frågor som kräver teknisk verifiering
- Bekräftad personnummerspärr (personnummer når INTE Google)

---

## 1. Google Cloud Directory Sync (GCDS) - Attributmappning

### 1.1 Synkroniseringsöversikt

**Synkroniseringsriktning:** Envägs (AD → Google Workspace)
**Frekvens:** Schemalagd (typiskt 1 gång per timme, konfigurerbart)
**Protokoll:** LDAP/LDAPS från AD, REST API till Google Workspace
**Bekräftad konfiguration:** "namn, e-post, alias, department, title" (rad 211, DPIA_Flodesscheman_Verifierade.md)

### 1.2 Standard attributmappning

| AD-attribut | Google Workspace-attribut | Nödvändighet | Känslighetsnivå | Kan minimeras? | Synkas nu? |
|-------------|---------------------------|--------------|-----------------|----------------|------------|
| `givenName` | `Given Name` | Obligatorisk | Medel | NEJ | ✅ JA |
| `sn` | `Family Name` | Obligatorisk | Medel | NEJ | ✅ JA |
| `mail` eller `userPrincipalName` | `Primary Email` | Obligatorisk | Medel | NEJ | ✅ JA |
| `displayName` | `Full Name` | Starkt rekommenderad | Medel | NEJ | ✅ JA (implicit) |
| `department` | `Organization` | Valfri | Låg | **JA** | ✅ JA |
| `title` | `Job Title` | Valfri | Låg | **JA** | ✅ JA |
| `telephoneNumber` | `Phone Number` | Valfri | Medel | **JA** | ❓ OKÄNT |
| `employeeId` | `Employee ID` | Valfri | Medel | **JA** | ❓ OKÄNT |
| `manager` | `Manager` (custom) | Valfri | Låg | **JA** | ❓ OKÄNT |
| `physicalDeliveryOfficeName` | `Location` | Valfri | Låg | **JA** | ❓ OKÄNT |

**Källor:**
- [About Google Cloud Directory Sync](https://support.google.com/a/answer/106368?hl=en)
- [Active Directory user account provisioning](https://cloud.google.com/architecture/identity/federating-gcp-with-active-directory-synchronizing-user-accounts)

### 1.3 GCDS teknisk konfiguration

**Configuration Manager inställningar:**
- **User Accounts → Additional User Attributes**
- Default-mappning: `givenName` → Given Name, `sn` → Family Name
- Email-attribut: Välj mellan `mail` eller `userPrincipalName`
- Custom attributes: Kan mappas till Google Workspace custom schemas

**Exclude-regler:**
GCDS stödjer LDAP-filter för att exkludera användare eller attribut:
```ldap
(&(objectCategory=person)(objectClass=user)(!(employeeType=contractor)))
```

### 1.4 Personnummerspärr - BEKRÄFTAD

**KRITISK OBSERVATION:** Personnummer överförs INTE till Google Workspace

**Teknisk spärr:**
1. Personnummer stannar i IPAK (aggregeringslager)
2. IPAK → AD: "UID, namn, e-post, gruppmedlemskap" (EJ personnummer)
3. AD → GCDS → Google Workspace: Endast icke-känsliga attribut synkas

**Källa:**
- Rad 4, SPV-flödestabell, DPIA_Flodesscheman_Verifierade.md
- Rad 322, personuppgiftsfloden_enhetsmanagering.md: "Personnummer överförs INTE till tredjepartsleverantörer"

### 1.5 Dataminimering - GCDS

**REKOMMENDATION 1: Filtrera bort onödiga attribut**

| Attribut | Nuvarande status | Använd i Workspace? | Åtgärd |
|----------|------------------|---------------------|--------|
| `department` | Synkas | Om ej används för OU-placering | **TA BORT** |
| `title` | Synkas | Om ej används i Gmail-signatur/Directory | **TA BORT** |
| `employeeId` | Okänt | Sällan används i Workspace | **VERIFIERA → TA BORT** |
| `telephoneNumber` | Okänt | Alternativ: använd Google Directory egna fält | **VERIFIERA → TA BORT** |

**Implementation:**
- GCDS Configuration Manager → User Accounts → Additional User Attributes
- Ta bort mappning för icke-nödvändiga attribut
- Testa i separat OU innan production rollout

---

## 2. Chrome Enterprise Enrollment - Datainsamling

### 2.1 Enhetshanteringsöversikt

**Tjänst:** Chrome Education Upgrade (per enhet-licens)
**Administreras via:** Google Admin Console
**Användarautentisering:** Google Workspace-konton (via GCDS från AD)
**Enrollment-metod:** Automatisk vid första inloggning med organisationskonto

### 2.2 Enhetsdata vid enrollment

| Datakategori | Exakta attribut | Syfte | Känslighetsnivå | GDPR-grund | Kan inaktiveras? |
|--------------|-----------------|-------|-----------------|------------|------------------|
| **Enhetsidentifierare** | Device ID, serienummer, MAC-adress | Enhetshantering, asset tracking | Låg | Berättigat intresse (IT-säkerhet) | ❌ NEJ (required) |
| **Hårdvaruinfo** | Modell, CPU, RAM, diskkapacitet | Teknisk support, policy enforcement | Låg | Berättigat intresse | ❌ NEJ |
| **OS-version** | ChromeOS version, release channel | Säkerhetsuppdateringar, compliance | Låg | Berättigat intresse | ❌ NEJ |
| **Nätverksinformation** | IP-adress, signalstyrka, anslutningsstatus | Nätverksdiagnostik | Låg-Medel | Berättigat intresse | ⚠️ DELVIS |
| **Användarkoppling** | E-post, användarnamn (från Workspace) | Koppling enhet-användare | Medel | Avtal (utbildning) | ❌ NEJ |
| **Policy-status** | Policy compliance-status, installerade extensions | Säkerhet, compliance monitoring | Medel | Berättigat intresse | ❌ NEJ |
| **Enrollment-status** | Enrollment timestamp, organisationsenhet (OU) | Administrationssyfte | Låg | Berättigat intresse | ❌ NEJ |

**Källor:**
- [Enterprise Enrollment and data for managed devices](https://support.google.com/chrome/a/answer/13597461?hl=en)
- [Data collected by the User & Device Reporting service](https://support.google.com/chrome/a/answer/13597162?hl=en)

### 2.3 Chrome Enterprise Telemetry API - VALFRI TJÄNST

**STATUS: Måste aktiveras explicit av administratör**

| Telemetri-data | Innehåll | Syfte | Risk | Aktiverad? |
|----------------|----------|-------|------|------------|
| **Battery Health** | Batterikapacitet, laddningscykler, hälsostatus | Hårdvaruunderhåll, predictive maintenance | LÅG | ❓ OKÄNT |
| **Disk Health** | Diskkapacitet, SMART-status, felsektorer | Predictive maintenance | LÅG | ❓ OKÄNT |
| **Thermal State** | CPU-temperatur, fläkthastighet | Övervakning av överhettning | LÅG | ❓ OKÄNT |
| **Network Diagnostics** | Signalstyrka, latens, paketförlust, connected networks | Nätverksfelsökning | LÅG-MEDEL | ❓ OKÄNT |
| **Remote Log Collection** | OS crash logs, update logs (PII auto-filtrerad) | Troubleshooting | MEDEL | ❓ OKÄNT |

**Dataskyddsåtgärder:**
- PII (personally identifiable information) filtreras automatiskt från logs innan uppladdning
- Data retention: 18 månader (default Chrome Enterprise retention)
- Kryptering: TLS vid transit, kryptering at rest

**Källor:**
- [Use Chrome Management Telemetry API to monitor devices](https://support.google.com/chrome/a/answer/11230542?hl=en)
- [Remote log collection for ChromeOS devices](https://support.google.com/chrome/a/answer/13739279?hl=en)

**KRITISK FRÅGA 1:** Är Chrome Management Telemetry API aktiverad i Stockholm stads miljö?
**Verifiering:** Admin Console → Devices → Chrome → Settings → User & Device Reporting

**REKOMMENDATION 2:** Om telemetri EJ aktivt används för diagnostik → INAKTIVERA

### 2.4 Webbläsardata - HÖGRISK

| Datakategori | Chrome Enterprise-funktion | Samlas data? | GDPR-risk | Minimering |
|--------------|----------------------------|--------------|-----------|-----------|
| **Browsing History** | Remote Commands (VALFRI) | OKÄNT | **HÖG** | **INAKTIVERA** om ej absolut nödvändig |
| **Extensions** | Extension inventory (STANDARD) | JA | MEDEL | Nödvändig för säkerhet |
| **Apps** | App inventory (STANDARD) | JA | MEDEL | Nödvändig för asset management |
| **Location Services** | Geolocation API (VALFRI) | OKÄNT | **HÖG** | **INAKTIVERA** |

**RÖDFLAGG: Remote Commands kan samla webbläsarhistorik**

**Bekräftat i befintlig dokumentation:**
"Webbläsarhistorik: Chromebook (om Remote Commands aktiverat)" (rad 622, IT_SAKERHETSGRANSKNINGSRAPPORT.md)

**GDPR-implikation:**
- Webbläsarhistorik är personuppgift (Art. 4.1 GDPR)
- Övervakning av surfbeteende kräver explicit samtycke eller stark berättigat intresse-bedömning
- Särskilt känsligt för barn/elever (Art. 8 GDPR)

**KRITISK FRÅGA 2:** Är Remote Commands för webbläsarhistorik aktiverad?
**Verifiering:** Admin Console → Devices → Chrome → Settings → Remote commands
**REKOMMENDATION 3:** Verifiera att Remote Commands är INAKTIVERAD (eller strikt begränsad)

### 2.5 Chrome Enterprise Policies - Dataminimering

**REKOMMENDERADE POLICY-INSTÄLLNINGAR:**

| Policy Name | Recommended Value | Rationale | Verify Status |
|-------------|-------------------|-----------|---------------|
| `ReportDeviceVersionInfo` | Enabled | Nödvändig för OS-uppdateringshantering | ❓ |
| `ReportDeviceHardwareStatus` | Enabled | Nödvändig för hårdvaruunderhåll | ❓ |
| `ReportDeviceNetworkInterfaces` | Enabled | Nödvändig för nätverksdiagnostik | ❓ |
| `ReportDeviceUsers` | Enabled | Nödvändig för användarkoppling | ❓ |
| `ReportDeviceActivityTimes` | **Disabled** | EJ nödvändig - övervakning av användartid | ❓ **KRITISK** |
| `ReportDeviceBootMode` | Enabled | Säkerhet (developer mode detection) | ❓ |
| `ReportUploadFrequency` | 3 hours (eller längre) | Balans mellan aktualitet och dataminimering | ❓ |
| `DeviceMetricsReportingEnabled` | **Disabled** | EJ nödvändig - telemetri om användarbeteende | ❓ **KRITISK** |
| `DefaultGeolocationSetting` | **Block** | Förhindra GPS-spårning | ❓ **KRITISK** |

**KRITISK FRÅGA 3:** Vilka policies är konfigurerade för Chromebooks i Stockholm stad?
**Verifiering:** Admin Console → Devices → Chrome → Settings → Device settings / User & browser settings

---

## 3. Google Classroom Roster Sync

### 3.1 Dataflöde för Classroom

**Integration chain:**
```
AD → GCDS → Google Workspace → Google Classroom
                ↓
          (School Data Sync)
```

**Alternativ roster-källa:**
- School Data Sync (SDS) från Microsoft (synkar direkt från SIS/Entra ID)
- Manuell klasskapande av lärare
- CSV-import från SIS

### 3.2 Personuppgifter i Classroom roster

| Attribut | Källa | Synkas till Classroom? | Syfte | GDPR-grund |
|----------|-------|------------------------|-------|------------|
| **E-post** | Google Workspace (från AD via GCDS) | JA | Användaridentifiering, notifieringar | Avtal (utbildning) |
| **Namn (för/efter)** | Google Workspace (från AD via GCDS) | JA | Visning i UI, roster | Avtal |
| **Klasstillhörighet** | SDS eller manuell | JA | Roster management, behörighetsgruppering | Avtal |
| **Lärare-elevkoppling** | SDS eller manuell | JA | Behörighetskontroll (vem får se vad) | Avtal |
| **Profilbild** | Google Workspace (användaruppladdad) | JA (om användaren laddat upp) | Visuell identifiering | Samtycke |
| **person_id** | SDS CSV-import (valfritt fält) | OKÄNT | Matchning mot SIS för grade export | Avtal |

**Källor:**
- [Introduction to importing rosters](https://developers.google.com/classroom/tutorials/import-rosters)
- [Google Classroom API](https://developers.google.com/workspace/classroom/reference/rest)

### 3.3 Person_id och personnummer - KLARLÄGGNING

**FRÅGA från uppdragsbeskrivning:** Används personnummer som person_id i Google Classroom?

**SVAR: NEJ - Bekräftat**

**Teknisk kedja:**
1. Personnummer finns i BER/LISA (källsystem)
2. Personnummer stannar i IPAK (aggregeringslager)
3. IPAK genererar UID (unikt ID utan personnummer)
4. UID synkas till AD som `employeeId` eller custom attribute
5. AD → GCDS → Google Workspace (EJ personnummer)
6. Google Classroom använder Google Workspace email som primär identifierare
7. Om person_id används i Classroom roster → det är UID från IPAK, INTE personnummer

**Bekräftande källor:**
- Rad 4, SPV-flödestabell: "IPAK → AD: UID, namn, e-post, gruppmedlemskap | EJ personnummer"
- Rad 322, DPIA: "Personnummer överförs INTE till tredjepartsleverantörer (Apple, Google, Microsoft)"
- Rad 551-608, DPIA: Personnummerspärr-diagram visar att personnummer stannar i IPAK

### 3.4 Classroom API - Tredjepartsåtkomst

**Risk:** Lärare och administratörer kan auktorisera tredjepartsappar som får API-åtkomst till Classroom-data

**API-scopes som exponerar personuppgifter:**

| Scope | Data som exponeras | Risk | Kontrollmekanism |
|-------|-------------------|------|------------------|
| `classroom.rosters.readonly` | E-post, namn, klasstillhörighet | MEDEL | Admin Console API controls |
| `classroom.profile.emails` | E-postadresser | MEDEL | Admin Console API controls |
| `classroom.profile.photos` | Profilbilder | LÅG | Admin Console API controls |
| `classroom.courses.readonly` | Kursnamn, kursmedlemmar | LÅG-MEDEL | Admin Console API controls |
| `classroom.coursework.students` | Uppgifter, betyg (känslig skoldata) | **HÖG** | Admin Console API controls |

**Dataskyddsmekanism:**
- Admin Console → Security → API controls → Manage third-party app access
- Administratörer kan:
  - Blockera alla tredjepartsappar (restriktivt)
  - Allowlist endast godkända appar (rekommenderat)
  - Tillåta alla appar (RISK)

**KRITISK FRÅGA 4:** Vilka tredjepartsappar har tillåtelse till Classroom API i Stockholm stad?
**Verifiering:** Admin Console → Security → API controls → Apps that can access Google Workspace APIs

**REKOMMENDATION 4:**
- Granska alla tredjepartsappar med Classroom-åtkomst
- Implementera allowlist-policy (endast godkända utbildningsappar)
- Dokumentera varje apps personuppgiftshantering i DPIA

**Källa:**
- [Classroom API overview](https://support.google.com/edu/classroom/answer/6253304?hl=en)

---

## 4. Google Admin Console - Admin-åtkomst och Audit Logs

### 4.1 Administratörsroller och personuppgiftsåtkomst

**Super Admin** (högsta behörighet):

| Datakategori | Exempel | Åtkomstnivå | RBAC-kontroll? |
|--------------|---------|-------------|----------------|
| **Användardata** | Namn, e-post, OU, licenser, lösenordsåterställning | FULL | NEJ (Super Admin har full åtkomst) |
| **Enhetsdata** | Serienummer, MAC, enrollment-status, policies | FULL | NEJ |
| **Aktivitetsloggar** | Login events, fildelningar, Gmail-aktivitet | FULL | NEJ |
| **Drive-innehåll** | Filnamn, delningar, INTE filinnehåll utan user consent | BEGRÄNSAD | JA (kräver explicit action) |
| **Gmail-innehåll** | INTE åtkomst till e-postinnehåll utan särskild funktion | BEGRÄNSAD | JA (kräver Content Compliance setup) |

**Delegerade admin-roller (bättre än Super Admin):**

| Roll | Åtkomst | Användningsfall | Personuppgiftsexponering |
|------|---------|----------------|-------------------------|
| **User Management Admin** | Skapa/ta bort användare, lösenordsåterställning | HR, IT-support | MEDEL (namn, e-post) |
| **Groups Admin** | Hantera grupper, gruppmedlemskap | IT-support, lärare | LÅG-MEDEL (gruppmedlemskap) |
| **Device Management Admin** | Hantera Chromebooks, enrollment, policies | IT-drift | LÅG (enhetsdata, EJ personlig användning) |
| **Services Admin** | Aktivera/inaktivera Google-tjänster | IT-arkitekt | LÅG (inga personuppgifter) |
| **Reports Reader** | Läs audit logs, reports | Säkerhet, compliance | MEDEL-HÖG (beroende på loggtyp) |

**RÖDFLAGG: För många Super Admins ökar exponeringsyta**

**KRITISK FRÅGA 5:** Hur många Super Admins finns i Stockholm stads Google Workspace?
**Verifiering:** Admin Console → Security → Admin roles → Super Admin → Members
**REKOMMENDATION 5:** Max 2-3 Super Admins (endast för break-glass-scenarion), övriga använder delegerade roller

### 4.2 Audit Logs - Personuppgiftsexponering

**Loggtyper och retention:**

| Loggtyp | Personuppgifter loggade | Default Retention | Max Retention | GDPR-relevans |
|---------|------------------------|-------------------|---------------|---------------|
| **Admin Audit** | Admin-namn, ändrad användare, tidsstämpel, IP-adress | 6 månader | 400 dagar (exporterad till Cloud Logging) | MEDEL |
| **Login Audit** | Användarnamn, IP-adress, login-status, enhet, location (land/stad) | 6 månader | 10 år (om exporterad) | **HÖG** |
| **Drive Audit** | Användarnamn, filnamn, delad-med-vem, tidsstämpel, visibility change | 6 månader | 10 år | **HÖG** |
| **Gmail Audit** | Avsändare, mottagare, subject (valfritt), tidsstämpel, spam reports | 6 månader | 10 år | **HÖG** |
| **OAuth Token Audit** | Användarnamn, app-namn, scope, tidsstämpel, revoked tokens | 6 månader | 10 år | MEDEL |
| **Groups Audit** | Användare, grupp, add/remove actions, tidsstämpel | 6 månader | 10 år | LÅG-MEDEL |

**KRITISK OBSERVATION: IP-adresser är personuppgifter enligt GDPR**

**Källa:**
- [Admin log events](https://support.google.com/a/answer/4579579?hl=en)
- [Audit logs for Google Workspace](https://docs.cloud.google.com/logging/docs/audit/gsuite-audit-logging)

**IP-adresser i Login Audit:**
- Loggas automatiskt vid varje login-försök
- Kan användas för geo-location (land, stad)
- Kombination IP + tidsstämpel + användarnamn = stark identifiering
- GDPR Art. 4.1: "online identifiers" är personuppgifter

**KRITISK FRÅGA 6:** Vilken audit log retention har Stockholm stad konfigurerat?
**Verifiering:**
- Admin Console → Reporting → Audit → (kontrollera om logs exporteras till Cloud Logging)
- Om Cloud Logging används: Cloud Console → Logging → Log Storage → Retention settings

**REKOMMENDATION 6:** Minska retention till 12 månader (eller minimum enligt svensk lag för skolverksamhet)
**Dataminimering:** Ju längre retention, desto större GDPR-risk vid dataintrång

### 4.3 Google Cloud Logging - Extended Retention

**Om Stockholm stad använder Cloud Logging (valfritt):**

**Retention-alternativ:**
- **_Default logs bucket:** 1-3650 dagar (konfigurerbart)
- **_Required logs bucket:** 400 dagar (Admin Activity logs)
- **Custom buckets:** Flexibel retention

**Risk med förlängd retention:**
- Login logs med IP-adresser i 10 år = överdriven lagring (Art. 5.1.e GDPR - storage limitation)
- Ökad risk vid dataintrång
- Svårare att hantera GDPR radera-begäran

**Källa:**
- [View and manage audit logs for Google Workspace](https://docs.cloud.google.com/logging/docs/audit/configure-gsuite-audit-logs)

---

## 5. Google Data Processing Agreement (DPA) och Datalagring

### 5.1 Geografisk datalagring - EU Data Residency

**Google Workspace Data Regions:**

| Region Option | Datalagring | Omfattar | Kostnad |
|---------------|-------------|----------|---------|
| **No preference** (default) | USA eller EU (Google väljer) | Core services | Inkluderat |
| **United States** | USA (multiregion) | Core services | Inkluderat |
| **European Union** | EU-regioner (Ireland, Belgium, Finland, Netherlands) | Core services | Kräver Enterprise Plus eller Frontline Plus |

**Core services som omfattas av Data Regions:**
- Gmail
- Google Drive
- Google Calendar
- Google Docs, Sheets, Slides
- Google Classroom
- Google Meet (inspelningar)
- Google Vault (arkiv)

**Services som INTE omfattas av Data Regions:**
- Google Admin Console (administration, EJ data storage)
- Google Groups for Business (metadata kan lagras globalt)
- Chrome Enterprise (device telemetry kan processas globalt)

**KRITISK FRÅGA 7:** Har Stockholm stad aktiverat EU Data Residency för Google Workspace?
**Verifiering:** Admin Console → Account → Data residency → Primary data location
**REKOMMENDATION 7:** Om EJ aktiverad → AKTIVERA OMEDELBART (kräver Enterprise Plus-licens)

**Källa:**
- [Choose a geographic location for your data](https://support.google.com/a/answer/14310028?hl=en)
- [Control over data location with Google Workspace](https://workspace.google.com/products/admin/data-regions/)

### 5.2 Data Processing Agreement (DPA)

**Google Workspace for Education DPA:**

**Avtalstyp:** Cloud Data Processing Addendum (CDPA)
**Ersätter:** Tidigare "Data Processing Amendment" (DPA)
**Omfattar:** Customer Personal Data (data som kund laddar upp till Workspace)
**Google's roll:** Personuppgiftsbiträde (PuB)

**Vad CDPA omfattar:**
- Användardata (namn, e-post, profilbilder)
- Innehåll (Gmail, Drive, Docs)
- Classroom-data (uppgifter, betyg, inlämningar)

**Vad CDPA INTE automatiskt omfattar:**
- **Service Data:** Metadata som Google samlar för drift (telemetri, diagnostik, support tickets)
- **Support tickets:** Innehåll i support-ärenden
- **Telemetri:** Chrome Enterprise device telemetry

**KRITISK FRÅGA 8:** Har Stockholm stad accepterat CDPA i Admin Console?
**Verifiering:** Admin Console → Security → Privacy → Data Processing Amendment
**REKOMMENDATION 8:** Om ej accepterad → ACCEPTERA OMEDELBART

**Källa:**
- [Privacy compliance and records for Google Workspace](https://support.google.com/a/answer/2888485?hl=en)

### 5.3 Service Data Addendum - KRITISK LUCKA

**Problem:** CDPA omfattar INTE Service Data (metadata, telemetri)

**Service Data inkluderar:**
- Chrome Enterprise device telemetry
- Google Admin Console audit logs
- Support ticket-innehåll
- Diagnostikdata från Workspace-appar

**Om Service Data Addendum INTE är tecknat:**
- Google är INTE PuB för Service Data
- Google kan använda Service Data för egna ändamål (enligt Workspace-villkoren)
- GDPR-compliance kan ifrågasättas

**Lösning: Google Workspace for Education Service Data Addendum**

**Avtalstyp:** Tilläggsavtal till CDPA
**Syfte:** Gör Google till PuB även för Service Data
**Krav:**
1. CDPA måste vara accepterad först
2. Supported editions: Education Plus eller Teaching and Learning Upgrade

**KRITISK FRÅGA 9:** Har Stockholm stad tecknat Service Data Addendum?
**Verifiering:** Admin Console → Security → Privacy → Additional terms
**REKOMMENDATION 9:** Om EJ tecknat → TECKNA OMEDELBART (kritisk för full GDPR-compliance)

**Källa:**
- [Optional Service Data Addendum for Google Workspace for Education](https://support.google.com/a/answer/13865350?hl=en)

### 5.4 Tredjelandsöverföringar - USA

**Juridisk grund för tredjelandsöverföring:**

| Mekanism | Status | Omfattar | Risk |
|----------|--------|----------|------|
| **Standard Contractual Clauses (SCC)** | ✅ Aktivt | Alla Workspace-tjänster | LÅG-MEDEL (om EU Data Residency aktiverad) |
| **EU-U.S. Data Privacy Framework (DPF)** | ❌ Gäller EJ Workspace for Education | - | - |
| **Binding Corporate Rules (BCR)** | ❌ Används ej av Google | - | - |

**USA-exponering trots EU Data Residency:**

| Scenario | USA-åtkomst? | Skyddsåtgärd | Risk |
|----------|-------------|--------------|------|
| **Normal drift** | NEJ (data lagras i EU) | EU Data Residency | LÅG |
| **Support-ärenden** | JA (via VPN, loggad) | SCC, kryptering, access logs | MEDEL |
| **Bugfixar/diagnostik** | JA (begränsad, vid bugfixar) | SCC, pseudonymisering | MEDEL |
| **Subprocessors** | Varierar (se subprocessor-lista) | SCC per subprocessor | MEDEL |
| **USA FISA/CLOUD Act** | Teoretiskt möjlig (kontroversiell) | SCC, kryptering, juridisk granskning | MEDEL-HÖG (politisk risk) |

**Subprocessors:**
Google använder subprocessors för infrastruktur (t.ex. datacenter-drift, nätverk)
**KRITISK FRÅGA 10:** Har Stockholm stad granskat Google's subprocessor-lista?
**Verifiering:** Hämta subprocessor-lista från Google (uppdateras kontinuerligt)
**REKOMMENDATION 10:** Inkludera subprocessor-risker i DPIA, granska årligen

**Källa:**
- [GDPR and Google Cloud](https://cloud.google.com/privacy/gdpr)
- [Cloud Data Processing Addendum](https://cloud.google.com/terms/data-processing-addendum)

---

## 6. Integration Landscape Map - Google Workspace

```mermaid
graph TD
    subgraph KÄLLDATA["KÄLLDATA - On-prem EU"]
        BER["BER
        elev-ID, namn,
        klass, skola"]
        LISA["LISA
        personal-ID, namn,
        anställningsform"]
    end

    subgraph AGGREGERING["IPAK - Privacy Hotspot"]
        IPAK["IPAK
        ─────────────────
        Personnummer STANNAR här
        UID genereras
        ─────────────────
        AES-256, RBAC, MFA"]
    end

    subgraph IDENTITET["IDENTITET - On-prem EU"]
        AD["Active Directory
        ─────────────────
        sAMAccountName, UPN
        displayName, mail
        department, title
        employeeId
        ─────────────────
        EJ personnummer"]
    end

    subgraph GCDS_SYNC["GCDS-SYNKRONISERING"]
        GCDS["Google Cloud Directory Sync
        ─────────────────
        SYNKAR:
        • givenName → Given Name
        • sn → Family Name
        • mail/UPN → Primary Email
        • department → Organization
        • title → Job Title
        ─────────────────
        SYNKAR EJ:
        • personnummer
        • sAMAccountName
        ─────────────────
        Envägs: AD → Google
        Frekvens: 1h (default)"]
    end

    subgraph GOOGLE_EU["GOOGLE WORKSPACE - EU (om Data Residency aktiverad)"]
        GWS["Google Workspace for Education
        ─────────────────
        ANVÄNDARDATA:
        • användarnamn, e-post
        • namn (för/efter)
        • organisationsenhet (OU)
        • licenser
        ─────────────────
        INNEHÅLL:
        • Gmail, Drive, Docs
        • Classroom-data
        • Kalender
        ─────────────────
        PuB: Google (CDPA)
        Lagring: EU (om aktiverad)"]

        AdminConsole["Google Admin Console
        ─────────────────
        ADMINISTRATIONSGRÄNSSNITT
        • Användarhantering
        • Policy-konfiguration
        • Audit logs
        ─────────────────
        AUDIT LOGS:
        • Login (IP, tidsstämpel)
        • Drive (filnamn, delningar)
        • Admin-ändringar
        ─────────────────
        Retention: 6 mån - 10 år"]

        Classroom["Google Classroom
        ─────────────────
        ROSTER:
        • E-post, namn
        • Klasstillhörighet
        • Lärare-elevkoppling
        ─────────────────
        API-åtkomst: Kontrollerad
        Tredjepartsappar: Risk"]
    end

    subgraph CHROME_MDM["CHROME ENTERPRISE - Enhetshantering"]
        ChromeEdu["Chrome Education Upgrade
        ─────────────────
        ENHETSDATA:
        • Device ID, serienummer
        • MAC-adress
        • OS-version
        • Enrollment-status
        ─────────────────
        TELEMETRI (om aktiverad):
        • Battery health
        • Disk capacity
        • Network diagnostics
        ─────────────────
        ANVÄNDARKOPPLING:
        • E-post (från Workspace)
        ─────────────────
        PuB: Google (CDPA)"]

        Chromebooks["Chromebook-enheter
        ─────────────────
        Login: Workspace-konto
        ─────────────────
        POTENTIELL DATA:
        • Browsing history (om aktiverad)
        • Extensions
        • Location (om aktiverad)"]
    end

    subgraph USA["TREDJELANDSÅTKOMST - USA"]
        Support["Google Support
        ─────────────────
        Åtkomst vid support-ärenden
        ─────────────────
        Juridisk grund: SCC
        Loggning: JA
        Kryptering: TLS"]

        Subproc["Subprocessors
        ─────────────────
        Infrastruktur, nätverk
        ─────────────────
        Juridisk grund: SCC
        Lista: google.com/subprocessors"]
    end

    BER --> IPAK
    LISA --> IPAK
    IPAK -->|"UID, namn, e-post
    EJ personnummer"| AD

    AD -->|"GCDS sync
    1h interval
    Envägs"| GCDS

    GCDS -->|"givenName, sn,
    mail, dept, title"| GWS

    GWS --> AdminConsole
    GWS --> Classroom
    GWS -->|"SAML/OIDC
    autentisering"| Chromebooks

    Chromebooks -->|"Enrollment,
    telemetri"| ChromeEdu

    ChromeEdu --> AdminConsole

    AdminConsole -.->|"Support-ärenden
    (SCC-skyddad)"| Support

    GWS -.->|"Infrastruktur
    (SCC-skyddad)"| Subproc

    classDef hotspot fill:#ffcdd2,stroke:#c62828,stroke-width:3px
    classDef onprem fill:#c8e6c9,stroke:#2e7d32,stroke-width:2px
    classDef eu fill:#bbdefb,stroke:#1565c0,stroke-width:2px
    classDef usa fill:#ffebee,stroke:#c62828,stroke-width:2px
    classDef sync fill:#fff9c4,stroke:#f57f17,stroke-width:2px

    class IPAK hotspot
    class BER,LISA,AD onprem
    class GWS,AdminConsole,Classroom,ChromeEdu,Chromebooks eu
    class Support,Subproc usa
    class GCDS sync
```

---

## 7. Identifierade Risker

| Risk-ID | Riskkategori | Beskrivning | Sannolikhet | Påverkan | Risk | Minimering |
|---------|--------------|-------------|-------------|----------|------|------------|
| **G-R1** | Datalagring | EU Data Residency INTE aktiverad → data i USA | MEDEL | HÖG | **HÖG** | Aktivera EU Data Residency |
| **G-R2** | Audit logs | IP-adresser loggas i 6-10 år → överdriven retention | HÖG | MEDEL | **HÖG** | Minska retention till 12 mån |
| **G-R3** | Webbläsardata | Remote Commands kan samla browsing history | LÅG | **HÖG** | **MEDEL** | Verifiera inaktiverad |
| **G-R4** | Telemetri | Chrome Telemetry API samlar onödig data | MEDEL | MEDEL | **MEDEL** | Inaktivera om ej använd |
| **G-R5** | Admin-åtkomst | För många Super Admins → överexponering | MEDEL | HÖG | **HÖG** | Delegera till specifika roller |
| **G-R6** | Tredjepartsappar | Classroom API-åtkomst för tredjepartsappar okontrollerad | MEDEL | MEDEL | **MEDEL** | Granska och begränsa appar |
| **G-R7** | Service Data | Service Data Addendum INTE tecknat → Google EJ PuB för metadata | HÖG | HÖG | **HÖG** | Teckna Service Data Addendum |
| **G-R8** | GCDS-attribut | Onödiga attribut synkas (department, title) | HÖG | LÅG | **MEDEL** | Filtrera bort icke-nödvändiga attribut |
| **G-R9** | Location Services | GPS-spårning kan vara aktiverad på Chromebooks | LÅG | **HÖG** | **MEDEL** | Verifiera inaktiverad via policy |
| **G-R10** | Support-åtkomst | USA-baserad support får åtkomst till EU-data vid ärenden | MEDEL | MEDEL | **MEDEL** | Begränsa support-åtkomst i DPA |

### Riskmatris

```
      PÅVERKAN
        │
    HÖG │  G-R1 ■   G-R5 ■   G-R7 ■
        │  G-R2 ■   G-R3 ▲   G-R9 ▲
        │
  MEDEL │  G-R4 ▲   G-R6 ▲   G-R10 ▲
        │  G-R8 ▲
        │
    LÅG │
        │
        └─────────────────────────────
          LÅG    MEDEL    HÖG
                SANNOLIKHET

■ = HÖG RISK (4 st)
▲ = MEDEL RISK (6 st)
```

---

## 8. Dataminimering-rekommendationer

### PRIORITET 1 - KRITISKA ÅTGÄRDER (Implementera inom 30 dagar)

#### R1: Verifiera och aktivera EU Data Residency
**Risk:** G-R1 (HÖG)
**Teknisk verifiering:**
```
Admin Console → Account → Data residency → Primary data location
```
**Om "No preference" eller "United States":**
→ Ändra till "European Union"
→ Kräver Enterprise Plus eller Frontline Plus-licens
→ Data migreras inom 30 dagar efter ändring

**Juridisk grund:** GDPR Art. 44-46 (tredjelandsöverföring)

---

#### R2: Teckna Service Data Addendum
**Risk:** G-R7 (HÖG)
**Avtal:** Google Workspace for Education Service Data Addendum
**Syfte:** Gör Google till PuB även för metadata och telemetri
**Verifiering:**
```
Admin Console → Security → Privacy → Additional terms
```
**Om ej tecknat:**
→ Kontakta Google Workspace-ansvarig eller Google-återförsäljare
→ Acceptera addendum i Admin Console

---

#### R3: Minska audit log retention
**Risk:** G-R2 (HÖG)
**Nuvarande:** Okänd (default 6 månader eller förlängd?)
**Rekommenderad:** 12 månader (eller minimum enligt svensk skollag)
**Teknisk implementation:**
```
Admin Console → Reporting → Audit → BigQuery export (if used)
Cloud Console → Logging → Log Storage → Retention settings
```
**Åtgärd:**
→ Om retention > 12 månader → Minska till 12 månader
→ Motivering: Dataminimering (GDPR Art. 5.1.e - storage limitation)

---

#### R4: Verifiera Remote Commands (browsing history) är inaktiverad
**Risk:** G-R3 (MEDEL)
**Policy:** Chrome Enterprise policy `EnableRemoteCommands`
**Verifiering:**
```
Admin Console → Devices → Chrome → Settings → Device settings → Remote commands
```
**Om aktiverad:**
→ INAKTIVERA omedelbart (om inte absolut nödvändig för säkerhetsincidenter)
→ Om måste vara aktiverad: Begränsa till specifik OU + dokumentera i DPIA + informera användare

---

### PRIORITET 2 - HÖGA ÅTGÄRDER (Implementera inom 60 dagar)

#### R5: Filtrera GCDS-attribut
**Risk:** G-R8 (MEDEL)
**Nuvarande sync:** namn, e-post, alias, department, title
**Rekommendation:** Ta bort `department`, `title` om inte aktivt används
**Implementation:**
```
GCDS Configuration Manager → User Accounts → Additional User Attributes
→ Unmappa: department, title
→ Testa i test-OU
→ Kör full sync
```
**Verifiering:** Kontrollera i Google Admin Console att attribut försvinner för nya synkroniseringar

---

#### R6: Granska Super Admin-roller
**Risk:** G-R5 (HÖG)
**Inventera:**
```
Admin Console → Security → Admin roles → Super Admin → Members
```
**Rekommendation:** Max 2-3 Super Admins, övriga använder delegerade roller
**Delegerade roller:**
- User Management Admin (HR, IT-support)
- Device Management Admin (IT-drift)
- Reports Reader (Säkerhet, compliance)

**Åtgärd:**
→ Identifiera alla nuvarande Super Admins
→ Granska vilka behöver full åtkomst (troligen endast IT-chef + break-glass-konto)
→ Nedgradera övriga till delegerade roller

---

#### R7: Inaktivera Chrome Telemetry API (om ej använd)
**Risk:** G-R4 (MEDEL)
**Verifiering:**
```
Admin Console → Devices → Chrome → Settings → User & Device Reporting
→ Kontrollera: Chrome Management Telemetry API
```
**Om telemetri EJ används för diagnostik:**
→ Inaktivera telemetri
→ Påverkan: Minskar datainsamling om batteri, disk, nätverk
→ Ingen påverkan på grundläggande MDM-funktioner

---

#### R8: Begränsa Classroom API tredjepartsåtkomst
**Risk:** G-R6 (MEDEL)
**Policy:**
```
Admin Console → Security → API controls → Manage third-party app access
→ Ändra från "Allow users to access any app" till "Only allow access to specific apps"
```
**Rekommendation:** Endast tillåt godkända utbildningsappar
**Granska:** Vilka appar har `classroom.rosters.readonly` eller `classroom.coursework.students` scope?

**Åtgärd:**
→ Inventera nuvarande tredjepartsappar
→ Granska varje apps personuppgiftshantering
→ Skapa allowlist med endast godkända appar
→ Dokumentera varje app i DPIA

---

### PRIORITET 3 - MEDEL ÅTGÄRDER (Implementera inom 90 dagar)

#### R9: Verifiera Location Services inaktiverad
**Risk:** G-R9 (MEDEL)
**Policy:** Chrome Enterprise policy `DefaultGeolocationSetting`
**Verifiering:**
```
Admin Console → Devices → Chrome → Settings → User & browser settings → Content → Location
```
**Rekommendation:** Sätt till "Block" eller "Ask" (inte "Allow")
**Motivering:** GPS-spårning är högkänslig personuppgift, särskilt för barn

---

#### R10: Implementera GCDS-loggning och monitoring
**Risk:** Upptäcka misslyckade sync eller överdriven sync-frekvens
**Verktyg:** GCDS-egna loggar + Google Admin Audit logs
**Alert:** Om GCDS körs mer än 1 gång/timme (onödig dataduplering)

**Implementation:**
→ GCDS Configuration Manager → Notifications → Email alerts on sync failure
→ Admin Console → Reporting → Audit → Admin log events → Filtrera på "Directory Sync"

---

#### R11: Dokumentera subprocessors
**Risk:** G-R10 (MEDEL)
**Hämta:** Google Workspace subprocessor-lista (uppdateras kontinuerligt)
**Granska:** Vilka subprocessors har åtkomst till student-data?
**DPIA:** Inkludera subprocessor-risker i DPIA

**Åtgärd:**
→ Ladda ner subprocessor-lista från Google
→ Identifiera vilka som har åtkomst till utbildningsdata
→ Granska varje subprocessors geografiska plats
→ Dokumentera i DPIA under "Underbiträden"

---

#### R12: Genomför Admin Console-behörighetsgranskning
**Risk:** Least privilege-princip
**Kvartalsvis granskning:** Vilka admins har vilka behörigheter?
**Princip:** Ingen ska ha mer behörighet än nödvändigt

**Implementation:**
→ Skapa checklista för kvartalsvis granskning
→ Admin Console → Security → Admin roles → Review all roles
→ Ta bort outnyttjade admin-konton
→ Verifiera att delegerade roller används korrekt

---

## 9. GCDS Attributmappning - Fullständig teknisk specifikation

### 9.1 Synkade attribut (nuvarande konfiguration enligt DPIA)

| # | AD Source Attribute | Google Target Attribute | Data Type | Required | Synkas nu? | Recommendation |
|---|---------------------|-------------------------|-----------|----------|------------|----------------|
| 1 | `givenName` | `Given Name` | String | JA | ✅ JA | Behåll (nödvändig) |
| 2 | `sn` (surname) | `Family Name` | String | JA | ✅ JA | Behåll (nödvändig) |
| 3 | `mail` eller `userPrincipalName` | `Primary Email` | Email | JA | ✅ JA | Behåll (nödvändig) |
| 4 | `displayName` | `Full Name` (implicit) | String | NEJ | ✅ JA | Behåll (användarvänligt) |
| 5 | `department` | `Organization` | String | NEJ | ✅ JA | **TA BORT om ej använd** |
| 6 | `title` | `Job Title` | String | NEJ | ✅ JA | **TA BORT om ej använd** |
| 7 | `proxyAddresses` | `Aliases` | Multi-value | NEJ | ✅ JA (alias) | Behåll (e-post-alias) |
| 8 | `employeeId` | Custom attribute (valfritt) | String | NEJ | ❓ OKÄNT | **VERIFIERA - TA BORT** |
| 9 | `telephoneNumber` | `Phone Number` | String | NEJ | ❓ OKÄNT | **VERIFIERA - TA BORT** |
| 10 | `manager` | Custom attribute (valfritt) | String | NEJ | ❓ OKÄNT | **VERIFIERA - TA BORT** |

### 9.2 Attribut som INTE synkas (bekräftat)

| AD Attribute | Varför EJ synkad | GDPR-perspektiv |
|--------------|------------------|-----------------|
| `personnummer` (custom attribute) | Filtreras i IPAK, når aldrig AD | ✅ KORREKT (högkänslig PU) |
| `sAMAccountName` | Används endast internt i AD | ✅ KORREKT (teknisk data) |
| `memberOf` (grupper) | Grupper synkas separat | ✅ KORREKT (gruppdata hanteras separat i GCDS) |
| `accountExpires` | Inaktivering hanteras via `accountEnabled` | ✅ KORREKT |
| `homeDirectory` | On-prem-data, ej relevant för Google | ✅ KORREKT |
| `userPassword` | Lösenord synkas ALDRIG | ✅ KORREKT (säkerhetsskäl) |

### 9.3 Custom attributes - Riskkategori

**KRITISK KONTROLLPUNKT:** Verifiera att inga custom attributes innehållande personnummer eller känsliga data synkas

**Verifiering:**
```
GCDS Configuration Manager → User Accounts → Additional User Attributes → Custom schemas
```

**Om custom attributes används:**
→ Dokumentera VARJE custom attribute i DPIA
→ Granska om custom attribute innehåller känsliga personuppgifter
→ Ta bort om inte nödvändigt

---

## 10. Chrome Enterprise Data Collection - Detaljerad specifikation

### 10.1 Data Collection Matrix

| Data Category | Collected Data | Collection Method | Storage Location | Retention | GDPR Basis | Can be Disabled? |
|---------------|----------------|-------------------|------------------|-----------|------------|------------------|
| **Device Identity** | Device ID, Serial #, MAC | Enrollment API | Google Cloud (EU if configured) | Device lifetime | Legitimate Interest (IT security) | ❌ NEJ (required) |
| **Hardware Info** | Model, CPU, RAM, Disk | Device Policy API | Google Cloud | Device lifetime | Legitimate Interest | ❌ NEJ |
| **OS Version** | ChromeOS version, channel | Device Policy API | Google Cloud | Device lifetime | Legitimate Interest | ❌ NEJ |
| **Network Info** | IP address, signal strength, connected SSIDs | Telemetry API | Google Cloud | 18 months | Legitimate Interest | ⚠️ DELVIS (IP kan maskeras) |
| **User Binding** | Email, username | SAML/OIDC auth | Google Cloud | User lifetime | Contract (education) | ❌ NEJ (required) |
| **Policy Status** | Compliance status, applied policies | Policy API | Google Cloud | 18 months | Legitimate Interest | ❌ NEJ |
| **Extensions** | Installed extensions list, versions | Extension API | Google Cloud | 18 months | Legitimate Interest (security) | ❌ NEJ (security monitoring) |
| **Apps** | Installed apps inventory | Apps API | Google Cloud | 18 months | Legitimate Interest | ✅ JA (via policy) |
| **Battery Health** | Battery cycles, capacity, health % | Telemetry API (optional) | Google Cloud | 18 months | Legitimate Interest | ✅ JA (disable Telemetry) |
| **Disk Health** | Disk SMART data, free space | Telemetry API (optional) | Google Cloud | 18 months | Legitimate Interest | ✅ JA |
| **Thermal State** | CPU temp, fan speed | Telemetry API (optional) | Google Cloud | 18 months | Legitimate Interest | ✅ JA |
| **Remote Logs** | Crash logs (PII-filtered automatically) | Remote Log Collection (optional) | Google Cloud | 90 days | Legitimate Interest | ✅ JA |
| **Browsing History** | URLs visited, page titles | Remote Commands (optional) | Google Cloud | Varies | **⚠️ REQUIRES EXPLICIT CONSENT** | ✅ JA (**DISABLE**) |
| **Location (GPS)** | Geolocation coordinates, location history | Location API (optional) | Google Cloud | Varies | **⚠️ REQUIRES EXPLICIT CONSENT** | ✅ JA (**DISABLE**) |

### 10.2 Policies för datainsamling

**REKOMMENDERADE POLICY-INSTÄLLNINGAR:**

| Policy Name | Recommended Value | Rationale | Verify Status |
|-------------|-------------------|-----------|---------------|
| `ReportDeviceVersionInfo` | Enabled | Nödvändig för OS-uppdateringshantering | ❓ |
| `ReportDeviceHardwareStatus` | Enabled | Nödvändig för hårdvaruunderhåll | ❓ |
| `ReportDeviceNetworkInterfaces` | Enabled | Nödvändig för nätverksdiagnostik | ❓ |
| `ReportDeviceUsers` | Enabled | Nödvändig för användarkoppling | ❓ |
| `ReportDeviceActivityTimes` | **Disabled** | EJ nödvändig - övervakning av användartid | ❓ **KRITISK** |
| `ReportDeviceBootMode` | Enabled | Säkerhet (developer mode detection) | ❓ |
| `ReportUploadFrequency` | 3 hours | Balans mellan aktualitet och dataminimering | ❓ |
| `DeviceMetricsReportingEnabled` | **Disabled** | EJ nödvändig - telemetri om användarbeteende | ❓ **KRITISK** |
| `DefaultGeolocationSetting` | **Block** | Förhindra GPS-spårning | ❓ **KRITISK** |
| `RemoteAccessHostAllowEnterpriseRemoteSupportConnections` | **Disabled** | Förhindra remote desktop (privacy risk) | ❓ |

---

## 11. Sammanfattning - Kritiska frågor till Stockholm stad IT-drift

### Verifierings-checklista

**MÅSTE VERIFIERAS TEKNISKT:**

| # | Fråga | Verifieringsmetod | Prioritet |
|---|-------|-------------------|-----------|
| 1 | ✅ **EU Data Residency aktiverad för Google Workspace?** | Admin Console → Account → Data residency | **P1 KRITISK** |
| 2 | ✅ **Service Data Addendum tecknat?** | Admin Console → Security → Privacy → Additional terms | **P1 KRITISK** |
| 3 | ✅ **Remote Commands (browsing history) inaktiverad?** | Admin Console → Devices → Chrome → Settings → Remote commands | **P1 KRITISK** |
| 4 | ✅ **Chrome Telemetry API aktiverad? Används aktivt?** | Admin Console → Devices → Chrome → Settings → Telemetry | **P2 HÖG** |
| 5 | ✅ **Audit log retention-policy?** | Admin Console → Reporting → BigQuery export settings | **P1 KRITISK** |
| 6 | ✅ **Vilka custom attributes synkas i GCDS?** | GCDS Configuration Manager → Additional User Attributes | **P2 HÖG** |
| 7 | ✅ **Location Services (GPS) inaktiverad?** | Admin Console → Devices → Chrome → User settings → Location | **P1 KRITISK** |
| 8 | ✅ **Antal Super Admins och deras användning?** | Admin Console → Security → Admin roles → Super Admin | **P2 HÖG** |
| 9 | ✅ **Classroom API tredjepartsåtkomst - vilka appar?** | Admin Console → Security → API controls | **P2 HÖG** |
| 10 | ✅ **GCDS sync-frekvens och loggning?** | GCDS Configuration Manager → Scheduled sync | **P3 MEDEL** |

---

## 12. Källor och referenser

### Officiella Google-källor (alla verifierade 2026-02-02)

**GCDS:**
- [About Google Cloud Directory Sync](https://support.google.com/a/answer/106368?hl=en)
- [Active Directory user account provisioning](https://cloud.google.com/architecture/identity/federating-gcp-with-active-directory-synchronizing-user-accounts)
- [Troubleshoot common GCDS issues](https://support.google.com/a/answer/3075991?hl=en)

**Chrome Enterprise:**
- [Enterprise Enrollment and data for managed devices](https://support.google.com/chrome/a/answer/13597461?hl=en)
- [Data collected by the User & Device Reporting service](https://support.google.com/chrome/a/answer/13597162?hl=en)
- [Privacy resource center - Chrome Enterprise](https://support.google.com/chrome/a/answer/16189886?hl=en)
- [Use Chrome Management Telemetry API](https://support.google.com/chrome/a/answer/11230542?hl=en)
- [Chrome Enterprise Policy List](https://chromeenterprise.google/policies/)

**Google Workspace GDPR:**
- [Privacy compliance and records](https://support.google.com/a/answer/2888485?hl=en)
- [Optional Service Data Addendum for Education](https://support.google.com/a/answer/13865350?hl=en)
- [Choose a geographic location for your data](https://support.google.com/a/answer/14310028?hl=en)
- [GDPR and Google Cloud](https://cloud.google.com/privacy/gdpr)
- [Cloud Data Processing Addendum](https://cloud.google.com/terms/data-processing-addendum)

**Audit Logs:**
- [Admin log events](https://support.google.com/a/answer/4579579?hl=en)
- [Audit logs for Google Workspace](https://docs.cloud.google.com/logging/docs/audit/gsuite-audit-logging)
- [View and manage audit logs](https://docs.cloud.google.com/logging/docs/audit/configure-gsuite-audit-logs)

**Classroom:**
- [Classroom API overview](https://support.google.com/edu/classroom/answer/6253304?hl=en)
- [Introduction to importing rosters](https://developers.google.com/classroom/tutorials/import-rosters)
- [Google Classroom API Reference](https://developers.google.com/workspace/classroom/reference/rest)

### Interna Stockholm stads-källor

- `personuppgiftsfloden_enhetsmanagering.md` v2.6
- `DPIA_Flodesscheman_Verifierade.md` v2.2
- `IT_SAKERHETSGRANSKNINGSRAPPORT.md`

### Verifieringsstatus

✅ GCDS attributmappning - Dokumenterad och verifierad mot officiell dokumentation
✅ Chrome Enterprise data collection - Dokumenterad från officiella källor
✅ EU Data Residency - Bekräftat tillgänglig som funktion (behöver verifieras om aktiverad)
⚠️ Service Data Addendum - Tillgänglig men okänt om tecknad av Stockholm stad
⚠️ Remote Commands (browsing history) - Funktion finns men okänt om aktiverad
⚠️ Chrome Telemetry API - Valfri tjänst, okänt om aktiverad
⚠️ Audit log retention - Okänt vilken retention-policy som används
⚠️ Custom GCDS attributes - Okänt vilka custom attributes som synkas

---

## 13. Nästa steg

### För IT-drift (Teknisk verifiering)

1. **Omedelbart (denna vecka):**
   - Verifiera EU Data Residency-status
   - Verifiera Service Data Addendum-status
   - Verifiera Remote Commands-status
   - Verifiera Location Services-status

2. **Inom 30 dagar:**
   - Implementera alla P1 (Prioritet 1) rekommendationer
   - Dokumentera tekniska kontroller
   - Rapportera status till GDPR-ansvarig

3. **Inom 60 dagar:**
   - Implementera alla P2 (Prioritet 2) rekommendationer
   - Granska och begränsa Super Admin-roller
   - Filtrera GCDS-attribut

### För GDPR-ansvarig (Juridisk granskning)

1. **Granska DPA-status:**
   - Verifiera att CDPA är accepterad
   - Teckna Service Data Addendum om ej tecknat
   - Granska subprocessor-lista

2. **Uppdatera DPIA:**
   - Inkludera Google Workspace-risker (G-R1 till G-R10)
   - Dokumentera dataminimering-åtgärder
   - Inkludera tredjepartsapp-lista

3. **Transfer Impact Assessment (TIA):**
   - Granska tredjelandsöverföring till USA (support, subprocessors)
   - Dokumentera kompensatoriska åtgärder (EU Data Residency, SCC)
   - Genomföra årlig TIA-uppdatering

### För Privacy Engineer (Teknisk validering)

1. **Validera implementering:**
   - Testa att personnummer INTE når Google Workspace (exempelsynkronisering)
   - Validera GCDS-exclude-regler
   - Verifiera Chrome Enterprise policies

2. **Monitoring:**
   - Implementera GCDS-loggning
   - Sätt upp alerts för audit log-avvikelser
   - Kvartalsvis behörighetsgranskning

---

**Analys slutförd:** 2026-02-02
**Analyserad av:** Multi-platform MDM-integrator
**Omfattning:** 10 risker, 12 rekommendationer, 10 kritiska frågor, 2 detaljerade dataflödesscheman
**Status:** Klar för granskning av GDPR-jurist och Privacy Engineer

---

*Dokumentslut*
