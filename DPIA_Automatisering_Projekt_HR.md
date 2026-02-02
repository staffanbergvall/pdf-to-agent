# Personuppgiftsbehandling: Microsoft 365 Automatisering, Projekt & HR-tjanster

## Sammanfattning for DPIA

Detta dokument beskriver vilka personuppgifter som behandlas av Microsoft 365-tjanster inom automatisering, projekthantering och HR-analys. Dokumentet ar framtaget for att stodja en konsekvensbedoming avseende dataskydd (DPIA) enligt GDPR artikel 35.

---

## 1. Microsoft Power Automate

**Beskrivning:** Power Automate ar en molntjanst for att skapa automatiserade arbetsfloden (kallade "floden") som kopplar samman olika appar och tjanster. Tjansten gor det mojligt att automatisera repetitiva uppgifter utan programmering.

### Personuppgifter som behandlas

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Anvandarkonto (Microsoft Entra ID) | X |  | Autentisering och behorighet |
| E-postadress | X |  | Identifiering av anvandare och notifieringar |
| Korningshistorik (run history) | X |  | Loggning av flodeskorningar for felsokning och revision |
| Aktivitetsflode | X |  | Visa anvandares aktiviteter och misslyckade korningar |
| Anslutningsuppgifter | X |  | Lagra autentiseringstoken for kopplingar till externa system |
| Flodesinnehall (triggers, actions) | X |  | Definiera arbetsflodets logik |
| IP-adress | X |  | Sakerhetsloggning |
| Systemgenererade loggar | X |  | Teknisk felsokning och revision |
|  | | X | Anpassade data som anvandaren valjer att behandla i floden |
| Personuppgifter fran externa kallor |  | X | Data som hamtas via connectors (t.ex. SharePoint, e-post) |
| Anpassade anslutningar |  | X | Kopplingar till egna API:er och system |

### Dataminimering
- **Korningshistorik:** Raderas automatiskt efter 28 dagar
- **Aktivitetsflode:** Raderas automatiskt efter 28 dagar
- **Licenshantering:** Genom att inte tilldela Power Automate-licens till en anvandare undantas denna fran behandling
- **Data Loss Prevention (DLP):** Administratorer kan skapa policyer som begransar vilka connectors som far anvandas tillsammans

### Microsoft Learn
https://learn.microsoft.com/en-us/power-automate/privacy-dsr-summary

---

## 2. Microsoft Power Automate i Microsoft 365

**Beskrivning:** Power Automate som ingar i Microsoft 365-licenser (tidigare "Flow i Office 365") har samma grundfunktionalitet men med begraensningar i antal korningar och tillgang till premium-connectors.

### Personuppgifter som behandlas

Samma kategorier som Power Automate standalone (se ovan), med foljande skillnader:

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Microsoft 365-anvandarprofil | X |  | Koppling till organisationens identitetshantering |
| Teams-aktivitet |  | X | Om floden triggas av eller interagerar med Teams |
| SharePoint-data |  | X | Om floden anvander SharePoint som datakalla |
| Outlook-data |  | X | Om floden hanterar e-post eller kalender |

### Dataminimering
- Samma som for Power Automate standalone
- Begransad till connectors som ingar i Microsoft 365-licensen
- Organisationen kan begransar tillgang via DLP-policyer

### Microsoft Learn
https://learn.microsoft.com/en-us/power-platform/admin/wp-compliance-data-privacy

---

## 3. Microsoft Power Apps

**Beskrivning:** Power Apps ar en tjanst for att bygga egna affarstillämpningar (appar) utan traditionell programmering. Apparna kan hantera data fran manga olika kallor och distribueras till webblasare och mobila enheter.

### Personuppgifter som behandlas

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Anvandarkonto (Microsoft Entra ID) | X |  | Autentisering och behorighet |
| E-postadress | X |  | Identifiering och delning av appar |
| Miljobehorigheter | X |  | Styrning av vem som kan skapa/anvanda appar |
| App-metadata (skapare, andringsdatum) | X |  | Hantering och revision av appar |
| Anslutningar och tokens | X |  | Autentisering mot datakallor |
| Gateway-information |  | X | For appar som ansluter till lokala datakallor |
| Anpassade connectors |  | X | Egenutvecklade kopplingar |
| Anvandarinstallningar | X |  | Personliga preferenser for appupplevelsen |
| Notifieringar | X |  | Meddelanden om delade appar etc. |
| Kunddata i Dataverse |  | X | Affarsdata som organisationen valjer att lagra |

### Dataminimering
- **Licenshantering:** Ta bort Power Apps-licens for att exkludera anvandare
- **Miljoer:** Separera data i olika miljoer for att begransar atkomst
- **DLP-policyer:** Styrning av vilka datakallor som far kombineras
- **Dataverse-sakerhet:** Rollbaserad atkomstkontroll pa rad- och fältniva

### Microsoft Learn
https://learn.microsoft.com/en-us/power-platform/admin/powerapps-privacy-dsr-guide

---

## 4. Power Apps i Microsoft 365

**Beskrivning:** Power Apps-funktionalitet som ingar i Microsoft 365-licenser med begraensningar jamfort med fristende licenser.

### Personuppgifter som behandlas

Samma som Power Apps standalone, med foljande tillägg:

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Microsoft 365-gruppmedlemskap | X |  | Delning och behorigheter |
| SharePoint-listdata |  | X | Vanlig datakalla for M365-appar |

### Dataminimering
- Begraensad till standard-connectors
- Integrerad med organisationens Microsoft 365-styrning

### Microsoft Learn
https://learn.microsoft.com/en-us/power-platform/guidance/adoption/compliance

---

## 5. Microsoft Power Platform (overgripande)

**Beskrivning:** Power Platform ar samlingsnamnet for Power Apps, Power Automate, Power BI, Power Pages och Microsoft Copilot Studio. Plattformen delar gemensamma administrations- och sakerhetsfunktioner.

### Personuppgifter som behandlas pa plattformsniva

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Anvandarkonto | X |  | Identitet och atkomst |
| E-postadress | X |  | Kommunikation och notifieringar |
| Miljobehorigheter | X |  | Rollbaserad atkomstkontroll |
| Revisionsloggar | X |  | Sparbarhet och efterlevnad |
| Telemetridata | X |  | Tjänstförbättring och felsokning |
| IP-adresser | X |  | Sakerhet och geografisk begransning |
| Dataverse-data |  | X | Centraliserad datalagring for affärsdata |

### Connector-exponering av personuppgifter

**VIKTIGT:** Power Platform-connectors kan exponera personuppgifter fran externa system. Organisationen maste noggrant utvärdera vilka connectors som tillats:

| Connector-typ | Potentiell personuppgiftsexponering |
|--------------|--------------------------------------|
| SharePoint | Dokument, metadata, anvandarprofiler |
| Exchange/Outlook | E-post, kalender, kontakter |
| SQL Server | Databaser med kunddata |
| Salesforce | CRM-data med personuppgifter |
| LinkedIn | Professionella profiler |
| Twitter/X | Offentliga inlagg och användardata |
| Azure AD | Anvandarprofiler, gruppmedlemskap |

### Dataminimering
- **DLP-policyer:** Kategorisera connectors som "affarsdata", "ej affärsdata" eller "blockerad"
- **Miljoisolering:** Separera produktions- och utvecklingsdata
- **Virtual Network (VNet):** Begransar utgaende trafik till specifika natverk
- **Kundhanterade krypteringsnycklar:** For organisationer med hogre krav

### Microsoft Learn
https://learn.microsoft.com/en-us/power-platform/admin/wp-compliance-data-privacy

---

## 6. Microsoft Project for the web

**Beskrivning:** Project for the web ar Microsofts moderna projekthanteringstjanst, byggd pa Power Platform och Dataverse. Tjansten ersatter delar av traditionella Project Online.

### Personuppgifter som behandlas

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Anvandarkonto | X |  | Identitet och atkomst |
| E-postadress | X |  | Delning och notifieringar |
| Resursnamn | X |  | Identifiera vem som ar tilldelad uppgifter |
| Uppgiftstilldelningar | X |  | Koppla personer till projektuppgifter |
| Skapare/Andrare av objekt | X |  | Revision och ansvarighet |
| Microsoft 365-gruppmedlemskap | X |  | Projektdelning och behorigheter |
| Anpassade fält |  | X | Organisationsspecifik data om resurser |
| Arbetsscheman |  | X | Arbetstider och ledighet |

### Data lagrad i Dataverse

All projektdata lagras i Dataverse, vilket innebar att organisationen har full kontroll over:
- Vilka fält som anvands
- Sakerhetskonfiguration
- Export och radering av data

### Dataminimering
- **Avaktivera tjansten:** Administratorer kan stanga av Project for the web per anvandare
- **Dataverse-roller:** Begransar vilka som kan se/redigera projektdata
- **Undvik personnummer/personnummerliknande data:** Anvand inte kansliga uppgifter i anpassade fält

### Microsoft Learn
https://learn.microsoft.com/en-us/project-for-the-web/export-user-data-from-project-for-the-web

---

## 7. Microsoft Project Online

**Beskrivning:** Project Online ar den traditionella projekthanteringstjansten, byggd pa SharePoint Online. Tjansten tillhandahaller omfattande funktioner for portfoljhantering, resursplanering och tidsrapportering.

**OBS:** Microsoft har annonserat att Project Online kommer att pensioneras i september 2026.

### Personuppgifter som behandlas

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Anvandarkonto | X |  | Identitet och atkomst |
| E-postadress | X |  | Notifieringar och kommunikation |
| Resursnamn | X |  | Identifiera projektresurser |
| Resurskod |  | X | Organisationens interna personnummer |
| E-postadress for resurs | X |  | Kommunikation med resurser |
| Befattning/Titel |  | X | Beskrivning av resursens roll |
| Standardtimpris |  | X | Kostnadsberakning |
| Övertidstimpris |  | X | Kostnadsberakning |
| Resursgrupp |  | X | Kategorisering av resurser |
| Bokningstyp | X |  | Engagerad eller forelagen resursallokering |
| Tidrapportdata |  | X | Rapporterad arbetstid |
| Uppgiftstilldelningar | X |  | Vem som utfor vilka uppgifter |
| Faktisk arbetad tid |  | X | Uppfoljning av projektframsteg |
| Projekthistorik | X |  | Revisionsloggar |

### Tidsrapportering (Timesheets)

Om organisationen anvander tidsrapportering i Project Online behandlas:

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Rapporterad tid per dag | X |  | Tidsuppfoljning |
| Tidrapportansvarig | X |  | Godkannandehierarki |
| Tidrapportstatus | X |  | Arbetsflodesstatus |
| Kommentarer |  | X | Forklaringar till rapporterad tid |

### Dataminimering
- **Behorigheter:** Granulär kontroll via SharePoint-behorigheter
- **Resurssynlighet:** Begransar vilka resurser som visas for projektledare
- **Tidrapportinställningar:** Konfigurerar vilka uppgifter som kraver tidsrapportering
- **Dataretenion:** Implementera rutiner for att radera gammal projektdata

### Microsoft Learn
https://learn.microsoft.com/en-us/projectonline/export-user-data-from-project-online

---

## 8. Microsoft Viva

**Beskrivning:** Microsoft Viva ar en svit av medarbetarupplevelse-appar integrerade i Microsoft Teams. Sviten inkluderar Viva Insights, Viva Learning, Viva Connections, Viva Engage, Viva Glint, Viva Pulse och Viva Goals.

### 8.1 Viva Insights - Personliga insikter

**Beskrivning:** Viva Insights (personliga insikter) ger enskilda medarbetare insikter om sina egna arbetsmönster baserat pa Microsoft 365-data. Ingen chef eller kollega kan se en individs personliga insikter.

#### Personuppgifter som behandlas

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| E-postmetadata (avsandare, mottagare, tid) | X |  | Berakna e-posttid |
| Kalendermetadata (mötestid, deltagare) | X |  | Berakna motestid |
| Teams-chatt/samtal-metadata | X |  | Berakna samarbetstid |
| Arbetstidsinstallningar | X |  | Definiera arbetstid vs. overtid |

**VIKTIGT:** Viva Insights behandlar ALDRIG:
- Innehall i e-postmeddelanden (brodt eller amnesrad, men anvands endast for klassificering av motestyper)
- Bilagor
- Chatt-innehall

#### Dataminimering
- **Opt-out:** Anvandare kan sjalva valja bort personliga insikter
- **Licenshantering:** Ta bort Viva Insights-licens for att exkludera anvandare
- **Standardinstallning:** Kan konfigureras sa att anvandare maste aktivt valja att delta (opt-in)

### 8.2 Viva Insights - Organisations- och chefinsikter

**Beskrivning:** Aggregerade insikter for chefer och ledare om teamets arbetsmönster. All data ar aggregerad och anonymiserad.

#### Personuppgifter som behandlas

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Samarbetsmetadata | X |  | Berakna team-metriker |
| Organisationsdata (avdelning, chef, titel) |  | X | Gruppera metriker efter organisationsstruktur |
| Rapporteringshierarki | X |  | Avgora vilka insikter en chef ser |

#### Skyddsatgarder
- **Minsta gruppstorlek:** Standardinstallning 5 personer (kan okas)
- **Differential privacy:** Matematisk teknik som forhindrar identifiering av individer
- **Maskerade fordelningar:** Dojer resultat nar "nastan alla" eller "nastan ingen" uppfyller ett kriterium

### 8.3 Viva Insights - Avancerad analys

**Beskrivning:** Analytiker med serskild behorighet kan skapa egna analyser pa rad-niva. Denna funktion kraver extra licensiering och noggrann styrning.

#### Personuppgifter som behandlas

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Krypterad personidentifierare | X |  | Pseudonymiserad identitet |
| Samarbetsmetriker per person | X |  | Detaljerad analys |
| Organisationsattribut |  | X | Segmentering av analyser |

**VARNING:** Aven med krypterad identifierare kan kombinationer av attribut gora det mojligt att identifiera individer. Organisationen maste genomfora DPIA innan avancerad analys aktiveras.

### 8.4 Viva Glint

**Beskrivning:** Viva Glint ar en tjanst for medarbetarenkat och pulsmätningar.

#### Personuppgifter som behandlas

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| E-postadress | X |  | Skicka enkatinbjudningar |
| Namn |  | X | Personalisering av inbjudningar |
| Avdelning/Team |  | X | Gruppering av resultat |
| Chef |  | X | Hierarkisk rapportering |
| Anstallningsform |  | X | Segmentering |
| Enkatsvar |  | X | Feedbackdata |
| Kommentarer |  | X | Fritextsvar |

#### Konfidentialitet
- **Konfidentiella enkater:** Standardinstallning med minsta troskel pa 3 svar
- **Identifierbara enkater:** Finns som alternativ (t.ex. exitenkat)
- **Kommentartroskel:** Kan sättas hogre for att skydda kvalitativa svar

### 8.5 Viva Learning

**Beskrivning:** Larandeplattform integrerad i Teams.

#### Personuppgifter som behandlas

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Anvandarkonto | X |  | Atkomst till innehall |
| Bokmarken |  | X | Spara kurser for senare |
| Senast visade |  | X | Fortsätta där anvandaren slutade |
| Tilldelade kurser |  | X | Chef-tilldelningar |
| Slutforda kurser |  | X | Uppfoljning av larande |
| Rekommendationer |  | X | Personliga forslag |

### 8.6 Viva Connections

**Beskrivning:** Personaliserad startportal i Teams.

#### Personuppgifter som behandlas

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Anvandarkonto | X |  | Personalisering |
| Gruppmedlemskap | X |  | Malstyrt innehall |
| Avdelning/Plats |  | X | Relevant nyheter och resurser |

### Övergripande Viva-dataminimering

- **Licenshantering:** Alla Viva-appar kan styras via licenstilldelning
- **Administratorskontroller:** Varje app har specifika on/off-installningar
- **Data residency:** Data lagras baserat pa klientorganisationens geografiska plats (EU eller US)

### Microsoft Learn (Viva)
https://learn.microsoft.com/en-us/viva/viva-privacy
https://learn.microsoft.com/en-us/viva/insights/advanced/privacy/privacy
https://learn.microsoft.com/en-us/viva/glint/setup/gdpr-special-categories

---

## Sammanfattande tabell: Obligatoriska personuppgifter per tjanst

| Tjanst | Anvandarkonto | E-post | Samarbetsdata | Resurstilldelning | Tidrapporter | Enkatsvar |
|--------|:-------------:|:------:|:-------------:|:-----------------:|:------------:|:---------:|
| Power Automate | X | X |  |  |  |  |
| Power Apps | X | X |  |  |  |  |
| Power Platform | X | X |  |  |  |  |
| Project for web | X | X |  | X |  |  |
| Project Online | X | X |  | X | X |  |
| Viva Insights | X | X | X |  |  |  |
| Viva Glint | X | X |  |  |  | X |
| Viva Learning | X |  |  |  |  |  |

---

## Rekommendationer for dataminimering

### Generella atgarder

1. **Licensstyrning:** Tilldela endast licenser till de anvandare som faktiskt behover tjansten
2. **DLP-policyer:** Implementera dataforlustskyddspolicyer for hela Power Platform
3. **Miljoer:** Separera produktionsdata fran utveckling/test
4. **Revision:** Aktivera och overvaka revisionsloggar
5. **Retentionspolicyer:** Definiera hur lange data ska bevaras

### Specifika atgarder per tjanst

| Tjanst | Viktigaste dataminimeringsatgard |
|--------|-----------------------------------|
| Power Automate | DLP-policyer for connectors |
| Power Apps | Dataverse-sakerhetsroller |
| Project Online | Begransar resursinformation till nodvandigt |
| Viva Insights | Oka minsta gruppstorlek, aktivera opt-in |
| Viva Glint | Oka konfidentialitetstrosklar |

---

## Juridiska övervaganden

### Laglig grund for behandling

For de flesta av dessa tjanster ar den lagliga grunden:
- **Artikel 6(1)(b)** - Fullgorande av avtal (anstallningsavtal)
- **Artikel 6(1)(f)** - Berattigat intresse (effektiv verksamhetsstyrning)

For Viva Insights organisations-/chefinsikter och Viva Glint kan det vara lmpligt att overväga:
- **Artikel 6(1)(a)** - Samtycke (sarskilt om analysen gar utover normal verksamhetsstyrning)

### Arbetsrattsliga övervaganden

I Sverige och manga EU-lander kan anvandning av verktyg som Viva Insights kraver:
- Information till anstallda (MBL)
- Eventuellt samrad med fackliga organisationer
- Tydlig kommunikation om hur data anvands

### Dataskyddsombud (DPO)

Radfragas alltid organisationens dataskyddsombud innan implementering av:
- Viva Insights avancerad analys
- Identifierbara enkater i Viva Glint
- Detaljerad tidsrapportering i Project Online

---

## Kallor och referenser

1. Microsoft Trust Center: https://www.microsoft.com/trust-center
2. Service Trust Portal: https://servicetrust.microsoft.com
3. Power Platform Admin Documentation: https://learn.microsoft.com/en-us/power-platform/admin/
4. Viva Privacy Documentation: https://learn.microsoft.com/en-us/viva/viva-privacy
5. Microsoft Data Protection Addendum: https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA

---

*Dokument skapat: 2026-02-02*
*Version: 1.0*
*Syfte: Underlag for DPIA enligt GDPR artikel 35*
