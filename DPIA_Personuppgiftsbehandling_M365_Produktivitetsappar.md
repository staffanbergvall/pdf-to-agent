# Personuppgiftsbehandling i Microsoft 365 Produktivitetsappar
## Konsekvensbedömning avseende dataskydd (DPIA)

**Dokumentversion:** 1.0
**Datum:** 2026-02-02
**Syfte:** Kartlaggning av personuppgiftsbehandling for Microsoft 365 Produktivitetsappar

---

## Innehallsforteckning
1. [Sammanfattning](#sammanfattning)
2. [Microsoft 365 Suite (Overgripande)](#1-microsoft-365-suite-overgripande)
3. [Microsoft 365 Apps (Word, Excel, PowerPoint, Outlook desktop)](#2-microsoft-365-apps-word-excel-powerpoint-outlook-desktop)
4. [Microsoft 365 for the web](#3-microsoft-365-for-the-web)
5. [Microsoft Bookings](#4-microsoft-bookings)
6. [Microsoft Clipchamp](#5-microsoft-clipchamp)
7. [Microsoft Forms](#6-microsoft-forms)
8. [Microsoft Stream](#7-microsoft-stream)
9. [Planner](#8-planner)
10. [Sway](#9-sway)
11. [Sammanfattande integritetskontroller](#sammanfattande-integritetskontroller)

---

## Sammanfattning

Microsoft 365 Produktivitetsappar samlar in personuppgifter i huvudsak inom fyra kategorier:

1. **Kunddata** - Det innehall anvandare skapar (dokument, e-post, etc.)
2. **Diagnostikdata** - Teknisk information om produktanvandning
3. **Anslutna upplevelser** (Connected Experiences) - Molnbaserade funktioner
4. **Nodvandiga tjänstedata** - Data som kravs for att tjänsten ska fungera

**Viktigt for jurister:** Microsoft agerar som *personuppgiftsbiträde* (data processor) for kunddata. Organisationen ar *personuppgiftsansvarig* (data controller). Detta regleras i Microsofts Data Protection Addendum (DPA).

---

## 1. Microsoft 365 Suite (Overgripande)

**Beskrivning:** Microsoft 365 ar en svit av produktivitetsverktyg som delar gemensamma integritetskontroller och datainsamlingsmekanismer.

### Tre nivaer av diagnostikdata

| Niva | Obligatorisk | Valbar | Beskrivning |
|------|--------------|--------|-------------|
| **Obligatorisk (Required)** | Ja | - | Minsta nodvandiga data for att halla Office sakert och uppdaterat |
| **Valfri (Optional)** | - | Ja | Ytterligare data for produktforbattringar och felsökning |
| **Ingen (Neither)** | - | Ja | Ingen klientdiagnostikdata skickas (nodvandiga tjänstedata skickas fortfarande) |

### Kategorier av diagnostikdata

| Kategori | Innehall | Syfte |
|----------|----------|-------|
| **Programinstallation och inventering** | Installerad produktversion, tillagg, installationsstatus | Sakerstalla korrekt installation |
| **Produkt- och tjänstanvandning** | Vilka funktioner som anvands, navigeringsmönster | Forbattra anvandarvanligheten |
| **Produkt- och tjänstprestanda** | Appkrascher, svarstider, felmeddelanden | Diagnostisera och lösa problem |
| **Enhetsanslutning och konfiguration** | Natverksanslutning, minnesstatus, enhetsinställningar | Sakerstalla kompatibilitet |

### Pseudonymiserade identifierare

Microsoft samlar pseudonymiserade ID:n som kan kopplas till enskilda anvandare. Enligt GDPR Artikel 4 betraktas pseudonymiserad data fortfarande som personuppgifter.

**Lagringstid:** Diagnostikdata lagras i upp till 18 manader.

**Dataminimering:** Administratörer kan via grupprincip eller Cloud Policy valja mellan Required, Optional eller Neither for diagnostikdata. Oavsett installning skickas alltid "Required Service Data" (nodvandiga tjänstedata).

**Microsoft Learn:** https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/overview-privacy-controls

---

## 2. Microsoft 365 Apps (Word, Excel, PowerPoint, Outlook desktop)

**Beskrivning:** Skrivbordsversioner av Office-applikationerna som installeras lokalt pa anvandarens enhet.

### Personuppgifter som behandlas

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|--------------|--------|-------|
| **Anvandaridentitet (UPN/e-post)** | Ja | - | Licensverifiering och autentisering |
| **Pseudonymiserat enhets-ID** | Ja | - | Koppla diagnostikdata till enhet |
| **Office-version och build** | Ja | - | Sakerstalla kompatibilitet och uppdateringar |
| **Installationsstatus** | Ja | - | Spara installationsproblem |
| **Appkrascher och felrapporter** | Ja | - | Felsökning och stabilitet |
| **Funktionsanvandning (detaljerad)** | - | Ja | Produktforbattringar |
| **Dokumentmetadata** | - | Ja* | Connected Experiences |
| **Dokumentinnehall (för AI-funktioner)** | - | Ja* | Översättning, Designer, Editor etc. |
| **Textprediktioner och förslag** | - | Ja* | Maskininlarningsmodeller |

*Kan avaktiveras via policy

### Connected Experiences (Anslutna upplevelser)

Det finns tre typer som kan kontrolleras separat:

**1. Upplevelser som analyserar innehall:**
- Automatisk alternativtext
- PowerPoint Designer
- Översättare (Translator)
- Editor (grammatik/stavning)
- Diktering
- Datatyper i Excel

**2. Upplevelser som hamtar onlineinnehall:**
- Mallar online
- Infoga onlinebilder/video
- Office-hjalp
- 3D-modeller
- Molnteckensnitt

**3. Valbara anslutna upplevelser:**
- LinkedIn-integration i Outlook
- Visnings- och rumsförslag
- Vader i kalender

### Dataminimering

Administratörer kan stänga av:
- All valfri diagnostikdata
- Anslutna upplevelser som analyserar innehall
- Anslutna upplevelser som hamtar onlineinnehall
- Valbara anslutna upplevelser

**OBS:** Even om all diagnostikdata stängs av skickas fortfarande "Required Service Data" för grundläggande funktionalitet som licensiering.

**Microsoft Learn:** https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/connected-experiences

---

## 3. Microsoft 365 for the web

**Beskrivning:** Webbversioner av Word, Excel, PowerPoint, OneNote, Outlook och Visio som körs i webblasare.

### Personuppgifter som behandlas

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|--------------|--------|-------|
| **Anvandaridentitet** | Ja | - | Autentisering och sessionshantering |
| **Sessionsdata** | Ja | - | Funktionalitet |
| **Dokumentinnehall** | Ja* | - | Molnlagring och samarbete |
| **Tjänstediagnostikdata** | Ja | - | Prestanda och säkerhet |
| **Valbara anslutna upplevelser** | - | Ja | Utökade funktioner |

*Dokumentinnehall är kunddata som behandlas för att leverera tjänsten

### Begränsade integritetskontroller

För Office for web finns endast **en** integritetskontroll tillgänglig:
- "Allow the use of additional optional connected experiences in Office"

Administratörer kan **inte** separat stänga av:
- Diagnostikdatanivaer (hanteras av Microsoft)
- Innehallsanalyserande upplevelser
- Innehallshämtande upplevelser

**Dataminimering:** Begränsade möjligheter jamfört med skrivbordsversionerna. Endast valbara anslutna upplevelser kan avaktiveras.

**Microsoft Learn:** https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/office-web-privacy-controls

---

## 4. Microsoft Bookings

**Beskrivning:** Onlinebokningstjänst for tidsbokning av möten med kunder, patienter eller klienter.

### Personuppgifter som behandlas

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|--------------|--------|-------|
| **Företagsprofil** | Ja | - | Visa bokningssida |
| **Kontaktuppgifter for kunder** | Ja | - | Namn, e-post, telefon, adress for bokning |
| **Personaluppgifter** | Ja | - | Namn, e-post, telefon for tillgänglig personal |
| **Bokningshändelser** | Ja | - | Mötesinformation och tidsuppgifter |
| **E-postbekräftelser** | Ja | - | Automatiska bekräftelser, paminnelser |
| **Anteckningar vid bokning** | - | Ja | Valfritt falt som kund/personal fyller i |

### Lagring och behandling

- All kunddata lagras i Exchange Online-postlador
- Data i Bookings följer samma efterlevnadspolicyer som Exchange
- Kunddata raderas 90 dagar efter att kund lamnar tjänsten
- Personal- och företagsdata behalls sa länge kontot är aktivt

### Dataminimering

- Begränsa vilka fält som är obligatoriska i bokningsformuläret
- Välj vilken information som samlas in vid bokning
- Anvand "Kräv Microsoft 365-konto" för att begränsa vem som kan boka

**Microsoft Learn:** https://learn.microsoft.com/en-us/microsoft-365/bookings/bookings-faq

---

## 5. Microsoft Clipchamp

**Beskrivning:** Videoredigering och videoinspelning integrerat i Microsoft 365.

### Personuppgifter som behandlas

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|--------------|--------|-------|
| **Anvandaridentitet** | Ja | - | Autentisering och licensiering |
| **Videoinnehall** | Ja* | - | Redigering och lagring |
| **Ljudinnehall** | Ja* | - | Inspelning och redigering |
| **Projektmetadata** | Ja | - | Hantering av redigeringsprojekt |
| **Delningsinställningar** | Ja | - | Atkomstkontroll |

*Kundinnehall som användaren skapar

### Lagring

- Videofiler lagras i OneDrive/SharePoint
- Följer samma styrning som andra Microsoft 365-filer
- Omfattas av organisationens lagrings- och gallringspolicyer
- eDiscovery och legal hold tillämpas pa videofiler

### Dataminimering

- Administratörer kan begränsa Clipchamp-atkomst via licensiering
- Videofiler hanteras som andra filer i Microsoft 365

**Microsoft Learn:** https://learn.microsoft.com/en-us/clipchamp/

---

## 6. Microsoft Forms

**Beskrivning:** Verktyg for att skapa enkat-/formulär- och quiz-undersökningar.

### Personuppgifter som behandlas

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|--------------|--------|-------|
| **Formularägare (skapare)** | Ja | - | Atkomstkontroll och ägarskap |
| **Respondentidentitet** | Ja* | - | Spara svar (om inloggning krävs) |
| **Svar/innehall** | Ja | - | Lagra formulardata |
| **Tidsstämplar** | Ja | - | Nar svar lamnades |
| **IP-adress** | Ja | - | Teknisk funktionalitet |
| **Anonym respondent** | - | Ja | Kan valja att inte kräva identifiering |

*Beror pa formularinställningar

### Lagring och GDPR

- **Geografisk placering:** Data lagras i USA for alla klienter utom europeiska tenants som startade efter maj 2017 (lagras i Europa)
- **GDPR-efterlevnad:** Microsoft Forms uppfyller GDPR-krav sedan maj 2018
- **Dataradering:** All kontodata raderas 30 dagar efter att anvandarkonto raderas

### Dataminimering

- Välj om respondenter maste vara inloggade
- Välj anonym insamling av svar
- Begränsa vilka fragor som ställs (dataminimering vid formulardesign)
- Satt tidsbegränsningar for formular

**Microsoft Learn:** https://learn.microsoft.com/en-us/microsoft-forms/set-up-microsoft-forms

---

## 7. Microsoft Stream

**Beskrivning:** Företagets videoströmnings- och lagringstjänst (nu integrerad i SharePoint/OneDrive).

### Personuppgifter som behandlas

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|--------------|--------|-------|
| **Videouppladdare-ID** | Ja | - | Ägarskap och atkomstkontroll |
| **Videoinnehall** | Ja* | - | Lagring och uppspelning |
| **Visningshistorik** | Ja | - | Analysdata |
| **Kommentarer** | - | Ja | Anvandarinteraktion |
| **Textning/transkribering** | - | Ja | Tillgänglighetsfunktioner |
| **Ansikten i video** | Ja** | - | Videoinnehall |

*Kundinnehall
**Om video innehaller personer

### Lagring (nya Stream pa SharePoint)

- Videor lagras i OneDrive/SharePoint
- Följer samma styrning och efterlevnad som andra filer
- Omfattas av organisationens eDiscovery-policyer
- Retention policies kan tillämpas

### Hantering vid borttagna anvandare

- Namn kan tas bort eller ersattas for uppladdade videor
- Administratör kan ta bort eller redigera videoinnehall

**Dataminimering:** Begränsa vem som kan ladda upp och dela videor via admin-inställningar.

**Microsoft Learn:** https://learn.microsoft.com/en-us/stream/

---

## 8. Planner

**Beskrivning:** Uppgifts- och projekthanteringsverktyg integrerat med Microsoft 365 Groups.

### Personuppgifter som behandlas

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|--------------|--------|-------|
| **Anvandaridentitet** | Ja | - | Tilldelning och atkomst |
| **Uppgiftsinnehall** | Ja* | - | Uppgiftstitlar, beskrivningar |
| **Tilldelningar** | Ja | - | Vem som ansvarar for uppgifter |
| **Kommentarer** | - | Ja | Kommunikation |
| **Bilagor** | - | Ja | Kopplade filer (lagras i SharePoint) |
| **Deadlines och datum** | Ja | - | Tidsplanering |

*Kundinnehall

### Lagring och sakerhet

- **Basic Plans:** Lagras i Azure (krypterat i vila och under överföring)
- **Premium Plans:** Lagras i Dataverse
- Atkomst styrs av Microsoft 365 Group-medlemskap
- Autentisering via Microsoft Entra ID

### Microsoft Purview-stöd

- eDiscovery stöds for grundläggande planer i grupper
- Integrerade granskningsloggar stöds
- Retention policy stöds **inte** för närvarande

**Dataminimering:** Begränsa gruppmedlemskap, anvand lämpliga behörighetsinställningar.

**Microsoft Learn:** https://learn.microsoft.com/en-us/planner/planner-security-privacy-compliance

---

## 9. Sway

**Beskrivning:** Verktyg for att skapa interaktiva presentationer, rapporter och berättelser.

### Personuppgifter som behandlas

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|--------------|--------|-------|
| **Skapar-ID** | Ja | - | Ägarskap och atkomst |
| **Sway-innehall** | Ja* | - | Text, bilder, video, inbäddat material |
| **Delningsinställningar** | Ja | - | Vem som kan se |
| **Visningsstatistik** | Ja | - | Analysdata |
| **Inbäddade personuppgifter** | - | Ja** | Beroende pa vad som läggs in |

*Kundinnehall
**Beror pa vad anvandaren valjer att inkludera

### Atkomst och sekretess

- Endast ägaren och de som delar ager tillgang
- Kan göras offentligt tillgängligt eller begränsas till organisationen
- Delningslank kan aterkallar när som helst

### Export och radering

- Kan exporteras till Word eller PDF
- Ägaren kan radera hela sin Sway
- Vid DSR-begaran kan administratör söka i anvandarens Sways

**Dataminimering:** Användare kontrollerar delningsinställningar. Organisationen kan begränsa externa delningar.

**Microsoft Learn:** https://support.microsoft.com/office/privacy-settings-in-sway-394b551c-be6f-4bd7-a70a-f318d72bf217

---

## Sammanfattande integritetskontroller

### Administrativa kontroller (via Group Policy eller Cloud Policy)

| Kontroll | Paverkar | Standard |
|----------|----------|----------|
| **Konfigurera diagnostikdataniva** | Skrivbordsappar | Optional (skickar bade obligatorisk och valfri) |
| **Tillat anslutna upplevelser som analyserar innehall** | Alla | Aktiverad |
| **Tillat anslutna upplevelser som hamtar onlineinnehall** | Alla | Aktiverad |
| **Tillat valbara anslutna upplevelser** | Alla | Aktiverad |
| **Tillat anslutna upplevelser** | Alla | Aktiverad |

### Rekommendationer for dataminimering

1. **Satt diagnostikdata till "Required"** - Minimerar datainsamling till det nodvändiga
2. **Inaktivera valfria anslutna upplevelser** - Begränsar AI-funktioner som analyserar innehall
3. **Granska inställningar for varje tjänst** - Bookings, Forms etc. har egna inställningar
4. **Dokumentera rättslig grund** - For varje kategori av behandling
5. **Informera anvandare** - Om vilken data som samlas in och varfor

### Data som alltid skickas

Oavsett inställningar skickas alltid **Required Service Data** (Nodvändiga tjänstedata):
- Licensverifiering
- Autentiseringsdata
- Grundläggande tjänsteanrop
- Säkerhetsuppdateringar

Detta kan **inte** stängas av da det krävs for att tjänsten ska fungera.

---

## Kallor och referenser

| Tjänst | Microsoft Learn URL |
|--------|---------------------|
| Översikt integritetskontroller | https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/overview-privacy-controls |
| Obligatorisk diagnostikdata | https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/required-diagnostic-data |
| Valfri diagnostikdata | https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/optional-diagnostic-data |
| Anslutna upplevelser | https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/connected-experiences |
| Nodvändiga tjänstedata | https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/required-service-data |
| Produkter med integritetskontroller | https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/products-versions-privacy-controls |
| Office for the web | https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/office-web-privacy-controls |
| Microsoft Bookings FAQ | https://learn.microsoft.com/en-us/microsoft-365/bookings/bookings-faq |
| Microsoft Forms | https://learn.microsoft.com/en-us/microsoft-forms/set-up-microsoft-forms |
| Planner sakerhet | https://learn.microsoft.com/en-us/planner/planner-security-privacy-compliance |
| Clipchamp | https://learn.microsoft.com/en-us/clipchamp/ |
| GDPR DSR Office 365 | https://learn.microsoft.com/en-us/compliance/regulatory/gdpr-dsr-office365 |
| Data Protection Addendum | https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA |

---

*Dokumentet ar framtaget for DPIA-ändamal och baseras pa officiell Microsoft-dokumentation per 2026-02-02.*
