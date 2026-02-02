# DPIA: Personuppgiftsbehandling i Microsoft 365 Enhetshanteringstjänster

**Dokument:** Detaljerad datainsamlingsöversikt per tjänst
**Version:** 1.0
**Datum:** 2026-02-02
**Syfte:** Underlag för konsekvensbedömning avseende dataskydd (DPIA)

---

## Inledning och syfte

Detta dokument beskriver vilka personuppgifter som behandlas av Microsofts enhetshanteringstjänster inom Microsoft 365-plattformen. Dokumentet riktar sig till jurister och dataskyddsombud utan teknisk bakgrund.

**Förklaringar av vanliga termer:**
- **Obligatorisk data** = Uppgifter som samlas in automatiskt när tjänsten används och som krävs för att tjänsten ska fungera
- **Valbar data** = Uppgifter som organisationen aktivt kan välja att samla in eller stänga av
- **MDM** = Mobile Device Management - fullständig hantering av mobila enheter
- **MAM** = Mobile Application Management - hantering av endast företagsappar, utan kontroll över hela enheten
- **IMEI** = International Mobile Equipment Identity - ett unikt nummer som identifierar en mobiltelefon
- **Serienummer** = Tillverkarens unika identifieringsnummer för enheten
- **Telemetri** = Automatisk insamling av användnings- och prestationsdata

---

## 1. Basic Mobility and Security

### Beskrivning
Basic Mobility and Security är en kostnadsfri, grundläggande lösning för hantering av mobila enheter som ingår i Microsoft 365 Business Basic, Business Standard och vissa andra Microsoft 365-prenumerationer. Tjänsten ger organisationer möjlighet att ställa säkerhetskrav på enheter som används för att komma åt företagsdata som e-post och dokument.

**Viktigt:** Basic Mobility and Security är en delmängd av Microsoft Intune med begränsad funktionalitet. Organisationen kontrollerar hela enheten (MDM), inte bara appar.

### Personuppgifter som behandlas

| Uppgift | Obligatorisk | Valbar | Syfte | Juridisk förklaring |
|---------|:------------:|:------:|-------|---------------------|
| Enhetsnamn | | | Identifiera och administrera enheten i systemet | Detta är det namn användaren gett sin enhet, t.ex. "Annas iPhone" |
| Enhetsmodell | | | Kontrollera att enhetstypen stöds | T.ex. "iPhone 14 Pro" eller "Samsung Galaxy S23" |
| Tillverkare | | | Kontrollera kompatibilitet | T.ex. "Apple", "Samsung", "Microsoft" |
| Operativsystem och version | | | Säkerställa att enheten uppfyller säkerhetskrav | T.ex. "iOS 17.2" eller "Android 14" |
| Serienummer | | | Unik identifiering av den fysiska enheten | Hårdvarukod från tillverkaren |
| IMEI-nummer | | | Unik identifiering av mobilenheter | 15-siffrigt nummer unikt för varje mobiltelefon |
| E-postprofil | | | Konfigurera företagsmail på enheten | Uppgifter om e-postkontot |
| Ägartyp (företag/privat) | | | Avgöra vilka säkerhetspolicyer som ska tillämpas | Organisation markerar om enheten ägs av företaget eller den anställde |
| Efterlevnadsstatus | | | Kontrollera att enheten följer organisationens säkerhetskrav | Ja/nej-status för policyefterlevnad |
| Krypteringsstatus | | | Verifiera att data på enheten är skyddad vid stöld | Om enhetens lagring är krypterad |
| Jailbreak/root-status | | | Upptäcka manipulerade enheter som utgör säkerhetsrisk | Om enheten har modifierats för att kringgå säkerhet |

### Vad kan organisationens IT-avdelning ALLTID se?

- Enhetstyp, modell och tillverkare
- Operativsystem och version
- Enhetsnamn
- Serienummer
- Om enheten är krypterad
- Om enheten uppfyller säkerhetspolicyer (t.ex. har PIN-kod)

### Vad kan organisationen ALDRIG se?

Microsoft har uttryckligen garanterat att följande personliga uppgifter aldrig kan ses av arbetsgivaren:

- Samtalshistorik
- Webbhistorik (vilka webbsidor du besökt)
- Personlig e-post (utanför arbetet)
- SMS och textmeddelanden
- Kontakter
- Kalender (personlig)
- Lösenord till personliga konton
- Foton

### Dataminimering - vad kan stängas av?

Basic Mobility and Security har begränsade möjligheter att stänga av datainsamling eftersom det är en grundläggande tjänst. Organisationen kan dock välja att:

1. **Endast tillämpa policyer på företagsägda enheter** - personliga enheter undantas
2. **Inte aktivera tjänsten alls** - men då får anställda inte åtkomst till företagsresurser från mobiler
3. **Använda MAM istället** (kräver uppgradering till Intune) - då hanteras endast appar, inte enheten

**Microsoft Learn:** https://learn.microsoft.com/en-us/microsoft-365/admin/security-and-compliance/m365b-devices-basic-mobility-security-overview

---

## 2. Microsoft Intune

### Beskrivning
Microsoft Intune är en omfattande molnbaserad tjänst för hantering av enheter (MDM) och appar (MAM). Intune är betydligt mer avancerad än Basic Mobility and Security och ger organisationen detaljerad kontroll över vilken data som samlas in.

**Juridisk roll:** Microsoft agerar som personuppgiftsbiträde (processor) åt organisationen. Organisationen är personuppgiftsansvarig (controller) och bestämmer vilken data som samlas in.

### Obligatorisk data - samlas alltid in vid registrering

| Kategori | Specifik uppgift | Syfte | Juridisk bedömning |
|----------|------------------|-------|-------------------|
| **Användaridentitet** | UPN (e-postadress) | Koppla enheten till rätt användare | Nödvändigt för tjänstens funktion |
| | Användar-ID (Entra/AAD) | Teknisk identifiering | Pseudonymiserad identifierare |
| | Visningsnamn | Administration | Direkt identifierande |
| **Enhetsidentitet** | Intune enhets-ID | Unik identifiering i systemet | Pseudonymiserad identifierare |
| | Microsoft Entra enhets-ID | Koppling till identitetstjänsten | Pseudonymiserad identifierare |
| | Serienummer | Identifiera fysisk enhet | Direkt identifierande för enheten |
| | IMEI-nummer (mobiler) | Identifiera mobilenheter | Direkt identifierande, **kan inte stängas av** |
| | MEID (mobilenheter) | Alternativ mobilidentifierare | Direkt identifierande |
| | MAC-adress (nätverk) | Nätverksidentifiering | Kan vara identifierande |
| **Enhetsinformation** | Enhetsnamn | Administration och rapportering | Kan innehålla personnamn |
| | Modell och tillverkare | Kompatibilitet och support | Ej personuppgift |
| | Operativsystem och version | Säkerhet och kompatibilitet | Ej personuppgift |
| | Lagringsutrymme | Felsökning | Ej personuppgift |
| | Krypteringsstatus | Säkerhetskontroll | Ej personuppgift |
| **Appinventering** | Lista över hanterade appar | Kontrollera appdistribution | Kan avslöja intressen/beteende |
| | Appversioner | Säkerställa uppdateringar | Ej personuppgift |

### Valbar data - kräver aktivt val av organisationen

| Uppgift | Hur aktiveras | Syfte | Rekommendation för dataminimering |
|---------|---------------|-------|-----------------------------------|
| **Utökad enhetsinventering** | Admin aktiverar "Enhanced Device Inventory" | CPU, minne, diskinfo | Aktivera endast vid dokumenterat behov |
| **Device Query** | Admin aktiverar funktionen | Realtidsfrågor om filer och sökvägar | Aktivera inte - integritetsinvasivt |
| **Alla installerade appar** | Automatiskt för företagsenheter | Säkerhetsövervakning | Begränsa till hanterade appar på privata enheter |
| **Platsdata (GPS)** | Endast vid manuell "Locate Device" | Hitta borttappade/stulna enheter | Se separat avsnitt nedan |
| **Diagnostikdata från Intune-appar** | Standard på, kan stängas av | Produktförbättring för Microsoft | Stäng av för dataminimering |

### GPS och platsdata - särskild information

**Kritiskt för DPIA:** Microsoft Intune samlar INTE in platsdata kontinuerligt.

Så fungerar platsspårning i Intune:

1. **Ingen löpande spårning** - GPS-position samlas aldrig in automatiskt
2. **Endast vid begäran** - En administratör måste aktivt välja att hitta en specifik enhet
3. **Tillfällig lagring** - Platsdata sparas i max 24 timmar, sedan raderas automatiskt
4. **Senaste kända position** - Kan sparas upp till 7 dagar
5. **Användarnotifikation** - På Android-enheter (företagsägda) får användaren en notifikation när platsen hämtas
6. **iOS kräver Lost Mode** - Platsspårning kräver att "Lost Mode" är aktiverat på enheten

**Stöds endast för:**
- Företagsägda Android-enheter (COBO, COPE, COSU)
- iOS/iPadOS i övervakat läge (Supervised)
- Windows-enheter

**Stöds INTE för:**
- Personligt ägda enheter (BYOD)
- Android personlig arbetsprofil

### Appinventering - vad samlas in beroende på ägartyp?

| Enhetstyp | Personliga enheter (BYOD) | Företagsenheter |
|-----------|---------------------------|-----------------|
| Windows (moderna appar) | Endast appar från Intune | Alla installerade appar |
| Windows (traditionella program) | Ej tillämpligt | Alla program i "Lägg till/ta bort program" |
| iOS/iPadOS | Endast appar från Intune | Alla appar (utom systemappar) |
| Android (personlig arbetsprofil) | Appar i arbetsprofilen endast | Ej tillämpligt |
| Android (företagsägd) | Ej tillämpligt | Appar i arbetsprofilen |
| macOS | Endast appar från Intune | Alla installerade appar |

### Vad samlar Intune ALDRIG in?

Microsoft har i sin dokumentation uttryckligen bekräftat att Intune aldrig samlar in eller tillåter att administratörer ser:

| Uppgiftstyp | Status | Kommentar |
|-------------|--------|-----------|
| Samtalshistorik | **SAMLAS ALDRIG** | Vilka nummer du ringt |
| Webbhistorik | **SAMLAS ALDRIG** | Vilka webbsidor du besökt |
| Personlig e-post | **SAMLAS ALDRIG** | Innehåll i privat e-post |
| SMS/textmeddelanden | **SAMLAS ALDRIG** | Innehåll i meddelanden |
| Kontakter | **SAMLAS ALDRIG** | Din kontaktlista |
| Lösenord | **SAMLAS ALDRIG** | Till personliga konton |
| Kalender | **SAMLAS ALDRIG** | Personliga händelser |
| Foton | **SAMLAS ALDRIG** | Bilder i kamerarulle eller fotoapp |

### Dataminimering - konkreta åtgärder

| Åtgärd | Hur | Effekt |
|--------|-----|--------|
| Använd MAM istället för MDM för BYOD | Enrollment > Enrollment restrictions | Endast appar hanteras, inte enheten |
| Stäng av Enhanced Device Inventory | Tenant administration > Connectors | Ingen detaljerad hårdvaruinventering |
| Stäng av Device Query | Inaktivera i tenant-inställningar | Ingen realtidsåtkomst till filer |
| Begränsa administratörsåtkomst | RBAC (rollbaserad åtkomst) | Färre personer ser data |
| Konfigurera telemetrinivå | Windows Diagnostic Data policies | Minskar data till Microsoft |

**Microsoft Learn:**
- Datainsamling: https://learn.microsoft.com/en-us/intune/intune-service/protect/privacy-data-collect
- Integritet: https://learn.microsoft.com/en-us/intune/intune-service/protect/privacy-personal-data
- Vad företaget kan se: https://learn.microsoft.com/en-us/intune/intune-service/user-help/what-info-can-your-company-see-when-you-enroll-your-device-in-intune

---

## 3. Windows 365 (Cloud PC)

### Beskrivning
Windows 365 är en molnbaserad tjänst som ger användare tillgång till en virtuell Windows-dator (Cloud PC) som körs i Microsofts datacenter. Användaren ansluter via internet och arbetar på den virtuella datorn som om det vore en fysisk dator.

**Juridiskt viktigt:** Allt som användaren gör på sin Cloud PC (dokument, e-post, filer) lagras i molnet, inte lokalt.

### Personuppgifter som behandlas

| Uppgift | Obligatorisk | Valbar | Syfte | Juridisk bedömning |
|---------|:------------:|:------:|-------|-------------------|
| Microsoft Entra användar-ID | | | Identifiera användaren | Nödvändigt för tjänsten |
| Cloud PC-namn | | | Administrera den virtuella datorn | Kan innehålla personnamn |
| Konfigurationsdata | | | Tillhandahålla rätt miljö | Tekniskt nödvändigt |
| Anslutningsdata | | | Hantera nätverksanslutningar | Innehåller IP-adresser |
| Diagnostikdata | | | Felsökning och övervakning | Konfigurerbara nivåer |
| **Allt innehåll på Cloud PC-disken** | | | Tjänstens kärnfunktion | **Kunddata - full kontroll** |
| AI-funktioner (Click to Do) | | | Produktivitetsfunktioner | Av som standard |

### Datakällor som Windows 365 använder

Windows 365 samlar och integrerar data från flera Microsoft-tjänster:

| Källa | Typ av data | Syfte |
|-------|-------------|-------|
| Microsoft Windows | Operativsystemdata | Enhetsinstallation och drift |
| Microsoft Intune | Hanteringsdata | Policyer och konfiguration |
| Endpoint Analytics | Prestandadata | Analyser av användning |
| Microsoft 365 Apps | Appdata | Hantering av Office-appar |

### Datalagring och geografisk placering

| Datatyp | Lagringsplats | Organisationens kontroll |
|---------|---------------|-------------------------|
| Cloud PC disk och innehåll | Azure-region vald vid provisionering | Full kontroll |
| Hanterings- och diagnostikdata | Nordamerika, Europa eller Asien-Stillahavsområdet | Baserat på tenant-plats |
| Användardata efter borttagning | Sparas max 90 dagar (upp till 180 i passiva scenarier) | Kan begära tidigare radering |

### AI-funktioner - särskild notering

Om AI-funktioner som "Click to Do" aktiveras av administratören:

| Aspekt | Hantering |
|--------|-----------|
| Aktivering | Av som standard - måste aktiveras explicit |
| Databehandling | Tillfälligt (efemärt) - ingen permanent lagring |
| Datalagring | All data och index lagras lokalt på Cloud PC |
| AI-träning | Ingen data används för träning av AI-modeller |

### Dataminimering

| Åtgärd | Hur |
|--------|-----|
| Håll AI-funktioner avstängda | Aktivera inte i admin-inställningar |
| Välj närmaste Azure-region | Minskar latens och potentiella gränsöverskridande överföringar |
| Konfigurera Windows diagnostikdata | Sätt till "Required" (minsta nivå) |
| Använd Intune-policyer | Samma dataminimeringsinställningar som för fysiska enheter |

**Microsoft Learn:** https://learn.microsoft.com/en-us/windows-365/enterprise/privacy-personal-data

---

## 4. Windows Autopatch

### Beskrivning
Windows Autopatch är en molntjänst som automatiserar uppdateringar för Windows, Microsoft 365-appar, Microsoft Edge och Microsoft Teams. Tjänsten säkerställer att enheter alltid är uppdaterade med de senaste säkerhets- och funktionsuppdateringarna.

**Juridiskt viktigt:** Tjänsten kräver att Windows diagnostikdata är aktiverat på minst "Required"-nivå.

### Personuppgifter som behandlas

| Uppgift | Obligatorisk | Valbar | Syfte | Juridisk bedömning |
|---------|:------------:|:------:|-------|-------------------|
| Microsoft Entra enhets-ID | | | Identifiera enheten | Pseudonymiserad identifierare |
| Enhetsnamn | | | Administration | Kan innehålla personnamn |
| Operativsystemversion | | | Avgöra vilka uppdateringar som behövs | Teknisk data |
| Uppdateringsstatus | | | Övervaka distributionen | Teknisk data |
| Windows diagnostikdata | | | Rapportering och schemaläggning | **Krävs minst "Required"-nivå** |
| Installationsresultat | | | Verifiera lyckade uppdateringar | Teknisk data |

### Windows Diagnostikdata - obligatoriskt för tjänsten

Windows Autopatch kräver att enheter delar diagnostikdata med Microsoft. Här förklaras de olika nivåerna:

| Nivå | Namn | Vad samlas in | Organisationens kontroll |
|------|------|---------------|-------------------------|
| 0 | Av (Security) | Ingen diagnostikdata | **Windows Autopatch fungerar inte** |
| 1 | **Required (Basic)** | Enhetsinfo, kompatibilitet, grundläggande felrapporter | Minsta möjliga nivå för Autopatch |
| 3 | Optional (Full) | Webbhistorik (Edge), appanvändning, fullständiga kraschminnen | Kan innehålla personuppgifter |

**Viktigt:** Microsoft anger att Windows Autopatch endast behandlar systemnivådata från Windows diagnostik. Personlig data som chatt, webbhistorik (utöver Edge med Optional), röst eller tal behandlas INTE.

### Datalagring

| Datatyp | Lagringstid | Lagringsplats |
|---------|-------------|---------------|
| Data efter enhetsborttagning | Max 30 dagar | - |
| Uppdateringspolicydata | Enligt policy | Nordamerika eller Europa |
| Övrig servicedata | Enligt Microsoft 365 | Baserat på dataresidency |

### Dataminimering

| Åtgärd | Hur | Effekt |
|--------|-----|--------|
| Använd "Required" diagnostiknivå | Intune policy: AllowTelemetry = 1 | Minsta möjliga datainsamling |
| Aktivera "Limit Dump Collection" | Group Policy eller Intune | Begränsar kraschrapporter |
| Aktivera "Limit Diagnostic Log Collection" | Group Policy eller Intune | Begränsar systemloggar |
| Aktivera Processor Configuration | Tenant-inställning i Intune | Microsoft agerar som processor, data i EU |

**Microsoft Learn:** https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/overview/windows-autopatch-privacy

---

## 5. Universal Print

### Beskrivning
Universal Print är en molnbaserad utskriftstjänst som ersätter behovet av lokala utskriftsservrar. Användare kan skriva ut till molnregistrerade skrivare utan att installera drivrutiner lokalt.

### Personuppgifter som behandlas

| Uppgift | Obligatorisk | Valbar | Syfte | Juridisk bedömning |
|---------|:------------:|:------:|-------|-------------------|
| Användarens UPN (e-post) | | | Identifiera avsändare | Direkt identifierande |
| Utskriftsjobb-ID | | | Spåra utskriften | Teknisk identifierare |
| Skrivardelning (vilken skrivare) | | | Dirigera utskriften | Teknisk data |
| Tidsstämpel | | | Loggning och felsökning | Kan kopplas till person |
| Antal sidor (färg/svartvitt) | | | Användningsstatistik | Aggregerad data |
| Jobbstatus | | | Köhantering | Teknisk data |
| **Dokumentets innehåll** | | | Överföra till skrivaren | **Kunddata - raderas efter utskrift** |

### Rapporter som administratörer kan generera

**Skrivaranvändning (senaste 30 dagarna):**
- Rapport-ID
- Skrivar-ID
- Datum
- Antal färgutskrifter
- Antal svartvita utskrifter
- Antal misslyckade utskrifter

**Användaranvändning (senaste 30 dagarna):**
- Rapport-ID
- **Användarens e-postadress (UPN)** - direkt identifierande
- Datum
- Antal färgutskrifter
- Antal svartvita utskrifter
- Antal misslyckade utskrifter

### Säkerhet och kryptering

| Aspekt | Hantering |
|--------|-----------|
| Kryptering i transit | TLS 1.2/1.3, HTTPS |
| Kryptering i vila | AES-256, automatiskt aktiverat |
| Infrastruktur | Samma som Exchange, OneDrive, Teams |
| Kundnycklar | Stöd för Microsoft 365 Customer Key (valfritt) |
| Dataresidency | Lagras i samma geografiska region som tenant |

### Radering av personuppgifter

| Scenario | Hantering |
|----------|-----------|
| Användare tas bort från Entra ID | All personlig data raderas inom 30 dagar |
| Utskriftsjobb slutfört | Dokumentinnehåll raderas efter utskrift |
| DSR-begäran (begäran om registerutdrag) | Export via Universal Print Graph API |

### Dataminimering

| Åtgärd | Hur |
|--------|-----|
| Begränsa skrivaråtkomst | Dela skrivare endast med specifika användare/grupper |
| Använd Secure Release | Kräver att användaren verifierar sig vid skrivaren |
| Granska användningsrapporter | Regelbundet för att upptäcka avvikelser |

**Microsoft Learn:**
- Integritet: https://learn.microsoft.com/en-us/universal-print/fundamentals/user-privacy-personal-data
- Datahantering: https://learn.microsoft.com/en-us/universal-print/data-handling

---

## Sammanfattande jämförelse

### Obligatorisk vs valbar datainsamling per tjänst

| Tjänst | Obligatorisk data | Valbar data | Platsdata (GPS) |
|--------|-------------------|-------------|-----------------|
| Basic Mobility and Security | Enhetsidentitet, OS, efterlevnad | Begränsad | Nej |
| Microsoft Intune | Enhets- och användaridentitet, IMEI, appinventering | Utökad inventering, diagnostik | Endast vid manuell begäran |
| Windows 365 | Användar-ID, Cloud PC-konfiguration | AI-funktioner, diagnostiknivå | Via Intune (samma regler) |
| Windows Autopatch | Enhets-ID, uppdateringsstatus, diagnostik (Required) | Diagnostiknivå (Optional) | Nej |
| Universal Print | Användar-ID, utskriftsjobb | Inga | Nej |

### Data som ALDRIG samlas in (gäller alla tjänster)

| Uppgiftstyp | Garanti |
|-------------|---------|
| Samtalshistorik | Samlas aldrig |
| Webbhistorik | Samlas aldrig (undantag: Optional diagnostik i Edge) |
| Personlig e-post | Samlas aldrig |
| SMS/meddelanden | Samlas aldrig |
| Kontakter | Samlas aldrig |
| Kalender (personlig) | Samlas aldrig |
| Lösenord | Samlas aldrig |
| Foton | Samlas aldrig |

---

## Rekommendationer för dataminimering

### Prioritet 1 - Kritiska åtgärder

| Åtgärd | Tjänst | Effekt |
|--------|--------|--------|
| Aktivera Windows diagnostic data processor configuration | Alla Windows-tjänster | Microsoft agerar som processor, data i EU |
| Sätt diagnostikdata till "Required" | Intune, Autopatch, Windows 365 | Minimerar insamlad data |
| Använd MAM för privata enheter | Intune | Endast appar hanteras, inte enheten |
| Stäng av Enhanced Device Inventory | Intune | Ingen detaljerad hårdvaruinventering |

### Prioritet 2 - Rekommenderade åtgärder

| Åtgärd | Tjänst | Effekt |
|--------|--------|--------|
| Stäng av Device Query | Intune | Ingen realtidsåtkomst till filsystem |
| Håll AI-funktioner avstängda | Windows 365 | Ingen AI-behandling av innehåll |
| Begränsa skrivaråtkomst till grupper | Universal Print | Bättre åtkomstkontroll |
| Använd rollbaserad åtkomstkontroll (RBAC) | Intune | Färre administratörer ser känslig data |

### Prioritet 3 - Ytterligare åtgärder

| Åtgärd | Tjänst | Effekt |
|--------|--------|--------|
| Aktivera Limit Dump Collection | Windows Autopatch | Begränsar kraschrapporter |
| Aktivera Limit Diagnostic Log Collection | Windows Autopatch | Begränsar systemloggar |
| Konfigurera Secure Release | Universal Print | Användare måste verifiera sig vid skrivaren |

---

## Relevanta Microsoft Learn-länkar

| Tjänst | Dokumentation | URL |
|--------|---------------|-----|
| Basic Mobility and Security | Översikt | https://learn.microsoft.com/en-us/microsoft-365/admin/security-and-compliance/m365b-devices-basic-mobility-security-overview |
| Intune | Datainsamling | https://learn.microsoft.com/en-us/intune/intune-service/protect/privacy-data-collect |
| Intune | Integritet | https://learn.microsoft.com/en-us/intune/intune-service/protect/privacy-personal-data |
| Intune | Vad företaget kan se | https://learn.microsoft.com/en-us/intune/intune-service/user-help/what-info-can-your-company-see-when-you-enroll-your-device-in-intune |
| Intune | Platsdata (Locate Device) | https://learn.microsoft.com/en-us/intune/intune-service/remote-actions/device-locate |
| Windows 365 | Integritet | https://learn.microsoft.com/en-us/windows-365/enterprise/privacy-personal-data |
| Windows Autopatch | Integritet | https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/overview/windows-autopatch-privacy |
| Universal Print | Integritet | https://learn.microsoft.com/en-us/universal-print/fundamentals/user-privacy-personal-data |
| Universal Print | Datahantering | https://learn.microsoft.com/en-us/universal-print/data-handling |
| Windows | Diagnostikdata | https://learn.microsoft.com/en-us/windows/privacy/configure-windows-diagnostic-data-in-your-organization |

---

*Detta dokument är framtaget som underlag för DPIA och baseras på officiell Microsoft Learn-dokumentation per 2026-02-02. Informationen bör verifieras mot aktuell dokumentation då Microsofts tjänster utvecklas kontinuerligt.*
