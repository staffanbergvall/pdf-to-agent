# Verifieringsrapport - Juridiska pastaenden i DPIA-dokumentet

**Dokument:** personuppgiftsfloden_enhetsmanagering.md
**Verifieringsdatum:** 2026-02-01
**Verifierad av:** GDPR-jurist (automatiserad verifiering)

---

## Sammanfattning

| Pastaende | Status |
|-----------|--------|
| 1. EU-US Data Privacy Framework status | :white_check_mark: KORREKT |
| 2. Apple, Google, Microsoft DPF-certifiering | :warning: DELVIS KORREKT - Apple EJ verifierad |
| 3. EDPB:s riktlinjer for DPIA (9 kriterier) | :white_check_mark: KORREKT |
| 4. Dataskyddslagen 3 kap. 10 SS | :white_check_mark: KORREKT |
| 5. Artikel 6(1)(e) for offentlig sektor/skola | :white_check_mark: KORREKT |
| 6. Schrems II och kompletterande atgarder | :white_check_mark: KORREKT |

---

## 1. EU-US Data Privacy Framework Status

### Pastaende i dokumentet
> "USA har adekvat skyddsniva for DPF-certifierade foretag (EU-kommissionens beslut 2023/1795)"

### Verifierad information

**Status: :white_check_mark: KORREKT**

EU-US Data Privacy Framework ar **fortfarande giltigt** per 2026-02-01.

**Nyckelhandelelser:**
- **10 juli 2023:** EU-kommissionen antog adequacy decision (2023/1795)
- **3 september 2025:** EU:s General Court avvisade overklagan i mal T-553/23 (Philippe Latombe v European Commission)
- **31 oktober 2025:** Philippe Latombe overklagade till EU-domstolen (ECJ)
- **Status nu:** DPF ar i kraft under overklageprocessen, forvantas fortsatta galla till minst 2026

**Citat fran General Court-domen:**
> "The United States ensured an adequate level of protection for personal data transferred from the European Union to organisations in that country."

### Rekommendation
Dokumentets hanvisning till EU-kommissionens beslut 2023/1795 ar korrekt. Lagg till en notis om att EU-domstolen kan komma att prova DPF i framtiden, men att ramverket ar giltigt tills dess.

### Kallor
- [EU-US Data Privacy Framework Official Site](https://www.dataprivacyframework.gov/Program-Overview)
- [General Court judgment T-553/23 - Baker Botts](https://www.bakerbotts.com/thought-leadership/publications/2025/september/european-general-court-confirms-validity-of-the-eu-us-data-privacy-framework)
- [EU-US DPF Status 2025 - Didomi](https://www.didomi.io/blog/eu-us-data-privacy-framework-dpf-2025)
- [ECJ Review Challenge - WilmerHale](https://www.wilmerhale.com/en/insights/blogs/wilmerhale-privacy-and-cybersecurity-law/20251201-european-court-of-justice-to-review-challenge-to-eu-us-data-privacy-framework)

---

## 2. Apple, Google, Microsoft DPF-certifiering

### Pastaende i dokumentet
> "Apple Inc. ar certifierat under EU-US Data Privacy Framework"
> Tabell anger Microsoft, Apple, Google som DPF-certifierade (PuB-tabell)

### Verifierad information

**Status: :warning: DELVIS KORREKT - Apple behover verifieras**

#### Microsoft Corporation
**:white_check_mark: VERIFIERAT CERTIFIERAD**

Microsoft Corporation ar certifierad under:
- EU-U.S. Data Privacy Framework
- UK Extension to the EU-U.S. DPF
- Swiss-U.S. Data Privacy Framework

Alla Microsoft US-dotterbolag som anvander Microsoft-varumarket omfattas, inklusive LinkedIn Corporation och GitHub.

**Kalla:** [Microsoft DPF Covered Entities](https://www.microsoft.com/en-us/privacy/microsoft-data-privacy-framework-covered-entities)

#### Google LLC
**:white_check_mark: VERIFIERAT CERTIFIERAD**

Google uppnadde DPF-certifiering den 14 september 2023. Certifieringen omfattar Google LLC och alla helagda amerikanska dotterbolag, inklusive Google Analytics, Google Workspace, etc.

**Kalla:** [CookieYes DPF Overview](https://www.cookieyes.com/blog/eu-us-data-privacy-framework/)

#### Apple Inc.
**:warning: EJ VERIFIERAD - Anvander alternativ mekanism**

Apple's DPF-certifiering kunde **inte verifieras** via offentliga kallor. Apples officiella Privacy Governance-sida namner **inte** Data Privacy Framework.

**Apple anvander istallet:**
- **Global Cross-Border Privacy Rules (CBPR) System** - certifierad sedan 2014
- **Global Privacy Recognition for Processors (PRP) System**
- **ISO 27001 och ISO 27018** - arlig omcertifiering
- **Standard Contractual Clauses (SCC)** - for EU-overforing

**Viktigt:** Avsaknaden av DPF-certifiering betyder inte att Apple saknar juridisk grund for dataoverforing. SCC ar en giltig alternativ mekanism enligt GDPR kapitel V.

### Rekommenderad korrigering

Uppdatera dokumentet:

**Fran:**
> Apple | ASM, ABM, APNs | Apple School/Business Terms | JA

**Till:**
> Apple | ASM, ABM, APNs | Apple School/Business Terms + SCC | **Ej verifierad** (anvander CBPR + SCC)

### Kallor
- [Apple Privacy Governance](https://www.apple.com/legal/privacy/en-ww/governance/)
- [Microsoft DPF Notice](https://www.microsoft.com/en-us/privacy/data-privacy-notice)
- [Data Privacy Framework List](https://www.dataprivacyframework.gov/list)

---

## 3. EDPB:s riktlinjer for DPIA (9 kriterier)

### Pastaende i dokumentet
> "Enligt EDPB:s riktlinjer for DPIA kravs konsekvensbedromning nar minst tva av nio kriterier uppfylls."

Dokumentet namner 5 av kriterierna som uppfyllda:
- Kriterium 3: Systematisk overvakning
- Kriterium 4: Kansliga uppgifter
- Kriterium 5: Storskalig behandling
- Kriterium 6: Samkorning av dataset
- Kriterium 7: Utsatta registrerade

### Verifierad information

**Status: :white_check_mark: KORREKT**

EDPB:s 9 kriterier (fran WP29 Guidelines WP 248 rev.01) ar:

| Nr | Kriterium | Dokumentets hantering |
|----|-----------|----------------------|
| 1 | Evaluering eller scoring (profilering) | Ej namnts - korrekt |
| 2 | Automatiserat beslutsfattande med rattslig effekt | Ej namnts - korrekt |
| 3 | Systematisk overvakning | :white_check_mark: Uppfyllt (MDM) |
| 4 | Kansliga uppgifter eller hogst personliga data | :white_check_mark: Uppfyllt (personnummer) |
| 5 | Storskalig behandling | :white_check_mark: Uppfyllt (200+ verksamheter) |
| 6 | Matchning eller samkorning av dataset | :white_check_mark: Uppfyllt (BER+LISA+VEDA) |
| 7 | Utsatta registrerade | :white_check_mark: Uppfyllt (barn) |
| 8 | Innovation och ny teknologi | Ej namnts - korrekt |
| 9 | Forhindrar utovande av rattigheter/tjanster | Ej namnts - korrekt |

**Regel:** Om 2+ kriterier uppfylls ar DPIA obligatoriskt. Dokumentet identifierar 5 kriterier - DPIA ar darfor korrekt genomford.

### Kallor
- [EDPB Guidelines on DPIA](https://www.edpb.europa.eu/our-work-tools/our-documents/topic/data-protection-impact-assessment-dpia_en)
- [Keepabl - EDPB's 9 Criteria](https://keepabl.com/news/edpb-guidance-dpias-9-criteria/)

---

## 4. Dataskyddslagen 3 kap. 10 SS - Personnummer

### Pastaende i dokumentet
> "Personnummer [...] far behandlas utan samtycke endast nar det ar klart motiverat med hansyn till andamalet med behandlingen, vikten av en saker identifiering eller nagot annat beaktansvart skal."

### Verifierad information

**Status: :white_check_mark: KORREKT**

Den exakta lagtexten fran dataskyddslagen (2018:218) 3 kap. 10 SS lyder:

> "Personnummer och samordningsnummer far behandlas utan samtycke endast nar det ar klart motiverat med hansyn till andamalet med behandlingen, vikten av en saker identifiering eller nagot annat beaktansvart skal."

Dokumentets citat ar **ordagrant korrekt**.

### Tillampning i dokumentet
Dokumentets motivering for personnummerbehandling (saker identifiering vid inskrivning/anstallning, korrelering mellan kallsystem) ar i linje med lagens krav.

### Kallor
- [Riksdagen - Lag (2018:218)](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-2018218-med-kompletterande-bestammelser_sfs-2018-218/)
- [Lagen.nu - Dataskyddslagen](https://lagen.nu/2018:218)
- [Digg - Kansliga personuppgifter](https://www.digg.se/kunskap-och-stod/metodstod-for-dataskydd-vid-innovation/rattslig-bedomning-av-personuppgiftsbehandlingen/kansliga-och-extra-skyddsvarda-personuppgifter)

---

## 5. Artikel 6(1)(e) for offentlig sektor/skola

### Pastaende i dokumentet
> "Stockholm stad ar en offentlig myndighet. Behandlingen ar nodvandig for att utfora uppgifter av allmant intresse (skolvasende) och som ett led i myndighetsutovning."

### Verifierad information

**Status: :white_check_mark: KORREKT**

Artikel 6(1)(e) GDPR ar den **korrekta rattsliga grunden** for svensk offentlig skola.

**Nyckelpunkter:**
1. **Samtycke ar olamapligt** - Skolplikten gor att elever inte kan frivilligt samtycka (maktobalans mellan den registrerade och den personuppgiftsansvarige)
2. **EDPB bekraftar** att utbildningsinstitutioner typiskt behandlar enligt artikel 6(1)(e)
3. **Svensk lag** (dataskyddslagen) tillater behandling enligt artikel 6(1)(c) och (e) nar det ar nodvandigt for att fullgora rattsliga forpliktelser eller uppgifter av allmant intresse

**IMY:s praxis (ansiktsigenkanning i skola):**
> "Students cannot provide meaningful consent to such data processing because of their dependence on school services."

### Kallor
- [White & Case - GDPR Sweden](https://www.whitecase.com/insight-our-thinking/gdpr-guide-national-implementation-sweden)
- [EDPB - Facial recognition in school (Sweden)](https://www.edpb.europa.eu/news/national-news/2019/facial-recognition-school-renders-swedens-first-gdpr-fine_sv)
- [GDPR-info.eu - Art. 6](https://gdpr-info.eu/art-6-gdpr/)

---

## 6. Schrems II och kompletterande atgarder

### Pastaende i dokumentet
> "Enligt EDPB:s rekommendationer 01/2020 om kompletterande atgarder efter Schrems II-domen ska en Transfer Impact Assessment genomforas for overforingar till tredjeland."

### Verifierad information

**Status: :white_check_mark: KORREKT**

**EDPB Recommendations 01/2020** (slutlig version 18 juni 2021) ar det korrekta dokumentet.

**Sex-stegs-metodiken:**
1. **Kartlagg** alla overforingar till tredjeland
2. **Identifiera** overforingsinstrument (adekvansbeslut, SCC, etc.)
3. **Bedom** tredjelandets lagstiftning
4. **Identifiera kompletterande atgarder** om nodvandigt
5. **Implementera** procedurella steg
6. **Omutvardera** vid lampliga intervall

**Tre kategorier av kompletterande atgarder:**
- **Tekniska:** Kryptering (AES-256), pseudonymisering, dataminimering
- **Kontraktuella:** SCC, BCR, DPA med forstarkta skydd
- **Organisatoriska:** TIA, overvakningsrutiner, revisionsprocesser

Dokumentets TIA-struktur och atgarder foljer EDPB:s rekommendationer.

### Kallor
- [EDPB Recommendations 01/2020](https://www.edpb.europa.eu/our-work-tools/our-documents/recommendations/recommendations-012020-measures-supplement-transfer_en)
- [EDPB Final Recommendations (2021)](https://www.edpb.europa.eu/news/news/2021/edpb-adopts-final-version-recommendations-supplementary-measures-letter-eu_en)
- [IAPP - EDPB Breakdown](https://iapp.org/news/a/a-break-down-of-edpbs-recommendations-for-data-transfers-post-schrems-ii)

---

## Atgardsrekommendationer

### Hog prioritet

1. **Verifiera Apples DPF-status**
   - Kontrollera direkt pa dataprivacyframework.gov/list
   - Om Apple inte ar certifierad: Uppdatera dokumentet att SCC anvands som primar mekanism
   - Kontakt: security-certifications@apple.com

2. **Uppdatera PuB-tabellen**
   - Ersatt "JA" for Apple DPF med "Ej verifierad (CBPR + SCC)"

### Medel prioritet

3. **Lagg till notis om DPF-overklagan**
   - Namma att DPF kan provas av EU-domstolen
   - Ange att overvakningsatgarder finns pa plats

4. **Dokumentera fallback-strategi**
   - Om DPF skulle ogiltigforklaras, bekrafta att SCC finns som backup (redan namnts men kan formaliseras)

### Lag prioritet

5. **Arlig verifiering**
   - Schemalagg kvartalsvis kontroll av DPF-certifieringar (som redan anges i dokumentet)

---

## Slutsats

Dokumentet `personuppgiftsfloden_enhetsmanagering.md` har **hog juridisk kvalitet** och de flesta pastaenden ar korrekta. Det enda omradet som kraver atgard ar **verifiering av Apples DPF-certifiering** - Apple verkar anvanda CBPR och SCC istallet for DPF, vilket fortfarande ar en giltig mekanism enligt GDPR kapitel V men bor dokumenteras korrekt.

**Sammanfattad bedomning:** :white_check_mark: **Godkand med mindre justering**

---

*Rapport genererad: 2026-02-01*
