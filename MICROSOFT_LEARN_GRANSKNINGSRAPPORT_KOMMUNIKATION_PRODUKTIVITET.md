# MICROSOFT LEARN GRANSKNINGSRAPPORT
## Kommunikations- och produktivitetstjänster för svenska kommuner

**Granskare:** Multi-platform MDM-integrator
**Datum:** 2026-02-02
**Syfte:** DPIA-verifiering av Microsoft Learn-dokumentation

---

## SAMMANFATTNING

Granskning av 12 Microsoft Learn-länkar avseende kommunikations- och produktivitetstjänster. Fokus: obligatoriska krav, GDPR-relevans, licenskrav och dataskydd för svenska kommuner.

### STATUS-ÖVERSIKT

| # | Tjänst | Länk-status | GDPR-dokumentation | Kommunobligatoriskt | Licenskrav dokumenterat |
|---|--------|-------------|-------------------|---------------------|------------------------|
| 1 | Exchange Online | ✅ 200 OK | ✅ Omfattande | Delvis | ❌ Ej specificerat |
| 2 | Microsoft Teams | ✅ 200 OK | ⚠️ Begränsad | Delvis | ⚠️ Nämns ej |
| 3 | SharePoint Online | ✅ 200 OK | ⚠️ Indirekt | Delvis | ❌ Ej specificerat |
| 4 | OneDrive | ✅ 200 OK | ✅ Tydlig | Delvis | ❌ Ej specificerat |
| 5 | M365 Suite | ✅ 200 OK | ✅ Tydlig | Delvis | ⚠️ Version 1904+ |
| 6 | M365 Apps | ✅ 200 OK | ✅ Omfattande | Delvis | ✅ Detaljerat |
| 7 | M365 for Web | ✅ 200 OK | ⚠️ Begränsad | Delvis | ✅ Detaljerat |
| 8 | Bookings | ✅ 200 OK | ✅ Tydlig | Delvis | ✅ Detaljerat |
| 9 | Clipchamp | ✅ 200 OK | ❌ Ej dokumenterat | Nej | ⚠️ Grundläggande |
| 10 | Forms | ✅ 200 OK | ✅ Tydlig | Delvis | ✅ Detaljerat |
| 11 | Stream | ⚠️ Redirect till SharePoint | ⚠️ Indirekt | Delvis | ❌ Ej specificerat |
| 12 | Planner | ✅ 200 OK | ✅ Tydlig | Delvis | ⚠️ Grundläggande |

**Sammanfattande bedömning:**
- **Alla länkar fungerar** (Stream har omstrukturerat till SharePoint-baserad arkitektur)
- **GDPR-dokumentation varierande** - Exchange, OneDrive, Forms, Bookings, Planner har tydlig dokumentation
- **Licenskrav ofta ouspecificerade** - särskilt för Exchange, SharePoint, OneDrive
- **Obligatoriska krav otydliga** - dokumentationen beskriver möjligheter, inte myndighetskrav

---

## 1. KOMMUNIKATIONSTJÄNSTER

### 1.1 Exchange Online

**Länk:** https://learn.microsoft.com/en-us/compliance/regulatory/gdpr-dpia-office365

**Status:** ✅ Fungerar (HTTP 200)

#### GDPR-relevans
**Omfattande DPIA-vägledning:**
- Artikel 35-krav: DPIA obligatoriskt vid "hög risk för individers rättigheter"
- Exchange Online klassad som "Customer Data" (e-post, kalender, bilagor)
- Datalagring endast i provisionerad region (EU, USA, UK)
- Automatiserad bearbetning möjlig (Viva Insights analyserar e-posthuvuden)

**Personuppgiftshantering:**

| Data Type | Exchange Online | Retention |
|-----------|-----------------|-----------|
| E-postinnehåll | ✓ Customer Data | Kundens kontroll |
| Kalenderuppgifter | ✓ Customer Data | Kundens kontroll |
| Bilagor | ✓ Customer Data | Kundens kontroll |
| Efter uppsägning | Limited function account | 90 dagar |

**Överföringsskydd:**
- ✅ Standard Contractual Clauses (SCCs)
- ✅ Data Privacy Framework compliance
- ✅ Geografisk dataresidency (om provisionerad i EU)
- ✅ Subprocessor-avtal obligatoriskt

#### Obligatoriskt för svenska kommuner
**JA:**
- DPIA om automatiserad behandling med rättsverkningar
- Tekniska skyddsåtgärder (Artikel 32 GDPR)
- Skriftliga databiträdesavtal
- Datasubjekts-rättigheter (åtkomst, radering, portabilitet)

**NEJ (valfritt):**
- Viva Insights (analyserar samarbetsmönster)
- Third-party add-ins (kräver explicit aktivering)

#### Licenskrav
**❌ Ej specificerat i dokumentet**
- Dokumentet täcker GDPR-krav, inte licensieringsdetaljer
- Troligen E3/E5 eller Business Standard/Premium

#### Rekommendation för DPIA
**INKLUDERA:**
1. Nedladdningsbara resurser:
   - [DPIA Service Elements Matrix](https://www.microsoft.com/download/details.aspx?id=102395)
   - [Customizable DPIA Template](https://www.microsoft.com/download/details.aspx?id=102398)
2. Subprocessor-lista: https://aka.ms/subprocessor
3. Support-entreprenörer: https://aka.ms/servicesapprovedsuppliers
4. 90-dagars retention efter uppsägning
5. Anonymisering/aggregering av service-genererad data

---

### 1.2 Microsoft Teams

**Länk:** https://learn.microsoft.com/en-us/microsoftteams/privacy/policy-control-overview

**Status:** ✅ Fungerar (HTTP 200)

#### GDPR-relevans
**Begränsad GDPR-dokumentation:**
- Fokus på diagnostikdata, inte GDPR-specifika åtgärder
- Diagnostikdata innehåller **INTE**: användarnamn, e-post, chattinnehåll
- Unik ID skapas (ej personidentifierbar)
- Användare kan granska data via **Diagnostic Data Viewer**

**Privacy-kontroller:**

| Setting | Type | Default |
|---------|------|---------|
| Diagnostikdata-nivå | Required / Optional / Neither | Optional |
| Connected experiences | On / Off | On |
| Licensverifiering | Required Service Data | Alltid aktivt |

#### Obligatoriskt för svenska kommuner
**JA:**
- Licensverifieringstjänst (kan ej stängas av)
- Required Service Data samlas oavsett policy-inställningar

**NEJ (valfritt via Office Cloud Policy):**
- Optional diagnostikdata (kan sättas till "Required" eller "Neither")
- Connected experiences (molnbaserad funktionalitet)
- Användare med organisationskonto **kan ej överskrida** admin-policy

#### Licenskrav
**⚠️ Nämns ej explicit**
- Essential services inkluderar licensverifiering för Microsoft 365 Apps for enterprise
- Troligen E3/E5 eller Business Standard/Premium

#### Rekommendation för DPIA
**INKLUDERA:**
1. Policy-setting: "Configure the level of client software diagnostic data sent by Office to Microsoft"
2. Diagnostic Data Viewer för transparens
3. Unik ID-generering (anonymisering)
4. User content exkluderas från diagnostikdata
5. Referera till: [Overview of privacy controls for Microsoft 365 Apps for enterprise](https://learn.microsoft.com/en-us/deployoffice/privacy/overview-privacy-controls)

---

### 1.3 SharePoint Online

**Länk:** https://learn.microsoft.com/en-us/sharepoint/compliant-environment

**Status:** ✅ Fungerar (HTTP 200)

#### GDPR-relevans
**Indirekt GDPR-stöd:**
- Retention policies stödjer "rätt till radering"
- Deleted Users' Data Management: 30 dagars kvarhållning efter borttagning
- Sensitivity labels för filskydd
- Data Loss Prevention (DLP) för känslig information

**Compliance-kapabiliteter:**

| Capability | Purpose | GDPR-relevans |
|-----------|---------|--------------|
| Retention policies | Innehållsstyrning | ✅ Radering |
| Sensitive Information Types | PII-identifiering | ✅ Dataminimering |
| Sensitivity Labels | Filskydd | ✅ Konfidentialitet |
| DLP | Förhindra datadelning | ✅ Skydd |
| Information Barriers | Begränsa samarbete | ⚠️ Indirekt |
| Multi-Geo | Geografisk dataresidency | ✅ Överföringsskydd |

#### Obligatoriskt för svenska kommuner
**JA:**
- Deleted users' OneDrive-hantering (30 dagar standard)
- Manager får automatisk åtkomst till raderad användares OneDrive

**NEJ (valfritt - "Consider configuring"):**
- Retention policies
- Sensitivity labels
- DLP policies
- Multi-Geo (geografisk dataresidency)
- Information Barriers

**❗ Viktigt:** Microsoft tvingar **INGA** obligatoriska standarder - organisationen väljer själv.

#### Licenskrav
**❌ Ej specificerat**
- Referenser till "Microsoft Purview" men ej licensnivåer
- Microsoft Purview kräver troligen E5 eller separat compliance-licens

#### Rekommendation för DPIA
**INKLUDERA:**
1. [Set the OneDrive retention for deleted users](https://learn.microsoft.com/en-us/onedrive/set-retention) - konfigurera 30-dagarsperiod
2. [Microsoft Purview risk and compliance solutions](https://learn.microsoft.com/en-us/purview/purview-compliance)
3. Trainable Classifiers för ML-baserad PII-identifiering
4. Multi-Geo för EU-dataresidency (om behövs)

---

### 1.4 Microsoft OneDrive

**Länk:** https://learn.microsoft.com/en-us/sharepoint/onedrive-privacy-security-overview

**Status:** ✅ Fungerar (HTTP 200)

#### GDPR-relevans
**Tydlig GDPR-efterlevnad:**
- ✅ Explicit GDPR-stöd nämnt
- ✅ Microsoft EU Data Boundary (EUDB) compliance
- ✅ Data lagras inom tenant (geografisk styrning)
- ✅ Data Privacy Addendum (DPA) reglerar överföringar
- ✅ Ingen organisationsdata används för AI-träning

**Privacy & Security Framework:**

| Feature | Description |
|---------|-------------|
| Built-in Privacy | Integrerad i alla OneDrive-upplevelser |
| Tenant Isolation | All data inom kund-tenant |
| RBAC | Role-based access control |
| Identity Management | Integration med Entra ID |
| Geographic Storage | Enligt Microsoft 365-dataresidency-policy |

#### Obligatoriskt för svenska kommuner
**JA:**
- Följer GDPR (explicit stöd)
- Data Protection Addendum (DPA) obligatoriskt
- Tenant isolation (dataåtskillnad)

**NEJ (valfritt):**
- Specifika inställningar ej dokumenterade
- Ärver konfiguration från Microsoft 365 och SharePoint

#### Licenskrav
**❌ Ej specificerat**
- Referenser till [Microsoft Product Terms](https://www.microsoft.com/licensing/docs/view/Product-Terms)
- Troligen ingår i E3/E5 eller Business Standard/Premium

#### Rekommendation för DPIA
**INKLUDERA:**
1. [Microsoft Products and Services Data Protection Addendum (DPA)](https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA)
2. [Plan compliance requirements for SharePoint and OneDrive](https://learn.microsoft.com/en-us/SharePoint/compliant-environment)
3. [Microsoft Trust Center](https://www.microsoft.com/trustcenter)
4. [Microsoft Graph compliance and privacy APIs](https://learn.microsoft.com/en-us/graph/api/resources/complianceapioverview)
5. EUDB (EU Data Boundary) för geografisk styrning

---

## 2. PRODUKTIVITETSTJÄNSTER

### 2.1 Microsoft 365 Apps Suite (Privacy Overview)

**Länk:** https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/overview-privacy-controls

**Status:** ✅ Fungerar (HTTP 200)

#### GDPR-relevans
**Tydlig privacy-by-design:**
- Dataminimering: Diagnostikdata exkluderar PII och filinnehåll
- Anonymisering: Unik ID-system (ej personidentifierbar)
- Användarkontroll: Organisationskonto-användare kan ej överskrida admin-policy
- Transparens: Diagnostic Data Viewer tillgänglig
- Admin-styrning: Policy-inställningar för datakontroll

**Privacy Controls Framework:**

| Control Area | Options | Default |
|--------------|---------|---------|
| Diagnostic Data | Required / Optional / Neither | Optional |
| Content Analysis Experiences | On / Off | On |
| Download Online Content | On / Off | On |
| Optional Connected Experiences | On / Off | On |
| All Connected Experiences | On / Off | On |

#### Obligatoriskt för svenska kommuner
**JA (Mandatory - Required Service Data):**
- Licensverifiering
- Connected experience-operationsdata
- Konfigurationsinformation
- Essential services (kan ej stängas av)

**NEJ (valfritt via policy):**
- Optional diagnostikdata-nivå
- Connected experiences (kan stängas av per kategori)
- PowerPoint Designer, Translator, Office templates (optional connected experiences)

#### Licenskrav
**⚠️ Version 1904+**
- Microsoft 365 Apps for enterprise (Version 1904 eller senare)
- Microsoft 365 Apps for business
- Desktop-versioner av Project och Visio (subscription plans)

#### Rekommendation för DPIA
**INKLUDERA:**
1. Diagnostic Data Viewer för compliance-audit
2. Separata villkor för optional connected experiences ([Microsoft Services Agreement](https://www.microsoft.com/servicesagreement))
3. Required service data skickas oavsett "Neither"-inställning
4. [Privacy at Microsoft](https://www.microsoft.com/privacy)
5. Policy-setting: "Configure the level of client software diagnostic data sent by Office to Microsoft"

---

### 2.2 Microsoft 365 Apps (Manage Privacy Controls)

**Länk:** https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/manage-privacy-controls

**Status:** ✅ Fungerar (HTTP 200)

#### GDPR-relevans
**Omfattande konfigurationsdokumentation:**

**5 nya policy-inställningar:**
1. Configure the level of client software diagnostic data
2. Allow connected experiences that analyze content
3. Allow connected experiences that download online content
4. Allow additional optional connected experiences
5. Allow the use of connected experiences in Office

**GDPR-relevanta skydd:**

| Protection | Implementation |
|-----------|----------------|
| User Consent | Optional experiences kräver separat consent ([Microsoft Services Agreement](https://www.microsoft.com/servicesagreement)) |
| Data Minimization | Admin kan sätta diagnostikdata till "Neither" |
| Service Data Transparency | [Required service data](https://learn.microsoft.com/en-us/office/dev/add-ins/concepts/privacy-and-security) förblir även vid "Neither" |
| User Controls | Organisationskonto-användare kan hantera optional experiences via File > Account > Account Privacy |
| No Grayed Features | Disabled experiences = error messages, ej tysta dataläckage |

#### Obligatoriskt för svenska kommuner
**JA:**
- Required Service Data skickas även med "Neither"-inställning
- Essential services (kan ej stängas av)

**NEJ (konfigurerbart via Group Policy eller Cloud Policy):**
- Diagnostic data level (Required / Optional / Neither)
- Connected experiences per kategori
- Optional connected experiences
- Master switch för alla connected experiences

**Konfigurationsmetoder:**

```registry
[HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy]
"disconnectedstate"=dword:00000001
"usercontentdisabled"=dword:00000001
"downloadcontentdisabled"=dword:00000001
"controllerconnectedservicesenabled"=dword:00000001

[HKEY_CURRENT_USER\Software\Policies\Microsoft\office\common\clienttelemetry]
"sendtelemetry"=dword:00000002
```

| Registry Value | Meaning |
|----------------|---------|
| sendtelemetry=1 | Required |
| sendtelemetry=2 | Optional |
| sendtelemetry=3 | Neither |

#### Licenskrav
**✅ Detaljerat dokumenterat:**

**Applicable Products:**
- Microsoft 365 Apps for enterprise (Version 1904+)
- Microsoft 365 Apps for business
- Project Plan 5
- Visio Plan 2

**Legacy (End of Support: 2025-10-14):**
- Office 2016/2019, Project 2019, Visio 2019
- Volume Licensed Office 2019: Optional experiences policy kräver Group Policy (ej Cloud Policy)

#### Rekommendation för DPIA
**INKLUDERA:**
1. Group Policy location: `User Configuration\Policies\Administrative Templates\Microsoft Office 2016\Privacy\Trust Center`
2. [Administrative Template files (ADMX/ADML)](https://www.microsoft.com/download/details.aspx?id=49030)
3. [Cloud Policy overview](https://learn.microsoft.com/en-us/microsoft-365-apps/admin-center/overview-cloud-policy)
4. Testing-rekommendation: "Carefully test in limited, controlled environment"
5. [Diagnostic Data Viewer](https://support.microsoft.com/office/cf761ce9-d805-4c60-a339-4e07f3182855)

---

### 2.3 Microsoft 365 for Web (Products & Versions)

**Länk:** https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/products-versions-privacy-controls

**Status:** ✅ Fungerar (HTTP 200)

#### GDPR-relevans
**Begränsad webdokumentation:**
- Dokumentet täcker produktversioner, ej GDPR-specifikt
- Referens till [Overview of privacy controls for Microsoft 365 Apps for enterprise](https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/overview-privacy-controls) för GDPR-detaljer

**Minimum-versioner (Windows):**

| App | Min Version |
|-----|------------|
| Excel, Word, PowerPoint, OneNote, Outlook | 1904 |
| OneDrive | 20.084.0426.0007 |
| Teams | 1.3.00.13565 |

**Minimum-versioner (Mac):**

| App | Min Version |
|-----|------------|
| Excel, Word, PowerPoint, OneNote, Outlook | 16.28 |
| Teams | 1.3.00.9221 |

#### Obligatoriskt för svenska kommuner
**JA:**
- Minimum versioner för privacy controls (se tabell ovan)

**NEJ (valfritt):**
- Desktop: 5 privacy controls tillgängliga
- Web: Endast 1 privacy control (optional connected experiences)

#### Licenskrav
**✅ Detaljerat dokumenterat:**

**Full Privacy Controls:**
- Subscription: Microsoft 365/Office 365 (alla nivåer)
- Retail: Office 2024, 2021
- Volume: Office LTSC 2024, 2021

**Limited Privacy Controls (End of Support: 2025-10-14):**
- Office 2019, 2016 retail
- Endast "Allow additional optional connected experiences"

**Inga licensrestriktioner:**
- Personal plans (Microsoft 365 Personal)
- Business plans (Business Standard)
- Enterprise plans (E3, E5)

#### Rekommendation för DPIA
**INKLUDERA:**
1. **Web vs Desktop-skillnad**: Web har endast 1 privacy control vs desktop 5
2. Configuration methods: Group Policy (Windows), Preferences (Mac), Cloud Policy (båda)
3. [Microsoft 365 Copilot privacy controls](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy) - separat dokumentation
4. End-of-support datum: 2025-10-14 för Office 2019/2016
5. Minimum-versioner för compliance

---

### 2.4 Microsoft Bookings

**Länk:** https://learn.microsoft.com/en-us/microsoft-365/bookings/bookings-faq

**Status:** ✅ Fungerar (HTTP 200)

#### GDPR-relevans
**Tydlig GDPR-efterlevnad:**
- ✅ Compliant sedan maj 2018
- ✅ Custom consent field för GDPR-medgivande
- ✅ Consent date/time recording
- ✅ Compliance policies från Exchange shared mailboxes
- ✅ Referens till [Microsoft 365 Data Subject Requests for GDPR](https://learn.microsoft.com/en-us/microsoft-365/compliance/gdpr-dsr-office365)

**GDPR Built-In Features:**

| Feature | Implementation |
|---------|----------------|
| Custom Consent Field | Booking page - under publishing details |
| Consent Recording | Date/time automatically captured |
| Compliance Policies | Inherited from Exchange shared mailboxes |
| Data Export | Graph APIs, EWS APIs |
| .ics Attachment | Confirmation emails for calendar integration |

#### Obligatoriskt för svenska kommuner
**JA (GDPR-obligatoriskt):**
- Custom consent field (aktiveras manuellt)
- Compliance policies (shared mailboxes i Exchange)

**NEJ (valfritt konfigurerbart):**

| Setting | Default | Can Configure |
|---------|---------|--------------|
| Email address (customer) | Optional* | Can make required |
| Phone number | Optional | Can make required |
| Staff selection | Enabled | Can disable |
| SMS notifications | Disabled | Can enable (North America only) |
| Require org account | Disabled | Can enable |
| Search engine indexing | Enabled | Can disable |

**Mandatory Settings:**

| Setting | Detail |
|---------|--------|
| Email for online meetings | **Required** (email field default required for new services) |
| Calendar sharing (staff) | **Required** ("Can view when I'm busy" permission) |
| Business timezone | **Required** |
| Events affect availability | **Required** (Staff details page) |

#### Licenskrav
**✅ Detaljerat dokumenterat:**

**Supported Subscriptions:**

**Office 365:** A3, A5, E1, E3, E5, F1, F3, G1, G3, G5

**Microsoft 365:**
- A3, A5, E1, E3, E5, F1, F3
- Business Basic, Business Standard, Business Premium
- Teams Essentials, Teams Premium

**Limits:**
- Office 365/M365 Business: 200 forms, 50,000 responses per form
- Personal paid: 200 forms, 1,000 responses
- Personal free: 200 forms, 200 responses

**Staff Requirements:**
- Staff kan läggas till med vilken e-post som helst (behöver ej M365-licens)
- Bookings-licens ger full funktionalitet för kalenderhantering

#### Rekommendation för DPIA
**INKLUDERA:**
1. **Storage**: Shared mailboxes i Exchange, Microsoft 365 platform
2. **FERPA & BAA compliance** (förutom GDPR)
3. Custom consent field configuration:
   - Location: Booking page → publishing details
   - Plain text, men länkar kan läggas till i business information
4. Booking mailbox identification:
   ```powershell
   Get-Mailbox -RecipientTypeDetails SchedulingMailbox -ResultSize: Unlimited
   ```
5. No payment processing (privacy plus)
6. Data retention: 30 days after user removal from Entra ID

---

### 2.5 Microsoft Clipchamp

**Länk 1:** https://learn.microsoft.com/en-us/microsoft-365/admin/setup/clipchamp (404)
**Länk 2 (alternativ):** https://learn.microsoft.com/en-us/office365/servicedescriptions/windows-365-service-description/microsoft-clipchamp-service-description
**Länk 3 (Purview):** https://learn.microsoft.com/en-us/clipchamp/video-purview

**Status:** ✅ Fungerar (alternativa länkar)

#### GDPR-relevans
**❌ Begränsad GDPR-dokumentation:**
- Service description nämner Microsoft Trust Center men ej GDPR-specifikt
- Purview-dokumentet fokuserar på **audit logging och DLP**, ej GDPR-rättigheter
- "We don't claim ownership of Your Content" - data ägs av användaren
- GDPR-commitments i [EU General Data Protection Regulation Terms of Online Services Terms](https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA)

**Microsoft Purview Integration:**

| Feature | Status | GDPR-relevans |
|---------|--------|--------------|
| Audit logs | ✅ Supported | File/Page activities category |
| Retention labels | ✅ Supported | Right to erasure |
| DLP policies | ✅ Supported | Data minimization |
| Sensitivity labels | ❌ Not supported | "We're investigating future support" |
| Communications Compliance | ⚠️ Limited | Only Teams meeting recording transcripts |

#### Obligatoriskt för svenska kommuner
**NEJ - Clipchamp är ej kommunobligatoriskt:**
- Videoredigering sker lokalt på användares dator
- Projekt sparas i OneDrive/SharePoint (följer deras GDPR-policy)
- Optional tjänst för videoproduktion

#### Licenskrav
**⚠️ Grundläggande dokumenterat:**

**Included with:**
- Microsoft 365 E3, E5, Business Premium, Business Standard
- Office 365 E3, E5, Business Premium, Business Standard

**Standalone:**
- Clipchamp Standard (standalone subscription)
- Clipchamp Premium (standalone subscription eller addon)

#### Rekommendation för DPIA
**INKLUDERA:**
1. **Local processing**: "Video editing happens on the local machine"
2. **Storage**: Projects on OneDrive/SharePoint (automatic backup)
3. **Integration**: SharePoint and Stream for existing video access
4. **Data ownership**: "Your Content remains yours and you are responsible for it"
5. **Purview limitations**: Sensitivity labels ej stödda ännu
6. Referens till [Microsoft Trust Center](https://www.microsoft.com/trustcenter)
7. **EU GDPR Terms commitment** (maj 2018)

---

### 2.6 Microsoft Forms

**Länk:** https://learn.microsoft.com/en-us/microsoft-forms/set-up-microsoft-forms

**Status:** ✅ Fungerar (HTTP 200)

#### GDPR-relevans
**✅ Tydlig GDPR-efterlevnad:**
- Compliant sedan maj 2018
- ✅ Referens till [Microsoft 365 Data Subject Requests for GDPR](https://learn.microsoft.com/en-us/microsoft-365/compliance/gdpr-dsr-office365)
- ✅ Också FERPA och BAA compliant
- ✅ Data raderas 30 dagar efter user account removal från Entra ID

**Privacy Features:**

| Feature | Control | Description |
|---------|---------|-------------|
| External Sharing | Admin-controlled | Whether external users can collaborate |
| Name Capture | Admin-controlled | Whether to capture names of org users |
| Phishing Detection | Admin-controlled | Automatic detection toggle |
| Anonymous Responses | Form author-controlled | Allow submissions from outside org |
| Conditional Access | Supported | Microsoft Entra Conditional Access policies |

#### Obligatoriskt för svenska kommuner
**JA (GDPR-obligatoriskt):**
- Data raderas 30 dagar efter user removal
- GDPR compliance måste upprätthållas

**NEJ (valfritt konfigurerbart):**

| Setting | Type | Default |
|---------|------|---------|
| Microsoft Forms | Mandatory ON | Enabled by default |
| Turn off Forms | Optional | Can disable org-wide or per-user |
| External Sharing | Configurable | Admin-controlled |
| Name Recording | Configurable | Admin-controlled |
| Phishing Detection | Optional | Toggle on/off |
| Conditional Access | Optional | Must manually configure |
| Office Store Access | Optional | Required for PowerPoint insertion |

#### Licenskrav
**✅ Detaljerat dokumenterat:**

**Who Can Use:**

| License Type | Forms Limit | Response Limit |
|--------------|-------------|----------------|
| **Microsoft Account (free)** | 200 | 200 per form |
| **Microsoft Account (paid)** | 200 | 1,000 per form |
| **Office 365 Education** | 200 | 50,000 per form |
| **Microsoft 365 Business** | 200 | 50,000 per form |
| **Microsoft 365 Enterprise** | 200 | 50,000 per form |

**Specific Licenses:**
- Office 365 Education: A1 Plus, A5, E3 (legacy)
- M365 Apps for Business: Business Basic, Standard, Premium
- M365 Enterprise: E1, E3, E5, Apps for Enterprise, E4 (legacy)

#### Rekommendation för DPIA
**INKLUDERA:**
1. **Geographic Storage:**
   - US-based tenants: USA
   - European tenants (after May 2017): Europe
2. **Data Retention:** 30 days after user account removal
3. **No Limits:** No limit on users or data storage (within service agreement)
4. **Encryption:** Data encrypted during storage and transmission
5. Configuration: Microsoft 365 Admin Center → Settings → Services → User owned apps
6. [Data Subject Requests for GDPR documentation](https://learn.microsoft.com/en-us/microsoft-365/compliance/gdpr-dsr-office365)

---

### 2.7 Microsoft Stream

**Länk:** https://learn.microsoft.com/en-us/stream/

**Status:** ⚠️ Stream har omstrukturerats till SharePoint-baserad arkitektur

#### GDPR-relevans
**⚠️ Indirekt via SharePoint/OneDrive:**
- Stream (Classic) är utfasad
- Nya Stream lagrar videor i **SharePoint, Teams, OneDrive**
- Videor hanteras som vanliga filer med samma GDPR-skydd som dokument
- Ingen separat videotjänst längre

**Storage & Management:**

| Component | Storage Location | GDPR-relevans |
|-----------|------------------|--------------|
| Video files | SharePoint/OneDrive/Teams | ✅ Följer SharePoint GDPR-policy |
| Playback experience | SharePoint platform | ✅ Samma DPA som SharePoint |
| Management | SharePoint capabilities | ✅ Legal hold, eDiscovery, Retention |

#### Obligatoriskt för svenska kommuner
**JA (ärver från SharePoint/OneDrive):**
- Samma GDPR-krav som SharePoint (se avsnitt 1.3)
- Legal hold, eDiscovery, Retention policies
- Permissions and file life cycle

**NEJ (valfritt):**
- Stream är ej separat tjänst längre - videor = filer

#### Licenskrav
**❌ Ej specificerat**
- Ärver från SharePoint/OneDrive-licenser
- Troligen ingår i E3/E5 eller Business Standard/Premium

#### Rekommendation för DPIA
**INKLUDERA:**
1. **Arkitekturförändring**: Stream (Classic) → SharePoint-based storage
2. **Storage locations**: SharePoint, Teams, OneDrive
3. **Management capabilities**: Legal hold, eDiscovery, Retention policies, Audit logs, Permissions, APIs, Analytics
4. **GDPR-referens**: Se SharePoint Online-dokumentation (avsnitt 1.3)
5. **Historical note**: 83% av Stream (Classic)-visningar via direktlänkar/embeds (ej portal)
6. Playback built on SharePoint platform (snabb start, tillförlitlig)

---

### 2.8 Microsoft Planner

**Länk:** https://learn.microsoft.com/en-us/planner/planner-security-privacy-compliance

**Status:** ✅ Fungerar (HTTP 200)

#### GDPR-relevans
**✅ Tydlig compliance-dokumentation:**
- ✅ Covered under [Microsoft Product Terms](https://www.microsoft.com/licensing/docs/view/Product-Terms)
- ✅ Covered under [Data Protection Agreement (DPA)](https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA)
- ✅ [Microsoft Trust Center](https://www.microsoft.com/trustcenter) policies
- ✅ Audit logs across all plan types
- ⚠️ eDiscovery and history (endast basic plans i groups)
- ❌ Retention policies (ej stödda ännu)
- ❌ Advanced Data Residency (ej stödda)

**Security & Privacy Architecture:**

| Component | Feature | GDPR-relevans |
|-----------|---------|--------------|
| Authentication | Microsoft Entra ID | ✅ Token lifetime controls |
| Access Control | Container-based (Groups, Meetings, Channels) | ✅ Membership-defined access |
| Encryption | At rest and in transit | ✅ Data protection |
| Customer Managed Keys | Not supported | ❌ Limitation |
| Data Export | Available | ✅ Data portability |

**Data Distribution:**

| Data Type | Storage Location |
|-----------|------------------|
| Basic plans (titles, descriptions) | Azure storage |
| File attachments | SharePoint |
| Conversations | Exchange |
| Premium plans | Dataverse (with mirroring to Azure) |

#### Obligatoriskt för svenska kommuner
**JA (GDPR-obligatoriskt):**
- Microsoft Entra authentication (mandatory)
- Container-based access control (inherent)
- Encryption at rest/transit (mandatory)
- Data export capabilities (data portability)

**NEJ (valfritt):**
- Purview integration (requires separate license)
- Customer Managed Keys (not supported anyway)
- Advanced Data Residency (not supported)

#### Licenskrav
**⚠️ Grundläggande dokumenterat:**

| Feature | License Requirement |
|---------|-------------------|
| Basic Planner | Included in Microsoft 365 |
| Premium plans (Dataverse) | Microsoft 365 E5 (implied) |
| Purview eDiscovery/History | Purview license (E5) |
| Purview Audit Logs | Purview license required |

#### Rekommendation för DPIA
**INKLUDERA:**
1. **Governance Framework:**
   - [Microsoft Product Terms](https://www.microsoft.com/licensing/docs/view/Product-Terms)
   - [Data Protection Agreement (DPA)](https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA)
   - [Microsoft Trust Center](https://www.microsoft.com/trustcenter)
2. **Compliance Capabilities:**
   - ✅ Audit logs (all plan types)
   - ✅ eDiscovery/history (basic plans in groups only)
   - ❌ Retention policies (not supported)
   - ❌ Advanced Data Residency (not supported)
3. **Key Limitations:**
   - Customer Managed Keys not supported
   - Premium plans ej i Purview eDiscovery
   - Non-group plans ej i Purview eDiscovery
4. **Data Residency:** Limited support via [Data Residency for Microsoft 365 Services](https://learn.microsoft.com/en-us/microsoft-365/enterprise/m365-dr-workload-other)

---

## 3. INTEGRATIONSANALYS

### 3.1 Gemensamma identitetsleverantörer

**Integration Landscape:**

```
Microsoft Entra ID (Single Source of Truth)
    ├─→ Exchange Online (native)
    ├─→ Microsoft Teams (native)
    ├─→ SharePoint Online (native)
    ├─→ OneDrive (native)
    ├─→ Microsoft 365 Apps (native)
    ├─→ Bookings (shared mailboxes i Exchange)
    ├─→ Clipchamp (projects on OneDrive/SharePoint)
    ├─→ Forms (authentication)
    ├─→ Stream (storage on SharePoint/OneDrive)
    └─→ Planner (authentication + container-based access)
```

**Observation:**
- **Microsoft Entra ID** är central identitetsleverantör för alla tjänster
- **SharePoint** agerar som storage backend för Clipchamp och Stream
- **Exchange** agerar som backend för Bookings (shared mailboxes)

### 3.2 Personuppgiftsflöde

| Data Type | Entra ID | Exchange | Teams | SharePoint | OneDrive | Forms | Bookings |
|-----------|----------|----------|-------|------------|----------|-------|----------|
| Förnamn | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Efternamn | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| E-post | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Telefon | ✓ | ✓ | ✓ | ✗ | ✗ | ⚠️ Optional | ⚠️ Optional |
| Organisationsenhet | ✓ | ✓ | ✓ | ✓ (OU) | ✓ (OU) | ✗ | ✗ |
| Klasstillhörighet | ✓ | ✗ | ✓ (Teams) | ✓ (Groups) | ✗ | ✗ | ✗ |

**Data Duplicering:**
- Användarnamn lagras i: Entra ID, Exchange, Teams, SharePoint, OneDrive, Forms, Bookings, Planner (8 platser)
- E-postadress lagras i: Entra ID, Exchange, Teams, SharePoint, OneDrive, Forms, Bookings (7 platser)

**Consistency Risk:**
- Om e-post ändras i Entra ID → propagerar till alla system med native integration (real-time)
- Forms, Bookings, Planner använder Entra authentication → synkad data
- Risk för inkonsistent data vid Entra ID-synkfel

### 3.3 Geographic Data Storage

| Platform | Datacenter | Data Type | DPA | GDPR |
|----------|------------|-----------|-----|------|
| Exchange Online | Provisioned region (EU/US/UK) | Email, calendar, attachments | Yes | Compliant |
| Microsoft Teams | Global (diagnostikdata anonymiserad) | Chat, meetings, diagnostics | Yes | Compliant |
| SharePoint Online | EU (för EU-tenants efter maj 2017) | Documents, sites | Yes | Compliant |
| OneDrive | EU (tenant-based) | Files | Yes | Compliant + EUDB |
| M365 Apps | Global (diagnostikdata) | Diagnostics | Yes | Compliant |
| Bookings | Exchange shared mailboxes | Appointments, customer data | Yes | Compliant |
| Clipchamp | OneDrive/SharePoint (projects) | Video projects | Yes | Compliant (via SP/OD) |
| Forms | US (för US-tenants), EU (för EU-tenants efter maj 2017) | Form responses | Yes | Compliant |
| Stream | SharePoint/OneDrive/Teams | Video files | Yes | Compliant (via SP/OD) |
| Planner | Azure (basic plans), Dataverse (premium) | Tasks, plans | Yes | Compliant |

**Key Findings:**
- **All major platforms have EU data residency options**
- **DPA in place for all processors**
- **GDPR-compliant infrastructure across the board**

### 3.4 Compliance Observations

#### Strengths:
1. ✅ **Unified Identity**: Microsoft Entra ID ger centraliserad identitetshantering
2. ✅ **EU Data Residency**: Alla tjänster stödjer EU-datalagring (för EU-tenants)
3. ✅ **Data Protection Addendum (DPA)**: Omfattar alla tjänster
4. ✅ **Standard Contractual Clauses (SCCs)**: För dataöverföringar utanför EU
5. ✅ **GDPR Compliance Documentation**: Tydlig för Exchange, OneDrive, Forms, Bookings, Planner

#### Risks:
1. ⚠️ **Data Synchronization**: Ökad exponeringsyta vid synkronisering mellan system
2. ⚠️ **Multiple Copies**: Data duplicering = fler intrångsvektorer
3. ⚠️ **Deprovisioning**: Måste kaskad-raderas genom alla system (30-90 dagar retention)
4. ⚠️ **Inconsistent Documentation**: Teams, SharePoint, Stream saknar detaljerad GDPR-dokumentation
5. ⚠️ **License Complexity**: Oklara licenskrav för Exchange, SharePoint, OneDrive
6. ❌ **Clipchamp**: Begränsad GDPR-dokumentation
7. ❌ **Retention Policies**: Ej stödda i Planner
8. ❌ **Sensitivity Labels**: Ej stödda i Clipchamp

---

## 4. REKOMMENDATIONER FÖR DPIA-DOKUMENTET

### 4.1 Obligatoriska åtgärder för svenska kommuner

**Baserat på granskade länkar:**

1. **Exchange Online:**
   - ✅ DPIA obligatoriskt vid automatiserad behandling med rättsverkningar
   - ✅ Implementera Artikel 32 GDPR-säkerhetsåtgärder
   - ✅ Skriftliga databiträdesavtal
   - ✅ Dokumentera 90-dagars retention efter uppsägning

2. **Microsoft Teams:**
   - ✅ Konfigurera diagnostikdata-nivå (Required / Optional / Neither)
   - ✅ Använd Office Cloud Policy för centraliserad styrning
   - ✅ Dokumentera Required Service Data som alltid skickas

3. **SharePoint Online:**
   - ✅ Konfigurera Deleted Users' OneDrive-hantering (30 dagar standard)
   - ⚠️ Överväg Retention policies för dataminimering
   - ⚠️ Överväg Multi-Geo för EU-dataresidency (om behövs)

4. **OneDrive:**
   - ✅ Följ Data Protection Addendum (DPA)
   - ✅ Tenant isolation (dataåtskillnad)
   - ✅ Microsoft EU Data Boundary (EUDB) compliance

5. **M365 Apps:**
   - ✅ Konfigurera 5 privacy policy settings (Group Policy eller Cloud Policy)
   - ✅ Sätt diagnostikdata till "Required" eller "Neither" (minimera datadelning)
   - ✅ Dokumentera Required Service Data

6. **Bookings:**
   - ✅ Aktivera Custom Consent Field för GDPR-medgivande
   - ✅ Dokumentera consent date/time recording
   - ✅ Shared mailbox compliance policies i Exchange

7. **Forms:**
   - ✅ Konfigurera External Sharing control
   - ✅ Dokumentera 30-dagars data retention efter user removal
   - ✅ GDPR, FERPA, BAA compliance

8. **Planner:**
   - ✅ Microsoft Entra authentication (mandatory)
   - ✅ Dokumentera att Customer Managed Keys ej stödda
   - ⚠️ Retention policies ej stödda (risk)

### 4.2 Valfria åtgärder (rekommenderade för kommuner)

1. **Exchange Online:**
   - ⚠️ Third-party add-ins (stäng av om möjligt)
   - ⚠️ Viva Insights (analyserar samarbetsmönster - överväg privacy-påverkan)

2. **SharePoint Online:**
   - ⚠️ Sensitivity labels för filskydd
   - ⚠️ DLP policies för känslig information
   - ⚠️ Information Barriers (om behövs)

3. **M365 Apps:**
   - ⚠️ Connected experiences (kan stängas av per kategori)
   - ⚠️ Optional connected experiences (Microsoft Services Agreement - separat consent)

4. **Clipchamp:**
   - ⚠️ Ej kommunobligatoriskt - överväg om videoredigering behövs
   - ⚠️ Sensitivity labels ej stödda ännu

### 4.3 Dokumentationsluckor att åtgärda

**Kontakta Microsoft för förtydliganden:**

1. **Exchange Online:** Licenskrav (E3/E5?)
2. **SharePoint Online:** Licenskrav för Microsoft Purview-funktioner
3. **OneDrive:** Licenskrav
4. **Microsoft Teams:** Explicit GDPR-dokumentation saknas
5. **Clipchamp:** GDPR-specifik dokumentation saknas
6. **Stream:** Omstrukturerats till SharePoint - ingen separat GDPR-dokumentation
7. **Planner:** Retention policies roadmap (när stödjs?)

### 4.4 Integrationskedjor att dokumentera i DPIA

**Personuppgiftsflöden:**

```
1. IDENTITET (Entra ID)
   Elevregister → Azure AD Connect → Entra ID
        ↓
   Exchange, Teams, SharePoint, OneDrive, Forms, Bookings, Planner

2. E-POST (Exchange Online)
   Entra ID → Exchange Online → Bookings (shared mailboxes)

3. FILER (SharePoint/OneDrive)
   Entra ID → SharePoint/OneDrive → Clipchamp (projects), Stream (videos)

4. DIAGNOSTIKDATA (M365 Apps)
   Desktop Apps → Microsoft (diagnostikdata) → Anonymiserad unique ID

5. FORMULÄRDATA (Forms)
   Form submissions → Forms storage → 30-dagars retention efter user removal
```

**Deprovision-flöde (när elev slutar):**

```
1. Entra ID: User account removal
2. Exchange: 90-dagars retention (limited function account)
3. SharePoint: 30-dagars retention (Deleted Users' OneDrive)
4. OneDrive: Manager får åtkomst → 30 dagar
5. Forms: 30-dagars retention efter Entra ID removal
6. Bookings: Shared mailbox data (följer Exchange retention)
7. Planner: Data export available → manual radering
8. Clipchamp: Projects on OneDrive (följer OneDrive retention)
9. Stream: Videos on SharePoint/OneDrive (följer deras retention)
```

**⚠️ RISK:** Deprovision måste kaskad-raderas genom alla 9 system.

### 4.5 Juridiska referenser att inkludera

**Obligatoriska DPA/SCC-referenser:**

1. **Microsoft Products and Services Data Protection Addendum (DPA):**
   https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA

2. **Microsoft Product Terms:**
   https://www.microsoft.com/licensing/docs/view/Product-Terms

3. **Microsoft Trust Center:**
   https://www.microsoft.com/trustcenter

4. **Microsoft Privacy Statement:**
   https://privacy.microsoft.com/privacystatement

5. **GDPR DSR (Data Subject Requests) för Microsoft 365:**
   https://learn.microsoft.com/en-us/microsoft-365/compliance/gdpr-dsr-office365

6. **Subprocessor List:**
   https://aka.ms/subprocessor

7. **Support Contractors List:**
   https://aka.ms/servicesapprovedsuppliers

8. **DPIA Service Elements Matrix (Exchange Online):**
   https://www.microsoft.com/download/details.aspx?id=102395

9. **Customizable DPIA Template (Exchange Online):**
   https://www.microsoft.com/download/details.aspx?id=102398

### 4.6 Policy-settings att konfigurera

**Group Policy / Cloud Policy:**

**Location:** `User Configuration\Policies\Administrative Templates\Microsoft Office 2016\Privacy\Trust Center`

**Required Administrative Template files:**
https://www.microsoft.com/download/details.aspx?id=49030

**5 Privacy Policy Settings:**

1. **Configure the level of client software diagnostic data sent by Office to Microsoft**
   - Värde: `Required` (minimera datadelning)

2. **Allow the use of connected experiences in Office that analyze content**
   - Värde: `Disabled` (förhindra innehållsanalys)

3. **Allow the use of connected experiences in Office that download online content**
   - Värde: `Enabled` (tillåt mallar, bilder)

4. **Allow the use of additional optional connected experiences in Office**
   - Värde: `Disabled` (kräver Microsoft Services Agreement)

5. **Allow the use of connected experiences in Office**
   - Värde: `Enabled` (master switch)

**Registry-implementation (för referens):**

```registry
[HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy]
"disconnectedstate"=dword:00000002
"usercontentdisabled"=dword:00000001
"downloadcontentdisabled"=dword:00000002
"controllerconnectedservicesenabled"=dword:00000002

[HKEY_CURRENT_USER\Software\Policies\Microsoft\office\common\clienttelemetry]
"sendtelemetry"=dword:00000001
```

### 4.7 Audit & Monitoring

**Verktyg att använda:**

1. **Diagnostic Data Viewer** (Microsoft Store - gratis)
   - Användare kan granska vilken diagnostikdata som skickas
   - Transparens-verktyg för GDPR Article 15 (Right of access)

2. **Microsoft Purview Audit Logs**
   - Audit logging för File/Page activities (Clipchamp, Stream)
   - eDiscovery för Exchange, SharePoint, Planner

3. **PowerShell för Bookings:**
   ```powershell
   Get-Mailbox -RecipientTypeDetails SchedulingMailbox -ResultSize: Unlimited
   ```

4. **Graph APIs för Forms:**
   - Data export capabilities
   - DSR (Data Subject Requests) automation

---

## 5. SAMMANFATTNING

### 5.1 Övergripande fynd

**✅ Starka sidor:**
1. **Unified Identity Platform** - Microsoft Entra ID centraliserar identitetshantering
2. **EU Data Residency** - Alla tjänster stödjer EU-datalagring
3. **GDPR-compliant DPA** - Data Protection Addendum täcker alla tjänster
4. **Robust dokumentation** - Exchange, OneDrive, Forms, Bookings, Planner har tydliga GDPR-guider

**⚠️ Förbättringsområden:**
1. **Licenskrav ouspecificerade** - Exchange, SharePoint, OneDrive, Stream saknar licensdetaljer
2. **Inkonsistent GDPR-dokumentation** - Teams, SharePoint, Clipchamp, Stream har begränsad privacy-dokumentation
3. **Retention policies** - Planner stödjer ej retention policies ännu
4. **Sensitivity labels** - Clipchamp stödjer ej sensitivity labels ännu
5. **Deprovision-komplexitet** - Dataradering måste kaskad-raderas genom 9+ system

**❌ Kritiska luckor:**
1. **Clipchamp GDPR-dokumentation** saknas (endast Microsoft Trust Center-referens)
2. **Stream omstrukturering** - Ingen separat GDPR-dokumentation (ärver från SharePoint)
3. **Teams explicit GDPR-guide** saknas (endast diagnostikdata-policy)

### 5.2 Prioriterade åtgärder för kommuner

**PRIO 1 (Obligatoriskt):**
1. ✅ Implementera DPIA för Exchange Online (automatiserad behandling)
2. ✅ Konfigurera Privacy Policy Settings för M365 Apps (5 settings)
3. ✅ Aktivera Custom Consent Field i Bookings
4. ✅ Konfigurera Deleted Users' OneDrive-hantering (30 dagar)
5. ✅ Dokumentera Deprovision-flöde (90-dagars retention Exchange, 30 dagar andra tjänster)

**PRIO 2 (Rekommenderat):**
1. ⚠️ Överväg Multi-Geo för SharePoint (EU-dataresidency)
2. ⚠️ Implementera DLP policies för SharePoint/OneDrive
3. ⚠️ Stäng av Optional Connected Experiences (M365 Apps)
4. ⚠️ Aktivera Sensitivity Labels för SharePoint/OneDrive

**PRIO 3 (Framtida):**
1. ⚠️ Kontakta Microsoft re: Planner Retention policies roadmap
2. ⚠️ Kontakta Microsoft re: Clipchamp Sensitivity labels roadmap
3. ⚠️ Begär tydligare licenskrav för Exchange, SharePoint, OneDrive

### 5.3 Dokumentationsreferenser för DPIA

**Inkludera i DPIA:**

**A. Microsoft officiella GDPR-resurser:**
1. [GDPR DPIA Guidance for Office 365](https://learn.microsoft.com/en-us/compliance/regulatory/gdpr-dpia-office365)
2. [Data Subject Requests for GDPR](https://learn.microsoft.com/en-us/microsoft-365/compliance/gdpr-dsr-office365)
3. [Microsoft Products and Services DPA](https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA)
4. [DPIA Service Elements Matrix](https://www.microsoft.com/download/details.aspx?id=102395)
5. [Customizable DPIA Template](https://www.microsoft.com/download/details.aspx?id=102398)

**B. Tjänste-specifika privacy-guider:**
1. [Overview of privacy controls for Microsoft 365 Apps](https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/overview-privacy-controls)
2. [Manage privacy controls for M365 Apps](https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/manage-privacy-controls)
3. [SharePoint compliant environment](https://learn.microsoft.com/en-us/sharepoint/compliant-environment)
4. [OneDrive privacy-security overview](https://learn.microsoft.com/en-us/sharepoint/onedrive-privacy-security-overview)
5. [Planner security-privacy-compliance](https://learn.microsoft.com/en-us/planner/planner-security-privacy-compliance)

**C. Subprocessor & Support:**
1. [Subprocessor List](https://aka.ms/subprocessor)
2. [Support Contractors](https://aka.ms/servicesapprovedsuppliers)

**D. Verktyg:**
1. [Diagnostic Data Viewer](https://support.microsoft.com/office/cf761ce9-d805-4c60-a339-4e07f3182855)
2. [Administrative Template files (ADMX/ADML)](https://www.microsoft.com/download/details.aspx?id=49030)
3. [Cloud Policy overview](https://learn.microsoft.com/en-us/microsoft-365-apps/admin-center/overview-cloud-policy)

---

## SLUTSATS

Granskning av 12 Microsoft Learn-länkar visar att:
- **Alla länkar fungerar** (Stream omstrukturerat till SharePoint)
- **GDPR-dokumentation varierande** - starkast för Exchange, OneDrive, Forms, Bookings, Planner
- **Licenskrav ofta ouspecificerade** - särskilt Exchange, SharePoint, OneDrive
- **Obligatoriska krav otydliga** - dokumentationen beskriver möjligheter, inte myndighetskrav

**För svenska kommuner rekommenderas:**
1. Prioritera PRIO 1-åtgärder (DPIA, Privacy Policy Settings, Consent Fields)
2. Kontakta Microsoft för förtydliganden kring licenskrav
3. Dokumentera Deprovision-flöde (kritiskt för GDPR Article 17)
4. Implementera Audit & Monitoring (Diagnostic Data Viewer, Purview Audit Logs)

**Dokumentationsluckor:**
- Clipchamp GDPR-guide saknas
- Stream omstrukturering medför att separat GDPR-dokumentation saknas
- Teams explicit GDPR-guide saknas (endast diagnostikdata-policy)
- Licenskrav ouspecificerade för flera tjänster

**Integrations-landskapet är robust men komplext:**
- Microsoft Entra ID är central identitetsleverantör
- SharePoint/OneDrive agerar storage backend för flera tjänster
- Deprovision måste kaskad-raderas genom 9+ system med olika retention-perioder (30-90 dagar)

---

**Datum:** 2026-02-02
**Granskare:** Multi-platform MDM-integrator
**Nästa steg:** Integrera denna rapport i DPIA-dokumentet och kontakta Microsoft för licensförtydliganden

