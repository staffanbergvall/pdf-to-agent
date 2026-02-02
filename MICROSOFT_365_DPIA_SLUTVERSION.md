# Microsoft 365 Personuppgiftsbehandling
## Komplett DPIA-underlag för Stockholm stad

**Version:** 3.1 (Korrigerad)
**Datum:** 2026-02-02
**Senast uppdaterad:** 2026-02-02 (Kritiska korrigeringar implementerade)
**Syfte:** Kartläggning av personuppgifter för konsekvensbedömning enligt GDPR artikel 35

**ÄNDRINGSLOGG VERSION 3.1:**
| Ändring | Beskrivning |
|---------|-------------|
| Defender XDR | Ta bort artikel 6.1(f) - svenska kommuner får ej använda "berättigat intresse" |
| TIA-process | Lagt till EDPB:s sexstegsmodell och TIA-mall |
| Anthropic | Lagt till instruktion för inaktivering i M365 Admin Center |
| Entra ID | Lagt till varning om 7 dagars retention och Azure Monitor-krav |
| Viva Insights | Förtydligat MBL-krav och artikel 9-risk |
| Project Online | Lagt till avvecklingsvarning (september 2026) |
| Power Platform | Lagt till obligatoriska DLP-policies |
| Rättslig grund | Förstärkt artikel 6.1(e) med svenska lagar |

---

## Innehåll

1. [Sammanfattning](#sammanfattning)
2. [Tjänsteöversikt](#tjänsteöversikt)
3. [Juridisk analys](#juridisk-analys)
4. [Licenser och kostnader](#licenser-och-kostnader)
5. [Åtgärdsplan](#åtgärdsplan)
6. [Ordlista](#ordlista)
7. [Referenser](#referenser)

---

# Sammanfattning

## Vad dokumentet innehåller

Detta dokument kartlägger personuppgiftsbehandling för **32 Microsoft 365-tjänster**. För varje tjänst anges:

- Vilka personuppgifter som behandlas
- Vilka uppgifter som är **obligatoriska** (krävs för funktionen)
- Vilka uppgifter som är **valbara** (kan stängas av)
- **Rättslig grund** enligt GDPR artikel 6
- **Licenskrav** (minsta och rekommenderad)
- Möjligheter till **dataminimering**
- Länk till **officiell dokumentation**

## Kritiska fynd

| Område | Status | Åtgärd |
|--------|--------|--------|
| Microsoft DPA (biträdesavtal) | Måste verifieras | Juridisk avdelning bekräftar att avtal finns |
| Copilot och Anthropic | Högrisk - data skickas till USA | Transfer Impact Assessment krävs |
| Diagnostikdata | Samlas in i överflöd | Ändra till "Required"-nivå |
| Viva Insights | Kan avslöja hälsomönster | DPIA + MBL-förhandling före aktivering |
| EU Data Boundary | Bör aktiveras | Minimerar USA-överföringar |

## Rekommenderade licenser

| Användartyp | Licens | Pris (ca/månad) |
|-------------|--------|-----------------|
| Grundläggande kommunikation | Business Basic | 60 kr |
| Administrativ personal | Microsoft 365 E3 | 360 kr |
| IT-säkerhet och compliance | Microsoft 365 E5 | 570 kr |
| Fältpersonal | Microsoft 365 F3 | 85 kr |

## Dataminimering - vad kan stängas av?

| Inställning | Påverkar | Var ändras det |
|-------------|----------|----------------|
| Diagnostikdata → "Required" | Alla M365-appar | Group Policy eller Cloud Policy |
| Connected Experiences (analyze) | Copilot, Designer, Editor | Cloud Policy |
| Viva Insights | E-post- och kalenderanalys | Microsoft 365 Admin Center |
| Mötesinspelningar | Teams | Teams Admin Center |
| Enhanced Device Inventory | Intune | Intune Admin Center |

---

# Tjänsteöversikt

## 1. Kommunikation och samarbete

### 1.1 Exchange Online

**Vad det är:** Molnbaserad e-posttjänst för e-post, kalender, kontakter och uppgifter.

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| E-postadress | Ja | | Identifiering och leverans |
| Visningsnamn | Ja | | Identifiering i adressbok |
| E-postinnehåll och bilagor | Ja | | Meddelandeleverans |
| Kalenderdata | Ja | | Schemaläggning |
| IP-adress vid inloggning | Ja | | Säkerhet |
| Granskningsloggar | | Ja | Efterlevnad och spårbarhet |
| Viva Insights-data | | Ja | Produktivitetsanalys |
| Diagnostikdata (Optional) | | Ja | Microsofts produktförbättring |

**Dataminimering:** Stäng av Viva Insights, sätt diagnostik till "Required", begränsa loggning av ämnesrader.

**Rättslig grund:** Artikel 6.1(e) GDPR - uppgift av allmänt intresse.

E-post är central för myndighetskommunikation och stöds av:
- **Kommunallagen (2017:725)** - kommunens lagstadgade uppgifter
- **Offentlighets- och sekretesslagen (2009:400)** - diarieföring och allmänna handlingar
- **Arkivlagen (1990:782)** - bevarande av allmänna handlingar

Kompletterande grund: Artikel 6.1(c) vid arkivering enligt Arkivlagen.

**Licens:** Ingår i alla Microsoft 365-planer. Plan 2 (100 GB, obegränsad arkivering) ingår i E3/E5.

**Dokumentation:** https://learn.microsoft.com/en-us/compliance/regulatory/gdpr-dpia-office365

---

### 1.2 Microsoft Teams

**Vad det är:** Samarbetsplattform för chatt, möten, samtal och fildelning.

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Användaridentitet | Ja | | Inloggning |
| Chattmeddelanden | Ja | | Kommunikation |
| Mötesmetadata (tid, deltagare) | Ja | | Möteshantering |
| Röst- och videodata | Ja | | Realtidskommunikation |
| Närvarostatus | Ja | | Visa tillgänglighet |
| Mötesinspelningar | | Ja | Arkivering |
| Transkriptioner | | Ja | Tillgänglighet |
| Diagnostikdata (Optional) | | Ja | Produktförbättring |

**Dataminimering:** Blockera inspelningar, inaktivera transkription, sätt diagnostik till "Required".

**Rättslig grund:** Artikel 6.1(e) - nödvändig för myndighetens interna samverkan. Vid inspelningar måste användare informeras enligt artikel 13.

**Licens:** Ingår i alla Microsoft 365-planer. Teams Premium (avancerade mötesfunktioner) är tilläggslicens.

**Dokumentation:** https://learn.microsoft.com/en-us/microsoftteams/privacy/policy-control-overview

---

### 1.3 SharePoint Online

**Vad det är:** Dokumenthantering, intranät och samarbetswebbplatser.

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Användaridentitet | Ja | | Behörighetskontroll |
| Användarprofildata | Ja | | Presentation i organisation |
| Dokumentinnehåll | Ja | | Lagring och delning |
| Behörighetsdata | Ja | | Åtkomstkontroll |
| Aktivitetsloggar | Ja | | Efterlevnad |
| Sökhistorik | | Ja | Förbättrade sökresultat |
| Webbplatsanalys | | Ja | Användningsinsikter |

**Dataminimering:** Begränsa synliga profilegenskaper, korta lagringstid för loggar.

**Rättslig grund:** Artikel 6.1(e) - dokumenthantering enligt Lag om kommuners informationshantering. Artikel 6.1(c) vid arkivering.

**Licens:** Plan 1 i Business Basic/E1. Plan 2 (obegränsad lagring) i E3/E5.

**Dokumentation:** https://learn.microsoft.com/en-us/sharepoint/compliant-environment

---

### 1.4 Microsoft OneDrive

**Vad det är:** Personlig molnlagring och filsynkronisering.

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Användaridentitet | Ja | | Ägarskap |
| Filinnehåll | Ja | | Lagring |
| Filmetadata | Ja | | Filhantering |
| Delningsinformation | Ja | | Åtkomstkontroll |
| Synkroniseringsstatus | Ja | | Hantering av synkronisering |
| Aktivitetsloggar | | Ja | Insyn i användning |

**Dataminimering:** Blockera extern delning, begränsa synkronisering till godkända enheter.

**Rättslig grund:** Artikel 6.1(e) - arbetsrelaterad dokumentlagring. Vid privata enheter (BYOD) krävs samtycke eller MAM istället för MDM.

**Licens:** 1 TB per användare i alla planer (utökningsbart till 5 TB).

**Dokumentation:** https://learn.microsoft.com/en-us/sharepoint/onedrive-privacy-security-overview

---

## 2. AI och Copilot

### 2.1 Microsoft 365 Copilot Chat

**Vad det är:** AI-chattfunktion som svarar på frågor baserat på webben och organisationsdata.

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Användaridentitet | Ja | | Inloggning |
| Prompts (frågor till AI) | Ja | | Generera svar |
| AI-svar | Ja | | Visas för användare |
| Konversationshistorik | Ja | | Behålla kontext |
| Webbsökfrågor | | Ja | Aktuell information från internet |
| Metadata | Ja | | Loggning |

**Viktigt:** Data används INTE för att träna AI-modeller. Prompts lagras i användarens Exchange-brevlåda.

**Dataminimering:** Stäng av webbsökning, konfigurera kort lagringstid.

**Rättslig grund:** Artikel 6.1(e) - effektiv myndighetsutövning. AI-behandling kräver hänsyn till artikel 22 (automatiserat beslutsfattande). Registrerade måste informeras om AI-användning.

**Licens:** Ingår utan extra kostnad i Business Basic och uppåt.

**Dokumentation:** https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy

---

### 2.2 Microsoft Copilot (i Microsoft 365-appar)

**Vad det är:** AI-assistent integrerad i Word, Excel, PowerPoint, Outlook och Teams.

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Användaridentitet | Ja | | Inloggning |
| Prompts | Ja | | Generera AI-svar |
| Microsoft Graph-data | Ja | | Grunda svar i användarens arbetsdata |
| Känslighetsetiketter | Ja | | Respektera informationsskydd |
| Webbsökfrågor | | Ja | Kompletterande information |
| Personliga preferenser | | Ja | Anpassa svar |

**Viktigt:** Kräver att "Connected Experiences (analyze content)" är aktiverat.

**Dataminimering:** Stäng av webbsökning, inaktivera utökad personalisering.

**Rättslig grund:** Artikel 6.1(e) - effektiv dokumenthantering.

**VARNING - Tredjelandsöverföring:** Data kan överföras till Anthropic (USA). Anthropic är INTE certifierad under EU-US Data Privacy Framework. Detta är högrisk och kräver Transfer Impact Assessment (TIA) innan användning.

**KRITISK ÅTGÄRD - Inaktivera Anthropic:**
Anthropic är aktiverad som standard för kommersiella kunder (utom EU/EFTA/UK). Svenska kommuner MÅSTE aktivt inaktivera:

1. Gå till **Microsoft 365 Admin Center** → Settings → Org settings
2. Välj **Microsoft 365 Copilot**
3. Avmarkera "Allow Anthropic Claude models"
4. Spara ändringarna

**PowerShell-alternativ:**
```powershell
Set-OrganizationConfig -CopilotAllowAnthropicModels $false
```

**Verifiering:** Kontrollera att Anthropic är inaktiverad innan Copilot aktiveras för användare.

**Rekommendation:** Begränsa användning till icke-känslig verksamhet eller avvakta EU Data Boundary för Copilot.

**Licens:** Kräver tilläggslicens (ca 300 kr/användare/månad) utöver E3/E5.

**Dokumentation:** https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy

---

### 2.3 Microsoft Copilot (Power Platform)

**Vad det är:** AI-funktioner för att bygga appar och automatiseringar med naturligt språk.

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Användaridentitet | Ja | | Inloggning |
| Prompts | Ja | | Generera kod och appar |
| Miljödata | Ja | | Kontext |
| Bing-sökdata | | Ja | Webbkunskap |

**Viktigt:** Data överförs till EU-datacenter (Spanien/Sverige/Schweiz) för AI-bearbetning.

**Dataminimering:** Stäng av Copilot per miljö, inaktivera datadelning för AI-förbättring.

**Licens:** Ingår i Power Platform-licenser.

**Dokumentation:** https://learn.microsoft.com/en-us/power-platform/faqs-copilot-data-security-privacy

---

## 3. Produktivitetsappar

### 3.1 Microsoft 365 Suite (övergripande)

**Vad det är:** Samlingsnamn för alla Office-produkter med gemensamma datakategorier.

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Licensieringsdata | Ja | | Verifiera behörighet |
| Required Service Data | Ja | | Grundfunktion |
| Required Diagnostic Data | Ja | | Säkerhet och stabilitet |
| Optional Diagnostic Data | | Ja | Produktförbättring |
| Connected Experiences | | Ja | AI- och molnfunktioner |

**Dokumentation:** https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/overview-privacy-controls

---

### 3.2 Microsoft 365 Apps (Word, Excel, PowerPoint, Outlook)

**Vad det är:** Skrivbordsversioner av Office-programmen.

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Användaridentitet | Ja | | Licensiering |
| Dokumentinnehåll | Ja | | Kärnfunktion |
| Required Diagnostic Data | Ja | | Säkerhet |
| Optional Diagnostic Data | | Ja | Förbättringar |
| Connected Experiences (analyze) | | Ja | Designer, Editor, Översättare |
| Connected Experiences (download) | | Ja | Mallar, bilder |

**Dataminimering:** Sätt diagnostik till "Required", stäng av "analyze content"-upplevelser om Copilot inte ska användas.

**Rättslig grund:** Artikel 6.1(e) - dokumenthantering i myndighetsutövning.

**Licens:** Skrivbordsversioner kräver E3/E5 eller Business Standard/Premium.

**Dokumentation:** https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/manage-privacy-controls

---

### 3.3 Microsoft 365 for the Web

**Vad det är:** Webbversioner av Office-programmen som körs i webbläsaren.

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Användaridentitet | Ja | | Inloggning |
| Dokumentinnehåll | Ja | | Redigering |
| Sessionsdata | Ja | | Funktion |

**Observera:** Begränsade integritetskontroller jämfört med skrivbordsversioner.

**Licens:** Ingår i alla Microsoft 365-planer.

**Dokumentation:** https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/products-versions-privacy-controls

---

### 3.4 Microsoft Bookings

**Vad det är:** Bokningssystem för möten och tjänster.

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Kundens namn | Ja | | Identifiering |
| E-postadress | Ja | | Bekräftelser |
| Telefonnummer | | Ja | SMS-påminnelser |
| Anteckningar | | Ja | Bokningsinformation |
| Anpassade fält | | Ja | Organisationens behov |

**Dataminimering:** Aktivera endast nödvändiga fält, begränsa tillgång till bokningsdata.

**Rättslig grund:** Artikel 6.1(e) - myndighetsservice till medborgare.

**Licens:** Ingår i Business Standard och uppåt.

**Dokumentation:** https://learn.microsoft.com/en-us/microsoft-365/bookings/bookings-faq

---

### 3.5 Microsoft Clipchamp

**Vad det är:** Videoredigeringsverktyg i webbläsaren.

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Användaridentitet | Ja | | Inloggning |
| Videoinnehåll | Ja | | Redigering |
| Projektmetadata | Ja | | Projekthantering |
| Exporthistorik | Ja | | Spårning |

**Licens:** Ingår i Business Standard och uppåt.

**Dokumentation:** https://learn.microsoft.com/en-us/microsoft-365/admin/setup/clipchamp

---

### 3.6 Microsoft Forms

**Vad det är:** Verktyg för enkäter och formulär.

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Formulärskapare (identitet) | Ja | | Ägarskap |
| Respondentens e-post | | Ja | Identifiera svar |
| Svar på frågor | Ja | | Datainsamling |
| IP-adress | | Ja | Säkerhet |

**Dataminimering:** Tillåt anonyma svar, begränsa insamling av respondentdata.

**Rättslig grund:** Artikel 6.1(e) - enkäter och datainsamling för myndighetsändamål.

**Licens:** Ingår i alla Microsoft 365-planer.

**Dokumentation:** https://learn.microsoft.com/en-us/microsoft-forms/set-up-microsoft-forms

---

### 3.7 Microsoft Stream

**Vad det är:** Videolagring och streaming inom organisationen.

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Uppladdare (identitet) | Ja | | Ägarskap |
| Videoinnehåll | Ja | | Lagring och streaming |
| Metadata (titel, beskrivning) | Ja | | Sökning |
| Tittardata | | Ja | Analysrapporter |
| Transkriptioner | | Ja | Tillgänglighet |

**Licens:** Ingår i alla Microsoft 365-planer.

**Dokumentation:** https://learn.microsoft.com/en-us/stream/

---

### 3.8 Planner

**Vad det är:** Uppgiftshantering och enkel projektplanering.

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Användaridentitet | Ja | | Tilldelning av uppgifter |
| Uppgifter (titel, beskrivning) | Ja | | Kärnfunktion |
| Tilldelade personer | Ja | | Ansvar |
| Förfallodatum | | Ja | Planering |
| Kommentarer | | Ja | Samarbete |

**Rättslig grund:** Artikel 6.1(e) - intern arbetsorganisation.

**Licens:** Ingår i alla Microsoft 365-planer.

**Dokumentation:** https://learn.microsoft.com/en-us/planner/planner-security-privacy-compliance

---

### 3.9 Sway

**Vad det är:** Verktyg för presentationer och interaktiva rapporter.

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Skapare (identitet) | Ja | | Ägarskap |
| Presentationsinnehåll | Ja | | Kärnfunktion |
| Delningsinställningar | Ja | | Åtkomstkontroll |
| Visningsstatistik | | Ja | Analys |

**Licens:** Ingår i alla Microsoft 365-planer.

**Dokumentation:** https://support.microsoft.com/en-us/sway

---

## 4. Säkerhet och efterlevnad

### 4.1 Microsoft Defender XDR

**Vad det är:** Säkerhetstjänst för att upptäcka och hantera hot över slutpunkter, e-post och identiteter.

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Fildata (namn, hashvärde) | Ja | | Hotidentifiering |
| Processdata | Ja | | Upptäcka avvikelser |
| Nätverksanslutningar | Ja | | Identifiera skadlig kommunikation |
| Användaridentitet | Ja | | Korrelation av händelser |
| Platsdata (land, stad) | Ja | | Upptäcka "omöjliga resor" |
| Webbsideinformation | | Delvis | Blockering av skadliga sidor |
| Utökad diagnostik | | Ja | Förbättringar |
| Provfiler | | Ja | Djupare hotanalys |

**Lagringstid:** 180 dagar (standarddata), 30 dagar (Advanced Hunting).

**Dataminimering:** Sätt diagnostik till "Obligatorisk", inaktivera automatisk provinlämning.

**Rättslig grund:** Artikel 6.1(e) GDPR - uppgift av allmänt intresse (myndighetsutövning).

IT-säkerhet är en nödvändig förutsättning för att Stockholm stad ska kunna fullgöra sina lagstadgade uppgifter på ett säkert sätt. Säkerhetsåtgärder enligt artikel 32 GDPR är obligatoriska för alla personuppgiftsansvariga.

**OBS:** Svenska kommuner får INTE använda artikel 6.1(f) "berättigat intresse" vid myndighetsutövning enligt SKR:s vägledning och IMY-beslut DI-2019-11368.

**Alternativ grund:** Artikel 6.1(c) - rättslig förpliktelse enligt artikel 32 GDPR (säkerhetsåtgärder).

**Licens:** Kräver Microsoft 365 E5 eller E5 Security-tillägg.

**Dokumentation:** https://learn.microsoft.com/en-us/defender-xdr/data-privacy

---

### 4.2 Microsoft Purview

**Vad det är:** Plattform för efterlevnad - granskning, eDiscovery och informationsskydd.

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Granskningsloggar | Ja | | Spårbarhet |
| E-postinnehåll (vid eDiscovery) | Vid behov | | Utredningar |
| Chattmeddelanden | Vid behov | | Utredningar |
| Dokumentinnehåll | Vid behov | | Utredningar |
| Copilot-interaktioner | Ja | | AI-övervakning |
| Användarbeteende | Ja | | Insiderrisk |

**Lagringstid:** 180 dagar (Standard), 1 år (Premium/E5), upp till 10 år med tillägg.

**Dataminimering:** Konfigurera kortare lagringstid, aktivera pseudonymisering för insiderrisk.

**Rättslig grund:** Artikel 6.1(e) - efterlevnad av offentlighets- och arkivlagstiftning.

**Licens:** Basic ingår i E3. Premium (eDiscovery, avancerad granskning) kräver E5.

**Dokumentation:** https://learn.microsoft.com/en-us/purview/audit-solutions-overview

---

### 4.3 Microsoft Entra

**Vad det är:** Identitets- och åtkomsthantering (tidigare Azure Active Directory).

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Användarprofil | Ja | | Identitet |
| Inloggningsloggar | Ja | | Säkerhetsövervakning |
| Granskningsloggar | Ja | | Spårbarhet |
| Riskfyllda inloggningar | Ja | | Kontoskydd |
| Geografisk plats | Ja | | Upptäcka "omöjliga resor" |
| IP-adress | Ja | | Säkerhet |
| MFA-detaljer | Ja | | Granskning |
| Provisioneringloggar | | Ja | Felsökning |

**Lagringstid:** 7 dagar (Free), 30 dagar (P1/P2), upp till 90 dagar för riskfyllda inloggningar (P2).

**VARNING - Otillräcklig retention (Free-licens):**
Med endast 7 dagars retention (Free-licens) är det OMÖJLIGT att utreda säkerhetsincidenter som upptäcks efter en vecka. Detta strider mot artikel 32 GDPR (lämpliga säkerhetsåtgärder).

**OBLIGATORISK ÅTGÄRD:**
```
1. Uppgradera till Entra ID P1 (ingår i E3) för 30 dagars retention
2. ELLER konfigurera Azure Monitor + Storage Account för långtidslagring:
   - Azure Portal → Entra ID → Diagnostic settings
   - Exportera till Log Analytics Workspace eller Storage Account
   - Sätt retention till minst 90 dagar (rekommenderat: 1 år)
```

**Rättslig grund:** Artikel 6.1(e) - säker autentisering för myndighetsanställda.

**Licens:** Free ingår i alla planer. P1 i E3, P2 i E5.

**Dokumentation:** https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-reports-data-retention

---

## 5. Enhetshantering

### 5.1 Basic Mobility and Security

**Vad det är:** Grundläggande enhetshantering som ingår i Microsoft 365.

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Enhetsidentitet | Ja | | Hantering |
| Operativsystemversion | Ja | | Kompatibilitetskontroll |
| Efterlevnadsstatus | Ja | | Säkerhetskontroll |
| Serienummer | Ja | | Identifiering |

**Licens:** Ingår i alla Microsoft 365-planer.

**Dokumentation:** https://learn.microsoft.com/en-us/microsoft-365/admin/security-and-compliance/m365b-devices-basic-mobility-security-overview

---

### 5.2 Microsoft Intune

**Vad det är:** Fullskalig enhetshantering (MDM/MAM) för Windows, iOS, macOS och Android.

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Användar-ID | Ja | | Koppling till användare |
| Enhets-ID | Ja | | Hantering |
| Serienummer | Ja | | Identifiering |
| IMEI-nummer (mobiler) | Ja | | Mobilidentifiering |
| Operativsystemversion | Ja | | Kompatibilitet |
| Appinventering (hanterade appar) | Ja | | Efterlevnad |
| Enhanced Device Inventory | | Ja | Djupare insyn i enheten |
| Device Query | | Ja | Realtidsdata från enheten |
| Platsdata | | Ja | Endast vid "Hitta enhet" |

**Intune samlar ALDRIG in:** Samtalshistorik, webbhistorik, personlig e-post, SMS, kontakter, lösenord, personlig kalender eller foton.

**Dataminimering:** Stäng av Enhanced Device Inventory och Device Query. Använd MAM (apphantering) istället för MDM för privata enheter.

**Rättslig grund:** Artikel 6.1(e) - enhetshantering för säker myndighetsutövning.

**Licens:** Plan 1 ingår i E3/E5. Intune Suite är tilläggslicens för avancerade funktioner.

**Dokumentation:** https://learn.microsoft.com/en-us/intune/intune-service/protect/privacy-personal-data

---

### 5.3 Windows 365

**Vad det är:** Molnbaserade Windows-datorer (Cloud PC).

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Användar-ID | Ja | | Koppling till användare |
| Cloud PC-konfiguration | Ja | | Konfiguration |
| Diagnostikdata | Ja | | Funktion |
| AI-funktioner | | Ja | Avstängda som standard |

**Licens:** Separat Windows 365-licens krävs.

**Dokumentation:** https://learn.microsoft.com/en-us/windows-365/enterprise/privacy-personal-data

---

### 5.4 Windows Autopatch

**Vad det är:** Automatisk uppdateringshantering för Windows-enheter.

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Enhets-ID | Ja | | Uppdateringshantering |
| Uppdateringsstatus | Ja | | Spårning |
| Windows diagnostikdata | Ja | | Kvalitetssäkring |

**Krav:** Windows diagnostikdata måste vara minst "Required"-nivå.

**Licens:** Ingår i E3/E5.

**Dokumentation:** https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/overview/windows-autopatch-privacy

---

### 5.5 Universal Print

**Vad det är:** Molnbaserad utskriftshantering utan lokala utskriftsservrar.

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Användarens e-post | Ja | | Autentisering |
| Utskriftsjobbmetadata | Ja | | Hantering |
| Dokumentinnehåll | Ja | | Utskrift (raderas efter) |

**Viktigt:** Dokumentinnehåll raderas automatiskt efter utskrift.

**Licens:** Ingår i Business Premium och E3/E5.

**Dokumentation:** https://learn.microsoft.com/en-us/universal-print/fundamentals/user-privacy-personal-data

---

## 6. Automatisering och plattform

### 6.1 Microsoft Power Automate

**Vad det är:** Verktyg för att automatisera arbetsflöden mellan system.

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Användarkonto | Ja | | Ägarskap |
| Körningshistorik | Ja | | Felsökning |
| Anslutningsuppgifter | Ja | | Integration med andra system |
| Data via anslutningar | Beroende | | Flödeslogik |

**Lagringstid körningshistorik:** 28 dagar.

**Rättslig grund:** Artikel 6.1(e) - processautomatisering för effektiv förvaltning.

**Licens:** Begränsad version ("seeded") ingår i Microsoft 365. Fullständig licens separat.

**Dokumentation:** https://learn.microsoft.com/en-us/power-automate/privacy-dsr-summary

---

### 6.2 Power Apps

**Vad det är:** Lågkodsverktyg för att bygga egna appar.

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Användarkonto | Ja | | Ägarskap |
| App-metadata | Ja | | Hantering |
| Kunddata i Dataverse | Beroende | | Appdata |

**Rättslig grund:** Artikel 6.1(e) - intern applikationsutveckling.

**Licens:** Begränsad version ingår i Microsoft 365. Fullständig licens separat.

**Dokumentation:** https://learn.microsoft.com/en-us/power-platform/admin/powerapps-privacy-dsr-guide

---

### 6.3 Power Platform (övergripande)

**Vad det är:** Samlingsplattform för Power Apps, Power Automate och Power BI.

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Miljöidentitet | Ja | | Styrning |
| Anslutningsanvändning | Ja | | Säkerhet |

**Dataminimering:** DLP-policyer begränsar vilka anslutningar som får kombineras.

**VARNING - Inga DLP-policies per default:**
Power Platform har INGA DLP-policies aktiverade som standard. Detta innebär att:
- HTTP-connector är tillåten (extremt högrisk - data kan skickas vart som helst)
- Social media-connectors är tillåtna
- Custom connectors kan skapas utan governance

**OBLIGATORISKA DLP-POLICIES:**

| Policy | Klassificering | Motivering |
|--------|---------------|------------|
| SharePoint, OneDrive, Teams | Business | Interna system |
| HTTP, HTTP Webhook | **Blocked** | Oreglerad dataöverföring |
| Twitter, Facebook, LinkedIn | **Blocked** | Social media-risker |
| Custom connectors | **Non-Business** (default) | Kräver godkännande |
| AI Builder | **Non-Business** | Granska AI-användning |

**Implementering:**
```
1. Power Platform Admin Center → Data policies
2. Skapa ny policy för hela tenant
3. Klassificera connectors enligt tabellen ovan
4. Aktivera policy för alla miljöer
```

**Dokumentation:** https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention

---

## 7. Projekt och HR

### 7.1 Project for the Web

**Vad det är:** Webbbaserad projekthantering.

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Användarkonto | Ja | | Tilldelning |
| Uppgifter | Ja | | Planering |
| Resursnamn | Ja | | Tilldelning |

**Data lagras i Dataverse** med full kontroll över säkerhet och export.

**Licens:** Kräver Project Plan 1/3/5.

**Dokumentation:** https://learn.microsoft.com/en-us/project-for-the-web/export-user-data-from-project-for-the-web

---

### 7.2 Project Online

**Vad det är:** Fullskalig projektportföljhantering.

**KRITISK VARNING - TJÄNSTEN AVVECKLAS:**
Project Online kommer att **avvecklas i september 2026**. Microsoft har meddelat end-of-life för tjänsten.

**OBLIGATORISK ÅTGÄRD:**
| Tidsfrist | Åtgärd | Ansvarig |
|-----------|--------|----------|
| Omedelbart | Identifiera alla aktiva Project Online-instanser | IT |
| 3 månader | Utvärdera migreringsvägar (Project for Web, Project Plan 3/5) | IT + Projektkontor |
| 6 månader | Påbörja datamigrering | IT |
| 12 månader | Slutför migrering före september 2026 | IT |

**Migreringsalternativ:**
- **Project for the Web** - Webbbaserad, Dataverse-lagrad
- **Project Plan 3/5** - Fullständig projekthantering
- **Tredjepartslösning** - Om Microsoft-plattformen inte passar

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Resursnamn | Ja | | Identifiering |
| E-postadress | Ja | | Kommunikation |
| Uppgiftstilldelningar | Ja | | Planering |
| Tidrapporter | | Ja | Tidsredovisning |
| Timpris | | Ja | Budgetering |

**Licens:** Kräver Project Plan 3/5.

**Dokumentation:** https://learn.microsoft.com/en-us/projectonline/export-user-data-from-project-online

---

### 7.3 Microsoft Viva

**Vad det är:** Plattform för medarbetarupplevelse med flera moduler.

#### Viva Insights (Personliga insikter)

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| E-post- och kalendermetadata | Ja | | Insikter |
| Mötesfrekvens | Ja | | Produktivitetsanalys |
| Samarbetstid | Ja | | Välmåendeanalys |

**Behandlar ALDRIG:** Innehåll i meddelanden eller bilagor.

**Opt-out:** Användare kan välja bort personliga insikter.

#### Viva Insights (Chef- och organisationsnivå)

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| Aggregerad beteendedata | Ja | | Trender |

**Skydd:** Minimum 5 personer per grupp, differential privacy-tekniker.

#### Viva Glint

| Personuppgift | Obligatorisk | Valbar | Syfte |
|---------------|:------------:|:------:|-------|
| E-postadress | Ja | | Enkätutskick |
| Enkätsvar | Ja | | Analys |
| Organisationsdata | Ja | | Segmentering |

**Konfidentialitet:** Minimum 3 svar för att visa resultat.

**VARNING om Viva Insights - ARTIKEL 9-RISK:**
Metadata kan indirekt avslöja hälsomönster (potentiell artikel 9-data):
- Omfattande övertid + få möten kan indikera stress eller utbrändhet
- Plötsligt ändrade kommunikationsmönster kan avslöja sjukdom
- Aggregerade data kan identifiera individer i små grupper

**OBLIGATORISKA ÅTGÄRDER FÖRE AKTIVERING:**

| Krav | Laggrund | Status |
|------|----------|--------|
| **Separat DPIA** | GDPR Artikel 35(3)(a) - systematisk övervakning | [ ] Ej genomförd |
| **MBL-förhandling** | MBL 11-12 §§ - arbetsmiljöåtgärder | [ ] Ej genomförd |
| **Intern policy** | Artikel 32 - organisatoriska åtgärder | [ ] Ej skapad |

**MBL-KRAV (Medbestämmandelagen):**
Enligt MBL 11-12 §§ MÅSTE arbetsgivaren förhandla med fackliga organisationer INNAN:
- Viva Insights (Organisation) aktiveras
- Manager Insights aktiveras
- Copilot Dashboard aktiveras (kan EJ stängas av per användare)

**Förhandlingspunkter:**
1. Syfte med aktivering
2. Vilka data som samlas in
3. Vem som har åtkomst till aggregerade rapporter
4. Policy för att förhindra missbruk
5. Rätt att avstå (opt-out)

**Säkra konfigurationer:**
- Minimum group size: 10 personer (standard är 5 - för lågt)
- Differential privacy: Aktiverad
- Manager insights: Endast aggregerad data
- Personliga insikter: Endast synliga för användaren själv

**KRITISKT:** Viva-data får ALDRIG användas för prestandabedömning eller disciplinära åtgärder

**Rättslig grund:** Om endast personliga insikter synliga för användaren själv: Artikel 6.1(e). Om chef-/organisationsrapporter: Kräver noggrann bedömning.

**Licens:** Personliga insikter ingår i E1+. Avancerade funktioner kräver Viva Suite.

**Dokumentation:** https://learn.microsoft.com/en-us/viva/insights/advanced/privacy/privacy

---

## Gemensamma principer

### Datakategorier enligt Microsoft

| Kategori | Beskrivning | Exempel |
|----------|-------------|---------|
| Kunddata | Data som användare skapar | Dokument, e-post |
| Tjänstgenererad data | Data från drift | Användningsstatistik |
| Diagnostikdata | Telemetri | Prestandamätning |
| Supportdata | Vid supportärenden | Felsökningsinformation |

### Diagnostikdatanivåer

| Nivå | Beskrivning | Rekommendation |
|------|-------------|----------------|
| Required | Minsta möjliga datainsamling | Rekommenderas för dataminimering |
| Optional | Utökad datainsamling | Endast om nödvändigt |
| Neither | Ingen datainsamling | Begränsar felsökningsmöjligheter |

### Connected Experiences (molnanslutna funktioner)

| Typ | Exempel | Kan stängas av |
|-----|---------|----------------|
| Analyze content | Copilot, Designer, Editor | Ja |
| Download content | Mallar, bilder | Ja |
| Optional | LinkedIn, väder | Ja |

### EU Data Boundary

Microsoft lagrar kunddata i vila inom EU för:
- Exchange Online
- SharePoint Online
- OneDrive
- Teams
- Intune (delvis)

**Undantag:** Vissa AI-tjänster (Anthropic-modeller i Copilot), diagnostikdata, supportdata.

### Lagringstider

| Datatyp | Standardtid | Konfigurerbar |
|---------|-------------|---------------|
| Kunddata | Avtalstid + 90 dagar | Via retention policies |
| Granskningsloggar | 180 dagar | Upp till 10 år (tillägg) |
| Diagnostikdata | Upp till 18 månader | Begränsat |
| Papperskorg | 93 dagar | Nej |

### GDPR-rättigheter - Microsofts stöd

| Rättighet | GDPR-artikel | Verktyg |
|-----------|--------------|---------|
| Åtkomst | Artikel 15 | Data Subject Request i Compliance Center |
| Rättelse | Artikel 16 | Användare eller administratör |
| Radering | Artikel 17 | Data Subject Request |
| Begränsning | Artikel 18 | Konfiguration |
| Portabilitet | Artikel 20 | Export via Data Subject Request |
| Invändning | Artikel 21 | Opt-out från funktioner |

---

# Juridisk analys

## 1. Roller och ansvar

### Rollfördelning

| Roll | Organisation | Ansvar |
|------|--------------|--------|
| Personuppgiftsansvarig | Stockholm stad | Bestämmer ändamål och medel, juridiskt ansvarig enligt GDPR, svarar mot registrerade |
| Personuppgiftsbiträde | Microsoft Corporation / Microsoft Ireland | Behandlar data på uppdrag av staden enligt avtal, ansvarar för säkerhetsåtgärder |
| Underbiträden | Anthropic, Azure-underleverantörer m.fl. | Måste godkännas av Stockholm stad, samma skyldigheter som huvudbiträde |

### Microsoft DPA (Data Protection Addendum)

Microsofts personuppgiftsbiträdesavtal omfattar alla Microsoft 365-tjänster och inkluderar:
- Standard Contractual Clauses (SCC 2021)
- Säkerhetsåtgärder enligt artikel 32
- Underbiträdesvillkor

**Länk:** https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA

### Verifieringskrav

| Krav | Status | Åtgärd |
|------|--------|--------|
| Microsoft DPA är ingånget | Måste verifieras | Juridisk avdelning bekräftar |
| DPA följer SCC 2021 | Måste verifieras | Kontrollera att Privacy Shield INTE refereras |
| Underbiträden är godkända | Måste granskas | Dokumentera godkännande av underbiträdeslista |
| Incidenthantering | Process krävs | Etablera kontaktpunkt och beslutsprocess för IMY-anmälan |

---

## 2. Känsliga personuppgifter (Artikel 9)

### Analys av potentiella artikel 9-uppgifter

| Uppgiftstyp | Tjänst | Artikel 9? | Slutsats |
|-------------|--------|------------|----------|
| IMEI-nummer | Intune | Nej | Personuppgift men ej biometrisk |
| Personnummer | Entra ID m.fl. | Nej | Skyddsvärt enligt svensk lag men ej artikel 9 |
| Viva Insights-data | Viva Insights | Potentiellt ja | Kan avslöja hälsomönster indirekt |
| Sjukfrånvaro | Outlook, HR-system | Ja | Alltid hälsodata enligt artikel 9 |

### Personnummer - särskild hantering

Svensk lagstiftning (artikel 87 GDPR + SFS 2018:218) ställer särskilda krav:

**Huvudregel:** Personnummer får ENDAST behandlas om:
1. Det är klart motiverat med hänsyn till ändamålet
2. Ändamålet inte kan tillgodoses på annat sätt
3. Det är nödvändigt för säker identifiering

**Rekommendationer:**
- Använd INTE personnummer i Entra ID om intern ID-kod fungerar
- Maskera personnummer i gränssnitt (visa XXXXXX-XXXX)
- Kryptera fält med personnummer
- Logga all åtkomst till personnummer
- Implementera DLP-policies för att förhindra läckage

### Viva Insights - särskild analys

**Frågeställning:** Utgör arbetsmiljödata (möten, e-post, arbetstid) hälsodata?

**Slutsats:** Metadata i sig är INTE hälsodata, men kan bli det om:
- Data används för prestandautvärdering eller disciplinära åtgärder
- Data kombineras med frånvaro för att dra slutsatser om hälsa
- Omfattande övertid + få möten indikerar stress eller utbrändhet

**Säkert scenario:**
- Aggregerad analys (minst 10 personer, differential privacy)
- Individuella insikter ENDAST synliga för användaren själv
- Tydlig policy: "Viva-data får ALDRIG användas för prestandabedömning"
- MBL-förhandling genomförd före aktivering

---

## 3. Tredjelandsöverföringar (Kapitel V)

### Juridiskt ramverk

**Grundprincip (Artikel 44):** Skyddsnivån för personuppgifter får inte undergrävas vid överföring till tredjeland.

**USA efter Schrems II:** Privacy Shield ogiltigförklarades 2020. Ny ram EU-US Data Privacy Framework (DPF) antogs 2023.

### Överföringsmekanismer

| Mekanism | Status | Microsofts tillämpning |
|----------|--------|------------------------|
| EU-US Data Privacy Framework | Microsoft certifierad | Gäller för Microsoft Corporation |
| Standard Contractual Clauses (SCC) | Giltiga med TIA | Ingår i Microsoft DPA |
| Binding Corporate Rules | Giltiga | Microsoft har BCR |
| EU Data Boundary | Kompletterande åtgärd | Aktiveras för de flesta tjänster |

### EU-US Data Privacy Framework

**Status:** Antaget juli 2023, Microsoft är certifierat.

**Juridisk osäkerhet:**
- Förväntas utmanas i domstol ("Schrems III")
- Samma strukturella problem som Privacy Shield (FISA 702, CLOUD Act)
- Kan ogiltigförklaras inom 2-5 år

**Rekommendation:** Förlita dig INTE enbart på DPF. Genomför TIA även för DPF-certifierade företag.

### Amerikanska övervakningslagar

| Lag | Vad den innebär | Risk för Microsoft 365 |
|-----|-----------------|------------------------|
| FISA Section 702 | NSA kan övervaka icke-amerikaner | Microsoft kan tvingas lämna ut data |
| Executive Order 12333 | Underrättelseverksamhet utan domstol | Avlyssning av datakablar möjlig |
| CLOUD Act | USA kan kräva data lagrad utanför USA | EU Data Boundary skyddar INTE mot detta |

### Transfer Impact Assessment (TIA)

Stockholm stad måste genomföra TIA för varje tredjelandsöverföring.

#### EDPB:s sexstegsmodell för TIA (OBLIGATORISK)

Enligt EDPB Recommendations 01/2020 ska TIA genomföras i sex steg:

| Steg | Beskrivning | Status för Stockholm stad |
|------|-------------|---------------------------|
| **1. Know your transfers** | Kartlägg alla dataöverföringar till tredjeland | ⚠️ Dokumenteras i detta DPIA |
| **2. Verify transfer tools** | Identifiera överföringsmekanismer (SCC, DPF) | ✅ Microsoft DPA med SCC 2021 |
| **3. Assess effectiveness** | Utvärdera om verktyget ger tillräckligt skydd (FISA 702, CLOUD Act) | ⚠️ MÅSTE GÖRAS per tjänst |
| **4. Supplementary measures** | Identifiera kompletterande åtgärder | ✅ EU Data Boundary, Customer Key |
| **5. Procedural steps** | Formella verifikationer och dokumentation | ⚠️ Verifiera DPA-signering |
| **6. Re-evaluation** | Kontinuerlig omprövning | ⚠️ Schemalägg kvartalsvis |

**KRITISKT:** Steg 3 och 5 saknas ofta i svenska kommuners TIA. EDPB kräver explicit bedömning av amerikanska övervakningslagar.

#### TIA-bedömningar per överföring

**Överföring 1: Diagnostikdata till Microsoft (USA)**
- Risk: Medel (om "Required"), Hög (om "Optional")
- Beslut: Godkänd om diagnostik sätts till "Required"-nivå

**Överföring 2: Copilot-data till Anthropic (USA)**
- Risk: HÖG
- Problem: Anthropic är INTE DPF-certifierad
- FISA 702-risk: Anthropic omfattas som "electronic communication service provider"
- Beslut: INAKTIVERA Anthropic eller avstå helt från Copilot

**Överföring 3: Intune diagnostikdata**
- Risk: Låg
- Beslut: Godkänd (EU Data Boundary + DPF ger tillräckligt skydd)

#### TIA-mall för Copilot/Anthropic

```
TRANSFER IMPACT ASSESSMENT
==========================
Datum: [FYLL I]
Utförare: [DSO/Juridisk avdelning]

1. ÖVERFÖRING
   - Från: Stockholm stad (Sverige/EU)
   - Till: Anthropic PBC (USA)
   - Data: Copilot prompts, AI-svar
   - Rättslig grund: SCC 2021 via Microsoft DPA

2. TREDJELANDS LAGSTIFTNING
   - FISA 702: Tillämplig (Anthropic är "electronic communication service provider")
   - CLOUD Act: Tillämplig (amerikanskt företag)
   - Bedömning: Hög risk för myndighetsbegäran

3. SUPPLEMENTARY MEASURES
   - [x] Inaktivera Anthropic-modeller
   - [x] Aktivera EU Data Boundary
   - [ ] Customer Key (kräver E5)

4. BESLUT
   [ ] Godkänd - överföring kan ske
   [x] Ej godkänd - överföring ska stoppas

5. ÅTGÄRD
   Inaktivera Anthropic via M365 Admin Center före Copilot-aktivering.
```

### EU Data Boundary

**Vad det är:** Microsofts åtagande att lagra kunddata i vila inom EU.

**Omfattade tjänster:** Exchange, SharePoint, OneDrive, Teams, Intune.

**Viktiga begränsningar:**
1. Gäller data i vila, INTE i transit
2. Undantag för AI-tjänster (Anthropic), diagnostik, support
3. CLOUD Act gäller fortfarande

**Juridisk värdering:** EU Data Boundary är en positiv åtgärd men befriar INTE från TIA.

### Kompletterande tekniska åtgärder

| Åtgärd | Effektivitet | Stadens kontroll |
|--------|--------------|------------------|
| Customer-managed keys | Medel-Hög | Hög |
| End-to-end-kryptering | Hög | Medel |
| Dataminimering | Medel | Hög |
| Information Rights Management | Medel | Hög |

**Rekommendation:** Implementera Customer Key (ingår i E5) för att förhindra att Microsoft kan läsa data utan stadens godkännande.

---

## 4. Dokumentation som bör skapas

| Dokument | Syfte | GDPR-artikel |
|----------|-------|--------------|
| Behandlingsregister | Lista alla behandlingar | Artikel 30 |
| DPIA - Defender XDR | Konsekvensbedömning säkerhetsövervakning | Artikel 35 |
| DPIA - Copilot | Konsekvensbedömning AI-behandling | Artikel 35 |
| DPIA - Viva Insights | Konsekvensbedömning arbetsmiljödata | Artikel 35 |
| TIA-sammanställning | Dokumentera tredjelandsöverföringar | Kapitel V |
| AI-användningspolicy | Regler för Copilot | Artikel 22 |
| Incidenthanteringsplan | Process vid säkerhetsincidenter | Artikel 33-34 |
| Integritetsinformation (anställda) | Information om M365-behandling | Artikel 13 |
| Integritetsinformation (medborgare) | Information vid Forms/Bookings | Artikel 13 |

---

# Licenser och kostnader

## Licensnivåer - Business-planer

| Funktion | Business Basic | Business Standard | Business Premium |
|----------|----------------|-------------------|------------------|
| Exchange Online | Plan 1 | Plan 1 | Plan 1 |
| Teams | Ja | Ja | Ja |
| SharePoint | Ja | Ja | Ja |
| OneDrive | 1 TB | 1 TB | 1 TB |
| Office-appar (desktop) | Nej | Ja | Ja |
| Office-appar (webb) | Ja | Ja | Ja |
| Intune | Nej | Nej | Plan 1 |
| Entra ID | Free | Free | P1 |
| Defender for Office 365 | Nej | Nej | Plan 1 |
| Bookings, Forms, Planner | Ja | Ja | Ja |
| Power Apps/Automate | Begränsad | Begränsad | Begränsad |
| **Pris (ca/månad)** | 60 kr | 125 kr | 220 kr |

## Licensnivåer - Enterprise-planer

| Funktion | E1 | E3 | E5 |
|----------|-----|-----|-----|
| Exchange Online | Plan 1 | Plan 2 | Plan 2 |
| Teams | Ja | Ja | Ja |
| SharePoint | Plan 1 | Plan 2 | Plan 2 |
| OneDrive | 1 TB | Obegränsad | Obegränsad |
| Office-appar (desktop) | Nej | Ja | Ja |
| Intune | Nej | Plan 1 | Plan 1 |
| Entra ID | Free | P1 | P2 |
| Defender XDR | Nej | Nej | Ja |
| Defender for Office 365 | Nej | Nej | Plan 2 |
| Defender for Endpoint | Nej | Nej | Plan 2 |
| Purview (DLP) | Basic | Standard | Premium |
| Purview (eDiscovery) | Nej | Standard | Premium |
| Power BI | Nej | Nej | Pro |
| Viva Insights | Personal | Personal | Personal |
| Customer Key | Nej | Nej | Ja |
| **Pris (ca/månad)** | 100 kr | 360 kr | 570 kr |

## Licensnivåer - Frontline-planer

| Funktion | F1 | F3 |
|----------|-----|-----|
| Exchange Online | Kiosk | Kiosk |
| Teams | Ja | Ja |
| OneDrive | 2 GB | 2 GB |
| Office-appar (desktop) | Nej | Nej |
| Intune | Ja | Ja |
| Entra ID | P1 | P1 |
| **Pris (ca/månad)** | 40 kr | 85 kr |

## Rekommendation för Stockholm stad

| Användartyp | Rekommenderad licens | Motivering |
|-------------|----------------------|------------|
| Administrativ personal | Microsoft 365 E3 | Office-appar, Intune, Entra ID P1, tillräcklig lagring |
| IT-säkerhet/Compliance | Microsoft 365 E5 | Defender XDR, Purview Premium, Customer Key |
| Frontline workers | Microsoft 365 F3 | Begränsad funktionalitet, lägre kostnad |
| Chefer (om Copilot godkänns) | E3 + Copilot-tillägg | AI-assistans efter juridiskt godkännande |

## Tilläggslicenser

| Tillägg | Syfte | Kostnad (ca/månad) | Rekommendation |
|---------|-------|---------------------|----------------|
| Microsoft 365 Copilot | AI-assistans | 300 kr | Avvakta eller begränsa |
| Intune Suite | Avancerad enhetshantering | Tillägg | Vid behov |
| E5 Security | Defender utan full E5 | Tillägg till E3 | Om Defender behövs |
| Viva Suite | Alla Viva-moduler | 120 kr | Efter MBL-förhandling |

## Kostnadsjämförelse (1000 användare)

| Scenario | Månadskostnad | Årskostnad |
|----------|---------------|------------|
| Grundläggande (Business Basic) | 60 000 kr | 720 000 kr |
| Standard (E3) | 360 000 kr | 4 320 000 kr |
| Hög säkerhet (E5) | 570 000 kr | 6 840 000 kr |
| Blandad (800 E3 + 200 E5) | 402 000 kr | 4 824 000 kr |

---

# Åtgärdsplan

## Omedelbart (vecka 1-2)

| Nr | Åtgärd | Ansvarig |
|----|--------|----------|
| 1 | Verifiera att Microsoft DPA är signerat | Juridisk avdelning |
| 2 | Beslut om Copilot: Använd / Begränsa / Avstå | IT-chef + DSO |
| 3 | Om Copilot: Genomför Transfer Impact Assessment | DSO + IT |

## Kort sikt (månad 1)

| Nr | Åtgärd | Ansvarig |
|----|--------|----------|
| 4 | Sätt diagnostikdata till "Required"-nivå | IT |
| 5 | Stäng av Optional Diagnostic Data | IT |
| 6 | Dokumentera rättslig grund per tjänst | DSO |
| 7 | Genomför DPIA för Defender XDR | DSO + Säkerhet |

## Medellång sikt (månad 2-3)

| Nr | Åtgärd | Ansvarig |
|----|--------|----------|
| 8 | Implementera DLP-policies för personnummer | IT |
| 9 | Skapa AI-användningspolicy | IT-chef + Juridisk |
| 10 | Granska Microsofts underbiträdeslista | Juridisk + IT |
| 11 | Skapa incidenthanteringsprocess | IT + DSO |

## Om Viva Insights ska aktiveras

| Nr | Åtgärd | Ansvarig |
|----|--------|----------|
| 12 | MBL-förhandling med fackliga organisationer | HR + Juridisk |
| 13 | Genomför separat DPIA för Viva Insights | DSO |
| 14 | Skapa policy: "Aldrig för prestandabedömning" | HR |

## Långsiktigt (månad 3-6)

| Nr | Åtgärd | Ansvarig |
|----|--------|----------|
| 15 | Implementera Customer Key (kräver E5) | IT |
| 16 | Uppdatera integritetsinformation till anställda | DSO + HR |
| 17 | Skapa integritetsinformation för Forms/Bookings | DSO |

---

# Ordlista

| Term | Förklaring |
|------|------------|
| Connected Experiences | Molnfunktioner som analyserar eller laddar ner innehåll |
| Customer Key | Funktion där organisationen hanterar egna krypteringsnycklar |
| Dataverse | Microsofts databas för Power Platform och Dynamics 365 |
| DLP | Data Loss Prevention - skydd mot dataläckage |
| DPA | Data Protection Addendum - Microsofts personuppgiftsbiträdesavtal |
| DPF | EU-US Data Privacy Framework - ersätter Privacy Shield |
| DPIA | Data Protection Impact Assessment - konsekvensbedömning |
| DSO | Dataskyddsombud |
| eDiscovery | Verktyg för juridisk sökning och bevarande av data |
| EU Data Boundary | Microsofts åtagande att lagra data inom EU |
| MAM | Mobile Application Management - hantering av appar utan enhetskontroll |
| MBL | Medbestämmandelagen - kräver förhandling vid arbetsmiljöåtgärder |
| MDM | Mobile Device Management - hantering av hela enheter |
| PuA | Personuppgiftsansvarig |
| PuB | Personuppgiftsbiträde |
| SCC | Standard Contractual Clauses - EU:s standardavtalsklausuler |
| Seeded | Begränsad licens som ingår utan extra kostnad |
| TIA | Transfer Impact Assessment - bedömning av tredjelandsöverföring |

---

# Referenser

## Övergripande

- [Microsoft Trust Center](https://www.microsoft.com/trust-center)
- [Microsoft Privacy Statement](https://privacy.microsoft.com/privacystatement)
- [Microsoft DPA](https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA)
- [GDPR DPIA för Office 365](https://learn.microsoft.com/en-us/compliance/regulatory/gdpr-dpia-office365)

## Integritetsinställningar

- [Privacy controls overview](https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/overview-privacy-controls)
- [Manage privacy controls](https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/manage-privacy-controls)

## Tjänstespecifik dokumentation

Se Microsoft Learn-länkar under respektive tjänst i dokumentet.

---

**Version:** 3.0
**Skapad:** 2026-02-02
**Nästa granskning:** Vid större produktförändringar eller årligen

*Detta dokument ersätter inte juridisk rådgivning. Vid osäkerhet, konsultera dataskyddsombud eller juridisk expertis.*
