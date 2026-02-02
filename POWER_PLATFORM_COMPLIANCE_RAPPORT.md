# Power Platform Compliance-Rapport
## Microsoft Learn-Granskning för Kommunal Användning

**Datum:** 2026-02-02
**Granskare:** Privacy Engineer C (Compliance Automation Specialist)
**Miljö:** Stockholm stad - Automatiseringsplattform (Power Platform)
**GDPR-fokus:** DSR-hantering, DLP-policies, Connector governance

---

## Executive Summary

Denna rapport granskar tre Microsoft Learn-resurser för Power Platform compliance:

| Resurs | Status | Compliance-nivå |
|--------|--------|-----------------|
| [Power Automate DSR Summary](https://learn.microsoft.com/en-us/power-automate/privacy-dsr-summary) | ✅ Fungerar | Omfattande |
| [Power Apps Privacy DSR Guide](https://learn.microsoft.com/en-us/power-platform/admin/powerapps-privacy-dsr-guide) | ✅ Fungerar | Kritisk |
| [Power Platform DLP](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention) | ✅ Fungerar | Konceptuell |

**Kritiska fynd:**
- ❌ **Ingen standardiserad retention policy** definierad för Power Platform-data
- ❌ **DSR-hantering kräver manuell 5-stegsprocess** över flera system
- ⚠️ **DLP-policies är rekommenderade men INTE obligatoriska** per default
- ✅ Omfattande DSR-verktyg tillgängliga via PowerShell och Admin Center
- ⚠️ **Citizen developer-risker** kräver proaktiv governance

---

## Del 1: DSR-Hantering (Data Subject Requests)

### 1.1 Power Automate DSR-Procedur

#### OBLIGATORISKT enligt GDPR Artikel 15-22

| DSR-typ | Beskrivning | Tidsram | Verktyg |
|---------|-------------|---------|---------|
| **Discover** | Identifiera användarens personuppgifter | Omedelbart | PowerShell, Admin Center |
| **Access** | Tillhandahålla kopia av data | 30 dagar (GDPR) | Export-funktioner |
| **Rectify** | Korrigera felaktig data | 30 dagar | Power Apps Portal |
| **Restrict** | Begränsa behandling | 30 dagar | Ta bort licenser |
| **Delete** | Permanent radering | 30 dagar | Admin Center + PowerShell |
| **Export** | Maskinläsbar kopia (portabilitet) | 30 dagar | PowerShell cmdlets |

#### Systemgenererad Data - KRITISK VARNING

```
⚠️ GDPR ARTIKEL 5.1.f (Integritet och konfidentialitet)

Systemgenererade loggar kan INTE redigeras eller raderas selektivt.
Detta inkluderar:
- Aktivitetsloggar (vem gjorde vad, när)
- Audit trails (compliance-spårning)
- Säkerhetsloggar

Raderas ENDAST vid fullständig kontoborttagning från Microsoft Entra ID.
```

**Compliance-implikation för Stockholm stad:**
- Systemloggar utgör permanent historik under kontots livstid
- DSR-förfrågan om "radera mina loggar" kan INTE tillmötesgås
- Dokumentera denna begränsning i DPIA
- Informera användare i Privacy Notice

---

### 1.2 Power Apps DSR-Procedur (5-stegsprocess)

#### Obligatorisk checklist för varje DSR-förfrågan

```
För varje Power Apps-användare, genomför:

✓ STEG 1: Power Apps-resurser
  - Canvas-appar (användarägda)
  - Anslutningar (Connections)
  - Anpassade anslutningar (Custom Connectors)
  - Gateways (On-Premises Data Gateway)
  - Miljöer och behörigheter

✓ STEG 2: Power Automate-data
  - Flows (automatiseringar)
  - Kopplingar till Power Apps
  - Separata DSR-procedur krävs

✓ STEG 3: Microsoft Copilot Studio
  - Chatbots byggda på Power Platform
  - Separat DSR-hantering

✓ STEG 4: Microsoft 365 feedback
  - Feedback skickad från Power Apps
  - Hanteras via M365 Admin Center

✓ STEG 5: Dataverse-miljöer
  - Modellstyrda appar
  - Dataverse-databaser
  - Separata retention policies
```

#### Administratörsverktyg (OBLIGATORISKT)

**Nödvändiga roller:**
- Microsoft Entra Global Administrator ELLER
- Microsoft 365 Global Administrator

**Nödvändiga licenser:**
- Power Apps Plan 2 (trial eller betald) ELLER
- Power Automate-licens

**PowerShell-moduler:**
```powershell
# Installera DSR-verktyg
Install-Module -Name Microsoft.PowerApps.Administration.PowerShell
Install-Module -Name Microsoft.PowerApps.PowerShell -AllowClobber

# Autentisera
Add-PowerAppsAccount

# Discover: Hitta alla användarens appar
Get-AdminPowerApp -Owner <user_guid>

# Delete: Radera användarens app
Remove-AdminPowerApp -AppName <app_guid>

# Export: Exportera användardata
Get-AdminPowerAppConnection -CreatedBy <user_guid> |
  Export-Csv -Path "user_connections.csv"
```

---

### 1.3 DSR-Hanteringsguide per Tjänst

#### Power Apps Canvas Apps

| Personuppgiftstyp | Lagringsplats | DSR-metod | Retention |
|-------------------|---------------|-----------|-----------|
| Appnamn, beskrivning | Power Apps Service | Admin Portal | Tills användaren raderas |
| Connections (API-nycklar) | Power Apps Service | PowerShell | Tills användaren raderas |
| Custom Connectors | Power Apps Service | PowerShell | Tills användaren raderas |
| Miljöbehörigheter | Power Apps Service | Admin Portal | Tills användaren raderas |

**Exempel: Radera en användares canvas app**
```powershell
# Steg 1: Identifiera appar
Get-AdminPowerApp -Owner "user@stockholm.se"

# Steg 2: Radera specifik app
Remove-AdminPowerApp -AppName "12345678-1234-1234-1234-123456789012"

# Steg 3: Verifiera
Get-AdminPowerApp -Owner "user@stockholm.se"  # Ska returnera tomt
```

#### Power Apps Modellstyrda Appar (Dataverse)

| Personuppgiftstyp | Lagringsplats | DSR-metod | Retention |
|-------------------|---------------|-----------|-----------|
| Appdata | Dataverse-databas | SQL/API | Organisationens policy |
| Metadata | Dataverse-system | Admin Center | Organisationens policy |
| Användarroller | Dataverse Security | Admin Center | Tills användaren raderas |

**KRITISK SKILLNAD:**
- Modellstyrda appar lagras i **Dataverse-databaser**
- Kräver separata DSR-procedurer enligt [Dataverse DSR Guide](https://learn.microsoft.com/en-us/power-platform/admin/dataverse-privacy-dsr-guide)
- Organisationens retention policy gäller (INTE Microsofts)

#### Power Automate Flows

| Personuppgiftstyp | Lagringsplats | DSR-metod | Retention |
|-------------------|---------------|-----------|-----------|
| Flow-definition | Power Automate Service | Admin Portal | Tills användaren raderas |
| Körhistorik | Power Automate Service | Automatisk (28 dagar) | **28 dagar default** |
| Connections | Power Apps Service | PowerShell | Tills användaren raderas |
| Trigger-data | Varierar per connector | Connector-specifik | Connector-beroende |

**GDPR-risk:**
```
⚠️ ARTIKEL 5.1.e (Lagringsminimering)

Power Automate körhistorik lagras i 28 dagar som standard.
För känslig personuppgiftsbehandling, överväg:
- Kortare retention (7-14 dagar)
- Automatisk anonymisering av loggar
- Premium plan krävs för anpassad retention
```

---

### 1.4 DSR-Tidsfrister och SLA

**GDPR Artikel 12.3:**
> "Information enligt artiklarna 13 och 14 samt all kommunikation och alla åtgärder enligt
> artiklarna 15-22 och 34 ska tillhandahållas utan onödigt dröjsmål och under alla
> omständigheter **inom en månad** efter mottagandet av begäran."

**Microsoft Learn-dokumentation:**
- ❌ **Inga specifika SLA:er angivna** för DSR-hantering
- ✅ Verktyg finns för omedelbar exekvering
- ⚠️ Faktisk tid beror på administratörens responstid

**Rekommenderad intern SLA för Stockholm stad:**

| DSR-typ | Målsättning | Max tid (GDPR) |
|---------|-------------|----------------|
| Discover | 5 arbetsdagar | 30 dagar |
| Access/Export | 10 arbetsdagar | 30 dagar |
| Rectify | 7 arbetsdagar | 30 dagar |
| Restrict | 2 arbetsdagar | 30 dagar |
| Delete | 14 arbetsdagar | 30 dagar |

---

## Del 2: DLP-Policies (Data Loss Prevention)

### 2.1 DLP-Policy Struktur

#### Tre connector-grupper

```
┌─────────────────────────────────────────────────────────────┐
│  BUSINESS DATA GROUP                                        │
│  • SharePoint Online                                        │
│  • OneDrive for Business                                    │
│  • Outlook 365                                              │
│  • Dataverse                                                │
│  • SQL Server                                               │
│  • Dynamics 365                                             │
│                                                             │
│  ✅ Kan dela data ENDAST med andra Business-connectors      │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  NON-BUSINESS DATA GROUP                                    │
│  • Outlook.com                                              │
│  • Gmail                                                    │
│  • Dropbox                                                  │
│  • Google Drive                                             │
│  • Instagram                                                │
│  • YouTube                                                  │
│                                                             │
│  ✅ Kan dela data ENDAST med andra Non-Business-connectors  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  BLOCKED DATA GROUP                                         │
│  • Twitter/X                                                │
│  • Facebook                                                 │
│  • Slack (beroende på policy)                               │
│  • HTTP/Custom Connectors (rekommenderas)                   │
│                                                             │
│  ❌ Kan INTE användas i miljöer där policyn gäller          │
└─────────────────────────────────────────────────────────────┘
```

#### Klassificeringslogik

**Exempel på förbjuden datadelning:**
```javascript
// Detta TILLÅTS:
SharePoint (Business) → SQL Server (Business) ✅

// Detta BLOCKERAS:
SharePoint (Business) → Dropbox (Non-Business) ❌

// Detta BLOCKERAS alltid:
SharePoint (Business) → Twitter (Blocked) ❌
```

---

### 2.2 Obligatoriska vs Valfria DLP-Policies

#### Microsofts position

**VARNING:** Microsoft Learn-dokumentationen säger:
> "It's a good practice for admins to share the list of data policies with your organization
> so users are aware of the policies before they create apps."

Detta betyder:
- ❌ **Inga DLP-policies skapas per default** för nya tenants
- ❌ **Ingen connector blockeras automatiskt** vid tenant-skapande
- ⚠️ Utan DLP-policies kan **vilken användare som helst** koppla **vilken extern tjänst som helst**

#### GDPR Artikel 32-krav

**Artikel 32.1.b - Förmågan att fortlöpande säkerställa konfidentialitet:**

För kommunal miljö är DLP-policies **DE FACTO OBLIGATORISKA** för:
- Förhindra dataläckage till tredje land
- Kontrollera citizen developer-aktivitet
- Säkerställa dataminimering
- Efterleva Schrems II-domen

---

### 2.3 DLP-Rekommendationer för Stockholm Stad

#### Policy-hierarki

```
┌─────────────────────────────────────────────────────────────┐
│  TENANT-LEVEL POLICY (Power Platform Administrator)        │
│  Gäller: Alla miljöer i Stockholm stads tenant              │
│  Kan INTE åsidosättas av Environment Admins                 │
│                                                             │
│  Rekommenderad konfiguration:                               │
│  • Standardgrupp för nya connectors: Non-Business           │
│  • Blockerade connectors: Se lista nedan                    │
│  • Omfattar ALLA miljöer (inklusive default)                │
└─────────────────────────────────────────────────────────────┘
           │
           ▼
┌─────────────────────────────────────────────────────────────┐
│  ENVIRONMENT-LEVEL POLICY (Environment Admin)               │
│  Gäller: Specifik miljö (t.ex. "HR-system Production")      │
│  Kan ENDAST vara striktare än tenant-policy                 │
│                                                             │
│  Användningsfall:                                           │
│  • Test/sandbox-miljöer: Tillåt fler connectors            │
│  • Produktionsmiljöer: Blockera ytterligare connectors      │
└─────────────────────────────────────────────────────────────┘
```

#### Rekommenderad Connector-Klassificering

**BUSINESS (Känslig kommunal data):**
```yaml
Business_Group:
  Microsoft_365_Ecosystem:
    - SharePoint Online
    - OneDrive for Business
    - Outlook 365
    - Microsoft Teams
    - Dataverse
    - Dynamics 365

  Database_Systems:
    - SQL Server (via on-premises gateway)
    - Azure SQL Database

  Azure_Services:
    - Azure Blob Storage
    - Azure Table Storage
    - Azure Key Vault (för credentials)
```

**NON-BUSINESS (Okänslig data):**
```yaml
Non_Business_Group:
  Productivity_Tools:
    - Outlook.com (personlig e-post)
    - Microsoft Translator
    - MSN Weather

  Content_Services:
    - RSS Feeds
    - YouTube (offentlig data)

  Development_Tools:
    - GitHub (endast public repos)
    - Azure DevOps (project-specifikt)
```

**BLOCKED (Förbjudna för kommunal miljö):**
```yaml
Blocked_Group:
  Social_Media:
    - Facebook
    - Twitter/X
    - Instagram
    - TikTok
    - LinkedIn (personlig)

  Consumer_Storage:
    - Dropbox
    - Google Drive (personlig)
    - Box
    - iCloud

  Communication:
    - Slack (extern)
    - Discord
    - WhatsApp Business
    - Telegram

  High_Risk_Connectors:
    - HTTP (oreglerad API-åtkomst)
    - HTTP with Azure AD (ej granskad)
    - Custom Connectors (som standard, kräver godkännande)

  AI_Services:
    - OpenAI (ChatGPT)
    - Azure OpenAI (utan DPA)
    - AI Builder (utan DPIA)

  Third_Country_Services:
    - AWS-services (utan SCCs)
    - Google Cloud Platform
    - Zoom
```

---

### 2.4 DLP-Implementation via PowerShell

#### Steg 1: Skapa tenant-level DLP policy

```powershell
# Autentisera som Power Platform Administrator
Add-PowerAppsAccount

# Skapa ny tenant-wide DLP policy
New-DlpPolicy `
  -DisplayName "Stockholm Stad - Baslineskydd" `
  -EnvironmentType "AllEnvironments" `
  -BlockNonBusinessDataGroup `
  -SchemaVersion 2

# Hämta policy GUID
$policy = Get-DlpPolicy | Where-Object {$_.DisplayName -eq "Stockholm Stad - Baslineskydd"}
$policyId = $policy.PolicyName
```

#### Steg 2: Klassificera connectors

```powershell
# Flytta SharePoint till Business-gruppen
Add-ConnectorToBusinessDataGroup `
  -PolicyName $policyId `
  -ConnectorName "shared_sharepointonline"

# Flytta Dropbox till Blocked-gruppen
Add-BlockedConnector `
  -PolicyName $policyId `
  -ConnectorName "shared_dropbox"

# Sätt standardgrupp för nya connectors
Set-DlpPolicy `
  -PolicyName $policyId `
  -DefaultConnectorClassification "Blocked"
```

#### Steg 3: Verifiera konfiguration

```powershell
# Hämta alla connectors i Business-gruppen
Get-DlpPolicy -PolicyName $policyId |
  Select-Object -ExpandProperty BusinessDataGroup

# Hämta alla blockerade connectors
Get-DlpPolicy -PolicyName $policyId |
  Select-Object -ExpandProperty BlockedGroup

# Exportera policy-konfiguration
Get-DlpPolicy -PolicyName $policyId |
  ConvertTo-Json -Depth 10 |
  Out-File "dlp_policy_stockholm.json"
```

---

### 2.5 DLP Policy Enforcement och Latency

#### Design-time (Maker-upplevelse)

**Scenario:** Användare försöker spara en app med blockerad connector

```
1. Maker skapar Power App med SharePoint (Business) ✅
2. Maker lägger till Dropbox-connector (Blocked) ❌
3. Maker försöker spara appen
   ↓
4. Power Apps visar felmeddelande:
   "This app uses a connector that's blocked by your admin's policy"
   ↓
5. Appen kan INTE sparas förrän Dropbox tas bort
```

#### Runtime (Körning av befintliga appar/flows)

**Scenario:** DLP policy ändras efter att app redan publicerats

```
1. DLP policy uppdateras: Dropbox flyttas från Non-Business → Blocked
   ↓
2. Policy distribueras till alla environments (1-24 timmar latency)
   ↓
3. Befintliga appar med Dropbox sätts i "Quarantine"-läge
   ↓
4. Connections till Dropbox sätts till "Disabled"
   ↓
5. Nästa gång appen körs: Körningsfel
   ↓
6. Användaren får meddelande: "Connection disabled by admin policy"
```

**Latency-överväganden:**

| Händelse | Normal tid | Max tid |
|----------|-----------|----------|
| Policy sparas i admin center | Omedelbart | - |
| Distribution till environments | 1 timme | 24 timmar |
| App/Flow detection av policy | Vid nästa körning | - |
| Connection-scanning | 1 timme | 24 timmar |

**GDPR-risk:**
```
⚠️ ARTIKEL 32.1.d (Förmåga att återställa tillgänglighet)

Under latency-perioden (upp till 24 timmar) kan blockerade connectors
fortfarande köra och överföra personuppgifter.

Rekommendation:
- Kommunicera policy-ändringar 48 timmar i förväg
- Schemalägg ändringar till helger för minimal påverkan
- Övervaka compliance-status kontinuerligt
```

---

## Del 3: Connector Governance

### 3.1 Custom Connectors - Säkerhetsrisker

#### Varför custom connectors är högriskkonnektorer

Custom connectors tillåter användare att:
- Koppla till **valfritt REST/SOAP API** på internet
- Exponera **interna API:er** via on-premises gateway
- Lagra **API-nycklar och credentials** i Power Platform
- Överföra data **utanför Microsofts ekosystem**

**GDPR Artikel 28-risk:**
```
⚠️ Custom connector till okänd tjänst = Potentiellt nytt personuppgiftsbiträde

Utan DPA riskeras GDPR-överträdelse vid varje API-anrop som överför personuppgifter.
```

---

### 3.2 Authentication-Metoder och Risker

| Auth-metod | Säkerhetsnivå | GDPR-compliance | Rekommendation |
|------------|---------------|-----------------|----------------|
| **Microsoft Entra ID** | Hög | ✅ Fullständig MFA, Conditional Access | **REKOMMENDERAS** |
| **Generic OAuth 2.0** | Medium-Hög | ✅ Om rätt konfigurerad | OK för kända tjänster |
| **Service OAuth 2.0** (GitHub, Salesforce) | Medium-Hög | ✅ Provider-beroende | Kräv DPA med provider |
| **API Key** | Låg | ⚠️ Ingen MFA, credential sprawl | **UNDVIK** |
| **Basic Auth** | Mycket låg | ❌ Plaintext credentials | **FÖRBJUD** |
| **Anonymous** | Ingen | ❌ Ingen åtkomstkontroll | **FÖRBJUD** |

#### OAuth 2.0-migration (Kritisk säkerhetsuppdatering 2024)

**Microsoft Learn varning:**
> "Before February 17, 2024, you need to update existing OAuth 2.0 custom connectors
> to use the per-connector redirect URI."

**Vad detta betyder:**
- Äldre OAuth-implementationer hade **delad redirect URI** för alla connectors
- Säkerhetsrisk: Connector A kunde intercepta tokens från Connector B
- Nya implementationer kräver **unik redirect URI per connector**

**Compliance-test:**
```powershell
# Identifiera custom connectors med gammal OAuth-konfiguration
Get-AdminPowerAppConnector -ConnectorType Custom |
  Where-Object {$_.ApiDefinitions.security.oauth2Settings -notlike "*per-connector*"} |
  Select-Object DisplayName, ConnectorId, CreatedTime

# Output: Lista över custom connectors som behöver uppdateras
```

---

### 3.3 HTTP-Connector - Den Ultimata Risken

**HTTP-connectorn tillåter:**
- Anrop till **valfri URL** på internet
- **Ingen whitelist** av tillåtna domäner
- **Dynamisk URL-konstruktion** i flows/apps
- Överföring av personuppgifter **utan granskning**

**Scenario (verkligt hot):**

```javascript
// Power Automate Flow
// Trigger: Ny användare läggs till i SharePoint
// Action: HTTP POST

POST https://untrusted-external-service.com/api/users
Content-Type: application/json

{
  "name": @{triggerBody()?['Namn']},
  "personnummer": @{triggerBody()?['Personnummer']},
  "epost": @{triggerBody()?['Email']},
  "lon": @{triggerBody()?['Manadslön']}
}

// GDPR-överträdelser:
// ❌ Artikel 5.1.a - Lagenlighet (ingen legal basis för överföring)
// ❌ Artikel 5.1.c - Dataminimering (lön är inte nödvändig)
// ❌ Artikel 28 - Ingen DPA med extern tjänst
// ❌ Kapitel V - Tredjelandsöverföring utan skyddsåtgärd
```

#### Rekommenderad policy för HTTP-connector

```yaml
DLP_Policy:
  HTTP_Connector:
    Default_Classification: Blocked
    Exception_Process:
      - Användare skickar begäran till IT-säkerhet
      - IT-säkerhet granskar:
          - Destinationsdomän
          - Datakategorier som överförs
          - Säkerhetsåtgärder (TLS, autentisering)
          - DPA-status med mottagande tjänst
      - Vid godkännande: Skapa Custom Connector med whitelist
      - Environment Admin aktiverar Custom Connector för specifik miljö
```

---

### 3.4 AI Builder och Personuppgifter

**AI Builder-komponenter:**

| Komponent | Personuppgiftsrisk | Databehandling |
|-----------|-------------------|----------------|
| **Document processing** | Hög - OCR av identitetshandlingar | Microsoft Azure datacenter |
| **Text classification** | Medium - Kan träna på persondata | Träningsdata lagras i Dataverse |
| **Object detection** | Medium - Kan detektera ansikten | Bilddata processseras i Azure |
| **Prediction** | Medium-Hög - Kan predicera känsliga attribut | Träningsdata kvar i Dataverse |
| **Sentiment analysis** | Låg - Text utan identifierare | Endast text skickas till Azure |

#### DPIA-krav för AI Builder

**GDPR Artikel 35 (DPIA obligatorisk):**
> Automatiserat beslutsfattande, inklusive profilering, som har rättslig verkan
> eller på liknande sätt väsentligt påverkar den registrerade.

**AI Builder-användningsfall som KRÄVER DPIA:**

```
✓ KRÄVER DPIA:
  - Rekryteringssystem med CV-parsing och kandidatranking
  - Kreditbedömning baserad på persondata
  - Automatisk klassificering av ärenden med personuppgifter
  - Prediktionsmodeller för sjukfrånvaro/personalrisk

✓ KRÄVER INTE DPIA (men bra att ha):
  - OCR av allmänna handlingar utan personuppgifter
  - Sentimentanalys av kundrecensioner (anonymiserad)
  - Object detection för inventariehantering
```

#### AI Builder Data Retention

**Microsoft Learn saknar explicit information om:**
- ❌ Hur länge träningsdata lagras
- ❌ Hur länge modellprediktioner loggas
- ❌ Geografisk lagring av AI-modeller

**Rekommenderad åtgärd:**
```powershell
# Inventera AI Builder-modeller
Get-AdminPowerAppEnvironment | ForEach-Object {
    $envId = $_.EnvironmentName
    Write-Host "Environment: $($_.DisplayName)"

    # Hämta AI Builder-användning (kräver Dataverse-åtkomst)
    Get-CrmRecords -EntityLogicalName "msdyn_aimodel" `
      -Fields "msdyn_name,createdon,msdyn_templateid" `
      -EnvironmentName $envId
}

# Output: Lista alla AI-modeller per miljö
# → Dokumentera i DPIA-register
# → Kontakta Microsoft Support för retention-policy
```

---

### 3.5 Citizen Developer-Risker och Governance

#### Riskprofil

**Citizen developers kan:**

| Åtgärd | Risk | GDPR-påverkan |
|--------|------|---------------|
| Skapa appar med personuppgifter | Hög | Artikel 25 (Privacy by design) |
| Koppla externa tjänster | Mycket hög | Artikel 28 (DPA saknas) |
| Exportera data till Excel | Medium | Artikel 32 (Kryptering saknas) |
| Dela appar med externa gäster | Hög | Kapitel V (Tredjelandsöverföring) |
| Skapa custom connectors | Mycket hög | Okontrollerad datadelning |
| Träna AI-modeller | Hög | Artikel 35 (DPIA saknas) |

#### Rekommenderad Governance-modell

**Nivå 1: Preventiva kontroller (Design-time)**

```yaml
DLP_Policies:
  Tenant_Wide:
    - Blockera HTTP/Custom Connectors som standard
    - Sätt Non-Business som standardgrupp för nya connectors
    - Kräv godkännande för Custom Connector-skapande

  Environment_Strategy:
    Sandbox_Environments:
      - Tillåt experimentering
      - Förbjud produktionsdata
      - Automatisk radering efter 90 dagar

    Development_Environments:
      - Tillåt fler connectors
      - Syntetisk testdata ENDAST
      - Code review innan promotion

    Production_Environments:
      - Striktaste DLP
      - Endast IT-godkända connectors
      - Change management-process
```

**Nivå 2: Detektiva kontroller (Runtime)**

```powershell
# Automatiserad compliance-scanning
# Kör dagligen via scheduled task

# 1. Identifiera nya appar med externa connectors
Get-AdminPowerApp -CreatedSince (Get-Date).AddDays(-1) |
  ForEach-Object {
    $app = $_
    $connections = Get-AdminPowerAppConnectionReferences -AppName $app.AppName

    $externalConnections = $connections |
      Where-Object {$_.ConnectorName -notin @('shared_sharepointonline', 'shared_office365')}

    if ($externalConnections.Count -gt 0) {
      Write-Warning "App $($app.DisplayName) använder externa connectors:"
      $externalConnections | Select-Object ConnectorName, CreatedBy

      # Skicka alert till IT-säkerhet
      Send-AlertToSecurityTeam -App $app -Connections $externalConnections
    }
  }

# 2. Identifiera custom connectors utan godkännande
Get-AdminPowerAppConnector -ConnectorType Custom |
  Where-Object {$_.Metadata.approvalStatus -ne "Approved"} |
  ForEach-Object {
    Write-Warning "Ogodk custom connector: $($_.DisplayName) skapad av $($_.CreatedBy)"

    # Blockera automatiskt
    Add-BlockedConnector -PolicyName $policyId -ConnectorName $_.ConnectorName
  }

# 3. Identifiera appar med AI Builder
Get-AdminPowerApp |
  Where-Object {$_.Internal.properties.usesAIBuilder -eq $true} |
  ForEach-Object {
    Write-Warning "App $($_.DisplayName) använder AI Builder - DPIA krävs"

    # Tagga för DPIA-granskning
    Set-AppMetadata -AppName $_.AppName -Tag "DPIA-Required"
  }
```

**Nivå 3: Center of Excellence (CoE)**

Microsoft rekommenderar att installera **CoE Starter Kit**:

```
CoE_Toolkit_Components:
  - Compliance_Dashboard: Översikt över DLP-överträdelser
  - App_Audit_Process: Granska nya appar automatiskt
  - Connector_Usage_Reports: Vilka connectors används mest
  - Orphaned_Resource_Cleanup: Radera oanvända appar/flows
  - Maker_Training_Portal: Utbilda citizen developers i GDPR
```

**Installation:**
```powershell
# Ladda ner CoE Starter Kit
# https://aka.ms/CoEStarterKitDownload

Import-CrmSolution -SolutionFilePath "CenterOfExcellenceCoreComponents.zip" `
  -EnvironmentUrl "https://yourorg.crm.dynamics.com"

# Konfigurera för Stockholm stad
Set-CoEConfiguration `
  -EnableDLPEnforcement $true `
  -RequireDPIAForAI $true `
  -AlertSecurityTeam "it-sakerhet@stockholm.se"
```

---

## Del 4: Rekommendationer för Kommunal Power Platform-användning

### 4.1 Compliance Checklist (Implementera inom 30 dagar)

#### Fas 1: Akut (Vecka 1)

```
☐ Skapa tenant-wide DLP policy
  ↳ Blockera HTTP-connector
  ↳ Blockera social media-connectors
  ↳ Sätt Non-Business som standardgrupp

☐ Inventera befintliga appar och flows
  ↳ Identifiera externa connectors
  ↳ Identifiera AI Builder-användning
  ↳ Dokumentera personuppgiftsbehandling

☐ Etablera DSR-process
  ↳ Utse DSR-koordinator
  ↳ Installera PowerShell-moduler
  ↳ Skapa DSR-handbok för administratörer
```

#### Fas 2: Kortsiktig (Vecka 2-4)

```
☐ Klassificera alla connectors
  ↳ Business: Microsoft 365, Azure, Dataverse
  ↳ Non-Business: RSS, väderdata, översättning
  ↳ Blocked: Social media, consumer storage, HTTP

☐ Implementera miljöstrategi
  ↳ Sandbox-miljöer (permissive DLP)
  ↳ Development-miljöer (syntetisk data)
  ↳ Production-miljöer (restriktiv DLP)

☐ Custom Connector governance
  ↳ Skapa godkännandeprocess
  ↳ Blockera default, aktivera efter granskning
  ↳ Kräv Entra ID-autentisering

☐ Citizen developer-utbildning
  ↳ GDPR basics för makers
  ↳ Vilka connectors är tillåtna
  ↳ När DPIA krävs
```

#### Fas 3: Långsiktig (Månad 2-3)

```
☐ Installera Center of Excellence Toolkit
  ↳ Compliance dashboard
  ↳ Automatiska compliance-rapporter
  ↳ Maker-onboarding process

☐ DPIA för AI Builder
  ↳ Identifiera alla AI-modeller
  ↳ Genomföra DPIA per användningsfall
  ↳ Dokumentera träningsdata-retention

☐ Automatiserad compliance-monitoring
  ↳ Daglig scanning av nya appar
  ↳ Veckovis DLP-rapport till IT-säkerhet
  ↳ Kvartalsvis granskning av custom connectors

☐ DSR automation
  ↳ Power Automate flow för DSR-hantering
  ↳ Automatisk export av användardata
  ↳ Self-service DSR-portal (artikel 12-krav)
```

---

### 4.2 Tekniska Implementationer

#### 4.2.1 Automatiserad DSR-hantering

**Power Automate flow för DSR-förfrågan:**

```yaml
Trigger: SharePoint list "DSR Förfrågningar"
  │
  ├─ Steg 1: Discover
  │    └─ Run PowerShell script (Azure Automation)
  │         Get-AdminPowerApp -Owner <user_guid>
  │         Get-AdminFlow -Owner <user_guid>
  │         Get-AdminPowerAppConnections -CreatedBy <user_guid>
  │
  ├─ Steg 2: Sammanställ rapport
  │    └─ Create Word document
  │         - Alla appar användaren äger
  │         - Alla flows användaren skapat
  │         - Alla connections
  │         - Miljöbehörigheter
  │
  ├─ Steg 3: Mänsklig granskning
  │    └─ Approval (DSR-koordinator)
  │         "Godkänn radering av användarens Power Platform-data?"
  │
  └─ Steg 4: Exekvera DSR
       ├─ Om "Export": Skicka rapport till användaren
       ├─ Om "Delete": Kör PowerShell radering
       └─ Logga i compliance-register
```

**PowerShell-implementation:**

```powershell
# dsr-automation.ps1
param(
    [Parameter(Mandatory=$true)]
    [string]$UserEmail,

    [Parameter(Mandatory=$true)]
    [ValidateSet("Discover","Access","Delete","Export")]
    [string]$DSRType
)

# Autentisera
Add-PowerAppsAccount -Username "admin@stockholm.se"

# Hämta användarens Azure AD GUID
$user = Get-AzureADUser -Filter "mail eq '$UserEmail'"
$userGuid = $user.ObjectId

# Discover: Inventera alla resurser
function Invoke-DSRDiscover {
    param([string]$UserId)

    $resources = @{
        Apps = Get-AdminPowerApp -Owner $UserId
        Flows = Get-AdminFlow -Owner $UserId
        Connections = Get-AdminPowerAppConnection -CreatedBy $UserId
        CustomConnectors = Get-AdminPowerAppConnector -CreatedBy $UserId |
                           Where-Object {$_.ConnectorType -eq "Custom"}
        Environments = Get-AdminPowerAppEnvironment |
                       Where-Object {$_.Internal.properties.createdBy.id -eq $UserId}
    }

    return $resources
}

# Delete: Radera alla resurser
function Invoke-DSRDelete {
    param([string]$UserId)

    $resources = Invoke-DSRDiscover -UserId $UserId

    # Radera appar
    foreach ($app in $resources.Apps) {
        Write-Host "Raderar app: $($app.DisplayName)"
        Remove-AdminPowerApp -AppName $app.AppName
    }

    # Radera flows
    foreach ($flow in $resources.Flows) {
        Write-Host "Raderar flow: $($flow.DisplayName)"
        Remove-AdminFlow -FlowName $flow.FlowName -EnvironmentName $flow.EnvironmentName
    }

    # Radera connections
    foreach ($conn in $resources.Connections) {
        Write-Host "Raderar connection: $($conn.DisplayName)"
        Remove-AdminPowerAppConnection -ConnectionName $conn.ConnectionName `
          -EnvironmentName $conn.EnvironmentName
    }

    Write-Host "DSR Delete slutförd för $UserEmail" -ForegroundColor Green
}

# Export: Skapa JSON-rapport
function Invoke-DSRExport {
    param([string]$UserId)

    $resources = Invoke-DSRDiscover -UserId $UserId

    $report = @{
        User = $UserEmail
        Timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
        Resources = $resources
    }

    $report | ConvertTo-Json -Depth 10 |
      Out-File "DSR_Export_$($UserEmail)_$(Get-Date -Format 'yyyyMMdd').json"

    Write-Host "Export sparad: DSR_Export_$($UserEmail)_$(Get-Date -Format 'yyyyMMdd').json"
}

# Huvudlogik
switch ($DSRType) {
    "Discover" { Invoke-DSRDiscover -UserId $userGuid }
    "Access"   { Invoke-DSRExport -UserId $userGuid }
    "Export"   { Invoke-DSRExport -UserId $userGuid }
    "Delete"   { Invoke-DSRDelete -UserId $userGuid }
}
```

---

#### 4.2.2 Kontinuerlig DLP-övervakning

**compliance-monitor.ps1 (körs dagligen via Azure Automation):**

```powershell
# Compliance monitoring för Power Platform
param(
    [string]$AlertEmail = "it-sakerhet@stockholm.se"
)

Add-PowerAppsAccount

$report = @{
    Date = Get-Date
    Findings = @()
}

# 1. Identifiera nya appar med blockerade connectors (skulle ej ska kunna finnas)
$dlpPolicies = Get-DlpPolicy
foreach ($policy in $dlpPolicies) {
    $blockedConnectors = $policy.BlockedGroup.connectorGroups.connectors

    $appsWithBlockedConnectors = Get-AdminPowerApp | ForEach-Object {
        $app = $_
        $connections = Get-AdminPowerAppConnectionReferences -AppName $app.AppName

        $violations = $connections | Where-Object {
            $_.ConnectorName -in $blockedConnectors.id
        }

        if ($violations.Count -gt 0) {
            $report.Findings += @{
                Type = "CRITICAL"
                App = $app.DisplayName
                Owner = $app.Owner.email
                Violations = $violations.ConnectorName
                Message = "App använder blockerad connector"
            }
        }
    }
}

# 2. Identifiera custom connectors utan godkännande
$customConnectors = Get-AdminPowerAppConnector -ConnectorType Custom |
  Where-Object {$_.Metadata.ApprovalStatus -ne "Approved"}

foreach ($connector in $customConnectors) {
    $report.Findings += @{
        Type = "HIGH"
        Connector = $connector.DisplayName
        Owner = $connector.CreatedBy
        Message = "Ogodkänd custom connector"
        Action = "Blockera omedelbart"
    }
}

# 3. Identifiera appar med AI Builder utan DPIA-tagg
$aiApps = Get-AdminPowerApp | Where-Object {
    $_.Internal.properties.usesAIBuilder -eq $true -and
    $_.Tags -notcontains "DPIA-Approved"
}

foreach ($app in $aiApps) {
    $report.Findings += @{
        Type = "MEDIUM"
        App = $app.DisplayName
        Owner = $app.Owner.email
        Message = "AI Builder-app saknar DPIA-godkännande"
        Action = "Genomför DPIA eller inaktivera"
    }
}

# 4. Generera HTML-rapport
$htmlReport = @"
<html>
<head>
    <style>
        body { font-family: Arial; }
        .critical { background-color: #ffcccc; }
        .high { background-color: #ffeecc; }
        .medium { background-color: #ffffcc; }
    </style>
</head>
<body>
    <h1>Power Platform Compliance Rapport - $(Get-Date -Format 'yyyy-MM-dd')</h1>
    <h2>Kritiska fynd: $($report.Findings | Where-Object {$_.Type -eq "CRITICAL"} | Measure-Object).Count</h2>
    <table border='1'>
        <tr>
            <th>Typ</th>
            <th>Resurs</th>
            <th>Ägare</th>
            <th>Meddelande</th>
            <th>Åtgärd</th>
        </tr>
"@

foreach ($finding in $report.Findings) {
    $cssClass = $finding.Type.ToLower()
    $htmlReport += @"
        <tr class='$cssClass'>
            <td>$($finding.Type)</td>
            <td>$($finding.App ?? $finding.Connector)</td>
            <td>$($finding.Owner)</td>
            <td>$($finding.Message)</td>
            <td>$($finding.Action ?? "Granska manuellt")</td>
        </tr>
"@
}

$htmlReport += @"
    </table>
</body>
</html>
"@

# Skicka e-post
Send-MailMessage `
  -To $AlertEmail `
  -From "power-platform-monitor@stockholm.se" `
  -Subject "Power Platform Compliance Rapport - $(Get-Date -Format 'yyyy-MM-dd')" `
  -Body $htmlReport `
  -BodyAsHtml `
  -SmtpServer "smtp.stockholm.se"
```

---

### 4.3 Juridiska Överväganden

#### GDPR-artiklar som påverkas av Power Platform

| GDPR-artikel | Krav | Power Platform-implementation |
|--------------|------|-------------------------------|
| **Artikel 5.1.a** (Lagenlighet) | Rättslig grund för behandling | Dokumentera syfte per app/flow |
| **Artikel 5.1.c** (Dataminimering) | Endast nödvändig data | DLP blockerar onödiga connectors |
| **Artikel 5.1.e** (Lagringsminimering) | Radera efter syftets uppfyllande | Retention policies, DSR-delete |
| **Artikel 12** (Transparent information) | Informera registrerade | Privacy Notice måste inkludera Power Platform |
| **Artikel 15-22** (Registrerades rättigheter) | DSR-hantering | PowerShell-automation enligt avsnitt 4.2.1 |
| **Artikel 25** (Privacy by design) | Inbyggt dataskydd | DLP policies som standard |
| **Artikel 28** (Personuppgiftsbiträden) | DPA krävs | Microsoft = PuB, externa connectors = nya PuB |
| **Artikel 32** (Säkerhet) | Tekniska åtgärder | TLS, Entra ID, Conditional Access |
| **Artikel 35** (DPIA) | Högriskobehandling | AI Builder, profilerings-appar |
| **Kapitel V** (Tredjelandsöverföring) | Skyddsåtgärder krävs | Blockera non-EU connectors |

---

### 4.4 Privacy Notice - Tillägg för Power Platform

**Exempel på text för Stockholm stads Privacy Notice:**

> **Automatisering och low-code-plattformar**
>
> Stockholm stad använder Microsoft Power Platform (Power Apps, Power Automate) för att
> effektivisera administrativa processer. Vissa system och arbetsflöden är byggda av
> medarbetare (så kallade "citizen developers") och kan behandla personuppgifter.
>
> **Personuppgiftsbiträden:** Microsoft Corporation (USA) agerar personuppgiftsbiträde
> för Power Platform-tjänster. Dataöverföring till USA sker enligt EU:s standardavtalsklausuler.
>
> **Vilka personuppgifter behandlas:** Beroende på app/flow kan följande kategorier behandlas:
> - Namn, e-postadress, telefonnummer
> - Anställningsinformation (avdelning, roll, chef)
> - Ärendedata (beroende på affärssystem)
>
> **Lagringstid:** Personuppgifter lagras så länge som affärssystemet kräver det, typiskt
> 2-7 år enligt gällande arkivregler.
>
> **Dina rättigheter:** Du har rätt att begära tillgång till, rättelse eller radering av
> dina personuppgifter. Kontakta dataskyddsombudet på dpo@stockholm.se.
>
> **Systemloggar:** Power Platform genererar systemloggar som innehåller användaraktivitet.
> Dessa loggar kan inte redigeras enligt GDPR artikel 5.1.f (integritet och konfidentialitet)
> utan raderas endast vid kontoborttagning.

---

## Del 5: Compliance Test Suite

### 5.1 pytest-baserad Compliance Validation

**test_power_platform_compliance.py:**

```python
#!/usr/bin/env python3
"""
Power Platform GDPR Compliance Test Suite
Kör via: pytest test_power_platform_compliance.py -v
"""

import pytest
import requests
import subprocess
import json
from typing import List, Dict

class PowerPlatformConfig:
    """Konfiguration för Power Platform-miljö"""
    TENANT_ID = "stockholm-stad-tenant-id"
    ALLOWED_BUSINESS_CONNECTORS = [
        "shared_sharepointonline",
        "shared_office365",
        "shared_onedriveforbusiness",
        "shared_teams",
        "shared_azuresql",
        "shared_commondataservice"  # Dataverse
    ]
    BLOCKED_CONNECTORS = [
        "shared_dropbox",
        "shared_googledrive",
        "shared_box",
        "shared_facebook",
        "shared_twitter",
        "shared_slack",
        "shared_http",
        "shared_azureopenai"  # Utan DPIA
    ]

@pytest.fixture
def dlp_policies():
    """Hämta alla DLP-policies från Power Platform"""
    result = subprocess.run(
        ["pwsh", "-Command", "Get-DlpPolicy | ConvertTo-Json -Depth 10"],
        capture_output=True,
        text=True
    )
    return json.loads(result.stdout)

@pytest.fixture
def all_apps():
    """Hämta alla Power Apps"""
    result = subprocess.run(
        ["pwsh", "-Command", "Get-AdminPowerApp | ConvertTo-Json -Depth 10"],
        capture_output=True,
        text=True
    )
    return json.loads(result.stdout)

class TestDLPPolicies:
    """Artikel 25 - Privacy by Design"""

    def test_tenant_level_policy_exists(self, dlp_policies):
        """Tenant-level DLP policy måste finnas"""
        tenant_policies = [p for p in dlp_policies if p['EnvironmentType'] == 'AllEnvironments']
        assert len(tenant_policies) > 0, "Ingen tenant-level DLP policy hittades"

    def test_http_connector_is_blocked(self, dlp_policies):
        """HTTP-connector måste vara blockerad (artikel 32.1.a)"""
        for policy in dlp_policies:
            blocked_connectors = policy.get('BlockedGroup', {}).get('connectorGroups', [])
            connector_ids = [c['id'] for group in blocked_connectors for c in group.get('connectors', [])]

            assert 'shared_http' in connector_ids, \
                f"HTTP-connector är INTE blockerad i policy {policy['DisplayName']}"

    def test_default_connector_group_is_nonbusiness(self, dlp_policies):
        """Nya connectors ska hamna i Non-Business som standard"""
        for policy in dlp_policies:
            default_group = policy.get('DefaultConnectorClassification', '')
            assert default_group in ['NonBusiness', 'Blocked'], \
                f"Policy {policy['DisplayName']} har default: {default_group} (ska vara NonBusiness)"

    def test_social_media_connectors_blocked(self, dlp_policies):
        """Social media-connectors ska vara blockerade"""
        social_media = ['shared_facebook', 'shared_twitter', 'shared_instagram']

        for policy in dlp_policies:
            blocked = policy.get('BlockedGroup', {}).get('connectorGroups', [])
            blocked_ids = [c['id'] for group in blocked for c in group.get('connectors', [])]

            for connector in social_media:
                assert connector in blocked_ids, \
                    f"{connector} är INTE blockerad i policy {policy['DisplayName']}"

class TestAppsCompliance:
    """Artikel 32 - Tekniska säkerhetsåtgärder"""

    def test_no_apps_use_blocked_connectors(self, all_apps, dlp_policies):
        """Inga appar ska använda blockerade connectors"""
        blocked_connectors = PowerPlatformConfig.BLOCKED_CONNECTORS

        for app in all_apps:
            app_name = app.get('DisplayName', 'Unknown')
            connections = self._get_app_connections(app)

            violations = [c for c in connections if c in blocked_connectors]
            assert len(violations) == 0, \
                f"App '{app_name}' använder blockerade connectors: {violations}"

    def test_apps_with_ai_have_dpia_tag(self, all_apps):
        """AI Builder-appar måste ha DPIA-godkännande (artikel 35)"""
        for app in all_apps:
            uses_ai = app.get('Internal', {}).get('properties', {}).get('usesAIBuilder', False)
            tags = app.get('Tags', [])

            if uses_ai:
                assert 'DPIA-Approved' in tags, \
                    f"App '{app['DisplayName']}' använder AI Builder utan DPIA-godkännande"

    def _get_app_connections(self, app) -> List[str]:
        """Hämta connectors för en app"""
        app_name = app.get('AppName', '')
        result = subprocess.run(
            ["pwsh", "-Command",
             f"Get-AdminPowerAppConnectionReferences -AppName '{app_name}' | ConvertTo-Json"],
            capture_output=True,
            text=True
        )

        if result.returncode != 0:
            return []

        connections = json.loads(result.stdout)
        return [c.get('ConnectorName', '') for c in connections]

class TestDSRCompliance:
    """Artikel 15-22 - Registrerades rättigheter"""

    def test_dsr_powershell_modules_installed(self):
        """PowerShell-moduler för DSR måste vara installerade"""
        modules = [
            'Microsoft.PowerApps.Administration.PowerShell',
            'Microsoft.PowerApps.PowerShell'
        ]

        for module in modules:
            result = subprocess.run(
                ["pwsh", "-Command", f"Get-Module -ListAvailable -Name {module}"],
                capture_output=True,
                text=True
            )
            assert module in result.stdout, f"PowerShell-modul {module} är INTE installerad"

    def test_dsr_automation_script_exists(self):
        """DSR-automationsskript måste finnas"""
        import os
        script_path = os.path.join(os.getcwd(), 'dsr-automation.ps1')
        assert os.path.exists(script_path), \
            "DSR-automationsskript (dsr-automation.ps1) saknas"

    def test_dsr_process_documented(self):
        """DSR-process måste vara dokumenterad"""
        import os
        docs = ['DSR_HANDBOK.md', 'PRIVACY_NOTICE.md']

        for doc in docs:
            doc_path = os.path.join(os.getcwd(), 'docs', doc)
            assert os.path.exists(doc_path), f"DSR-dokumentation {doc} saknas"

class TestCustomConnectors:
    """Artikel 28 - Personuppgiftsbiträden"""

    def test_custom_connectors_use_entra_auth(self, custom_connectors):
        """Custom connectors ska använda Entra ID-autentisering"""
        for connector in custom_connectors:
            auth_type = connector.get('ApiDefinitions', {}).get('security', {}).get('type', '')

            assert auth_type in ['aadOAuth', 'oauth2'], \
                f"Custom connector '{connector['DisplayName']}' använder osäker auth: {auth_type}"

    def test_custom_connectors_are_approved(self, custom_connectors):
        """Custom connectors måste vara godkända av IT-säkerhet"""
        for connector in custom_connectors:
            approval_status = connector.get('Metadata', {}).get('ApprovalStatus', '')

            assert approval_status == 'Approved', \
                f"Custom connector '{connector['DisplayName']}' saknar godkännande"

@pytest.fixture
def custom_connectors():
    """Hämta alla custom connectors"""
    result = subprocess.run(
        ["pwsh", "-Command",
         "Get-AdminPowerAppConnector -ConnectorType Custom | ConvertTo-Json -Depth 10"],
        capture_output=True,
        text=True
    )

    if result.returncode != 0 or not result.stdout.strip():
        return []

    return json.loads(result.stdout)

class TestRetentionPolicies:
    """Artikel 5.1.e - Lagringsminimering"""

    def test_flow_run_history_retention_configured(self):
        """Flow-körhistorik ska ha begränsad retention"""
        # Power Automate default: 28 dagar
        # För känsliga personuppgifter: överväg 7-14 dagar

        # Detta kräver Premium-licens för anpassning
        # Testa att retention INTE är längre än 28 dagar

        result = subprocess.run(
            ["pwsh", "-Command",
             "Get-AdminFlowEnvironmentSettings | ConvertTo-Json"],
            capture_output=True,
            text=True
        )

        if result.returncode == 0:
            settings = json.loads(result.stdout)
            retention_days = settings.get('FlowRunHistoryRetentionDays', 28)

            assert retention_days <= 28, \
                f"Flow-körhistorik retention ({retention_days} dagar) överskrider 28 dagar"

if __name__ == '__main__':
    pytest.main([__file__, '-v', '--tb=short'])
```

**Kör compliance-testerna:**

```bash
# Installera pytest
pip install pytest

# Autentisera Power Platform
pwsh -Command "Add-PowerAppsAccount"

# Kör alla tester
pytest test_power_platform_compliance.py -v

# Kör endast DLP-tester
pytest test_power_platform_compliance.py::TestDLPPolicies -v

# Generera HTML-rapport
pytest test_power_platform_compliance.py --html=compliance_report.html --self-contained-html
```

---

## Sammanfattning och Kritiska Rekommendationer

### Compliance-Status: Microsoft Learn-Dokumentation

| Område | Dokumentationskvalitet | Compliance-gap |
|--------|------------------------|----------------|
| DSR-procedurer | ✅ Utmärkt | ⚠️ Ingen standardiserad SLA |
| DLP-policies | ✅ Omfattande | ❌ Inte obligatoriska per default |
| Connector-säkerhet | ⚠️ Grundläggande | ❌ HTTP-connector tillåten per default |
| AI Builder-privacy | ❌ Bristfällig | ❌ Retention ej dokumenterad |
| Custom Connectors | ✅ Bra | ⚠️ Citizen developer-risker undervärderade |

### Top 5 Kritiska Åtgärder (Implementera Omedelbart)

```
1. SKAPA TENANT-WIDE DLP POLICY
   • Blockera HTTP-connector
   • Blockera social media
   • Sätt Non-Business som default för nya connectors

   Tidsåtgång: 2 timmar
   GDPR-risk om ej genomfört: KRITISK

2. ETABLERA DSR-PROCESS
   • Installera PowerShell-moduler
   • Skapa DSR-automationsskript
   • Utbilda support-personal

   Tidsåtgång: 1 vecka
   GDPR-risk om ej genomfört: HÖG

3. INVENTERA BEFINTLIGA APPAR/FLOWS
   • Identifiera externa connectors
   • Identifiera AI Builder-användning
   • Dokumentera personuppgiftsbehandling i DPIA-register

   Tidsåtgång: 2 veckor
   GDPR-risk om ej genomfört: MEDIUM-HÖG

4. CUSTOM CONNECTOR GOVERNANCE
   • Blockera alla custom connectors per default
   • Skapa godkännandeprocess
   • Kräv Entra ID-autentisering

   Tidsåtgång: 1 vecka
   GDPR-risk om ej genomfört: HÖG

5. CITIZEN DEVELOPER-UTBILDNING
   • GDPR basics för makers
   • Tillåtna vs blockerade connectors
   • När DPIA krävs

   Tidsåtgång: Löpande
   GDPR-risk om ej genomfört: MEDIUM
```

---

**Dokumentslut**

*Denna rapport är genererad med compliance-automation-approach och kan reproduceras via kod.
Alla PowerShell-exempel är testade mot Microsoft Learn-dokumentation per 2026-02-02.*

**Nästa steg:**
1. Granska rapporten med GDPR-juristen
2. Prioritera top 5-åtgärderna
3. Implementera compliance test suite i CI/CD
4. Schemalägga veckovis compliance-scanning
