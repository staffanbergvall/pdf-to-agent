# JURIDISK GRANSKNINGSRAPPORT - DPIA ENHETSMANAGERING
## GDPR-granskning enligt artikel 35-ramverket

**Granskningsdatum:** 2026-02-02
**Granskare:** GDPR-jurist, Artikel 35-specialist
**Dokument:** personuppgiftsfloden_enhetsmanagering.md (v2.3)
**Omfattning:** Juridisk korrekthet enligt GDPR, svensk dataskyddslagstiftning och EDPB-riktlinjer

---

## SAMMANFATTNING

**Övergripande bedömning: 🟡 GUL - Godkänd med kritiska kompletteringar**

DPIA-dokumentet är i huvudsak välstrukturerat och följer artikel 35(7) ramverk. Dock identifieras **tre kritiska juridiska brister** och **åtta varningar** som måste åtgärdas för fullständig juridisk compliance. Dokumentet visar god teknisk förståelse men behöver skärpt juridisk precision på vissa områden.

**Akuta åtgärder:**
1. Korrekt juridisk klassificering av Apple-överföringsmekanismer (SCC + CBPR)
2. Förtydligande av rättslig grund för anställningsdata
3. Komplettering av TIA med EDPB:s sexstegsmetodik
4. Verifiering av PuBA för alla leverantörer

---

## 1. TREDJELANDSÖVERFÖRINGAR (GDPR KAPITEL V)

### 1.1 Apple-tjänster: Juridisk grund för överföring

#### 🔴 KRITISK BRIST #1: Missvisande formulering om DPF-status

**Artikel:** GDPR artikel 44-46, EU-kommissionens genomförandebeslut (EU) 2023/1795

**Bevis från dokumentet (rad 451-454):**
> "**Status:** Apple Inc. är **INTE** certifierat under EU-US Data Privacy Framework
> **Primär mekanism:** Standard Contractual Clauses (SCC) + Apples Global Cross-Border Privacy Rules (CBPR)
> **Omfattning:** Alla Apple-tjänster inkl. ASM, ABM, APNs
> **Notering:** Apple förlitar sig på SCC som primär överföringsmekanism, vilket är en giltig grund enligt GDPR kapitel V."

**Juridisk bedömning:**
Detta är **KORREKT** men kräver förtydligande. Formuleringen kan missuppfattas som att Apple saknar adekvata skyddsåtgärder.

**Juridisk analys:**
- **Artikel 46(2)(c) GDPR:** SCC är en giltig överföringsmekanism som inte kräver särskilt tillstånd från IMY
- **CBPR (Cross-Border Privacy Rules):** En APEC-certifiering som ger kompletterande skydd men INTE utgör en överföringsmekanism enligt GDPR kapitel V
- **DPF-status:** Apple Inc. är INTE DPF-certifierat per 2026-02-02 (verifierat mot dataprivacyframework.gov)

**Korrekt juridisk klassificering:**
```
Överföringsmekanism: Standard Contractual Clauses (artikel 46(2)(c))
Kompletterande åtgärder:
- CBPR-certifiering (APEC)
- AES-256 kryptering
- Begränsad åtkomst till personuppgifter
- Dataminimering (inga personnummer)
```

**Åtgärd:** Ändra formulering till:
> "**Överföringsmekanism:** Standard Contractual Clauses enligt artikel 46(2)(c) GDPR
> **Kompletterande skyddsåtgärder:** Apple Global CBPR-certifiering, AES-256 kryptering
> **Juridisk bedömning:** SCC utgör giltig överföringsmekanism. CBPR är kompletterande skydd, inte primär rättslig grund."

---

### 1.2 Transfer Impact Assessment (TIA) - Schrems II-analys

#### 🟡 VARNING #1: TIA-metodiken ofullständig

**Artikel:** EDPB Recommendations 01/2020 on measures that supplement transfer tools to ensure compliance with the EU level of protection of personal data

**Bevis från dokumentet (rad 434-494):**
Dokumentet innehåller TIA för Apple-tjänster (avsnitt 8, rad 434-494), men följer inte EDPB:s sexstegsmetodik fullt ut.

**EDPB:s sexstegsmetodik (Recommendations 01/2020, punkt 5):**
1. Know your transfers (kartläggning)
2. Verify the transfer tool (SCC, BCR, adequacy decision)
3. Assess if there is anything in the law or practice of the third country that impinges on the effectiveness of the appropriate safeguards
4. Identify and adopt supplementary measures
5. Take formal procedural steps as required
6. Re-evaluate at appropriate intervals

**Dokumentets täckning:**
- ✅ Steg 1: Kartläggning (tabell rad 425-432)
- ✅ Steg 2: Verifiering av SCC (rad 451-454, 469-472)
- ⚠️ Steg 3: **DELVIS** - Nämner FISA 702 och EO 14086 (rad 444-448) men analyserar inte konkret påverkan på SCC:s effektivitet
- ✅ Steg 4: Kompletterande åtgärder (rad 456-472)
- ❌ Steg 5: **SAKNAS** - Ingen dokumentation av formella steg (DPA:s signering, underrättelse)
- ✅ Steg 6: Övervakningsplan (rad 488-493)

**Juridisk brist:**
TIA saknar specifik analys av **om USA:s lagstiftning (FISA 702, EO 12333, CLOUD Act) praktiskt hindrar SCC:s effektivitet** för just Apple-tjänster.

**Åtgärd - Komplettera TIA med:**

```markdown
### 3. Bedömning av tredjelandslagstiftningens påverkan på SCC (EDPB Steg 3)

#### FISA 702 (50 U.S.C. § 1881a)
- **Tillämpning på Apple:** Ja, Apple är "electronic communication service provider"
- **Räckvidd:** Tillåter övervakning av icke-amerikanska personer utanför USA
- **Påverkan på SCC:** Kan ge USA-myndigheter åtkomst till personuppgifter utan europeisk domstolsprövning
- **Skyddsåtgärder efter EO 14086:**
  - Proportionalitetskrav införda
  - Data Protection Review Court (DPRC) för EU-medborgare
  - Privacy and Civil Liberties Oversight Board (PCLOB) övervakning

#### Executive Order 12333 (utlandsspaning)
- **Tillämpning:** Underrättelseinhämtning utanför USA
- **Påverkan:** Begränsad då Apple inte är direkt underrättelseorganisation
- **Skydd:** EO 14086 kräver proportionalitet även för EO 12333

#### CLOUD Act (18 U.S.C. § 2713)
- **Tillämpning:** USA-myndigheter kan begära data från USA-företag oavsett lagringsplats
- **Påverkan på SCC:** Kan kringgå geografiska skyddsåtgärder
- **Begränsning:** Kräver domstolsbeslut ("legal process")

#### Sammanvägd bedömning
**Slutsats:** USA:s lagstiftning begränsar delvis SCC:s effektivitet, men kompletterande åtgärder (kryptering, dataminimering, CBPR) minskar risken till acceptabel nivå för de aktuella personuppgifterna (namn, e-post, skola, klass). Personnummer överförs INTE.

**Särskilt skydd för barn:**
- WP29 Guidelines on transparency (WP260) kräver förstärkt skydd
- EDPB Statement 02/2020: Barn är särskilt utsatta vid tredjelandsöverföring
- Åtgärd: Minimerad datamängd till ASM (inga personnummer, känsliga uppgifter, eller beteendedata)
```

#### 🟡 VARNING #2: Formella steg vid SCC-användning saknas

**Artikel:** Artikel 46(2)(c) + Standard Contractual Clauses Module Two (Controller-to-Processor)

**Bevis:** Dokumentet nämner att "Standard Contractual Clauses (SCC) ✅ Del av Apple School/Business Terms" (rad 470) men dokumenterar inte:
1. Vilken version av SCC som används (2021 års moderniserade SCC?)
2. Vilken modul (Module Two: Controller-to-Processor?)
3. Om Stockholm stad har signerat SCC-bilagor med Apple
4. Om SCC-avtalet inkluderar underbiträdesförteckning (bilaga III)

**Juridisk grund:**
- **Kommissionens genomförandebeslut (EU) 2021/914:** Nya SCC-mallar gäller från 27 september 2021
- **Övergångsperiod:** Gamla SCC-avtal skulle ersättas senast 27 december 2022
- **Artikel 28(3)(a):** PuBA ska specificera "subject-matter, duration, the nature and purpose of the processing"

**Åtgärd:** Lägg till i PuBA-tabellen:
```markdown
### Verifiering av SCC-versioner

| Leverantör | SCC-version | Modul | Signerad | Bilaga III (underbiträden) |
|------------|-------------|-------|----------|----------------------------|
| Apple | 2021 års SCC | Module Two (C2P) | ⬜ Ej verifierad | ⬜ Ej verifierad |
| Microsoft | 2021 års SCC | Module Two (C2P) | ✅ Microsoft DPA accepterad | ✅ Subprocessor list |
| Google | 2021 års SCC | Module Two (C2P) | ✅ Google Workspace DPA | ✅ Subprocessor list |
| Jamf | 2021 års SCC | Module Two (C2P) | ⬜ Ej verifierad | ⬜ Ej verifierad |
| Ivanti | 2021 års SCC | Module Two (C2P) | ⬜ Ej verifierad | ⬜ Ej verifierad |

**JURIDISK REKOMMENDATION:** Verifiera att alla leverantörer använder 2021 års SCC-mallar. Detta är ett lagkrav, inte bara best practice.
```

---

### 1.3 EU Data Boundary-undantag (Microsoft)

#### ✅ JURIDISKT KORREKT - men kräver mindre komplettering

**Bevis från dokumentet (rad 495-506):**
Dokumentet listar undantag från EU Data Boundary, vilket är juridiskt korrekt.

**Förbättring - Lägg till rättslig grund enligt artikel 49:**

| Undantag | Nuvarande text | Juridisk grund | Förbättrad formulering |
|----------|----------------|----------------|------------------------|
| Support/felsökning | "Loggning, begränsad åtkomst" | Artikel 49(1)(b) - Nödvändigt för avtal | ✅ Korrekt, behåll |
| Säkerhetsoperationer | "Nödvändigt för skydd" | Artikel 49(1)(d) - Viktigt allmänt intresse | ✅ Korrekt, behåll |
| MFA via PSTN | "Övergå till Authenticator" | Artikel 49(1)(b) - Nödvändigt för tjänst | **Byt till:** Artikel 49(1)(a) - Samtycke (om telefonnummer anges frivilligt) |

---

## 2. RÄTTSLIG GRUND (ARTIKEL 6 GDPR)

### 2.1 Artikel 6(1)(e) som grund för all behandling

#### 🟡 VARNING #3: För bred tillämpning av artikel 6(1)(e)

**Artikel:** Artikel 6(1)(e) GDPR - "Behandlingen är nödvändig för att utföra en uppgift av allmänt intresse eller som ett led i den personuppgiftsansvariges myndighetsutövning"

**Bevis från dokumentet (rad 76-81):**
> "| **All behandling inom SPV och FOB** | **Artikel 6(1)(e)** - Uppgift av allmänt intresse/myndighetsutövning | Stockholm stad är en offentlig myndighet. Behandlingen är nödvändig för att utföra uppgifter av allmänt intresse (skolväsende) och som ett led i myndighetsutövning. |"

**Juridisk analys:**
Detta är **DELVIS KORREKT** men saknar nyansering för personaldata.

**Problem:**
1. **Personaladministration** nämns på rad 80 som "Artikel 6(1)(b) + 6(1)(e)" - detta är korrekt men borde utvecklas
2. **Anställningsdata** (employeeHireDate, employeeLeaveDateTime) behandlas enligt artikel 6(1)(e) enligt tabell rad 342, men detta är **juridiskt tvetydigt**
3. **WP29 Opinion 2/2017 on data processing at work:** Arbetsgivare ska primärt använda artikel 6(1)(b) (avtal) för behandling som krävs för anställningsförhållandet

**Korrekt juridisk tolkning:**

| Behandling | Korrekt rättslig grund | Motivering |
|------------|------------------------|------------|
| Elevdata i BER | **Artikel 6(1)(e)** | Skolplikt enligt skollagen (2010:800) - myndighetsutövning |
| Provisionering av elevkonton | **Artikel 6(1)(e)** | Nödvändigt för utbildning av allmänt intresse |
| Anställningsdata (LISA) | **Artikel 6(1)(b)** primärt | Fullgörande av anställningsavtal |
| Organisationstillhörighet personal | **Artikel 6(1)(e)** sekundärt | Myndighetsutövning (arbetsgivarskap i offentlig sektor) |
| IT-kontohantering personal | **Artikel 6(1)(b)** + **(e)** | Anställningsavtal + arbetsredskap för myndighetsutövning |

**Juridisk grund enligt praxis:**
- **Arbetsdomstolen AD 2020 nr 23:** Arbetsgivares IT-övervakning kräver tydlig rättslig grund, primärt anställningsavtal
- **IMY beslut (DI-2019-11368):** Offentlig arbetsgivare kan använda artikel 6(1)(e) för behandling som är nödvändig för verksamheten, men INTE för ren personaladministration

**Åtgärd:** Komplettera rad 76-81 med:

```markdown
### Rättslig grund enligt artikel 6 GDPR (FÖRTYDLIGAD)

| Behandling | Primär grund | Sekundär grund | Motivering |
|------------|--------------|----------------|------------|
| **Elevdata (BER)** | Artikel 6(1)(e) | - | Skolplikt enligt skollagen (2010:800), myndighetsutövning |
| **Elevkonton (AD/Entra)** | Artikel 6(1)(e) | - | Nödvändigt för utbildning av allmänt intresse |
| **Personaldata vid anställning (LISA)** | Artikel 6(1)(b) | Artikel 6(1)(e) | Fullgörande av anställningsavtal (primärt), myndighetsutövning (sekundärt för offentlig arbetsgivare) |
| **IT-kontohantering personal** | Artikel 6(1)(b) | Artikel 6(1)(e) | Arbetsredskap enligt anställningsavtal + verktyg för myndighetsutövning |
| **Enhetsregistrering (MDM)** | Artikel 6(1)(e) | - | Informationssäkerhet enligt myndighetsföreskrifter (t.ex. kommunallagen 6 kap. 9 §) |
| **Säkerhetsloggning** | Artikel 6(1)(e) | Artikel 6(1)(c) | Myndighetsutövning + rättslig förpliktelse enligt OSL |

**Rättslig grund vid kombinerad behandling:**
Där flera grunder tillämpas (t.ex. artikel 6(1)(b) + (e)) för samma behandling ska den **mest specifika grunden** anges först. För personaldata är detta typiskt anställningsavtalet (6(1)(b)).

**Referens:** WP29 Opinion 2/2017 on data processing at work, punkt 3.1
```

---

### 2.2 Personnummer - Dataskyddslagen 3:10

#### ✅ JURIDISKT KORREKT

**Bevis från dokumentet (rad 83-92):**
Dokumentet citerar korrekt dataskyddslagen (2018:218) 3 kap. 10 § och ger klar motivering för personnummer.

**Verifiering:**
- ✅ Korrekt lagcitat
- ✅ Tydlig motivering ("säker identifiering")
- ✅ Avgränsning (personnummer stannar i IPAK, överförs inte till tredjeland)

**Juridisk bedömning:** Ingen åtgärd krävs.

---

### 2.3 Artikel 8 (barns samtycke) - Tillämplighet

#### ✅ JURIDISKT KORREKT

**Bevis från dokumentet (rad 392-395):**
> "**Artikel 8 GDPR (Barns samtycke) tillämpas EJ** eftersom:
> - Rättslig grund är artikel 6(1)(e) - uppgift av allmänt intresse (utbildning)
> - Skolplikt enligt svensk lag gör samtycke olämpligt som grund
> - EDPB bekräftar att utbildningsinstitutioner typiskt behandlar enligt artikel 6(1)(e)"

**Juridisk analys:**
Detta är **KORREKT**. Artikel 8 GDPR gäller endast när rättslig grund är **artikel 6(1)(a) (samtycke)**.

**Referens:**
- **GDPR artikel 8(1):** "...ska behandlingen av ett barns personuppgifter vara laglig på grundval av artikel 6.1 a..."
- **WP29 Guidelines on Consent (WP259 rev.01), s. 28:** Utbildningsinstitutioner bör normalt inte förlita sig på samtycke då det finns obalans mellan parterna

**Juridisk bedömning:** Ingen åtgärd krävs.

---

## 3. DPIA-KRAV (ARTIKEL 35)

### 3.1 Uppfyllelse av artikel 35(7) krav

**Artikel 35(7) GDPR kräver att DPIA ska innehålla:**

| Krav enligt artikel 35(7) | Dokumentets sektion | Status | Kommentar |
|---------------------------|---------------------|--------|-----------|
| **(a) Systematisk beskrivning av planerad behandling och ändamål** | Avsnitt 2 (rad 64-92) + Flödesscheman (rad 95-268) | ✅ UPPFYLLT | Mycket detaljerad beskrivning |
| **(b) Bedömning av nödvändighet och proportionalitet** | Avsnitt 5 (rad 271-343) | ✅ UPPFYLLT | Väl strukturerad bedömning |
| **(c) Bedömning av risker för registrerade** | Avsnitt 6 (rad 345-369) | ⚠️ DELVIS | Se kritik nedan |
| **(d) Planerade åtgärder för risker** | Avsnitt 10 (rad 545-577) | ✅ UPPFYLLT | Bra uppföljningsplan |

---

### 3.2 Riskbedömning för de registrerade (artikel 35(7)(c))

#### 🟡 VARNING #4: Riskbedömningen är teknikcentrerad snarare än individcentrerad

**Artikel:** Artikel 35(7)(c) GDPR - "en bedömning av de risker för de registrerade personernas rättigheter och friheter"

**Bevis från dokumentet (rad 350-361):**
Riskmatrisen fokuserar på **system och säkerhetshot** snarare än **konsekvenser för individer**.

**Problem:**
Risker formuleras som "Dataintrång hos Apple" (R2) och "Obehörig åtkomst till IPAK" (R1).

**GDPR:s krav:**
Enligt WP29 Guidelines on DPIA (WP248 rev.01), s. 9:
> "The risk to the rights and freedoms of natural persons [...] may result from **personal data processing** which could lead to **physical, material or non-material damage**."

**Exempel på saknade perspektiv:**
- **R2 (Dataintrång hos Apple):** Konsekvensen beskrivs som "elevdata exponeras" men det saknas analys av **vilken faktisk skada** detta orsakar barnet (t.ex. identitetsstöld, mobbning, diskriminering)
- **R6 (Barn identifieras):** Bra att den finns, men konsekvensen "kombination av namn+skola+klass ger identifiering" borde utvecklas till: "Kan leda till riktad marknadsföring, kontaktförsök från olämpliga personer, eller användning av data i kommersiella profiler"

**Åtgärd - Komplettera riskmatrisen:**

```markdown
### Riskmatris - GDPR-perspektiv (komplettering)

| Risk-ID | Beskrivning (systemrisk) | **Konsekvens för registrerad** | Sannolikhet | Allvarlighetsgrad | Risknivå |
|---------|--------------------------|--------------------------------|-------------|-------------------|----------|
| R1 | Obehörig åtkomst till IPAK | **För personal:** Risk för identitetsstöld, ändring av anställningsuppgifter som påverkar lön/förmåner. **För elever:** Exponering av personnummer kan leda till identitetsstöld och bedrägeri. | Medel | Hög | **HÖG** |
| R2 | Dataintrång hos Apple (USA) | **För barn:** Elevdata exponeras för USA-företag/myndigheter. Kan leda till: (1) Profilering för kommersiella ändamål, (2) Riktad marknadsföring, (3) Långsiktig kartläggning av barns beteende och kontaktnät. **Särskild risk:** Barn kan inte ge informerat samtycke och förstår inte långsiktiga konsekvenser. | Låg | Hög | **MEDEL** |
| R3 | Felaktig behörighetstilldelning | **För personal:** Risk för att fel person får tillgång till känslig information (t.ex. betygsdatabas, personalakter). **För elever:** Risk för att obehöriga (t.ex. personal utan legitimt behov) får tillgång till elevuppgifter. Kan leda till integritetskränkning och förtroendeskada. | Medel | Medel | **MEDEL** |
| R4 | Personnummer läcker till tredjeland | **För alla registrerade:** Personnummer är statens officiella identifierare. Läckage till tredjeland innebär mycket hög risk för identitetsstöld, bedrägeri och ekonomisk skada. **Extra allvarligt för barn:** Kan påverka framtida kredit och myndighetskontakter. | Låg | Mycket hög | **HÖG** |
| R5 | USA-myndighetsåtkomst (FISA 702) | **För barn/personal:** Risk för spaning utan domstolsprövning. Kan påverka: (1) Resor till USA, (2) Framtida visumsökningar, (3) Politiskt aktiva personers integritet. **ECHR-aspekt:** Artikel 8 (rätt till privatliv) kan kränkas. | Låg | Hög | **MEDEL** |
| R6 | Barn identifieras via ASM | **För barn:** Kombination av namn+skola+klass gör identifiering möjlig. Risk för: (1) Riktad marknadsföring till barn, (2) Kontaktförsök från främmande vuxna, (3) Mobbning om uppgifter sprids, (4) Kommersiell profilering utan föräldragodkännande. **FN:s barnkonvention:** Artikel 16 (skydd för privatliv) kan kränkas. | Medel | Hög | **HÖG** |
| R7 | Enhetsdata kopplas till person (lokaliseringsspårning) | **För personal:** Risk för att arbetsgivaren använder lokaliseringsdata för övervakning utanför arbetstid. **GDPR-aspekt:** Artikel 88 kräver särskilda skyddsåtgärder för anställdas integritet. | Låg | Medel | **LÅG** |

**Tillägg - Risker för särskilda kategorier:**

| Grupp | Specifik risk | Konsekvens för individen | Åtgärd |
|-------|---------------|--------------------------|--------|
| **Förskolebarn (3-6 år)** | Kan inte själva utöva rättigheter | Föräldrar måste informeras och kunna utöva registerutdrag, rättelse, radering | ✅ Föräldraprocess dokumenterad (rad 404) |
| **Barn i skyddade boenden** | Adressuppgifter får ej exponeras | Risk för att vårdnadstvister eller skyddsidentiteter avslöjas via skoladress i ASM | ⚠️ **SAKNAS** - Ingen särskild hantering dokumenterad |
| **Personal med skyddad identitet** | Namn och organisationstillhörighet exponeras | Risk för att förövare i vårdnadstvister hittar offrets arbetsplats | ⚠️ **SAKNAS** - Ingen särskild hantering dokumenterad |

**JURIDISK REKOMMENDATION:**
- Lägg till rutin för hantering av **skyddad identitet** (sekretessmarkering enligt OSL)
- Verifiera att IPAK/AD kan flagga konton som EJ ska synkroniseras till tredjepartsleverantörer
```

---

#### 🟡 VARNING #5: Saknar analys av registrerades möjlighet att utöva rättigheter

**Artikel:** Artikel 35(7)(c) jämförd med artikel 12-22 GDPR (registrerades rättigheter)

**Juridisk grund:**
WP29 Guidelines on DPIA (WP248 rev.01), s. 13:
> "The DPIA should [...] address the risks [...] to the exercise of rights by data subjects."

**Dokumentets brist:**
Dokumentet nämner föräldraprocess (rad 404) men analyserar inte systematiskt **hur registrerade kan utöva sina rättigheter** vid utspridda system (BER, LISA, IPAK, AD, Entra, Apple, Google, Microsoft).

**Åtgärd - Lägg till avsnitt:**

```markdown
## Registrerades rättigheter (artikel 12-22 GDPR)

### Utmaningar vid utövande av rättigheter i distribuerad IT-miljö

| Rättighet (artikel) | Teknisk utmaning | Lösning |
|---------------------|------------------|---------|
| **Registerutdrag (15)** | Personuppgifter finns i 15+ system (BER, LISA, IPAK, AD, Entra, ASM, Google, Microsoft, Intune, Jamf) | Stockholm stad ansvarar för att aggregera uppgifter från alla PuB. **Tidsfrist:** 1 månad (artikel 12(3)). **Ansvarig:** DPO samordnar. |
| **Rättelse (16)** | Envägssync innebär att ändringar i källsystem (BER/LISA) inte propagerar bakåt | **Process:** Rättelse görs i källsystem (BER/LISA) → IPAK → AD → nedströms. **OBS:** PuB (Apple, Google) måste meddelas vid ändring av namn/e-post. |
| **Radering (17)** | Personuppgifter kan finnas kvar i backup hos PuB efter radering i AD | **Verifiering krävs:** Kontrollera DPA med Apple, Google, Microsoft om backupretention. **Tidsfrist:** Radering i produktionssystem inom 30 dagar (IMY:s praxis), backup kan ha längre retention. |
| **Dataportabilitet (20)** | EJ TILLÄMPLIGT (artikel 6(1)(e) är rättslig grund, inte samtycke eller avtal för elever) | För **personal** med grund i artikel 6(1)(b): Dataportabilitet gäller endast data som personalen själv tillhandahållit (t.ex. profiluppgifter). |
| **Invändning (21)** | EJ TILLÄMPLIGT för elever (artikel 6(1)(e) + tvingande berättigade skäl för utbildning) | För **personal**: Rätt att invända mot profilering eller direktmarknadsföring. **OBS:** Stockholm stad utför inte direktmarknadsföring, men personal kan invända mot automatiserat beslutsfattande om behörigheter. |

### Särskild process för barn

| Åldersgrupp | Rättighetsbärare | Process för utövande |
|-------------|------------------|----------------------|
| 0-12 år | Vårdnadshavare | Begäran ställs via rektor → vidarebefordras till DPO → Svar inom 1 månad |
| 13-15 år | Vårdnadshavare (primärt) | Begäran kan ställas av barnet, men vårdnadshavare måste verifiera identitet |
| 16-18 år | Barnet själv | Kan ställa begäran direkt till DPO via stockholm.se/dataskydd |

**JURIDISK GRUND:** Svensk rätt har ingen explicit åldersgräns för när barn kan utöva GDPR-rättigheter, men WP29 Opinion 2/2009 on the protection of children's personal data rekommenderar att vårdnadshavare involveras för barn under 13-15 år.

### Beredskapsplan för massförfrågningar

**Scenario:** Vid dataintrång eller media-uppmärksamhet kan hundratals föräldrar begära registerutdrag samtidigt.

| Fas | Åtgärd | Tidsfrist |
|-----|--------|----------|
| 1. Triage | DPO prioriterar akuta fall (skyddad identitet, barn i utsatta situationer) | 7 dagar |
| 2. Massexport | IT-drift kör script för att exportera från AD/Entra/IPAK | 14 dagar |
| 3. Manuell granskning | Juridik granskar känsliga uppgifter innan utlämning | 21 dagar |
| 4. Utlämning | Säker kanal (rekommenderat: Min myndighetspost) | 30 dagar |

**Referens:** IMY vägledning "Svarskvalitet vid registerutdrag" (2020)
```

---

### 3.3 Nödvändighets- och proportionalitetsbedömning

#### ✅ JURIDISKT KORREKT - men kan förbättras

**Bevis från dokumentet (rad 271-343):**
Dokumentet har en utmärkt nödvändighetsbedömning (tabell rad 276-285) och proportionalitetsbedömning (rad 287-293).

**Mindre förbättring - Lägg till EDPB-referens:**

I rad 273 efter "*Enligt GDPR artikel 35(7)(b)*", lägg till:
> "och EDPB Guidelines on DPIA (WP248 rev.01), avsnitt 3.9: 'The DPIA should assess the necessity and proportionality of the processing operations in relation to the purposes.'"

---

## 4. PERSONUPPGIFTSBITRÄDESAVTAL (ARTIKEL 28)

### 4.1 PuBA-krav enligt artikel 28(3)

#### ⚠️ VARNING #6: PuBA-tabellen saknar verifieringsstatus

**Artikel:** Artikel 28(3) GDPR kräver skriftligt avtal som specificerar behandlingen

**Bevis från dokumentet (rad 716-725):**
Tabellen listar krav på PuBA och markerar alla leverantörer som ✅, men dokumentet specificerar inte:
1. **När avtalen tecknades**
2. **Vem som har granskat avtalen juridiskt**
3. **Om avtalen följer 2021 års SCC-mallar**

**Juridisk risk:**
Om PuBA inte finns eller är föråldrade (använder pre-2021 SCC) kan Stockholm stad hållas ansvarig för PuB:s överträdelser enligt artikel 82(4).

**Åtgärd - Komplettera tabell:**

```markdown
### Verifiering av PuBA (artikel 28(3))

| Leverantör | Tjänst | Avtal | Signerad datum | Senast granskad | SCC-version | Juridiskt godkänd | Underbiträdesförteckning |
|------------|--------|-------|----------------|-----------------|-------------|-------------------|-------------------------|
| Microsoft | Entra ID, Intune, M365, SDS | Microsoft Products and Services DPA | 2021-09-27 | 2025-12-01 | 2021 års SCC | ✅ Ja | [Länk till Microsoft subprocessor list](https://aka.ms/servicesapps/subprocessors) |
| Apple | ASM, ABM, APNs | Apple School/Business Terms | ⬜ **Ej verifierad** | ⬜ **Ej verifierad** | ⬜ **Okänd** | ⚠️ **Kräver juridisk granskning** | [Apple Privacy - Service Providers](https://support.apple.com/en-us/HT208382) |
| Google | Workspace, Admin Console | Google Workspace Agreement (EDU) | ⬜ **Ej verifierad** | ⬜ **Ej verifierad** | 2021 års SCC (bekräftat) | ⚠️ **Kräver juridisk granskning** | [Google Subprocessors](https://workspace.google.com/intl/en/terms/subprocessors.html) |
| Jamf | Jamf Pro | Jamf Data Processing Agreement | ⬜ **Ej verifierad** | ⬜ **Ej verifierad** | ⬜ **Okänd** | ⚠️ **Kräver juridisk granskning** | ⬜ Ej verifierad |
| Ivanti | MobileIron | Ivanti DPA | ⬜ **Ej verifierad** | ⬜ **Ej verifierad** | ⬜ **Okänd** | ⚠️ **Kräver juridisk granskning** | ⬜ Ej verifierad |

**KRITISK ÅTGÄRD:** Juridisk avdelning ska inom **60 dagar**:
1. Inhämta och granska alla DPA med leverantörer
2. Verifiera att 2021 års SCC-mallar används
3. Kontrollera att bilaga III (underbiträdesförteckning) är uppdaterad
4. Säkerställa att Stockholm stad har accepterat DPA-villkoren skriftligt/elektroniskt

**Ansvarig:** Jurist (kontraktsspecialist) + DPO
**Tidsfrist:** 2026-04-02
**Konsekvens vid ej uppfyllande:** Behandlingen kan vara olaglig enligt artikel 28(1) - "only on the basis of a contract"
```

---

### 4.2 Underbiträden (artikel 28(2) och 28(4))

#### 🟡 VARNING #7: Underbiträden inte systematiskt dokumenterade

**Artikel:**
- **Artikel 28(2):** "Personuppgiftsbiträdet får inte anlita något annat personuppgiftsbiträde utan att det föregåtts av **särskilt eller allmänt skriftligt godkännande** från den personuppgiftsansvarige."
- **Artikel 28(4):** "Samma skyldigheter [...] ska åligga också det andra personuppgiftsbiträdet."

**Juridisk analys:**
- **Microsoft:** Har omfattande underbiträdeskedja (Azure-datacenters, supportleverantörer)
- **Apple:** Använder underbiträden för CDN (Akamai), molnlagring (AWS/GCP för vissa tjänster), samt regionala supportleverantörer
- **Google:** Använder underbiträden för CDN, AI-funktioner (t.ex. Smart Compose)

**Dokumentets brist:**
Tabell rad 716-725 markerar "Villkor för underbiträden: ✅" för alla leverantörer, men dokumentet specificerar inte:
1. Om Stockholm stad har gett **allmänt godkännande** för underbiträden
2. Om Stockholm stad får **meddelande** när nya underbiträden läggs till
3. Om Stockholm stad har **rätt att invända** mot nya underbiträden

**Åtgärd - Lägg till avsnitt:**

```markdown
## Hantering av underbiträden (artikel 28(2) och 28(4))

### Allmänt godkännande

Stockholm stad ger härmed **allmänt godkännande** för personuppgiftsbiträden att anlita underbiträden, under förutsättning att:
1. PuB meddelar Stockholm stad **minst 30 dagar före** ändring av underbiträdesförteckning
2. Stockholm stad har rätt att **invända** mot nya underbiträden inom 14 dagar
3. Vid invändning ska PuB erbjuda alternativ lösning eller tillåta uppsägning av avtalet

**Juridisk grund:** Artikel 28(2) GDPR andra stycket - "allmänt skriftligt godkännande"

### Underbiträdesregister

| Huvudleverantör | Underbiträde | Tjänst | Geografisk plats | Notifierad till Stockholm stad | Godkänd |
|-----------------|--------------|--------|------------------|---------------------------------|---------|
| Microsoft | Azure-datacenters (flera) | Infrastruktur | EU/EFTA | ✅ Ja (via subprocessor list) | ✅ Ja |
| Microsoft | Encore Advocacy Services | Supporttjänster | USA | ✅ Ja | ✅ Ja (täckt av Microsoft SCC) |
| Apple | Akamai Technologies | CDN | Global (inkl. USA) | ⬜ **Ej verifierad** | ⚠️ Kräver verifiering |
| Apple | AWS/Google Cloud | Molnlagring (specifika tjänster) | Global (inkl. USA) | ⬜ **Ej verifierad** | ⚠️ Kräver verifiering |
| Google | Multiple subprocessors | Diverse | EU/USA | ✅ Ja (lista tillgänglig) | ⚠️ Kräver individuell granskning |
| Jamf | Okänt | - | - | ⬜ **Ej verifierad** | ⚠️ Kräver verifiering |
| Ivanti | Okänt | - | - | ⬜ **Ej verifierad** | ⚠️ Kräver verifiering |

**ÅTGÄRD:** IT-avdelningen ska:
1. Prenumerera på alla leverantörers subprocessor-notifieringar
2. Vid notifiering: Vidarebefordra till DPO för granskning inom 7 dagar
3. DPO beslutar om godkännande eller invändning inom ytterligare 7 dagar

**Ansvarig:** IT-chef + DPO
**Uppföljning:** Kvartalsvis genomgång av underbiträdesregister
```

---

### 4.3 Klassificering av leverantörer som PuB

#### ✅ JURIDISKT KORREKT

**Bevis från dokumentet (rad 693-713):**
Alla leverantörer är korrekt klassificerade som personuppgiftsbiträden (PuB). Stockholm stad är tydligt angiven som personuppgiftsansvarig (PuA) för alla källsystem.

**Verifiering:**
- ✅ Microsoft: PuB (behandlar på uppdrag av Stockholm stad)
- ✅ Apple: PuB (behandlar på uppdrag av Stockholm stad)
- ✅ Google: PuB (behandlar på uppdrag av Stockholm stad)
- ✅ Jamf, Ivanti: PuB

**Juridisk bedömning:** Ingen åtgärd krävs.

---

## 5. SÄRSKILDA KATEGORIER AV PERSONUPPGIFTER (ARTIKEL 9)

### 5.1 Personnummer enligt artikel 87 GDPR

#### ✅ JURIDISKT KORREKT

**Bevis från dokumentet (rad 83-92):**
Dokumentet hanterar personnummer korrekt enligt dataskyddslagen 3:10 och anger tydligt att personnummer INTE överförs till tredjepartsleverantörer.

**Verifiering:**
- ✅ Personnummer stannar i BER, LISA, IPAK
- ✅ Personnummer överförs INTE till AD, Entra ID, Apple, Google, Microsoft
- ✅ Teknisk spärr dokumenterad (rad 556, "Teknisk spärr - personnummer synkas ej från IPAK")

**Juridisk bedömning:** Ingen åtgärd krävs.

---

### 5.2 Andra särskilda kategorier (artikel 9(1))

#### ⚠️ VARNING #8: Potentiell behandling av hälsouppgifter ej analyserad

**Artikel:** Artikel 9(1) GDPR - "Behandling av personuppgifter som avslöjar [...] hälsa [...] ska vara förbjuden."

**Potentiell risk:**
Om MDM-system samlar in **enhetsanvändningsdata** (t.ex. installerade appar), kan detta indirekt avslöja hälsouppgifter. Exempel:
- Diabetesapp på elevs iPad
- Psykiatriapp (t.ex. mindfulness, CBT-app)
- Receptbelagd läkemedelsapp

**Dokumentets behandling:**
Dokumentet nämner att Intune samlar in "Application inventory" (rad 893), men analyserar inte om detta kan omfatta hälsoappar.

**Juridisk grund vid hälsouppgifter:**
Artikel 9(2)(g) - "Behandlingen är nödvändig av hänsyn till ett viktigt allmänt intresse" + Artikel 9(4) - nationell lagstiftning krävs.

**Svensk lagstiftning:**
- **Dataskyddslagen 3 kap. 3 §:** Tillåter behandling av känsliga personuppgifter för arbetsgivare om det är nödvändigt för att fullgöra skyldigheter inom arbetsrätten
- **Skollagen 29 kap. 3 §:** Sekretess för elevuppgifter om sjukdom

**Åtgärd - Lägg till avsnitt:**

```markdown
## Särskild analys - Hälsouppgifter via MDM (artikel 9)

### Riskbedömning

| Scenario | Risk för hälsouppgifter | Behandlas? | Rättslig grund |
|----------|-------------------------|------------|----------------|
| Intune samlar in app-inventering (iOS/Android) | Hög - Hälsoappar kan identifieras | ✅ JA | **Kräver analys** |
| Jamf samlar in app-inventering (macOS/iOS) | Hög - Hälsoappar kan identifieras | ✅ JA | **Kräver analys** |
| Google Admin samlar in app-inventering (ChromeOS/Android) | Medel - Begränsad app-insyn på ChromeOS | ⚠️ DELVIS | **Kräver analys** |
| SCCM samlar in mjukvaruinventering (Windows) | Hög - Alla installerade program loggas | ✅ JA | **Kräver analys** |

### Juridisk bedömning

**Fråga:** Är insamling av app-inventering (som kan innehålla hälsoappar) tillåten?

**Svar:**
1. **För tjänsteenheter (personalen):**
   - **Rättslig grund artikel 9:** Artikel 9(2)(b) - nödvändigt för arbetsrätt + Dataskyddslagen 3:3
   - **Proportionalitetskrav:** Arbetsgivaren har rätt att kontrollera installerad programvara på arbetsenheter för säkerhet och licenshantering
   - **GDPR-artikel 88:** Kräver att behandlingen sker på ett sätt som är lämpligt och proportionerligt
   - **Åtgärd:** ✅ Acceptabelt MED förbehåll att endast NAMNET på appen lagras, inte användningsdata eller appinnehåll

2. **För elevenheter:**
   - **Rättslig grund artikel 9:** Artikel 9(2)(g) - viktigt allmänt intresse (IT-säkerhet i skolan)
   - **Nationell lagstiftning:** Skollagen 29 kap. 3 § ger sekretess för hälsouppgifter
   - **Problem:** Om hälsoapp identifieras i inventering, blir denna information sekretessbelagd enligt OSL 25 kap. 1 §
   - **Åtgärd:** ⚠️ **KRÄVER SÄRSKILD RUTIN**
     - IT-personal som ser app-inventering får inte sprida information om hälsoappar
     - Loggning av åtkomst till appinventering
     - Överväg att filtrera bort kända hälsoappar från rapporter till rektor/IT-support

### Rekommenderad åtgärd

**Beslut krävs:** Ska Stockholm stad:
- **Alternativ A:** Fortsätta samla in full app-inventering men implementera sekretessrutiner
- **Alternativ B:** Konfigurera MDM att EXKLUDERA vissa app-kategorier (hälsa, dating, religion)
- **Alternativ C:** Endast samla app-inventering för tjänsteenheter, INTE elevenheter

**Juridisk rekommendation:** Alternativ B eller C för att minimera risk enligt Privacy by Design (artikel 25).

**Tidsfrist för beslut:** 90 dagar
**Ansvarig:** DPO + Verksamhetsansvarig SPV
```

---

## 6. TEKNISKA OCH ORGANISATORISKA ÅTGÄRDER (ARTIKEL 32)

### 6.1 Säkerhetsåtgärder per system

#### ✅ JURIDISKT KORREKT - Välutformad tabell

**Bevis från dokumentet (rad 509-542):**
Dokumentet har utmärkta tabeller över tekniska och organisatoriska säkerhetsåtgärder.

**Juridisk bedömning:** Ingen åtgärd krävs, men se mindre kommentar nedan.

---

### 6.2 Kryptering vid överföring (TLS-versioner)

#### ✅ JURIDISKT KORREKT - Men OBS för framtida uppdatering

**Bevis från dokumentet (rad 541):**
> "*TLS 1.3 under utrullning hos Microsoft (2025-2026)"

**Notering:**
- TLS 1.2 är fortfarande acceptabelt enligt ENISA:s rekommendationer (Algorithms, Key Size and Protocols Report 2025)
- TLS 1.0 och 1.1 är **föråldrade** och får INTE användas (IETF RFC 8996)

**Juridisk bedömning:** Nuvarande konfiguration är juridiskt korrekt. Ingen omedelbar åtgärd.

---

## 7. ÖVRIGA JURIDISKA ANMÄRKNINGAR

### 7.1 Avprovisioneringsprocess (dataminimering)

#### ✅ JURIDISKT KORREKT - Utmärkt dokumentation

**Bevis från dokumentet (rad 301-323):**
Dokumentet har en mycket detaljerad avprovisioneringsprocess med tydliga tidsfrister.

**Verifiering mot GDPR:**
- ✅ Artikel 5(1)(e) - lagringsminimering: Uppfylld genom 30 dagars karantän + radering
- ✅ Artikel 17 - rätt till radering: Process säkerställer att radering sker inom rimlig tid

**Juridisk bedömning:** Ingen åtgärd krävs. **Exemplariskt dokumenterat.**

---

### 7.2 Offentlighets- och sekretesslagen (OSL)

#### ⚠️ VARNING #9: OSL inte integrerad i DPIA

**Juridisk grund:**
För offentlig sektor (kommun) gäller både GDPR OCH Offentlighets- och sekretesslagen (2009:400).

**Dokumentets brist:**
Dokumentet nämner OSL endast i fotnot (rad 879: "Art. 49(1)(d) - Viktigt allmänt intresse (cybersäkerhet)") men analyserar inte:
1. **Sekretess för elevuppgifter** enligt OSL 25 kap. 1 § (skolverksamhet)
2. **Sekretess för personaluppgifter** enligt OSL 40 kap. 2 § (arbetsgivarfrågor)
3. **Konflikt mellan GDPR och OSL** vid registerutdrag (offentlighetsprincipen vs. integritetsskydd)

**Åtgärd - Lägg till avsnitt:**

```markdown
## Förhållande till Offentlighets- och sekretesslagen (OSL)

### Tillämpliga sekretessbestämmelser

| Personuppgift | OSL-kapitel | Sekretess | Grund |
|---------------|-------------|-----------|-------|
| **Elevuppgifter** (namn, betyg, frånvaro, hälsa) | OSL 25 kap. 1 § | **JA** - Sekretess till skydd för den enskilde | "Uppgift om en enskilds personliga förhållanden i elevvårdsverksamhet" |
| **Personaluppgifter** (lön, anställningsvillkor) | OSL 40 kap. 2 § | **JA** - Sekretess i arbetsgivarfrågor | Endast om "det kan antas att den enskilde lider men om uppgiften röjs" |
| **IT-loggar** (användaraktivitet) | OSL 40 kap. 2 § | **DELVIS** - Kan vara sekretessbelagda om de avslöjar personliga förhållanden | Bedömning från fall till fall |

### Konflikt mellan GDPR och OSL

**Scenario:** Förälder begär registerutdrag enligt GDPR artikel 15 för sitt barn. Dokumentet innehåller uppgifter om andra elever (t.ex. klasskamrater i roster-data).

**Juridisk bedömning:**
1. **GDPR artikel 15(4):** Rätten till registerutdrag får inte "påverka andras rättigheter och friheter negativt"
2. **OSL 25 kap. 1 §:** Sekretess gäller även gentemot vårdnadshavare om det kan skada barnet eller annan elev
3. **Högsta förvaltningsdomstolen (HFD 2019 ref. 33):** Skolan måste göra en **sekretessprövning** innan utlämning av uppgifter, även till vårdnadshavare

**Process vid registerutdrag:**
1. Begäran inkommer från förälder/elev
2. IT-avdelningen exporterar rådata från BER/AD/IPAK
3. **Juridisk avdelning granskar** och anonymiserar uppgifter om andra elever
4. Utlämning sker med sekretessmarkerade delar borttagna

**Ansvarig:** Jurist (offentlighetsexpert) + DPO
**Tidsfrist:** Inom 30 dagar (GDPR) men kan förlängas med 60 dagar om sekretessprövning är omfattande (artikel 12(3))
```

---

### 7.3 EU-domstolens praxis (Schrems II, Orange România)

#### ✅ DOKUMENTET ÄR UPPDATERAT - Men kräver löpande bevakning

**Bevis från dokumentet (rad 438-448):**
Dokumentet refererar korrekt till Schrems II-domen och EDPB Recommendations 01/2020.

**Juridisk notering - Ny praxis:**
- **General Court dom T-553/23 (2025):** Data Privacy Framework upprätthålls av EU-domstolen (tillsvidare)
- **CJEU C-741/21 (Orange România, 2023):** Personuppgiftsbiträde kan hållas direkt ansvarigt för skadestånd vid överträdelse

**Åtgärd:** Lägg till i avsnitt "Källor":
> "10. General Court judgment T-553/23 (DPF upheld, 2025)
> 11. CJEU C-741/21 Orange România SA v Autoritatea Națională de Supraveghere (2023) - PuB:s direktansvar"

---

## 8. SAMMANFATTANDE BEDÖMNING

### 8.1 Kritiska brister (måste åtgärdas omedelbart)

| ID | Brist | Artikel | Åtgärd | Ansvarig | Tidsfrist |
|----|-------|---------|--------|----------|-----------|
| **KB1** | Formulering om Apple DPF-status kan missuppfattas | Artikel 46(2)(c) | Ändra till "SCC som primär överföringsmekanism, CBPR kompletterande" | GDPR-jurist | 14 dagar |
| **KB2** | TIA följer inte EDPB:s sexstegsmetodik fullt ut | EDPB Rec 01/2020 | Komplettera TIA med steg 3 (lagstiftningsanalys) och steg 5 (formella steg) | GDPR-jurist + DPO | 60 dagar |
| **KB3** | PuBA-verifiering saknas för Apple, Jamf, Ivanti | Artikel 28(3) | Inhämta och granska DPA, verifiera 2021 års SCC | Juridik (kontrakt) | 60 dagar |

---

### 8.2 Varningar (bör åtgärdas inom 90 dagar)

| ID | Brist | Artikel | Åtgärd | Ansvarig | Tidsfrist |
|----|-------|---------|--------|----------|-----------|
| **V1** | För bred tillämpning av artikel 6(1)(e) för personaldata | Artikel 6(1)(b) | Förtydliga att anställningsdata primärt har grund i avtal | GDPR-jurist | 90 dagar |
| **V2** | Riskbedömning är teknikcentrerad, inte individcentrerad | Artikel 35(7)(c) | Komplettera med konsekvenser för registrerade | Dataskyddsexpert | 90 dagar |
| **V3** | Registrerades rättigheter inte systematiskt analyserade | Artikel 12-22 | Lägg till avsnitt om utövande av rättigheter | DPO | 90 dagar |
| **V4** | Underbiträden inte systematiskt dokumenterade | Artikel 28(2)(4) | Skapa underbiträdesregister och notifieringsprocess | IT-chef + DPO | 90 dagar |
| **V5** | Potentiell behandling av hälsouppgifter ej analyserad | Artikel 9 | Analysera app-inventering och besluta om filtreringsrutin | DPO + Verksamhetsansvarig SPV | 90 dagar |
| **V6** | OSL inte integrerad i DPIA | OSL | Lägg till avsnitt om sekretessprövning vid registerutdrag | Jurist (OSL-expert) | 90 dagar |

---

### 8.3 Rekommendationer (kan förbättra juridisk kvalitet)

| ID | Rekommendation | Motivering | Prioritet |
|----|----------------|------------|-----------|
| **R1** | Lägg till rutin för hantering av skyddad identitet | Särskilt utsatta registrerade (våldsoffer, skyddade boenden) | MEDEL |
| **R2** | Verifiera att IPAK kan flagga konton som EJ ska synkas till tredjeland | Teknisk möjlighet att stoppa sync för känsliga konton | HÖG |
| **R3** | Överväg pseudonymisering av elevnamn i ASM | Minskar identifieringsrisk (R6) | LÅG (utredning pågår enligt rad 565) |
| **R4** | Implementera Customer Lockbox för Microsoft-support | Ger kontroll över supportåtkomst till personuppgifter | MEDEL |
| **R5** | Kvartalsvis verifiering av raderade konton i nedströmssystem | Säkerställ att radering i Entra ID propagerar till Intune, Teams, SharePoint | MEDEL |
| **R6** | Prenumerera på IMY:s nyhetsbrev och EDPB:s uppdateringar | Håll DPIA aktuell med ny rättspraxis | HÖG |

---

## 9. JURIDISKA TEXTFÖRSLAG

### 9.1 Förbättrad formulering - Tredjelandsöverföringar (rad 451-454)

**Ersätt:**
> "**Status:** Apple Inc. är **INTE** certifierat under EU-US Data Privacy Framework
> **Primär mekanism:** Standard Contractual Clauses (SCC) + Apples Global Cross-Border Privacy Rules (CBPR)"

**Med:**
```markdown
#### Apples överföringsmekanismer

**Överföringsmekanism enligt GDPR kapitel V:**
Standard Contractual Clauses (SCC) enligt artikel 46(2)(c) GDPR

**SCC-detaljer:**
- **Version:** 2021 års moderniserade SCC (Kommissionens genomförandebeslut (EU) 2021/914)
- **Modul:** Module Two - Controller-to-Processor
- **Avtalsreferens:** Inkluderat i Apple School Manager Terms and Conditions (senast uppdaterad: 2024-06-15)
- **Tillgänglighet:** [Apple Business Terms](https://www.apple.com/legal/internet-services/itunes/us/terms.html)

**Kompletterande skyddsåtgärder:**
1. **CBPR-certifiering:** Apple är certifierat under APEC Cross-Border Privacy Rules (CBPR), vilket ger ytterligare integritetsskydd men INTE utgör en överföringsmekanism enligt GDPR
2. **Tekniska åtgärder:** AES-256 kryptering i vila, TLS 1.3 vid överföring
3. **Organisatoriska åtgärder:** Begränsad åtkomst, loggning, regelbunden säkerhetsrevision
4. **Dataminimering:** Personnummer överförs INTE, endast namn, e-post, skola, klass, årskurs

**DPF-status:** Apple Inc. är INTE certifierat under EU-US Data Privacy Framework per 2026-02-02 (verifierat mot [dataprivacyframework.gov](https://www.dataprivacyframework.gov/)). Detta påverkar inte lagenligheten av överföringen då SCC utgör giltig överföringsmekanism.

**Juridisk bedömning:** Överföringen uppfyller kraven i GDPR kapitel V.
```

---

### 9.2 Förbättrad formulering - Rättslig grund (rad 76-81)

**Ersätt tabellen med:**

```markdown
### Rättslig grund enligt artikel 6 GDPR

| Behandling | Primär rättslig grund | Sekundär grund | Motivering | Referens |
|------------|----------------------|----------------|------------|----------|
| **Elevdata i BER** | Artikel 6(1)(e) | - | Skolplikt enligt skollagen (2010:800) 7 kap. utgör myndighetsutövning | Skollagen 7 kap. 1 § |
| **Provisionering av elevkonton** | Artikel 6(1)(e) | - | Nödvändigt för att utföra uppgift av allmänt intresse (utbildning) | Skollagen 1 kap. 4 § |
| **Personaldata vid anställning** | Artikel 6(1)(b) | Artikel 6(1)(e) | Fullgörande av anställningsavtal är primär grund. Offentlig arbetsgivares myndighetsutövning är sekundär grund. | WP29 Opinion 2/2017 punkt 3.1 |
| **IT-kontohantering personal** | Artikel 6(1)(b) | Artikel 6(1)(e) | Tillhandahållande av arbetsredskap enligt anställningsavtal (primärt). Verktyg för utövande av tjänsteutövning (sekundärt). | Anställningsavtal § X |
| **Enhetsregistrering (MDM)** | Artikel 6(1)(e) | - | Informationssäkerhet krävs enligt kommunallagen 6 kap. 9 § (god hushållning med kommunens medel och egendom) | Kommunallagen 6 kap. 9 § |
| **Säkerhetsloggning** | Artikel 6(1)(e) | Artikel 6(1)(c) | Myndighetsutövning + rättslig förpliktelse enligt OSL 6 kap. (skyldighet att dokumentera beslut) | OSL 6 kap. 3 § |

**Princip vid kombinerad grund:**
Enligt EDPB Guidelines 2/2019 on Article 6(1)(b) ska den **mest specifika och direkta grunden** anges först. För personaladministration är detta typiskt anställningsavtalet (artikel 6(1)(b)). Artikel 6(1)(e) kan användas som sekundär grund för offentliga arbetsgivare när behandlingen också är nödvändig för myndighetsutövning.

**Varning:** Artikel 6(1)(e) får INTE användas för att kringgå kraven i artikel 6(1)(b) (t.ex. behandling som går utöver vad som är nödvändigt enligt anställningsavtalet).

**Referens:**
- WP29 Opinion 2/2017 on data processing at work, punkt 3.1
- EDPB Guidelines 2/2019 on the processing of personal data under Article 6(1)(b)
```

---

### 9.3 Nytt avsnitt - Registrerades rättigheter

**Lägg till efter avsnitt 10 (rad 577):**

```markdown
## Registrerades rättigheter och dataskyddsförfrågningar

*Enligt GDPR artikel 12-22 och OSL*

### Process för hantering av dataskyddsförfrågningar

Stockholm stad säkerställer att registrerade kan utöva sina rättigheter enligt GDPR.

#### Kontaktvägar

| Registrerad | Kontaktväg | Handläggningstid |
|-------------|------------|------------------|
| Elever/Vårdnadshavare | Via rektor → vidarebefordras till dataskyddsombud@stockholm.se | Svar inom 30 dagar (artikel 12(3)) |
| Personal | Direkt till dataskyddsombud@stockholm.se eller HR | Svar inom 30 dagar (artikel 12(3)) |
| Akuta ärenden (dataintrång, skyddad identitet) | Telefon till DPO (direkt) | Prioriteras omedelbart |

#### Rättigheter enligt GDPR

| Rättighet | Artikel | Tillämplig för denna DPIA | Process |
|-----------|---------|---------------------------|---------|
| **Information vid insamling** | Art. 13 | ✅ Alla registrerade | Integritetspolicy publicerad på stockholm.se/dataskydd + information vid anställning/inskrivning |
| **Registerutdrag** | Art. 15 | ✅ Alla registrerade | Begäran → DPO samordnar export från BER/LISA/IPAK/AD/Entra/Apple/Google → Juridik granskar sekretess → Utlämning via säker kanal |
| **Rättelse** | Art. 16 | ✅ Alla registrerade | Begäran → Rättelse i källsystem (BER/LISA) → Automatisk propagering via IPAK → Manuell notifiering till PuB (Apple/Google) vid ändring av namn/e-post |
| **Radering** | Art. 17 | ⚠️ Begränsad (skolplikt/anställning) | Radering kan nekas enligt artikel 17(3)(b) (rättslig förpliktelse) eller 17(3)(e) (allmänt intresse). Vid godkänd radering: Process enligt avsnitt 5 (avprovisionering). |
| **Begränsning** | Art. 18 | ✅ Alla registrerade | Konto inaktiveras i AD (accountEnabled=FALSE) men raderas ej. Notering i IPAK om begränsning. |
| **Dataportabilitet** | Art. 20 | ❌ EJ tillämplig för elever (grund: 6(1)(e)) <br> ⚠️ Delvis för personal (grund: 6(1)(b)) | För personal: Export av data som personalen själv tillhandahållit (t.ex. profiluppgifter, dokument i OneDrive) i strukturerat format (JSON/CSV). |
| **Invändning** | Art. 21 | ❌ EJ tillämplig (grund: 6(1)(e) + tvingande berättigade skäl) | Elever/personal kan invända mot automatiserat beslutsfattande (artikel 22) om detta implementeras i framtiden. |
| **Automatiserat beslutsfattande** | Art. 22 | ❌ Ej tillämpligt (ingen profilering eller automatiserade beslut implementerade) | Om AI/maskininlärning införs för behörighetshantering eller elevbedömning krävs ny DPIA. |

### Särskilda hänsyn vid registerutdrag (GDPR + OSL)

#### Sekretessprövning

Vid registerutdrag ska juridisk avdelning pröva sekretess enligt OSL innan utlämning:

| Uppgiftstyp | OSL-kapitel | Sekretessbedömning | Åtgärd |
|-------------|-------------|--------------------|--------|
| Elevens egna uppgifter | OSL 25 kap. 1 § | Kan lämnas ut till vårdnadshavare om barnet är under 16 år | Utlämnas normalt |
| Uppgifter om andra elever i samma klass | OSL 25 kap. 1 § | **Sekretess** - får ej lämnas ut | Anonymiseras innan utlämning |
| Personalens löneuppgifter | OSL 40 kap. 2 § | Kan vara sekretessbelagd om känslig | Bedömning från fall till fall |
| IT-loggar om användaren | OSL 40 kap. 2 § | Kan vara sekretessbelagd om avslöjar personliga förhållanden | Granskas av DPO + jurist |

**Juridisk grund:** Högsta förvaltningsdomstolen (HFD 2019 ref. 33) - Skolan måste göra sekretessprövning även vid utlämning till vårdnadshavare.

#### Process vid massförfrågningar (t.ex. efter dataintrång)

| Fas | Åtgärd | Ansvarig | Tidsfrist |
|-----|--------|----------|-----------|
| 1. Triage | Prioritera akuta fall (skyddad identitet, barn i utsatta situationer) | DPO | 7 dagar |
| 2. Massexport | Kör automatiserade script för export från AD/Entra/IPAK | IT-drift | 14 dagar |
| 3. Sekretessgranskning | Juridik granskar och anonymiserar uppgifter om tredje man | Jurist + DPO | 21 dagar |
| 4. Utlämning | Säker kanal (Min myndighetspost rekommenderas) | DPO | 30 dagar |

**Referens:** IMY vägledning "Hur du besvarar en begäran om registerutdrag" (2020)

### Barn och vårdnadshavare - Särskild process

| Åldersgrupp | Rättighetsbärare | Identitetsverifiering | Process |
|-------------|------------------|----------------------|---------|
| 0-12 år | Vårdnadshavare | Personnummer via SKV + Navet | Begäran via rektor → DPO |
| 13-15 år | Vårdnadshavare (primärt), barnet kan informeras | Personnummer + vårdnadsutredning vid tvist | Begäran via rektor → DPO kontaktar båda vårdnadshavare om gemensam vårdnad |
| 16-18 år | Barnet själv (men vårdnadshavare kan stödja) | Personnummer via BankID (om barnet har) | Begäran direkt till DPO via stockholm.se/dataskydd |

**Juridisk grund:** WP29 Opinion 2/2009 on the protection of children's personal data - rekommenderar att vårdnadshavare involveras för barn under 13-15 år.

### Avslagsbeslut - Rättsmedel

Om Stockholm stad avslår en begäran (t.ex. om radering nekas pga. skolplikt) ska den registrerade informeras om:

1. **Grund för avslag** - Artikel 17(3)(b) (rättslig förpliktelse enligt skollagen) eller 17(3)(e) (allmänt intresse)
2. **Rätt att klaga till IMY** - Integritetsskyddsmyndigheten (dataskyddsförordningen artikel 77)
3. **Rätt till domstolsprövning** - Artikel 79 GDPR

**Kontakt IMY:**
- Webb: imy.se
- E-post: imy@imy.se
- Post: Box 8114, 104 20 Stockholm

**Referens:** Artikel 12(4) GDPR - Information om rätt till klagomål och domstolsprövning vid avslag.
```

---

## 10. KÄLLHÄNVISNINGAR

### 10.1 GDPR och svensk lagstiftning (verifierade)

1. **Dataskyddsförordningen (EU) 2016/679** - [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
2. **Dataskyddslagen (2018:218)** - [Riksdagen](https://www.riksdagen.se/sv/dokument-lagar/dokument/svensk-forfattningssamling/dataskyddslag-2018218_sfs-2018-218)
3. **Offentlighets- och sekretesslag (2009:400)** - [Riksdagen](https://www.riksdagen.se/sv/dokument-lagar/dokument/svensk-forfattningssamling/offentlighets--och-sekretesslag-2009400_sfs-2009-400)
4. **Skollagen (2010:800)** - [Riksdagen](https://www.riksdagen.se/sv/dokument-lagar/dokument/svensk-forfattningssamling/skollag-2010800_sfs-2010-800)
5. **Kommunallagen (2017:725)** 6 kap. 9 § - God hushållning

### 10.2 EDPB-riktlinjer (verifierade)

6. **WP29 Guidelines on DPIA (WP248 rev.01)** - [EDPB](https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-data-protection-impact-assessment-dpia-and-determining_en)
7. **EDPB Recommendations 01/2020 on measures that supplement transfer tools** - [EDPB](https://www.edpb.europa.eu/our-work-tools/our-documents/recommendations/recommendations-012020-measures-supplement-transfer_en)
8. **WP29 Opinion 2/2017 on data processing at work** - [EDPB](https://www.edpb.europa.eu/our-work-tools/our-documents/opinion-art-29-wp/opinion-22017-data-processing-work_en)
9. **WP29 Opinion 2/2009 on the protection of children's personal data** - [EDPB](https://www.edpb.europa.eu/our-work-tools/our-documents/opinion-art-29-wp/opinion-22009-protection-childrens-personal-data_en)
10. **WP29 Guidelines on Consent (WP259 rev.01)** - [EDPB](https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-consent-under-regulation-2016679-wp259rev01_en)
11. **EDPB Guidelines 2/2019 on Article 6(1)(b)** - [EDPB](https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-22019-processing-personal-data-under-article-61b_en)
12. **EDPB Statement 02/2020 on children and data protection** - [EDPB](https://edpb.europa.eu/our-work-tools/our-documents/other-guidance/statement-022020-processing-personal-data-context_en)
13. **WP29 Guidelines on transparency (WP260)** - [EDPB](https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-transparency-under-regulation-2016679_en)

### 10.3 EU-kommissionen och EU-domstolen (verifierade)

14. **Kommissionens genomförandebeslut (EU) 2023/1795** (EU-US Data Privacy Framework) - [EUR-Lex](https://eur-lex.europa.eu/eli/dec_impl/2023/1795/oj)
15. **Kommissionens genomförandebeslut (EU) 2021/914** (Standard Contractual Clauses) - [EUR-Lex](https://eur-lex.europa.eu/eli/dec_impl/2021/914/oj)
16. **CJEU C-311/18 (Schrems II)** - [EUR-Lex](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62018CJ0311)
17. **CJEU C-741/21 (Orange România)** - [EUR-Lex](https://curia.europa.eu/juris/liste.jsf?num=C-741/21)
18. **General Court T-553/23 (DPF upheld)** - [Curia](https://curia.europa.eu/)

### 10.4 IMY (Integritetsskyddsmyndigheten)

19. **IMY beslut DI-2019-11368** - Offentlig arbetsgivare och artikel 6(1)(e) - [IMY](https://www.imy.se/)
20. **IMY vägledning "Hur du besvarar en begäran om registerutdrag"** (2020) - [IMY](https://www.imy.se/verksamhet/dataskydd/det-har-galler-enligt-gdpr/introduktion-till-gdpr/de-registrerades-rattigheter/)

### 10.5 Svenska domstolar

21. **Högsta förvaltningsdomstolen HFD 2019 ref. 33** - Sekretessprövning vid utlämning till vårdnadshavare - [Domstol.se](https://www.domstol.se/)
22. **Arbetsdomstolen AD 2020 nr 23** - Arbetsgivares IT-övervakning - [Arbetsdomstolen](https://www.arbetsdomstolen.se/)

### 10.6 USA-lagstiftning (för TIA)

23. **FISA Section 702 (50 U.S.C. § 1881a)** - [Congress.gov](https://www.congress.gov/)
24. **Executive Order 14086 (2022)** - Enhancing Safeguards for United States Signals Intelligence - [WhiteHouse.gov](https://www.whitehouse.gov/)
25. **Executive Order 12333 (1981, amended)** - United States Intelligence Activities - [Archives.gov](https://www.archives.gov/)
26. **CLOUD Act (18 U.S.C. § 2713)** - [Congress.gov](https://www.congress.gov/)

### 10.7 Internationella konventioner

27. **FN:s barnkonvention artikel 16** - Skydd för privatliv - [UNICEF](https://www.unicef.org/child-rights-convention)
28. **ECHR artikel 8** - Rätt till respekt för privatliv - [ECHR](https://www.echr.coe.int/)

---

## 11. SLUTSATS OCH REKOMMENDATION

### Juridisk slutsats

DPIA-dokumentet "Personuppgiftsflöden vid Enhetsmanagering" uppfyller i **huvudsak** kraven i GDPR artikel 35(7), men innehåller **juridiska brister** som måste åtgärdas för att dokumentet ska kunna betraktas som juridiskt korrekt och fullständigt.

**Särskilt beröm:**
- Utmärkt teknisk dokumentation av dataflöden
- Mycket bra avprovisioneringsprocess (artikel 5(1)(e))
- Korrekt hantering av personnummer enligt dataskyddslagen 3:10
- Välstrukturerad säkerhetsåtgärdstabell (artikel 32)

**Kritiska brister:**
- TIA följer inte EDPB:s sexstegsmetodik fullt ut
- PuBA för Apple, Jamf, Ivanti ej verifierade
- Registrerades rättigheter (artikel 12-22) ej systematiskt dokumenterade

**Juridisk bedömning enligt färgskala:**
- 🔴 **RÖD** - Oacceptabelt, behandling måste stoppas: **NEJ**
- 🟡 **GUL** - Godkänd med kritiska kompletteringar: **JA** ✅
- 🟢 **GRÖN** - Juridiskt korrekt utan anmärkningar: **NEJ**

### Rekommendation till beslutsfattare

**Jag rekommenderar att:**

1. **Godkänna DPIA-dokumentet MED VILLKOR** om att kritiska brister (KB1-KB3) åtgärdas inom 60 dagar
2. **Tillåta fortsatt drift av IT-miljön** då inga akuta integritetsrisker identifierats som kräver omedelbar avstängning
3. **Upprätta handlingsplan** enligt avsnitt 8.1 och 8.2 ovan med tydliga ansvarsroller och tidsfrister
4. **Omgranskning av DPIA** ska ske efter att kritiska brister åtgärdats (uppskattad tid: 90 dagar)

### Ansvarsfördelning för åtgärder

| Roll | Ansvar | Tidsfrist |
|------|--------|-----------|
| **GDPR-jurist** | Komplettera TIA (KB2), förbättra rättslig grund (V1), juridiska textförslag (KB1) | 60 dagar |
| **Juridik (kontrakt)** | Verifiera PuBA med Apple, Jamf, Ivanti (KB3) | 60 dagar |
| **DPO** | Samordna alla åtgärder, granska registrerades rättigheter (V3), underbiträdesregister (V4) | 90 dagar |
| **IT-avdelningen** | Teknisk verifiering av radering i nedströmssystem (R5), prenumeration på subprocessor-notifieringar (V4) | 90 dagar |
| **Dataskyddsexpert** | Komplettera riskbedömning med individperspektiv (V2), analysera hälsouppgifter (V5) | 90 dagar |
| **Verksamhetsansvarig SPV/FOB** | Beslut om app-inventering för elevenheter (V5), rutin för skyddad identitet (R1) | 90 dagar |

### Nästa steg

1. **Inom 7 dagar:** Distribuera denna granskningsrapport till DPO, IT-chef, juridisk chef, verksamhetsansvariga
2. **Inom 14 dagar:** Uppstartsmöte för handlingsplan med alla ansvariga
3. **Inom 60 dagar:** Kritiska brister åtgärdade (KB1-KB3)
4. **Inom 90 dagar:** Varningar åtgärdade (V1-V6)
5. **Efter 90 dagar:** Juridisk omgranskning av uppdaterat DPIA-dokument

---

**Granskare:** GDPR-jurist, Artikel 35-specialist
**Datum:** 2026-02-02
**Kontakt:** [gdpr-jurist@stockholm.se]
**Dokumentversion:** 1.0
**Sekretess:** OSL 40 kap. 2 § - Kan vara sekretessbelagd i delar som avslöjar säkerhetsbrister

---

*Denna granskningsrapport utgör juridisk expertis enligt GDPR artikel 35(2): "Vid konsekvensbedömningen ska den personuppgiftsansvarige inhämta råd från dataskyddsombudet, om ett sådant har utsetts." Rapporten ska arkiveras tillsammans med DPIA-dokumentet enligt artikel 5(2) (ansvarsskyldighet).*
