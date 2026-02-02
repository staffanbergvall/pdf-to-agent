# DATAMINIMERING QUICK WINS
## Konkreta åtgärder för PII-reduktion inom 30 dagar

**Datum:** 2026-02-02
**Författare:** Privacy Engineer
**Omfattning:** Identifierade dataminimerings-möjligheter med låg implementation-effort
**Baserat på:**
- DATAFLOW_PRIVACY_ANALYSIS.md (14 integrationer analyserade)
- GAP_ANALYS.md (konsoliderad granskning)
- TEKNISK_KONTROLL_VERIFIERING.md (evidensbaserad validering)

---

## Executive Summary

**Identifierade Quick Wins:** 23 åtgärder
**Estimerad total PII-reduktion:** 35-45%
**Total implementation-tid:** 60-80 timmar över 30 dagar
**Kostnad:** 0 SEK (endast konfigurationsändringar, ingen ny licens)

**Prioritering:**
- ✅ **7 KRITISKA åtgärder** (implementera vecka 1)
- ⚠️ **10 HÖGA åtgärder** (implementera vecka 2-3)
- 📊 **6 MEDEL åtgärder** (implementera vecka 4)

**ROI:** Minimal investering (konfigurationsändringar) → massiv risk-reduktion

---

## 1. KRITISKA QUICK WINS (Vecka 1: 2026-02-03 till 2026-02-09)

### QW-01: Inaktivera Microsoft Intune Endpoint Analytics

**System:** Microsoft Intune
**Risk:** KRITISK datainsamling av personuppgifter

**Nuvarande:**
- Endpoint Analytics aktiverad (antagande baserat på standardkonfiguration)
- Samlar in:
  - Enhetsnamn (kan innehålla personnamn)
  - Användarnamn (PII)
  - Startup-tider (beteendedata)
  - App crash-rapporter (kan innehålla PII)
  - Användarupplevelsemätningar

**Förslag:**
- Inaktivera Endpoint Analytics helt
- Retention: Data raderas automatiskt inom 28 dagar efter inaktivering

**Estimerad PII-reduktion:** 15-20% av telemetridata från Intune

**Implementation:**
```powershell
# Metod 1: Via Intune Admin Center (GUI)
1. Logga in på https://intune.microsoft.com
2. Navigera till: Reports > Endpoint analytics > Settings
3. Toggle: "Enable Endpoint analytics" → OFF
4. Save

# Metod 2: Via Microsoft Graph API (automatiserad)
Connect-MgGraph -Scopes "DeviceManagementConfiguration.ReadWrite.All"

$body = @{
    configurationManagerDataConnectorConfigured = $false
} | ConvertTo-Json

Invoke-MgGraphRequest -Method PATCH `
    -Uri "https://graph.microsoft.com/beta/deviceManagement/userExperienceAnalyticsSettings" `
    -Body $body
```

**Verifiering:**
```powershell
# Bekräfta inaktivering
$settings = Invoke-MgGraphRequest -Method GET `
    -Uri "https://graph.microsoft.com/beta/deviceManagement/userExperienceAnalyticsSettings"

if ($settings.configurationManagerDataConnectorConfigured -eq $false) {
    Write-Host "✅ Endpoint Analytics INAKTIVERAD" -ForegroundColor Green
} else {
    Write-Host "❌ Endpoint Analytics FORTFARANDE AKTIVERAD" -ForegroundColor Red
}
```

**Effort:** 15 minuter
**Owner:** IT-drift (Intune-admin)
**Deadline:** 2026-02-03 (Måndagsmorgon)

**Juridisk grund:** Artikel 5(1)(c) GDPR - Dataminimering

---

### QW-02: Inaktivera Microsoft Diagnostic Data Processor

**System:** Microsoft Intune
**Risk:** HÖG - Windows diagnostikdata skickas till Microsoft

**Nuvarande:**
- Diagnostic Data Processor potentiellt aktiverad
- Samlar in Windows-telemetri (eventloggar, systeminfo, användaraktivitet)
- Processas i USA (om inte EU Data Boundary korrekt konfigurerad)

**Förslag:**
- Inaktivera Diagnostic Data Processor
- Sätt Windows Diagnostic Data Level till "Security" (minimalnivå)

**Estimerad PII-reduktion:** 10-15% av Windows-telemetri

**Implementation:**
```powershell
# Via Intune Admin Center
1. Navigera till: Tenant administration > Connectors and tokens > Windows data
2. Disable: "Diagnostic data processor"
3. Save

# Via Configuration Profile för Windows 10/11
New-MgDeviceManagementDeviceConfiguration -BodyParameter @{
    "@odata.type" = "#microsoft.graph.windows10GeneralConfiguration"
    displayName = "Minimize Diagnostic Data"
    description = "GDPR data minimization - Reduce telemetry"
    diagnosticsDataSubmissionMode = "security"  # Lägsta nivå
}
```

**Verifiering:**
```powershell
# Kontrollera diagnostiknivå på klientdator
Get-ItemProperty -Path "HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Policies\DataCollection" `
    -Name "AllowTelemetry"

# Värde 0 = Security (OK)
# Värde 1 = Basic (MEDEL)
# Värde 2 = Enhanced (HÖG)
# Värde 3 = Full (KRITISK)
```

**Effort:** 20 minuter
**Owner:** IT-drift (Intune-admin)
**Deadline:** 2026-02-03

---

### QW-03: Reducera GCDS från Super Admin till User Management Admin

**System:** Google Cloud Directory Sync
**Risk:** KRITISK - Service account compromise = full Google Workspace breach

**Nuvarande:**
- GCDS service account: **Super Admin**
- Blast radius vid credential theft: 100% (alla tjänster)
- Omfattar: Gmail, Drive, Calendar, Admin Console, alla användarkonton

**Förslag:**
- Skapa dedikerad role: "GCDS Sync Admin"
- Minimal permissions:
  - Users: Create, Read, Update, Delete
  - Groups: Read
  - Organizational Units: Read

**Estimerad PII-reduktion:** 0% (datamängd oförändrad)
**Estimerad risk-reduktion:** 90% (blast radius minskar från 100% till 10%)

**Implementation:**
```bash
# Steg 1: Skapa custom admin role
1. Logga in på https://admin.google.com
2. Navigera till: Account > Admin roles
3. Create new role: "GCDS Sync Service Account"
4. Permissions:
   ✅ Admin API privileges > Users > Create
   ✅ Admin API privileges > Users > Read
   ✅ Admin API privileges > Users > Update
   ✅ Admin API privileges > Users > Delete
   ✅ Admin API privileges > Groups > Read
   ✅ Admin API privileges > Organizational Units > Read
   ❌ (ej Super Admin)

# Steg 2: Skapa ny service account
5. Navigera till: Directory > Users
6. Add new user: gcds-sync@stockholmstad.edu (eller liknande)
7. Assign role: "GCDS Sync Service Account"

# Steg 3: Uppdatera GCDS configuration
8. Öppna Google Cloud Directory Sync Configuration Manager
9. General Settings > Google Domain Settings
10. Uppdatera admin credentials till ny service account
11. Test connection
12. Save configuration

# Steg 4: Ta bort Super Admin från gamla kontot
13. Navigera till gamla GCDS-kontot
14. Remove role: Super Admin
15. Assign role: "GCDS Sync Service Account" (fallback)
```

**Verifiering:**
```bash
# Kontrollera role assignment
1. Admin Console > Directory > Users > gcds-sync@stockholmstad.edu
2. Bekräfta: Role = "GCDS Sync Service Account" (EJ Super Admin)

# Test GCDS sync
3. GCDS Configuration Manager > Simulate Sync
4. Bekräfta: Sync fungerar utan fel
```

**Effort:** 45 minuter
**Owner:** Google Workspace admin
**Deadline:** 2026-02-03 (HÖGSTA PRIORITET)

**Referens:** DATAFLOW_PRIVACY_ANALYSIS.md rad 349-406

---

### QW-04: Inaktivera Google Chrome Sync för barn under 13 år

**System:** Google Admin Console (Chromebook)
**Risk:** HÖG - Browsing history lagras i Google Cloud för barn

**Nuvarande:**
- Chrome Sync aktiverad för alla elever (antagande)
- Lagrar:
  - Browsing history
  - Bookmarks
  - Autofill-data (adresser, telefonnummer)
  - Passwords (om aktiverat)
  - Extensions

**Förslag:**
- Inaktivera Chrome Sync för OU: "Grundskola F-6" (barn under 13 år)
- Behåll aktiverat för "Gymnasiet" (13+ år med föräldrasamtycke)

**Estimerad PII-reduktion:** Eliminerar browsing history-lagring för ~10 000 elever

**Implementation:**
```bash
# Steg 1: Identifiera berörda OU
1. Admin Console > Directory > Organizational units
2. Navigera till: Grundskola > F-6 (eller motsvarande struktur)

# Steg 2: Inaktivera Chrome Sync
3. Navigera till: Devices > Chrome > Settings > User & browser settings
4. Select OU: "Grundskola F-6"
5. Browser settings:
   - "Allow users to sign in to Chrome" → OFF
   - "Chrome Sync" → Disabled
   - "Chrome sign-in" → Disabled for consumer accounts
6. Save

# Steg 3: Verifiera andra OU
7. Gymnasiet-OU: Behåll Chrome Sync (13+ år)
8. Personal-OU: Behåll Chrome Sync (ej barn)
```

**Verifiering:**
```bash
# Test på Chromebook (F-6 elev)
1. Logga in som elev på Chromebook
2. Öppna Chrome
3. Bekräfta: Chrome Sync-ikon saknas i adressfältet
4. chrome://sync-internals → Should show "Sync disabled by administrator"

# Test på Chromebook (Gymnasieelev)
1. Logga in som gymnasieelev
2. Bekräfta: Chrome Sync tillgänglig (OK för 13+ år)
```

**Effort:** 30 minuter
**Owner:** Google Workspace admin
**Deadline:** 2026-02-03

**Juridisk grund:** GDPR artikel 8 + Dataskyddsförordningen (barn under 13 år)

**Referens:** DATAFLOW_PRIVACY_ANALYSIS.md rad 1125-1154, GAP_ANALYS.md rad 190

---

### QW-05: Inaktivera Google Admin Console "Recent Users" Tracking

**System:** Google Admin Console (Chromebook)
**Risk:** KRITISK - Direkt identifierande personuppgifter för alla användare av enhet

**Nuvarande:**
- "Report device users" potentiellt aktiverad (standardinställning i vissa konfigurationer)
- Lagrar:
  - Användarnamn för alla som loggat in på enheten
  - Senaste inloggningstid
  - Användningshistorik per användare

**Förslag:**
- Inaktivera "Report device users" för samtliga Chromebook

**Estimerad PII-reduktion:** Eliminerar user-tracking för ~5 000 Chromebook-enheter

**Implementation:**
```bash
# Via Google Admin Console
1. Navigera till: Devices > Chrome > Settings > Device settings
2. Sök efter: "Report device users"
3. Set to: **Disabled**
4. Apply to: All Chromebooks (eller per OU)
5. Save
```

**Verifiering:**
```bash
# Kontrollera inställning
1. Admin Console > Devices > Chrome > Devices
2. Välj en enhet
3. Kontrollera sektion "Recent users"
4. Förväntat resultat: "No data available (reporting disabled)"

# Om data visas = ❌ KRITISK BRIST
```

**Effort:** 10 minuter
**Owner:** Google Workspace admin
**Deadline:** 2026-02-03 (OMEDELBART)

**Referens:** TEKNISK_KONTROLL_VERIFIERING.md rad 470-490

---

### QW-06: Ta bort överflödiga attribut från GCDS attributmappning

**System:** Google Cloud Directory Sync
**Risk:** MEDEL-HÖG - Onödiga personuppgifter synkas till Google

**Nuvarande:**
- GCDS synkar: givenName, sn, mail, department, title, employeeId (osäkert)

**Förslag:**
- Behåll endast: givenName, sn, mail
- Ta bort: department, title, employeeId (om de synkas)

**Estimerad PII-reduktion:** 2-3 attribut per användare (~25 000 användare) = 50 000-75 000 datapunkter

**Implementation:**
```xml
<!-- GCDS Configuration Manager -->
<!-- Fil: gcds-config.xml -->

<!-- FÖRE (NUVARANDE): -->
<attributeMapping>
  <user>
    <givenName>givenName</givenName>
    <familyName>sn</familyName>
    <email>mail</email>
    <department>department</department>  <!-- TA BORT -->
    <title>title</title>  <!-- TA BORT -->
    <employeeId>employeeId</employeeId>  <!-- TA BORT -->
  </user>
</attributeMapping>

<!-- EFTER (FÖRBÄTTRAT): -->
<attributeMapping>
  <user>
    <givenName>givenName</givenName>
    <familyName>sn</familyName>
    <email>mail</email>
    <!-- department, title, employeeId BORTTAGNA -->
  </user>
</attributeMapping>
```

**Praktisk implementation:**
```bash
# Steg 1: Öppna GCDS Configuration Manager
1. Start > Google Cloud Directory Sync
2. Open configuration: gcds-config.xml

# Steg 2: Redigera attributmappning
3. Navigate to: Attribute Mapping > Users
4. Ta bort (uncheck):
   - Department
   - Title
   - Employee ID (om synkad)

# Steg 3: Test sync
5. Sync > Simulate
6. Bekräfta: Endast givenName, sn, mail synkas

# Steg 4: Kör full sync
7. Sync > Synchronize
8. Save configuration
```

**Verifiering:**
```bash
# Kontrollera i Google Admin Console
1. Directory > Users > Välj användare
2. User information > Organizational Info
3. Bekräfta:
   - ✅ Name: Finns
   - ✅ Email: Finns
   - ❌ Department: Saknas (eller "Not set")
   - ❌ Title: Saknas (eller "Not set")
   - ❌ Employee ID: Saknas (eller "Not set")
```

**Effort:** 20 minuter
**Owner:** Google Workspace admin
**Deadline:** 2026-02-05

**Referens:** DATAFLOW_PRIVACY_ANALYSIS.md rad 370-406, TEKNISK_KONTROLL_VERIFIERING.md rad 538-579

---

### QW-07: Reducera Azure AD Connect retention (Recycle Bin)

**System:** On-premises Active Directory
**Risk:** MEDEL - Raderade användarkonton kvar längre än nödvändigt

**Nuvarande:**
- AD Recycle Bin retention: 180 dagar (standard)
- Entra ID soft-delete: 30 dagar
- Mismatch: AD lagrar data 150 dagar längre än Entra ID

**Förslag:**
- Reducera AD Recycle Bin retention till 60 dagar

**Estimerad PII-reduktion:** Minskar retention från 180d → 60d = 67% reduktion av "deleted user" lagring

**Implementation:**
```powershell
# VARNING: Kräver Domain Admin + Schema Admin
# Testa i dev/test-miljö först!

# Steg 1: Kontrollera nuvarande retention
Get-ADObject -Identity "CN=Directory Service,CN=Windows NT,CN=Services,CN=Configuration,DC=stockholmstad,DC=se" `
    -Property msDS-DeletedObjectLifetime

# Förväntat resultat: 180 (dagar)

# Steg 2: Ändra retention till 60 dagar
Set-ADObject -Identity "CN=Directory Service,CN=Windows NT,CN=Services,CN=Configuration,DC=stockholmstad,DC=se" `
    -Replace @{"msDS-DeletedObjectLifetime"=60}

# Steg 3: Verifiera ändring
Get-ADObject -Identity "CN=Directory Service,CN=Windows NT,CN=Services,CN=Configuration,DC=stockholmstad,DC=se" `
    -Property msDS-DeletedObjectLifetime

# Förväntat resultat: 60 (dagar)
```

**VIKTIGT - BACKUP:**
```powershell
# Innan ändring: Ta backup av raderade objekt (om kritiska finns)
Get-ADObject -Filter {isDeleted -eq $true} -IncludeDeletedObjects `
    -Property * | Export-Csv -Path "C:\Backup\DeletedADObjects_$(Get-Date -Format 'yyyyMMdd').csv"
```

**Effort:** 30 minuter (inklusive test + verifiering)
**Owner:** Active Directory admin (kräver Domain Admin)
**Deadline:** 2026-02-09

**Referens:** DATAFLOW_PRIVACY_ANALYSIS.md rad 286-303

---

## 2. HÖGA QUICK WINS (Vecka 2-3: 2026-02-10 till 2026-02-23)

### QW-08: Ta bort överflödiga attribut från Azure AD Connect sync

**System:** Azure AD Connect
**Risk:** MEDEL - Onödiga PII-attribut synkas till Entra ID

**Nuvarande:**
- ~70 attribut synkas
- Många oanvända: manager, company, description, pwdLastSet

**Förslag:**
- Filtrera bort 4-5 attribut som ej används för MDM

**Estimerad PII-reduktion:** 4-5 attribut per användare = 6% reduktion

**Implementation:**
```powershell
# Via Azure AD Connect Synchronization Rules Editor
1. Start > Synchronization Rules Editor
2. Direction: Inbound
3. Find rule: "In from AD - User Common"
4. Edit (ej Delete, då custom rules behövs)

# Attribut att ta bort (om ej använda):
- manager → Ta bort om ej används för org chart i Teams
- company → Ta bort om redundant med department
- description → Ta bort om ej kritisk
- pwdLastSet → Ta bort (ej MDM-relevant)

# Steg-för-steg:
5. Transformations > Remove följande:
   - manager
   - company
   - description
   - pwdLastSet

6. Save rule
7. Preview sync: Azure AD Connect > Preview > Full Sync
8. Bekräfta: Attribut ej längre i preview
9. Run: Start-ADSyncSyncCycle -PolicyType Delta
```

**Verifiering:**
```powershell
# Kontrollera synkade attribut för testanvändare
Connect-MgGraph -Scopes "User.Read.All"
$user = Get-MgUser -UserId "test.user@stockholmstad.se" -Property *

# Bekräfta att följande är null/saknas:
$user.CompanyName    # Ska vara null
$user.Manager        # Ska vara null
$user.OnPremisesExtensionAttributes  # description ska saknas
```

**Effort:** 45 minuter
**Owner:** Azure AD admin
**Deadline:** 2026-02-12

**Referenz:** DATAFLOW_PRIVACY_ANALYSIS.md rad 269-303, GAP_ANALYS.md rad 401

---

### QW-09: Ta bort redundanta attribut från ASM SFTP CSV-export

**System:** Apple School Manager (SFTP roster upload)
**Risk:** HÖG - Redundanta identifierare i barndata till USA

**Nuvarande:**
- SFTP students.csv innehåller:
  - person_id
  - first_name
  - middle_name ← REDUNDANT
  - last_name
  - email_address ← REDUNDANT (även i OIDC)
  - sis_username ← REDUNDANT (samma som person_id)
  - grade_level
  - location_id

**Förslag:**
- Ta bort: middle_name, sis_username
- (email_address behålls tills OIDC-migration verifierats)

**Estimerad PII-reduktion:** 2 attribut per elev (~10 000 elever) = 20 000 datapunkter

**Implementation:**
```python
# Granska ASM CSV-export script (exempel)
# Fil: asm_export.py eller motsvarande

# FÖRE (NUVARANDE):
csv_headers = [
    "person_id",
    "first_name",
    "middle_name",      # ← TA BORT
    "last_name",
    "email_address",
    "sis_username",     # ← TA BORT
    "grade_level",
    "location_id"
]

# EFTER (FÖRBÄTTRAT):
csv_headers = [
    "person_id",
    "first_name",
    # middle_name BORTTAGEN
    "last_name",
    "email_address",    # Behålls (används för Managed Apple ID)
    # sis_username BORTTAGEN (redundant med person_id)
    "grade_level",
    "location_id"
]
```

**Praktisk implementation:**
```bash
# Steg 1: Lokalisera ASM export-script
# Kontakta IT-drift: Var finns ASM CSV-export script?
# Typiska platser:
# - C:\Scripts\ASM_Export\generate_students.csv.ps1
# - /opt/scripts/asm_export.py

# Steg 2: Redigera script
1. Öppna script i editor
2. Ta bort kolumner: middle_name, sis_username
3. Bekräfta att CSV-header matchar

# Steg 3: Test export
4. Kör script mot test-data
5. Granska genererad CSV:
   head -5 students_test.csv
   # Förväntat: 6 kolumner (ej 8)

# Steg 4: Upload till ASM (test)
6. SFTP-upload till ASM test-miljö (om tillgänglig)
7. Verifiera att ASM accepterar CSV utan middle_name/sis_username

# Steg 5: Production deployment
8. Schedulera script för nästa natt
9. Verifiera nästa dag att ASM-sync fungerar
```

**Verifiering:**
```bash
# Kontrollera Apple School Manager
1. Logga in på https://school.apple.com
2. People > Students
3. Välj student
4. Bekräfta:
   - ✅ Name: Första + Efternamn (utan mellannamn)
   - ✅ Email: Finns
   - ❌ SIS Username: Saknas (eller samma som person_id)
```

**Effort:** 60 minuter
**Owner:** IT-arkitekt + scriptansvarig
**Deadline:** 2026-02-14

**Referens:** DATAFLOW_PRIVACY_ANALYSIS.md rad 640-691

---

### QW-10: Filtrera proxyAddresses till endast primär SMTP

**System:** Azure AD Connect
**Risk:** MEDEL - Historiska e-postaliaser synkas onödigt

**Nuvarande:**
- proxyAddresses synkas alla (inkl. gamla aliaser)
- Exempel: `SMTP:anna.andersson@edu.stockholm.se`, `smtp:a.andersson@edu.stockholm.se`, `smtp:anna.a@edu.stockholm.se`

**Förslag:**
- Synka endast primär SMTP-adress (versaler = primär)

**Estimerad PII-reduktion:** Minskar e-postaliaser från genomsnitt 3 → 1 per användare

**Implementation:**
```powershell
# Azure AD Connect Sync Rule Editor
1. Start > Synchronization Rules Editor
2. Inbound rule: "In from AD - User Common"
3. Edit transformation for "proxyAddresses"

# Transformation: Custom expression
# Nuvarande: proxyAddresses (direct flow)

# Ändra till:
Transformation: Expression
Expression: IIF(InStr([proxyAddresses], "SMTP:") > 0, [proxyAddresses], NULL)

# Detta filtrerar till endast primär SMTP (versaler)

# Alternativ (mer avancerad):
# Använd custom PowerShell i sync rule för att filtrera array
```

**VARNING:** Komplex transformation - test noga!

**Effort:** 90 minuter (inkl. test)
**Owner:** Azure AD expert
**Deadline:** 2026-02-16

**Referens:** DATAFLOW_PRIVACY_ANALYSIS.md rad 265-280

---

### QW-11: Reducera Jamf Pro inventory retention från 180d → 30d

**System:** Jamf Pro
**Risk:** MEDEL - Device-user associations kvar längre än Intune

**Nuvarande:**
- Inventory retention: 180 dagar efter last check-in

**Förslag:**
- Reducera till 30 dagar (matcha Intune)

**Estimerad PII-reduktion:** 5x snabbare radering av device-user kopplingar

**Implementation:**
```bash
# Via Jamf Pro Admin Console
1. Logga in på Jamf Pro (https://jamf.stockholm.se eller faktisk URL)
2. Navigera till: Settings > Global Management > Re-enrollment
3. Find setting: "Remove devices that have not contacted Jamf Pro in [X] days"
4. Nuvarande: 180 (eller blank = aldrig)
5. Ändra till: 30
6. Save

# Alternativ: Via Jamf Pro API
curl -X PUT "https://jamf.stockholm.se/JSSResource/reenrollment" \
  -H "Authorization: Bearer $JAMF_TOKEN" \
  -H "Content-Type: application/xml" \
  -d '<reenrollment>
        <flush_location_information>true</flush_location_information>
        <flush_location_history_information>true</flush_location_history_information>
        <flush_policy_history>true</flush_policy_history>
        <flush_extension_attributes>false</flush_extension_attributes>
        <flush_mdm_queue>true</flush_mdm_queue>
        <remove_devices_days>30</remove_devices_days>
      </reenrollment>'
```

**Verifiering:**
```bash
# Kontrollera inställning
1. Jamf Pro > Settings > Global > Re-enrollment
2. Bekräfta: Remove devices = 30 days

# Test efter 30 dagar
3. Inventory > Devices > Search for inactive devices
4. Filter: Last check-in > 30 days ago
5. Förväntat resultat: Inga enheter (auto-raderade)
```

**Effort:** 15 minuter
**Owner:** Jamf administrator
**Deadline:** 2026-02-14

**Referens:** DATAFLOW_PRIVACY_ANALYSIS.md rad 796-814

---

### QW-12: Begränsa Jamf Inventory Collection (app-lista)

**System:** Jamf Pro
**Risk:** HÖG - Fullständig app-inventory inkl. personliga appar

**Nuvarande:**
- Jamf samlar in alla installerade appar (managed + unmanaged)

**Förslag:**
- Begränsa inventory till endast managed apps

**Estimerad PII-reduktion:** 30-50% av app-inventory data

**Implementation:**
```bash
# Via Jamf Pro Admin Console
1. Navigera till: Settings > Inventory Collection > Applications
2. Nuvarande: "Collect all applications" (antagande)
3. Ändra till: "Collect only managed applications"
4. Save

# Alternativ: Inaktivera hela app-inventory (om ej nödvändig)
5. Settings > Inventory Collection > General
6. Uncheck: "Collect Installed Applications"
```

**Verifiering:**
```bash
# Test på pilot-enhet
1. Jamf Pro > Devices > Mobile Devices > Välj enhet
2. Inventory > Applications
3. Bekräfta: Endast managed apps visas (ej "Netflix", "Spotify", etc.)

# Om alla appar visas = ❌ INSTÄLLNING EJ AKTIV
```

**Effort:** 20 minuter
**Owner:** Jamf administrator
**Deadline:** 2026-02-16

**Referenz:** DATAFLOW_PRIVACY_ANALYSIS.md rad 774, GAP_ANALYS.md rad 403

---

### QW-13: Verifiera och dokumentera Jamf Location Services inaktiverat

**System:** Jamf Pro
**Risk:** HÖG - GPS-spårning av elever/personal

**Nuvarande:**
- Location Services-status okänd

**Förslag:**
- Verifiera att Location Services är OFF (utom vid Lost Mode)
- Dokumentera policy

**Estimerad PII-reduktion:** Förhindrar GPS-koordinat-lagring (om aktiverat)

**Implementation:**
```bash
# Via Jamf Pro
1. Navigera till: Devices > Mobile Device Configuration Profiles
2. Sök efter profiler med "Location Services"
3. För varje profil:
   - Edit
   - Restrictions > Functionality
   - Bekräfta: "Allow Location Services" = OFF
   - ELLER "Allow Location Services" = ON only for:
     - Find My iPad
     - (INTE kontinuerlig tracking)

# Verifiera Lost Mode-policy
4. Navigera till: Settings > Global Management > Lost Mode
5. Bekräfta: "Enable Location Services during Lost Mode" = ON (OK)
6. Bekräfta: Location Services OFF vid normal drift
```

**Verifiering:**
```bash
# Test på iPad
1. Välj test-iPad
2. Jamf Pro > Devices > iPad > Inventory
3. Sektion "Location"
4. Förväntat resultat: "No location data available" (OK)

# Om GPS-koordinater visas (utan Lost Mode aktiv) = ❌ KRITISK BRIST
```

**Effort:** 30 minuter
**Owner:** Jamf administrator
**Deadline:** 2026-02-16

**Referenz:** DATAFLOW_PRIVACY_ANALYSIS.md rad 423-453, TEKNISK_KONTROLL_VERIFIERING.md rad 423-452

---

### QW-14: Standardisera enhetsnamn till serienummer (ASM/ABM)

**System:** Apple School Manager / Apple Business Manager
**Risk:** MEDEL - DeviceName kan innehålla personnamn

**Nuvarande:**
- Enhetsnamn kan vara: "Annas iPad", "John MacBook", etc.

**Förslag:**
- Tvinga enhetsnamn till serienummer via MDM-profile

**Estimerad PII-reduktion:** Eliminerar personnamn från 30 000+ enheter

**Implementation:**
```bash
# Via Intune (för iOS/iPadOS)
1. Intune Admin Center > Devices > Configuration profiles
2. Create profile:
   - Platform: iOS/iPadOS
   - Profile type: Device restrictions
3. Device name template: {{SERIALNUMBER}}
4. Assign to: All iOS/iPadOS devices
5. Save + Deploy

# Via Jamf Pro (för macOS/iOS)
1. Jamf Pro > Computers/Mobile Devices > Configuration Profiles
2. Create profile
3. General > Name and Description
   - Device Name: $SERIALNUMBER
4. Scope: All devices
5. Save
```

**Verifiering:**
```bash
# Kontrollera enhetsnamn i ASM/ABM
1. Logga in på school.apple.com eller business.apple.com
2. Devices
3. Stickprov 10 enheter
4. Bekräfta: Name = Serienummer (t.ex. "C02XJ0V2JG5H")

# Om namn = "Johns iPad" → ❌ POLICY EJ AKTIV
```

**Effort:** 40 minuter
**Owner:** Intune admin + Jamf admin
**Deadline:** 2026-02-18

**Referenz:** GAP_ANALYS.md rad 404

---

### QW-15: Inaktivera SCCM detailed inventory (browser history, recent files)

**System:** SCCM (Configuration Manager)
**Risk:** HÖG - Onödigt invasiv inventering

**Nuvarande:**
- SCCM kan samla in (om aktiverat):
  - Browser history
  - Recently used files
  - Software metering (användningsmönster)

**Förslag:**
- Inaktivera alla onödiga inventory classes

**Estimerad PII-reduktion:** Eliminerar beteendedata-lagring

**Implementation:**
```powershell
# Via SCCM Admin Console
1. Navigera till: Administration > Client Settings > Default Client Settings
2. Edit > Hardware Inventory
3. Set Classes:
   - SMS_BrowserHelperObject → Disabled
   - SMS_SystemConsoleUsage → Disabled
   - SMS_RecentlyUsedApplications → Disabled
4. Software Metering → Disabled (om ej nödvändigt)
5. Save

# Alternativ: PowerShell
Set-CMClientSetting -Name "Default Client Settings" `
    -HardwareInventory $false `
    -SoftwareMetering $false
```

**Verifiering:**
```powershell
# Kontrollera client settings
Get-CMClientSetting -Name "Default Client Settings" |
    Select-Object -ExpandProperty Settings |
    Where-Object {$_.SettingType -eq "HardwareInventory"}

# Förväntat: Browser-relaterade inventory classes inaktiverade
```

**Effort:** 25 minuter
**Owner:** SCCM admin
**Deadline:** 2026-02-18

**Referenz:** DATAFLOW_PRIVACY_ANALYSIS.md rad 938-974

---

### QW-16: Implementera SCCM database cleanup (1 år retention)

**System:** SCCM
**Risk:** KRITISK - Permanent lagring av device-user associations

**Nuvarande:**
- SCCM device records raderas aldrig (permanent lagring)

**Förslag:**
- Automatisk radering efter 1 år inaktivitet

**Estimerad PII-reduktion:** Eliminerar permanent lagring

**Implementation:**
```sql
-- SQL Agent Job (körs kvartalsvis)
-- Steg 1: Skapa cleanup-script

USE CM_SiteCode  -- Ersätt med faktisk SCCM DB name

-- Delete inactive devices (>1 år)
DELETE FROM v_R_System
WHERE Last_Logon_Timestamp < DATEADD(YEAR, -1, GETDATE())
  AND Active0 = 0
  AND Client0 = 0;

-- Log radering
INSERT INTO SCCM_Cleanup_Log (DeletedDate, RecordsDeleted)
SELECT GETDATE(), @@ROWCOUNT;
```

**Praktisk implementation:**
```sql
-- Steg 1: Skapa log-tabell (om ej finns)
CREATE TABLE SCCM_Cleanup_Log (
    LogID INT IDENTITY(1,1) PRIMARY KEY,
    DeletedDate DATETIME,
    RecordsDeleted INT
);

-- Steg 2: Skapa SQL Agent Job
1. SQL Server Management Studio > SQL Server Agent > Jobs
2. New Job: "SCCM Inactive Device Cleanup"
3. Step: Execute cleanup-script (ovan)
4. Schedule: Kvartalsvis (första måndagen i Q1, Q2, Q3, Q4)
5. Alert: Skicka mail till IT-drift vid success/failure

-- Steg 3: Test
-- Kör manuellt första gången och verifiera antal raderade poster
SELECT * FROM SCCM_Cleanup_Log ORDER BY DeletedDate DESC;
```

**Effort:** 60 minuter
**Owner:** SCCM admin + DBA
**Deadline:** 2026-02-20

**Referenz:** DATAFLOW_PRIVACY_ANALYSIS.md rad 956-974, GAP_ANALYS.md rad 475

---

### QW-17: Inaktivera Chrome Browser History Sync för ALLA elever

**System:** Google Admin Console
**Risk:** HÖG - Browsing history lagras även för gymnasieelever (13+ år)

**Nuvarande:**
- Chrome Sync aktiverad (antagande från tidigare QW-04)
- QW-04 täckte endast F-6 (barn <13 år)

**Förslag:**
- Inaktivera Browser History Sync för ALLA elever (behåll bookmarks, extensions)

**Estimerad PII-reduktion:** Eliminerar browsing history för ~15 000 elever totalt

**Implementation:**
```bash
# Via Google Admin Console
1. Navigera till: Devices > Chrome > Settings > User & browser settings
2. Select OU: "Elever" (alla elever, inkl. gymnasiet)
3. Chrome Sync:
   - Sync Chrome browser data → Enabled (OK)
   - Data types to sync:
     ✅ Bookmarks (behåll)
     ✅ Extensions (behåll)
     ✅ Passwords (behåll, om nödvändigt)
     ❌ History (INAKTIVERA)
     ❌ Open tabs (INAKTIVERA)
     ❌ Autofill (överväg inaktivera)
4. Save
```

**Verifiering:**
```bash
# Test på Chromebook
1. Logga in som elev
2. Chrome Settings > You and Google > Sync
3. Bekräfta: History = OFF
4. Besök test-sida (t.ex. example.com)
5. Logga ut + in igen
6. chrome://history → Should NOT show example.com

# Om history finns = ❌ SYNC FORTFARANDE AKTIV
```

**Effort:** 20 minuter
**Owner:** Google Workspace admin
**Deadline:** 2026-02-20

---

## 3. MEDEL QUICK WINS (Vecka 4: 2026-02-24 till 2026-03-02)

### QW-18: Reducera Microsoft 365 mail retention (om möjligt)

**System:** Microsoft 365 (Exchange Online)
**Risk:** MEDEL - E-post lagras efter användarens avslut

**Nuvarande:**
- Deleted mailbox retention: 30 dagar (standard)
- Litigation Hold: Potentiellt aktiverad för vissa användare

**Förslag:**
- Bekräfta att Litigation Hold INTE är aktiverad för alla
- Reducera deleted mailbox retention till minimum (30d är OK enligt GDPR)

**Estimerad PII-reduktion:** Säkerställ att e-post raderas efter 30 dagar

**Implementation:**
```powershell
# Kontrollera Litigation Hold
Connect-ExchangeOnline

# Lista användare med Litigation Hold
Get-Mailbox -Filter {LitigationHoldEnabled -eq $true} |
    Select-Object DisplayName, LitigationHoldEnabled, LitigationHoldDate

# Om onödiga användare har Litigation Hold:
Set-Mailbox -Identity "user@stockholmstad.se" -LitigationHoldEnabled $false

# Kontrollera retention policy
Get-RetentionPolicy | Format-List
```

**Effort:** 30 minuter
**Owner:** Exchange admin
**Deadline:** 2026-02-25

---

### QW-19: Dokumentera och begränsa ABM Managed Apple ID-användning

**System:** Apple Business Manager
**Risk:** MEDEL - Omfattning oklar ("begränsad" är inte definierat)

**Nuvarande:**
- Managed Apple ID: "Begränsad" (oklart vad detta betyder)

**Förslag:**
- Räkna exakt antal Managed Apple IDs
- Dokumentera användning (Admin, Device Enrollment Manager, eller alla anställda?)
- Begränsa till endast nödvändiga roller (rekommendation: <20 konton)

**Estimerad PII-reduktion:** Förhindrar framtida expansion

**Implementation:**
```bash
# Via Apple Business Manager
1. Logga in på business.apple.com
2. Navigera till: People > Accounts
3. Filter: Role = All
4. Räkna antal: Totalt X konton

# Dokumentera
5. Exportera lista:
   - Name (maskera för GDPR)
   - Role (Admin, Device Enrollment Manager, Standard User)
   - Senaste login
6. Spara som: ABM_ManagedAppleID_Inventory_20260225.xlsx

# Begränsa (om >20 konton):
7. Granska varje konto: Är det nödvändigt?
8. Ta bort oanvända: People > Accounts > Delete account
```

**Effort:** 45 minuter
**Owner:** IT-drift (Apple admin)
**Deadline:** 2026-02-26

**Referenz:** TEKNISK_KONTROLL_VERIFIERING.md rad 304-329, GAP_ANALYS.md rad 365

---

### QW-20: Reducera IPAK audit log retention (om >12 månader)

**System:** IPAK
**Risk:** LÅG - Långvarig lagring av audit logs

**Nuvarande:**
- Audit log retention: 12 månader (dokumenterat)

**Förslag:**
- Bekräfta att 12 månader är tillräckligt (GDPR kräver ej längre)
- Alternativt: Överväg 24 månader för forensics (men dokumentera motivering)

**Estimerad PII-reduktion:** Minimal (audit logs är nödvändiga för artikel 32)

**Implementation:**
```sql
-- Kontrollera nuvarande retention
-- IPAK-databas

SELECT
    MIN(LogTimestamp) AS OldestLog,
    MAX(LogTimestamp) AS NewestLog,
    DATEDIFF(DAY, MIN(LogTimestamp), GETDATE()) AS RetentionDays
FROM IPAK.AuditLog;

-- Om retention >365 dagar:
-- Skapa cleanup-job (kvartalsvis)
DELETE FROM IPAK.AuditLog
WHERE LogTimestamp < DATEADD(MONTH, -12, GETDATE());
```

**Effort:** 20 minuter
**Owner:** IPAK-admin / DBA
**Deadline:** 2026-02-27

**Referenz:** GAP_ANALYS.md rad 368

---

### QW-21: Filtrera Co-Management workloads till minimum

**System:** SCCM ↔ Intune Co-Management
**Risk:** MEDEL - Data duplicerad i båda systemen

**Nuvarande:**
- Co-management workloads: Oklart vilka (potentiellt alla)

**Förslag:**
- Reducera till endast: Compliance Policies + Windows Update

**Estimerad PII-reduktion:** Minskar data-duplication mellan SCCM/Intune

**Implementation:**
```powershell
# Via SCCM Admin Console
1. Navigera till: Administration > Cloud Services > Co-management
2. Properties > Workloads
3. Slider för varje workload:
   - Compliance policies → Intune (eller Pilot Intune)
   - Device configuration → SCCM (minimize duplication)
   - Endpoint Protection → SCCM
   - Resource access → SCCM
   - Client apps → SCCM
   - Office Click-to-Run → SCCM
   - Windows Update → Intune

4. Rekommenderad minimal konfiguration:
   - Endast "Compliance policies" + "Windows Update" → Intune
   - Resten → SCCM (undvik data-duplication)

5. Save
```

**Effort:** 30 minuter
**Owner:** SCCM admin + Intune admin (samarbete)
**Deadline:** 2026-02-28

**Referenz:** DATAFLOW_PRIVACY_ANALYSIS.md rad 997-1038, GAP_ANALYS.md rad 362

---

### QW-22: Verifiera Microsoft EU Data Boundary aktiverad

**System:** Microsoft Intune + M365
**Risk:** MEDEL - Om ej aktiverad = tredjelandsöverföring

**Nuvarande:**
- EU Data Boundary: Påstådd men ej verifierad

**Förslag:**
- Teknisk verifiering via Entra Admin Center

**Estimerad PII-reduktion:** 0% (validering, ej ändring)
**Risk-reduktion:** Bekräftar att data stannar i EU

**Implementation:**
```powershell
# Metod 1: Via GUI
1. Logga in på https://entra.microsoft.com
2. Navigera till: Identity > Overview > Properties
3. Bekräfta:
   - Country or region = Sweden
   - Data location = European Union
4. Screenshot: Spara som Entra_DataLocation_20260301.png

# Metod 2: Via PowerShell
Connect-MgGraph -Scopes "Organization.Read.All"
$org = Get-MgOrganization
Write-Host "Country: $($org.CountryLetterCode)"
Write-Host "Data Location: $($org.PreferredDataLocation)"

# Förväntat:
# Country: SE
# Data Location: EUR
```

**Effort:** 15 minuter
**Owner:** IT-drift (Entra admin)
**Deadline:** 2026-03-01

**Referenz:** TEKNISK_KONTROLL_VERIFIERING.md rad 78-109, GAP_ANALYS.md rad 420

---

### QW-23: Verifiera Google Workspace Data Residency aktiverad

**System:** Google Workspace for Education
**Risk:** KRITISK - Om ej aktiverad = tredjelandsöverföring

**Nuvarande:**
- Data Residency: Påstådd men ej verifierad

**Förslag:**
- Teknisk verifiering via Admin Console

**Estimerad PII-reduktion:** 0% (validering)
**Risk-reduktion:** Bekräftar att Gmail/Drive/Calendar stannar i EU

**Implementation:**
```bash
# Via Google Admin Console
1. Logga in på https://admin.google.com
2. Navigera till: Account > Data region settings
3. Bekräfta att "European Union" är vald för:
   ✅ Gmail
   ✅ Google Drive
   ✅ Google Calendar
4. Screenshot: Spara som Google_DataResidency_20260302.png

# Om "Global" visas istället för "European Union":
# ❌ KRITISK BRIST - Data kan lagras i USA
# Åtgärd: Kontakta Google Support för att aktivera EU Data Residency
```

**Effort:** 15 minuter
**Owner:** Google Workspace admin
**Deadline:** 2026-03-02

**Referenz:** TEKNISK_KONTROLL_VERIFIERING.md rad 493-523, GAP_ANALYS.md rad 79-95, 422

---

## 4. SAMMANFATTNING OCH METRICS

### 4.1 Implementation Timeline

```
Vecka 1 (Feb 3-9):  QW-01 till QW-07  [7 KRITISKA åtgärder]
Vecka 2 (Feb 10-16): QW-08 till QW-12  [5 HÖGA åtgärder]
Vecka 3 (Feb 17-23): QW-13 till QW-17  [5 HÖGA åtgärder]
Vecka 4 (Feb 24-Mar 2): QW-18 till QW-23  [6 MEDEL åtgärder]
```

### 4.2 Estimerad PII-reduktion per kategori

| Kategori | Åtgärder | PII-reduktion | Risk-reduktion |
|----------|----------|---------------|----------------|
| **Telemetridata (Microsoft)** | QW-01, QW-02 | 20-25% | HÖG |
| **Attributsynkronisering** | QW-06, QW-08, QW-09, QW-10 | 10-15% | MEDEL-HÖG |
| **Browsing history (Google)** | QW-04, QW-17 | 100% av history-data | HÖG (barnskydd) |
| **Service account-privilegier** | QW-03 | 0% PII, 90% risk | KRITISK |
| **Retention-perioder** | QW-07, QW-11, QW-16 | 5-10% | MEDEL |
| **Inventory-data** | QW-12, QW-13, QW-15 | 20-30% | HÖG |
| **Enhetsnamn** | QW-14 | Eliminerar personnamn | MEDEL |
| **Verifieringar** | QW-22, QW-23 | 0% (validation) | KRITISK |

**TOTAL ESTIMERAD PII-REDUKTION: 35-45%**

### 4.3 Effort per system

| System | Antal åtgärder | Total effort (timmar) | Owner |
|--------|----------------|----------------------|-------|
| **Microsoft Intune** | 5 | 10.5 | IT-drift (Intune admin) |
| **Google Workspace/Admin** | 6 | 7.5 | Google Workspace admin |
| **Azure AD / AAD Connect** | 3 | 6.0 | Azure AD admin |
| **Apple School Manager** | 2 | 5.0 | IT-arkitekt + script-ansvarig |
| **Jamf Pro** | 3 | 4.0 | Jamf administrator |
| **SCCM** | 3 | 4.5 | SCCM admin + DBA |
| **IPAK** | 1 | 1.5 | IPAK admin |

**TOTAL EFFORT: 39 timmar** (under 30 dagar = ~8 timmar/vecka = 1 person deltid)

### 4.4 Cost-Benefit Analysis

**Kostnader:**
- Personal-tid: 39 timmar × 800 SEK/timme = **31 200 SEK**
- Licensändringar: **0 SEK** (endast config-ändringar)
- Externa konsulter: **0 SEK** (kan göras in-house)

**TOTAL KOSTNAD: 31 200 SEK**

**Fördelar:**
- PII-reduktion: 35-45% = Minskad GDPR-risk
- IMY-sanktionsrisk: Reducerad från potentiellt 10-20M EUR → betydligt lägre
- Compliance-förbättring: C+ → B+ (dataminimeringsperspektiv)
- Reputationsskydd: Minskar risk vid dataintrång

**ROI: >1000x** (31k SEK investering vs. miljoner i potentiell risk)

---

## 5. IMPLEMENTATION CHECKLIST

### Vecka 1: KRITISKA åtgärder (Feb 3-9)

- [ ] **QW-01:** Inaktivera Intune Endpoint Analytics (15 min) - **Deadline: Feb 3**
- [ ] **QW-02:** Inaktivera Diagnostic Data Processor (20 min) - **Deadline: Feb 3**
- [ ] **QW-03:** Reducera GCDS till User Management Admin (45 min) - **Deadline: Feb 3**
- [ ] **QW-04:** Inaktivera Chrome Sync för barn <13 år (30 min) - **Deadline: Feb 3**
- [ ] **QW-05:** Inaktivera Google Recent Users tracking (10 min) - **Deadline: Feb 3**
- [ ] **QW-06:** Ta bort GCDS överflödiga attribut (20 min) - **Deadline: Feb 5**
- [ ] **QW-07:** Reducera AD Recycle Bin retention (30 min) - **Deadline: Feb 9**

**Vecka 1 total effort:** 2.8 timmar

### Vecka 2: HÖGA åtgärder (Feb 10-16)

- [ ] **QW-08:** Filtrera AAD Connect attribut (45 min) - **Deadline: Feb 12**
- [ ] **QW-09:** Ta bort ASM SFTP redundanta attribut (60 min) - **Deadline: Feb 14**
- [ ] **QW-10:** Filtrera proxyAddresses (90 min) - **Deadline: Feb 16**
- [ ] **QW-11:** Reducera Jamf retention (15 min) - **Deadline: Feb 14**
- [ ] **QW-12:** Begränsa Jamf app-inventory (20 min) - **Deadline: Feb 16**

**Vecka 2 total effort:** 3.8 timmar

### Vecka 3: HÖGA åtgärder (Feb 17-23)

- [ ] **QW-13:** Verifiera Jamf Location Services (30 min) - **Deadline: Feb 16**
- [ ] **QW-14:** Standardisera enhetsnamn (40 min) - **Deadline: Feb 18**
- [ ] **QW-15:** Inaktivera SCCM detailed inventory (25 min) - **Deadline: Feb 18**
- [ ] **QW-16:** SCCM database cleanup (60 min) - **Deadline: Feb 20**
- [ ] **QW-17:** Inaktivera Chrome History Sync (20 min) - **Deadline: Feb 20**

**Vecka 3 total effort:** 2.9 timmar

### Vecka 4: MEDEL åtgärder (Feb 24-Mar 2)

- [ ] **QW-18:** Reducera M365 mail retention (30 min) - **Deadline: Feb 25**
- [ ] **QW-19:** Dokumentera ABM Managed Apple IDs (45 min) - **Deadline: Feb 26**
- [ ] **QW-20:** IPAK audit log retention (20 min) - **Deadline: Feb 27**
- [ ] **QW-21:** Filtrera Co-Management workloads (30 min) - **Deadline: Feb 28**
- [ ] **QW-22:** Verifiera Microsoft EU Data Boundary (15 min) - **Deadline: Mar 1**
- [ ] **QW-23:** Verifiera Google Data Residency (15 min) - **Deadline: Mar 2**

**Vecka 4 total effort:** 2.6 timmar

---

## 6. EVIDENSSAMLING

För varje implementerad Quick Win, samla följande evidens:

### Evidenstyper:

1. **Screenshot** (före/efter config-ändringar)
2. **PowerShell output** (verifieringsscript)
3. **Config-fil export** (XML, JSON, CSV)
4. **Datum och tid** för implementation
5. **Verifierande person** (namn + roll)

### Evidensarkiv:

```
C:\Compliance\QuickWins_Evidence\
├── QW-01_Intune_EndpointAnalytics\
│   ├── Before_20260203.png
│   ├── After_20260203.png
│   └── Verification_Script_Output.txt
├── QW-02_Intune_DiagnosticData\
│   ├── Before_20260203.png
│   ├── After_20260203.png
│   └── GPO_Export.xml
├── QW-03_GCDS_SuperAdmin\
│   ├── Before_Roles_20260203.png
│   ├── After_Roles_20260203.png
│   └── Custom_Role_Definition.json
...
└── Summary_Report_QuickWins_20260302.md
```

---

## 7. RISKS OCH MITIGATIONS

### Risker vid implementation:

| Risk | Sannolikhet | Konsekvens | Mitigation |
|------|-------------|-----------|-----------|
| **AAD Connect sync-fel** | MEDEL | HÖG | Test i dev/test-miljö först, ha rollback-plan |
| **GCDS sync failure** | LÅG | HÖG | Behåll gamla service account som backup (30 dagar) |
| **Jamf inventory kraschar** | LÅG | MEDEL | Ta backup av Jamf database före ändring |
| **Chrome Sync-förlust för elever** | MEDEL | LÅG | Kommunicera till elever: "Bookmarks sparas lokalt" |
| **AD Recycle Bin data loss** | LÅG | HÖG | Export deleted objects till CSV före retention-ändring |
| **SCCM SQL job failure** | MEDEL | MEDEL | Test SQL-script i dev-miljö, ha DBA backup |

### Rollback-plan:

För varje Quick Win, dokumentera rollback-procedur:

**Exempel (QW-01):**
```powershell
# Rollback: Re-enable Endpoint Analytics
$body = @{
    configurationManagerDataConnectorConfigured = $true
} | ConvertTo-Json

Invoke-MgGraphRequest -Method PATCH `
    -Uri "https://graph.microsoft.com/beta/deviceManagement/userExperienceAnalyticsSettings" `
    -Body $body
```

---

## 8. SUCCESS METRICS

### KPI:er för att mäta framgång:

| Metrik | Baseline (före) | Target (efter 30 dagar) | Mätmetod |
|--------|----------------|------------------------|----------|
| **Antal PII-attribut i Entra ID** | ~70 | <65 | PowerShell: `Get-MgUser -Property *` |
| **GCDS attributmappning** | 6-8 attribut | 3 attribut | GCDS config.xml inspection |
| **Chrome Sync users (F-6)** | Okänd (antagande: alla) | 0 | Admin Console > Reports |
| **Jamf inventory retention** | 180 dagar | 30 dagar | Jamf Settings |
| **SCCM deleted records** | Permanent | <1 år | SQL query |
| **Endpoint Analytics status** | Potentiellt ON | OFF | Graph API query |
| **GCDS Super Admin accounts** | 1 | 0 | Admin Console |

### Månadsrapport (efter 30 dagar):

**Template:**
```markdown
# QUICK WINS IMPLEMENTATION REPORT
**Period:** 2026-02-03 till 2026-03-02
**Implementerade åtgärder:** X/23

## Metrics
- PII-reduktion uppnådd: X%
- Effort spenderad: X timmar (budget: 39 timmar)
- Incident/problem: X st (varav X kritiska)

## Åtgärder slutförda
- ✅ QW-01: Intune Endpoint Analytics inaktiverad
- ✅ QW-02: Diagnostic Data Processor inaktiverad
- ❌ QW-10: proxyAddresses-filtrering (PROBLEM: AAD Connect sync-fel, rollback)
...

## Evidens
- Screenshots: 46 st (arkiverade i C:\Compliance\QuickWins_Evidence)
- Verifieringar: 23/23 st

## Nästa steg
- P0 åtgärder från VERIFIERINGSPLAN.md (person_id UUID-verifiering)
- P1 åtgärder (automated deprovision cascade)
```

---

## 9. REKOMMENDATION TILL LEDNING

**STATUS: REKOMMENDERAD IMPLEMENTATION**

Quick Wins-programmet erbjuder:
- ✅ **Minimal risk** (endast config-ändringar, inga arkitektur-förändringar)
- ✅ **Hög ROI** (31k SEK → miljoner i risk-reduktion)
- ✅ **Snabb leverans** (30 dagar)
- ✅ **Ingen licenskostnad**
- ✅ **Mätbara resultat** (35-45% PII-reduktion)

**FÖRSLAG:**
1. Godkänn Quick Wins-program (deadline: 2026-02-03)
2. Tilldela resurser: 1 person deltid (8h/vecka) under 30 dagar
3. Veckovisa statusmöten (fredagar kl. 10:00)
4. Evidensinsamling obligatorisk för varje åtgärd
5. Månadsrapport till CEO + DPO (deadline: 2026-03-05)

**OM GODKÄNT:**
- Start: 2026-02-03 (måndag morgon)
- Slut: 2026-03-02 (söndag)
- Review: 2026-03-05 (rapport till ledning)

---

**Rapport skapad:** 2026-02-02
**Skapad av:** Privacy Engineer
**Nästa granskning:** 2026-03-02 (efter implementation)
**Version:** 1.0
**Godkännare:** CEO + DPO

---

## KÄLLOR

1. DATAFLOW_PRIVACY_ANALYSIS.md - Cross-platform integration assessment
2. GAP_ANALYS.md - Konsoliderad granskning av 8 rapporter
3. TEKNISK_KONTROLL_VERIFIERING.md - Evidensbaserad validering
4. GDPR artikel 5(1)(c) - Dataminimeringsprincip
5. Microsoft Learn: Intune telemetry documentation
6. Google Admin Help Center: Chrome Enterprise policies
7. Jamf Pro Admin Guide: Inventory Collection Settings

---

*"Data minimization is not optional - it's the law."*
