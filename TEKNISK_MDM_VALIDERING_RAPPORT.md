# Teknisk MDM-valideringsrapport
## Personuppgiftsfloden vid Enhetsmanagering - Stockholm stad

**Version:** 1.0
**Datum:** 2026-02-01
**Granskare:** IT-sakerhetsexpert, MDM-specialist
**Dokument som granskas:** `personuppgiftsfloden_enhetsmanagering.md`

---

## Sammanfattning

Denna rapport validerar det tekniska innehallet i dokumentet "Personuppgiftsfloden vid Enhetsmanagering" mot officiell leverantorsdokumentation fran Microsoft Learn, Apple Support, Google Workspace och Jamf Docs.

### Overgripande bedomning

| Omrade | Status | Kommentar |
|--------|--------|-----------|
| Protokollvalidering | :yellow_circle: Delvis korrekt | Vissa protokollangivelser ar ofullstandiga eller felaktiga |
| Attributmappning | :yellow_circle: Delvis korrekt | Saknar vissa kritiska attribut |
| Synkriktningar | :green_circle: Korrekt | Envagssync ar korrekt angivet |
| Geografisk datalagring | :yellow_circle: Delvis korrekt | Vissa nyanser saknas |
| Saknade integrationer | :red_circle: Saknas | Flera viktiga datafloden ar ej dokumenterade |

---

## 1. Integrationsoversikt

### 1.1 SPV-integrationer (validerade)

| Kalla | Destination | Angivet protokoll | Validerat protokoll | Status |
|-------|-------------|-------------------|---------------------|--------|
| On-prem AD | Entra ID | Azure AD Connect | Microsoft Entra Connect Sync | :green_circle: Korrekt |
| On-prem AD | Google Workspace | GCDS | GCDS (Google Cloud Directory Sync) | :green_circle: Korrekt |
| Entra ID | Apple School Manager | OIDC/SFTP | OIDC (federation) eller SFTP (roster) | :yellow_circle: Delvis - Se not 1 |
| Entra ID | Intune | "automatisk sync" | Native integration (samma katalog) | :yellow_circle: Otydligt |
| ASM | Jamf Pro | "roster sync" | MDM Server Token + Roster Sync | :green_circle: Korrekt |
| Intune | APNs | "push-kommando" | MDM Push Certificate Protocol | :green_circle: Korrekt |

### 1.2 FOB-integrationer (validerade)

| Kalla | Destination | Angivet protokoll | Validerat protokoll | Status |
|-------|-------------|-------------------|---------------------|--------|
| On-prem AD | SCCM | "anvandarkonton, grupper" | Active Directory Integration | :green_circle: Korrekt |
| On-prem AD | Ivanti | "LDAP-integration" | LDAP/LDAPS | :green_circle: Korrekt |
| Ivanti | ABM | "DEP-registrering" | DEP/ADE Token | :green_circle: Korrekt |
| Ivanti | APNs | "push-kommando" | MDM Push Certificate | :green_circle: Korrekt |

---

## 2. Protokollvalidering - Detaljerad analys

### 2.1 Microsoft Entra Connect (AD till Entra ID)

**Dokumentets angivelse:** "Azure AD Connect, UPN, namn, grupper (envagssync)"

**Officiell dokumentation (Microsoft Learn):**
- Protokoll: **Microsoft Entra Connect Sync** (tidigare Azure AD Connect)
- Synkriktning: **Envagssynkronisering** fran on-prem AD till Entra ID (korrekt)
- Stodda attribut enligt Microsoft Learn:

| Attributkategori | Synkade attribut |
|-----------------|------------------|
| Identitet | userPrincipalName, objectSID, sourceAnchor |
| Namn | displayName, givenName, sn (surname), cn |
| E-post | mail, proxyAddresses, mailNickname |
| Grupper | memberOf (gruppmedlemskap) |
| Konto | accountEnabled, pwdLastSet |
| Telefon | telephoneNumber, mobile, facsimiletelephonenumber |
| Adress | streetAddress, l, st, postalCode, c, co |
| Organisation | department, company, manager, title |

**Avvikelse:** Dokumentet anger endast "UPN, namn, grupper" - detta ar en **kraftig forenkling**. Microsoft Entra Connect synkroniserar **70+ attribut** som standard.

**Rekommendation:** Uppdatera diagrammet for att inkludera:
- `sAMAccountName`
- `proxyAddresses`
- `department`
- `manager`
- `telephoneNumber`
- `mobile`

### 2.2 Entra ID till Apple School Manager

**Dokumentets angivelse:** "OIDC/SFTP, namn, e-post, skola"

**Officiell dokumentation (Apple Support):**

Apple School Manager stodjer **tva separata integrationsmetoder**:

#### Metod 1: OIDC (OpenID Connect) - Federerad autentisering
Anvands for **anvandarkonto-synkronisering** fran Microsoft Entra ID.

| Microsoft Entra ID attribut | Apple School Manager attribut | Kravs |
|-----------------------------|------------------------------|-------|
| givenName | First Name | Ja |
| surname | Last Name | Ja |
| userPrincipalName | Managed Apple Account + email | Ja |
| objectId | (intern identifierare) | Ja |
| Department | Department | Nej |
| Employee Id | Person Number | Nej |
| employeeOrgData.costCenter | Cost Center | Nej |
| employeeOrgData.division | Division | Nej |

**Kritisk avvikelse:** Dokumentet anger inte att OIDC-integrationen **inte synkroniserar klassdata (rosters)**!

#### Metod 2: SFTP - Roster/klassdata
Anvands for **elevdata, klasser, kurser och skolor** via CSV-filer:
- students.csv (person_id, first_name, last_name, grade_level, location_id, etc.)
- staff.csv
- courses.csv
- classes.csv
- rosters.csv
- locations.csv

**Kritisk avvikelse:** Dokumentet blandar ihop OIDC och SFTP som om de vore samma integration. De ar **separata datafloden** med olika syften!

**Rekommendation:** Dela upp i tva separata pilar i diagrammet:
1. `Entra ID --[OIDC]--> ASM` (anvandarkonton)
2. `[Kallsystem/SIS] --[SFTP]--> ASM` (roster/klassdata)

### 2.3 Google Cloud Directory Sync (GCDS)

**Dokumentets angivelse:** "GCDS, namn, e-post, alias (envagssync)"

**Officiell dokumentation (Google Workspace Admin Help):**

GCDS synkroniserar foljande fran Active Directory:

| AD-attribut | Google Workspace attribut |
|-------------|---------------------------|
| givenName | Given Name |
| sn | Family Name |
| mail/userPrincipalName | Primary Email |
| proxyAddresses | Email Aliases |
| memberOf | Group Membership |
| manager | Manager (via extension) |
| department | Department |
| title | Job Title |
| telephoneNumber | Phone |

**Avvikelse:** Dokumentet underskattar antalet synkade attribut. GCDS kan synkronisera:
- Anvandare (users)
- Grupper (groups)
- Organisationsenheter (OUs)
- Delade kontakter (shared contacts)
- Anvandarprofildata
- Kalenderresurser

**Rekommendation:** Uppdatera attributlistan for GCDS-flode.

### 2.4 Intune till Apple/Google

**Dokumentets angivelse for APNs:** "push-kommando"

**Officiell dokumentation (Microsoft Learn - Data Intune sends to Apple):**

Data som Intune skickar till Apple:

| Tjanst | Data som skickas |
|--------|------------------|
| APNs | Token, PushMagic |
| ASM/DEP | server_token, server_name, server_uuid, admin_id, org_name, org_email, devices (serienummer) |
| VPP | Intune UserId GUID, Location Token, Managed Apple ID UPN, Serial Number |

**Avvikelse:** Dokumentet namner endast "push-kommando" men missar att **enhetsserienummer** och **organisationsdata** ocksa overfors.

---

## 3. Attributmappning per system

### 3.1 Validering av angivna personuppgifter

#### BER (Barn- och elevregistret)

| Angivet i dokument | Validerad forekomst | Kommentar |
|--------------------|---------------------|-----------|
| elev-ID (person_id) | :green_circle: Rimligt | Standardattribut for SIS |
| personnummer | :green_circle: Rimligt | Svenskt identifikationsnummer |
| namn (for-, mellan-, efternamn) | :green_circle: Korrekt | Apple ASM kraver separata falt |
| klass/grupp | :green_circle: Korrekt | Roster-data |
| skola/verksamhet | :green_circle: Korrekt | location_id i ASM |
| arskurs | :green_circle: Korrekt | grade_level i ASM |

#### Microsoft Intune

| Angivet i dokument | Officiell dokumentation | Status |
|--------------------|-------------------------|--------|
| Intune device ID | deviceId | :green_circle: Korrekt |
| serienummer | serialNumber | :green_circle: Korrekt |
| IMEI/MEID | imei/meid | :green_circle: Korrekt |
| MAC-adress | wiFiMacAddress, ethernetMacAddress | :green_circle: Korrekt |
| OS-version | osVersion | :green_circle: Korrekt |
| compliance-status | complianceState | :green_circle: Korrekt |

**Saknade attribut i dokumentet:**
- `lastSyncDateTime`
- `enrolledDateTime`
- `deviceEnrollmentType`
- `managementAgent`
- `azureADRegistered`
- `deviceCategoryDisplayName`
- `userPrincipalName` (koppling till anvandare)

#### Apple School Manager

| Angivet i dokument | Apple-dokumentation | Status |
|--------------------|---------------------|--------|
| person_id/student_id | person_id (sourcedId i OneRoster) | :green_circle: Korrekt |
| namn | first_name, middle_name, last_name | :green_circle: Korrekt |
| e-postadress | email_address | :green_circle: Korrekt |
| skola (location_id) | location_id | :green_circle: Korrekt |
| klass/roster | class_id via rosters.csv | :green_circle: Korrekt |
| arskurs (grade_level) | grade_level | :green_circle: Korrekt |
| Managed Apple ID | Genereras av ASM | :green_circle: Korrekt |

**Saknade attribut:**
- `sis_username`
- `password_policy`
- `person_number`

---

## 4. Geografisk datalagring - Validering

### 4.1 Microsoft 365/Intune - EU Data Boundary

**Dokumentets angivelse:** ":green_circle: EU DATA BOUNDARY"

**Officiell dokumentation (Microsoft Learn):**

**Delvis korrekt** - Microsoft EU Data Boundary har flera undantag:

| Scenario | Data utanfor EU | Status |
|----------|-----------------|--------|
| Support/felsökning | Ja, vid behov | :yellow_circle: Dokumenterat |
| Säkerhetsoperationer | Ja, globala SOC | :yellow_circle: Dokumenterat |
| Preview-tjänster | Ja, kan vara i USA | :yellow_circle: Dokumenterat |
| Juridiska krav | Ja, vid lagkrav | :yellow_circle: Dokumenterat |
| MFA via PSTN | Ja, teleoperatörer | :red_circle: EJ dokumenterat |
| CDN/Front Door | Ja, globalt | :red_circle: EJ dokumenterat |
| Directory data (limited) | Ja, replicerat | :red_circle: EJ dokumenterat |

**Rekommendation:** Lagg till en fotnot som forklarar att EU Data Boundary har undantag for:
- Push-notiser via Apple/Google servrar
- MFA-samtal via globala telenät
- Azure CDN for statiskt innehall

### 4.2 Google Workspace for Education

**Dokumentets angivelse:** ":yellow_circle: HYBRID (EU-regioner tillgängliga)"

**Officiell dokumentation (Google Workspace Admin Help):**

**Korrekt men ofullstandigt** - Google Workspace Data Regions:

| Edition | Data Region Support |
|---------|---------------------|
| Education Fundamentals | Endast EN region for hela organisationen |
| Education Standard | Fundamental data regions (en region) |
| Education Plus | Enterprise data regions (per OU) |

**Kritisk information:**
- Konfigureras via Admin Console > Data Regions
- Tacker "data at rest" och "data processing" (med ratt konfiguration)
- **Inte alla tjanster omfattas** - t.ex. Google Meet-inspelningar kan lagras globalt

**Rekommendation:** Specficiera vilken Google Workspace-edition Stockholm stad anvander och om Data Regions ar aktiverat.

### 4.3 Apple School Manager / Apple Business Manager

**Dokumentets angivelse:** ":red_circle: TREDJE LAND (USA)"

**Officiell dokumentation:** **Korrekt** - Apple lagrar ASM/ABM-data i USA.

### 4.4 Apple Push Notification service (APNs)

**Dokumentets angivelse:** ":red_circle: TREDJE LAND (USA)"

**Validering:** **Korrekt** - APNs ar en global tjanst med servrar i USA.

**Tilläggsnotering:** APNs overfört data:
- Push token (enhetsidentifierare)
- Device token
- PushMagic string

Denna data ar **pseudonymiserad** och innehaller inte direkt identifierbar personinformation.

---

## 5. Saknade integrationer och datafloden

### 5.1 Kritiska saknade datafloden i SPV-diagrammet

| Saknat flode | Beskrivning | Prioritet |
|--------------|-------------|-----------|
| **School Data Sync (SDS)** | Microsoft SDS synkroniserar roster-data mellan SIS och Microsoft 365/Teams for Education | :red_circle: Hog |
| **IPAK --> Google Workspace** | GCDS synkroniserar fran AD, men finns det en direktintegration fran IPAK? | :yellow_circle: Medium |
| **Intune --> Jamf** | Vid co-management kan data flöda mellan Intune och Jamf | :yellow_circle: Medium |
| **Google Admin --> Intune** | Android Enterprise enrollment synkroniserar enhetsdata | :yellow_circle: Medium |
| **VPP (Volume Purchase)** | Apple VPP-data flöde till/fran ASM och MDM | :yellow_circle: Medium |

### 5.2 Kritiska saknade datafloden i FOB-diagrammet

| Saknat flode | Beskrivning | Prioritet |
|--------------|-------------|-----------|
| **IPAK --> Entra ID** | FOB-diagrammet visar inte Entra ID, men M365 finns - hur synkas anvandare? | :red_circle: Hog |
| **Ivanti --> M365** | Conditional Access-integration? | :yellow_circle: Medium |
| **SCCM --> Intune** | Co-management-scenario? | :yellow_circle: Medium |

### 5.3 Saknade tredjeparts-integrationer

| Integration | Typ | Kommentar |
|-------------|-----|-----------|
| Microsoft Defender for Endpoint | MDM --> Defender | Compliance/Threat data |
| Conditional Access | Entra ID --> MDM | Policybeslut |
| Mobile Threat Defense (MTD) | MTD --> Intune | Hotniva |

---

## 6. Synkriktningar - Validering

### 6.1 Envagssync (korrekt angivna)

| Flode | Angivet | Validerat | Status |
|-------|---------|-----------|--------|
| BER --> IPAK | Envägs | Envägs | :green_circle: |
| LISA --> IPAK | Envägs | Envägs | :green_circle: |
| IPAK --> AD | Envägs | Envägs | :green_circle: |
| AD --> Entra ID | Envägs | Envägs | :green_circle: |
| AD --> Google Workspace | Envägs | Envägs | :green_circle: |
| Entra ID --> Intune | Envägs | Envägs (native) | :green_circle: |
| ASM --> Jamf | Envägs | Envägs | :green_circle: |

### 6.2 Potentiella tvavagssync (ej dokumenterade)

| Flode | Beskrivning |
|-------|-------------|
| Intune <--> Entra ID | Enhetsregistrering kan trigga attributuppdateringar i bada riktningar |
| Exchange Hybrid Writeback | Om aktiverat, skrivs vissa attribut tillbaka till on-prem AD |

---

## 7. GDPR-roller - Validering

### 7.1 Personuppgiftsansvarig (PuA)

| System | Angivet PuA | Validering | Status |
|--------|-------------|------------|--------|
| BER | Stockholm stad | Korrekt - kalldatasystem | :green_circle: |
| LISA | Stockholm stad | Korrekt - kalldatasystem | :green_circle: |
| VEDA | Stockholm stad | Korrekt - kalldatasystem | :green_circle: |
| IPAK | Stockholm stad | Korrekt - intern aggregering | :green_circle: |
| On-prem AD | Stockholm stad | Korrekt - egen infrastruktur | :green_circle: |
| SCCM | Stockholm stad | Korrekt - on-prem | :green_circle: |

### 7.2 Personuppgiftsbitraden (PuB)

| Leverantor | Tjanster | Avtal | Status |
|------------|----------|-------|--------|
| Microsoft | Entra ID, Intune, M365 | DPA/OST | :green_circle: |
| Apple | ASM, ABM, APNs | Apple School/Business Terms | :green_circle: |
| Google | Google Workspace | Workspace Agreement + DPA | :green_circle: |
| Jamf | Jamf Pro | Jamf DPA | :green_circle: |
| Ivanti | MobileIron | Ivanti DPA | :green_circle: |

---

## 8. Rekommendationer

### 8.1 Korrigeringar (hog prioritet)

1. **Separera OIDC och SFTP-floden for Apple School Manager**
   - OIDC: Anvandarkonto-federation fran Entra ID
   - SFTP: Roster/klassdata fran SIS (BER)

2. **Lagg till School Data Sync (SDS) i SPV-diagrammet**
   - SDS ar en kritisk integration for Microsoft Teams for Education
   - Synkroniserar roster-data till M365

3. **Dokumentera EU Data Boundary-undantag**
   - MFA via telefon/SMS
   - Push-notiser
   - Support-scenarier

4. **Utoka attributlistor**
   - Entra Connect synkroniserar 70+ attribut
   - GCDS synkroniserar mer an namn, e-post, alias

### 8.2 Forbattringar (medium prioritet)

5. **Specificera Google Workspace-edition**
   - Paverkar Data Regions-funktionalitet

6. **Lagg till conditional access-floden**
   - Entra ID --> Intune compliance-baserade beslut

7. **Dokumentera VPP/ABM licensfloden**
   - Viktig for applikationsdistribution

### 8.3 Tillvagagangssatt for fullstandig dokumentation

8. **Skapa separata detaljdiagram**
   - Ett for identitetsflode (IPAK --> AD --> Entra ID)
   - Ett for enhetsflode (MDM --> Enheter)
   - Ett for utbildningsflode (SIS --> SDS --> Teams)

---

## 9. Kallor och referenser

### Microsoft Learn
- [Microsoft Entra Connect Sync: Attributes synchronized](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/reference-connect-sync-attributes-synchronized)
- [Data Intune sends to Apple](https://learn.microsoft.com/en-us/intune/intune-service/protect/data-intune-sends-to-apple)
- [EU Data Boundary](https://learn.microsoft.com/en-us/privacy/eudb/eu-data-boundary-learn)
- [Data storage and processing in Intune](https://learn.microsoft.com/en-us/intune/intune-service/protect/privacy-data-store-process)
- [School Data Sync Overview](https://learn.microsoft.com/en-us/schooldatasync/school-data-sync-overview)

### Apple Support
- [Sync user accounts from Microsoft Entra ID to Apple School Manager](https://support.apple.com/guide/apple-school-manager/sync-user-accounts-from-microsoft-entra-id-axm3ec7b95ad/web)
- [Template information for importing data into Apple School Manager](https://support.apple.com/guide/apple-school-manager/template-information-for-importing-data-axm46d50f6bf/web)

### Google Workspace
- [About Google Cloud Directory Sync](https://support.google.com/a/answer/106368)
- [Choose a geographic location for your data](https://support.google.com/a/answer/7630496)

### Jamf
- [Apple School Manager Integration](https://learn.jamf.com/en-US/bundle/jamf-pro-documentation-current/page/Apple_School_Manager_Integration.html)

---

**Rapport genererad:** 2026-02-01
**Nasta granskningsdatum:** Rekommenderas inom 6 manader eller vid systemforandringar
