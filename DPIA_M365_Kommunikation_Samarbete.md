# DPIA: Personuppgiftsbehandling i Microsoft 365 Kommunikation & Samarbete

**Dokumentversion:** 1.0
**Datum:** 2026-02-02
**Syfte:** Underlag för konsekvensbedömning (DPIA) enligt GDPR artikel 35

---

## Översikt

Detta dokument beskriver vilka personuppgifter som behandlas i Microsoft 365:s kommunikations- och samarbetstjänster. Informationen är avsedd för jurister och dataskyddsombud som behöver förstå dataflöden utan djup teknisk bakgrund.

### Kategorier av personuppgifter i Microsoft 365

Microsoft definierar fyra huvudkategorier av data:

| Kategori | Beskrivning | Exempel |
|----------|-------------|---------|
| **Kunddata** | Data som användare skapar, laddar upp eller lagrar | E-postmeddelanden, dokument, filer |
| **Tjänstgenererad data** | Data som Microsoft skapar genom drift av tjänsten | Användnings- och prestandadata |
| **Diagnostikdata** | Data som samlas in från lokalt installerad programvara | Telemetri, kraschrapporter |
| **Supportdata** | Data som delas vid supportärenden | Felsökningsinformation |

---

## 1. Exchange Online

**Beskrivning:** Microsofts molnbaserade e-posttjänst som hanterar e-post, kalender, kontakter och uppgifter.

### Personuppgifter som behandlas

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| E-postadress (primär) | ✅ | | Identifiering och routing av meddelanden |
| Visningsnamn | ✅ | | Identifiering av avsändare/mottagare |
| E-postinnehåll (brödtext, bilagor) | ✅ | | Kärnfunktion - meddelandeleverans |
| E-postmetadata (till, från, datum, ämne) | ✅ | | Meddelandehantering och sökning |
| Kalenderdata (möten, deltagare, platser) | ✅ | | Kalenderhantering och schemaläggning |
| Kontaktuppgifter | ✅ | | Adressbok och kommunikation |
| Uppgifter (tasks) | ✅ | | Uppgiftshantering |
| IP-adress vid inloggning | ✅ | | Säkerhet och åtkomstkontroll |
| Inloggningstidpunkter | ✅ | | Säkerhetsloggning |
| Meddelandespårning (message tracking) | | ✅ | Felsökning och efterlevnad |
| Granskningsloggar (audit logs) | | ✅ | Säkerhet och regelefterlevnad |
| Brevlådegranskningsdata | | ✅ | Övervakning av brevlådeåtkomst |
| Diagnostikdata (Required) | ✅ | | Säkerhet, uppdateringar, prestanda |
| Diagnostikdata (Optional) | | ✅ | Produktförbättringar |
| Viva Insights-data | | ✅ | Produktivitetsinsikter |

### Dataminimering - Vad kan stängas av

- **Granskningsloggar:** Kan konfigureras per brevlåda via PowerShell
- **Meddelandespårning:** Ämnesrad kan döljas för ökad integritet
- **Viva Insights:** Kan stängas av helt eller konfigureras per användare
- **Valfri diagnostikdata:** Kan ställas in till "Required" eller "Neither" via policy

### Microsoft Learn-dokumentation

- [GDPR DPIA för Office 365](https://learn.microsoft.com/en-us/compliance/regulatory/gdpr-dpia-office365)
- [Office 365 DSR-guide](https://learn.microsoft.com/en-us/compliance/regulatory/gdpr-dsr-office365)
- [Exchange Online övervakning och rapporter](https://learn.microsoft.com/en-us/exchange/monitoring/monitoring)

---

## 2. Microsoft Teams

**Beskrivning:** Samarbetsplattform för chatt, möten, samtal och fildelning inom organisationen.

### Personuppgifter som behandlas

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Användaridentitet (UPN/e-post) | ✅ | | Autentisering och identifiering |
| Visningsnamn och profilbild | ✅ | | Användarpresentation |
| Chattmeddelanden | ✅ | | Kärnfunktion - kommunikation |
| Mötesmetadata (deltagare, tid, längd) | ✅ | | Möteshantering |
| Röst- och videodata (under samtal) | ✅ | | Realtidskommunikation |
| Skärmdelningsdata | ✅ | | Samarbete under möten |
| Delade filer och dokument | ✅ | | Filsamarbete |
| Närvarostatus (presence) | ✅ | | Tillgänglighetsvisning |
| Enhetsinformation | ✅ | | Kompatibilitet och felsökning |
| IP-adress | ✅ | | Säkerhet och nätverksoptimering |
| Mötesanteckningar | | ✅ | Dokumentation av möten |
| Mötesinspelningar | | ✅ | Arkivering av möten |
| Transkriptioner | | ✅ | Tillgänglighet och dokumentation |
| Diagnostikdata (Required) | ✅ | | Säkerhet och prestanda |
| Diagnostikdata (Optional) | | ✅ | Produktförbättringar |
| Användningsanalys | | ✅ | Insikter för administratörer |

### Dataminimering - Vad kan stängas av

- **Mötesinspelningar:** Kan blockeras via Teams Admin Center
- **Transkriptioner:** Kan inaktiveras per organisation eller möte
- **Närvarostatus:** Användare kan ställa in manuellt, admin kan begränsa synlighet
- **Valfri diagnostikdata:** Konfigureras via Office Cloud Policy
- **Användningsanalys:** Kan begränsas i Admin Center

### Tre nivåer av diagnostikdata för Teams

1. **Required (Obligatorisk):** Minimalt nödvändig data för säkerhet och funktion
2. **Optional (Valfri):** Utökad data för produktförbättringar
3. **Neither (Ingen):** Ingen diagnostikdata skickas (begränsar Microsofts förmåga att felsöka)

### Microsoft Learn-dokumentation

- [Teams sekretess och policykontroll](https://learn.microsoft.com/en-us/microsoftteams/privacy/policy-control-overview)
- [Nödvändig diagnostikdata för Teams](https://learn.microsoft.com/en-us/microsoftteams/privacy/policy-control-diagnostic-data-desktop)

---

## 3. SharePoint Online

**Beskrivning:** Molnbaserad plattform för dokumenthantering, intranät och samarbetswebbplatser.

### Personuppgifter som behandlas

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Användaridentitet (UPN) | ✅ | | Autentisering och behörighet |
| Användarprofildata (namn, titel, avdelning) | ✅ | | Personpresentation och sökning |
| E-postadress | ✅ | | Kommunikation och notifieringar |
| Dokumentinnehåll | ✅ | | Kärnfunktion - dokumentlagring |
| Dokumentmetadata (skapare, ändrad av, datum) | ✅ | | Versionshantering och spårning |
| Behörighetsdata (vem har åtkomst) | ✅ | | Åtkomstkontroll |
| Aktivitetsloggar (vem gjorde vad) | ✅ | | Efterlevnad och säkerhet |
| Sökhistorik | | ✅ | Förbättrade sökresultat |
| Webbplatsanvändningsdata | | ✅ | Analysrapporter |
| Diagnostikdata (Required) | ✅ | | Säkerhet och prestanda |
| Diagnostikdata (Optional) | | ✅ | Produktförbättringar |
| Telefonnummer (i profil) | | ✅ | Kontaktuppgifter |
| Foto/profilbild | | ✅ | Personpresentation |
| Platsuppgifter (kontor) | | ✅ | Kontaktuppgifter |

### Användarprofilegenskaper som synkroniseras från Entra ID

Följande uppgifter synkroniseras automatiskt från Microsoft Entra ID (tidigare Azure AD):

| Egenskap | Synkroniseras till SharePoint |
|----------|:-----------------------------:|
| Användarnamn (UPN) | ✅ |
| Visningsnamn | ✅ |
| Förnamn | ✅ |
| Efternamn | ✅ |
| Telefonnummer | ✅ |
| E-postadress | ✅ |
| Kontor | ✅ |
| Titel/Befattning | ✅ |
| Avdelning | ✅ |
| Chef (Manager) | ✅ |
| Språkinställningar | ✅ |

### Dataminimering - Vad kan stängas av

- **Användarprofilegenskaper:** Kan begränsas vilka som visas publikt
- **Aktivitetsloggar:** Kan konfigureras lagringstid
- **Webbplatsanalys:** Kan inaktiveras per webbplats
- **Sökhistorik:** Användare kan rensa sin historik
- **Valfri diagnostikdata:** Konfigureras via policy

### Microsoft Learn-dokumentation

- [SharePoint användarprofilsynkronisering](https://learn.microsoft.com/en-us/sharepoint/user-profile-sync)
- [SharePoint integritets- och säkerhetsöversikt](https://learn.microsoft.com/en-us/sharepoint/compliant-environment)

---

## 4. Microsoft OneDrive

**Beskrivning:** Molnbaserad personlig fillagring och synkronisering integrerad med Microsoft 365.

### Personuppgifter som behandlas

| Uppgift | Obligatorisk | Valbar | Syfte |
|---------|:------------:|:------:|-------|
| Användaridentitet (UPN) | ✅ | | Autentisering och ägarskap |
| Filinnehåll | ✅ | | Kärnfunktion - lagring |
| Filmetadata (namn, storlek, typ, datum) | ✅ | | Filhantering |
| Delningsinformation (vem har åtkomst) | ✅ | | Åtkomstkontroll |
| Synkroniseringsstatus per enhet | ✅ | | Synkroniseringshantering |
| Versionshistorik | ✅ | | Återställning av tidigare versioner |
| Aktivitetsloggar (visningar, nedladdningar) | | ✅ | Insyn och efterlevnad |
| Diagnostikdata (Required) | ✅ | | Säkerhet och prestanda |
| Diagnostikdata (Optional) | | ✅ | Produktförbättringar |
| Enhetsinformation (vid synkronisering) | ✅ | | Kompatibilitet |
| IP-adress | ✅ | | Säkerhet och geolokalisering |

### Dataminimering - Vad kan stängas av

- **Extern delning:** Kan blockeras helt eller begränsas via admin
- **Synkronisering till specifika enheter:** Kan begränsas via policy
- **Aktivitetsloggar:** Lagringstid kan konfigureras
- **Valfri diagnostikdata:** Konfigureras via policy

### OneDrive-specifika integritetsfunktioner

1. **Data stannar i kundens klientorganisation** - Microsoft använder inte kunddata för AI-träning
2. **GDPR-efterlevnad** - Stöd för datasubjektsrättigheter (åtkomst, radering, export)
3. **Dataresidens** - Data kan begränsas till specifik geografisk region (EU, US, etc.)

### Microsoft Learn-dokumentation

- [OneDrive sekretess och säkerhet](https://learn.microsoft.com/en-us/sharepoint/onedrive-privacy-security-overview)
- [Office 365 DSR för OneDrive](https://learn.microsoft.com/en-us/compliance/regulatory/gdpr-dsr-office365#deleting-personal-data)

---

## Gemensamma sekretessinställningar för alla tjänster

### Admin-kontroller via Group Policy eller Cloud Policy

| Inställning | Beskrivning | Värden |
|-------------|-------------|--------|
| Diagnostikdatanivå | Styr vilken telemetri som skickas | Required / Optional / Neither |
| Anslutna upplevelser (innehållsanalys) | AI-funktioner som analyserar innehåll | Aktiverad / Inaktiverad |
| Anslutna upplevelser (nedladdning) | Funktioner som hämtar onlineinnehåll | Aktiverad / Inaktiverad |
| Valfria anslutna upplevelser | Extra funktioner som kräver data | Aktiverad / Inaktiverad |
| Alla anslutna upplevelser | Huvudbrytare för molnfunktioner | Aktiverad / Inaktiverad |

### Registervärden för manuell konfiguration

```
HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\16.0\Common\Privacy

SendTelemetry: 1=Required, 2=Optional, 3=Neither
UserContentDisabled: 1=Aktiverad, 2=Inaktiverad
DownloadContentDisabled: 1=Aktiverad, 2=Inaktiverad
ControllerConnectedServicesEnabled: 1=Aktiverad, 2=Inaktiverad
DisconnectedState: 1=Aktiverad, 2=Inaktiverad
```

---

## Datalagring och överföring

### Dataresidens

Microsoft lagrar följande kunddata i vila inom den geografiska region som kunden väljer (t.ex. EU):

1. **Exchange Online:** Brevlådeinnehåll (e-post, kalenderposter, bilagor)
2. **SharePoint Online:** Webbplatsinnehåll och lagrade filer
3. **OneDrive:** Filer uppladdade till OneDrive
4. **Teams:** Chattmeddelanden och filer delade i Teams

### Dataöverföringar till tredje land

Microsoft använder standardavtalsklausuler (SCC) för överföringar utanför EES och har åtaganden enligt Data Privacy Framework.

### Underbiträden (subprocessors)

En lista över alla tredjepartsleverantörer som kan behandla kunddata finns på:
- [Microsoft Online Services Subprocessor List](https://aka.ms/subprocessor)

---

## Lagringsstid (Retention)

| Data | Standardlagringstid |
|------|---------------------|
| Kunddata | Under abonnemangets varaktighet + 90 dagar efter uppsägning |
| Tjänstgenererad data | Upp till 180 dagar |
| Diagnostikdata | Varierar per datatyp |
| Papperskorg (SharePoint/OneDrive) | 93 dagar (första + andra steget) |
| Borttagna brevlådor | 30 dagar (mjuk radering) |

---

## GDPR-efterlevnad och datasubjektsrättigheter

Microsoft stöder följande rättigheter enligt GDPR:

| Rättighet | Stöd | Metod |
|-----------|------|-------|
| Åtkomst (artikel 15) | ✅ | DSR via Compliance Center |
| Rättelse (artikel 16) | ✅ | Användarredigering eller admin |
| Radering (artikel 17) | ✅ | DSR via Compliance Center |
| Begränsning (artikel 18) | ✅ | Konfiguration av databehandling |
| Dataportabilitet (artikel 20) | ✅ | Export via DSR |
| Invändning (artikel 21) | ✅ | Opt-out från specifika funktioner |

---

## Sammanfattning för DPIA

### Obligatoriska personuppgifter (minimikrav för tjänsternas funktion)

1. **Identitetsuppgifter:** E-postadress, användarnamn, visningsnamn
2. **Kommunikationsdata:** Meddelandeinnehåll, metadata, deltagare
3. **Dokumentdata:** Filinnehåll, metadata, behörigheter
4. **Tekniska uppgifter:** IP-adress, enhetsinfo, inloggningstider

### Valbara personuppgifter (kan minimeras via admin)

1. **Utökad diagnostik:** Optional diagnostic data
2. **Produktivitetsinsikter:** Viva Insights
3. **Aktivitetsanalys:** Användningsrapporter
4. **AI-funktioner:** Innehållsanalys, förslag

### Rekommendationer för dataminimering

1. Sätt diagnostikdatanivå till "Required" istället för "Optional"
2. Inaktivera Viva Insights om det inte behövs
3. Begränsa extern delning i SharePoint och OneDrive
4. Konfigurera lämplig lagringstid för loggar
5. Granska och begränsa tredjepartsintegrationer
6. Aktivera endast nödvändiga "anslutna upplevelser"

---

## Referenser

- [Microsoft Privacy Statement](https://privacy.microsoft.com/privacystatement)
- [Microsoft Products and Services Data Protection Addendum (DPA)](https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA)
- [GDPR DPIA för Office 365](https://learn.microsoft.com/en-us/compliance/regulatory/gdpr-dpia-office365)
- [Office 365 Data Subject Requests](https://learn.microsoft.com/en-us/compliance/regulatory/gdpr-dsr-office365)
- [Privacy controls for Microsoft 365 Apps](https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/manage-privacy-controls)
- [Teams privacy policy control](https://learn.microsoft.com/en-us/microsoftteams/privacy/policy-control-overview)
- [OneDrive privacy and security](https://learn.microsoft.com/en-us/sharepoint/onedrive-privacy-security-overview)

