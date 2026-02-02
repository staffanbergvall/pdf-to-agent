# VERIFIERINGSPLAN - MDM COMPLIANCE FAS 2

**Datum:** 2026-02-02
**Projektledare:** Compliance-projektledare
**Omfattning:** Verifiering av alla kritiska och höga risker identifierade i Fas 1
**Status:** AKTIV
**Nästa review:** Varje vecka tills alla P0-åtgärder är verifierade

---

## Executive Summary

Fas 1 har identifierat **19 risker** varav:
- **3 KRITISKA** (P0-åtgärder)
- **5 HÖGA** (P1-åtgärder)
- **9 MEDEL** (P2-åtgärder)
- **2 LÅGA** (P3-åtgärder)

Denna verifieringsplan fokuserar på **DE 8 HÖGSTA RISKERNA** (KRITISK + HÖG) som måste verifieras/åtgärdas inom 7-90 dagar.

**Kritisk deadline:** 2026-02-09 (7 dagar) för personnummer-verifiering

---

## GRANSKNINGSÖVERSIKT - FAS 1 RESULTAT

| Agent | Rapport | Status | Kritiska fynd |
|-------|---------|--------|---------------|
| IT-säkerhetsexpert | IT_SAKERHETSGRANSKNINGSRAPPORT.md | ✅ KLAR | 5 risker (R1-R5) |
| Apple MDM-specialist | findings.md rad 194-863 | ✅ KLAR | 8 risker (R-APPLE-01 till -08) |
| Multi-platform MDM | TEKNISK_MDM_VALIDERING_RAPPORT.md | ✅ KLAR | 10 risker (G-R1 till G-R10) |
| Privacy Engineer | TEKNISK_GRANSKNINGSRAPPORT_ARTIKEL_32.md | ✅ KLAR | Artikel 32-validering |
| Data Flow Architect | DATAFLOW_PRIVACY_ANALYSIS.md + MDM_EXECUTIVE_SUMMARY.md | ✅ KLAR | Cross-platform analys |
| GDPR-jurist | findings.md rad 864-971 | ✅ KLAR | 10 juridiska risker (JR-1 till JR-10) |
| Dokumentationsarkitekt | MDM_EXECUTIVE_SUMMARY.md | ✅ KLAR | Executive summary |

---

## VERIFIERINGSSTRATEGI

### Steg 1: Kritisk Verifiering (P0 - 7-30 dagar)
- Fokus på KRITISKA risker som kan vara GDPR-brott
- Verifieringsmetod: Teknisk inspektion + dokumentgranskning
- Ansvar: Specialist + Compliance-projektledare
- Rapportering: Daglig status

### Steg 2: Hög Prioritet (P1 - 30-90 dagar)
- Fokus på HÖGA risker med betydande konsekvens
- Verifieringsmetod: Teknisk validering + juridisk bedömning
- Ansvar: Specialist + GDPR-jurist
- Rapportering: Veckovis status

### Steg 3: Medel Prioritet (P2 - 90+ dagar)
- Fokus på förbättringsåtgärder och optimeringar
- Verifieringsmetod: Policy review + teknisk implementering
- Ansvar: IT-drift + specialister
- Rapportering: Månadsvis status

---

## KRITISK PRIORITET (P0) - VERIFIERING OMEDELBART

### K1: ASM person_id-korrelationsrisk (R-APPLE-01 / DATA-FLOW-P0-01 / JR-1)

**Risk-ID:** R-APPLE-01 / DATA-FLOW-P0-01 / JR-1
**System:** Apple School Manager (SFTP-export)
**Risknivå:** **KRITISK**
**Juridisk grund:** Artikel 87 GDPR + Dataskyddslagen 3 kap. 10 §

**Påstående att verifiera:**
> person_id i ASM SFTP-export kan vara sekventiellt korrelerad med personnummer via BER elev-ID. Om elever skrivs in i personnummerordning (födelsedatum) blir person_id indirekt härledbar.

**Verifieringsmetod:**
1. **Teknisk inspektion (IT-säkerhetsexpert + Apple MDM-specialist):**
   - Exportera faktisk `students.csv` från ASM SFTP-server
   - Analysera `person_id`-fält för 50-100 slumpade elever
   - Verifiera att `person_id` är **UUID4** (randomiserad, ej sekventiell)
   - Kontrollera om korrelation finns med födelsedatum

2. **Källsystemsanalys (IT-säkerhetsexpert):**
   - Granska IPAK-databas: Hur genereras `elev-ID`?
   - Kontrollera AD-export script: Vad mappas till `person_id`?
   - Verifiera att personnummer **ALDRIG** synkas till AD-attribut

3. **Dokumentgranskning (GDPR-jurist):**
   - Kontrollera BER-IPAK integrationsdokumentation
   - Verifiera att personnummer-spärr är dokumenterad
   - Granska datamappning: BER → IPAK → AD → ASM

**Ansvariga:**
- **Ledare:** IT-säkerhetsexpert
- **Support:** Apple MDM-specialist
- **Juridisk validering:** GDPR-jurist
- **Koordination:** Compliance-projektledare

**Deadline:** **2026-02-09 (7 dagar)**

**Verifieringskriterier (godkänt om):**
- ✅ `person_id` är UUID4 (format: `xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx`)
- ✅ Ingen sekventiell korrelation med födelsedatum
- ✅ Personnummer stannar i IPAK (ej synkat till AD/ASM)
- ✅ Dokumenterad mappning: personnummer → UUID → person_id

**Om verifieringen misslyckas:**
- **Åtgärd:** Implementera UUID-generering i IPAK omedelbart
- **Eskalering:** Kontakta IMY inom 72 timmar (artikel 33-anmälan)
- **Deadline:** 30 dagar för migration till UUID

**Status:** ⏳ EJ PÅBÖRJAD

---

### K2: GCDS Super Admin-överpriviligering (G-R9 / DATA-FLOW-P0-02)

**Risk-ID:** G-R9 / DATA-FLOW-P0-02
**System:** Google Cloud Directory Sync (GCDS)
**Risknivå:** **KRITISK**
**Juridisk grund:** Artikel 32(1)(b) GDPR (lämpliga tekniska åtgärder)

**Påstående att verifiera:**
> GCDS service account har Super Admin-rättigheter i Google Workspace. Credential theft = full kompromiss av Google-miljön (~X 000 Chromebook-användare).

**Verifieringsmetod:**
1. **Google Workspace audit (Multi-platform MDM-specialist):**
   - Logga in Google Admin Console
   - Navigera till **Admin roles**
   - Lista alla service accounts med Super Admin-rollen
   - Identifiera GCDS service account
   - Verifiera om den har Super Admin eller lägre roll

2. **GCDS-konfigurationsgranskning (IT-säkerhetsexpert):**
   - Granska GCDS config.xml
   - Kontrollera vilka **API scopes** som används
   - Verifiera minimala behörigheter för sync-funktionalitet

3. **Juridisk bedömning (GDPR-jurist):**
   - Bedöm om Super Admin uppfyller artikel 32(1)(b)
   - Verifiera om princip om lägsta behörighet (least privilege) är uppfylld

**Ansvariga:**
- **Ledare:** Multi-platform MDM-specialist
- **Support:** IT-säkerhetsexpert
- **Juridisk validering:** GDPR-jurist
- **Koordination:** Compliance-projektledare

**Deadline:** **2026-02-03 (1 dag)**

**Verifieringskriterier (godkänt om):**
- ❌ **EJ GODKÄNT:** Super Admin-roll
- ✅ **GODKÄNT:** User Management Admin-roll
- ✅ GCDS-config använder endast nödvändiga API scopes
- ✅ Service account credentials är roterade (max 90 dagar)

**Om verifieringen bekräftar Super Admin:**
- **Åtgärd:** Reducera till User Management Admin omedelbart
- **Implementation:** 2 timmar (teknisk komplexitet: låg)
- **Test:** Verifiera att sync fortfarande fungerar
- **Deadline:** 2026-02-03 (1 dag)

**Status:** ⏳ EJ PÅBÖRJAD

---

### K3: IPAK insider threat-exponering (R1 / DATA-FLOW-P0-03)

**Risk-ID:** R1 / DATA-FLOW-P0-03
**System:** IPAK SQL-databas (Privacy Hotspot)
**Risknivå:** **HÖG** (prioriterad som kritisk pga personnummer)
**Juridisk grund:** Artikel 32(1)(b) GDPR + Dataskyddslagen 3 kap. 10 §

**Påstående att verifiera:**
> IPAK SQL-databas tillåter IT-admins att köra `SELECT * FROM ipak_users` och exportera personnummer utan teknisk spärr. Endast organisatoriska kontroller.

**Verifieringsmetod:**
1. **SQL-behörighetsaudit (IT-säkerhetsexpert):**
   - Lista alla SQL Server logins med db_datareader eller högre
   - Testa query: `SELECT personnummer FROM ipak_users LIMIT 10`
   - Verifiera om query blockeras av teknisk spärr
   - Kontrollera om Column-Level Security (CLS) eller Dynamic Data Masking (DDM) används

2. **DLP-granskning (IT-säkerhetsexpert):**
   - Verifiera om Microsoft Purview DLP är konfigurerad
   - Kontrollera om pattern `\d{6,8}-\d{4}` (personnummer) detekteras
   - Testa export av personnummer via SQL Management Studio
   - Verifiera om DLP blockerar eller loggar exporten

3. **Database view-granskning (IT-säkerhetsexpert):**
   - Kontrollera om views UTAN personnummer-kolumn finns
   - Verifiera om admins kan query via views istället för direktaccess

**Ansvariga:**
- **Ledare:** IT-säkerhetsexpert
- **Support:** DBA (Database Administrator)
- **Juridisk validering:** GDPR-jurist
- **Koordination:** Compliance-projektledare

**Deadline:** **2026-03-02 (30 dagar)**

**Verifieringskriterier (godkänt om):**
- ✅ Database views UTAN personnummer-kolumn finns
- ✅ Admins har ENDAST access till views (EJ direktaccess till tabeller)
- ✅ Microsoft Purview DLP är konfigurerad för personnummer-pattern
- ✅ DLP blockerar export av >10 personnummer

**Om verifieringen misslyckas:**
- **Åtgärd 1:** Skapa database views utan personnummer
- **Åtgärd 2:** Implementera Microsoft Purview DLP
- **Åtgärd 3:** Revoke direktaccess till tabeller
- **Deadline:** 30 dagar

**Status:** ⏳ EJ PÅBÖRJAD

---

## HÖG PRIORITET (P1) - VERIFIERING 30-90 DAGAR

### H1: Saknad automatiserad deprovision (DATA-FLOW-P1-04)

**Risk-ID:** DATA-FLOW-P1-04
**System:** ASM, Jamf, Google, SCCM
**Risknivå:** **HÖG**
**Juridisk grund:** Artikel 5(1)(e) GDPR (lagringsminimering)

**Påstående att verifiera:**
> 7 av 9 system saknar automatiserad deprovision. Data kvarstår i genomsnitt 120 dagar efter användarens avslut. ASM/Jamf kräver manuell radering.

**Verifieringsmetod:**
1. **Deprovision-testfall (Data Flow Architect + alla MDM-specialister):**
   - Skapa testanvändare i BER
   - Synka till alla MDM-system
   - Inaktivera testanvändare i BER
   - Mät tid tills konto raderas från varje system:
     - IPAK
     - AD
     - Entra ID
     - Intune
     - SCCM
     - Google Workspace
     - ASM
     - Jamf Pro
     - ABM

2. **Automatiseringsgranskning (IT-säkerhetsexpert):**
   - Kontrollera om Azure Function eller webhook finns för deprovision
   - Verifiera om BER-webhook triggar radering i alla system
   - Granska retention policies per system

3. **Retention-mätning (Data Flow Architect):**
   - Beräkna genomsnittlig retention för inaktiverade användare
   - Identifiera vilket system som har längst retention
   - Dokumentera orphaned accounts per system

**Ansvariga:**
- **Ledare:** Data Flow Architect
- **Support:** IT-säkerhetsexpert + alla MDM-specialister
- **Juridisk validering:** GDPR-jurist
- **Koordination:** Compliance-projektledare

**Deadline:** **2026-05-02 (90 dagar)**

**Verifieringskriterier (godkänt om):**
- ✅ Automatiserad deprovision finns i minst 7/9 system
- ✅ Genomsnittlig retention <7 dagar (nuvarande: 120 dagar)
- ✅ ASM/Jamf radering triggas automatiskt av BER-webhook
- ✅ Inga orphaned accounts äldre än 7 dagar

**Om verifieringen misslyckas:**
- **Åtgärd:** Implementera Azure Function deprovision cascade
- **Teknisk komplexitet:** Hög (integration med 9 system)
- **Deadline:** 90 dagar

**Status:** ⏳ EJ PÅBÖRJAD

---

### H2: Apple SCC-avtal ej verifierat (JR-2 / R-APPLE-02)

**Risk-ID:** JR-2 / R-APPLE-02
**System:** Apple School Manager (USA)
**Risknivå:** **HÖG**
**Juridisk grund:** Artikel 46(2)(c) GDPR (Standard Contractual Clauses)

**Påstående att verifiera:**
> Apple använder SCC + CBPR för tredjelandsöverföring till USA. Oklart om 2021 års SCC är tecknade. TIA ofullständig.

**Verifieringsmetod:**
1. **Avtalsgranskning (GDPR-jurist):**
   - Inhämta Apple School Manager Agreement
   - Verifiera att **2021 års SCC** (New SCCs) är inkluderade
   - Kontrollera om Apple har tecknat Data Transfer Agreement
   - Granska om CBPR (Cross-Border Privacy Rules) är dokumenterad

2. **TIA-granskning (GDPR-jurist + IT-säkerhetsexpert):**
   - Kontrollera om TIA (Transfer Impact Assessment) finns
   - Verifiera om EDPB Rec 01/2020 Steg 3 (USA-lagstiftning) är analyserad
   - Bedöm om supplementary measures är implementerade

3. **Apple DPA-inhämtning (Upphandling + GDPR-jurist):**
   - Kontakta Apple Support för att få kopia av DPA
   - Verifiera att Stockholm stad är listad som Data Controller

**Ansvariga:**
- **Ledare:** GDPR-jurist
- **Support:** IT-säkerhetsexpert
- **Upphandling:** DPA-inhämtning
- **Koordination:** Compliance-projektledare

**Deadline:** **2026-03-04 (30 dagar)**

**Verifieringskriterier (godkänt om):**
- ✅ 2021 års SCC är tecknade med Apple
- ✅ Apple DPA är inhämtad och granskad
- ✅ TIA är uppdaterad med EDPB Rec 01/2020 Steg 3
- ✅ Supplementary measures dokumenterade (om nödvändiga)

**Om verifieringen misslyckas:**
- **Åtgärd 1:** Kontakta Apple för att teckna 2021 års SCC
- **Åtgärd 2:** Genomför fullständig TIA enligt EDPB
- **Åtgärd 3:** Överväg alternativa lösningar (EU-baserad MDM)
- **Eskalering:** Kontakta DPO och juridisk avdelning
- **Deadline:** 30 dagar

**Status:** ⏳ EJ PÅBÖRJAD

---

### H3: Saknade PuB-avtal (JR-3)

**Risk-ID:** JR-3
**System:** Apple, Jamf, Ivanti
**Risknivå:** **HÖG**
**Juridisk grund:** Artikel 28(3) GDPR (personuppgiftsbiträdesavtal)

**Påstående att verifiera:**
> Personuppgiftsbiträdesavtal med Apple, Jamf och Ivanti saknas eller ej verifierade.

**Verifieringsmetod:**
1. **Avtalsinventering (GDPR-jurist + Upphandling):**
   - Inventera alla avtal med Apple, Jamf, Ivanti
   - Identifiera om DPA (Data Processing Agreement) finns
   - Verifiera att DPA uppfyller artikel 28(3)-krav

2. **Artikel 28(3)-checklista (GDPR-jurist):**
   - Kontrollera om följande finns i DPA:
     - ✓ Behandling endast på instruktion från PuA
     - ✓ Sekretessåtagande för personal
     - ✓ Lämpliga säkerhetsåtgärder (artikel 32)
     - ✓ Användning av underbiträden
     - ✓ Bistånd vid registrerades rättigheter
     - ✓ Radering eller återlämnande av data
     - ✓ Revision och inspektion
     - ✓ Information om underbiträden

3. **Underbiträdesregister (GDPR-jurist):**
   - Skapa register över alla underbiträden per leverantör
   - Verifiera att underbiträden uppfyller samma krav

**Ansvariga:**
- **Ledare:** GDPR-jurist
- **Support:** Upphandling
- **Koordination:** Compliance-projektledare

**Deadline:** **2026-04-02 (60 dagar)**

**Verifieringskriterier (godkänt om):**
- ✅ Apple DPA finns och uppfyller artikel 28(3)
- ✅ Jamf DPA finns och uppfyller artikel 28(3)
- ✅ Ivanti DPA finns och uppfyller artikel 28(3) (eller avslutad leverantör)
- ✅ Underbiträdesregister skapat för alla tre leverantörer

**Om verifieringen misslyckas:**
- **Åtgärd:** Teckna DPA med respektive leverantör
- **Eskalering:** Överväg att avsluta leverantörsrelation om DPA ej kan tecknas
- **Deadline:** 60 dagar

**Status:** ⏳ EJ PÅBÖRJAD

---

### H4: Chrome Sync för barn <13 år (CR3 / G-R5)

**Risk-ID:** CR3 / G-R5
**System:** Google Chrome Sync
**Risknivå:** **MEDEL** (höjd till HÖG pga barndata)
**Juridisk grund:** Artikel 8 GDPR + EDPB Statement 02/2020 (barn)

**Påstående att verifiera:**
> Chrome Sync aktiverat för alla elever → browsing history, bookmarks, passwords synkas till Google Cloud. Barn under 13 år omfattas av förstärkt skydd (GDPR Art. 8).

**Verifieringsmetod:**
1. **Google Admin Console audit (Multi-platform MDM-specialist):**
   - Navigera till Devices → Chrome → Settings
   - Kontrollera **Chrome Sync-policy** per OU (Organizational Unit)
   - Verifiera om Sync är aktiverad för grundskole-OU (F-6)
   - Identifiera vilka OU:er som innehåller elever <13 år

2. **Data Residency-granskning (Multi-platform MDM-specialist):**
   - Kontrollera om EU Data Residency täcker Chrome Sync
   - Verifiera var Chrome Sync-data lagras (EU vs USA)

3. **Juridisk bedömning (GDPR-jurist):**
   - Bedöm om browsing history är personuppgift
   - Verifiera om förstärkt skydd för barn (EDPB Statement 02/2020) är uppfyllt

**Ansvariga:**
- **Ledare:** Multi-platform MDM-specialist
- **Support:** GDPR-jurist
- **Koordination:** Compliance-projektledare

**Deadline:** **2026-02-03 (1 dag) - Låg teknisk komplexitet**

**Verifieringskriterier (godkänt om):**
- ✅ Chrome Sync är inaktiverad för elever <13 år
- ✅ Policy är konfigurerad per OU (grundskola vs gymnasium)
- ✅ Verifierat att ingen browsing history synkas för barn

**Om verifieringen bekräftar att Sync är aktiverad:**
- **Åtgärd:** Inaktivera Chrome Sync för grundskole-OU
- **Implementation:** 30 minuter (policy-ändring)
- **Deadline:** 2026-02-03 (1 dag)

**Status:** ⏳ EJ PÅBÖRJAD

---

### H5: Jamf Inventory - Installed Apps (R-APPLE-06 / JR-9)

**Risk-ID:** R-APPLE-06 / JR-9
**System:** Jamf Pro
**Risknivå:** **HÖG**
**Juridisk grund:** Artikel 9 GDPR (särskilda kategorier av personuppgifter)

**Påstående att verifiera:**
> Jamf inventory samlar "installed apps" → potentiell beteendeprofil. Risk att hälsoappar avslöjar hälsouppgifter (artikel 9).

**Verifieringsmetod:**
1. **Jamf Inventory-konfigurationsgranskning (Apple MDM-specialist):**
   - Logga in Jamf Pro admin console
   - Navigera till Settings → Computer/Mobile Device Inventory Collection
   - Verifiera om "Installed Applications" är aktiverad
   - Granska om inventory begränsas till managed apps eller alla apps

2. **App-kategorisering (Apple MDM-specialist + GDPR-jurist):**
   - Exportera lista över alla samlade appar
   - Kategorisera appar:
     - **Hälsoappar** (artikel 9-risk: MYCKET HÖG)
     - **Mental hälsa** (artikel 9-risk: MYCKET HÖG)
     - **Dating-appar** (sexuell läggning - artikel 9-risk: HÖG)
     - **Religiösa appar** (artikel 9-risk: HÖG)
     - **Standard-produktivitet** (artikel 9-risk: LÅG)

3. **Juridisk bedömning (GDPR-jurist):**
   - Bedöm om installed apps-lista är "särskild kategori" enligt artikel 9
   - Verifiera om explicit samtycke (artikel 9(2)(a)) finns
   - Bedöm om dataminimering är uppfylld

**Ansvariga:**
- **Ledare:** Apple MDM-specialist
- **Support:** GDPR-jurist
- **Koordination:** Compliance-projektledare

**Deadline:** **2026-05-02 (90 dagar)**

**Verifieringskriterier (godkänt om):**
- ✅ Inventory samlar ENDAST managed apps (ej alla apps)
- ✅ Ingen hälsoapp-data samlas
- ✅ Dataminimering dokumenterad i DPIA
- ✅ Användarinformation (artikel 13) inkluderar app-inventory

**Om verifieringen bekräftar att alla apps samlas:**
- **Åtgärd 1:** Begränsa inventory till managed apps endast
- **Åtgärd 2:** Uppdatera användarinformation (artikel 13/14)
- **Åtgärd 3:** Radera befintliga installed apps-data
- **Deadline:** 90 dagar

**Status:** ⏳ EJ PÅBÖRJAD

---

## MEDEL PRIORITET (P2) - VERIFIERING 90+ DAGAR

### M1: GCDS EU Data Residency (G-R1)

**Risk-ID:** G-R1
**System:** Google Workspace
**Risknivå:** **MEDEL** (höjd från LÅG pga barns data)
**Juridisk grund:** Artikel 44-49 GDPR (tredjelandsöverföringar)

**Påstående att verifiera:**
> EU Data Residency måste verifieras som aktiverad för Google Workspace (SPV med barn).

**Verifieringsmetod:**
1. **Google Admin Console audit (Multi-platform MDM-specialist):**
   - Logga in Google Admin Console
   - Navigera till Account → Data regions
   - Verifiera att **EU Data Residency** är aktiverad
   - Kontrollera vilka tjänster som täcks (Gmail, Drive, Classroom)

2. **DPA-granskning (GDPR-jurist):**
   - Verifiera att Google Workspace DPA inkluderar EU Data Residency
   - Kontrollera om Service Data Addendum är tecknat

**Ansvariga:**
- **Ledare:** Multi-platform MDM-specialist
- **Support:** GDPR-jurist
- **Koordination:** Compliance-projektledare

**Deadline:** **2026-04-02 (60 dagar)**

**Status:** ⏳ EJ PÅBÖRJAD

---

### M2: Jamf Lost Mode GPS-spårning (R-APPLE-04)

**Risk-ID:** R-APPLE-04
**System:** Jamf Pro
**Risknivå:** **MEDEL**
**Juridisk grund:** Artikel 13/14 GDPR (information till registrerade)

**Påstående att verifiera:**
> Jamf Lost Mode aktiverar GPS-spårning. Oklart om Location Services är aktiverat.

**Verifieringsmetod:**
1. **Policy-granskning (Apple MDM-specialist):**
   - Logga in Jamf Pro
   - Navigera till Settings → Global Management → Mobile Device Management
   - Verifiera om **Location Services** är aktiverat
   - Kontrollera om Lost Mode har använts historiskt (loggar)

2. **Användarinformation-granskning (GDPR-jurist):**
   - Verifiera om information om GPS-spårning finns i:
     - Användaravtal vid enhetsutlämning
     - Integritetspolicy
     - Användarinformation enligt artikel 13/14

**Ansvariga:**
- **Ledare:** Apple MDM-specialist
- **Support:** GDPR-jurist
- **Koordination:** Compliance-projektledare

**Deadline:** **2026-05-02 (90 dagar)**

**Status:** ⏳ EJ PÅBÖRJAD

---

### M3: NavvTrack third-party (R-APPLE-05)

**Risk-ID:** R-APPLE-05
**System:** Jamf Pro + NavvTrack (om implementerat)
**Risknivå:** **KRITISK** (om implementerat) / **LÅG** (om ej implementerat)
**Juridisk grund:** Artikel 28(3) + 44-49 GDPR

**Påstående att verifiera:**
> NavvTrack third-party GPS-spårning kan vara implementerad. HETSIG GDPR-RISK om använd utan TIA + samtycke.

**Verifieringsmetod:**
1. **Integration-audit (Apple MDM-specialist + IT-säkerhetsexpert):**
   - Granska Jamf Pro integrations-lista
   - Verifiera om NavvTrack eller liknande GPS-tjänst är konfigurerad
   - Kontrollera fakturor från Jamf för NavvTrack-licenser

2. **GPS-data-granskning (IT-säkerhetsexpert):**
   - Testa sample av enheter för GPS-loggar
   - Verifiera om GPS-koordinater finns i Jamf-databas

**Ansvariga:**
- **Ledare:** Apple MDM-specialist
- **Support:** IT-säkerhetsexpert
- **Koordination:** Compliance-projektledare

**Deadline:** **2026-02-09 (7 dagar) - Snabb verifiering**

**Status:** ⏳ EJ PÅBÖRJAD

---

### M4: ASM iCloud 200GB-innehåll (R-APPLE-08)

**Risk-ID:** R-APPLE-08
**System:** Apple School Manager (iCloud lagring)
**Risknivå:** **HÖG**
**Juridisk grund:** Artikel 5(1)(c) GDPR (dataminimering)

**Påstående att verifiera:**
> 200GB iCloud-lagring per Managed Apple ID. Oklart vad som lagras (skolarbeten vs personligt innehåll).

**Verifieringsmetod:**
1. **iCloud-policy-granskning (Apple MDM-specialist):**
   - Dokumentera vad elever/personal får lagra i iCloud
   - Verifiera om skolarbeten/personligt innehåll separeras
   - Kontrollera om backup-policy inkluderar iCloud

2. **Sample-granskning (Apple MDM-specialist + GDPR-jurist):**
   - Få samtycke från 5-10 användare för att granska iCloud-innehåll
   - Kategorisera innehåll (skolarbeten, foton, dokument)
   - Bedöm om känsliga personuppgifter lagras

**Ansvariga:**
- **Ledare:** Apple MDM-specialist
- **Support:** GDPR-jurist
- **Koordination:** Compliance-projektledare

**Deadline:** **2026-04-02 (60 dagar)**

**Status:** ⏳ EJ PÅBÖRJAD

---

### M5: AAD Connect attributfiltrering (R5 / R3)

**Risk-ID:** R5 / R3
**System:** Azure AD Connect
**Risknivå:** **MEDEL**
**Juridisk grund:** Artikel 5(1)(c) GDPR (dataminimering)

**Påstående att verifiera:**
> Azure AD Connect synkar ~70 attribut från AD till Entra ID. Oklart om alla är nödvändiga.

**Verifieringsmetod:**
1. **Attributmappning-granskning (IT-säkerhetsexpert):**
   - Exportera lista över alla synkade attribut
   - Kategorisera attribut (nödvändiga vs onödiga)
   - Verifiera om känsliga attribut (title, department, manager) är nödvändiga

2. **Dataminimering-bedömning (GDPR-jurist + IT-säkerhetsexpert):**
   - Bedöm om varje attribut uppfyller artikel 5(1)(c)
   - Skapa whitelist av nödvändiga attribut

**Ansvariga:**
- **Ledare:** IT-säkerhetsexpert
- **Support:** GDPR-jurist
- **Koordination:** Compliance-projektledare

**Deadline:** **2026-03-02 (30 dagar)**

**Status:** ⏳ EJ PÅBÖRJAD

---

## ÖVERGRIPANDE VERIFIERINGSMETRIK

### Baseline (nuvarande status)
| Metric | Värde |
|--------|-------|
| Verifierade kritiska risker | 0/3 (0%) |
| Verifierade höga risker | 0/5 (0%) |
| Genomsnittlig retention | 120 dagar |
| System med automatiserad deprovision | 2/9 (22%) |
| PuB-avtal verifierade | 0/3 (0%) |
| Personnummer-spärr verifierad | NEJ |

### Target (efter Fas 2)
| Metric | Målvärde |
|--------|----------|
| Verifierade kritiska risker | 3/3 (100%) |
| Verifierade höga risker | 5/5 (100%) |
| Genomsnittlig retention | <7 dagar |
| System med automatiserad deprovision | 9/9 (100%) |
| PuB-avtal verifierade | 3/3 (100%) |
| Personnummer-spärr verifierad | JA |

---

## RAPPORTERINGSSTRUKTUR

### Daglig status (P0-åtgärder)
**Kanal:** E-post till Compliance-projektledare
**Format:**
```
Datum: YYYY-MM-DD
Agent: [namn]
Uppgift: [verifieringsuppgift]
Status: [Påbörjad / Pågående / Klar / Blockerad]
Fynd: [kortfattat]
Nästa steg: [vad händer nästa dag]
Blockers: [om någon]
```

### Veckovis status (P1-åtgärder)
**Kanal:** Möte (30 min) varje måndag 10:00
**Deltagare:** Compliance-projektledare + berörda specialister
**Format:**
- Genomgång av varje P1-åtgärd
- Status-uppdatering från ansvarig specialist
- Identifiera blockers
- Uppdatera deadlines vid behov

### Månadsvis executive summary
**Kanal:** Rapport till ledning (CEO, DPO, CISO)
**Format:**
- Övergripande progress (% verifierade risker)
- Kritiska fynd (förvärrade/mildrade risker)
- Budgetpåverkan (om åtgärder krävs)
- Rekommendationer till beslutsfattare

---

## ESKALERINGSPROCESS

### Nivå 1: Specialist (omedelbar åtgärd)
**Trigger:** Verifiering bekräftar risk
**Ansvar:** Specialist implementerar quick fix (om möjligt)
**Tidsfrist:** 24 timmar

### Nivå 2: Compliance-projektledare
**Trigger:** Specialist kan ej lösa inom 24 timmar
**Ansvar:** Koordinera med andra team, allokera resurser
**Tidsfrist:** 48 timmar

### Nivå 3: DPO (Dataskyddsombud)
**Trigger:** Juridisk riskbedömning behövs
**Ansvar:** Bedöm om IMY-kontakt krävs
**Tidsfrist:** 72 timmar

### Nivå 4: CEO + Juridisk avdelning
**Trigger:** GDPR-brott bekräftat (t.ex. personnummer till USA)
**Ansvar:** Artikel 33-anmälan till IMY, artikel 34-information till registrerade
**Tidsfrist:** 72 timmar (enligt artikel 33)

---

## KVALITETSSÄKRING

### Verifieringskriterier
Varje verifiering är godkänd när:
- ✅ Specialist har genomfört teknisk inspektion
- ✅ GDPR-jurist har validerat juridisk compliance
- ✅ Dokumentation uppdaterad (DPIA, flödesscheman)
- ✅ Compliance-projektledare har godkänt resultatet
- ✅ Verifieringsrapport skapad och arkiverad

### Fyra-ögon-princip
Alla KRITISKA verifieringar kräver:
1. **Teknisk verifiering** av specialist
2. **Juridisk validering** av GDPR-jurist
3. **Granskning** av Compliance-projektledare
4. **Godkännande** av DPO (för P0-åtgärder)

---

## BUDGET OCH RESURSER

### Estimerad tidsåtgång
| Prioritet | Uppgifter | Timmar per uppgift | Total |
|-----------|-----------|-------------------|-------|
| **P0 (Kritisk)** | 3 st | 8-16 timmar | 24-48 timmar |
| **P1 (Hög)** | 5 st | 4-12 timmar | 20-60 timmar |
| **P2 (Medel)** | 5 st | 2-8 timmar | 10-40 timmar |
| **TOTALT** | 13 st | - | **54-148 timmar** |

### Resursallokering
| Roll | Tidsåtgång (timmar) | Prioritet |
|------|---------------------|-----------|
| IT-säkerhetsexpert | 40-60 timmar | KRITISK |
| Apple MDM-specialist | 30-50 timmar | HÖG |
| Multi-platform MDM-specialist | 20-30 timmar | HÖG |
| GDPR-jurist | 30-40 timmar | KRITISK |
| Data Flow Architect | 15-25 timmar | MEDEL |
| Compliance-projektledare | 20-30 timmar | KRITISK |
| **TOTALT** | **155-235 timmar** | - |

### Budgetpåverkan
**Intern kostnad (lönekostnad):** 155-235 timmar = ca 1-1,5 månadsverk
**Extern konsult (om behövs):** TIA-genomförande (30 timmar), DPA-förhandling (20 timmar)
**Total uppskattad kostnad:** 2-3 månadsverk (intern + eventuell konsult)

---

## NÄSTA STEG

### Omedelbar åtgärd (denna vecka)
1. **Kickoff-möte:** Boka möte med alla ansvariga specialister (2026-02-03)
2. **Delegera P0-uppgifter:** Tilldela K1, K2, K3 till respektive specialist
3. **Daglig status:** Etablera daglig rapportering för P0-åtgärder

### Vecka 1 (2026-02-02 till 2026-02-09)
- K1: Personnummer-verifiering (IT-säk + Apple MDM)
- K2: GCDS Super Admin-reducering (Multi-platform MDM)
- M3: NavvTrack-verifiering (Apple MDM)

### Vecka 2-4 (2026-02-10 till 2026-03-02)
- K3: IPAK DLP-implementation (IT-säk + DBA)
- H2: Apple SCC-verifiering (GDPR-jurist)
- M5: AAD Connect attributfilter (IT-säk)

### Vecka 5-8 (2026-03-03 till 2026-04-02)
- H3: PuB-avtal inhämtning (GDPR-jurist + Upphandling)
- M1: Google EU Data Residency (Multi-platform MDM)
- M4: iCloud-innehållsdokumentation (Apple MDM)

### Vecka 9-13 (2026-04-03 till 2026-05-02)
- H1: Deprovision cascade-implementation (Data Flow Architect)
- H5: Jamf Inventory-begränsning (Apple MDM)
- M2: Lost Mode GPS-dokumentation (Apple MDM)

---

## FRAMGÅNGSKRITERIER

Fas 2 är lyckad när:
- ✅ Alla 3 KRITISKA risker är verifierade/åtgärdade
- ✅ Alla 5 HÖGA risker är verifierade/åtgärdade
- ✅ Personnummer-spärr är tekniskt bekräftad
- ✅ PuB-avtal finns för alla leverantörer
- ✅ Automatiserad deprovision implementerad i 9/9 system
- ✅ Dokumentation (DPIA, flödesscheman) uppdaterad
- ✅ Executive summary presenterad för ledning

---

**Nästa review:** 2026-02-09 (efter P0-verifieringar)
**Ansvarig:** Compliance-projektledare
**Version:** 1.0
**Godkänd av:** [Väntar på CEO/DPO-godkännande]
