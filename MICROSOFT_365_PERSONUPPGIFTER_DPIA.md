# Microsoft 365 Personuppgiftsbehandling - DPIA-underlag

**Dokumentversion:** 2.0 (konsoliderad)
**Datum:** 2026-02-02
**Syfte:** Kartläggning av personuppgifter för konsekvensbedömning (DPIA) enligt GDPR artikel 35
**Målgrupp:** Jurister, dataskyddsombud och compliance-ansvariga
**Status:** Detta är ett komplett, självständigt dokument med integrerad juridisk analys och licenskrav

---

## Innehållsförteckning

1. [Sammanfattning](#sammanfattning)
2. [Kommunikation & Samarbete](#1-kommunikation--samarbete)
3. [AI & Copilot](#2-ai--copilot)
4. [Produktivitetsappar](#3-produktivitetsappar)
5. [Säkerhet & Compliance](#4-säkerhet--compliance)
6. [Enhetshantering](#5-enhetshantering)
7. [Automatisering & Plattform](#6-automatisering--plattform)
8. [Projekt & HR](#7-projekt--hr)
9. [Gemensamma principer](#gemensamma-principer)
10. [Juridisk analys](#juridisk-analys)
11. [Licensöversikt](#licensöversikt)

---

## Sammanfattning

Detta dokument kartlägger personuppgiftsbehandling för **32 Microsoft 365-tjänster**. För varje tjänst anges:
- Vilka personuppgifter som behandlas
- Vilka uppgifter är **obligatoriska** (krävs för funktionen)
- Vilka uppgifter är **valbara** (kan stängas av)
- **Rättslig grund** enligt GDPR artikel 6
- **Licenskrav** (minsta och rekommenderad licens)
- Möjligheter till **dataminimering**
- Länk till **officiell Microsoft Learn-dokumentation**

### Viktiga juridiska ställningstaganden

| Aspekt | Status | Åtgärd krävs |
|--------|--------|--------------|
| **Microsoft DPA** | Måste verifieras | Verifiera att personuppgiftsbiträdesavtal är ingånget |
| **Copilot (Anthropic)** | Högrisk tredjelandsöverföring | Transfer Impact Assessment (TIA) krävs |
| **Diagnostikdata** | Sätt till "Required"-nivå | Dataminimering enligt artikel 5 |
| **Viva Insights** | Potentiellt artikel 9-data | DPIA + MBL-förhandling krävs |
| **EU Data Boundary** | Implementera | Minimera USA-överföringar |

### Licensöversikt - Rekommenderade planer

| Användningsfall | Rekommenderad licens | Juridisk motivering |
|----------------|----------------------|---------------------|
| **Grundläggande kommunikation** | Microsoft 365 Business Basic | Tillräckligt för e-post, Teams, SharePoint |
| **Produktivitet med lokala appar** | Microsoft 365 E3 | Inkluderar Office-appar + Intune + Entra ID P1 |
| **Säkerhet & Compliance** | Microsoft 365 E5 | Defender XDR, Purview Premium, Entra ID P2 |
| **AI-funktioner (Copilot)** | Microsoft 365 E3/E5 + Copilot-tillägg | Kräver TIA och särskild juridisk bedömning |
| **Frontline workers** | Microsoft 365 F3 | Begränsad funktionalitet, lägre kostnad |

### Snabbguide: Vad kan stängas av?

| Inställning | Påverkar | Admin-kontroll |
|-------------|----------|----------------|
| Diagnostikdata → "Required" | Alla M365-appar | Group Policy / Cloud Policy |
| Connected Experiences (analyze) | Copilot, Designer, Editor | Cloud Policy |
| Viva Insights | E-post/kalenderanalys | Admin Center |
| Mötesinspelningar | Teams | Teams Admin |
| Enhanced Device Inventory | Intune | Intune Admin |

---

## 1. Kommunikation & Samarbete

### 1.1 Exchange Online

**Beskrivning:** Molnbaserad e-posttjänst för e-post, kalender, kontakter och uppgifter.

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| E-postadress | ✅ | | Identifiering och routing |
| Visningsnamn | ✅ | | Identifiering |
| E-postinnehåll och bilagor | ✅ | | Meddelandeleverans |
| Kalenderdata | ✅ | | Schemaläggning |
| IP-adress vid inloggning | ✅ | | Säkerhet |
| Granskningsloggar | | ✅ | Efterlevnad |
| Viva Insights-data | | ✅ | Produktivitetsinsikter |
| Diagnostikdata (Optional) | | ✅ | Produktförbättringar |

**Dataminimering:** Stäng av Viva Insights, sätt diagnostik till "Required", begränsa ämnesradsloggning.

**Rättslig grund:**
- **Artikel 6.1(e)** - Behandling är nödvändig för att utföra en uppgift av allmänt intresse eller som ett led i myndighetsutövning
- **Motivering:** E-postkommunikation är en integrerad del av Stockholm stads myndighetskommunikation och dokumenthantering enligt Offentlighets- och sekretesslagen (2009:400)
- **Kompletterande grund:** Artikel 6.1(c) vid arkivering enligt Arkivlagen (1990:782)

**Licenskrav:**
- **Minsta licens:** Microsoft 365 Business Basic, Office 365 E1
- **Rekommenderad licens:** Microsoft 365 E3 (Exchange Online Plan 2 - 100 GB postlåda, obegränsad arkivering)
- **Plan 1 ingår i:** Business Basic, Business Standard, E1, F1, F3
- **Plan 2 ingår i:** Business Premium, E3, E5

**Microsoft Learn:** https://learn.microsoft.com/en-us/compliance/regulatory/gdpr-dpia-office365

---

### 1.2 Microsoft Teams

**Beskrivning:** Samarbetsplattform för chatt, möten, samtal och fildelning.

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Användaridentitet | ✅ | | Autentisering |
| Chattmeddelanden | ✅ | | Kommunikation |
| Mötesmetadata | ✅ | | Möteshantering |
| Röst/videodata | ✅ | | Realtidskommunikation |
| Närvarostatus | ✅ | | Tillgänglighet |
| Mötesinspelningar | | ✅ | Arkivering |
| Transkriptioner | | ✅ | Tillgänglighet |
| Diagnostikdata (Optional) | | ✅ | Produktförbättringar |

**Dataminimering:** Blockera inspelningar, inaktivera transkription, sätt diagnostik till "Required".

**Rättslig grund:**
- **Artikel 6.1(e)** - Nödvändig för myndighetens interna samverkan och kommunikation
- **Motivering:** Teams är en central plattform för samarbete och möteshantering i myndighetsutövning
- **Särskilt vid inspelningar:** Om inspelningar används måste transparenskrav enligt artikel 13 uppfyllas

**Licenskrav:**
- **Minsta licens:** Microsoft 365 Business Basic, Teams Essentials
- **Rekommenderad licens:** Microsoft 365 E3/E5
- **Tillgänglig i:** Alla Microsoft 365/Office 365-planer
- **Tillägg:** Teams Premium (avancerade mötesfunktioner, watermarks, end-to-end-kryptering)

**Microsoft Learn:** https://learn.microsoft.com/en-us/microsoftteams/privacy/policy-control-overview

---

### 1.3 SharePoint Online

**Beskrivning:** Dokumenthantering, intranät och samarbetswebbplatser.

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Användaridentitet | ✅ | | Behörighet |
| Användarprofildata | ✅ | | Personpresentation |
| Dokumentinnehåll | ✅ | | Lagring |
| Behörighetsdata | ✅ | | Åtkomstkontroll |
| Aktivitetsloggar | ✅ | | Efterlevnad |
| Sökhistorik | | ✅ | Förbättrade sökresultat |
| Webbplatsanalys | | ✅ | Insikter |

**Dataminimering:** Begränsa synliga profilegenskaper, korta lagringstid för loggar.

**Rättslig grund:**
- **Artikel 6.1(e)** - Nödvändig för dokumenthantering enligt Lag om kommuners och regioners informationshantering (2022:818)
- **Artikel 6.1(c)** - Rättslig förpliktelse vid arkivering
- **Motivering:** SharePoint är centralt för dokumenthantering och intranätfunktioner i myndighetsutövning

**Licenskrav:**
- **Minsta licens:** Microsoft 365 Business Basic, SharePoint Online Plan 1
- **Rekommenderad licens:** Microsoft 365 E3/E5 (SharePoint Online Plan 2 - obegränsad lagring)
- **Plan 1 ingår i:** Business Basic, Business Standard, E1, F1, F3
- **Plan 2 ingår i:** Business Premium, E3, E5
- **Tillägg:** SharePoint Advanced Management (SAM)

**Microsoft Learn:** https://learn.microsoft.com/en-us/sharepoint/compliant-environment

---

### 1.4 Microsoft OneDrive

**Beskrivning:** Personlig molnlagring och filsynkronisering.

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Användaridentitet | ✅ | | Ägarskap |
| Filinnehåll | ✅ | | Lagring |
| Filmetadata | ✅ | | Hantering |
| Delningsinformation | ✅ | | Åtkomstkontroll |
| Synkroniseringsstatus | ✅ | | Synkhantering |
| Aktivitetsloggar | | ✅ | Insyn |

**Dataminimering:** Blockera extern delning, begränsa synkronisering till godkända enheter.

**Rättslig grund:**
- **Artikel 6.1(e)** - Nödvändig för arbetsrelaterad dokumentlagring
- **Motivering:** OneDrive används för personliga arbetsrelaterade filer som är nödvändiga för tjänsteutövning
- **BYOD-scenario:** Om privata enheter används krävs artikel 6.1(a) samtycke eller MAM istället för MDM

**Licenskrav:**
- **Minsta licens:** Microsoft 365 Business Basic
- **Rekommenderad licens:** Microsoft 365 E3/E5
- **Standardlagring:** 1 TB per användare (utökningsbart till 5 TB)
- **Tillgänglig i:** Alla Microsoft 365/Office 365-planer

**Microsoft Learn:** https://learn.microsoft.com/en-us/sharepoint/onedrive-privacy-security-overview

---

## 2. AI & Copilot

### 2.1 Microsoft 365 Copilot Chat

**Beskrivning:** AI-chattfunktion som ger svar baserade på webben och organisationsdata.

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Användaridentitet | ✅ | | Autentisering |
| Prompts (frågor) | ✅ | | Generera svar |
| AI-svar | ✅ | | Visas för användare |
| Konversationshistorik | ✅ | | Kontext |
| Webbsökfrågor | | ✅ | Aktuell information |
| Metadata | ✅ | | Loggning |

**Viktigt:** Data används INTE för AI-träning. Prompts lagras i Exchange-brevlåda.

**Dataminimering:** Stäng av webbsökning, konfigurera kort retention policy.

**Rättslig grund:**
- **Artikel 6.1(e)** - Nödvändig för effektiv myndighetsutövning (produktivitet)
- **KRITISK JURIDISK NOTERING:** AI-behandling kräver särskild hänsyn enligt artikel 22 (automatiserat beslutsfattande)
- **Transparenskrav:** Registrerade måste informeras om AI-användning enligt artikel 13-14
- **Rekommendation:** Skapa AI-policy som definierar tillåtna användningsområden

**Licenskrav:**
- **Minsta licens:** Microsoft 365 Business Basic (ingår utan kostnad)
- **Tillgänglig i:** Business Basic/Standard/Premium, E3, E5, F1, F3, A1/A3/A5
- **Kostnad:** Inkluderad utan extra kostnad
- **Funktioner:** AI-chatt med webbaserad information, grundläggande AI-assistans

**Microsoft Learn:** https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy

---

### 2.2 Microsoft Copilot (Microsoft 365)

**Beskrivning:** AI-assistent i Word, Excel, PowerPoint, Outlook, Teams.

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Användaridentitet | ✅ | | Autentisering |
| Prompts | ✅ | | AI-svar |
| Microsoft Graph-data | ✅ | | Grunda svar i arbetsdata |
| Känslighetsetiketter | ✅ | | Informationsskydd |
| Webbsökfrågor | | ✅ | Kompletterande info |
| Personliga preferenser | | ✅ | Personalisering |

**Viktigt:** Kräver att "Connected Experiences (analyze content)" är aktiverat.

**Dataminimering:** Stäng av webbsökning, inaktivera enhanced personalization.

**Rättslig grund:**
- **Artikel 6.1(e)** - Nödvändig för effektiv dokumenthantering och myndighetsutövning
- **HÖGRISK TREDJELANDSÖVERFÖRING:** Data kan överföras till Anthropic (USA) - kräver Transfer Impact Assessment (TIA)
- **Artikel 22-krav:** Om Copilot används för beslut med rättslig verkan krävs mänsklig granskning
- **Rekommendation:** Begränsa användning till icke-känslig verksamhet tills EU Data Boundary för Copilot är tillgänglig

**Licenskrav:**
- **Minsta licens:** Microsoft 365 Business Basic + Copilot-tillägg
- **Rekommenderad licens:** Microsoft 365 E3/E5 + Copilot-tillägg
- **Tilläggsslicens krävs:** Ja - Microsoft 365 Copilot (separat köp, cirka 30 USD/användare/månad)
- **Förutsättningslicenser:** Business Basic/Standard/Premium, E3/E5, F1/F3, Office 365 E1/E3/E5
- **JURIDISK NOTERING:** Även om licensierad, kräver TIA-godkännande före användning

**Microsoft Learn:** https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy

---

### 2.3 Microsoft Copilot (Power Platform)

**Beskrivning:** AI-funktioner för att bygga appar och automatiseringar med naturligt språk.

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Användaridentitet | ✅ | | Autentisering |
| Prompts | ✅ | | Generera kod/appar |
| Miljödata | ✅ | | Kontext |
| Bing-sökdata | | ✅ | Webbkunskap |

**Viktigt:** Data överförs till EU-datacenter (Spanien/Sverige/Schweiz) för AI-bearbetning.

**Dataminimering:** Stäng av Copilot per miljö, inaktivera datadelning för AI-förbättring.

**Microsoft Learn:** https://learn.microsoft.com/en-us/power-platform/faqs-copilot-data-security-privacy

---

## 3. Produktivitetsappar

### 3.1 Microsoft 365 Suite (övergripande)

**Beskrivning:** Samlingsnamn för Office-produkterna.

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Licensieringsdata | ✅ | | Behörighet |
| Required Service Data | ✅ | | Grundfunktion |
| Required Diagnostic Data | ✅ | | Säkerhet |
| Optional Diagnostic Data | | ✅ | Produktförbättring |
| Connected Experiences | | ✅ | AI/moln-funktioner |

**Microsoft Learn:** https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/overview-privacy-controls

---

### 3.2 Microsoft 365 Apps (Word, Excel, PowerPoint, Outlook)

**Beskrivning:** Skrivbordsversioner av Office-program.

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Användaridentitet | ✅ | | Licensiering |
| Dokumentinnehåll | ✅ | | Kärnfunktion |
| Required Diagnostic Data | ✅ | | Säkerhet |
| Optional Diagnostic Data | | ✅ | Förbättringar |
| Connected Experiences (analyze) | | ✅ | Designer, Editor, Översättare |
| Connected Experiences (download) | | ✅ | Mallar, bilder |

**Dataminimering:** Sätt diagnostik till "Required", stäng av "analyze content"-upplevelser.

**Microsoft Learn:** https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/manage-privacy-controls

---

### 3.3 Microsoft 365 for the Web

**Beskrivning:** Webbversioner av Office-program.

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Användaridentitet | ✅ | | Autentisering |
| Dokumentinnehåll | ✅ | | Redigering |
| Sessionsdata | ✅ | | Funktion |

**OBS:** Begränsade integritetskontroller jämfört med skrivbordsversioner.

**Microsoft Learn:** https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/products-versions-privacy-controls

---

### 3.4 Microsoft Bookings

**Beskrivning:** Bokningssystem för möten och tjänster.

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Kundens namn | ✅ | | Identifiering |
| E-postadress | ✅ | | Bekräftelser |
| Telefonnummer | | ✅ | Påminnelser (SMS) |
| Anteckningar | | ✅ | Bokningsinformation |
| Anpassade fält | | ✅ | Organisationsbehov |

**Dataminimering:** Aktivera endast nödvändiga fält, begränsa tillgång till bokningsdata.

**Microsoft Learn:** https://learn.microsoft.com/en-us/microsoft-365/bookings/bookings-faq

---

### 3.5 Microsoft Clipchamp

**Beskrivning:** Videoredigeringsverktyg.

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Användaridentitet | ✅ | | Autentisering |
| Videoinnehåll | ✅ | | Redigering |
| Projektmetadata | ✅ | | Projekthantering |
| Exporthistorik | ✅ | | Spårning |

**Microsoft Learn:** https://learn.microsoft.com/en-us/microsoft-365/admin/setup/clipchamp

---

### 3.6 Microsoft Forms

**Beskrivning:** Enkäter och formulär.

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Formulärskapare (identitet) | ✅ | | Ägarskap |
| Respondentens e-post | | ✅ | Svarsidentifiering |
| Svar på frågor | ✅ | | Datainsamling |
| IP-adress | | ✅ | Säkerhet |

**Dataminimering:** Tillåt anonyma svar, begränsa insamling av respondentdata.

**Microsoft Learn:** https://learn.microsoft.com/en-us/microsoft-forms/set-up-microsoft-forms

---

### 3.7 Microsoft Stream

**Beskrivning:** Videolagring och streaming.

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Uppladdare (identitet) | ✅ | | Ägarskap |
| Videoinnehåll | ✅ | | Lagring/streaming |
| Metadata | ✅ | | Sökning |
| Tittardata | | ✅ | Analys |
| Transkriptioner | | ✅ | Tillgänglighet |

**Microsoft Learn:** https://learn.microsoft.com/en-us/stream/

---

### 3.8 Planner

**Beskrivning:** Uppgiftshantering och projektplanering.

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Användaridentitet | ✅ | | Tilldelning |
| Uppgifter (titel, beskrivning) | ✅ | | Kärnfunktion |
| Tilldelade personer | ✅ | | Ansvar |
| Förfallodatum | | ✅ | Planering |
| Kommentarer | | ✅ | Samarbete |

**Microsoft Learn:** https://learn.microsoft.com/en-us/planner/planner-security-privacy-compliance

---

### 3.9 Sway

**Beskrivning:** Presentationer och rapporter.

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Skapare (identitet) | ✅ | | Ägarskap |
| Presentationsinnehåll | ✅ | | Kärnfunktion |
| Delningsinställningar | ✅ | | Åtkomstkontroll |
| Visningsstatistik | | ✅ | Analys |

**Microsoft Learn:** https://support.microsoft.com/en-us/sway

---

## 4. Säkerhet & Compliance

### 4.1 Microsoft Defender XDR

**Beskrivning:** Säkerhetstjänst för detektion och respons över slutpunkter, e-post och identiteter.

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Fildata (namn, hash) | ✅ | | Hotidentifiering |
| Processdata | ✅ | | Anomalidetektion |
| Nätverksanslutningar | ✅ | | Skadlig kommunikation |
| Användaridentitet | ✅ | | Korrelation |
| Platsdata (land, stad) | ✅ | | "Omöjliga resor" |
| Webbsideinformation | | Delvis | Blockering |
| Utökad diagnostik | | ✅ | Förbättringar |
| Provdata (filer) | | ✅ | Djupare analys |

**Lagringstid:** 180 dagar (standard), 30 dagar (Advanced Hunting).

**Dataminimering:** Sätt diagnostik till "Obligatorisk", inaktivera automatisk provinlämning.

**Microsoft Learn:** https://learn.microsoft.com/en-us/defender-xdr/data-privacy

---

### 4.2 Microsoft Purview

**Beskrivning:** Compliance-plattform för granskning, eDiscovery och informationsskydd.

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Granskningsloggar | ✅ | | Spårbarhet |
| E-post (vid eDiscovery) | Vid behov | | Utredningar |
| Chattmeddelanden | Vid behov | | Utredningar |
| Dokumentinnehåll | Vid behov | | Utredningar |
| Copilot-interaktioner | ✅ | | AI-övervakning |
| Användarbeteende | ✅ | | Insiderrisk |

**Lagringstid:** 180 dagar (Standard), 1 år (Premium E5), upp till 10 år (addon).

**Dataminimering:** Konfigurera kortare retention, aktivera pseudonymisering för insiderrisk.

**Microsoft Learn:** https://learn.microsoft.com/en-us/purview/audit-solutions-overview

---

### 4.3 Microsoft Entra

**Beskrivning:** Identitets- och åtkomsthantering (tidigare Azure AD).

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Användarprofil | ✅ | | Identitet |
| Inloggningsloggar | ✅ | | Säkerhet |
| Granskningsloggar | ✅ | | Spårbarhet |
| Riskiga inloggningar | ✅ | | Kontoskydd |
| Geografisk plats | ✅ | | "Omöjliga resor" |
| IP-adress | ✅ | | Säkerhet |
| MFA-detaljer | ✅ | | Granskning |
| Provisioneringloggar | | ✅ | Felsökning |

**Lagringstid:** 7 dagar (Free), 30 dagar (P1/P2), upp till 90 dagar för riskiga inloggningar (P2).

**Microsoft Learn:** https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-reports-data-retention

---

## 5. Enhetshantering

### 5.1 Basic Mobility and Security

**Beskrivning:** Grundläggande MDM ingår i Microsoft 365.

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Enhetsidentitet | ✅ | | Hantering |
| OS-version | ✅ | | Kompatibilitet |
| Efterlevnadsstatus | ✅ | | Säkerhet |
| Serienummer | ✅ | | Identifiering |

**Microsoft Learn:** https://learn.microsoft.com/en-us/microsoft-365/admin/security-and-compliance/m365b-devices-basic-mobility-security-overview

---

### 5.2 Microsoft Intune

**Beskrivning:** Fullskalig MDM/MAM för Windows, iOS, macOS, Android.

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Användar-ID | ✅ | | Koppling |
| Enhets-ID | ✅ | | Hantering |
| Serienummer | ✅ | | Identifiering |
| IMEI-nummer | ✅ | | Mobilidentifiering |
| OS-version | ✅ | | Kompatibilitet |
| Appinventering (hanterade) | ✅ | | Compliance |
| Enhanced Device Inventory | | ✅ | Djupare insyn |
| Device Query | | ✅ | Realtidsdata |
| Platsdata | | ✅ | Endast vid "Locate Device" |

**Intune samlar ALDRIG in:** Samtalshistorik, webbhistorik, personlig e-post, SMS, kontakter, lösenord, kalender, foton.

**Dataminimering:** Stäng av Enhanced Device Inventory, Device Query; använd MAM för BYOD.

**Microsoft Learn:** https://learn.microsoft.com/en-us/intune/intune-service/protect/privacy-personal-data

---

### 5.3 Windows 365

**Beskrivning:** Molnbaserade Windows-datorer.

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Användar-ID | ✅ | | Koppling |
| Cloud PC-konfiguration | ✅ | | Provisionering |
| Diagnostikdata | ✅ | | Funktion |
| AI-funktioner | | ✅ | (Avstängda som standard) |

**Microsoft Learn:** https://learn.microsoft.com/en-us/windows-365/enterprise/privacy-personal-data

---

### 5.4 Windows Autopatch

**Beskrivning:** Automatisk uppdateringshantering för Windows.

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Enhets-ID | ✅ | | Uppdateringshantering |
| Uppdateringsstatus | ✅ | | Spårning |
| Windows diagnostikdata | ✅ | | Kvalitetssäkring |

**Krav:** Windows diagnostikdata måste vara minst "Required"-nivå.

**Microsoft Learn:** https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/overview/windows-autopatch-privacy

---

### 5.5 Universal Print

**Beskrivning:** Molnbaserad utskriftshantering.

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Användarens e-post | ✅ | | Autentisering |
| Utskriftsjobbmetadata | ✅ | | Hantering |
| Dokumentinnehåll | ✅ | | Utskrift (raderas efter) |

**Viktigt:** Dokumentinnehåll raderas efter utskrift.

**Microsoft Learn:** https://learn.microsoft.com/en-us/universal-print/fundamentals/user-privacy-personal-data

---

## 6. Automatisering & Plattform

### 6.1 Microsoft Power Automate

**Beskrivning:** Automatisering av arbetsflöden.

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Användarkonto | ✅ | | Ägarskap |
| Körningshistorik | ✅ | | Felsökning |
| Anslutningsuppgifter | ✅ | | Integration |
| Data via connectors | Beror på | | Flödeslogik |

**Lagringstid körningshistorik:** 28 dagar.

**Microsoft Learn:** https://learn.microsoft.com/en-us/power-automate/privacy-dsr-summary

---

### 6.2 Power Apps

**Beskrivning:** Lågkods-appbyggare.

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Användarkonto | ✅ | | Ägarskap |
| App-metadata | ✅ | | Hantering |
| Kunddata i Dataverse | Beror på | | Appdata |

**Microsoft Learn:** https://learn.microsoft.com/en-us/power-platform/admin/powerapps-privacy-dsr-guide

---

### 6.3 Power Platform (övergripande)

**Beskrivning:** Plattform för Power Apps, Power Automate, Power BI.

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Miljöidentitet | ✅ | | Styrning |
| Connectoranvändning | ✅ | | Säkerhet |

**Dataminimering:** DLP-policyer för att begränsa connector-kombination.

**Microsoft Learn:** https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention

---

## 7. Projekt & HR

### 7.1 Project for the Web

**Beskrivning:** Projekthantering i webbläsare.

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Användarkonto | ✅ | | Tilldelning |
| Uppgifter | ✅ | | Planering |
| Resursnamn | ✅ | | Tilldelning |

**Data lagras i Dataverse** - full kontroll över säkerhet och export.

**Microsoft Learn:** https://learn.microsoft.com/en-us/project-for-the-web/export-user-data-from-project-for-the-web

---

### 7.2 Project Online

**Beskrivning:** Fullskalig projektportföljhantering (pensioneras september 2026).

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Resursnamn | ✅ | | Identifiering |
| E-postadress | ✅ | | Kommunikation |
| Uppgiftstilldelningar | ✅ | | Planering |
| Tidrapporter | | ✅ | Tidsredovisning |
| Timpris | | ✅ | Budgetering |

**Microsoft Learn:** https://learn.microsoft.com/en-us/projectonline/export-user-data-from-project-online

---

### 7.3 Microsoft Viva

**Beskrivning:** Medarbetarupplevelse-plattform.

#### Viva Insights (Personliga insikter)

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| E-post/kalendermetadata | ✅ | | Insikter |
| Mötesfrekvens | ✅ | | Produktivitet |
| Samarbetstid | ✅ | | Välmående |

**Behandlar ALDRIG:** Innehåll i meddelanden eller bilagor.

**Opt-out:** Användare kan välja bort.

#### Viva Insights (Chef/organisation)

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Aggregerad beteendedata | ✅ | | Trender |

**Skydd:** Minimum 5 personer per grupp, differential privacy.

#### Viva Glint

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| E-postadress | ✅ | | Enkätutskick |
| Enkätsvar | ✅ | | Analys |
| Organisationsdata | ✅ | | Segmentering |

**Konfidentialitet:** Minimum 3 svar för att visa resultat.

**Microsoft Learn:** https://learn.microsoft.com/en-us/viva/insights/advanced/privacy/privacy

---

## Gemensamma principer

### Datakategorier enligt Microsoft

| Kategori | Beskrivning | Exempel |
|----------|-------------|---------|
| **Kunddata** | Data användare skapar | Dokument, e-post |
| **Tjänstgenererad data** | Data från drift | Användningsdata |
| **Diagnostikdata** | Telemetri | Prestandamätning |
| **Supportdata** | Vid support | Felsökningsinfo |

### Diagnostikdatanivåer

| Nivå | Beskrivning | Rekommendation |
|------|-------------|----------------|
| **Required** | Minsta möjliga | Rekommenderas för dataminimering |
| **Optional** | Utökad | Endast om nödvändigt |
| **Neither** | Ingen | Begränsar felsökning |

### Connected Experiences

| Typ | Exempel | Kan stängas av |
|-----|---------|----------------|
| Analyze content | Copilot, Designer, Editor | ✅ |
| Download content | Mallar, bilder | ✅ |
| Optional | LinkedIn, väder | ✅ |

### EU Data Boundary

Microsoft lagrar kunddata i vila inom EU för:
- Exchange Online
- SharePoint Online
- OneDrive
- Teams
- Intune (delvis)

**OBS:** Vissa AI-tjänster (Anthropic-modeller i Copilot) är undantagna.

### Lagringstider (sammanfattning)

| Tjänst | Standard | Konfigurerbar |
|--------|----------|---------------|
| Kunddata | Under avtal + 90 dagar | Via retention policies |
| Granskningsloggar | 180 dagar | Upp till 10 år (addon) |
| Diagnostikdata | Upp till 18 månader | Begränsat |
| Papperskorg | 93 dagar | Nej |

### GDPR-rättigheter

Microsoft stöder:
- **Åtkomst** (art. 15) - via DSR i Compliance Center
- **Rättelse** (art. 16) - användare/admin
- **Radering** (art. 17) - via DSR
- **Begränsning** (art. 18) - konfiguration
- **Portabilitet** (art. 20) - export via DSR
- **Invändning** (art. 21) - opt-out från funktioner

---

## Juridisk analys

### Sammanfattning av juridiska krav

Detta avsnitt sammanfattar de viktigaste juridiska aspekterna för Stockholm stads användning av Microsoft 365.

### 1. Personuppgiftsansvarig och biträde (Artikel 28)

#### Rollfördelning

| Roll | Organisation | Ansvar |
|------|--------------|--------|
| **Personuppgiftsansvarig (PuA)** | Stockholm stad | Bestämmer ändamål och medel, juridiskt ansvarig enligt GDPR, svarar mot registrerade |
| **Personuppgiftsbiträde (PuB)** | Microsoft Corporation / Microsoft Ireland | Behandlar data på uppdrag, måste ha PuBA enligt artikel 28.3, ansvarar för säkerhetsåtgärder |
| **Underbiträden** | Anthropic (AI), Azure-underleverantörer, etc. | Måste godkännas av Stockholm stad, samma skyldigheter som huvudbiträde |

#### Kritiska verifieringskrav

| Krav | Status | Åtgärd |
|------|--------|--------|
| **Microsoft DPA är ingånget** | Måste verifieras | Juridisk avdelning ska bekräfta att DPA gäller för stadens avtal |
| **DPA följer SCC 2021** | Måste verifieras | Verifiera att Attachment 2 refererar till SCC 2021, INTE Privacy Shield |
| **Underbiträden är godkända** | Måste granskas | Granska underbiträdeslista och dokumentera godkännande |
| **Revisionsrättigheter** | SOC 2, ISO 27001 | Acceptera certifieringar som revisionsbevis |
| **Incidenthantering** | Process krävs | Etablera kontaktpunkt och beslutsprocess för IMY-anmälan |

**Microsofts DPA:**
- **Dokument:** Microsoft Products and Services Data Protection Addendum (DPA)
- **Länk:** https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA
- **Omfattning:** Alla Microsoft 365-tjänster
- **Inkluderar:** Standard Contractual Clauses (SCC 2021), säkerhetsåtgärder, underbiträdesvillkor

### 2. Känsliga personuppgifter (Artikel 9)

#### Identifierade potentiella artikel 9-uppgifter

| Uppgiftstyp | Tjänst | Artikel 9-status | Slutsats | Åtgärd |
|-------------|--------|------------------|----------|--------|
| **IMEI-nummer** | Intune | NEJ (personuppgift, ej biometrisk) | Artikel 6 gäller | Begränsa åtkomst, logga användning |
| **Personnummer** | Entra ID, alla tjänster | NEJ (men särskilt skyddsvärt enligt svensk lag) | Artikel 6 + svensk lag | Dataminimering, DLP-policies, dokumentera nödvändighet |
| **Viva Insights-data** | Viva Insights | POTENTIELLT JA (om kopplat till hälsa) | Högrisk | MBL-förhandling, DPIA, opt-out, policy mot disciplinär användning |
| **Sjukfrånvaro** | Outlook, HR-system | JA (alltid hälsodata) | Artikel 9.2(b) undantag krävs | Separat HR-system, strikt åtkomstkontroll, lagringstid 2 år |

#### Särskild analys: Personnummer

**Svensk lagstiftning:**
- Artikel 87 GDPR tillåter medlemsstater att precisera villkor
- Dataskyddsförordningens tillämplighet SFS 2018:218
- Offentlighets- och sekretesslagen (2009:400)

**Huvudregel:** Personnummer får ENDAST behandlas om:
1. Det är klart motiverat med hänsyn till ändamålet
2. Ändamålet inte kan tillgodoses på annat sätt
3. Det är nödvändigt för säker identifiering

**Rekommendationer:**
- Använd INTE personnummer i Entra ID om intern ID-kod fungerar
- Maskera personnummer i loggar och gränssnitt (visa XXXXXX-XXXX)
- Kryptera fält som innehåller personnummer
- Logga all åtkomst till personnummer
- Använd DLP-policies för att förhindra läckage

#### Särskild analys: Viva Insights

**Juridisk frågeställning:** Utgör arbetsmiljödata (möten, e-post, arbetstid) hälsodata?

**Slutsats:** Metadata i sig är INTE hälsodata, men kan bli det om:
- Data används för prestandautvärdering eller disciplinära åtgärder
- Data kombineras med frånvaro för att dra slutsatser om hälsa
- Omfattande övertid + få möten indikerar stress eller utbrändhet

**Rättsligt säkert scenario:**
- Aggregerad analys (minst 10 personer, differential privacy)
- Individuella insikter ENDAST synliga för användaren själv
- Förbättring av arbetsmiljö (ej disciplinära åtgärder)
- Tydlig policy: "Viva-data får ALDRIG användas för prestandabedömning"

**REKOMMENDATION:** Använd INTE Viva Insights utan föregående juridisk granskning och MBL-förhandling.

### 3. Tredjelandsöverföringar (Kapitel V - Schrems II)

#### Juridiskt ramverk

**Grundprincip (Artikel 44):** Skyddsnivån för personuppgifter får inte undergrävs vid överföring till tredjeland.

**USA är tredjeland:** Privacy Shield ogiltigförklarades i Schrems II (C-311/18, 2020-07-16).

#### Överföringsmekanismer för Microsoft 365

| Mekanism | Status för USA | Microsoft-tillämpning |
|----------|----------------|----------------------|
| **Adequacy decision** | EU-US Data Privacy Framework (DPF) 2023 | Microsoft är certifierad |
| **Standard Contractual Clauses (SCC)** | Giltiga (med TIA) | Inkluderat i Microsoft DPA |
| **Binding Corporate Rules (BCR)** | Giltiga | Microsoft har BCR |
| **EU Data Boundary** | Kompletterande åtgärd | Aktiveras för vissa tjänster |

#### EU-US Data Privacy Framework (DPF)

**Status:**
- Antaget 10 juli 2023 (Commission Implementing Decision (EU) 2023/1795)
- Microsoft Corporation är certifierad
- Ersätter Privacy Shield

**JURIDISK OSÄKERHET:**
- DPF kommer troligen att utmanas i domstol ("Schrems III")
- Samma strukturella problem som Privacy Shield (FISA 702, CLOUD Act)
- Förväntas ogiltigförklaras inom 2-5 år

**REKOMMENDATION:** Förlita dig INTE enbart på DPF. Genomför TIA även för DPF-certifierade företag.

#### Amerikanska övervakningslagar

| Lag | Relevans | Risk för Microsoft 365 |
|-----|----------|------------------------|
| **FISA Section 702** | NSA kan övervaka icke-amerikaner utanför USA | Microsoft kan tvingas lämna ut data |
| **Executive Order 12333** | CIA/militär underrättelseverksamhet utan domstolsprövning | Möjlig avlyssning av datakablar |
| **CLOUD Act** | USA kan kräva data lagrad utanför USA | EU Data Boundary skyddar INTE mot CLOUD Act |

#### Transfer Impact Assessment (TIA) - Sammanfattning

Stockholm stad måste genomföra TIA för varje tredjelandsöverföring:

**ÖVERFÖRING 1: Diagnostikdata till Microsoft Corporation (USA)**
- **Risk:** Medel (om "Required"), Hög (om "Optional")
- **Beslut:** Godkänd om diagnostik sätts till "Required"-nivå
- **Åtgärd:** Stäng av Optional Diagnostic Data

**ÖVERFÖRING 2: Copilot-data till Anthropic (USA)**
- **Risk:** HÖG
- **Problem:** Anthropic är INTE DPF-certifierad, ingen EU-instans, ingen transparensrapport
- **Beslut:**
  - Alternativ A: Begränsad användning (endast pilot-grupp, icke-känslig verksamhet)
  - Alternativ B: Vänta på EU Data Boundary för Copilot
  - Alternativ C: Använd inte Copilot (REKOMMENDERAS)

**ÖVERFÖRING 3: Intune diagnostikdata**
- **Risk:** Låg
- **Beslut:** Godkänd (EU Data Boundary + DPF ger tillräckligt skydd)

#### EU Data Boundary

**Vad är det:** Microsofts åtagande att lagra kunddata i vila inom EU.

**Omfattade tjänster:**
- Exchange Online, SharePoint Online, OneDrive, Teams (meddelanden/filer)
- Microsoft Intune (enhetsdata)
- Microsoft 365 Copilot (begränsad - vissa AI-modeller i USA)

**VIKTIGA BEGRÄNSNINGAR:**
1. Data i vila, INTE i transit (E.O. 12333 kan användas vid transit)
2. Undantag för AI-tjänster (Anthropic-modeller), diagnostikdata, supportdata
3. CLOUD Act gäller fortfarande (USA kan begära data även lagrad i EU)

**Juridisk värdering:**
- EU Data Boundary är en POSITIV kompletterande åtgärd
- Det är INTE en överföringsmekanism enligt artikel 46
- Det befriar INTE från TIA
- Det minskar risk för FISA 702, men skyddar INTE mot CLOUD Act

#### Kompletterande tekniska åtgärder

| Åtgärd | Effektivitet | Tillämpbart för M365 | Stockholm stads kontroll |
|--------|--------------|----------------------|--------------------------|
| **Customer-managed keys** | Medel-Hög | Ja (kräver E5) | Hög |
| **End-to-end-kryptering** | Hög | Begränsat (S/MIME, IRM) | Medel |
| **Data minimization** | Medel | Ja ("Required" diagnostic level) | Hög |
| **EU Data Boundary** | Medel | Ja | Medel |
| **Information Rights Management** | Medel | Ja | Hög |

**REKOMMENDATION:** Implementera Customer Key (ingår i E5) för att förhindra att Microsoft kan läsa data utan stadens godkännande.

### 4. Kritiska åtgärder

#### Måste genomföras omedelbart

| Prioritet | Åtgärd | Artikel | Tidsfrist | Ansvarig |
|-----------|--------|---------|-----------|----------|
| 1 | Genomför TIA för Copilot-tjänster (Anthropic) | Kapitel V | Omedelbart | DSO + IT |
| 2 | Verifiera att Microsoft DPA är ingånget | Artikel 28 | 1 vecka | Juridisk |
| 3 | Sätt diagnostikdata till "Required"-nivå | Artikel 5 | 2 veckor | IT |
| 4 | Stäng av Optional Diagnostic Data | Artikel 5 | 2 veckor | IT |
| 5 | Dokumentera rättslig grund per tjänst | Artikel 6, 30 | 1 månad | DSO |
| 6 | Genomför DPIA för Defender XDR | Artikel 35 | 1 månad | DSO + Säkerhet |
| 7 | Besluta om Copilot-användning | Kapitel V | 2 veckor | IT-chef + DSO |

#### Bör genomföras (hög prioritet)

| Prioritet | Åtgärd | Tidsfrist |
|-----------|--------|-----------|
| 8 | Granska underbiträdeslista från Microsoft | 1 månad |
| 9 | Implementera DLP-policies för att blockera art. 9-data i Copilot | 2 månader |
| 10 | Skapa policy för AI-användning i myndighetsutövning | 2 månader |
| 11 | MBL-förhandling om Viva Insights (om planeras) | Före aktivering |
| 12 | Genomför DPIA för Viva Insights | Före aktivering |
| 13 | Implementera Customer Key för Exchange/SharePoint | 6 månader |
| 14 | Skapa incidenthanteringsprocess för Microsoft-incidenter | 3 månader |

### 5. Dokumentationspaket att skapa

Stockholm stad bör skapa följande dokument för GDPR-efterlevnad:

| Dokument | Syfte | Baserat på artikel |
|----------|-------|-------------------|
| **Behandlingsregister** | Lista alla behandlingar med rättslig grund | Artikel 30 |
| **DPIA - Microsoft Defender XDR** | Konsekvensbedömning för säkerhetsövervakning | Artikel 35 |
| **DPIA - Microsoft 365 Copilot** | Konsekvensbedömning för AI-behandling | Artikel 35 |
| **DPIA - Viva Insights** | Konsekvensbedömning för arbetsmiljödata | Artikel 35 |
| **TIA-sammanställning** | Alla tredjelandsöverföringar dokumenterade | Kapitel V |
| **Legitimate Interest Assessment** | Intresseavvägning för säkerhetstjänster | Artikel 6.1(f) |
| **Underbiträdesregister** | Lista över Microsofts underbiträden | Artikel 28.2 |
| **AI-användningspolicy** | Regler för Copilot i myndighetsutövning | Artikel 22 |
| **Incidenthanteringsplan** | Process för säkerhetsincidenter | Artikel 33-34 |
| **Sekretessinformation (anställda)** | Artikel 13-information om M365-behandling | Artikel 13 |
| **Sekretessinformation (medborgare)** | Artikel 13-information vid Forms/Bookings | Artikel 13 |

---

## Licensöversikt

### Licensnivåer per plan

#### Microsoft 365 Business-planer

| Tjänst | Business Basic | Business Standard | Business Premium |
|--------|---------------|-------------------|------------------|
| Exchange Online | Plan 1 | Plan 1 | Plan 1 |
| Teams | Ja | Ja | Ja |
| SharePoint | Ja | Ja | Ja |
| OneDrive | 1 TB | 1 TB | 1 TB |
| M365 Apps (desktop) | Nej | Ja | Ja |
| M365 Apps (web) | Ja | Ja | Ja |
| Intune | Nej | Nej | Plan 1 |
| Entra ID | Free | Free | P1 |
| Defender for Office 365 | Nej | Nej | Plan 1 |
| Bookings, Forms, Planner | Ja | Ja | Ja |
| Power Apps/Automate | Seeded | Seeded | Seeded |
| Windows Autopatch | Nej | Nej | Ja |
| Universal Print | Nej | Nej | Ja |
| **Pris (ca)** | 60 SEK/mån | 125 SEK/mån | 220 SEK/mån |

#### Microsoft 365 Enterprise-planer

| Tjänst | E1 | E3 | E5 |
|--------|-----|-----|-----|
| Exchange Online | Plan 1 | Plan 2 | Plan 2 |
| Teams | Ja | Ja | Ja |
| SharePoint | Plan 1 | Plan 2 | Plan 2 |
| OneDrive | 1 TB | Obegränsad | Obegränsad |
| M365 Apps (desktop) | Nej | Ja | Ja |
| Intune | Nej | Plan 1 | Plan 1 |
| Entra ID | Free | P1 | P2 |
| Defender XDR | Nej | Nej | Ja |
| Defender for Office 365 | Nej | Nej | Plan 2 |
| Defender for Endpoint | Nej | Nej | Plan 2 |
| Purview (DLP) | Basic | Standard | Premium |
| Purview (eDiscovery) | Nej | Standard | Premium |
| Power BI | Nej | Nej | Pro |
| Viva Insights | Personal | Personal | Personal |
| Windows Autopatch | Nej | Ja | Ja |
| **Pris (ca)** | 100 SEK/mån | 360 SEK/mån | 570 SEK/mån |

#### Microsoft 365 F-planer (Frontline workers)

| Tjänst | F1 | F3 |
|--------|-----|-----|
| Exchange Online | Kiosk | Kiosk |
| Teams | Ja | Ja |
| OneDrive | 2 GB | 2 GB |
| M365 Apps (desktop) | Nej | Nej |
| Intune | Ja | Ja |
| Entra ID | P1 | P1 |
| Windows Enterprise | E3 | E3 |
| **Pris (ca)** | 40 SEK/mån | 85 SEK/mån |

### Rekommendation för Stockholm stad

| Användartyp | Rekommenderad licens | Motivering |
|-------------|----------------------|------------|
| **Administrativ personal** | Microsoft 365 E3 | Office-appar, Intune, Entra ID P1, tillräcklig lagring |
| **IT-säkerhet/Compliance** | Microsoft 365 E5 | Defender XDR, Purview Premium, Entra ID P2, Customer Key |
| **Frontline workers** | Microsoft 365 F3 | Begränsad funktionalitet, lägre kostnad, tillräckligt för mobilanvändare |
| **Chefer/beslutsfattare** | Microsoft 365 E3 (+ Copilot efter TIA) | Produktivitet + AI (om juridiskt godkänt) |

### Tilläggslicenser att överväga

| Tillägg | Syfte | Kostnad | Rekommendation |
|---------|-------|---------|----------------|
| **Microsoft 365 Copilot** | AI-assistans | ~300 SEK/mån | VÄNTA på EU Data Boundary eller använd ej |
| **Intune Suite** | Avancerad enhetshantering | Tillägg till Plan 1 | Om behov av Endpoint Privilege Management |
| **Microsoft 365 E5 Security** | Säkerhetsfunktioner utan E5 | Tillägg till E3 | Om Defender XDR behövs utan full E5 |
| **Customer Key** | Egen krypteringsnyckel | Ingår i E5 | REKOMMENDERAS för känslig data |
| **Viva Suite** | Alla Viva-moduler | ~120 SEK/mån | INTE förrän MBL-förhandling genomförd |

### Kostnadsjämförelse (exempel 1000 användare)

| Scenario | Licens | Månadskostnad | Årskostnad | Kommentar |
|----------|--------|---------------|------------|-----------|
| **Grundläggande** | Business Basic × 1000 | 60 000 SEK | 720 000 SEK | Endast webappar, ingen Intune |
| **Standard** | E3 × 1000 | 360 000 SEK | 4 320 000 SEK | Rekommenderad nivå |
| **Hög säkerhet** | E5 × 1000 | 570 000 SEK | 6 840 000 SEK | Defender XDR, Purview Premium |
| **Blandad** | E3 × 800 + E5 × 200 | 402 000 SEK | 4 824 000 SEK | Kostnadsoptimerad hybrid |

---

## Referenser

### Övergripande dokumentation
- [Microsoft Trust Center](https://www.microsoft.com/trust-center)
- [Microsoft Privacy Statement](https://privacy.microsoft.com/privacystatement)
- [Microsoft DPA](https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA)
- [GDPR DPIA för Office 365](https://learn.microsoft.com/en-us/compliance/regulatory/gdpr-dpia-office365)

### Sekretessinställningar
- [Privacy controls overview](https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/overview-privacy-controls)
- [Manage privacy controls](https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/manage-privacy-controls)

### Tjänstespecifik dokumentation
Se Microsoft Learn-länkar under respektive tjänst ovan.

---

**Dokumentversion:** 2.0 (konsoliderad)
**Ursprungligt dokument:** MICROSOFT_365_PERSONUPPGIFTER_DPIA.md v1.0
**Integrerade dokument:**
- MICROSOFT_365_JURIDISK_KOMPLETTERING.md
- MICROSOFT_365_LICENSKRAV.md

**Skapades:** 2026-02-02
**Konsoliderades:** 2026-02-02
**Nästa granskning:** Bör uppdateras vid större produktförändringar eller minst årligen.

**Dokumentstatus:** SLUTGILTIG VERSION - Detta dokument är nu självständigt och ersätter de tre separata dokumenten för DPIA-användning.
