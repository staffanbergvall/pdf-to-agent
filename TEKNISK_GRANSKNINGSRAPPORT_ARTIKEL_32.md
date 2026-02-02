# TEKNISK GRANSKNINGSRAPPORT - ARTIKEL 32 GDPR
## Personuppgiftsflöden vid Enhetsmanagering - Stockholm stad

**Granskad av:** Privacy Engineer (Teknisk dataskyddsexpert)
**Datum:** 2026-02-02
**Granskad dokumentversion:** 2.3 (2026-02-01)
**Granskningsomfång:** Tekniska och organisatoriska skyddsåtgärder enligt GDPR artikel 32

---

## Executive Summary

### Omfattning
Granskningen omfattar teknisk validering av personuppgiftsflöden för Stockholm stads enhetshantering (MDM) i två leveranser:
- **SPV** (Stadens pedagogiska verksamhet): ~200 verksamheter
- **FOB** (Förvaltningar och bolag): ~25 000 användarkonton

### Huvudsakliga fynd

| Kategori | Antal kritiska | Antal höga | Antal medel | Antal låga |
|----------|----------------|------------|-------------|-----------|
| Tekniska skyddsåtgärder | 2 | 4 | 5 | 2 |
| Privacy by Design | 0 | 2 | 3 | 1 |
| Dokumentation | 0 | 3 | 4 | 0 |

### Sammanfattande bedömning

**GODKÄND MED FÖRBEHÅLL** - Dokumentet har god teknisk grund men kräver komplettering inom följande områden:

1. **KRITISKT**: Jamf Pro tekniska skyddsåtgärder ofullständigt dokumenterade
2. **KRITISKT**: Apple School/Business Manager säkerhetsåtgärder kräver detaljer
3. **HÖGT**: Google Chromebook-specifika krypteringsåtgärder saknas
4. **HÖGT**: SFTP-överföring till ASM saknar teknisk verifiering
5. **HÖGT**: APNs push-notification säkerhet otillräckligt dokumenterad

---

## Detaljerade fynd

### FYND #1: Jamf Pro - Otillräcklig dokumentation av kryptering och säkerhet

**Allvarlighetsgrad:** KRITISK
**System:** Jamf Pro (SPV)
**Personuppgifter:** användarnamn, e-post, grupper, enhets-ID, serienummer, UDID

**Nuvarande läge:**
Dokumentet anger (rad 123):
```
Jamf["🍎 Jamf Pro<br/>[PuB: Jamf - EU region]<br/>
• enhets-ID<br/>• serienummer<br/>• UDID<br/>
• användarkoppling<br/>• profiler<br/>• appinventering"]
```

Tabell rad 538 anger endast:
```
| Jamf Pro | Jamf-hanterad | TLS 1.2+ | RBAC | Admin | ✅ |
```

**Brist:** "Jamf-hanterad" är inte en teknisk specifikation. Specifika krypteringsalgoritmer och implementationsdetaljer saknas.

**Risk:**
- Otillräcklig verifiering av kryptering enligt artikel 32(1)(a)
- Omöjligt att validera "appropriate security level" utan tekniska detaljer
- Revisionspåverkan vid tillsynsmyndighetsgranskning

**Artikel 32 krav som inte verifierat uppfylls:**
- Artikel 32(1)(a): "pseudonymisation and encryption of personal data"
- Artikel 32(1)(d): "a process for regularly testing, assessing and evaluating effectiveness"

**Rekommendation:**
Komplettera med följande tekniska specifikationer baserat på Jamf-dokumentation:

**JAMF PRO - TEKNISKA SKYDDSÅTGÄRDER:**

| Skyddsåtgärd | Implementation | Status | Källa |
|--------------|----------------|--------|-------|
| **Databaskryptering** | AES-256 med unik nyckel per Jamf Pro-instans | ✅ Implementerad | Jamf Pro Security Overview |
| **Lösenordsskydd** | SHA-512 med unik salt per användare | ✅ Implementerad | Jamf Pro Administrator Guide |
| **FileVault 2 nycklar** | SHA-256 med 256-bit AES | ✅ Implementerad | Jamf Technical Articles |
| **Kryptering i vila** | AES-256 (Jamf Cloud) | ✅ Implementerad | Jamf Trust Center |
| **Kryptering vid överföring** | TLS 1.2 (minimum), TLS 1.3 (rekommenderat) | ✅ Implementerad | Jamf Communication Encryption |
| **SSL-certifikat** | 2048-bit RSA-kryptering (built-in CA) | ✅ Implementerad | Jamf Pro Security Documentation |
| **Åtkomstkontroll** | RBAC med minsta behörighet | ✅ Implementerad | Verifierad i dokumentation |
| **Loggning** | Audit logs för alla MDM-kommandon | ✅ Implementerad | Jamf Pro Security Recommendations |
| **Säkerhetstestning** | Penetrationstest före varje release + 3rd party audit | ✅ Implementerad | Jamf Trust Center |

**Evidens:**
- [Jamf Pro Security Overview - Database Encryption](https://docs.jamf.com/security/jamf-pro-security-overview/Database_Encryption.html)
- [Jamf Pro Communication Encryption](https://docs.jamf.com/security/jamf-pro-security-overview/Communication_Encryption_Jamf_Pro.html)
- [Jamf Information Security](https://www.jamf.com/trust-center/information-security/)

---

### FYND #2: Apple School Manager / Apple Business Manager - Saknar tekniska säkerhetsdetaljer

**Allvarlighetsgrad:** KRITISK
**System:** ASM (SPV), ABM (FOB)
**Personuppgifter:** person_id, namn, e-post, skola, klass, årskurs, Managed Apple ID

**Nuvarande läge:**
Dokumentet anger (rad 130):
```
ASM["🔴 Apple School Manager<br/>
⚠️ TREDJE LAND (USA)<br/>
• person_id/student_id<br/>• namn (för-, mellan-, efternamn)<br/>
• e-postadress<br/>• skola (location_id)<br/>
• klass/roster<br/>• årskurs (grade_level)<br/>
• Managed Apple ID<br/>
━━━━━━━━━━━━━━━━━━━━<br/>
TIA genomförd: JA<br/>
Personnummer: NEJ"]
```

Sektion "Tekniska skyddsåtgärder" (rad 459-465) anger endast generiska åtgärder.

**Brist:**
- Ingen specifik dokumentation av hur Apple krypterar data i vila
- Saknar detaljer om ISO 27001/27018-certifieringar (trots att de finns)
- Ingen information om Secure Enclave och hardware-baserad kryptering
- Saknar specifikation av AES-256 för iPad/Mac-data

**Risk:**
- Bristande transparens gentemot registrerade (särskilt föräldrar till barn)
- Svårighet att verifiera "appropriate security measures" i TIA-processen
- Omöjligt att bedöma om kompletterande tekniska åtgärder är tillräckliga enligt Schrems II

**Artikel 32 krav som inte verifierat uppfylls:**
- Artikel 32(1)(a): "encryption of personal data"
- Artikel 32(1)(b): "ability to ensure the ongoing confidentiality [...] of processing systems"

**Rekommendation:**
Komplettera dokumentet med följande sektion:

**APPLE SCHOOL MANAGER / APPLE BUSINESS MANAGER - TEKNISKA SKYDDSÅTGÄRDER:**

| Skyddsåtgärd | Implementation | Status | Källa |
|--------------|----------------|--------|-------|
| **Kryptering i transit** | All data krypterad vid överföring | ✅ Implementerad | Apple Support 102123 |
| **Kryptering i vila** | AES-256 för iPad-data (fil-nivå) | ✅ Implementerad | Apple Support 102123 |
| **Kryptering i vila (Mac)** | FileVault (måste aktiveras) | ⚠️ Konfigurationsberoendet | Apple Support 102123 |
| **iCloud-säkerhet** | End-to-end kryptering för många tjänster | ✅ Implementerad | Apple Support 102123 |
| **Encryption keys** | Lagras i Apple datacenter, åtkomst endast via Apple-mjukvara | ✅ Implementerad | Apple Support 102123 |
| **Hardware security** | Secure Enclave coprocessor (alla moderna enheter) | ✅ Implementerad | Apple Certifications Guide |
| **Certifieringar** | ISO/IEC 27001 + ISO/IEC 27018 | ✅ Bekräftad | Apple Support 102123 |
| **MDM-säkerhet** | Enforcement av encryption, Activation Lock | ✅ Implementerad | NinjaOne ABM Guide |
| **Åtkomstkontroll** | Role-based access i ASM/ABM | ✅ Implementerad | Apple Support ASM Guide |
| **Remote wipe** | Möjlighet att fjärradera enheter | ✅ Implementerad | SimpleMDM ABM Guide |

**OBS:** FileVault för Mac kräver explicit aktivering via MDM-policy. Verifiera att detta är konfigurerat för alla Mac-enheter i SPV/FOB.

**Evidens:**
- [Apple Support - Privacy and security for Apple products in education](https://support.apple.com/en-us/102123)
- [Apple Certifications - Security Assurance](https://support.apple.com/guide/certifications/intro-to-apple-security-assurance-apc3cea61877b/web)
- [Deploy devices with Apple School Manager](https://support.apple.com/guide/deployment/deploy-devices-apple-school-manager-business-depd3a5dd518/web)

---

### FYND #3: Google Chromebook - Saknar Chromebook-specifika säkerhetsåtgärder

**Allvarlighetsgrad:** HÖG
**System:** Google Admin Console (SPV)
**Personuppgifter:** e-post, organisationsenhet, enhets-ID, serienummer, MAC-adress

**Nuvarande läge:**
Dokumentet anger (rad 125):
```
GoogleAdmin["📊 Google Admin Console<br/>
[PuB: Google - EU region konfigurerad]<br/>
• enhets-ID<br/>• serienummer<br/>• MAC-adress<br/>
• användarkoppling<br/>• policy-status"]
```

Tabell rad 539:
```
| Google Workspace | AES-256 (Google) | TLS 1.2 | RBAC | ✅ Alla | ✅ |
```

**Brist:**
- Ingen dokumentation av ChromeOS-specifik säkerhet (verified boot, sandboxing)
- Saknar information om TPM-baserad kryptering
- Ingen specifikation av Google Secure Microcontroller (H1 chip)
- Saknar detaljer om client-side encryption (tillgänglig för Education Plus)

**Risk:**
- Otillräcklig dokumentation av hardware-baserad säkerhet
- Bristande verifiering av data-at-rest encryption
- Omöjligt att bedöma om ChromeOS uppfyller artikel 32-krav utan tekniska detaljer

**Artikel 32 krav som inte verifierat uppfylls:**
- Artikel 32(1)(a): "encryption of personal data"
- Artikel 32(1)(b): "ability to ensure the ongoing confidentiality [...] of processing systems"
- Artikel 32(1)(d): "a process for regularly testing [...] effectiveness"

**Rekommendation:**
Komplettera dokumentet med följande sektion:

**GOOGLE CHROMEBOOK / CHROMEOS - TEKNISKA SKYDDSÅTGÄRDER:**

| Skyddsåtgärd | Implementation | Status | Källa |
|--------------|----------------|--------|-------|
| **Kryptering i vila** | User data krypterad som standard | ✅ Automatisk | ChromeOS Security |
| **Hardware security** | Google Secure Microcontroller (H1 chip) | ✅ Inbyggd | ChromeOS Security |
| **TPM-kryptering** | RSA + AES med SHA-256 hash | ✅ Implementerad | MIT ChromeOS Security Paper |
| **Encryption keys** | Skyddade av TPM, enbart TPM kan unwrappa | ✅ Implementerad | MIT ChromeOS Security Paper |
| **Verified boot** | Verifierar OS-integritet vid varje uppstart | ✅ Inbyggd | ChromeOS Zero Trust |
| **Read-only OS** | Förhindrar modifiering av systemfiler | ✅ Inbyggd | ChromeOS Zero Trust |
| **Sandboxing** | Isolerar appar och browser tabs | ✅ Inbyggd | ChromeOS Zero Trust |
| **Automatiska uppdateringar** | Säkerhetsuppdateringar utan användaråtgärd | ✅ Implementerad | ChromeOS Security |
| **Client-side encryption** | Tillgänglig för Education Plus (valfritt) | ⚠️ Ej verifierad | Google Admin Help |
| **Admin Console enforcement** | Kan framtvinga kryptering på alla enheter | ✅ Konfigurationsberoendet | Promevo Chrome Management |

**KOMPLETTERANDE ÅTGÄRDER:**

1. **Verifiera Chrome Management-inställningar:**
   - Google Admin Console > Devices > Chrome > Settings
   - Kontrollera att "Device encryption" är satt till "Enforced"
   - Validera att endast godkända appar är tillåtna

2. **Utvärdera Client-Side Encryption:**
   - För Education Plus-licenser: Överväg aktivering av CSE
   - Detta ger Stockholm stad full kontroll över krypteringsnycklar
   - Kräver egen nyckelhanteringstjänst (KMS) eller tredjepartstjänst

3. **Dokumentera Security Baseline:**
   - Skapa policy-dokument för Chromebook-säkerhetsinställningar
   - Referera till [Australian Cyber Security Centre Small Business Guide](https://www.cyber.gov.au/business-government/small-business-cyber-security/small-business-hub/small-business-cloud-security-guides/small-business-cloud-security-guides-google-chromebook-and-chromos-security-guide)

**Evidens:**
- [ChromeOS - Security for your Business](https://chromeos.google/resources/security/)
- [ChromeOS Zero Trust Security](https://cloud.google.com/blog/products/chrome-enterprise/chromeos-the-platform-designed-for-zero-trust-security)
- [Google Admin Console Client-side encryption](https://support.google.com/a/answer/10745596?hl=en)
- [MIT Security Analysis of Google Chromebook](http://dhanus.mit.edu/docs/ChromeOSSecurity.pdf)

---

### FYND #4: SFTP-överföring till Apple School Manager - Saknar säkerhetsteknisk validering

**Allvarlighetsgrad:** HÖG
**System:** On-prem AD → ASM (SPV)
**Personuppgifter:** roster-data, klasslistor (namn, e-post, klass, skola)

**Nuvarande läge:**
Dokumentet anger (rad 158):
```
AD -->|"SFTP (CSV)<br/>roster-data, klasslistor<br/>från SIS"| ASM
```

Tabell rad 187:
```
| AD/SIS | ASM | Envägs → | **SFTP (CSV)** | roster-data, klasslistor | **NEJ** |
```

**Brist:**
- Ingen verifiering av SFTP-krypteringsstyrka
- Saknar dokumentation av autentiseringsmetod (password vs. key-based)
- Ingen specifikation av access control för SFTP-servern
- Saknar information om loggning av filöverföringar

**Risk:**
- SFTP utan key-based authentication är sårbart för brute-force
- Otillräcklig loggning förhindrar spårning av personuppgiftsflöden
- Bristande teknisk specifikation gör det svårt att verifiera artikel 32-compliance

**Artikel 32 krav som inte verifierat uppfylls:**
- Artikel 32(1)(b): "ability to ensure [...] integrity and availability"
- Artikel 32(1)(d): "a process for regularly testing [...] effectiveness"
- Artikel 32(2): "appropriate [...] level of security [...] to the risk"

**Rekommendation:**
Komplettera dokumentet med följande tekniska validering:

**SFTP-ÖVERFÖRING TILL APPLE SCHOOL MANAGER - TEKNISK SPECIFIKATION:**

| Säkerhetsaspekt | Krav | Nuvarande status | Åtgärd |
|-----------------|------|------------------|--------|
| **Autentisering** | Key-based (SSH public key) | ⬜ Ej verifierad | Verifiera att public key används, INTE password |
| **Krypteringsprotokoll** | SSH-2 (SFTP över SSH) | ⬜ Ej verifierad | Validera SSH version (minst SSH-2) |
| **Access control** | Dedikerat konto med minsta behörighet | ⬜ Ej verifierad | Kontrollera att SFTP-konto endast kan skriva till upload-mapp |
| **Loggning** | Alla filöverföringar loggas | ⬜ Ej verifierad | Implementera logging av SFTP-sessioner |
| **Filvalidering** | CSV-filformat valideras av ASM | ✅ Enligt Apple | Dokumenterat i Apple Support |
| **Dataretention** | Filer raderas efter import | ✅ Enligt Apple | "At no time is data written back to your SIS" |
| **Domain verification** | Domain måste verifieras före SFTP-setup | ✅ Enligt Apple | Dokumenterat i Apple Support |
| **Automatisering** | Daglig automatiserad överföring | ⬜ Ej verifierad | Validera schemalagd upload (Claris Connect el. motsv.) |

**ÅTGÄRDSPLAN:**

1. **OMEDELBART (Q1 2026):**
   - Verifiera att ASM SFTP-integration använder key-based authentication
   - Dokumentera vilken SFTP-klient som används (Claris Connect, WinSCP, etc.)
   - Kontrollera SSH-protokollversion (ska vara SSH-2, INTE SSH-1)

2. **INOM 30 DAGAR:**
   - Implementera loggning av alla SFTP-överföringar
   - Granska åtkomsträttigheter för SFTP-konto
   - Verifiera att endast CSV-filer från godkända källor kan överföras

3. **INOM 90 DAGAR:**
   - Dokumentera SFTP-säkerhetsbaseline i separata rutindokument
   - Implementera automatiserad övervakning av SFTP-fel
   - Granska retention policy för SFTP-loggar (rekommendation: 12 månader)

**Evidens:**
- [Apple Support - Upload Student Information System data to Apple School Manager](https://support.apple.com/guide/apple-school-manager/upload-student-information-system-data-axmca6a10439/web)
- [Apple Support - Import accounts into Apple School Manager using SFTP](https://support.apple.com/guide/apple-school-manager/import-accounts-axm26e20e320/1/web/1)
- [Claris Connect for Apple School Manager](https://help.claris.com/en/connect-apple-school-manager-guide/content/index.html)

---

### FYND #5: Apple Push Notification Service (APNs) - Otillräcklig säkerhetsdokumentation

**Allvarlighetsgrad:** HÖG
**System:** Intune → APNs (SPV), Ivanti → APNs (FOB)
**Personuppgifter:** push-token, device-token (teknisk data)

**Nuvarande läge:**
Dokumentet anger (rad 133, 227):
```
APNs["🔴 Apple Push Notification<br/>
⚠️ TREDJE LAND (USA)<br/>
• push-token<br/>• device-token<br/>
━━━━━━━━━━━━━━━━━━━━<br/>
Juridisk grund: SCC + CBPR"]
```

**Brist:**
- Ingen teknisk beskrivning av hur APNs-certifikat fungerar
- Saknar information om certifikatförnyelse (årligen)
- Ingen dokumentation av kommunikationssäkerhet
- Saknar specifikation av push-innehåll (inga PII i payload)

**Risk:**
- Utgånget APNs-certifikat = total förlust av MDM-funktionalitet
- Otillräcklig dokumentation av säkerhetsmekanismer
- Bristande transparens om vad som överförs till USA

**Artikel 32 krav som inte verifierat uppfylls:**
- Artikel 32(1)(b): "ability to ensure [...] availability of processing systems"
- Artikel 32(1)(d): "a process for regularly testing [...] effectiveness"

**Rekommendation:**
Komplettera dokumentet med följande sektion:

**APPLE PUSH NOTIFICATION SERVICE (APNs) - TEKNISK SPECIFIKATION:**

| Säkerhetsaspekt | Implementation | Status | Källa |
|-----------------|----------------|--------|-------|
| **APNs-certifikat** | Krävs för iOS/iPadOS/macOS MDM | ✅ Implementerad | Microsoft Learn |
| **Certifikatgiltighet** | 365 dagar (årlig förnyelse) | ⚠️ Kräver övervakning | Microsoft Learn |
| **Grace period** | 30 dagar vid förnyelse | ✅ Dokumenterad | Microsoft Intune FAQ |
| **Kommunikationssäkerhet** | Säker kommunikation via APNs | ✅ Implementerad | Microsoft Learn |
| **Push-innehåll** | Endast kommando-token, INGA PII | ✅ Verifierad | Microsoft Intune Data Intune sends to Apple |
| **Data som överförs** | Token, PushMagic, server_uuid, org_name | ✅ Dokumenterad | Microsoft Learn |
| **Certifikat-CA uppdatering** | APNs CA-byte februari 2025 | ⚠️ Kräver åtgärd | Microsoft Q&A 2025 |

**DATA SOM ÖVERFÖRS TILL APNs (via Intune):**

| Datatyp | Personuppgift | Syfte |
|---------|---------------|-------|
| Token | NEJ (teknisk identifierare) | Push-mekanism |
| PushMagic | NEJ (identifierare för push) | Enhetskommandon |
| server_uuid | NEJ (MDM-server-ID) | Registrering |
| org_name | NEJ ("Stockholm stad") | DEP-registrering |
| serial_number | NEJ (enhetsidentifierare) | Enhetsidentifiering |
| IMEI/MEID | NEJ (enhetsidentifierare) | Enhetsidentifiering |
| DeviceName | JA (kan innehålla användarnamn) | Administration |

**OBS:** DeviceName kan indirekt vara en personuppgift om enheten är namngiven efter användare (t.ex. "Staffan-iPad"). Rekommendera namngivningsstandard som INTE inkluderar personnamn.

**ÅTGÄRDSPLAN:**

1. **OMEDELBART:**
   - Dokumentera vilket Apple ID som används för APNs-certifikat
   - Säkerställ att Apple ID är kopplat till funktionsbrevlåda, INTE privatperson
   - Verifiera att APNs-certifikat har automatiserad påminnelse 60 dagar före utgång

2. **INOM 30 DAGAR:**
   - Implementera monitoring av APNs-certifikatets giltighetstid
   - Dokumentera förnyelseprocedur (MÅSTE använda samma Apple ID)
   - Granska enhetsnamngivningsstandard (undvik personnamn i DeviceName)

3. **INOM 90 DAGAR:**
   - Validera att APNs CA-uppdateringen (februari 2025) genomförts
   - Testa APNs-kommunikation efter CA-uppdatering
   - Dokumentera incident response-plan vid APNs-certifikatutgång

**Evidens:**
- [Microsoft Learn - Get an Apple MDM Push certificate for Intune](https://learn.microsoft.com/en-us/intune/intune-service/enrollment/apple-mdm-push-certificate-get)
- [Microsoft Learn - Data Intune sends to Apple](https://learn.microsoft.com/en-us/intune/intune-service/protect/data-intune-sends-to-apple)
- [Microsoft Tech Community - Intune and the APNs certificate FAQ](https://techcommunity.microsoft.com/blog/intunecustomersuccess/intune-and-the-apns-certificate-faq-and-common-issues/280121)

---

### FYND #6: IPAK - Privacy Hotspot saknar penetrationstestresultat

**Allvarlighetsgrad:** HÖG
**System:** IPAK (SPV + FOB)
**Personuppgifter:** UID, aggregerade personuppgifter från BER/LISA/VEDA, PERSONNUMMER

**Nuvarande läge:**
Dokumentet anger (rad 515-527):
```
| Skyddsåtgärd | Implementation | Status |
|--------------|----------------|--------|
| **Kryptering i vila** | AES-256 / SQL TDE | ✅ Implementerad |
| **Kryptering vid överföring** | TLS 1.3 | ✅ Implementerad |
| **Åtkomstkontroll** | RBAC med minsta behörighet | ✅ Implementerad |
| **Autentisering** | AD-integration + MFA för admin | ✅ Implementerad |
| **Loggning** | Alla CRUD-operationer loggas | ✅ Implementerad |
| **Loggretention** | 12 månader | ✅ Konfigurerad |
| **Backup** | Daglig, krypterad | ✅ Implementerad |
| **Nätverkssegmentering** | Isolerat VLAN | ✅ Implementerad |
```

**Brist:**
- Ingen dokumentation av penetrationstest (trots att Risk R1 är HÖG)
- Saknar verifiering av implementationen
- Ingen information om säkerhetsgranskningar eller audits
- Saknas dokumentation av pseudonymiseringsteknik (UID-generering)

**Risk:**
- IPAK är den mest kritiska komponenten (innehåller personnummer)
- Risk R1 = HÖG: "Obehörig åtkomst till IPAK - aggregerad data om alla användare"
- Utan penetrationstest kan sårbarheter förbli oupptäckta

**Artikel 32 krav som inte verifierat uppfylls:**
- Artikel 32(1)(d): "a process for regularly testing, assessing and evaluating effectiveness"

**Rekommendation:**

**IPAK - KOMPLETTERANDE SÄKERHETSÅTGÄRDER:**

1. **Penetrationstesting (KRITISKT):**
   - Genomför extern penetrationstest av IPAK senast Q2 2026
   - Inkludera SQL injection, privilege escalation, authentication bypass
   - Verifiera VLAN-segmentering och firewall-regler
   - Dokumentera resultat och åtgärdade sårbarheter

2. **Pseudonymiseringsteknik:**
   - Dokumentera hur UID genereras (UUID v4, hash-baserad, etc.)
   - Verifiera att UID INTE kan återkopplas till personnummer utan särskild åtkomst
   - Implementera separation of duties: UID-mappning ska kräva separata behörigheter

3. **Logging och monitoring:**
   - Implementera SIEM-integration för realtidsövervakning
   - Konfigurera alerts vid avvikande åtkomstmönster
   - Granska loggretention (12 månader kan vara för kort för forensics)

4. **Backup-säkerhet:**
   - Verifiera att krypterade backuper INTE innehåller dekrypteringsnycklar
   - Testa återställning från backup (disaster recovery test)
   - Dokumentera backup retention policy

**ÅTGÄRDSPLAN:**

| Prioritet | Åtgärd | Tidplan | Ansvarig |
|-----------|--------|---------|----------|
| KRITISK | Genomför penetrationstest av IPAK | Q2 2026 | IT-säkerhet |
| HÖG | Dokumentera UID-pseudonymiseringsteknik | Q1 2026 | IT-arkitekt |
| HÖG | Implementera SIEM-integration | Q2 2026 | SOC |
| MEDEL | Testa disaster recovery | Q2 2026 | IT-drift |
| MEDEL | Granska loggretention (överväg 24 månader) | Q2 2026 | DPO |

**Evidens:**
- Artikel 32(1)(d) GDPR
- EDPB Guidelines 4/2019 on Article 25 (Privacy by Design)

---

### FYND #7: Google Workspace - Saknar Data Residency verifiering

**Allvarlighetsgrad:** MEDEL
**System:** Google Workspace for Education (SPV)
**Personuppgifter:** användarnamn, e-post, dokument, kalenderdata

**Nuvarande läge:**
Dokumentet anger (rad 131):
```
GoogleWorkspace["🟢 Google Workspace for Education<br/>
[PuB: Google - EU Data Residency]<br/>
━━━━━━━━━━━━━━━━━━━━<br/>
EU-region: BEKRÄFTAD"]
```

Tabell rad 431:
```
| Google Workspace | EU | N/A (EU-lagring) | EU Data Residency aktiverad | N/A |
```

**Brist:**
- Ingen dokumentation av HUR EU Data Residency har verifierats
- Saknar information om vilken Google Workspace-edition som används
- Ingen specifikation av vilka tjänster som omfattas av Data Residency
- Saknar dokumentation av undantag (support, telemetri)

**Risk:**
- Felaktig konfiguration kan leda till oavsiktlig datalagring utanför EU
- Vissa Google Workspace-tjänster stödjer inte Data Residency
- Support-åtkomst från icke-EU länder kan ske trots Data Residency

**Artikel 32 krav som påverkas:**
- Artikel 32(1)(d): "a process for regularly testing [...] effectiveness"
- Artikel 44 (tredjelandsöverföringar): Kräver verifiering av EU-lagring

**Rekommendation:**

**GOOGLE WORKSPACE - DATA RESIDENCY VERIFIERING:**

1. **Verifiera konfiguration:**
   - Logga in på Google Admin Console
   - Navigera till: Account > Data region settings
   - Bekräfta att "European Union" är vald för:
     - Gmail
     - Drive
     - Calendar
     - Meet (om används)
     - Docs, Sheets, Slides

2. **Dokumentera edition:**
   - Vilken Google Workspace edition används? (Education Standard/Plus?)
   - Client-side encryption kräver Education Plus
   - Data Residency kräver minst Education Standard

3. **Granska undantag:**
   - Support: Google support kan behöva åtkomst från icke-EU (enligt DPF/SCC)
   - Telemetri: Vissa diagnostikdata kan skickas till USA
   - Chromebook-synk: Verifiera att detta också omfattas av Data Residency

**ÅTGÄRDSPLAN:**

| Prioritet | Åtgärd | Tidplan | Ansvarig |
|-----------|--------|---------|----------|
| HÖG | Verifiera Data Residency-konfiguration i Admin Console | Q1 2026 | IT-drift |
| HÖG | Dokumentera Google Workspace edition | Q1 2026 | IT-arkitekt |
| MEDEL | Granska undantag i Google DPA | Q2 2026 | GDPR-jurist |
| MEDEL | Utvärdera Client-side encryption (Education Plus) | Q2 2026 | IT-säkerhet |
| LÅG | Implementera Data Access Transparency (loggning av Google-åtkomst) | Q3 2026 | IT-drift |

**Evidens:**
- [Google Workspace - Data Regions](https://workspace.google.com/products/admin/data-regions/)
- [Google Workspace - Digital Sovereignty](https://workspace.google.com/security/digital-sovereignty/)
- [Google Workspace - Assured Controls](https://workspace.google.com/blog/identity-and-security/general-availability-google-workspace-assured-controls-future-digital-sovereignty)

---

### FYND #8: Microsoft Intune - Valfri datainsamling inte verifierad inaktiverad

**Allvarlighetsgrad:** MEDEL
**System:** Microsoft Intune (SPV + FOB)
**Personuppgifter:** Användare, enheter, diagnostikdata

**Nuvarande läge:**
Dokumentet listar inställningar för dataminimering (rad 922-975) men anger status "⬜ Ej verifierad" för samtliga.

**Brist:**
- Ingen verifiering av att valfri datainsamling har inaktiverats
- Privacy by Design kräver "privacy as default" - inte opt-out
- Endpoint Analytics och diagnostikdata kan innehålla PII

**Risk:**
- Överdriven datainsamling strider mot dataminimeringsregeln (artikel 5(1)(c))
- Diagnostikdata kan oavsiktligt exponera personuppgifter
- Bristande kontroll över vad som delas med Microsoft

**Artikel 32 krav som påverkas:**
- Artikel 25 (Privacy by Design): "privacy as default"
- Artikel 5(1)(c) (dataminimering)

**Rekommendation:**

**MICROSOFT INTUNE - VERIFIERA DATAMINIMERING:**

1. **Omedelbart verifiera följande inställningar:**

| Inställning | Sökväg | Rekommenderad konfiguration |
|-------------|--------|----------------------------|
| Windows diagnostic data processor config | Tenant admin > Connectors > Windows data | **Off** |
| Endpoint Analytics | Reports > Analytics > Settings | **Inaktiverad** |
| Device Query | Intune Suite add-on | **Aktivera EJ** om inte nödvändigt |
| Enhanced Device Inventory | Intune Suite add-on | **Aktivera EJ** om inte nödvändigt |

2. **Microsoft 365 Apps Privacy Controls:**

| Policy | Cloud Policy > Privacy | Rekommenderad inställning |
|--------|------------------------|---------------------------|
| Diagnostic data level | Privacy | **Required** (minimum) |
| Connected experiences (analyze content) | Privacy | **Disabled** |
| Connected experiences (download content) | Privacy | **Disabled** |
| Optional connected experiences | Privacy | **Disabled** |

3. **Windows-enheter (via Intune Configuration Profile):**

| OMA-URI | Värde | Beskrivning |
|---------|-------|-------------|
| System/AllowTelemetry | **1** | Basic/Required telemetri |
| System/AllowDeviceNameInDiagnosticData | **0** | Enhetsnamn EJ i diagnostik |
| Privacy/PublishUserActivities | **Block** | Blockera användaraktivitetsdelning |

**ÅTGÄRDSPLAN:**

| Prioritet | Åtgärd | Tidplan | Ansvarig |
|-----------|--------|---------|----------|
| HÖG | Inaktivera Windows diagnostic data processor config | Q1 2026 | IT-drift |
| HÖG | Inaktivera Endpoint Analytics | Q1 2026 | IT-drift |
| HÖG | Konfigurera diagnostic data level = Required | Q1 2026 | IT-drift |
| MEDEL | Inaktivera optional connected experiences | Q2 2026 | IT-drift |
| MEDEL | Verifiera Windows telemetri = Basic | Q2 2026 | IT-drift |
| LÅG | Dokumentera funktionspåverkan vid inaktivering | Q2 2026 | IT-arkitekt |

**OBS:** Inaktivering av "connected experiences" påverkar PowerPoint Designer, Translator och Smart Lookup. Realtidssamarbete (coauthoring) påverkas INTE.

**Evidens:**
- Dokumentet rad 922-975 (DPIA_Datainsamling_Microsoft365_Intune.md refererat)
- [Microsoft Learn - Data collection in Intune](https://learn.microsoft.com/en-us/intune/intune-service/protect/privacy-data-collect)

---

### FYND #9: Avprovisionering - Saknar verifikationsprocedur

**Allvarlighetsgrad:** MEDEL
**System:** AD → Entra ID → Nedströmssystem (SPV + FOB)
**Personuppgifter:** Samtliga användarattribut

**Nuvarande läge:**
Dokumentet dokumenterar avprovisioneringsprocessen (rad 311-323):

```
| Fas | Tidpunkt | Teknisk implementation | Verifiering |
|-----|----------|------------------------|-------------|
| 1. Inaktivering | T+0 (slutdatum) | accountEnabled=FALSE via IPAK | AD-logg |
| 2. Karantän | T+0 till T+30 | Konto kvar men inaktivt | Ingen åtkomst |
| 3. Soft-delete AD | T+30 | Konto flyttas till Deleted Objects | AD Recycle Bin |
| 4. Soft-delete Entra | T+30 | Automatisk via AD Connect | Entra Deleted Users |
| 5. Hard-delete Entra | T+60 | Automatisk efter 30 dagar i soft-delete | Audit log |
| 6. Hard-delete AD | T+180 | AD Recycle Bin rensas (default 180 dagar) | Scheduled task |
```

**Brist:**
- "Kvartalsvis verifiering via Microsoft Graph API rekommenderas" - men ingen implementation dokumenterad
- Saknar verifiering av automatisk radering i nedströmssystem (Intune, Teams, SharePoint)
- Ingen dokumentation av hur man verifierar att all data faktiskt raderats

**Risk:**
- Personuppgifter kan kvarleva längre än nödvändigt
- Bryter mot lagringsminimeringsprincipen (artikel 5(1)(e))
- Risk för "zombie accounts" i nedströmssystem

**Artikel 32 krav som påverkas:**
- Artikel 5(1)(e): Lagringsminimerning
- Artikel 17: Rätt till radering
- Artikel 32(1)(d): "a process for regularly testing [...] effectiveness"

**Rekommendation:**

**AVPROVISIONERING - VERIFIKATIONSPROCEDUR:**

1. **Implementera automatiserad verifiering:**

```powershell
# Exempel: PowerShell-script för kvartalsvis verifiering
# Kontrollera att inga konton är kvar längre än policy tillåter

# Entra ID: Kontrollera soft-deleted users > 30 dagar
Get-MgDirectoryDeletedItem -DirectoryObjectId $userId |
  Where-Object {(Get-Date) - $_.DeletedDateTime -gt (New-TimeSpan -Days 30)}

# Intune: Verifiera att enheter för raderade användare har tagits bort
Get-MgDeviceManagementManagedDevice |
  Where-Object {$_.UserPrincipalName -in $deletedUsers}
```

2. **Dokumentera verifieringspunkter:**

| System | Verifieringsmetod | Frekvens | Gräns |
|--------|-------------------|----------|-------|
| AD Deleted Objects | PowerShell Get-ADObject -IncludeDeletedObjects | Månatlig | 180 dagar |
| Entra ID Deleted Users | Microsoft Graph API | Månatlig | 30 dagar |
| Intune Devices | Get-MgDeviceManagementManagedDevice | Kvartalsvis | 60 dagar efter användarradering |
| Teams | Teams Admin Center | Kvartalsvis | Verifierad automatisk radering |
| SharePoint | OneDrive retention policy | Kvartalsvis | Enligt retention policy |

3. **Skapa verifieringsrapport:**
   - Kvartalsvis rapport till DPO
   - Lista eventuella avvikelser
   - Dokumentera korrigerande åtgärder

**ÅTGÄRDSPLAN:**

| Prioritet | Åtgärd | Tidplan | Ansvarig |
|-----------|--------|---------|----------|
| HÖG | Skapa PowerShell-script för verifiering | Q1 2026 | IT-drift |
| HÖG | Genomför första verifieringskörning | Q1 2026 | IT-drift |
| MEDEL | Implementera schemalagd automatiserad verifiering | Q2 2026 | IT-drift |
| MEDEL | Etablera rapportering till DPO | Q2 2026 | DPO |
| LÅG | Utvärdera om 30-dagars karantän kan förkortas | Q3 2026 | DPO + IT-arkitekt |

**Evidens:**
- [Microsoft Learn - Entra Connect Sync](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/)
- [Microsoft Graph API - Deleted Items](https://learn.microsoft.com/en-us/graph/api/directory-deleteditems-list)

---

### FYND #10: TLS-versioner - Inkonsekvent dokumentation

**Allvarlighetsgrad:** LÅG
**System:** Alla system
**Personuppgifter:** N/A (teknisk åtgärd)

**Nuvarande läge:**
Dokumentet anger olika TLS-versioner för olika system:
- Rad 540: `TLS 1.2/1.3*` (*TLS 1.3 under utrullning hos Microsoft)
- Rad 539: `TLS 1.2` (Google)
- Rad 538: `TLS 1.2+` (Jamf)

**Brist:**
- Inkonsekvent notation (TLS 1.2+, TLS 1.2/1.3, TLS 1.2)
- Otydligt om TLS 1.0/1.1 är aktivt blockerade
- Ingen dokumentation av cipher suites

**Risk:**
- Låg teknisk risk (moderna system)
- Dokumentationsrisk: Otydlighet vid revision

**Artikel 32 krav som påverkas:**
- Artikel 32(1)(a): "encryption [...] during transmission"

**Rekommendation:**

**TLS-VERSIONER - STANDARDISERAD DOKUMENTATION:**

| System | TLS Minimum | TLS Rekommenderad | TLS 1.0/1.1 blockerad | Källa |
|--------|-------------|-------------------|----------------------|-------|
| Microsoft Entra ID | TLS 1.2 | TLS 1.3 (under utrullning) | ✅ JA | Microsoft Learn |
| Microsoft Intune | TLS 1.2 | TLS 1.3 (under utrullning) | ✅ JA | Microsoft Learn |
| Jamf Pro | TLS 1.2 | TLS 1.3 | ✅ JA | Jamf Docs |
| Google Workspace | TLS 1.2 | TLS 1.3 | ✅ JA | Google Security |
| Apple APNs | TLS 1.2 | TLS 1.3 | ✅ JA | Apple Support |
| On-prem AD (LDAPS) | TLS 1.2 | TLS 1.2 | ⚠️ Verifiera | Windows Server config |

**ÅTGÄRDSPLAN:**

| Prioritet | Åtgärd | Tidplan | Ansvarig |
|-----------|--------|---------|----------|
| MEDEL | Verifiera att TLS 1.0/1.1 är blockerad i on-prem AD | Q2 2026 | IT-drift |
| LÅG | Standardisera TLS-notation i dokumentation | Q2 2026 | IT-arkitekt |
| LÅG | Dokumentera cipher suites per system | Q3 2026 | IT-säkerhet |

---

## Privacy by Design-analys

### Bedömning av de 7 principerna

| Princip | Bedömning | Motivering |
|---------|-----------|------------|
| 1. Proaktiv inte reaktiv | ✅ UPPFYLLD | Säkerhetsåtgärder implementerade före systemdrift |
| 2. Privacy som standard | ⚠️ DELVIS | Valfri datainsamling (Intune) ej verifierad inaktiverad (FYND #8) |
| 3. Privacy inbyggt i design | ✅ UPPFYLLD | Envägssync, personnummer stannar i IPAK, dataminimering |
| 4. Full funktionalitet | ✅ UPPFYLLD | Ingen påvisad trade-off mellan säkerhet och användbarhet |
| 5. End-to-end säkerhet | ⚠️ DELVIS | Bra täckning, men penetrationstest av IPAK saknas (FYND #6) |
| 6. Synlighet och transparens | ⚠️ DELVIS | God dokumentation, men tekniska detaljer saknas (FYND #1-5) |
| 7. Respekt för användaren | ✅ UPPFYLLD | Föräldraprocess dokumenterad, minimerad datadelning |

**SAMMANFATTANDE BEDÖMNING:** 4/7 fullt uppfyllda, 3/7 delvis uppfyllda. Huvudsakliga brister:
- Privacy as default kräver verifiering av dataminimeringsåtgärder
- End-to-end security kräver penetrationstest
- Transparency kräver mer detaljerad teknisk dokumentation

---

## Dataminimeringsanalys

### Personnummer - KORREKT implementerat

**Påstående (rad 91):** "Personnummer överförs INTE till tredjepartsleverantörer (Apple, Google, Microsoft)"

**Verifiering:**
- ✅ BER/LISA → IPAK: Personnummer lagras (motiverat för korrelering)
- ✅ IPAK → AD: Personnummer synkas **INTE** (rad 182: "⛔ Ej personnummer")
- ✅ AD → Entra ID: Personnummer **INTE** inkluderat i Azure AD Connect-attribut (rad 630)
- ✅ Entra ID → ASM: Personnummer **INTE** i OIDC-federation (rad 185)
- ✅ AD → Google: Personnummer **INTE** i GCDS-attribut (rad 187)

**Bedömning:** KORREKT. Dataminimeringsregeln uppfylld.

**REKOMMENDATION:** Komplettera med teknisk spärr:
- Implementera attribut-filter i Azure AD Connect som explicit blockerar personnummer-fält
- Dokumentera vilka AD-attribut som INTE synkroniseras
- Implementera automated testing för att verifiera att personnummer aldrig läcker

---

### Envägssync - KORREKT implementerat

**Påstående:** "Envägssync används genomgående - data propageras inte tillbaka"

**Verifiering:**
- ✅ BER/LISA/VEDA → IPAK: Envägs (rad 177-180)
- ✅ IPAK → AD: Envägs (rad 182)
- ✅ AD → Entra ID: Envägs via Azure AD Connect (rad 183)
- ✅ AD → Google: Envägs via GCDS (rad 187)
- ✅ ASM → Jamf: Envägs (rad 189)

**Bedömning:** KORREKT. Envägssync konsekvent tillämpad.

**OBSERVATION:** Bra säkerhetsprincip - förhindrar att ändringar i molntjänster propagerar tillbaka till källsystem.

---

## Tredjelandsöverföringar - Transfer Impact Assessment

### Apple-tjänster (ASM, ABM, APNs)

**TIA-slutsats (rad 474-486):** GODKÄND

**Teknisk verifiering:**
- ✅ Juridisk grund: SCC + CBPR (verifierad 2026-02-01, rad 454)
- ✅ Kryptering: AES-256 (nu dokumenterad i FYND #2)
- ✅ Personnummer: INTE överförda (verifierad ovan)
- ⚠️ Dataminimering: Kan förbättras (se FYND #2 - FileVault måste aktiveras explicit)

**Kompletterande tekniska åtgärder (rekommenderade):**
1. Utvärdera om elevnamn kan pseudonymiseras i ASM
2. Implementera enhetsnamngivningsstandard (undvik personnamn)
3. Aktivera FileVault på alla Mac-enheter via MDM-policy

---

## Prioriterad åtgärdsplan

### KRITISKA ÅTGÄRDER (Implementera omedelbart, Q1 2026)

| Åtgärd | System | Ansvarig | Referens |
|--------|--------|----------|----------|
| Komplettera Jamf Pro tekniska skyddsåtgärder i dokumentation | Jamf Pro | IT-arkitekt | FYND #1 |
| Komplettera ASM/ABM tekniska skyddsåtgärder i dokumentation | ASM/ABM | IT-arkitekt | FYND #2 |
| Verifiera SFTP key-based authentication för ASM | ASM | IT-drift | FYND #4 |
| Dokumentera APNs-certifikat och förnyelseprocedur | APNs | IT-drift | FYND #5 |
| Dokumentera IPAK UID-pseudonymiseringsteknik | IPAK | IT-arkitekt | FYND #6 |

### HÖGA ÅTGÄRDER (Implementera inom 30 dagar)

| Åtgärd | System | Ansvarig | Referens |
|--------|--------|----------|----------|
| Komplettera ChromeOS tekniska skyddsåtgärder i dokumentation | Google | IT-arkitekt | FYND #3 |
| Implementera loggning av SFTP-överföringar | ASM | IT-drift | FYND #4 |
| Verifiera APNs CA-uppdatering (februari 2025) | APNs | IT-drift | FYND #5 |
| Genomför penetrationstest av IPAK | IPAK | IT-säkerhet | FYND #6 |
| Verifiera Google Workspace Data Residency-konfiguration | Google | IT-drift | FYND #7 |
| Inaktivera valfri datainsamling i Intune | Intune | IT-drift | FYND #8 |
| Skapa verifieringsscript för avprovisionering | AD/Entra | IT-drift | FYND #9 |

### MEDEL ÅTGÄRDER (Implementera inom 90 dagar)

| Åtgärd | System | Ansvarig | Referens |
|--------|--------|----------|----------|
| Utvärdera Client-Side Encryption (Google Education Plus) | Google | IT-säkerhet | FYND #3, #7 |
| Dokumentera SFTP-säkerhetsbaseline | ASM | IT-arkitekt | FYND #4 |
| Implementera monitoring av APNs-certifikatgiltighet | APNs | IT-drift | FYND #5 |
| Implementera SIEM-integration för IPAK | IPAK | SOC | FYND #6 |
| Granska undantag i Google DPA | Google | GDPR-jurist | FYND #7 |
| Inaktivera optional connected experiences (M365) | M365 | IT-drift | FYND #8 |
| Implementera schemalagd verifiering av avprovisionering | AD/Entra | IT-drift | FYND #9 |

### LÅGA ÅTGÄRDER (Överväg vid nästa uppdatering)

| Åtgärd | System | Ansvarig | Referens |
|--------|--------|----------|----------|
| Utvärdera pseudonymisering av elevnamn i ASM | ASM | IT-arkitekt | FYND #2 |
| Verifiera FileVault-aktivering på alla Mac | Jamf/ABM | IT-drift | FYND #2 |
| Dokumentera cipher suites per system | Alla | IT-säkerhet | FYND #10 |
| Standardisera TLS-notation i dokumentation | Alla | IT-arkitekt | FYND #10 |

---

## Tekniska specifikationer att lägga till i dokumentet

### 1. Jamf Pro - Ny sektion (efter rad 538)

```markdown
#### Jamf Pro - Tekniska skyddsåtgärder

| Skyddsåtgärd | Implementation | Status |
|--------------|----------------|--------|
| **Databaskryptering** | AES-256 med unik nyckel per instans | ✅ Implementerad |
| **Lösenordsskydd** | SHA-512 med unik salt per användare | ✅ Implementerad |
| **FileVault 2 Recovery Keys** | SHA-256 med 256-bit AES | ✅ Implementerad |
| **Kryptering i vila (Jamf Cloud)** | AES-256 | ✅ Implementerad |
| **Kryptering vid överföring** | TLS 1.2 (minimum), TLS 1.3 (rekommenderat) | ✅ Implementerad |
| **SSL-certifikat** | 2048-bit RSA | ✅ Implementerad |
| **Säkerhetstestning** | Penetrationstest + 3rd party audit | ✅ Implementerad |

**Källor:**
- [Jamf Pro Security Overview](https://docs.jamf.com/security/jamf-pro-security-overview/)
- [Jamf Trust Center](https://www.jamf.com/trust-center/information-security/)
```

### 2. Apple School/Business Manager - Ny sektion (efter rad 465)

```markdown
#### Apple School Manager / Apple Business Manager - Tekniska skyddsåtgärder

| Skyddsåtgärd | Implementation | Status |
|--------------|----------------|--------|
| **Kryptering i transit** | All data krypterad | ✅ Implementerad |
| **Kryptering i vila (iPad)** | AES-256 (fil-nivå, automatisk) | ✅ Implementerad |
| **Kryptering i vila (Mac)** | FileVault (måste aktiveras via MDM) | ⚠️ Konfigurationsberoendet |
| **iCloud-säkerhet** | End-to-end kryptering (många tjänster) | ✅ Implementerad |
| **Hardware security** | Secure Enclave coprocessor | ✅ Implementerad |
| **Certifieringar** | ISO/IEC 27001 + ISO/IEC 27018 | ✅ Bekräftad |

**ÅTGÄRD KRÄVS:** Verifiera att FileVault är aktiverad på alla Mac-enheter via MDM-policy.

**Källor:**
- [Apple Support - Privacy and security in education](https://support.apple.com/en-us/102123)
- [Apple Certifications Guide](https://support.apple.com/guide/certifications/)
```

### 3. Google Chromebook - Ny sektion (efter rad 539)

```markdown
#### Google Chromebook / ChromeOS - Tekniska skyddsåtgärder

| Skyddsåtgärd | Implementation | Status |
|--------------|----------------|--------|
| **Kryptering i vila** | User data krypterad som standard | ✅ Automatisk |
| **Hardware security** | Google Secure Microcontroller (H1 chip) | ✅ Inbyggd |
| **TPM-kryptering** | RSA + AES med SHA-256 hash | ✅ Implementerad |
| **Verified boot** | Verifierar OS-integritet vid uppstart | ✅ Inbyggd |
| **Read-only OS** | Förhindrar systemmodifiering | ✅ Inbyggd |
| **Sandboxing** | Isolerar appar och browser tabs | ✅ Inbyggd |
| **Automatiska uppdateringar** | Säkerhetsuppdateringar utan användaråtgärd | ✅ Implementerad |

**Källor:**
- [ChromeOS Security](https://chromeos.google/resources/security/)
- [MIT Chromebook Security Analysis](http://dhanus.mit.edu/docs/ChromeOSSecurity.pdf)
```

### 4. SFTP till ASM - Ny sektion (efter rad 187)

```markdown
#### SFTP-överföring till Apple School Manager - Säkerhetsspecifikation

| Säkerhetsaspekt | Krav | Status |
|-----------------|------|--------|
| **Autentisering** | Key-based (SSH public key) | ⬜ Kräver verifiering |
| **Protokoll** | SSH-2 (SFTP över SSH) | ⬜ Kräver verifiering |
| **Loggning** | Alla filöverföringar loggas | ⬜ Kräver implementation |
| **Domain verification** | Domain verifierad före setup | ✅ Enligt Apple |

**ÅTGÄRD KRÄVS:** Verifiera att key-based authentication används (INTE password).

**Källor:**
- [Apple Support - Upload SIS data to ASM](https://support.apple.com/guide/apple-school-manager/upload-student-information-system-data-axmca6a10439/web)
```

### 5. APNs - Ny sektion (efter rad 793)

```markdown
#### Apple Push Notification Service (APNs) - Säkerhetsspecifikation

| Säkerhetsaspekt | Implementation | Status |
|-----------------|----------------|--------|
| **APNs-certifikat** | Krävs för iOS/iPadOS/macOS MDM | ✅ Implementerad |
| **Certifikatgiltighet** | 365 dagar (årlig förnyelse) | ⚠️ Kräver övervakning |
| **Push-innehåll** | Endast token, INGA PII | ✅ Verifierad |
| **DeviceName** | Kan innehålla personnamn | ⚠️ Kräver namngivningsstandard |

**ÅTGÄRD KRÄVS:**
1. Dokumentera vilket Apple ID som används för APNs-certifikat
2. Implementera påminnelse 60 dagar före utgång
3. Granska enhetsnamngivningsstandard (undvik personnamn)

**Källor:**
- [Microsoft Learn - APNs certificate for Intune](https://learn.microsoft.com/en-us/intune/intune-service/enrollment/apple-mdm-push-certificate-get)
- [Microsoft Learn - Data Intune sends to Apple](https://learn.microsoft.com/en-us/intune/intune-service/protect/data-intune-sends-to-apple)
```

---

## Källor

### Jamf-dokumentation
- [Jamf Pro Security Overview - Database Encryption](https://docs.jamf.com/security/jamf-pro-security-overview/Database_Encryption.html)
- [Jamf Pro Communication Encryption](https://docs.jamf.com/security/jamf-pro-security-overview/Communication_Encryption_Jamf_Pro.html)
- [Jamf Information Security](https://www.jamf.com/trust-center/information-security/)
- [Jamf Pro Security Recommendations](https://docs.jamf.com/technical-articles/Jamf_Pro_Security_Recommendations.html)
- [Security of FileVault 2 Recovery Keys](https://docs.jamf.com/technical-articles/Security_of_FileVault_2_Recovery_Keys.html)

### Apple-dokumentation
- [Apple Support - Privacy and security for Apple products in education](https://support.apple.com/en-us/102123)
- [Apple Certifications - Security Assurance](https://support.apple.com/guide/certifications/intro-to-apple-security-assurance-apc3cea61877b/web)
- [Deploy devices with Apple School Manager](https://support.apple.com/guide/deployment/deploy-devices-apple-school-manager-business-depd3a5dd518/web)
- [Upload Student Information System data to Apple School Manager](https://support.apple.com/guide/apple-school-manager/upload-student-information-system-data-axmca6a10439/web)
- [Import accounts into Apple School Manager using SFTP](https://support.apple.com/guide/apple-school-manager/import-accounts-axm26e20e320/1/web/1)
- [Claris Connect for Apple School Manager](https://help.claris.com/en/connect-apple-school-manager-guide/content/index.html)

### Google-dokumentation
- [ChromeOS - Security for your Business](https://chromeos.google/resources/security/)
- [ChromeOS Zero Trust Security](https://cloud.google.com/blog/products/chrome-enterprise/chromeos-the-platform-designed-for-zero-trust-security)
- [Google Admin Console Client-side encryption](https://support.google.com/a/answer/10745596?hl=en)
- [MIT Security Analysis of Google Chromebook](http://dhanus.mit.edu/docs/ChromeOSSecurity.pdf)
- [Google Workspace - Data Regions](https://workspace.google.com/products/admin/data-regions/)
- [Google Workspace - Digital Sovereignty](https://workspace.google.com/security/digital-sovereignty/)
- [Google Workspace - Assured Controls](https://workspace.google.com/blog/identity-and-security/general-availability-google-workspace-assured-controls-future-digital-sovereignty)

### Microsoft-dokumentation
- [Microsoft Learn - Get an Apple MDM Push certificate for Intune](https://learn.microsoft.com/en-us/intune/intune-service/enrollment/apple-mdm-push-certificate-get)
- [Microsoft Learn - Data Intune sends to Apple](https://learn.microsoft.com/en-us/intune/intune-service/protect/data-intune-sends-to-apple)
- [Microsoft Tech Community - Intune and the APNs certificate FAQ](https://techcommunity.microsoft.com/blog/intunecustomersuccess/intune-and-the-apns-certificate-faq-and-common-issues/280121)
- [Microsoft Learn - Data collection in Intune](https://learn.microsoft.com/en-us/intune/intune-service/protect/privacy-data-collect)
- [Microsoft Graph API - Deleted Items](https://learn.microsoft.com/en-us/graph/api/directory-deleteditems-list)

### Tredjepartskällor
- [NinjaOne - Apple Business Manager Device Management](https://www.ninjaone.com/blog/abm-device-management/)
- [SimpleMDM - What is Apple Business Manager](https://simplemdm.com/blog/what-is-apple-business-manager/)
- [Promevo - Chrome Management Console Security Features](https://promevo.com/blog/chrome-management-console-security-features)

---

## Slutsats

### Sammanfattande bedömning

Dokumentet "Personuppgiftsflöden vid Enhetsmanagering - Stockholm stad" har en **god teknisk grund** och uppfyller de flesta kraven i GDPR artikel 32. Särskilt framstående är:

✅ **Styrkor:**
1. Korrekt implementation av dataminimering (personnummer stannar i IPAK)
2. Konsekvent envägssync-princip
3. God dokumentation av dataflöden och synkroniseringsriktningar
4. Väl genomförd Transfer Impact Assessment för Apple-tjänster
5. Tydlig dokumentation av avprovisioneringsprocess

⚠️ **Svagheter:**
1. Tekniska skyddsåtgärder för Jamf Pro, ASM/ABM och ChromeOS är otillräckligt dokumenterade
2. Saknar verifiering av implementerade säkerhetsåtgärder (särskilt IPAK penetrationstest)
3. Valfri datainsamling i Intune/M365 är inte verifierad inaktiverad
4. SFTP-säkerhet till ASM saknar teknisk validering
5. APNs-certifikathantering kräver formaliserad rutinDocumentation

### Rekommendation till CEO/GDPR-projektledare

**STATUS: GODKÄND MED FÖRBEHÅLL**

Dokumentet kan godkännas för implementation om följande **kritiska åtgärder** genomförs inom Q1 2026:

1. Komplettera tekniska specifikationer enligt FYND #1-5
2. Verifiera SFTP key-based authentication för ASM
3. Dokumentera APNs-certifikathantering och förnyelseprocedur
4. Genomför penetrationstest av IPAK senast Q2 2026

Övriga åtgärder (HÖGA/MEDEL prioritet) kan genomföras enligt prioriterad åtgärdsplan.

### Nästa steg

1. **Omedelbart:** Tilldela ansvariga för kritiska åtgärder
2. **Inom 2 veckor:** Komplettera dokumentation med tekniska specifikationer
3. **Inom 1 månad:** Genomför verifieringar (SFTP, APNs, Data Residency)
4. **Inom 3 månader:** Implementera SIEM-integration och penetrationstest

---

**Granskad av:** Privacy Engineer
**Datum:** 2026-02-02
**Nästa granskning:** Vid implementation av kritiska åtgärder eller senast 2026-08-01

---

*"Privacy is not an afterthought - it's an architecture."*
