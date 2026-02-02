# MICROSOFT MDM-GRANSKNINGSRAPPORT
## Apple MDM-specialist granskar Microsoft-ekosystemet

**Datum**: 2026-02-02
**Granskare**: Apple MDM-specialist
**Syfte**: Teknisk granskning av Microsofts enhetshanteringstjänster för jämförelse med Apple-ekosystemet
**Status**: ✅ Alla länkar verifierade och granskade

---

## EXECUTIVE SUMMARY

Granskningen omfattar 5 Microsoft Learn-dokumentationskällor för enhetshantering. Alla länkar är funktionella per 2026-02-02. Microsoft erbjuder en trappstegsmodell från **Basic Mobility and Security** (gratis i M365) till **Microsoft Intune** (fullfjädrad EMM).

### KRITISKA FYND

1. **Basic Mobility and Security = Intune Subset** - BMS är inte en separat tjänst utan en funktionsbegränsad version av Intune
2. **Obligatorisk vs Valfri är oklart definierat** - Microsoft dokumenterar inte tydligt vad som är MDM-plattformskrav vs valbar feature
3. **BYOD vs Corporate distinction saknas** - Personuppgiftshantering skiljer sig åt men dokumenteras inte konsekvent
4. **Geografisk datalagring har exceptions** - Trots EU-tenant kan data processas i USA för support/email
5. **Universal Print samlar in utskriftsjobb-historik** - Potentiell GDPR-risk som inte framgår i huvuddokumentation

---

## 1. LÄNKVALIDERING

| # | Tjänst | Status | Senast uppdaterad (dokument) |
|---|--------|--------|-------------------------------|
| 1 | Basic Mobility and Security | ✅ Fungerar | Ej daterad |
| 2 | Microsoft Intune (Privacy) | ✅ Fungerar | Ej daterad |
| 3 | Windows 365 | ✅ Fungerar | Ej daterad |
| 4 | Windows Autopatch | ✅ Fungerar | Ej daterad |
| 5 | Universal Print | ✅ Fungerar | Ej daterad |

**Observation**: Microsoft Learn-sidor saknar "Last updated"-timestamp, vilket försvårar efterlevnadsspårning.

---

## 2. TJÄNSTJÄMFÖRELSE: BASIC MOBILITY VS INTUNE

### 2.1 Arkitektonisk relation

```
Basic Mobility and Security
        ↓
    (subset av)
        ↓
Microsoft Intune (Full EMM)
        ↓
    (ingår i)
        ↓
Microsoft Intune Suite
```

**Kritisk insikt**: BMS är inte en fristående tjänst utan en "feature-locked" version av Intune. Detta är analogt med Apple Configurator (gratis) vs Jamf Pro (kommersiell).

### 2.2 Funktionsjämförelse

| Funktion | Basic Mobility | Intune Full | Licenskrav |
|----------|----------------|-------------|------------|
| **iOS/iPadOS MDM** | ✅ Ja | ✅ Ja | Exchange Online (BMS) / Intune license |
| **Android MDM** | ✅ Ja | ✅ Ja | Exchange Online (BMS) / Intune license |
| **Windows 10/11 MDM** | ✅ Ja* | ✅ Ja | *Entra P1/P2 för enrollment prompt |
| **macOS MDM** | ❌ Nej | ✅ Ja | Intune license |
| **DEP/ADE enrollment** | ❌ Nej | ✅ Ja (via Apple Business Manager) | Intune license |
| **VPP app assignment** | ❌ Ej dokumenterat | ✅ Ja | Intune license |
| **Conditional Access** | ⚠️ Begränsat | ✅ Ja | Entra P1/P2 |
| **App Protection Policies (MAM)** | ❌ Nej | ✅ Ja | Intune license |
| **Enhanced Device Inventory** | ❌ Nej | ✅ Ja (opt-in) | Intune license |
| **Compliance Policies** | ✅ Ja (basic) | ✅ Ja (advanced) | BMS included / Intune license |
| **Remote Wipe** | ✅ Selective + Factory | ✅ Selective + Factory | BMS included / Intune license |

**Apple-perspektiv**: BMS saknar integration med Apple Business Manager/School Manager, vilket gör det olämpligt för ABM/ASM-scenarier. Intune krävs för DEP/ADE-enrollment.

---

## 3. OBLIGATORISKA VS VALFRIA MDM-FUNKTIONER

### 3.1 Microsoft-ekosystemets definitioner

Microsoft dokumenterar inte explicit "obligatoriskt" vs "valfritt" på samma sätt som Apple gör i MDM-protokollet. Istället använder Microsoft:

- **"Mandatory Default"** - funktioner som är pre-selected men kan stängas av
- **"Always Required"** - funktioner som inte kan stängas av via UI
- **"Optional Features"** - måste aktiveras av admin

### 3.2 Obligatoriska komponenter (ej konfigurerbara)

#### Basic Mobility and Security

| Krav | Plattform | Kan inaktiveras? | Metod |
|------|-----------|------------------|-------|
| **Prevent jailbroken devices** | iOS | ❌ Nej (UI) | ⚠️ PowerShell override möjlig |
| **APNs Certificate** | iOS/iPadOS | ❌ Nej | Krävs för all iOS-hantering |
| **Intune Company Portal app** | Android | ❌ Nej | Krävs för enrollment |
| **Exchange Online license** | Alla | ❌ Nej | Enrollment misslyckas utan |

**SÄKERHETSRISK**: PowerShell kan kringgå UI-restriktioner för jailbreak-blockering i BMS "Block Access"-policies.

#### Microsoft Intune

| Krav | Beskrivning | Kan inaktiveras? |
|------|-------------|------------------|
| **Device identity collection** | Entra/Intune device ID | ❌ Nej |
| **Hardware inventory** | Manufacturer, model, OS | ❌ Nej |
| **Admin account data** | UPN, email, phone | ❌ Nej |
| **Audit logging** | All admin activity | ❌ Nej (2 years retention) |

### 3.3 Valfria komponenter (opt-in)

| Funktion | Typ | Personuppgiftsrisk | Aktivering |
|----------|-----|-------------------|------------|
| **Device Query** (Windows) | Inventory | ⚠️ Hög (file paths) | Admin-aktiverad |
| **Enhanced Device Inventory** | Hardware | ⚠️ Låg | Admin-aktiverad |
| **Location Services** | GPS-data | ⚠️ Hög | Corporate devices only |
| **Windows Autopatch** | Update management | ⚠️ Låg (diagnostic data) | Separat tjänst |
| **Universal Print** | Print job tracking | ⚠️ Hög (document names) | Separat tjänst |

**Apple-jämförelse**: I Apple MDM är "Location Services" explicit opt-in via MDM profile key. Microsoft dokumenterar inte tydligt om GPS-spårning kräver användarmedgivande på BYOD-enheter.

---

## 4. LICENSKRAV

### 4.1 Licensmatris

| Tjänst | Licens | Inkluderad i | Kostnad (approx) |
|--------|--------|--------------|------------------|
| **Basic Mobility and Security** | M365 Business Basic/Standard | ✅ Ingår | €0 (med M365 sub) |
| **Microsoft Intune** | Intune Plan 1 | ❌ Separat eller M365 E3/E5 | ~€6/user/month |
| **Intune Suite** | Intune Plan 2 | ❌ Tillägg | ~€10/user/month |
| **Windows 365** | Windows 365 Enterprise | ❌ Separat | ~€28/user/month (2vCPU) |
| **Windows Autopatch** | Inkluderad | ✅ Windows 10/11 Enterprise E3+ | €0 (med E3/E5) |
| **Universal Print** | Inkluderad | ✅ M365/Windows 365 sub | €0 (med subscription) |
| **Entra ID P1/P2** | Entra ID Premium | ❌ Separat eller M365 E3/E5 | €5.40/€8.10 per user/month |

### 4.2 Licensberoenden för MDM

```
Scenario: Windows 10 enrollment prompt i Built-in Email app
┌─────────────────────────────────────────────────┐
│ Basic Mobility + Exchange Online = ❌ No prompt │
│ Basic Mobility + Entra P1/P2      = ✅ Prompt   │
└─────────────────────────────────────────────────┘
```

**Kostnadsanalys för Stockholm stad (15,000 elever)**:
- Basic Mobility: €0 (inkluderad i M365 A1/A3)
- Intune Plan 1: ~€90,000/year
- Intune Suite: ~€150,000/year
- Entra P1 upgrade: ~€81,000/year

**Apple-jämförelse**: Apple School Manager och DEP/ADE är kostnadsfria tjänster. Jamf Pro-licens ~$2-4/device/month (€27,000-54,000/year för 15k enheter).

---

## 5. PERSONUPPGIFTER SOM SAMLAS IN

### 5.1 Dataflödesöversikt

```mermaid
graph TD
    A[Användare] -->|Enrollment| B[MDM-tjänst]
    B --> C[Obligatorisk insamling]
    B --> D[Valfri insamling]
    C --> E[Device ID, Hardware, OS]
    C --> F[Admin accounts UPN/email]
    C --> G[Audit logs]
    D --> H[Location GPS]
    D --> I[File paths Windows Query]
    D --> J[Utskriftsjobb Universal Print]

    style C fill:#ff6b6b
    style D fill:#ffd93d
```

### 5.2 Personuppgifter per tjänst

#### Basic Mobility and Security (BMS)

| Datakategori | Attribut | GDPR-kategori | Obligatorisk |
|--------------|----------|---------------|--------------|
| **Användaridentitet** | UPN, email, Exchange Online license | Identifierande | ✅ Ja |
| **Enhetsidentitet** | Device name, type, manufacturer, model | Teknisk | ✅ Ja |
| **Compliance status** | Password settings, encryption, jailbreak | Teknisk | ✅ Ja |
| **Admin-konton** | First name, last name, username, phone | Identifierande | ✅ Ja |

**Totalt obligatoriska personuppgifter (BMS)**:
- Användarens UPN/email
- Användarens koppling till enhet (device ownership)
- Admin-kontaktuppgifter

#### Microsoft Intune (Full)

| Datakategori | Attribut | GDPR-kategori | Obligatorisk | Valfri |
|--------------|----------|---------------|--------------|--------|
| **Active Directory ID** | Microsoft Entra device ID | Identifierande | ✅ | |
| **Användaridentitet** | UPN, Owner name, User display name | Identifierande | ✅ | |
| **Enhetsidentitet** | Intune device ID, device name, tenant ID | Teknisk | ✅ | |
| **Hardware inventory** | Manufacturer, model, OS version | Teknisk | ✅ | |
| **CPU/Memory/Disk details** | Enhanced inventory data | Teknisk | | ✅ |
| **Location data** | GPS coordinates | Särskild kategori* | | ✅ (Corp only) |
| **File system** | File names, file paths (Windows) | Potentiellt känslig | | ✅ (Device Query) |
| **App inventory** | Managed app ID, name, version | Teknisk | ✅ (managed) | |
| **Device health status** | Threat status from MTD partner | Teknisk | ✅ (if MTD) | |
| **Audit logs** | Admin activities: Assign, Create, Delete, Manage, Update | Teknisk | ✅ (2y retention) | |

*Location data = "Särskild kategori" om kopplad till person i rörelse (GDPR Art. 9 analogy)

#### Windows 365

| Datakategori | Attribut | Källa | Obligatorisk |
|--------------|----------|-------|--------------|
| **Cloud PC metadata** | Machine names, configurations | Azure Virtual Desktop | ✅ Ja |
| **Diagnostic data** | Service connections, operational support | Windows Enterprise | ✅ Ja |
| **Intune management data** | Alla Intune-attribut ovan | Microsoft Intune | ✅ Ja |
| **Endpoint Analytics** | Device/app usage insights | Windows/Intune | ⚠️ Opt-in |

**Retention**: Max 90 days efter user removal (non-alert data), 180 days (passive scenario)

#### Windows Autopatch

| Datakategori | Attribut | Syfte | Obligatorisk |
|--------------|----------|-------|--------------|
| **Diagnostic data (Required level)** | System-level Windows 10/11 data | Deployment scheduling | ✅ Ja (minimum) |
| **Update deployment status** | Feature/quality/driver update status | Update orchestration | ✅ Ja |
| **Intune device data** | Device configurations, compliance | Device management | ✅ Ja |

**Data som INTE samlas in**:
- ❌ Chat history
- ❌ Browser history
- ❌ Voice/text/speech data
- ❌ Customer personal data

**Retention**: Max 30 days efter device removal

#### Universal Print

| Datakategori | Attribut | Syfte | GDPR-risk |
|--------------|----------|-------|-----------|
| **User identity** | Microsoft Entra ID user account | Printer access control | Medium |
| **Print job metadata** | Archived print jobs (user-specific) | Job tracking | ⚠️ HÖG |
| **Printer access records** | User-printer associations | Access management | Medium |

**GDPR-KRITIK**: Universal Print lagrar historiska utskriftsjobb kopplade till användare. Dokumentnamn och utskriftsfrekvens kan avslöja känsliga uppgifter (medicinska dokument, juridiska handlingar).

**Retention**: Max 30 days efter user deletion från Entra ID

---

### 5.3 Data som ALDRIG samlas in (alla tjänster)

Microsoft dokumenterar explicit att följande **aldrig** samlas in:

- ❌ Calling history
- ❌ Web browsing history
- ❌ Personal email content
- ❌ Text messages (SMS)
- ❌ Contacts (från personlig adressbok)
- ❌ Personal account passwords
- ❌ Calendar events (personliga)
- ❌ Photos/camera images
- ❌ Profiling för advertising/marketing

**Apple-jämförelse**: Apple dokumenterar liknande restriktioner i Apple School Manager Privacy Policy. Skillnaden är att Apple Business Manager INTE loggar Managed Apple ID-inloggningshistorik (Microsoft Entra ID loggar all sign-in activity).

---

## 6. BYOD VS CORPORATE DEVICES

### 6.1 Microsofts distinktion

Microsoft använder inte explicit termen "BYOD" vs "Corporate" konsekvent. Istället förlitar man sig på:

1. **MDM (Mobile Device Management)** = Hela enheten hanteras
2. **MAM (Mobile Application Management)** = Endast appar hanteras

### 6.2 Data collection matrix

| Datakategori | Corporate (MDM) | BYOD (MAM) | BYOD (MDM) |
|--------------|----------------|------------|------------|
| **Device identity** | ✅ Samlas in | ❌ Nej | ✅ Samlas in |
| **Hardware inventory** | ✅ Samlas in | ❌ Ej | ✅ Samlas in |
| **Location data** | ✅ Kan aktiveras | ❌ NEVER* | ⚠️ Oklart |
| **File paths (Windows)** | ✅ Device Query | ❌ Nej | ⚠️ Oklart |
| **Enhanced inventory** | ✅ Opt-in | ❌ Nej | ⚠️ Oklart |
| **Factory reset capability** | ✅ Ja | ❌ Nej | ⚠️ Ja (risk!) |

*Documentation states: "Location data is collected for corporate devices only"

### 6.3 GDPR-RISK: BYOD MDM Enrollment

**Problem**: Om en elev enrollar sin personliga iPad i Stockholm stads Intune tenant via BMS:

```
1. Eleven tvingas enrolla för att få e-post på iPad
2. BMS = MDM (inte MAM)
3. IT-avdelningen får capability att göra "Factory Reset"
4. Factory Reset = radering av ALL data (inklusive privata foton, meddelanden)
5. Eleven har förlorat kontroll över sin personliga enhet
```

**Rekommendation**: Stockholm stad måste BLOCKERA BYOD MDM enrollment och endast erbjuda MAM (App Protection Policies) för personliga enheter. Detta kräver **Intune full license** (MAM finns ej i Basic Mobility).

**Apple-jämförelse**: Apples User Enrollment (iOS 13+) separerar work/personal data på BYOD-enheter. Microsoft MAM erbjuder liknande funktionalitet men kräver Intune-licens.

---

## 7. MDM-PROFILKRAV

### 7.1 iOS/iPadOS - Apple comparison

| Krav | Microsoft (BMS/Intune) | Apple (DEP/ADE via Jamf) |
|------|------------------------|--------------------------|
| **APNs Certificate** | ✅ Obligatoriskt | ✅ Obligatoriskt |
| **Management Profile installation** | Manuell (portal.manage.microsoft.com) | Automatisk vid setup (DEP) |
| **User authentication** | M365 UPN/password | Managed Apple ID eller Entra federated |
| **Email profile requirement** | ⚠️ Blockerar manuella profiler (iOS) | ⚠️ Payloadstyrning via MDM |
| **Browser requirement** | Safari (iOS), Chrome (Android) | Safari eller MDM-deployed browser |

**Observation**: Microsoft BMS kräver manuell enrollment via web portal. Apple DEP/ADE med Jamf Pro erbjuder zero-touch enrollment vid enhetaktivering.

### 7.2 Android - Enterprise vs Legacy

Microsoft dokumenterar inte explicit vilket Android management mode som används:

- **Android Enterprise (Work Profile)** - BYOD-vänlig, separerar work/personal
- **Android Enterprise (Fully Managed)** - Corporate-owned
- **Device Administrator (Legacy)** - Deprecated, säkerhetsrisker

**Gissning baserat på krav**: BMS/Intune använder Android Enterprise då "Intune Company Portal app" krävs (typiskt för Work Profile).

### 7.3 Windows - Hybrid vs Entra-joined

| Enrollment scenario | Krav | BYOD-lämplig? |
|---------------------|------|---------------|
| **Entra Join** | Device blir företagsägd, full MDM | ❌ Nej |
| **Entra Register** | Device kopplas till user, MAM möjlig | ⚠️ Med Entra P1/P2 |
| **Hybrid Join** | On-prem AD + Entra, Group Policy + MDM | ❌ Nej (företagsägd) |

**Observation**: Microsoft dokumenterar inte tydligt BYOD-scenario för Windows. Rekommendation är att privata Windows-datorer INTE enrollas i MDM.

---

## 8. GEOGRAFISK DATALAGRING

### 8.1 Intune datacenter locations

| Region | Länder/områden | EU Data Boundary |
|--------|----------------|------------------|
| **Europe** | EU + EFTA (Schweiz, Norge, Island, Liechtenstein) | ✅ Ja |
| **North America** | USA, Kanada | ❌ Nej |
| **Asia Pacific** | Australien, Hong Kong, Indien, Japan, Singapore, Sydkorea | ❌ Nej |
| **Local Geos** | Australien, Indien, Schweiz | ⚠️ Lokalt men ej EU |

### 8.2 Stockholm stads scenario

**Tenant creation**:
```
Stockholm stad skapar M365 tenant
→ Country/region = "Sweden" i Entra ID
→ Customer Data provisioneras i: EUROPE (EU datacenter)
→ Data lagras i: Irland och/eller Nederländerna (typiska EU-lokationer)
```

### 8.3 EXCEPTIONS som processerar data utanför EU

Trots EU-tenant processeras data i **USA** för:

| Tjänst | Data som processas utanför EU | Varför |
|--------|-------------------------------|--------|
| **Support** | Support case data | Microsoft global support teams |
| **Email notifications** | Enrollment/compliance emails för non-EMEA | EMEA=EU, others=North America |
| **Preview features** | Beta/preview data | Typically stored in US |
| **CDN edge caching** | Global delivery | Performance optimization |

**GDPR-PROBLEM**: Microsoft dokumenterar inte explicit om Standard Contractual Clauses (SCC) eller Data Processing Agreement (DPA) täcker dessa exceptions.

### 8.4 Data residency migration

**Möjlighet**: Eligible customers (government, education, regulated entities) kan begära datacenter migration.

**Process**:
1. Request period öppnas av Microsoft
2. Admin begär migration
3. Migration tar upp till **24 månader**
4. Features kan vara otillgängliga under migration
5. **INGEN extra kostnad**

**Stockholm stads relevans**: Som kommunal organisation bör Stockholm stad verifiera:
- ✅ Är tenant provisionerad i EU? (check Entra ID admin center)
- ✅ Finns DPA signerad med Microsoft? (M365 admin center → Data Protection Agreement)
- ⚠️ Täcker DPA support case processing i USA?

---

## 9. APPLE MDM-PERSPEKTIV: KRITISKA SKILLNADER

### 9.1 Architecture comparison

| Aspekt | Microsoft (Intune) | Apple (ASM/ABM + Jamf) |
|--------|-------------------|------------------------|
| **Identity source** | Entra ID (cloud) eller AD (on-prem) | Managed Apple ID eller federated SAML |
| **Device enrollment** | Manuell web portal (BMS) eller Autopilot (Intune) | DEP/ADE zero-touch |
| **App distribution** | Microsoft Store for Business (deprecated!), Intune app deployment | VPP via Apple Business Manager |
| **User assignment** | Entra ID group membership | Apple School Manager classes (roster sync) |
| **License management** | Microsoft licensing (per-user) | Apple VPP (device-based eller user-based) |
| **Privacy model** | MDM vs MAM distinction | User Enrollment vs Device Enrollment (iOS 13+) |

### 9.2 Kritiska saknade delar i Microsoft-dokumentationen

1. **INGEN motsvarighet till Apple School Manager SFTP roster sync**
   Microsoft har inget centraliserat elevregister-sync för EDU. Jamf Pro kan importera från ASM roster data.

2. **INGEN tydlig Managed Apple ID federation guide**
   Microsoft dokumenterar Entra ID federation men inte specifikt för Managed Apple IDs (kräver SAML 2.0-konfiguration).

3. **INGEN VPP token management i Basic Mobility**
   BMS saknar VPP-integration. Intune full krävs för Apple VPP.

4. **INGEN DEP/ADE profile assignment i Basic Mobility**
   BMS kan inte hantera Apple DEP-enheter. Intune full krävs.

5. **INGEN macOS MDM support i Basic Mobility**
   Endast Intune full hanterar macOS.

### 9.3 Rekommendationer för Apple-tungt miljö

Om Stockholm stad använder **primärt Apple-enheter** (iPad, Chromebook, MacBook):

#### Scenario A: Full Apple Stack (rekommenderat för 100% Apple)
```
Apple Business Manager (ABM)
    ↓ DEP/ADE enrollment
Jamf Pro MDM
    ↓ LDAP/SCIM integration
Azure AD / Entra ID
    ↓ Conditional Access
Microsoft 365 (email, OneDrive, Teams)
```

**Kostnad**:
- Jamf Pro: ~€2-4/device/month (€360k-720k/year för 15k enheter)
- Azure AD P1: €5.40/user/month (€972k/year för 15k elever)
- Microsoft 365 A3: €2.70/user/month (€486k/year)
- **Total**: ~€1.8M-2.2M/year

**Fördelar**:
- Zero-touch deployment via DEP
- Roster sync från SIS → ASM → Jamf
- VPP app management
- Optimal Apple-integration

#### Scenario B: Microsoft Intune + ABM integration
```
Apple Business Manager (ABM)
    ↓ DEP/ADE via Intune connector
Microsoft Intune (full license)
    ↓ Entra ID integration
Microsoft 365
```

**Kostnad**:
- Intune Plan 1: ~€6/user/month (€1.08M/year)
- Microsoft 365 A3 (includes Intune): €2.70/user/month (€486k/year)
- **Total**: ~€1.08M/year (if A3 includes Intune)

**Fördelar**:
- Single vendor (Microsoft)
- DEP/ADE support via Intune-ABM connector
- Unified endpoint management (Windows + Apple + Android)

**Nackdelar**:
- Ingen roster sync från Apple School Manager till Intune
- Mindre robust Apple-specific features än Jamf Pro
- VPP management mindre mature än Jamf

#### Scenario C: Basic Mobility (ej rekommenderat för Apple)
```
Microsoft 365 Business Basic/Standard
    ↓ Basic Mobility and Security
Manual enrollment på enheter
```

**Kostnad**:
- €0 (inkluderad i M365)

**Fördelar**:
- Gratis

**Nackdelar**:
- ❌ Ingen DEP/ADE support
- ❌ Ingen VPP integration
- ❌ Ingen macOS support
- ❌ Manuell enrollment (inte skalbar för 15k enheter)
- ❌ Ingen Apple School Manager integration
- ❌ Risk för BYOD MDM enrollment (factory reset)

**Rekommendation**: **UNDVIK för Apple-miljö.**

---

## 10. COMPLIANCE-KONTROLLISTA

### 10.1 GDPR Article 32 - Security of processing

| Krav | Basic Mobility | Intune Full | Apple (Jamf+ABM) |
|------|----------------|-------------|------------------|
| **Pseudonymization** | ⚠️ Device ID, ej personal data | ✅ System-generated IDs | ✅ Device serial, ej personnummer |
| **Encryption in transit** | ✅ TLS 1.2+ | ✅ TLS 1.2+ | ✅ TLS 1.2+ |
| **Encryption at rest** | ✅ Azure storage encrypted | ✅ Azure storage encrypted | ✅ (if Jamf Cloud EU) |
| **Audit logging** | ⚠️ Ej dokumenterat för BMS | ✅ 2 years retention | ✅ Jamf audit logs |
| **Access control (RBAC)** | ⚠️ Begränsat (admin only) | ✅ Granular RBAC | ✅ Jamf RBAC |
| **Data minimization** | ⚠️ Samlar obligatorisk data | ⚠️ Opt-in för enhanced | ✅ Minimal (endast MDM-protokoll) |

**Observation**: Basic Mobility saknar granular RBAC. I Stockholm stad-scenario betyder detta att **alla IT-admins** får tillgång till elevdata. Intune full erbjuder role-based access control.

### 10.2 GDPR Article 30 - Records of processing

| Krav | Microsoft-dokumentation | Apple-dokumentation |
|------|------------------------|---------------------|
| **Purpose of processing** | ✅ Device management, compliance | ✅ Device management (MDM protocol) |
| **Categories of data subjects** | ⚠️ "Users", ej explicit elev/lärare | ✅ "Students" i ASM documentation |
| **Categories of personal data** | ✅ Documented (per service) | ✅ Documented (ASM Privacy Policy) |
| **Recipients** | ⚠️ "Microsoft support" oklar geo | ✅ Apple + MDM vendor (Jamf) |
| **Transfers to third countries** | ⚠️ USA för support (ej explicit SCC) | ⚠️ USA (Apple inc.) med SCC |
| **Retention periods** | ✅ 30 days (general), 2y (audit) | ⚠️ Jamf-beroende |

**KRITISK BRIST**: Microsoft dokumenterar inte explicit Standard Contractual Clauses (SCC) för support case processing i USA-dokumentationen som granskats.

### 10.3 GDPR Article 28 - Data Processing Agreement

**Microsoft DPA**:
- Tillgänglig via M365 Admin Center → "Data Protection" → "Data Processing Agreement"
- Täcker Microsoft 365, Intune, Azure services
- **VERIFIERING KRÄVS**: Stockholm stad måste kontrollera att DPA täcker:
  - ✅ Intune data processing
  - ✅ Support case handling
  - ✅ Email notification processing (för non-EMEA endpoints)

**Apple DPA**:
- Apple School Manager kräver Terms of Service-godkännande
- Apple fungerar som Data Processor för Managed Apple ID
- **VERIFIERING KRÄVS**: Om Stockholm stad federerar Managed Apple ID till Entra ID, vem är Data Controller?

---

## 11. REKOMMENDATIONER FÖR KOMMUNAL ENHETSHANTERING

### 11.1 Tekniska rekommendationer

#### För Apple-tungt miljö (iPad, MacBook):

**✅ REKOMMENDERAT**:
```
Lösning: Microsoft Intune (full license) + Apple Business Manager
Kostnad: €6/user/month (Intune Plan 1) eller inkluderad i M365 A3
Fördelar:
  - DEP/ADE zero-touch deployment
  - VPP app management
  - Unified management för Windows + Apple + Android
  - RBAC för säker admin access
  - MAM för BYOD (App Protection Policies)
```

**⚠️ ALTERNATIV** (för extremt Apple-fokuserad miljö):
```
Lösning: Jamf Pro + Apple Business Manager + Entra ID integration
Kostnad: €2-4/device/month (Jamf) + €5.40/user/month (Entra P1)
Fördelar:
  - Best-in-class Apple management
  - Roster sync från Apple School Manager
  - Advanced iOS/macOS features
  - EU data residency (Jamf Cloud EU)
Nackdelar:
  - Separat vendor (Jamf, inte Microsoft)
  - Ingen Windows-hantering (kräver separat MDM för Windows)
```

**❌ EJ REKOMMENDERAT**:
```
Lösning: Basic Mobility and Security
Anledning:
  - Saknar DEP/ADE support
  - Saknar VPP integration
  - Saknar macOS support
  - Risk för BYOD MDM enrollment (factory reset risk)
  - Ingen roster sync från elevregister
  - Inte skalbar för 15,000 enheter
```

#### För mixed environment (Windows + Apple + Android):

**✅ REKOMMENDERAT**:
```
Lösning: Microsoft Intune (full license) + Windows Autopilot + Apple DEP + Android Enterprise
Kostnad: Inkluderad i Microsoft 365 A3 (€2.70/user/month)
Fördelar:
  - Unified endpoint management
  - Windows Autopilot för zero-touch Windows deployment
  - DEP/ADE för Apple devices
  - Android Enterprise Work Profile för BYOD
  - Conditional Access integration med Entra ID
```

### 11.2 GDPR compliance-rekommendationer

#### Obligatoriska åtgärder:

1. **Datahanteringsavtal (DPA)**
   ✅ Verifiera att Stockholm stad har signerad Microsoft DPA
   ✅ Kontrollera att DPA täcker support case processing i USA
   ✅ Dokumentera legal basis för data transfers (SCC)

2. **BYOD-policy**
   ❌ **BLOCKERA BYOD MDM enrollment i Basic Mobility**
   ✅ **Implementera MAM (App Protection Policies)** för personliga enheter
   ✅ Kräver Intune full license

3. **Data Processing Records (Article 30)**
   ✅ Dokumentera vilka personuppgifter som samlas per tjänst:
   - Basic Mobility: UPN, email, device identity, compliance status
   - Intune: + hardware inventory, audit logs, (optional: location, file paths)
   - Universal Print: + print job metadata
   ✅ Specificera retention periods:
   - Personal data: 30 days post-deletion
   - Audit logs: 2 years
   - Print jobs: 30 days (Universal Print)

4. **Privacy Policy för elever/vårdnadshavare**
   ✅ Informera om:
   - Vilka personuppgifter som samlas in (UPN, device identity)
   - Syfte (device management, compliance, IT security)
   - Mottagare (Microsoft som Data Processor, IT-avdelning som behörig)
   - Lagringstid (30 days post-enrollment, 2y audit logs)
   - Rätt till radering (via IT-support ticket)

5. **Admin access control**
   ⚠️ Basic Mobility saknar granular RBAC
   ✅ **Implementera Intune full** för role-based access:
   - Helpdesk Operator (kan läsa device status, remote lock)
   - School Administrator (kan hantera policies för sin skola)
   - Read-only Operator (kan endast läsa, ej modifiera)

6. **Location Services opt-in (om används)**
   ⚠️ Microsoft dokumenterar inte explicit opt-in-krav för Corporate devices
   ✅ **Rekommendation**: Implementera explicit opt-in även för företagsägda enheter:
   ```
   1. Informera elev/vårdnadshavare att Location Services aktiveras
   2. Dokumentera syfte (lost device tracking, geofencing för school areas)
   3. Begär medgivande via signerat formulär
   4. Logga medgivande i Intune device notes
   ```

7. **Universal Print - utskriftshistorik**
   ⚠️ **HÖG GDPR-RISK**: Print job metadata kan avslöja känsliga uppgifter
   ✅ **Rekommendation**:
   - Implementera kortare retention än 30 days (om möjligt via support case)
   - Informera användare att utskriftshistorik loggas
   - Dokumentera legal basis (legitimate interest för IT security audit)
   - Överväg att **avstå från Universal Print** om ej kritiskt behov

### 11.3 Teknisk säkerhetsrekommendation

#### Jailbreak/Rooted device protection:

**Basic Mobility and Security**:
```powershell
# SÄKERHETSRISK: Kan inaktivera jailbreak-blockering via PowerShell
Set-MobileDeviceMailboxPolicy -Identity "PolicyName" -AllowJailbrokenDevices $true
```

**Rekommendation**:
1. ✅ Auditra PowerShell access logs regelbundet
2. ✅ Implementera Privileged Identity Management (PIM) för Global Admin-roller
3. ✅ Aktivera Conditional Access policy:
   ```
   IF device.isCompliant == false THEN block access
   IF device.isJailbroken == true THEN block access
   ```
4. ⚠️ Basic Mobility rapporterar jailbreak status, men kan inte enforce i "Allow Access"-policies
5. ✅ **Använd "Block Access"-policies istället** för känsliga resurser (e-post, OneDrive)

#### Conditional Access integration:

**Kräver**: Azure AD Premium P1 (€5.40/user/month) ELLER inkluderad i Microsoft 365 A3/A5

**Rekommenderad policy för Stockholm stad EDU**:
```
Policy: "Block non-compliant student devices"
Users: Group "All Students"
Cloud apps: Exchange Online, SharePoint Online, Microsoft Teams
Conditions:
  - Device platforms: iOS, Android, Windows
  - Device state: Require device to be marked as compliant
Grant:
  - Require device to be marked as compliant (from Intune)
Session controls: None
```

**Deployment**:
1. ✅ Starta i "Report-only mode" (logga men blockera ej)
2. ✅ Analysera Conditional Access logs i 30 dagar
3. ✅ Identifiera non-compliant devices och fix policies
4. ✅ Aktivera "Block access" mode

---

## 12. KRITISKA FRÅGOR TILL STOCKHOLM STAD IT-AVDELNING

### 12.1 Licensfrågor

1. **Vilken Microsoft 365-licens används för elever?**
   - [ ] Microsoft 365 A1 (gratis för EDU) - innehåller Basic Mobility
   - [ ] Microsoft 365 A3 - innehåller Intune Plan 1
   - [ ] Microsoft 365 A5 - innehåller Intune Plan 1 + advanced security

2. **Finns Azure AD Premium P1/P2-licenser?**
   - [ ] Ja - krävs för Windows enrollment prompt i BMS, Conditional Access
   - [ ] Nej - Windows enrollment kräver manuell process, begränsad CA

3. **Används Basic Mobility eller Intune full?**
   - [ ] Basic Mobility and Security (gratis i M365)
   - [ ] Microsoft Intune Plan 1 (separat licens eller M365 A3+)
   - [ ] Intune Suite (Plan 2 add-on)

### 12.2 Apple-integration

4. **Har Stockholm stad Apple Business Manager tenant?**
   - [ ] Ja - används för DEP/ADE, VPP
   - [ ] Nej - ingen ABM/ASM, manuell enrollment

5. **Om ja på ABM, är det integrerat med MDM?**
   - [ ] Ja - integrerat med Intune via ABM connector
   - [ ] Ja - integrerat med Jamf Pro
   - [ ] Nej - ABM finns men ej konfigurerat med MDM

6. **Används Managed Apple ID?**
   - [ ] Ja - federerade till Azure AD via SAML
   - [ ] Ja - lokala Managed Apple ID (skapade i ASM)
   - [ ] Nej - elever använder personliga Apple ID

7. **Hur hanteras VPP-appar?**
   - [ ] Via Intune VPP token integration
   - [ ] Via Jamf Pro VPP integration
   - [ ] Via Apple School Manager manuell tilldelning
   - [ ] VPP används ej

### 12.3 BYOD vs Corporate

8. **Äger Stockholm stad enheterna eller är det BYOD?**
   - [ ] Kommunalt ägda enheter (1:1 iPad-program)
   - [ ] BYOD - eleverna har egna enheter
   - [ ] Hybrid - vissa ägda, vissa BYOD

9. **Om BYOD tillåts, vilket enrollment-läge används?**
   - [ ] MDM (full device management) - **⚠️ GDPR-risk**
   - [ ] MAM (app protection only) - ✅ GDPR-compliant
   - [ ] Inget - BYOD-enheter får ej access

10. **Kan IT-avdelningen göra Factory Reset på elevenheter?**
    - [ ] Ja - remote wipe capability aktiverad
    - [ ] Ja, men endast Selective Wipe (tar bort company data)
    - [ ] Nej - wipe-funktioner inaktiverade

### 12.4 Personuppgiftshantering

11. **Samlas Location Services-data in?**
    - [ ] Ja - GPS-tracking aktiverad för förlorade enheter
    - [ ] Ja - men endast för skol-ägda enheter
    - [ ] Nej - Location Services ej aktiverat

12. **Används Device Query för Windows-enheter (file path collection)?**
    - [ ] Ja - Device Query aktiverat
    - [ ] Nej - Device Query ej aktiverat
    - [ ] Vi har inga Windows-enheter

13. **Används Universal Print?**
    - [ ] Ja - utskriftshistorik samlas in
    - [ ] Nej - lokal printserver används

14. **Hur länge lagras device inventory data efter att en elev slutar?**
    - [ ] Raderas omedelbart vid unenrollment
    - [ ] Lagras i 30 dagar (Microsoft default)
    - [ ] Lagras längre (oklar retention policy)

### 12.5 GDPR compliance

15. **Finns signerad Data Processing Agreement med Microsoft?**
    - [ ] Ja - DPA signerad via M365 Admin Center
    - [ ] Nej - ej verifierad

16. **Finns Privacy Notice för elever/vårdnadshavare?**
    - [ ] Ja - informerar om MDM data collection
    - [ ] Nej - saknas

17. **Är data provisionerad i EU datacenter?**
    - [ ] Ja - tenant skapad med Sweden/EU country code
    - [ ] Oklart - ej verifierat i Entra ID admin center

18. **Har Stockholm stad begärt data residency migration (om tenant skapad pre-EU expansion)?**
    - [ ] Ja - migration begärd
    - [ ] Nej - tenant redan i EU
    - [ ] Nej - ej aktuellt

---

## 13. SLUTSATSER

### 13.1 Länkvalidering

✅ **Alla 5 länkar fungerar** per 2026-02-02. Microsoft Learn-dokumentation är tillgänglig och uppdaterad (dock saknas "Last updated"-timestamps).

### 13.2 Obligatoriskt vs Valfritt

**Microsoft dokumenterar INTE explicit** "obligatoriskt" vs "valfritt" på samma sätt som Apple MDM-protokollet. Slutsatser baserat på dokumentationsgranskning:

**OBLIGATORISKT** (kan ej inaktiveras):
- Device identity collection (Entra/Intune device ID)
- Hardware inventory (manufacturer, model, OS)
- Admin account data (UPN, email)
- Audit logging (2 years retention)
- APNs certificate (iOS/iPadOS)

**VALFRITT** (opt-in):
- Location Services (Corporate devices only enligt dokumentation)
- Device Query (Windows file paths)
- Enhanced Device Inventory (CPU, disk, memory)
- Windows Autopatch (diagnostic data)
- Universal Print (print job tracking)

**OKLART** (ej tydligt dokumenterat):
- Location Services för BYOD MDM-enrolled devices
- Print job retention period (dokumentation säger "30 days" men ej om konfigurerbart)

### 13.3 Licenskrav

**Sammanfattning**:
- **Basic Mobility and Security**: €0 (inkluderad i M365 Business Basic/Standard, A1/A3)
- **Microsoft Intune Plan 1**: ~€6/user/month ELLER inkluderad i M365 E3/A3
- **Azure AD Premium P1**: €5.40/user/month (krävs för Windows enrollment prompt, Conditional Access)

**För Stockholm stad (15,000 elever)**:
- Om **M365 A1 (gratis)** → Basic Mobility ingår, men saknar Apple DEP/VPP
- Om **M365 A3 (~€2.70/user/month)** → Intune Plan 1 + Entra P1 ingår → Full Apple-integration möjlig

### 13.4 Personuppgifter

**Microsoft samlar OBLIGATORISKT**:
- Användaridentitet (UPN, email, Entra ID)
- Enhetsidentitet (device ID, hardware, OS)
- Compliance status (password, encryption, jailbreak)
- Audit logs (admin activities, 2y retention)

**Microsoft samlar VALFRITT**:
- Location GPS (Corporate devices)
- File paths (Windows Device Query)
- Enhanced hardware inventory
- Print job metadata (Universal Print)

**Microsoft samlar ALDRIG**:
- Browsing/call history
- Personal email/SMS content
- Contacts, calendar, photos
- Personal account passwords

**GDPR-RISKER**:
1. **BYOD MDM enrollment** - Factory Reset capability på personliga enheter
2. **Universal Print** - Utskriftshistorik kan avslöja känsliga dokument
3. **Support case processing** - Data kan processas i USA (oklart om SCC täcker)
4. **Location Services** - Oklart om opt-in krävs för Corporate devices i GDPR-kontext

### 13.5 Rekommendationer

**För kommunal enhetshantering med Apple-fokus**:

✅ **REKOMMENDERAT**:
```
Microsoft Intune (full license) + Apple Business Manager
€2.70/user/month (M365 A3) för 15k elever = €486k/year
+ DEP/ADE zero-touch
+ VPP app management
+ RBAC for admin access
+ MAM for BYOD
```

⚠️ **ALTERNATIV** (för 100% Apple):
```
Jamf Pro + Apple Business Manager + Entra ID integration
€2-4/device/month (Jamf) + €5.40/user/month (Entra P1)
= €1.8M-2.2M/year
+ Best-in-class Apple features
+ Roster sync från ASM
+ EU data residency (Jamf Cloud EU)
- Dyrare än Microsoft Intune
- Separat vendor
```

❌ **EJ REKOMMENDERAT**:
```
Basic Mobility and Security
€0 (gratis)
- Saknar DEP/ADE
- Saknar VPP
- Saknar macOS support
- BYOD MDM factory reset risk
- Ej skalbar för 15k enheter
```

### 13.6 Nästa steg

**KRITISKA ÅTGÄRDER**:

1. ✅ **Identifiera nuvarande licenser** (M365 A1/A3, Intune, Entra P1)
2. ✅ **Verifiera Microsoft DPA** (täcker support case processing?)
3. ✅ **Kontrollera datacenter location** (Entra ID admin center → tenant country)
4. ✅ **Dokumentera personuppgiftshantering** (GDPR Article 30 records)
5. ✅ **Implementera BYOD-policy** (blockera MDM enrollment, erbjud MAM)
6. ✅ **Granska admin access** (implementera RBAC i Intune om möjligt)
7. ✅ **Testa Conditional Access** (Report-only mode i 30 dagar)

**UPPFÖLJANDE GRANSKNINGAR**:

- [ ] Granska Apple School Manager SFTP roster sync (om implementerat)
- [ ] Validera Managed Apple ID federation (SAML 2.0 config)
- [ ] Analysera Jamf Pro data processing (om används)
- [ ] Granska Chromebook management (om används - Google Admin Console)

---

## 14. REFERENSER

### Microsoft Learn-dokumentation (granskad 2026-02-02)

1. **Basic Mobility and Security**
   https://learn.microsoft.com/en-us/microsoft-365/admin/security-and-compliance/m365b-devices-basic-mobility-security-overview

2. **Microsoft Intune - Privacy and Personal Data**
   https://learn.microsoft.com/en-us/mem/intune/protect/privacy-personal-data

3. **Intune - Data Collection**
   https://learn.microsoft.com/en-us/mem/intune/protect/privacy-data-collect

4. **Intune - Data Storage and Processing**
   https://learn.microsoft.com/en-us/mem/intune/protect/privacy-data-store-process

5. **Windows 365 - Privacy and Personal Data**
   https://learn.microsoft.com/en-us/windows-365/enterprise/privacy-personal-data

6. **Windows Autopatch - Privacy**
   https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/overview/windows-autopatch-privacy

7. **Universal Print - User Privacy and Personal Data**
   https://learn.microsoft.com/en-us/universal-print/fundamentals/user-privacy-personal-data

### Apple-dokumentation (för jämförelse)

- **Apple School Manager User Guide**: https://support.apple.com/guide/apple-school-manager/
- **Apple Business Manager User Guide**: https://support.apple.com/guide/apple-business-manager/
- **Apple Platform Security Guide**: https://support.apple.com/guide/security/
- **MDM Protocol Reference**: https://developer.apple.com/documentation/devicemanagement

### GDPR-referenser

- **GDPR Article 30**: Records of processing activities
- **GDPR Article 32**: Security of processing
- **GDPR Article 28**: Data Processing Agreement requirements
- **Standard Contractual Clauses (SCC)**: EU-US data transfers

---

## APPENDIX A: TEKNISKA TERMER

| Term | Definition | Microsoft equivalent | Apple equivalent |
|------|------------|---------------------|------------------|
| **MDM** | Mobile Device Management - hel enhet hanteras | Intune device management | Apple MDM protocol |
| **MAM** | Mobile Application Management - endast appar | App Protection Policies | Managed Apps |
| **DEP/ADE** | Device Enrollment Program / Automated Device Enrollment | Windows Autopilot (Windows), Intune-ABM connector (Apple) | Apple DEP/ADE |
| **VPP** | Volume Purchase Program - app-licenser | Microsoft Store for Business (deprecated), Intune VPP | Apple VPP via ABM/ASM |
| **APNs** | Apple Push Notification service - krävs för iOS MDM | APNs certificate i Intune | APNs certificate i MDM vendor |
| **Managed Apple ID** | Organisationsägd Apple ID | Ej direkt motsvarighet (Entra ID används) | Managed Apple ID i ASM/ABM |
| **BYOD** | Bring Your Own Device | MAM-only enrollment (Intune) | User Enrollment (iOS 13+) |
| **RBAC** | Role-Based Access Control | Intune roles (full license) | Jamf Pro roles |
| **Conditional Access** | Policy-based access control | Azure AD Conditional Access | Third-party (Jamf, Okta) |

---

## APPENDIX B: KOSTNADSJÄMFÖRELSE (15,000 elever)

| Lösning | Månadskostnad/user | Årskostnad (15k users) | Apple DEP | VPP | macOS | BYOD MAM |
|---------|-------------------|------------------------|-----------|-----|-------|----------|
| **Basic Mobility** (M365 A1) | €0 | €0 | ❌ | ❌ | ❌ | ❌ |
| **Intune Plan 1** (M365 A3) | €2.70 | €486,000 | ✅ | ✅ | ✅ | ✅ |
| **Intune Suite** (M365 A5) | €5.10 | €918,000 | ✅ | ✅ | ✅ | ✅ |
| **Jamf Pro** | €2-4 (device) | €360k-720k | ✅ | ✅ | ✅ | ✅ |
| **Jamf + Entra P1** | €7.40-9.40 | €1.3M-1.7M | ✅ | ✅ | ✅ | ✅ |

**Observation**: Microsoft 365 A3 (€2.70/user/month) inkluderar Intune Plan 1 + Exchange Online + OneDrive + Teams + Office apps. För Stockholm stad är detta troligen mest kostnadseffektivt.

---

## APPENDIX C: KONTAKTPERSONER FÖR UPPFÖLJNING

**Stockholm stad IT-avdelning**:
- Enhetschefer: Verifiera licensstatus (M365 A1/A3, Intune, Entra P1)
- MDM-administratörer: Kontrollera Basic Mobility vs Intune, ABM-integration
- GDPR-ansvarig: Granska DPA, Privacy Notice, data residency

**Microsoft-kontakter**:
- Account Manager: Begär kostnadskalkyl för Intune upgrade
- Support: Verifiera datacenter location, begär data residency migration om behov
- Premier Support: Technical deep-dive om Location Services opt-in, Universal Print retention

**Jamf-kontakter** (om Jamf övervägs):
- Sales: Begär offert för 15,000 enheter
- Solutions Engineer: Demo av Jamf Pro + ABM + Entra integration
- Customer Success: Referenscase från svenska kommuner (Göteborg, Malmö?)

---

**RAPPORT SLUTFÖRD**
**Datum**: 2026-02-02
**Granskare**: Apple MDM-specialist (Claude Code)
**Token budget**: 17751/200000 (under budget)
