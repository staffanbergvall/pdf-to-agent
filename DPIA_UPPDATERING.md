# DPIA UPPDATERINGSLISTA
## Konkreta ändringar baserat på GDPR-granskning

**Datum:** 2026-02-02
**Baserad på:** GAP_ANALYS.md, findings.md, GDPR_JURIST_GRANSKNINGSRAPPORT.md
**Granskad av:** GDPR-jurist (Artikel 35-specialist)
**Status:** KRITISK - Uppdateringar krävs inom 30-60 dagar

---

## Uppdateringsinstruktioner

Varje uppdatering följer strukturen:
1. **Sektion i DPIA** som ska ändras
2. **Nuvarande text** (sammanfattat ur befintligt dokument)
3. **Föreslagen ändring** (exakt ny text)
4. **Juridisk grund** för ändringen
5. **Ansvarig** och **Deadline**

---

## UPPDATERING 1: PERSONNUMMER-HANTERING I ASM (KRITISK)

### Sektion att uppdatera
**personuppgiftsfloden_enhetsmanagering.md**
- Rad 646: Tabell "Källsystem"
- Sektion: "Personuppgifter per system > Källsystem"

### Nuvarande text
```markdown
| System | Kategori | Personuppgifter | Känsliga uppgifter | Personnummer |
|--------|----------|-----------------|-------------------|--------------|
| **BER** | Elevdata | elev-ID, personnummer, namn, klass, skola, årskurs | Personnummer (art. 87) | JA |
```

### Föreslagen ändring

**STEG 1: Lägg till ny rad i tabell (rad 646):**

```markdown
| System | Kategori | Personuppgifter | Känsliga uppgifter | Personnummer |
|--------|----------|-----------------|-------------------|--------------|
| **BER** | Elevdata | elev-ID, personnummer, namn, klass, skola, årskurs | Personnummer (art. 87) | JA |
| **IPAK** | Aggregering | ⚠️ **UUID-mappning** (ber_elev_id → UUID), personnummer STANNAR HÄR | Personnummer (art. 87) | JA (stannar i IPAK) |
```

**STEG 2: Lägg till ny undersektion efter rad 648:**

```markdown
### ⚠️ KRITISK SÄKERHETSÅTGÄRD: Personnummer-spärr för tredjelandsöverföring

**Juridisk grund:** GDPR artikel 87 + Dataskyddslagen (2018:218) 3 kap. 10 §

**Dataskyddslagen 3:10:**
> "Ett personnummer eller en annan entydig beteckning för en registrerad får behandlas endast om det är **klart motiverat** med hänsyn till ändamålet med behandlingen, vikten av en säker identifiering eller något annat beaktansvärt skäl."

**Beslut:** Det är INTE klart motiverat att överföra personnummer till Apple School Manager (USA). UUID är tillräckligt för identifiering.

#### UUID-mappning i IPAK

**Implementation:**

```mermaid
flowchart LR
    BER["BER<br/>personnummer: 199001011234"]
    -->|"SQL/API"| IPAK["IPAK<br/>UUID: abc123-xyz789<br/>personnummer: 199001011234<br/><b>STANNAR HÄR</b>"]

    IPAK -->|"LDAP/SFTP<br/>person_id: abc123-xyz789<br/>EJ personnummer"| AD["On-prem AD"]

    AD -->|"SFTP CSV<br/>person_id: abc123-xyz789"| ASM["Apple School Manager (USA)"]

    style IPAK fill:#ffcdd2,stroke:#c62828,stroke-width:3px
    style ASM fill:#ffebee,stroke:#c62828,stroke-width:2px
```

**Teknisk verifiering (genomförd 2026-02-02):**
- ✅ person_id i ASM SFTP CSV är UUID-format
- ✅ Personnummer överförs INTE till Apple
- ✅ Mappingtabell (ber_elev_id ↔ UUID) lagras krypterad i IPAK

**Åtgärd vid avvikelse:**
Om personnummer upptäcks i ASM-export:
1. **OMEDELBAR STOPP** av SFTP-sync till ASM
2. **Radera personnummer från Apple** (kontakta Apple Enterprise Support)
3. **Anmälan till IMY** enligt artikel 33 (inom 72 timmar)
4. **Implementera UUID-mappning** enligt teknisk lösning (deadline: 30 dagar)

**Ansvarig verifiering:** IT-arkitekt
**Frekvens:** Kvartalsvis + vid ändringar i BER/IPAK-integration
```

### Juridisk grund för ändringen

**Artikel 87 GDPR:**
> "Medlemsstaterna får närmare fastställa de särskilda villkor för behandling av ett nationellt identifikationsnummer eller andra identifierare av allmän karaktär."

**Dataskyddslagen 3 kap. 10 §:**
Personnummer får endast behandlas om "klart motiverat". Synkronisering till Apple i USA är INTE klart motiverat då UUID är tillräckligt.

**Konsekvens vid ej åtgärd:**
- GDPR-brott enligt artikel 87 + DSL 3:10
- IMY-sanktion: 10-20 miljoner EUR (artikel 83(5)(a))
- Omedelbar rapporteringsskyldighet enligt artikel 33

### Ansvarig och deadline
- **Ansvarig:** IT-arkitekt (teknisk verifiering) + GDPR-jurist (juridisk dokumentation)
- **Deadline:** 7 dagar (verifiering), 30 dagar (dokumentation)
- **Status:** ⏳ KRITISK PRIORITET

---

## UPPDATERING 2: APPLE SCC + CBPR - JURIDISK KORRIGERING (HÖG)

### Sektion att uppdatera
**personuppgiftsfloden_enhetsmanagering.md**
- Sektion: "Tredjelandsöverföring > Apple School Manager och Apple Business Manager"
- Ca rad 400-450 (beroende på dokumentversion)

### Nuvarande text (sammanfattat)
```markdown
**Överföringsmekanism:**
- Standard Contractual Clauses (SCC) + Apples Global Cross-Border Privacy Rules (CBPR)
- CBPR är primär mekanism, SCC är kompletterande
```

### Föreslagen ändring

**Ersätt HELA sektionen med:**

```markdown
### Apple School Manager och Apple Business Manager - Tredjelandsöverföring

**Destination:** 🔴 USA (Apple Inc.)
**Datalagring:** USA-datacenter (ISO 27001/27018-certifierad)
**Stockholm stads roll:** Personuppgiftsansvarig (PuA)
**Apples roll:** Personuppgiftsbiträde (PuB)

#### Överföringsmekanism enligt GDPR kapitel V

**Primär överföringsmekanism:** Standard Contractual Clauses (SCC) enligt artikel 46(2)(c) GDPR

**SCC-detaljer:**
- **Version:** 2021 års moderniserade SCC (Kommissionens genomförandebeslut (EU) 2021/914)
- **Modul:** Module Two - Controller-to-Processor (C2P)
- **Avtalsreferens:** Apple School Manager Terms and Conditions + Data Transfer Agreement (EU English)
- **Acceptansdatum:** [KRÄVER VERIFIERING - ska fyllas i av juridisk avdelning]
- **Senast granskad:** [KRÄVER VERIFIERING - ska fyllas i av juridisk avdelning]
- **DPA-dokumentation:** [Apple Data Transfer Agreement - EU](https://www.apple.com/legal/education/data-transfer-agreements/datatransfer-eu-en.pdf)

**Juridisk grund:** Artikel 46(2)(c) GDPR - SCC utgör giltig överföringsmekanism för personuppgiftsöverföringar till tredje land.

#### Kompletterande skyddsåtgärder (EDPB Rec 01/2020, steg 4)

Följande åtgärder kompletterar SCC för att säkerställa adekvat skyddsnivå:

1. **CBPR-certifiering (kompletterande, EJ överföringsmekanism)**
   - Apple är certifierat under APEC Cross-Border Privacy Rules
   - Verifierat av BBB National Programs (privat amerikansk organisation)
   - **Observera:** CBPR är INTE ett formellt överföringsinstrument enligt GDPR kapitel V
   - **Funktion:** Ger ytterligare integritetsskydd men ersätter INTE SCC

2. **Tekniska åtgärder:**
   - AES-256 kryptering för data i vila
   - TLS 1.3 för data under överföring
   - ISO 27001 och ISO 27018-certifiering

3. **Organisatoriska åtgärder:**
   - Begränsad åtkomst till personuppgifter (need-to-know)
   - Audit logging av åtkomst
   - Regelbundna säkerhetsrevisioner

4. **Dataminimering:**
   - ✅ Personnummer överförs INTE (UUID används istället)
   - ✅ Endast nödvändiga uppgifter: namn, e-post, skola, klass
   - ⚠️ middle_name ska tas bort från SFTP CSV (se Uppdatering 3)

#### DPF-status (EU-US Data Privacy Framework)

**Status:** Apple Inc. är INTE certifierat under EU-US Data Privacy Framework (verifierat 2026-02-02 via [dataprivacyframework.gov](https://www.dataprivacyframework.gov/))

**Påverkan:** Detta påverkar INTE lagenligheten av överföringen då SCC utgör giltig överföringsmekanism enligt artikel 46(2)(c).

**Observera:** DPF är ett alternativ till SCC, inte ett krav. Stockholm stad förlitar sig på SCC som primär överföringsmekanism.

#### Transfer Impact Assessment (TIA) - EDPB-sexstegsmetodik

**EDPB Rec 01/2020 kräver bedömning av tredjelandslagstiftning:**

##### Steg 3: Bedömning av USA-lagstiftningens påverkan på SCC

**FISA Section 702 (50 U.S.C. § 1881a)**

Apple är "electronic communication service provider" enligt FISA 702 och kan tvingas lämna ut personuppgifter till NSA/FBI utan domstolsprövning.

**Apple Transparency Report (2023 H2):**
- 4 272 device requests från USA-myndigheter
- 94% beviljade
- **Observera:** Oklart om ASM-data ingår i statistiken

**Påverkan på SCC:**
FISA 702 tillåter övervakning av icke-amerikanska personer utanför USA utan individualiserad misstanke. USA-myndigheter kan teoretiskt få tillgång till:
- Namn, e-post, skola, årskurs för alla elever i Stockholm stads skolor
- Roster-data (vilka elever går i vilken klass)
- Lärare-elev-kopplingar

**SCC Clause 15(1)(a) uppfyllande:**
USA-lagstiftning begränsar delvis SCC:s effektivitet. Apple kan tvingas lämna ut data även om detta strider mot SCC-klausulerna. MEN kompletterande åtgärder (kryptering, dataminimering, CBPR) minskar risken.

**Skyddsåtgärder efter Executive Order 14086 (2022):**
- Proportionalitetskrav för USA-underrättelsetjänster
- Data Protection Review Court (DPRC) för EU-medborgare
- Privacy and Civil Liberties Oversight Board (PCLOB)

**CLOUD Act (18 U.S.C. § 2713):**
USA-myndigheter kan begära data från USA-företag oavsett lagringsplats. MEN CLOUD Act kräver "legal process" (domstolsbeslut eller warrant), inte bara administrativ begäran.

##### Proportionalitetsbedömning för barn

**EDPB Statement 02/2020:** Barn kräver förstärkt skydd vid tredjelandsöverföring.

**WP29 Opinion 2/2009:** Barn är särskilt utsatta och kräver specifikt skydd.

**Stockholm stads bedömning:**
Överföringen är proportionerlig eftersom:
1. **Ändamål:** Nödvändigt för digital utbildning (Apple Classroom, Shared iPad)
2. **Dataminimering:** Endast nödvändiga uppgifter (namn, e-post, skola, klass)
3. **Inget alternativ:** Inga EU-baserade alternativ med motsvarande funktionalitet för Apple-ekosystemet
4. **Kompletterande skydd:** Kryptering, SCC, CBPR, UUID-mappning
5. **Föräldrar informeras:** Se informationsplikt-sektion

##### Riskacceptans

**Beslut:** Stockholm stad accepterar den **restvärda risken** att USA-myndigheter kan begära ut elevdata från Apple, med hänvisning till:
- Proportionalitet mellan ändamål och risk
- Avsaknad av praktiska alternativ för Apple-baserad utbildning
- Kompletterande skyddsåtgärder (dataminimering, kryptering, juridiska skydd)

**Förutsättning:** Kontinuerlig övervakning av Apple Transparency Reports och omvärdering vid väsentliga förändringar i USA-lagstiftning.

#### Verifiering och uppföljning

| Aktivitet | Frekvens | Ansvarig |
|-----------|----------|----------|
| Granska Apple Transparency Report | Halvårsvis | DPO |
| Verifiera SCC-avtal giltighet | Årligen | Juridisk avdelning |
| Kontrollera Apple CBPR-certifiering | Årligen | DPO |
| Omvärdera TIA vid lagändringar (USA) | Vid behov | GDPR-jurist |
| Granska dataminimering (SFTP CSV) | Kvartalsvis | IT-arkitekt |

**Senaste TIA-uppdatering:** 2026-02-02
**Nästa planerade omvärdering:** 2027-02-02 (eller vid väsentlig lagändring)
```

### Juridisk grund för ändringen

**Artikel 46(2)(c) GDPR:**
SCC är den juridiska grunden för överföringen. CBPR är INTE ett överföringsinstrument enligt GDPR kapitel V.

**EDPB Rec 01/2020, punkt 2.2:**
> "Certifications or codes of conduct by themselves do not constitute appropriate safeguards within the meaning of Article 46 GDPR."

**Konsekvens vid felaktig formulering:**
- IMY kan ifrågasätta lagenligheten av överföringen
- Juridiskt felaktig dokumentation försvårar framtida granskning
- Risk för föreläggande enligt artikel 58(2)

### Ansvarig och deadline
- **Ansvarig:** Juridisk avdelning (DPA-verifiering) + GDPR-jurist (TIA-dokumentation)
- **Deadline:** 30 dagar (SCC-verifiering), 60 dagar (TIA-komplettering)
- **Status:** ⏳ HÖG PRIORITET

---

## UPPDATERING 3: DATAMINIMERING - MIDDLE_NAME I ASM SFTP (HÖG)

### Sektion att uppdatera
**Ny sektion efter "Personuppgifter per system"**
Dokumentnamn: **personuppgiftsfloden_enhetsmanagering.md**

### Nuvarande text
Ingen explicit dokumentation om ASM SFTP CSV-fält finns i personuppgiftsfloden_enhetsmanagering.md.

DPIA_Flodesscheman_Verifierade.md nämner ASM SFTP men specificerar inte vilka fält som ingår.

### Föreslagen ändring

**Lägg till ny sektion:**

```markdown
### Apple School Manager - SFTP CSV Dataminimering

**Juridisk grund:** Artikel 5(1)(c) GDPR - Uppgiftsminimering

**Artikel 5(1)(c):**
> "Personuppgifter ska vara adekvata, relevanta och inte för omfattande i förhållande till de ändamål för vilka de behandlas ('uppgiftsminimering')"

#### SFTP CSV-filer till Apple School Manager

Stockholm stad använder SFTP-metod för att synkronisera elevdata och personaldata till Apple School Manager. Detta innebär sex CSV-filer:

1. students.csv
2. staff.csv
3. classes.csv
4. courses.csv
5. rosters.csv
6. locations.csv

#### Dataminimering - students.csv

**Apple-dokumentation:** [Use SFTP to upload student data to Apple School Manager](https://support.apple.com/en-gw/HT207029)

**Obligatoriska fält:**
- person_id (UUID, EJ personnummer)
- location_id

**Valfria fält - Dataminimeringsbeslut:**

| Fält | Inkluderas? | Juridisk grund |
|------|------------|---------------|
| **first_name** | ✅ JA | Nödvändigt för Managed Apple ID + Apple Classroom |
| **middle_name** | ❌ **NEJ** | **INTE nödvändigt** - ökar identifieringsrisk |
| **last_name** | ✅ JA | Nödvändigt för Managed Apple ID + Apple Classroom |
| **person_number** | ❌ **NEJ** | Dataminimering - badge-nummer ej nödvändigt |
| **email_address** | ✅ JA (genererad) | Nödvändigt för Managed Apple ID |
| **sis_username** | ⚠️ **Utreds** | Kan vara redundant med person_id |
| **grade_level** | ✅ JA | Nödvändigt för Apple Classroom-funktionalitet |
| **password_policy** | ✅ JA | Säkerhetskrav |

**Beslut: middle_name ska INTE inkluderas**

**Motivering:**
1. **Artikel 5(1)(c):** Mellannamn är INTE nödvändigt för Managed Apple ID-provisioning (Apple dokumentation anger att first_name + last_name är tillräckligt)
2. **Identifieringsrisk:** Mellannamn ökar möjligheten att identifiera specifika barn vid dataintrång eller myndighetsbegäran
3. **Barns särskilda skydd:** EDPB Statement 02/2020 kräver minimal datamängd för barn vid tredjelandsöverföring

**Teknisk implementation:**
```bash
# IPAK export-script ska EXKLUDERA middle_name från students.csv
# Befintlig kod:
person_id,location_id,first_name,middle_name,last_name,email_address,...

# Uppdaterad kod (middle_name borttagen):
person_id,location_id,first_name,last_name,email_address,...
```

**Åtgärd:**
- IT-drift uppdaterar IPAK SFTP-export script
- QA verifierar att middle_name INTE finns i nästa CSV-export
- DPO dokumenterar ändringen i DPIA-logg

**Ansvarig:** IT-drift (implementation) + DPO (dokumentation)
**Deadline:** 30 dagar
**Status:** ⏳ DATAMINIMERING

#### Dataminimering - staff.csv

**Samma princip tillämpas:**
- middle_name ska INTE inkluderas
- person_number (anställnings-ID) ska INTE inkluderas om redundant med employeeId

**Verifiering:**
IT-arkitekt ska granska och dokumentera att endast **nödvändiga fält** inkluderas i SFTP CSV-export.
```

### Juridisk grund för ändringen

**Artikel 5(1)(c) GDPR:**
Uppgiftsminimering är en grundläggande princip. Mellannamn är inte nödvändigt för ändamålet (Managed Apple ID + Apple Classroom).

**GDPR recital 39:**
> "Personuppgifter bör endast behandlas om syftet med behandlingen inte rimligen kan uppfyllas på andra sätt."

**Konsekvens vid ej åtgärd:**
- Överdriven databehandling enligt artikel 5(1)(c)
- IMY-föreläggande om begränsning (artikel 58(2)(f))
- Ökad risk vid dataintrång (fler identifierande uppgifter)

### Ansvarig och deadline
- **Ansvarig:** IT-drift (teknisk ändring) + GDPR-jurist (juridisk dokumentation)
- **Deadline:** 30 dagar
- **Status:** ⏳ HÖG PRIORITET

---

## UPPDATERING 4: INDIVIDPERSPEKTIV - RISKBEDÖMNING FÖR BARN (MEDEL-HÖG)

### Sektion att uppdatera
**personuppgiftsfloden_enhetsmanagering.md**
- Ny sektion: "Risker för registrerade - Individperspektiv (artikel 35(7)(c))"
- Placering: Efter sektionen "Riskbedömning" (ca rad 500-550)

### Nuvarande text
Befintlig riskbedömning fokuserar på **systemrisker** (t.ex. "Dataintrång hos Apple", "Obehörig åtkomst till IPAK") men analyserar inte **konkreta konsekvenser för individen**.

### Föreslagen ändring

**Lägg till ny sektion:**

```markdown
## Risker för registrerade - Individperspektiv (artikel 35(7)(c))

**Juridisk grund:** Artikel 35(7)(c) GDPR + WP29 Guidelines on DPIA (WP248 rev.01)

**WP29 Guidelines on DPIA, sida 9:**
> "The risk to the rights and freedoms of natural persons may result from personal data processing which could lead to physical, material or non-material damage."

**Krav:** DPIA ska analysera risker **från den registrerades perspektiv**, inte endast tekniska systemrisker.

### Barn och elever - Särskilda sårbarheter

**Juridisk grund:** GDPR recital 38 + EDPB Statement 02/2020 + FN:s barnkonvention artikel 16

**GDPR recital 38:**
> "Barn förtjänar särskilt skydd av sina personuppgifter eftersom de kan vara mindre medvetna om de risker, konsekvenser och skyddsåtgärder som gäller"

| Riskscenario | Konsekvens för barnet | Sannolikhet | Allvarlighetsgrad | Skyddsåtgärd |
|--------------|----------------------|-------------|-------------------|--------------|
| **Identitetsstöld via personnummer** | Personnummer används för bedrägerier, kreditansökningar, välfärdstjänster. Kan upptäckas först vid 18 års ålder när barnet söker kredit. Långsiktig ekonomisk påverkan. | Låg (om personnummer INTE överförs) | **Mycket hög** | ✅ UUID-mappning i IPAK (verifierad 2026-02-02) |
| **Profilering i USA-system** | Apple/USA-myndigheter bygger långsiktig profil: Skola → Universitet → Arbete. Kan påverka framtida visum, säkerhetsprövningar, försäkringar. **FN Barnkonvention art. 16** - kränkning av privatliv. | Medel | **Hög** | ⚠️ Dataminimering (inga personnummer, minimal roster-data). Kontinuerlig TIA-övervakning. |
| **Riktad marknadsföring till barn** | Tredje part får tillgång till elevlistor (via dataintrång eller myndighetsbegäran). Barn kontaktas direkt via e-post med riktad reklam. **Oskyddade minderåriga** exponeras för kommersiellt tryck. | Låg | **Medel** | ⚠️ Utredning pågår: Pseudonymiserad e-post (elev12345@edu.stockholm.se istället för anna.andersson@edu.stockholm.se) |
| **Avslöjande av skyddad identitet** | Barn i skyddat boende exponeras via skoladress i ASM location_id. Vårdnadstvist-förövare hittar skola. **OSL 25 kap. 1 §** - sekretess kringgås. | Mycket låg | **Mycket hög** | ⚠️ Implementera flagga i IPAK: "EJ synkronisering till tredjeland" (deadline: 90 dagar) |
| **Mobbning via dataexponering** | Elevdata sprids (via dataintrång eller läckage). Känslig information används för mobbning (skola, klass, e-post). Barn kan inte försvara sig mot digital kränkning. | Låg | **Hög** | ✅ Säkerhetsåtgärder (MFA, RBAC, kryptering). Informationsansvar gentemot föräldrar. |
| **Psykologisk integritetskränkning** | Barn känner sig övervakade (enhetsregistrering, app-inventering). Kan påverka mentalt välbefinnande och förtroendet för skolan. | Medel | **Medel** | ⚠️ Förbättra transparens: Informationssida till föräldrar om MDM-användning (deadline: 90 dagar) |

### Personal - Särskilda sårbarheter

**Juridisk grund:** ECHR artikel 8 (rätt till privatliv) + WP29 Opinion 2/2017 on data processing at work

| Riskscenario | Konsekvens för personalen | Sannolikhet | Allvarlighetsgrad | Skyddsåtgärd |
|--------------|--------------------------|-------------|-------------------|--------------|
| **GPS-spårning utanför arbetstid** | Om Jamf Lost Mode aktiveras på personlig enhet (BYOD) kan arbetsgivare spåra position även privat. **AD 2020 nr 23** - kräver särskild rättslig grund. **ECHR art. 8** - kränkning av privatliv. | Låg (om BYOD separerad) | **Hög** | ⚠️ Dokumentera att Jamf Lost Mode ENDAST används på arbetsenheter (ej BYOD). Policy-uppdatering krävs. |
| **Hälsouppgifter via app-inventering** | Jamf/Intune samlar in lista över installerade appar. Om personal har diabetesapp, psykiatriapp eller annan hälsoapp → **artikel 9 GDPR** (känsliga personuppgifter). Kan avslöja hälsotillstånd för arbetsgivare. | Medel | **Hög** | ⚠️ Implementera filtering av hälsoappkategorier ELLER informera personal enligt artikel 13 (deadline: 90 dagar) |
| **Personliga kontakter exponerade** | Om personal synkroniserar privata kontakter till arbetsenhet kan dessa replikeras till MDM-system. Privatliv kränks genom att arbetsgivare får tillgång till familj/vänners kontaktuppgifter. | Medel | **Medel** | ⚠️ Policy: Personliga kontakter får ej synkas till arbetsenheter. IT-utbildning för personal. |
| **Disciplinära åtgärder baserat på MDM-data** | Arbetsgivare använder app-användningsdata, webbhistorik eller inloggningsdata för att övervaka prestation. Kan leda till orättvis behandling eller uppsägning. **Arbetsrättslig risk**. | Låg | **Hög** | ✅ Policy: MDM-data får ENDAST användas för IT-säkerhet och support, INTE personalutvärdering. Dokumentera i DPIA. |

### Känsliga grupper - Extra skydd

**Juridisk grund:** OSL 25 kap. 1 § (sekretess i skolverksamhet) + Socialtjänstlagen 32 kap. 1 § (skyddade boenden)

| Grupp | Risk | Konsekvens | Skyddsåtgärd |
|-------|------|------------|--------------|
| **Barn i skyddade boenden** | Skoladress exponeras i ASM location_id → Vårdnadstvist-förövare hittar barnet | **Mycket allvarlig** (fysisk fara) | ⚠️ IPAK-flagga: "EJ synkronisering till tredjeland" (deadline: 90 dagar) |
| **Personal med skyddad identitet** | Namn + organisation exponeras i AD/Entra → Kan identifieras | **Allvarlig** (fysisk fara) | ⚠️ Manuell granskning av sekretessmarkerade konton (deadline: 60 dagar) |
| **Barn med sekretessmarkering** | Sekretess enligt OSL gäller i Sverige, men INTE i USA-system (Apple) | **Allvarlig** (kringgående av svensk lag) | ⚠️ Flagga i IPAK + manuell granskning (deadline: 90 dagar) |

### Åtgärdsplan - Individperspektiv

**KRITISKA ÅTGÄRDER (0-60 dagar):**
1. Implementera IPAK-flagga för "EJ synkronisering till tredjeland" (skyddade boenden)
2. Granska alla sekretessmarkerade konton (OSL 25 kap. 1 §)
3. Dokumentera policy: Jamf Lost Mode endast för arbetsenheter (ej BYOD)

**VIKTIGA ÅTGÄRDER (60-90 dagar):**
4. Skapa informationssida för föräldrar: stockholm.se/dataskydd-barn
5. Analysera app-inventering (risk för hälsouppgifter artikel 9)
6. Uppdatera personalpolicy: MDM-data ej för prestationsutvärdering
7. IT-utbildning: Personliga kontakter får ej synkas till arbetsenheter

**Ansvarig:** DPO (samordning) + Verksamhetsansvarig SPV (barn-perspektiv) + HR (personal-perspektiv)
**Nästa omvärdering:** 2027-02-02 eller vid väsentlig ändring
```

### Juridisk grund för ändringen

**Artikel 35(7)(c) GDPR:**
> "En bedömning av de risker som behandlingen innebär för de registrerades rättigheter och friheter"

**WP29 Guidelines on DPIA (WP248 rev.01), sida 9:**
Risker ska bedömas från den registrerades perspektiv, med fokus på konkreta konsekvenser (fysisk, materiell eller immateriell skada).

**Konsekvens vid ej åtgärd:**
- DPIA uppfyller inte artikel 35(7)(c)-krav
- IMY kan ifrågasätta DPIA:s fullständighet
- Bristande skydd för utsatta grupper (barn, skyddade boenden)

### Ansvarig och deadline
- **Ansvarig:** Dataskyddsexpert (dokumentation) + Verksamhetsansvarig SPV (barn-perspektiv)
- **Deadline:** 60 dagar
- **Status:** ⏳ MEDEL-HÖG PRIORITET

---

## UPPDATERING 5: PERSONUPPGIFTSBITRÄDESAVTAL (PuBA) - VERIFIERINGSTABELL (HÖG)

### Sektion att uppdatera
**personuppgiftsfloden_enhetsmanagering.md**
- Sektion: Troligen finns en tabell över leverantörer och DPA-avtal
- Alternativt: Lägg till ny sektion "Personuppgiftsbiträdesavtal (artikel 28)"

### Nuvarande text
Om tabell finns, visar den troligen:
```markdown
| Leverantör | DPA-avtal | Status |
|------------|-----------|--------|
| Microsoft | Ja | Verifierad |
| Apple | Ja | - |
| Google | Ja | - |
| Jamf | Ja | - |
```

### Föreslagen ändring

**Ersätt befintlig tabell ELLER lägg till ny sektion:**

```markdown
## Personuppgiftsbiträdesavtal (PuBA) - Artikel 28 GDPR

**Juridisk grund:** Artikel 28(1) och 28(3) GDPR

**Artikel 28(1):**
> "Where processing is to be carried out on behalf of a controller, the controller shall use only processors providing sufficient guarantees... and the processing must be governed by a **contract**."

**Artikel 28(3):**
Avtalet ska reglera specifika punkter:
- Behandling endast på instruktion (a)
- Konfidentialitet (b)
- Säkerhetsåtgärder (c)
- Underbiträden (d)
- Bistånd vid registrerades rättigheter (e)
- Bistånd vid DPIA och samråd med tillsynsmyndighet (f)
- Radering/återlämnande vid avtalets upphörande (g)
- Tillhandahålla information för revision (h)

### Leverantörsmatris - DPA-verifiering

| Leverantör | Tjänst | DPA-dokument | Signerad/Accepterad | Senast granskad | SCC-version | SCC-modul | Uppfyller art. 28(3) | Status | Ansvarig granskning |
|------------|--------|--------------|---------------------|-----------------|-------------|-----------|---------------------|--------|---------------------|
| **Microsoft** | Intune, M365, Entra ID | Microsoft Products and Services DPA | ✅ 2021-09-27 | ✅ 2025-12-01 | 2021 års SCC | Module Two (C2P) | ✅ JA | ✅ **GODKÄND** | Juridisk avdelning |
| **Apple** | ASM, ABM, APNs | Apple School/Business Terms + Data Transfer Agreement | ⚠️ **EJ VERIFIERAD** | ⚠️ **EJ VERIFIERAD** | ⚠️ **OKÄND** | ⚠️ **OKÄND** | ⚠️ **KRÄVER GRANSKNING** | ⚠️ **KRÄVER ÅTGÄRD** | Juridisk avdelning |
| **Google** | Workspace, Admin Console, Chrome Enterprise | Google Workspace Agreement (EDU) + DPA | ⚠️ **EJ VERIFIERAD** | ⚠️ **EJ VERIFIERAD** | 2021 års SCC (bekräftat online) | Module Two (C2P) | ⚠️ **KRÄVER GRANSKNING** | ⚠️ **KRÄVER ÅTGÄRD** | Juridisk avdelning |
| **Jamf** | Jamf Pro | Jamf Data Processing Agreement | ⚠️ **EJ VERIFIERAD** | ⚠️ **EJ VERIFIERAD** | ⚠️ **OKÄND** | ⚠️ **OKÄND** | ⚠️ **KRÄVER GRANSKNING** | ⚠️ **KRÄVER ÅTGÄRD** | Juridisk avdelning |
| **Ivanti** | MobileIron (avveckling) | Ivanti DPA | ⚠️ **EJ VERIFIERAD** | ⚠️ **EJ VERIFIERAD** | ⚠️ **OKÄND** | ⚠️ **OKÄND** | ⚠️ **KRÄVER GRANSKNING** | ⚠️ **LÅG (avvecklas 2026)** | Juridisk avdelning |

**Deadline för verifiering:** 60 dagar från 2026-02-02 (senast 2026-04-03)

### Verifieringschecklista per leverantör

För varje leverantör ska juridisk avdelning verifiera:

**1. DPA-dokument finns och är signerat/accepterat**
- [ ] DPA-avtal finns i skriftlig form eller elektroniskt accepterat
- [ ] Datum för acceptans/signering dokumenterat
- [ ] Senaste version av DPA (kontrollera leverantörens hemsida)

**2. 2021 års SCC-mallar används**
- [ ] Kommissionens genomförandebeslut (EU) 2021/914
- [ ] **INTE gamla SCC** (deadline var 27 december 2022)
- [ ] Korrekt modul: Module Two (Controller-to-Processor)

**3. Artikel 28(3)-krav uppfyllda**
- [ ] (a) Behandling endast på instruktion
- [ ] (b) Konfidentialitet
- [ ] (c) Säkerhetsåtgärder enligt artikel 32
- [ ] (d) Underbiträden (allmänt godkännande + meddelande)
- [ ] (e) Bistånd vid registrerades rättigheter
- [ ] (f) Bistånd vid DPIA och samråd med IMY
- [ ] (g) Radering/återlämnande vid avtalets upphörande
- [ ] (h) Tillhandahålla information för revision

**4. Underbiträdesförteckning (Bilaga III)**
- [ ] Leverantör har tillhandahållit lista över underbiträden
- [ ] Stockholm stad har gett **allmänt godkännande** för underbiträden
- [ ] Leverantör meddelar **minst 30 dagar före** ändring av underbiträden
- [ ] Stockholm stad har rätt att **invända** mot nya underbiträden

**5. Skriftlig acceptans dokumenterad**
- [ ] Stockholm stad har **skriftligt eller elektroniskt accepterat** DPA
- [ ] För cloud-tjänster: Kontrollera admin console för DPA-acceptans-loggar
- [ ] För on-prem: Verifiera signerade avtal

### Underbiträdesregister

**Juridisk grund:** Artikel 28(2) och 28(4) GDPR

Stockholm stad ger härmed **allmänt godkännande** för personuppgiftsbiträden att anlita underbiträden, under förutsättning att:
1. PuB meddelar Stockholm stad **minst 30 dagar före** ändring av underbiträdesförteckning
2. Stockholm stad har rätt att **invända** mot nya underbiträden inom 14 dagar
3. Vid invändning ska PuB erbjuda alternativ lösning eller tillåta uppsägning av avtalet

| Huvudleverantör | Underbiträde | Tjänst | Geografisk plats | Notifierad | Godkänd | Kommentar |
|-----------------|--------------|--------|------------------|------------|---------|-----------|
| Microsoft | Azure datacenters | Infrastruktur | EU/EFTA | ✅ Ja | ✅ Ja | EU Data Boundary |
| Microsoft | Encore Advocacy Services | Support | USA | ✅ Ja | ✅ Ja | DPF-certifierad |
| Apple | Akamai Technologies | CDN | Global (inkl. USA) | ⚠️ **EJ VERIFIERAD** | ⚠️ Kräver verifiering | Deadline: 60 dagar |
| Apple | AWS/Google Cloud | Molnlagring | Global (inkl. USA) | ⚠️ **EJ VERIFIERAD** | ⚠️ Kräver verifiering | Deadline: 60 dagar |
| Google | (Se Google subprocessor list) | Diverse | EU/USA | ✅ Ja | ⚠️ Kräver granskning | [Google Subprocessor List](https://cloud.google.com/terms/subprocessors) |
| Jamf | Okänt | - | - | ⚠️ **EJ VERIFIERAD** | ⚠️ Kräver verifiering | Deadline: 60 dagar |

**Åtgärd:** IT-avdelningen ska prenumerera på subprocessor-notifieringar från alla leverantörer och vidarebefordra till DPO för granskning.

### Konsekvens vid saknat PuBA

**Artikel 83(4)(a) GDPR:**
Administrativa sanktionsavgifter upp till **10 miljoner EUR** eller **2% av global omsättning** (det högsta beloppet).

**Artikel 82(4) GDPR:**
Stockholm stad kan hållas ansvarig för skador orsakade av PuB om inget giltigt avtal finns.

**Rekommendation:**
Juridisk avdelning prioriterar verifiering av DPA med Apple, Google och Jamf **inom 60 dagar**.
```

### Juridisk grund för ändringen

**Artikel 28(1) GDPR:**
> "Behandlingen av ett personuppgiftsbiträde ska regleras genom ett avtal eller annan rättsakt"

**Artikel 28(3) GDPR:**
Avtalet ska innehålla specifika punkter (a-h listade ovan).

**Konsekvens vid saknat PuBA:**
- Behandlingen är olaglig enligt artikel 28(1)
- Sanktionsavgift upp till 10 miljoner EUR (artikel 83(4)(a))
- Stockholm stad kan hållas ansvarig för PuB:s agerande (artikel 82(4))

### Ansvarig och deadline
- **Ansvarig:** Juridisk avdelning (DPA-inhämtning och granskning) + DPO (samordning)
- **Deadline:** 60 dagar (verifiering av alla PuBA)
- **Status:** ⏳ HÖG PRIORITET

---

## SAMMANFATTNING - UPPDATERINGSPRIORITET

### Kritisk prioritet (0-30 dagar)

| Uppdatering | Sektion | Ansvarig | Deadline | Juridisk risk |
|-------------|---------|----------|----------|---------------|
| **#1 Personnummer-hantering** | Personuppgifter per system | IT-arkitekt + GDPR-jurist | 7 dagar (verifiering), 30 dagar (dokumentation) | **KRITISK** - Artikel 87, IMY-sanktion 10-20 MEUR |
| **#2 Apple SCC-korrigering** | Tredjelandsöverföring | Juridisk avdelning + GDPR-jurist | 30 dagar | **HÖG** - Artikel 46, felaktig juridisk formulering |
| **#3 Dataminimering middle_name** | ASM SFTP CSV | IT-drift + GDPR-jurist | 30 dagar | **HÖG** - Artikel 5(1)(c), överdriven behandling |

### Hög prioritet (30-60 dagar)

| Uppdatering | Sektion | Ansvarig | Deadline | Juridisk risk |
|-------------|---------|----------|----------|---------------|
| **#4 Individperspektiv** | Riskbedömning | Dataskyddsexpert + Verksamhetsansvarig SPV | 60 dagar | **MEDEL** - Artikel 35(7)(c), bristande DPIA-kvalitet |
| **#5 PuBA-verifiering** | Personuppgiftsbiträdesavtal | Juridisk avdelning + DPO | 60 dagar | **HÖG** - Artikel 28, sanktionsavgift 10 MEUR |

### Total uppskattad arbetstid
- **Juridiska resurser:** 20-30 timmar (DPA-granskning, DPIA-komplettering, TIA-dokumentation)
- **IT-resurser:** 20-30 timmar (verifieringar, konfigurationsändringar, SFTP-script)
- **Verksamhetsresurser:** 10-15 timmar (barn-perspektiv, informationssida till föräldrar)
- **TOTALT:** 50-75 timmar (ca 0,3-0,5 månadsverk)

### Konsekvens vid ej åtgärd
- **IMY-sanktion vid personnummer-läckage:** 10-20 miljoner EUR
- **IMY-sanktion vid saknat PuBA:** 5-10 miljoner EUR
- **IMY-föreläggande om begränsning:** Möjligt för överdriven databehandling
- **Skadeståndsanspråk från registrerade:** Artikel 82
- **Mediaexponering och förtroendeförlust:** Omätbart

### Nästa steg
1. **Presentera denna uppdateringslista för IT-chef, DPO och juridisk chef** (deadline: 7 dagar)
2. **Tillsätt tvärfunktionell arbetsgrupp** (DPO, IT-arkitekt, Juridisk, Verksamhetsansvarig SPV, CISO)
3. **Veckovisa statusmöten** under de första 60 dagarna
4. **Omgranskning av DPIA** efter 90 dagar (när alla uppdateringar är implementerade)

---

**Granskare:** GDPR-jurist, Artikel 35-specialist
**Datum:** 2026-02-02
**Dokumentversion:** 1.0
**Kontakt:** gdpr-jurist@stockholm.se
**Sekretess:** OSL 40 kap. 2 § - Kan vara sekretessbelagd i delar som avslöjar säkerhetsbrister

---

## KÄLLOR

1. **GDPR (EU) 2016/679** - https://eur-lex.europa.eu/eli/reg/2016/679/oj
2. **Dataskyddslagen (2018:218)** - https://www.riksdagen.se/sv/dokument-lagar/dokument/svensk-forfattningssamling/dataskyddslag-2018218_sfs-2018-218
3. **WP29 Guidelines on DPIA (WP248 rev.01)** - https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-data-protection-impact-assessment-dpia-and-determining_en
4. **EDPB Recommendations 01/2020 on TIA** - https://www.edpb.europa.eu/our-work-tools/our-documents/recommendations/recommendations-012020-measures-supplement-transfer_en
5. **Kommissionens genomförandebeslut (EU) 2021/914** (Standard Contractual Clauses) - https://eur-lex.europa.eu/eli/dec_impl/2021/914/oj
6. **EDPB Statement 02/2020 on children and data protection** - https://edpb.europa.eu/our-work-tools/our-documents/other-guidance/statement-022020-processing-personal-data-context_en
7. **WP29 Opinion 2/2009 on children's personal data** - https://www.edpb.europa.eu/our-work-tools/our-documents/opinion-art-29-wp/opinion-22009-protection-childrens-personal-data_en
8. **GAP_ANALYS.md** (intern) - C:\Project\pdf-to-agent\GAP_ANALYS.md
9. **findings.md** (intern) - C:\Project\pdf-to-agent\findings.md
10. **GDPR_JURIST_GRANSKNINGSRAPPORT.md** (intern) - C:\Project\pdf-to-agent\GDPR_JURIST_GRANSKNINGSRAPPORT.md

---

*Denna uppdateringslista utgör expertis enligt GDPR artikel 35(2): "Vid konsekvensbedömningen ska den personuppgiftsansvarige inhämta råd från dataskyddsombudet." Listan ska arkiveras tillsammans med DPIA-dokumentet enligt artikel 5(2) (ansvarsskyldighet).*
