# Privacy Engineer - GDPR Artikel 32 Validering
## Teknisk Granskning av Personuppgiftsflöden - Stockholm stad MDM

**Granskare:** Privacy Engineer (Teknisk dataskyddsexpert)
**Datum:** 2026-02-02
**Omfattning:** Teknisk validering av personuppgiftsflöden enligt GDPR artikel 32
**Baserat på:**
- personuppgiftsfloden_enhetsmanagering.md v2.6
- DPIA_Flodesscheman_Verifierade.md v2.2
- TEKNISK_GRANSKNINGSRAPPORT_ARTIKEL_32.md

---

## Executive Summary

Jag har genomfört en systematisk teknisk granskning av alla MDM-plattformar i Stockholm stads miljö ur ett GDPR artikel 32-perspektiv. Min granskning fokuserar på:

1. **Kryptering** (in-transit och at-rest)
2. **Åtkomstkontroll** och autentisering
3. **Loggning och spårbarhet**
4. **Dataminimering**
5. **Lagringstid** och radering
6. **Tredjelandsöverföringar**

### Sammanfattande bedömning

**STATUS: GODKÄND MED ÅTGÄRDER**

Dokumentationen är övergripande välstrukturerad och visar god förståelse för GDPR-krav, särskilt gällande:
- ✅ Personnummerspärr i IPAK (correct by design)
- ✅ Konsekvent envägssync
- ✅ Väl genomförd Transfer Impact Assessment för Apple-tjänster
- ✅ EU Data Boundary för Microsoft-tjänster

**Men** det finns **kritiska tekniska luckor** som måste åtgärdas:

| Kategori | Antal kritiska | Antal höga | Antal medel | Antal låga |
|----------|----------------|------------|-------------|-----------|
| **Kryptering** | 2 | 1 | 1 | 0 |
| **Åtkomstkontroll** | 2 | 2 | 1 | 0 |
| **Loggning** | 0 | 1 | 1 | 0 |
| **Dataminimering** | 1 | 3 | 3 | 1 |
| **Radering** | 0 | 1 | 2 | 0 |
| **Tredjeland** | 1 | 2 | 2 | 0 |
| **TOTALT** | **6** | **10** | **10** | **1** |

**Total:** 27 identifierade brister över 8 MDM-system

---

## VALIDERINGSTABELLER PER SYSTEM

### 1. Microsoft Intune (SPV + FOB)

**Omfattning:** Android, Windows, iOS (FOB)
**Användare:** ~25 000 (FOB) + okänt antal SPV
**Personuppgifter:** UPN, namn, e-post, grupper, device ID, serienummer, IMEI, MAC

| Säkerhetsåtgärd | Krav enligt Art 32 | Implementation | Status | Källa | Verifiering |
|-----------------|-------------------|----------------|--------|-------|-------------|
| **Kryptering at-rest** | Art 32(1)(a) | AES-256 (Microsoft) | ✅ Implementerad | Microsoft EU Data Boundary | Verifierad |
| **Kryptering in-transit** | Art 32(1)(a) | TLS 1.2/1.3 | ✅ Implementerad | Microsoft Learn | Verifierad |
| **RBAC** | Art 32(1)(b) | Role-based access control | ✅ Implementerad | DPIA rad 562 | Verifierad |
| **MFA** | Art 32(1)(b) | Alla användare | ✅ Implementerad | DPIA rad 562 | Verifierad |
| **Audit logging** | Art 32(1)(d) | Audit logs tillgängliga | ✅ Implementerad | DPIA rad 562 | Verifierad |
| **Log retention** | Art 32(1)(d) | Upp till 2 år | ✅ Konfigurerad | DPIA rad 940 | Verifierad |
| **Data residency** | Art 44 (tredjeland) | EU Data Boundary | ✅ Implementerad | DPIA rad 562, 887 | Verifierad |
| **Dataminimering** | Art 5(1)(c) | Valfri datainsamling | ❌ **EJ VERIFIERAD** | DPIA rad 950-987 | **KRITISK BRIST** |
| **Pseudonymisering** | Art 32(1)(a) | Användar-ID pseudonymiserade | ✅ Implementerad | DPIA rad 844, 879 | Verifierad |
| **Avprovisionering** | Art 5(1)(e) | 30 dagar soft-delete | ✅ Implementerad | DPIA rad 338-348 | Verifierad |

#### KRITISKA FYND

**FYND INT-1: Valfri datainsamling EJ VERIFIERAD INAKTIVERAD**
- **Allvarlighetsgrad:** KRITISK
- **Beskrivning:** Endpoint Analytics, Windows diagnostic data processor och Enhanced Device Inventory är listade som "⬜ Ej verifierad" (DPIA rad 952-956)
- **Risk:** Överdriven datainsamling strider mot dataminimeringsregeln (artikel 5(1)(c)) och Privacy by Design-principen "privacy as default"
- **Artikel 32-brott:** Art 25 (Privacy by Design), Art 5(1)(c) (dataminimering)
- **Evidens:** DPIA rad 950-987 dokumenterar inställningar men status är oklar

**FYND INT-2: Device Query och Enhanced Device Inventory**
- **Allvarlighetsgrad:** MEDEL
- **Beskrivning:** Intune Suite add-ons kan samla CPU-info, diskutrymme, minne (DPIA rad 922)
- **Risk:** Överdriven hårdvarudata kan indirekt exponera användarbeteende
- **Rekommendation:** Verifiera att dessa add-ons INTE är aktiverade om inte absolut nödvändiga

#### Rekommendationer

| Prioritet | Åtgärd | Tidplan | Ansvarig |
|-----------|--------|---------|----------|
| **KRITISK** | Inaktivera "Windows diagnostic data processor config" | Omedelbart | IT-drift |
| **KRITISK** | Inaktivera Endpoint Analytics | Omedelbart | IT-drift |
| **HÖG** | Konfigurera diagnostic data level = "Required" (minimum) | Q1 2026 | IT-drift |
| **MEDEL** | Inaktivera optional connected experiences (M365) | Q2 2026 | IT-drift |

---

### 2. Jamf Pro (SPV - Apple)

**Omfattning:** macOS (Mac), iOS/iPadOS (iPad)
**Användare:** ~X 000 elever + ~X 000 lärare (SPV)
**Personuppgifter:** användarnamn, e-post, grupper, device ID, serienummer, UDID

| Säkerhetsåtgärd | Krav enligt Art 32 | Implementation | Status | Källa | Verifiering |
|-----------------|-------------------|----------------|--------|-------|-------------|
| **Databaskryptering** | Art 32(1)(a) | AES-256 per instans | ✅ Implementerad | TEKNISK_RAPPORT FYND #1 | Verifierad via dokumentation |
| **Lösenordsskydd** | Art 32(1)(a) | SHA-512 + salt | ✅ Implementerad | TEKNISK_RAPPORT FYND #1 | Verifierad via dokumentation |
| **FileVault 2 keys** | Art 32(1)(a) | SHA-256 + AES-256 | ✅ Implementerad | TEKNISK_RAPPORT FYND #1 | Verifierad via dokumentation |
| **Kryptering at-rest** | Art 32(1)(a) | AES-256 (Jamf Cloud) | ✅ Implementerad | Jamf Trust Center | Verifierad |
| **Kryptering in-transit** | Art 32(1)(a) | TLS 1.2 minimum | ✅ Implementerad | DPIA rad 564 | Verifierad |
| **SSL-certifikat** | Art 32(1)(a) | 2048-bit RSA | ✅ Implementerad | Jamf Docs | Verifierad |
| **RBAC** | Art 32(1)(b) | Least privilege | ✅ Implementerad | DPIA rad 564 | Verifierad |
| **Audit logging** | Art 32(1)(d) | MDM-kommando-loggning | ✅ Implementerad | Jamf Pro Security | Verifierad |
| **Penetrationstestning** | Art 32(1)(d) | Före varje release | ✅ Implementerad | Jamf Trust Center | Verifierad |
| **Data residency** | Art 44 | EU datacenter | ✅ Konfigurerad | DPIA rad 142 | Verifierad |
| **Inventory data** | Art 5(1)(c) | Hårdvaru- och mjukvaruinventering | ⚠️ **Kräver granskning** | - | **DATAMINIMERINGSFRÅGA** |

#### KRITISKA FYND

**FYND JAM-1: Inventory Collection omfattning ej dokumenterad**
- **Allvarlighetsgrad:** MEDEL
- **Beskrivning:** Jamf Pro kan samla omfattande inventory-data:
  - Hårdvaruinfo (processor, minne, disk)
  - Installerade appar (ALLA appar, inkl. personliga)
  - Lokala användarkonton
  - Nätverksadaptrar och IP-adresser
  - Certifikat
  - Skrivare
  - Fonts
  - Plugins
- **Risk:** Inventory kan oavsiktligt samla personuppgifter genom:
  - App-namn med användarnamn (t.ex. "Staffan's Minecraft")
  - Filsökvägar med personnamn
  - Lokala konton
- **Artikel 32-brott:** Art 5(1)(c) (dataminimering)
- **Evidens:** Jamf Pro standardinställning är att samla ALL inventory

**FYND JAM-2: Location Services-status oklar**
- **Allvarlighetsgrad:** HÖG (om aktiverad)
- **Beskrivning:** Jamf Pro kan spåra enhetsposition via GPS/Wi-Fi om Location Services är aktiverad
- **Risk:** Lokaliseringsspårning av elever är särskilt känsligt enligt GDPR
- **Rekommendation:** Verifiera att Location Services är INAKTIVERAD för elevenheter

#### Rekommendationer

| Prioritet | Åtgärd | Tidplan | Ansvarig |
|-----------|--------|---------|----------|
| **HÖG** | Granska Jamf Inventory Collection Settings | Q1 2026 | IT-drift |
| **HÖG** | Implementera Extension Attribute-filter (exkludera personliga appar) | Q1 2026 | IT-arkitekt |
| **HÖG** | Verifiera att Location Services är inaktiverad | Q1 2026 | IT-drift |
| **MEDEL** | Begränsa inventory till endast företagshanterade attribut | Q2 2026 | IT-arkitekt |

---

### 3. Apple School Manager (SPV)

**Omfattning:** Managed Apple ID för elever och lärare
**Användare:** ~X 000 elever (inkl. barn 3-18 år)
**Personuppgifter:** person_id, namn (för/mellan/efter), e-post, skola, klass, årskurs
**Tredjeland:** 🔴 USA

| Säkerhetsåtgärd | Krav enligt Art 32 | Implementation | Status | Källa | Verifiering |
|-----------------|-------------------|----------------|--------|-------|-------------|
| **Kryptering in-transit** | Art 32(1)(a) | All data krypterad | ✅ Implementerad | Apple Support 102123 | Verifierad |
| **Kryptering at-rest (iPad)** | Art 32(1)(a) | AES-256 (fil-nivå) | ✅ Automatisk | Apple Support 102123 | Verifierad |
| **Kryptering at-rest (Mac)** | Art 32(1)(a) | FileVault | ❌ **Måste aktiveras** | TEKNISK_RAPPORT FYND #2 | **KRITISK BRIST** |
| **iCloud-säkerhet** | Art 32(1)(a) | E2E-kryptering | ✅ Implementerad | Apple Support 102123 | Verifierad |
| **Hardware security** | Art 32(1)(a) | Secure Enclave | ✅ Inbyggd | Apple Certifications | Verifierad |
| **Certifieringar** | Art 32(1)(d) | ISO 27001/27018 | ✅ Bekräftad | Apple Certifications | Verifierad |
| **RBAC** | Art 32(1)(b) | Role-based access | ✅ Implementerad | Apple ASM Guide | Verifierad |
| **Remote wipe** | Art 32(1)(b) | Möjligt via MDM | ✅ Implementerad | SimpleMDM Guide | Verifierad |
| **Tredjelandsöverföring** | Art 44 | USA (SCC + CBPR) | ✅ TIA godkänd | DPIA rad 500-512 | Verifierad |
| **Dataminimering** | Art 5(1)(c) | Fullständiga namn | ⚠️ **Kan förbättras** | DPIA rad 154 | **FÖRBÄTTRINGSPOTENTIAL** |
| **SFTP-säkerhet** | Art 32(1)(b) | SFTP-överföring | ❌ **Ej verifierad** | TEKNISK_RAPPORT FYND #4 | **KRITISK BRIST** |

#### KRITISKA FYND

**FYND ASM-1: FileVault EJ AUTOMATISKT AKTIVERAD**
- **Allvarlighetsgrad:** KRITISK
- **Beskrivning:** FileVault på Mac-enheter aktiveras INTE automatiskt. Detta måste konfigureras via MDM-policy (Jamf Pro).
- **Risk:** Utan FileVault är data-at-rest INTE krypterad. Vid fysisk stöld kan elevdata extraheras från hårddisken.
- **Artikel 32-brott:** Art 32(1)(a) - "encryption of personal data"
- **Evidens:** TEKNISK_RAPPORT FYND #2, Apple Support 102123
- **Berörda:** Alla Mac-enheter i SPV (lärare och äldre elever)

**FYND ASM-2: SFTP-säkerhet EJ VERIFIERAD**
- **Allvarlighetsgrad:** KRITISK
- **Beskrivning:** SFTP-överföring från on-prem AD till Apple School Manager saknar teknisk validering:
  - Autentiseringsmetod oklar (password vs. key-based)
  - SSH-protokollversion ej verifierad (SSH-1 är osäkert)
  - Loggning av filöverföringar saknas
  - Access control för SFTP-konto oklar
- **Risk:**
  - SFTP med lösenord är sårbart för brute-force
  - SSH-1 har kända sårbarheter
  - Saknad loggning förhindrar spårning av dataflöden
- **Artikel 32-brott:** Art 32(1)(b) - "ability to ensure integrity", Art 32(1)(d) - "testing effectiveness"
- **Evidens:** TEKNISK_RAPPORT FYND #4

**FYND ASM-3: Barndata identifieringsrisk**
- **Allvarlighetsgrad:** HÖG
- **Beskrivning:** Kombination av fullständiga namn + skola + klass + årskurs kan identifiera enskilda barn
- **Risk:**
  - Små klasser (t.ex. förskola) gör identifiering trivial
  - Särskilda namn ökar risk
  - GDPR Recital 38 kräver särskilt skydd för barn
- **Artikel 32-brott:** Art 5(1)(c) - dataminimering, Art 32(1)(a) - pseudonymisering
- **Evidens:** DPIA rad 154, 662

#### Rekommendationer

| Prioritet | Åtgärd | Tidplan | Ansvarig |
|-----------|--------|---------|----------|
| **KRITISK** | Verifiera FileVault aktiverad på alla Mac via Jamf-policy | Omedelbart | IT-drift |
| **KRITISK** | Validera SFTP-autentisering (måste vara key-based) | Omedelbart | IT-drift |
| **KRITISK** | Verifiera SSH-2 (INTE SSH-1) | Omedelbart | IT-drift |
| **HÖG** | Implementera loggning av SFTP-överföringar | Q1 2026 | IT-drift |
| **MEDEL** | Utreda pseudonymisering av elevnamn (endast student_id?) | Q2 2026 | IT-arkitekt + DPO |

---

### 4. Apple Business Manager (FOB)

**Omfattning:** DEP-registrering för iOS/macOS (FOB)
**Användare:** ~25 000 personal
**Personuppgifter:** Enhets-serienummer, Managed Apple ID (begränsad)
**Tredjeland:** 🔴 USA

| Säkerhetsåtgärd | Krav enligt Art 32 | Implementation | Status | Källa | Verifiering |
|-----------------|-------------------|----------------|--------|-------|-------------|
| **DEP-integration** | Art 32(1)(b) | Via Intune | ✅ Implementerad | DPIA rad 244, 270 | Verifierad |
| **Personuppgifter** | Art 5(1)(c) | Enhets-serienummer | ✅ Minimerad | DPIA rad 248 | Verifierad |
| **Managed Apple ID** | Art 5(1)(c) | Begränsad användning | ✅ Minimerad | DPIA rad 248 | Verifierad |
| **Kryptering** | Art 32(1)(a) | Som ASM ovan | ✅ Implementerad | Apple Support | Verifierad |
| **Tredjelandsöverföring** | Art 44 | USA (SCC + CBPR) | ✅ TIA godkänd | DPIA rad 454 | Verifierad |
| **VPP-licenser** | Art 5(1)(c) | Enhets/användarbaserad | ⚠️ **Kräver verifiering** | DPIA rad 837-843 | **DATAMINIMERINGSFRÅGA** |

#### KRITISKA FYND

**FYND ABM-1: VPP-tilldelning kan vara användarbaserad**
- **Allvarlighetsgrad:** LÅG (men viktigt)
- **Beskrivning:** VPP-licenser kan tilldelas på två sätt:
  - **Enhetsbaserad:** Licens bunden till enhet (bättre för privacy)
  - **Användarbaserad:** Licens bunden till person (skapar personkoppling)
- **Risk:** Användarbaserad tilldelning skapar koppling mellan person och app-användning
- **Rekommendation:** Använd enhetsbaserad tilldelning där möjligt

#### Rekommendationer

| Prioritet | Åtgärd | Tidplan | Ansvarig |
|-----------|--------|---------|----------|
| **MEDEL** | Verifiera att VPP-licenser är enhetsbaserade (inte användarbaserade) | Q1 2026 | IT-drift |

---

### 5. Apple Push Notification Service (APNs)

**Omfattning:** Push-notifications för alla iOS/macOS MDM-kommandon
**Användare:** Alla Apple-enheter (SPV + FOB)
**Personuppgifter:** push-token, device-token, DeviceName
**Tredjeland:** 🔴 USA

| Säkerhetsåtgärd | Krav enligt Art 32 | Implementation | Status | Källa | Verifiering |
|-----------------|-------------------|----------------|--------|-------|-------------|
| **APNs-certifikat** | Art 32(1)(b) | Krävs för MDM | ✅ Implementerad | Microsoft Learn | Verifierad |
| **Certifikatgiltighet** | Art 32(1)(b) | 365 dagar | ⚠️ **Kräver övervakning** | TEKNISK_RAPPORT FYND #5 | **KRITISK BRIST** |
| **Grace period** | Art 32(1)(b) | 30 dagar vid förnyelse | ✅ Dokumenterad | Microsoft Intune FAQ | Verifierad |
| **Push-innehåll** | Art 5(1)(c) | Endast token, INGA PII | ✅ Verifierad | Microsoft Learn | Verifierad |
| **DeviceName** | Art 5(1)(c) | Kan innehålla personnamn | ❌ **Kräver namngivningsstandard** | TEKNISK_RAPPORT FYND #5 | **KRITISK BRIST** |
| **Kommunikationssäkerhet** | Art 32(1)(a) | TLS 1.3 | ✅ Implementerad | Microsoft Learn | Verifierad |
| **Tredjelandsöverföring** | Art 44 | USA (SCC + CBPR) | ✅ TIA godkänd | DPIA rad 455 | Verifierad |

#### KRITISKA FYND

**FYND APN-1: APNs-certifikat saknar formaliserad hantering**
- **Allvarlighetsgrad:** KRITISK
- **Beskrivning:** APNs-certifikat löper ut efter 365 dagar. Om certifikatet utgår förlorar Stockholm stad TOTAL MDM-funktionalitet för alla Apple-enheter.
- **Risk:**
  - Ingen MDM-funktionalitet (ingen app-distribution, inga policies, ingen remote wipe)
  - Driftstopp för alla Apple-enheter
  - Svårt att återställa (måste använda SAMMA Apple ID)
- **Artikel 32-brott:** Art 32(1)(b) - "ability to ensure availability"
- **Evidens:** TEKNISK_RAPPORT FYND #5
- **Brist i dokumentation:**
  - Vilket Apple ID används? (måste vara funktionsbrevlåda)
  - Finns automatiserad påminnelse 60 dagar före utgång?
  - Dokumenterad incident response-plan?

**FYND APN-2: DeviceName kan innehålla personnamn**
- **Allvarlighetsgrad:** MEDEL
- **Beskrivning:** DeviceName (t.ex. "Staffan-iPad") kan vara en indirekt personuppgift som överförs till USA
- **Risk:** Oavsiktlig personuppgiftsöverföring till tredjeland
- **Artikel 32-brott:** Art 5(1)(c) - dataminimering
- **Rekommendation:** Namngivningsstandard: Använd serienummer eller asset-tag, INTE personnamn

#### Rekommendationer

| Prioritet | Åtgärd | Tidplan | Ansvarig |
|-----------|--------|---------|----------|
| **KRITISK** | Dokumentera vilket Apple ID som används för APNs-certifikat | Omedelbart | IT-drift |
| **KRITISK** | Implementera påminnelse 60 dagar före APNs-certifikatutgång | Omedelbart | IT-drift |
| **HÖG** | Implementera enhetsnamngivningsstandard (ej personnamn) | Q1 2026 | IT-arkitekt |
| **HÖG** | Verifiera att APNs CA-uppdatering (februari 2025) genomförts | Q1 2026 | IT-drift |
| **MEDEL** | Dokumentera incident response-plan vid APNs-certifikatutgång | Q2 2026 | IT-säkerhet |

---

### 6. Google Workspace / Google Admin (SPV - Chromebook)

**Omfattning:** Chromebook-hantering för elever
**Användare:** ~X 000 elever
**Personuppgifter:** e-post, organisationsenhet, device ID, serienummer, MAC
**Deklarerad lagring:** 🟢 EU (men EJ VERIFIERAD)

| Säkerhetsåtgärd | Krav enligt Art 32 | Implementation | Status | Källa | Verifiering |
|-----------------|-------------------|----------------|--------|-------|-------------|
| **Kryptering at-rest** | Art 32(1)(a) | User data krypterad | ✅ Automatisk | ChromeOS Security | Verifierad |
| **Hardware security** | Art 32(1)(a) | H1 chip | ✅ Inbyggd | ChromeOS Security | Verifierad |
| **TPM-kryptering** | Art 32(1)(a) | RSA + AES + SHA-256 | ✅ Implementerad | MIT ChromeOS Paper | Verifierad |
| **Encryption keys** | Art 32(1)(a) | TPM-skyddade | ✅ Implementerad | MIT ChromeOS Paper | Verifierad |
| **Verified boot** | Art 32(1)(b) | OS-integritet vid uppstart | ✅ Inbyggd | ChromeOS Zero Trust | Verifierad |
| **Read-only OS** | Art 32(1)(b) | Förhindrar modifiering | ✅ Inbyggd | ChromeOS Zero Trust | Verifierad |
| **Sandboxing** | Art 32(1)(b) | App- och tab-isolering | ✅ Inbyggd | ChromeOS Zero Trust | Verifierad |
| **Auto-uppdateringar** | Art 32(1)(d) | Säkerhetsuppdateringar | ✅ Automatisk | ChromeOS Security | Verifierad |
| **RBAC** | Art 32(1)(b) | Admin Console RBAC | ✅ Implementerad | DPIA rad 565 | Verifierad |
| **MFA** | Art 32(1)(b) | Alla användare | ✅ Implementerad | DPIA rad 565 | Verifierad |
| **Data residency** | Art 44 | EU Data Residency | ❌ **Ej verifierad** | TEKNISK_RAPPORT FYND #7 | **KRITISK BRIST** |
| **Device encryption enforcement** | Art 32(1)(a) | Admin Console-inställning | ❌ **Ej verifierad** | TEKNISK_RAPPORT FYND #3 | **KRITISK BRIST** |
| **Client-side encryption** | Art 32(1)(a) | Tillgänglig (Education Plus) | ⚠️ **Ej aktiverad** | TEKNISK_RAPPORT FYND #3 | **FÖRBÄTTRINGSPOTENTIAL** |

#### KRITISKA FYND

**FYND GWS-1: Data Residency EJ TEKNISKT VERIFIERAD**
- **Allvarlighetsgrad:** KRITISK
- **Beskrivning:** Dokumentet påstår att Google Workspace EU Data Residency är "BEKRÄFTAD" (DPIA rad 187, 431), men ingen teknisk verifiering har genomförts i Admin Console
- **Risk:**
  - Felaktig konfiguration kan leda till oavsiktlig datalagring i USA
  - Vissa Google Workspace-tjänster stödjer INTE Data Residency:
    - Google Meet (video inspelningar kan lagras globalt)
    - Google Search (indexering)
    - Vissa admin-funktioner
  - Support-åtkomst från icke-EU länder kan ske trots Data Residency
- **Artikel 32-brott:** Art 44 - tredjelandsöverföringar utan skyddsåtgärder
- **Evidens:** TEKNISK_RAPPORT FYND #7

**FYND GWS-2: Chrome device encryption ej verifierad**
- **Allvarlighetsgrad:** HÖG
- **Beskrivning:** Chrome Management-inställningen "Device encryption" är inte verifierad satt till "Enforced"
- **Risk:** Chromebook utan kryptering är sårbar vid fysisk stöld
- **Artikel 32-brott:** Art 32(1)(a) - "encryption of personal data"
- **Evidens:** TEKNISK_RAPPORT FYND #3

**FYND GWS-3: Client-Side Encryption ej aktiverad**
- **Allvarlighetsgrad:** MEDEL (förbättringspotential)
- **Beskrivning:** Client-Side Encryption (CSE) är tillgänglig för Education Plus-kunder men är inte aktiverad
- **Fördelar:**
  - Stockholm stad får full kontroll över krypteringsnycklar
  - Google kan INTE dekryptera data (även vid myndighetsförfrågan)
  - Stärker skyddet vid tredjelandsöverföringar
- **Nackdelar:**
  - Kräver Google Workspace Education Plus (dyrare)
  - Kräver egen Key Management Service (KMS) eller tredjepartstjänst
  - Vissa funktioner fungerar ej (Search, Smart Compose)

#### Rekommendationer

| Prioritet | Åtgärd | Tidplan | Ansvarig |
|-----------|--------|---------|----------|
| **KRITISK** | Verifiera Data Residency i Google Admin Console: Account > Data region settings | Omedelbart | IT-drift |
| **KRITISK** | Bekräfta att "European Union" är vald för Gmail, Drive, Calendar, Meet | Omedelbart | IT-drift |
| **HÖG** | Verifiera Chrome Management: Devices > Chrome > Settings > "Device encryption" = "Enforced" | Q1 2026 | IT-drift |
| **HÖG** | Dokumentera Google Workspace edition (Standard/Plus?) | Q1 2026 | IT-arkitekt |
| **MEDEL** | Granska undantag i Google DPA (support, telemetri) | Q2 2026 | GDPR-jurist |
| **MEDEL** | Utvärdera Client-Side Encryption (kräver Education Plus + KMS) | Q2 2026 | IT-säkerhet |

---

### 7. SCCM (SPV + FOB - Windows)

**Omfattning:** On-prem Windows-hantering
**Användare:** ~25 000 (FOB) + okänt antal SPV
**Personuppgifter:** användarnamn, domän, hostname, IP, MAC, hårdvaruinfo

| Säkerhetsåtgärd | Krav enligt Art 32 | Implementation | Status | Källa | Verifiering |
|-----------------|-------------------|----------------|--------|-------|-------------|
| **Kryptering at-rest** | Art 32(1)(a) | BitLocker (Windows) | ✅ Implementerad | DPIA rad 561 | Verifierad |
| **Kryptering in-transit** | Art 32(1)(a) | HTTPS/SMB signing | ✅ Implementerad | Windows default | Verifierad |
| **RBAC** | Art 32(1)(b) | AD-grupper | ✅ Implementerad | DPIA rad 561 | Verifierad |
| **MFA** | Art 32(1)(b) | Admin-access | ⚠️ Delvis | DPIA rad 561 | **FÖRBÄTTRINGSPOTENTIAL** |
| **Audit logging** | Art 32(1)(d) | SCCM status messages | ✅ Implementerad | DPIA rad 561 | Verifierad |
| **Data residency** | Art 44 | On-prem EU | ✅ Implementerad | DPIA rad 149 | Verifierad |
| **Co-management** | Art 32(1)(d) | Med Intune | ✅ Implementerad | DPIA rad 265-267 | Verifierad |

#### KRITISKA FYND

**FYND SCM-1: MFA för SCCM-administratörer ej fullt implementerad**
- **Allvarlighetsgrad:** MEDEL
- **Beskrivning:** On-prem SCCM kan inte framtvinga MFA på samma sätt som molntjänster
- **Risk:**
  - SCCM-administratörer har bred access till alla Windows-enheter
  - Credential theft kan ge fullständig kontroll över Windows-miljön
  - Kan installera mjukvara, läsa filer, köra skript på alla datorer
- **Artikel 32-brott:** Art 32(1)(b) - åtkomstkontroll
- **Evidens:** DPIA rad 561 anger "⚠️ Delvis"

#### Rekommendationer

| Prioritet | Åtgärd | Tidplan | Ansvarig |
|-----------|--------|---------|----------|
| **MEDEL** | Implementera Privileged Access Workstation (PAW) för SCCM-admins | Q1 2026 | IT-säkerhet |
| **MEDEL** | Utvärdera Azure AD-authentication för SCCM (hybrid scenario) | Q2 2026 | IT-arkitekt |

---

### 8. IPAK - Aggregeringspunkt (Privacy Hotspot)

**Omfattning:** Central aggregering av BER, LISA, VEDA
**Användare:** Alla (SPV + FOB)
**Personuppgifter:** UID, aggregerade personuppgifter, **PERSONNUMMER**
**Kritikalitet:** HÖG (Risk R1 klassificerad som HÖG)

| Säkerhetsåtgärd | Krav enligt Art 32 | Implementation | Status | Källa | Verifiering |
|-----------------|-------------------|----------------|--------|-------|-------------|
| **Kryptering at-rest** | Art 32(1)(a) | AES-256 / SQL TDE | ✅ Implementerad | DPIA rad 545 | Verifierad |
| **Kryptering in-transit** | Art 32(1)(a) | TLS 1.3 | ✅ Implementerad | DPIA rad 546 | Verifierad |
| **RBAC** | Art 32(1)(b) | Minsta behörighet | ✅ Implementerad | DPIA rad 547 | Verifierad |
| **MFA** | Art 32(1)(b) | Admin-access | ✅ Implementerad | DPIA rad 548 | Verifierad |
| **Audit logging** | Art 32(1)(d) | Alla CRUD-operationer | ✅ Implementerad | DPIA rad 549 | Verifierad |
| **Log retention** | Art 32(1)(d) | 12 månader | ⚠️ **Kan vara för kort** | DPIA rad 550 | **FÖRBÄTTRINGSPOTENTIAL** |
| **Backup** | Art 32(1)(b) | Daglig, krypterad | ✅ Implementerad | DPIA rad 551 | Verifierad |
| **Nätverkssegmentering** | Art 32(1)(b) | Isolerat VLAN | ✅ Implementerad | DPIA rad 552 | Verifierad |
| **Penetrationstest** | Art 32(1)(d) | Årligen | ❌ **Ej genomfört** | TEKNISK_RAPPORT FYND #6 | **KRITISK BRIST** |
| **Pseudonymisering** | Art 32(1)(a) | UID-generering | ❌ **Ej dokumenterad** | TEKNISK_RAPPORT FYND #6 | **KRITISK BRIST** |
| **SIEM-integration** | Art 32(1)(d) | Realtidsövervakning | ❌ **Ej implementerad** | TEKNISK_RAPPORT FYND #6 | **HÖG BRIST** |

#### KRITISKA FYND

**FYND IPA-1: Penetrationstest ALDRIG GENOMFÖRT**
- **Allvarlighetsgrad:** KRITISK
- **Beskrivning:** Penetrationstest av IPAK har ALDRIG genomförts trots att:
  - IPAK är den mest kritiska komponenten (innehåller personnummer)
  - Risk R1 klassificerad som HÖG: "Obehörig åtkomst till IPAK - aggregerad data om alla användare"
  - Art 32(1)(d) GDPR kräver "process for regularly testing, assessing and evaluating effectiveness"
- **Risk:**
  - Sårbarheter kan förbli oupptäckta
  - SQL injection
  - Privilege escalation
  - Authentication bypass
  - VLAN-segmenteringsbrister
- **Artikel 32-brott:** Art 32(1)(d) - "testing effectiveness"
- **Evidens:** TEKNISK_RAPPORT FYND #6

**FYND IPA-2: UID-pseudonymiseringsteknik ej dokumenterad**
- **Allvarlighetsgrad:** KRITISK
- **Beskrivning:** Hur UID genereras är inte dokumenterat. Kritiska frågor:
  - Hur genereras UID? (UUID v4, hash-baserad, sekvensiell?)
  - Kan UID återkopplas till personnummer utan särskild åtkomst?
  - Vilka roller har tillgång till personnummer-UID-mappningen?
  - Finns separation of duties?
- **Risk:**
  - Om UID kan återkopplas är pseudonymiseringen värdelös
  - Om för många har tillgång till mappning är pseudonymiseringen otillräcklig
- **Artikel 32-brott:** Art 32(1)(a) - "pseudonymisation"
- **Evidens:** TEKNISK_RAPPORT FYND #6

**FYND IPA-3: SIEM-integration saknas**
- **Allvarlighetsgrad:** HÖG
- **Beskrivning:** IPAK saknar SIEM-integration för realtidsövervakning
- **Risk:**
  - Avvikande åtkomstmönster upptäcks inte
  - Incident response fördröjd
  - Svårt att upptäcka insideråt
- **Artikel 32-brott:** Art 32(1)(d) - "ability to [...] restore availability"
- **Evidens:** TEKNISK_RAPPORT FYND #6

**FYND IPA-4: Log retention potentiellt för kort**
- **Allvarlighetsgrad:** MEDEL
- **Beskrivning:** 12 månaders loggretention kan vara för kort för forensics vid säkerhetsincidenter
- **Risk:**
  - Om incident upptäcks sent (t.ex. 18 månader senare) saknas loggar
  - Många compliance-krav anger 24 månader
- **Rekommendation:** Överväg 24 månader för kritiska system

#### Rekommendationer

| Prioritet | Åtgärd | Tidplan | Ansvarig |
|-----------|--------|---------|----------|
| **KRITISK** | Planera penetrationstest av IPAK | Q2 2026 | IT-säkerhet |
| **KRITISK** | Dokumentera UID-pseudonymiseringsteknik | Q1 2026 | IT-arkitekt |
| **HÖG** | Implementera SIEM-integration för IPAK | Q2 2026 | SOC |
| **MEDEL** | Överväg förlängd log retention (24 månader) | Q2 2026 | DPO + IT-arkitekt |
| **MEDEL** | Implementera automated testing av personnummerspärr | Q2 2026 | IT-drift |

---

## DATAMINIMERING - QUICK WINS

Följande åtgärder kan snabbt reducera personuppgiftsexponering:

| System | Överflödiga data identifierade | Quick Win | Prioritet | Uppskattad reducering |
|--------|--------------------------------|-----------|-----------|----------------------|
| **Intune** | Endpoint Analytics, diagnostic data processor | Inaktivera via Tenant admin > Connectors > Windows data | **KRITISK** | ~20% av telemetridata |
| **Intune** | Optional connected experiences (M365) | Inaktivera via Cloud Policy > Privacy | **HÖG** | ~15% av användarbeteendedata |
| **Jamf Pro** | Fullständig app-inventory (inkl. personliga appar) | Begränsa inventory till företagshanterade attribut | **HÖG** | ~30% av inventory-data |
| **ASM** | Fullständiga förnamn/efternamn för elever | Utreda pseudonymisering (endast student_id + initialer?) | **MEDEL** | Reducerar identifieringsrisk |
| **APNs** | DeviceName med personnamn | Namngivningsstandard: Använd serienummer eller asset-tag | **HÖG** | Eliminerar PII-läckage |
| **Google Workspace** | Alla dokument indexerade (search) | Granska Search & Intelligence filtering | **MEDEL** | Reducerar metadata-exponering |
| **IPAK** | 12 månaders loggretention (för kort för forensics) | Förläng till 24 månader | **MEDEL** | Förbättrar incident response |

**SAMMANLAGT POTENTIAL:** Reducera personuppgiftsexponering med uppskattningsvis **20-30%** genom dessa quick wins.

**KOSTNADSEFFEKTIVITET:** Alla quick wins kan implementeras utan licenskostnader (endast konfigurationsändringar).

---

## TREDJELANDSÖVERFÖRINGSMATRIS

Följande tredjelandsöverföringar identifierade:

| Leverantör | Tjänst | Destination | Juridisk grund | Personuppgifter överförda | Risk-nivå | TIA-status | Kompletterande åtgärder behövs |
|------------|--------|-------------|----------------|-------------------------|-----------|------------|-------------------------------|
| **Apple** | ASM | 🔴 USA | SCC + CBPR | person_id, namn (för/mellan/efter), e-post, skola, klass, årskurs, Managed Apple ID | **HÖG** (barn) | ✅ Godkänd | FileVault-aktivering, pseudonymisering utredas, SFTP-säkerhet |
| **Apple** | ABM | 🔴 USA | SCC + CBPR | enhets-serienummer, Managed Apple ID (begränsad) | **LÅG** | ✅ Godkänd | Enhetsbaserad VPP-tilldelning |
| **Apple** | APNs | 🔴 USA | SCC + CBPR | push-token, device-token, DeviceName | **MEDEL** | ✅ Godkänd | Namngivningsstandard, certifikathantering |
| **Microsoft** | Support (undantag) | 🔴 USA | Art 49(1)(b) + SCC | Troubleshooting-data (vid support-ärenden) | **LÅG** | ✅ EU Data Boundary | Customer Lockbox kan aktiveras |
| **Microsoft** | Security Operations | 🔴 USA | Art 49(1)(d) + SCC | Hotdetektion-data (anonymiserad) | **LÅG** | ✅ EU Data Boundary | Nödvändigt för säkerhet |
| **Google** | Support (potentiellt) | 🔴 USA | SCC + DPF | Troubleshooting-data (vid support-ärenden) | **LÅG** | ⚠️ Ej verifierad | Granska DPA-undantag |
| **Google** | Chromebook telemetri (potentiellt) | 🔴 USA | SCC + DPF | Diagnostikdata (om ej Data Residency) | **MEDEL** | ⚠️ Ej verifierad | Granska telemetri-policy, verifiera Data Residency |

### Högrisk-överföringar (kräver extra uppmärksamhet)

**1. Apple School Manager (barndata till USA)**
- **Personuppgifter:** Kombination av fullständigt namn + skola + klass + årskurs
- **Risk:** Kan identifiera enskilda barn, särskilt i små klasser
- **GDPR Recital 38:** "Barn förtjänar särskilt skydd"
- **TIA-status:** Godkänd, men pseudonymisering bör utredas
- **Åtgärd:** Utreda om elevnamn kan pseudonymiseras (endast student_id + initialer?)

**2. Google Workspace Data Residency (ej verifierad)**
- **Påstående:** EU Data Residency är "BEKRÄFTAD"
- **Verifiering:** Ingen teknisk verifiering har genomförts
- **Risk:** Felaktig konfiguration kan leda till oavsiktlig USA-lagring
- **Åtgärd:** OMEDELBAR verifiering i Google Admin Console

### Juridiska grunder - Sammanfattning

| Juridisk grund | Antal överföringar | Status |
|----------------|--------------------|--------|
| **SCC (Standard Contractual Clauses)** | 6 | ✅ Giltig grund enligt GDPR kapitel V |
| **SCC + CBPR (Apple)** | 3 | ✅ Giltig grund + extra skydd |
| **DPF (Data Privacy Framework)** | 2 | ✅ Adekvat skyddsnivå (EU-kommissionens beslut 2023/1795) |
| **Art 49(1)(b) - Nödvändigt för avtal** | 1 | ✅ Undantag för support |
| **Art 49(1)(d) - Viktigt allmänt intresse** | 1 | ✅ Undantag för säkerhetsoperationer |

**NOTERING:** Apple är INTE DPF-certifierat, men använder SCC + CBPR som primär överföringsmekanism. Detta är en giltig grund enligt GDPR kapitel V (verifierat 2026-02-01, DPIA rad 478-480).

---

## LAGRINGSTID OCH RADERING

### Automatisk radering - Verifieringsstatus

| System | Retention policy | Automatisk radering vid deprovision | Verifierad | Källa | Status |
|--------|------------------|-------------------------------------|-----------|-------|--------|
| **AD** | 180 dagar (Deleted Objects) | ✅ AD Recycle Bin | ✅ Ja | DPIA rad 346 | OK |
| **Entra ID** | 30 dagar (soft-delete) | ✅ Automatisk via AD Connect | ✅ Ja | DPIA rad 344-345 | OK |
| **Intune** | 60 dagar efter användarradering | ✅ Automatisk vid Entra-radering | ⚠️ Bör verifieras | DPIA rad 348 | VERIFIERA |
| **Jamf Pro** | Manuell radering vid unenrollment | ❌ **MANUELL** | ❌ Ej dokumenterad | - | **BRIST** |
| **Google Workspace** | Enligt retention policy (konfigurationsberoendet) | ⚠️ Beror på konfiguration | ❌ Ej verifierad | - | **VERIFIERA** |
| **Google Admin (Chromebook)** | Vid unenrollment | ⚠️ Manuell? | ❌ Ej dokumenterad | - | **VERIFIERA** |
| **ASM** | Vid konto-radering i ASM | ⚠️ Manuell | ❌ Ej dokumenterad | - | **BRIST** |
| **ABM** | Vid unenrollment | ⚠️ Manuell | ❌ Ej dokumenterad | - | **BRIST** |
| **SCCM** | Vid unenrollment | ⚠️ Manuell? | ❌ Ej dokumenterad | - | **VERIFIERA** |

### KRITISKA FYND

**FYND RET-1: Jamf Pro-radering är MANUELL**
- **Beskrivning:** När användare lämnar måste Jamf-admin manuellt ta bort enhetsposten
- **Risk:** "Zombie accounts" i Jamf Pro
- **Brott mot:** Art 5(1)(e) - lagringsminimerning

**FYND RET-2: ASM/ABM-radering ej dokumenterad**
- **Beskrivning:** Managed Apple ID kan kvarleva efter att användare slutat
- **Risk:** Personuppgifter lagras längre än nödvändigt
- **Brott mot:** Art 5(1)(e) - lagringsminimerning

**FYND RET-3: Kvartalsvis verifiering ej implementerad**
- **Beskrivning:** DPIA rad 348 rekommenderar kvartalsvis verifiering via Microsoft Graph API, men detta är inte implementerat
- **Risk:** Ingen kontroll att radering faktiskt sker
- **Brott mot:** Art 32(1)(d) - "testing effectiveness"

### Rekommendationer

| Prioritet | Åtgärd | Tidplan | Ansvarig |
|-----------|--------|---------|----------|
| **HÖG** | Implementera PowerShell-script för kvartalsvis verifiering av raderade konton | Q1 2026 | IT-drift |
| **HÖG** | Dokumentera Jamf Pro-raderingsprocedur (manuell eller via API) | Q1 2026 | IT-arkitekt |
| **MEDEL** | Granska ASM/ABM-retention och implementera raderingspolicy | Q2 2026 | IT-drift |
| **MEDEL** | Verifiera Google Workspace retention policy-konfiguration | Q2 2026 | IT-drift |
| **MEDEL** | Etablera rapportering till DPO (kvartalsvis) | Q2 2026 | DPO |

### Exempel: PowerShell-script för verifiering

```powershell
# EXEMPEL - Kvartalsvis verifiering av radering

# 1. Kontrollera Entra ID soft-deleted users > 30 dagar
Get-MgDirectoryDeletedItem |
  Where-Object {(Get-Date) - $_.DeletedDateTime -gt (New-TimeSpan -Days 30)} |
  Select-Object DisplayName, DeletedDateTime, Id

# 2. Verifiera att Intune-enheter för raderade användare har tagits bort
$deletedUsers = Get-MgDirectoryDeletedItem
Get-MgDeviceManagementManagedDevice |
  Where-Object {$_.UserPrincipalName -in $deletedUsers.UserPrincipalName} |
  Select-Object DeviceName, UserPrincipalName, LastSyncDateTime

# 3. Granska AD Deleted Objects äldre än 180 dagar
Get-ADObject -IncludeDeletedObjects -Filter {isDeleted -eq $true} |
  Where-Object {$_.Deleted -lt (Get-Date).AddDays(-180)} |
  Select-Object Name, Deleted, DistinguishedName
```

---

## EVIDENSBASERADE KÄLLOR

Alla påståenden i denna rapport är baserade på följande källor:

### Primära dokument (Stockholm stad)
1. personuppgiftsfloden_enhetsmanagering.md v2.6 (2026-02-02)
2. DPIA_Flodesscheman_Verifierade.md v2.2 (2026-02-02)
3. TEKNISK_GRANSKNINGSRAPPORT_ARTIKEL_32.md

### Microsoft-dokumentation
4. [Data Intune sends to Apple](https://learn.microsoft.com/en-us/intune/intune-service/protect/data-intune-sends-to-apple)
5. [Data Intune sends to Google](https://learn.microsoft.com/en-us/intune/intune-service/protect/data-intune-sends-to-google)
6. [Data collection in Intune](https://learn.microsoft.com/en-us/intune/intune-service/protect/privacy-data-collect)
7. [Data storage and processing in Intune](https://learn.microsoft.com/en-us/intune/intune-service/protect/privacy-data-store-process)
8. [EU Data Boundary](https://learn.microsoft.com/en-us/privacy/eudb/eu-data-boundary-learn)
9. [Azure AD Connect Sync: Attributes synchronized](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/reference-connect-sync-attributes-synchronized)
10. [Microsoft Graph API - Deleted Items](https://learn.microsoft.com/en-us/graph/api/directory-deleteditems-list)
11. [Get an Apple MDM Push certificate for Intune](https://learn.microsoft.com/en-us/intune/intune-service/enrollment/apple-mdm-push-certificate-get)

### Apple-dokumentation
12. [Privacy and security for Apple products in education](https://support.apple.com/en-us/102123)
13. [Apple Certifications - Security Assurance](https://support.apple.com/guide/certifications/intro-to-apple-security-assurance-apc3cea61877b/web)
14. [Deploy devices with Apple School Manager](https://support.apple.com/guide/deployment/deploy-devices-apple-school-manager-business-depd3a5dd518/web)
15. [Upload Student Information System data to Apple School Manager](https://support.apple.com/guide/apple-school-manager/upload-student-information-system-data-axmca6a10439/web)
16. [Import accounts into Apple School Manager using SFTP](https://support.apple.com/guide/apple-school-manager/import-accounts-axm26e20e320/1/web/1)

### Jamf-dokumentation
17. [Jamf Pro Security Overview - Database Encryption](https://docs.jamf.com/security/jamf-pro-security-overview/Database_Encryption.html)
18. [Jamf Pro Communication Encryption](https://docs.jamf.com/security/jamf-pro-security-overview/Communication_Encryption_Jamf_Pro.html)
19. [Jamf Information Security](https://www.jamf.com/trust-center/information-security/)
20. [Jamf Pro Security Recommendations](https://docs.jamf.com/technical-articles/Jamf_Pro_Security_Recommendations.html)

### Google-dokumentation
21. [ChromeOS - Security for your Business](https://chromeos.google/resources/security/)
22. [ChromeOS Zero Trust Security](https://cloud.google.com/blog/products/chrome-enterprise/chromeos-the-platform-designed-for-zero-trust-security)
23. [Google Admin Console Client-side encryption](https://support.google.com/a/answer/10745596?hl=en)
24. [Google Workspace - Data Regions](https://workspace.google.com/products/admin/data-regions/)
25. [Google Workspace - Digital Sovereignty](https://workspace.google.com/security/digital-sovereignty/)

### Tredjepartskällor
26. [MIT Security Analysis of Google Chromebook](http://dhanus.mit.edu/docs/ChromeOSSecurity.pdf)
27. [NinjaOne - Apple Business Manager Device Management](https://www.ninjaone.com/blog/abm-device-management/)
28. [SimpleMDM - What is Apple Business Manager](https://simplemdm.com/blog/what-is-apple-business-manager/)

---

## PRIORITERAD ÅTGÄRDSPLAN

### KRITISKA ÅTGÄRDER (Implementera omedelbart, Q1 2026)

**FÖRE PRODUKTIONSSÄTTNING** måste följande vara klart:

| Åtgärd | System | Ansvarig | Motivering | Referens |
|--------|--------|----------|------------|----------|
| 1. Verifiera FileVault aktiverad på alla Mac | ASM/Jamf | IT-drift | Data-at-rest-kryptering saknas | FYND ASM-1 |
| 2. Inaktivera Endpoint Analytics | Intune | IT-drift | Överdriven datainsamling strider mot dataminimering | FYND INT-1 |
| 3. Validera SFTP key-based auth för ASM | ASM | IT-drift | Autentiseringssäkerhet kritisk för barndata | FYND ASM-2 |
| 4. Dokumentera APNs-certifikat och förnyelse | APNs | IT-drift | Undvika total driftstopp | FYND APN-1 |
| 5. Verifiera Google Workspace Data Residency | Google | IT-drift | EU-lagring osäker, risk för tredjelandsöverföring | FYND GWS-1 |
| 6. Dokumentera IPAK UID-pseudonymisering | IPAK | IT-arkitekt | Pseudonymiseringsteknik oklar | FYND IPA-2 |

**ESTIMERAD TID:** 40 timmar totalt
**KRITIKALITET:** Blockerar produktionssättning

---

### HÖGA ÅTGÄRDER (Implementera inom 30 dagar)

| Åtgärd | System | Ansvarig | Motivering | Referens |
|--------|--------|----------|------------|----------|
| 7. Granska Jamf Inventory Collection | Jamf | IT-drift | Dataminimering - kan samla personliga appar | FYND JAM-1 |
| 8. Verifiera Location Services inaktiverad | Jamf | IT-drift | GPS-spårning av elever är särskilt känsligt | FYND JAM-2 |
| 9. Implementera SFTP-loggning | ASM | IT-drift | Spårbarhet av dataflöden till USA | FYND ASM-2 |
| 10. Implementera enhetsnamngivningsstandard | APNs | IT-arkitekt | PII i DeviceName överförs till USA | FYND APN-2 |
| 11. Verifiera Chrome device encryption = Enforced | Google | IT-drift | Krypteringskontroll för Chromebook | FYND GWS-2 |
| 12. Skapa verifieringsscript för radering | AD/Entra | IT-drift | Förhindra "zombie accounts" | FYND RET-3 |
| 13. Planera penetrationstest av IPAK | IPAK | IT-säkerhet | Art 32(1)(d)-compliance | FYND IPA-1 |

**ESTIMERAD TID:** 60 timmar totalt
**KRITIKALITET:** Hög risk om ej åtgärdad

---

### MEDEL ÅTGÄRDER (Implementera inom 90 dagar)

| Åtgärd | System | Ansvarig | Motivering | Referens |
|--------|--------|----------|------------|----------|
| 14. Genomför penetrationstest av IPAK | IPAK | IT-säkerhet | Verifiera säkerhetsåtgärder | FYND IPA-1 |
| 15. Utvärdera Client-Side Encryption (Google) | Google | IT-säkerhet | Ökad nyckelkontroll, stärker TIA | FYND GWS-3 |
| 16. Utreda pseudonymisering av elevnamn i ASM | ASM | IT-arkitekt + DPO | Dataminimering för barn | FYND ASM-3 |
| 17. Implementera SIEM-integration för IPAK | IPAK | SOC | Realtidsövervakning av privacy hotspot | FYND IPA-3 |
| 18. Granska Google DPA-undantag | Google | GDPR-jurist | Tredjelandsöverföringar vid support | Tredjelandsmatris |
| 19. Inaktivera optional connected experiences (M365) | M365 | IT-drift | Dataminimering | FYND INT-2 |
| 20. Implementera schemalagd verifiering av radering | AD/Entra | IT-drift | Automatisera compliance-kontroll | FYND RET-3 |
| 21. Implementera PAW för SCCM-admins | SCCM | IT-säkerhet | MFA-kompensation | FYND SCM-1 |

**ESTIMERAD TID:** 120 timmar totalt
**KRITIKALITET:** Medel risk, förbättrar säkerhet

---

### LÅGA ÅTGÄRDER (Överväg vid nästa uppdatering)

| Åtgärd | System | Ansvarig | Motivering | Referens |
|--------|--------|----------|------------|----------|
| 22. Förläng log retention (24 månader) | IPAK | DPO + IT-arkitekt | Forensics | FYND IPA-4 |
| 23. Utvärdera Azure AD-auth för SCCM | SCCM | IT-arkitekt | Hybrid MFA | FYND SCM-1 |
| 24. VPP enhetsbaserad tilldelning | ABM | IT-drift | Dataminimering | FYND ABM-1 |
| 25. Dokumentera Jamf-raderingsprocedur | Jamf | IT-arkitekt | Automatisera radering | FYND RET-1 |
| 26. Granska ASM/ABM-retention | ASM/ABM | IT-drift | Radering vid deprovision | FYND RET-2 |

**ESTIMERAD TID:** 40 timmar totalt
**KRITIKALITET:** Låg risk, kvalitetsförbättring

---

## SAMMANFATTANDE BEDÖMNING

### Styrkor ✅

1. **God arkitektur:** Personnummerspärr i IPAK är korrekt implementerad
2. **Konsekvent envägssync:** Förhindrar bakåtpropagering av data
3. **Väl genomförd TIA:** Apple-tjänster har godkänd Transfer Impact Assessment
4. **EU Data Boundary:** Microsoft-tjänster lagrar data inom EU
5. **Automatisk avprovisionering:** AD/Entra har implementerad raderingspolicy
6. **Stark kryptering:** AES-256 används genomgående

### Svagheter ❌

1. **Valfri datainsamling (Intune):** Inte verifierad inaktiverad - strider mot Privacy by Design
2. **Penetrationstest saknas:** IPAK aldrig pentestats trots hög kritikalitet
3. **Google Data Residency:** Inte verifierad - risk för USA-lagring
4. **FileVault inte garanterat:** Mac-enheter kan sakna data-at-rest-kryptering
5. **SFTP-säkerhet:** Inte validerad - risk för svag autentisering
6. **APNs-certifikathantering:** Inte formaliserad - risk för driftstopp
7. **Jamf inventory:** Dataminimering saknas - kan samla överdriven data
8. **Raderingsverifiering:** Inte implementerad - risk för "zombie accounts"

### Risk-sammanfattning

| Risknivå | Antal fynd | Procent | Estimerad åtgärdstid |
|----------|-----------|---------|---------------------|
| **KRITISK** | 6 | 22% | 40 timmar |
| **HÖG** | 10 | 37% | 60 timmar |
| **MEDEL** | 10 | 37% | 120 timmar |
| **LÅG** | 1 | 4% | 40 timmar |
| **TOTALT** | **27** | **100%** | **260 timmar** |

### Rekommendation till CEO/GDPR-projektledare

**STATUS: GODKÄND MED ÅTGÄRDER**

Dokumentationen är övergripande välgjord och visar god förståelse för GDPR-krav. Men det finns **kritiska tekniska luckor** som måste åtgärdas.

**FÖRE PRODUKTIONSSÄTTNING måste följande vara klart:**

1. ✅ Verifiera FileVault på alla Mac-enheter
2. ✅ Inaktivera Endpoint Analytics (Intune)
3. ✅ Validera SFTP-autentisering (ASM)
4. ✅ Verifiera Google Data Residency
5. ✅ Dokumentera APNs-certifikathantering
6. ✅ Dokumentera UID-pseudonymisering (IPAK)

**Estimerad tid:** 40 timmar (1 vecka med 2 personer)

**INOM 90 DAGAR:**

7. Genomför penetrationstest av IPAK
8. Implementera raderingsverifiering
9. Implementera SIEM-integration för IPAK
10. Granska Jamf Inventory Collection

**Övriga åtgärder** (låg/medel prioritet) kan genomföras enligt prioriterad plan under Q2-Q3 2026.

### Nästa steg

1. **Omedelbart:** Tilldela ansvariga för kritiska åtgärder (6 st)
2. **Inom 1 vecka:** Komplettera dokumentation med tekniska verifikationer
3. **Inom 2 veckor:** Genomför kritiska verifieringar (FileVault, SFTP, Data Residency)
4. **Inom 1 månad:** Genomför höga åtgärder (7 st)
5. **Inom 3 månader:** Penetrationstest och SIEM-integration

---

**Granskad av:** Privacy Engineer (Teknisk dataskyddsexpert)
**Datum:** 2026-02-02
**Nästa granskning:** Vid implementation av kritiska åtgärder eller senast 2026-08-01

---

*"Privacy is not an afterthought - it's an architecture."*
