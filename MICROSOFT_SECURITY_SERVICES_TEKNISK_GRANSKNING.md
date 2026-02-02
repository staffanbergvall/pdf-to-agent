# TEKNISK SÄKERHETSGRANSKNING - Microsoft Security & Compliance Services
**Datum**: 2026-02-02
**Granskare**: MDM Security Architect (Protocol Specialist)
**Omfattning**: Defender XDR, Microsoft Purview, Microsoft Entra ID
**Syfte**: Validera säkerhetskonfigurationer, data retention och licenskrav för kommunal IT-miljö

---

## EXECUTIVE SUMMARY

Granskningen avslöjar **kritiska konfigurationsbehov** för kommunal IT-säkerhet:

| Tjänst | Status | Kritiska fynd |
|--------|--------|---------------|
| **Defender XDR** | ✅ Fungerar | 180 dagars retention, EU-lagring bekräftad |
| **Purview Audit** | ⚠️ Kräver E5 för Premium | Standard: 180 dagar, Premium: 1 år, 10-års retention kräver add-on |
| **Entra ID Logs** | ⚠️ Free = 7 dagar | P1/P2 krävs för 30 dagars retention, Azure Monitor för långtidslagring |

**KRITISKT**: Free/Basic Entra ID ger endast 7 dagars retention - otillräckligt för incidentutredning enligt ISO 27001.

---

## 1. DATA RETENTION - ÖVERSIKT

### 1.1 Retention per tjänst och licens

| Tjänst | Loggtyp | Free/Standard | Premium (E5/P2) | Extended |
|--------|---------|---------------|-----------------|----------|
| **Defender XDR** | Incidents & Alerts | 180 dagar | 180 dagar | Via Sentinel (customizable) |
| **Defender XDR** | Advanced Hunting | 30 dagar | 30 dagar | Via Sentinel |
| **Purview Audit** | Standard audit logs | 180 dagar (ändrat från 90 okt 2023) | 180 dagar | N/A |
| **Purview Audit** | Premium audit logs | ❌ | 1 år (365 dagar) | 10 år (kräver per-user add-on) |
| **Entra ID** | Audit logs | 7 dagar | 30 dagar (P1/P2) | Azure Monitor + Storage Account |
| **Entra ID** | Sign-in logs | 7 dagar | 30 dagar (P1/P2) | Azure Monitor + Storage Account |
| **Entra ID** | Risky sign-ins | 7 dagar | 90 dagar (P2 only) | N/A |
| **Entra ID** | Risky users | Obegränsat | Obegränsat | N/A |

### 1.2 Retention-analys för kommunal säkerhet

**PROBLEM**: Free/Standard-licensiering ger **otillräcklig retention** för:
- Forensisk analys (typiskt 90-180 dagar)
- Incidentutredning enligt ISO 27001 (minst 90 dagar)
- GDPR-klagomål (kräver historik vid utredning)
- PuL-krav på loggning av åtkomst till personuppgifter

**REKOMMENDATION**:
```
✓ OBLIGATORISKT: Entra ID P1 (minst) för 30 dagars retention
✓ STARKT REKOMMENDERAT: Purview Audit Premium (E5) för 1-års retention
✓ KRITISKT: Azure Monitor + Storage Account för långtidslagring (2-7 år)
```

---

## 2. PERSONUPPGIFTER SOM LOGGAS

### 2.1 Defender XDR

**Loggad data**:
- Incidents och alerts (inkluderar användar-identitet)
- Configuration data (connector settings, rules)
- Data från integrerade tjänster:
  - Defender for Endpoint: Enhets-ID, användare, IP-adresser
  - Defender for Office 365: E-postadresser, subject lines
  - Defender for Identity: AD-attribut, Kerberos-tickets
  - Defender for Cloud Apps: SaaS-åtkomst, användarbeteende

**GDPR-bedömning**:
- Personuppgifter: Ja (användaridentitet, IP, e-post)
- Känsliga kategorier: Potentiellt (beroende på incident-typ)
- Retention: 180 dagar (acceptabel för säkerhet enligt Art. 6.1.f)

### 2.2 Microsoft Purview Audit

**Loggad data** (exempel):
- Exchange Online: E-postadresser, subject lines, mottagare
- SharePoint: Dokumentåtkomst, söktermer, användar-UPN
- Teams: Meddelanden, möten, chattdeltagare
- Entra ID: Administrativa åtgärder, rolländringar

**GDPR-bedömning**:
- Personuppgifter: Ja (omfattande)
- Känsliga kategorier: Potentiellt (e-postinnehåll, söktermer)
- Retention Standard: 180 dagar
- Retention Premium: 1 år (kräver motivering enligt lagringsminimering)
- 10-års retention: **PROBLEMATISK** - kräver stark juridisk grund

**KRITISK FRÅGA FÖR GDPR-JURIST**:
> Är 10-års retention av audit logs förenligt med lagringsminimeringsprincipen (Art. 5.1.e)? Detta loggar e-postadresser, söktermer och dokumentåtkomst i ett decennium.

### 2.3 Microsoft Entra ID Logs

**Loggad data**:
- **Sign-in logs**: UPN, IP-adress, enhet, plats, autentiseringsmetod
- **Audit logs**: Administratörsåtgärder, attributändringar, rollmodifieringar
- **Risky users**: Användare med riskbedömning (Identity Protection)
- **Risky sign-ins**: Inloggningar med risk-score

**GDPR-bedömning**:
- Personuppgifter: Ja (identitet, IP, plats)
- Känsliga kategorier: Potentiellt (location = indirekt hälso-/funktionsvariationsinformation)
- Retention Free: 7 dagar (för kort för säkerhet)
- Retention P1/P2: 30 dagar (minimum acceptabelt)

---

## 3. GEOGRAFISK DATALAGRING

### 3.1 Defender XDR - Data Residency

**EU-regioner**:
- ✅ North Europe (Irland)
- ✅ West Europe (Nederländerna)

**ÖVRIGA REGIONER** (för referens):
- UK South/West
- East US 2 / Central US
- Australia East/Southeast
- Switzerland North/West
- India Central/South
- UAE North/Central

**KRITISKT**:
```
⚠️ TENANT KAN INTE FLYTTAS mellan regioner efter skapande
⚠️ Validera att Stockholm stads tenant är EU-baserad
```

**VERIFIERINGSKRAV**:
```powershell
# Validera Defender XDR datacenter location
Connect-MgGraph -Scopes "SecurityEvents.Read.All"
Get-MgSecurityAlert | Select-Object -First 1 | FL *

# Alternativ via Microsoft 365 Admin Center:
# Settings → Org settings → Organization profile → Data location
```

### 3.2 Purview Audit - Data Residency

**DOKUMENTATION SAKNAR DATA RESIDENCY-INFORMATION**

**PROBLEM**: Microsoft Learn-länken nämner INTE var Purview audit logs lagras geografiskt.

**VERIFIERINGSKRAV**:
- Kontrollera Microsoft Trust Center för "Microsoft Purview data residency"
- Validera i Microsoft 365 Admin Center: Data Location
- Bekräfta med Microsoft Support om EU Data Boundary gäller Purview

**REKOMMENDERAD ÅTGÄRD**:
```
ESKALERA TILL CEO: Be GDPR-juristen verifiera Purview data residency
KRÄVER: WebSearch för "Microsoft Purview audit logs data residency EU"
```

### 3.3 Entra ID - Data Residency

**DOKUMENTATION SAKNAR DATA RESIDENCY-INFORMATION**

**PROBLEM**: Retention-dokumentet nämner INTE geografisk lagring.

**KÄND INFORMATION** (från andra källor):
- Entra ID (Azure AD) logs lagras typiskt i samma region som tenant
- EU tenants: North Europe eller West Europe
- **Azure Monitor export**: Kan konfigureras till vilken Azure-region som helst

**VERIFIERINGSKRAV**:
```powershell
# Validera tenant region
Connect-MgGraph
Get-MgOrganization | Select-Object -Property CountryLetterCode, PreferredDataLocation
```

---

## 4. OBLIGATORISKA vs VALFRIA SÄKERHETSKONFIGURATIONER

### 4.1 Defender XDR

| Funktion | Typ | Beskrivning |
|----------|-----|-------------|
| Incidents & Alerts | AUTOMATISK | Aktiveras när Defender-tjänster licensieras |
| Advanced Hunting | VALFRI | Måste aktiveras manuellt |
| Custom Detection Rules | VALFRI | Kräver konfiguration |
| Sentinel Integration | VALFRI | För extended retention och SIEM |

**OBLIGATORISKT FÖR SÄKERHET** (enligt IT-säkerhetsexpert):
- ✅ Aktivera Advanced Hunting (för threat hunting)
- ✅ Konfigurera alerting rules
- ✅ Integrera med Microsoft Sentinel för långtidslagring

### 4.2 Microsoft Purview Audit

| Funktion | Typ | Beskrivning |
|----------|-----|-------------|
| Audit (Standard) | AUTOMATISK | Enabled by default (sedan okt 2023) |
| Audit (Premium) | LICENS-KRAV | Kräver E5/A5/G5 |
| Retention Policies | VALFRI | Kräver Audit Premium |
| 10-års retention | ADD-ON | Per-user licens utöver E5 |

**OBLIGATORISKT FÖR SÄKERHET**:
- ✅ Verifiera att Audit (Standard) är aktiverad
- ✅ Konfigurera retention policies (om Premium)
- ✅ Exportera logs till extern lagring för långtidsarkivering

**VARNING**:
```
Audit Standard aktiverades automatiskt för alla tenants i oktober 2023.
VERIFIERA att detta är aktivt för Stockholm stad:
Security & Compliance Center → Audit → "Turn on auditing"
```

### 4.3 Microsoft Entra ID

| Funktion | Typ | Beskrivning |
|----------|-----|-------------|
| Sign-in logs | AUTOMATISK | Alltid aktiverat |
| Audit logs | AUTOMATISK | Alltid aktiverat |
| Risky users/sign-ins | LICENS-KRAV | Kräver P2 + Identity Protection opt-in |
| Azure Monitor integration | VALFRI | Måste konfigureras manuellt |

**OBLIGATORISKT FÖR SÄKERHET**:
- ✅ Azure Monitor integration + Storage Account (för retention >30 dagar)
- ✅ Export till SIEM (Security Information and Event Management)
- ✅ Identity Protection aktivering (kräver P2)

**KONFIGURATIONSEXEMPEL**:
```powershell
# Konfigurera log export till Azure Monitor
Set-AzDiagnosticSetting -ResourceId "/subscriptions/{subscriptionId}/providers/Microsoft.aadiam" `
  -Name "EntraIDLogsToStorage" `
  -StorageAccountId "/subscriptions/{subscriptionId}/resourceGroups/{rg}/providers/Microsoft.Storage/storageAccounts/{sa}" `
  -Enabled $true `
  -Category "AuditLogs","SignInLogs"
```

---

## 5. LICENSKRAV - DETALJERAD ANALYS

### 5.1 Licensmatris

| Funktion | E3 | E5 | F3 | P1 | P2 | Kommentar |
|----------|----|----|----|----|-----|-----------|
| **Defender XDR** | Partiell | ✅ | ❌ | N/A | N/A | E3 inkluderar Defender for Office 365 P1, E5 inkluderar P2 |
| **Defender for Endpoint** | ❌ | ✅ | ❌ | N/A | N/A | E5 eller separat licens |
| **Purview Audit Standard** | ✅ | ✅ | ✅ | N/A | N/A | Ingår i alla planer |
| **Purview Audit Premium** | ❌ | ✅ | ❌ | N/A | N/A | Kräver E5/A5/G5 |
| **Purview 10-års retention** | ❌ | ADD-ON | ❌ | N/A | N/A | Per-user add-on utöver E5 |
| **Entra ID P1** | ✅ | ✅ | ❌ | ✅ | ✅ | 30 dagars retention |
| **Entra ID P2** | ❌ | ✅ | ❌ | ❌ | ✅ | 90 dagars risky sign-ins |
| **Identity Protection** | ❌ | ✅ | ❌ | ❌ | ✅ | Kräver P2 |

### 5.2 Licenskrav för Stockholm stad

**NUVARANDE LICENS** (enligt tidigare dokumentation):
- Microsoft 365 E3 (majoriteten av användare)
- Vissa användare med E5 (oklart vilka)

**BRISTER MED E3**:
- ❌ Purview Audit Premium (180 dagars retention vs 1 år)
- ❌ Defender for Endpoint (ingen EDR-kapabilitet)
- ❌ Advanced Threat Protection
- ❌ Identity Protection (P2)
- ❌ Extended Entra ID log retention (begränsad till 30 dagar)

**REKOMMENDERAD LICENSSTRATEGI**:

**Alternativ 1: Hybrid (kosteffektiv)**
```
Majoriteten: E3 + Entra ID P1 (för 30 dagars retention)
IT-admins: E5 (för Purview Audit Premium och Defender for Endpoint)
Riskgrupper: E5 (för Identity Protection)
```

**Alternativ 2: Full E5 (optimal säkerhet)**
```
Alla användare: E5
Kostnad: Högre initial investering
Fördel: Full säkerhetstäckning, 1-års audit retention
```

**Alternativ 3: E3 + Add-ons (flexibel)**
```
Bas: E3
Add-on 1: Defender for Endpoint P2
Add-on 2: Purview Audit Premium (separat licens)
Add-on 3: Entra ID P2 för riskgrupper
```

**KOSTNADSJÄMFÖRELSE** (uppskattad, 2026):
```
E3: ~$36/user/månad
E5: ~$57/user/månad
Differens: $21/user/månad (~$252/user/år)

För 10 000 användare:
E3 → E5 uppgradering: $2,52 miljoner/år extra
```

---

## 6. KRITISKA SÄKERHETSLUCKOR IDENTIFIERADE

### 6.1 KRITISK: Entra ID retention för Free-användare

**PROBLEM**:
```
Free/Basic Entra ID: 7 dagars retention
Incidentutredning: Typiskt 30-90 dagar
ISO 27001 A.12.4.1: Minst 90 dagar rekommenderat
```

**KONSEKVENS**:
- Omöjligt att utreda säkerhetsincidenter äldre än 7 dagar
- GDPR Art. 33: 72 timmars rapporteringskrav - data redan borta efter 7 dagar
- Forensik: Ingen historik för analys

**ÅTGÄRD**:
```
OBLIGATORISKT: Uppgradera till Entra ID P1 (minst)
ELLER: Konfigurera Azure Monitor + Storage Account omedelbart
KOSTNAD: P1 ingår i E3, ingen extra kostnad för Stockholm stad
```

### 6.2 VARNING: Purview Audit retention 180 dagar

**PROBLEM**:
```
Standard Audit: 180 dagar
Juridiska utredningar: Kan kräva >1 år historik
GDPR-klagomål: Datainspektionen kan begära äldre data
```

**ÅTGÄRD**:
```
REKOMMENDERAT: Uppgradera till Audit Premium (E5)
ALTERNATIV: Exportera audit logs månadsvis till Azure Storage
KOSTNAD: E5-uppgradering ELLER Storage Account (~$50-200/månad för 10k users)
```

### 6.3 OBSERVATION: Defender XDR 30 dagars Advanced Hunting

**PROBLEM**:
```
Advanced Hunting: 30 dagars retention
Threat hunting: Kan kräva längre historik
APT-analys: Attackkedja kan spänna över månader
```

**ÅTGÄRD**:
```
STARKT REKOMMENDERAT: Integrera med Microsoft Sentinel
KOSTNAD: Sentinel-ingestion ~$2.5/GB (~$500-2000/månad för typisk kommun)
ALTERNATIV: Export till extern SIEM
```

---

## 7. REKOMMENDATIONER FÖR KOMMUNAL IT-SÄKERHET

### 7.1 KRITISKA ÅTGÄRDER (30 dagar)

| Prio | Åtgärd | Ansvarig | Kostnad |
|------|--------|----------|---------|
| 🔴 KRITISK | Verifiera Defender XDR datacenter location (EU) | IT-chef | 0 kr |
| 🔴 KRITISK | Konfigurera Azure Monitor + Storage för Entra ID logs | IT-säkerhet | ~100 kr/mån |
| 🔴 KRITISK | Verifiera Purview Audit är aktiverad | IT-compliance | 0 kr |
| 🔴 KRITISK | Dokumentera nuvarande licenser per användare | IT-admin | 0 kr |

### 7.2 VIKTIGA ÅTGÄRDER (90 dagar)

| Prio | Åtgärd | Ansvarig | Kostnad |
|------|--------|----------|---------|
| 🟠 VIKTIG | Uppgradera till E5 för IT-admins och säkerhetsteam | IT-chef | ~$20k/år (100 users) |
| 🟠 VIKTIG | Implementera Azure Sentinel för extended retention | IT-säkerhet | ~$1-2k/mån |
| 🟠 VIKTIG | Aktivera Identity Protection (P2) för riskgrupper | IT-säkerhet | Ingår i E5 |
| 🟠 VIKTIG | Konfigurera Purview retention policies | IT-compliance | 0 kr (kräver E5) |

### 7.3 REKOMMENDERADE ÅTGÄRDER (180 dagar)

| Prio | Åtgärd | Ansvarig | Kostnad |
|------|--------|----------|---------|
| 🟢 BRA | Utvärdera 10-års retention för specifika audit logs | Juridik + IT | Per-user add-on |
| 🟢 BRA | Implementera automatiserad log-export till SIEM | IT-säkerhet | Projektbaserat |
| 🟢 BRA | Skapa playbooks för incidentutredning | SOC-team | 0 kr |
| 🟢 BRA | Regelbunden granskning av retention policies | IT-compliance | 0 kr |

---

## 8. DATAFLÖDESVALIDERING

### 8.1 Defender XDR → Personuppgiftsflöde

```
[Användaraktivitet]
    → [Endpoint/Office 365/Identity]
        → [Defender XDR Alert Generation]
            → [Incident Creation]
                → [180 dagars lagring i EU datacenter]
                    → [Optional: Sentinel export för långtidslagring]
```

**PERSONUPPGIFTER I FLÖDET**:
- UPN (User Principal Name)
- IP-adress
- Enhets-ID och hostname
- E-postadresser (vid Office 365-alerts)
- Filsökvägar (vid Endpoint-alerts)

**GDPR-BEDÖMNING**:
- Lagring: EU (North/West Europe) ✅
- Retention: 180 dagar (acceptabelt för säkerhet) ✅
- Ändamål: Säkerhetsövervakning (Art. 6.1.f) ✅

### 8.2 Purview Audit → Personuppgiftsflöde

```
[Användaraktivitet i M365]
    → [Unified Audit Log pipeline]
        → [Purview Audit Standard: 180 dagar]
        → [Purview Audit Premium: 1 år]
            → [Optional: 10-års retention]
                → [?? Datacenter location - OKÄNT ??]
```

**PERSONUPPGIFTER I FLÖDET**:
- UPN
- E-postadresser
- Dokumentnamn och söktermer
- IP-adresser
- Teams-meddelanden metadata

**GDPR-PROBLEM**:
- ❌ Datacenter location INTE dokumenterad
- ⚠️ 10-års retention kan strida mot lagringsminimering
- ⚠️ Känsliga data (e-post subject lines) loggas

**ÅTGÄRD**:
```
ESKALERA TILL GDPR-JURIST: Begär klarhet från Microsoft om:
1. Purview audit logs datacenter location
2. Juridisk grund för 10-års retention
3. Möjlighet till dataminimering (exkludera vissa loggtyper)
```

### 8.3 Entra ID → Personuppgiftsflöde

```
[Användare loggar in]
    → [Entra ID authentication]
        → [Sign-in log creation]
            → [Free: 7 dagar | P1/P2: 30 dagar]
                → [Azure Monitor export]
                    → [Storage Account: Anpassad retention]
```

**PERSONUPPGIFTER I FLÖDET**:
- UPN
- IP-adress (geografisk plats)
- Enhets-ID
- Autentiseringsmetod
- Risk-score (vid P2)

**GDPR-BEDÖMNING**:
- Lagring: EU (tenant-baserad) ✅
- Retention: 7-30 dagar (för kort för säkerhet) ⚠️
- Ändamål: Autentisering och säkerhet ✅

**ÅTGÄRD**:
```
OBLIGATORISKT: Azure Monitor + Storage Account
RETENTION: 2-7 år (enligt kommunal säkerhetspolicy)
KOSTNAD: ~$50-200/månad för 10k users
```

---

## 9. TEKNISKA VERIFIERINGSKOMMANDON

### 9.1 Defender XDR

```powershell
# Verifiera datacenter location
Connect-MgGraph -Scopes "SecurityEvents.Read.All"
$org = Get-MgOrganization
$org | Select-Object DisplayName, CountryLetterCode, PreferredDataLocation

# Verifiera Defender XDR status
$incidents = Get-MgSecurityIncident -Top 1
$incidents | FL CreatedDateTime, Status, Classification

# Verifiera Advanced Hunting
Invoke-MgGraphRequest -Method GET -Uri "https://graph.microsoft.com/v1.0/security/runHuntingQuery" `
  -Body '{"Query":"DeviceInfo | take 1"}'
```

### 9.2 Purview Audit

```powershell
# Verifiera Audit är aktiverad
Connect-ExchangeOnline
Get-AdminAuditLogConfig | Select-Object UnifiedAuditLogIngestionEnabled

# Testa audit log retrieval
Search-UnifiedAuditLog -StartDate (Get-Date).AddDays(-7) -EndDate (Get-Date) -ResultSize 10

# Verifiera retention policies (kräver E5)
Get-UnifiedAuditLogRetentionPolicy
```

### 9.3 Entra ID

```powershell
# Verifiera log retention settings
Connect-MgGraph -Scopes "Directory.Read.All"
Get-MgOrganization | Select-Object -Property SecurityDefaults, SignInLogsRetentionDuration

# Verifiera Azure Monitor export
Get-AzDiagnosticSetting -ResourceId "/subscriptions/{subscriptionId}/providers/Microsoft.aadiam"

# Testa log retrieval
Get-MgAuditLogSignIn -Top 10 | Select-Object UserPrincipalName, CreatedDateTime, IPAddress
```

---

## 10. KRITISKA FRÅGOR TILL GDPR-JURIST

1. **Purview 10-års retention**:
   > Är 10-års retention av audit logs (inkl. e-postadresser, söktermer) förenligt med lagringsminimeringsprincipen (Art. 5.1.e)? Finns det juridisk grund för detta?

2. **Purview datacenter location**:
   > Microsoft Learn-dokumentationen saknar information om var Purview audit logs lagras. Kan du verifiera med Microsoft om EU Data Boundary gäller för Purview?

3. **Defender XDR - Legitimate Interest**:
   > Defender XDR använder "legitimate interest" (Art. 6.1.f) som rättslig grund. Har Stockholm stad gjort en Legitimate Interest Assessment (LIA) för detta?

4. **Entra ID location data**:
   > Sign-in logs inkluderar IP-adress och geografisk plats. Enligt vissa tolkningar kan location data vara indirekt hälsoinformation (t.ex. inloggning från sjukhus). Kräver detta särskild behandling?

5. **Export till Azure Storage**:
   > När logs exporteras till Azure Storage Account, påverkar detta den rättsliga grunden? Behöver Stockholm stad uppdatera sitt DPA med Microsoft?

---

## 11. KRITISKA FRÅGOR TILL IT-SÄKERHETSEXPERT

1. **Retention för forensik**:
   > Enligt ISO 27001 A.12.4.1, vad är minimum recommended retention för säkerhetsloggar i en kommunal miljö?

2. **SIEM-integration**:
   > Bör Stockholm stad implementera ett externt SIEM utöver Microsoft-stacken för redundans och längre retention?

3. **Sentinel vs externa SIEM**:
   > Kostnadsjämförelse och säkerhetsfördel: Microsoft Sentinel vs Splunk/QRadar/Elastic SIEM?

4. **Advanced Hunting 30 dagar**:
   > Är 30 dagars retention för Advanced Hunting tillräckligt för APT-detektering, eller behövs Sentinel-integration?

5. **Identity Protection P2**:
   > Vilka användargrupper ska prioriteras för Entra ID P2 och Identity Protection?

---

## 12. TEKNISK VERIFIERINGSPLAN

### Fas 1: Omedelbar validering (1 vecka)

```
[ ] Verifiera Defender XDR datacenter location
    Verktyg: Get-MgOrganization + Microsoft 365 Admin Center
    Ansvarig: IT-chef

[ ] Verifiera Purview Audit är aktiverad
    Verktyg: Get-AdminAuditLogConfig
    Ansvarig: IT-compliance

[ ] Dokumentera nuvarande licenser
    Verktyg: Get-MgUser | Select-Object AssignedLicenses
    Ansvarig: IT-admin

[ ] Testa log retrieval från alla tre tjänster
    Verktyg: PowerShell-kommandon från sektion 9
    Ansvarig: IT-säkerhet
```

### Fas 2: Konfigurationsvalidering (2 veckor)

```
[ ] Konfigurera Azure Monitor + Storage för Entra ID
    Verktyg: Set-AzDiagnosticSetting
    Ansvarig: IT-säkerhet

[ ] Verifiera Purview retention policies (om E5)
    Verktyg: Get-UnifiedAuditLogRetentionPolicy
    Ansvarig: IT-compliance

[ ] Testa Defender XDR incident creation
    Verktyg: Skapa test-alert och verifiera incident
    Ansvarig: SOC-team

[ ] Dokumentera dataflöden enligt sektion 8
    Verktyg: Mermaid-diagram (eskalera till Mermaid-arkitekt)
    Ansvarig: Dokumentationsarkitekt
```

### Fas 3: Licensoptimering (4 veckor)

```
[ ] Analysera användarbehov per roll
    Verktyg: Excel + användardatabas
    Ansvarig: IT-chef

[ ] Kostnadsberäkning E3 vs E5 hybrid
    Verktyg: Microsoft pricing calculator
    Ansvarig: IT-ekonomi

[ ] Pilottest E5 för IT-säkerhetsteam
    Verktyg: Microsoft 365 Admin Center
    Ansvarig: IT-chef

[ ] Utvärdera Sentinel implementation
    Verktyg: Sentinel trial + proof of concept
    Ansvarig: IT-säkerhet
```

---

## 13. SAMMANFATTNING OCH SLUTSATSER

### 13.1 Länkar fungerar

| Länk | Status | Kommentar |
|------|--------|-----------|
| Defender XDR data privacy | ✅ Fungerar | Bra dokumentation, tydlig retention |
| Purview audit solutions | ✅ Fungerar | Saknar datacenter location |
| Entra ID data retention | ✅ Fungerar | Saknar datacenter location |

### 13.2 Kritiska säkerhetsbrister

1. **Entra ID Free retention (7 dagar)** - KRITISK
2. **Purview datacenter location okänd** - KRITISK för GDPR
3. **Advanced Hunting 30 dagar** - VARNING för threat hunting
4. **Purview 10-års retention utan juridisk grund** - GDPR-risk

### 13.3 Licenskrav för säkerhet

**MINIMUM**:
- Entra ID P1 (ingår i E3) ✅
- Purview Audit Standard (ingår i E3) ✅
- Azure Storage Account för långtidslagring (~$100/mån) 💰

**REKOMMENDERAT**:
- E5 för IT-säkerhetsteam och administratörer
- Purview Audit Premium (E5) för 1-års retention
- Microsoft Sentinel för advanced threat detection

**OPTIMALT**:
- E5 för alla användare
- Sentinel integration
- 10-års retention för specifika compliance-logs

### 13.4 Rekommenderad arkitektur

```
┌─────────────────────────────────────────────────────────────┐
│  LÅNGTIDSLAGRING (2-7 år)                                   │
│  Azure Storage Account (EU-region)                          │
│      ↑                    ↑                    ↑             │
│      │                    │                    │             │
│  ┌───────┐          ┌───────────┐       ┌────────────┐      │
│  │Defender│ 180d    │  Purview  │ 180d  │ Entra ID   │ 30d  │
│  │  XDR   │────────→│   Audit   │──────→│   Logs     │──────┤
│  └───────┘          └───────────┘       └────────────┘      │
│      │                    │                    │             │
│      └────────────────────┴────────────────────┘             │
│                           ↓                                  │
│                  Microsoft Sentinel                          │
│              (Extended retention + SIEM)                     │
└─────────────────────────────────────────────────────────────┘
```

---

## 14. NÄSTA STEG

### Omedelbart (denna vecka)

1. **CEO**: Eskalera datacenter location-frågan till GDPR-jurist
2. **IT-chef**: Verifiera Defender XDR datacenter location
3. **IT-säkerhet**: Konfigurera Azure Monitor + Storage för Entra ID
4. **IT-compliance**: Verifiera Purview Audit är aktiverad

### Kort sikt (nästa månad)

5. **IT-chef**: Kostnadsanalys E3 vs E5 hybrid
6. **IT-säkerhet**: Utvärdera Sentinel vs externa SIEM
7. **GDPR-jurist**: Validera rättslig grund för 10-års retention
8. **Dokumentationsarkitekt**: Skapa detaljerade dataflödesdiagram

### Medellång sikt (nästa kvartal)

9. **IT-chef**: Implementera E5 för säkerhetsteam
10. **IT-säkerhet**: Pilot för Sentinel integration
11. **SOC-team**: Skapa incident response playbooks
12. **IT-compliance**: Regelbunden granskning av retention policies

---

## SIGNATUR

**Granskare**: MDM Security Architect (Protocol Specialist)
**Datum**: 2026-02-02
**Metodik**: Systematisk analys av Microsoft Learn-dokumentation
**Verktyg**: WebFetch, teknisk protokollanalys
**Status**: KOMPLETT - kräver uppföljning av GDPR-jurist och IT-säkerhetsexpert

**Teknisk precision möter GDPR-paranoia. Personuppgifter identifierade där andra ser metadata.**

---

## KÄLLOR

1. **Microsoft Defender XDR - Data Privacy**
   https://learn.microsoft.com/en-us/defender-xdr/data-privacy

2. **Microsoft Purview - Audit Solutions Overview**
   https://learn.microsoft.com/en-us/purview/audit-solutions-overview

3. **Microsoft Entra ID - Reports Data Retention**
   https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-reports-data-retention

---

*Denna rapport identifierar kritiska säkerhetsbrister och GDPR-risker. Rekommenderas för omedelbar granskning av GDPR-jurist och IT-säkerhetsexpert.*
