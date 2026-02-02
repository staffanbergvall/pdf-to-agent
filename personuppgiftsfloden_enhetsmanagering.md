# Personuppgiftsflöden vid Enhetsmanagering - Stockholm stad
## Konsekvensbedömning enligt GDPR artikel 35

**Version:** 2.6
**Datum:** 2026-02-02
**Senast uppdaterad:** 2026-02-02
**Författare:** IT-arkitekt, GDPR-expert
**Granskad av:** GDPR-jurist, Dataskyddsexpert, IT-säkerhetsexpert, MDM-säkerhetsexperter (A, B, C), Privacy Engineers
**Verifierad mot:** Microsoft Learn, Apple Support, Google Docs, Jamf Docs, EDPB, DPF.gov
**Status:** DPIA-dokument enligt artikel 35 GDPR - **VERIFIERAD**

**Ändringslogg v2.6:**
- **Borttaget:** Ivanti MobileIron (ersätts av Microsoft Intune för Apple-enheter i FOB)
- **Borttaget:** Citrix VDI (inte längre relevant för MDM-flöden)
- **Uppdaterat:** Intune hanterar nu Apple DEP-integration till ABM för FOB
- **Uppdaterat:** FOB synkroniseringstabell med Intune→ABM och Intune→APNs flöden
- **Synkroniserat:** Dokumentet matchar nu DPIA_Flodesscheman_Verifierade.md v2.2

**Ändringslogg v2.5:**
- Lagt till **Windows Co-Management (Intune + SCCM)** sektion med arkitektur och workload-fördelning
- Uppdaterat FOB Mermaid-diagram med Intune-nod och co-management dataflöden
- Lagt till risk R13 för co-management sync-fel
- Uppdaterat verifieringstabell med Microsoft Co-management källor

**Ändringslogg v2.4:**
- Separerat Google Chromebook-hantering från Google Workspace for Education
- Utökad JAMF Pro-dokumentation med DEP-flöden och tekniska skyddsåtgärder
- Förtydligat skillnaden mellan ABM (företag) och ASM (skolor)
- Lagt till kompletterande risker (R8-R12) baserat på red team-analys
- Utökad Chromebook-specifik riskbedömning

---

## Innehållsförteckning

1. [Inledning](#inledning)
2. [Rättslig grund och ändamål](#rättslig-grund-och-ändamål)
3. [SPV - Stadens pedagogiska verksamhet](#spv---stadens-pedagogiska-verksamhet)
4. [FOB - Förvaltningar och bolag](#fob---förvaltningar-och-bolag)
5. [Nödvändighets- och proportionalitetsbedömning](#nödvändighets--och-proportionalitetsbedömning)
6. [Riskbedömning](#riskbedömning)
7. [Särskild analys - Barns personuppgifter](#särskild-analys---barns-personuppgifter)
8. [Tredjelandsöverföringar och Transfer Impact Assessment](#tredjelandsöverföringar-och-transfer-impact-assessment)
9. [Tekniska och organisatoriska skyddsåtgärder](#tekniska-och-organisatoriska-skyddsåtgärder)
10. [Åtgärder för att hantera risker](#åtgärder-för-att-hantera-risker)
11. [Legend och symbolförklaringar](#legend-och-symbolförklaringar)
12. [Personuppgifter per system](#personuppgifter-per-system)
13. [GDPR-roller](#gdpr-roller)
14. [JAMF Pro - Detaljerad dokumentation](#jamf-pro---detaljerad-dokumentation)
15. [Windows Co-Management (Intune + SCCM)](#windows-co-management-intune--sccm)
16. [Apple Business Manager vs Apple School Manager](#apple-business-manager-vs-apple-school-manager)
17. [Google Chromebook-hantering - Separerad analys](#google-chromebook-hantering---separerad-analys)
18. [Källor](#källor)

---

## Inledning

Detta dokument utgör en **konsekvensbedömning avseende dataskydd (DPIA)** enligt GDPR artikel 35 för personuppgiftsbehandling vid enhetsmanagering (MDM) för Stockholm stads två IT-leveranser:

- **SPV** (Stadens pedagogiska verksamhet): Förskola, grundskola, gymnasium, vuxenutbildning med ~200 verksamheter
- **FOB** (Förvaltningar och bolag): 11 stadsdelsförvaltningar, 18 fackförvaltningar, 16 bolag med ~25 000 användarkonton

### Varför DPIA krävs

Enligt EDPB:s riktlinjer för DPIA krävs konsekvensbedömning när minst två av nio kriterier uppfylls. Denna behandling uppfyller **fem kriterier**:

| Kriterium | Uppfyllt | Motivering |
|-----------|----------|------------|
| 3. Systematisk övervakning | **JA** | MDM övervakar enheter systematiskt |
| 4. Känsliga uppgifter | **JA** | Personnummer (artikel 87 GDPR) |
| 5. Storskalig behandling | **JA** | ~200 verksamheter SPV + ~25 000 användare FOB |
| 6. Samkörning av dataset | **JA** | BER + LISA + VEDA samkörs i IPAK |
| 7. Utsatta registrerade | **JA** | Barn (elever i förskola-gymnasium) |

### Omfattning

Denna DPIA omfattar:
- Källsystem och deras personuppgifter
- Dataflöden mellan system
- MDM-integrationer och tredjepartsleverantörer
- Geografisk datalagring (EU vs. tredje land)
- Riskbedömning för de registrerade
- Åtgärder för att hantera identifierade risker

---

## Rättslig grund och ändamål

### Ändamål med behandlingen

| Behandling | Ändamål | Beskrivning |
|------------|---------|-------------|
| Identitetshantering | Tillhandahålla IT-tjänster | Provisionering av användarkonton för åtkomst till stadens IT-system |
| Enhetsregistrering | Säker enhetshantering | Registrera och hantera enheter (datorer, surfplattor, telefoner) för säker åtkomst |
| MDM-styrning | Informationssäkerhet | Tillämpa säkerhetspolicyer, distribuera appar, skydda data på enheter |
| Skolintegration | Pedagogisk verksamhet | Möjliggöra digitalt lärande genom integration med Apple School Manager och Google Workspace |

### Rättslig grund enligt artikel 6 GDPR

| Behandling | Rättslig grund | Motivering |
|------------|----------------|------------|
| **All behandling inom SPV och FOB** | **Artikel 6(1)(e)** - Uppgift av allmänt intresse/myndighetsutövning | Stockholm stad är en offentlig myndighet. Behandlingen är nödvändig för att utföra uppgifter av allmänt intresse (skolväsende) och som ett led i myndighetsutövning. |
| Personaladministration | Artikel 6(1)(b) + 6(1)(e) | Fullgörande av anställningsavtal samt myndighetsutövning |

### Rättslig grund för personnummer

Enligt **dataskyddslagen (2018:218) 3 kap. 10 §** och **GDPR artikel 87**:

> "Personnummer [...] får behandlas utan samtycke endast när det är klart motiverat med hänsyn till ändamålet med behandlingen, vikten av en säker identifiering eller något annat beaktansvärt skäl."

**Motivering för personnummer i denna behandling:**
- BER/LISA: Säker identifiering av elever och personal vid anställning/inskrivning
- IPAK: Korrelering mellan källsystem för korrekt attributmappning
- Personnummer överförs **INTE** till tredjepartsleverantörer (Apple, Google, Microsoft)

---

## SPV - Stadens pedagogiska verksamhet

### Flödesschema

```mermaid
flowchart TD
    %% Styling
    classDef kallsystem fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
    classDef iam fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    classDef mdm fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
    classDef euService fill:#c8e6c9,stroke:#388e3c,stroke-width:3px
    classDef hybridService fill:#fff9c4,stroke:#f9a825,stroke-width:3px
    classDef usaService fill:#ffcdd2,stroke:#c62828,stroke-width:3px

    subgraph Kallsystem["KÄLLSYSTEM (On-prem, EU) [PuA: Stockholm stad]"]
        BER["🗄️ BER - Barn- och elevregistret<br/>━━━━━━━━━━━━━━━━━━━━<br/>• elev-ID (person_id)<br/>• personnummer ⚠️<br/>• namn (för-, mellan-, efternamn)<br/>• klass/grupp<br/>• skola/verksamhet<br/>• årskurs<br/>━━━━━━━━━━━━━━━━━━━━<br/>Rättslig grund: Art. 6(1)(e)"]
        LISA["🗄️ LISA - HR-system<br/>━━━━━━━━━━━━━━━━━━━━<br/>• personal-ID<br/>• personnummer ⚠️<br/>• namn<br/>• anställningsform<br/>• organisationstillhörighet<br/>━━━━━━━━━━━━━━━━━━━━<br/>Rättslig grund: Art. 6(1)(b)(e)"]
        VEDA["🗄️ VEDA - Verksamhetsdatabasen<br/>━━━━━━━━━━━━━━━━━━━━<br/>• verksamhets-ID<br/>• organisationsstruktur<br/>• kostnadsställe<br/>• GSIT-leverans (SPV/FOB)<br/>━━━━━━━━━━━━━━━━━━━━<br/>Inga personuppgifter"]
    end

    subgraph IAM["IDENTITETSTJÄNSTER (On-prem/Hybrid)"]
        IPAK["📋 IPAK - Privacy Hotspot ⚠️<br/>[PuA: Stockholm stad]<br/>━━━━━━━━━━━━━━━━━━━━<br/>• UID (unik identifierare)<br/>• aggregerade personuppgifter<br/>• attributmappning<br/>━━━━━━━━━━━━━━━━━━━━<br/>Skydd: AES-256, RBAC, loggning<br/>Personnummer: JA (för korrelering)"]
        AD["🖥️ On-prem Active Directory<br/>[PuA: Stockholm stad]<br/>━━━━━━━━━━━━━━━━━━━━<br/>• sAMAccountName<br/>• userPrincipalName (UPN)<br/>• displayName<br/>• mail<br/>• memberOf (grupper)<br/>• proxyAddresses<br/>━━━━━━━━━━━━━━━━━━━━<br/>Skydd: Kerberos, TLS, BitLocker<br/>Personnummer: NEJ"]
        EntraID["☁️ Microsoft Entra ID<br/>[PuB: Microsoft - EU Data Boundary]<br/>━━━━━━━━━━━━━━━━━━━━<br/>• objectId<br/>• UPN, namn, e-post<br/>• enhets-ID<br/>• gruppmedlemskap<br/>• MFA-status<br/>━━━━━━━━━━━━━━━━━━━━<br/>Skydd: AES-256, TLS 1.3<br/>Personnummer: NEJ"]
    end

    subgraph MDM["MDM-SYSTEM"]
        Intune["📱 Microsoft Intune<br/>[PuB: Microsoft - EU Data Boundary]<br/>━━━━━━━━━━━━━━━━━━━━<br/>• Intune device ID<br/>• serienummer<br/>• IMEI/MEID<br/>• MAC-adress<br/>• OS-version<br/>• compliance-status"]
        Jamf["🍎 Jamf Pro<br/>[PuB: Jamf - EU region]<br/>━━━━━━━━━━━━━━━━━━━━<br/>• enhets-ID<br/>• serienummer<br/>• UDID<br/>• användarkoppling<br/>• profiler<br/>• appinventering"]
        SCCM["🖥️ SCCM [On-prem]<br/>━━━━━━━━━━━━━━━━━━━━<br/>• enhets-ID<br/>• hostname<br/>• IP-adress<br/>• hårdvaruinventering"]
        GoogleAdmin["📊 Google Admin Console<br/>(Chrome Enterprise MDM)<br/>[PuB: Google - EU region konfigurerad]<br/>━━━━━━━━━━━━━━━━━━━━<br/>**ENDAST CHROMEBOOK-HANTERING**<br/>• enhets-ID, serienummer<br/>• MAC-adress<br/>• användarkoppling<br/>• policy-status<br/>• enrollment-status<br/>━━━━━━━━━━━━━━━━━━━━<br/>Se separat sektion för detaljer"]
        SDS["📚 School Data Sync (SDS)<br/>[PuB: Microsoft - EU]<br/>━━━━━━━━━━━━━━━━━━━━<br/>• roster-data<br/>• klasslistor<br/>• lärar-elevkopplingar<br/>→ Teams for Education"]
    end

    subgraph Externa["EXTERNA TJÄNSTER"]
        ASM["🔴 Apple School Manager<br/>[PuB: Apple]<br/>⚠️ TREDJE LAND (USA)<br/>━━━━━━━━━━━━━━━━━━━━<br/>• person_id/student_id<br/>• namn (för-, mellan-, efternamn)<br/>• e-postadress<br/>• skola (location_id)<br/>• klass/roster<br/>• årskurs (grade_level)<br/>• Managed Apple ID<br/>━━━━━━━━━━━━━━━━━━━━<br/>TIA genomförd: JA<br/>Personnummer: NEJ"]
        GoogleWorkspace["🟢 Google Workspace for Education<br/>[PuB: Google - EU Data Residency]<br/>━━━━━━━━━━━━━━━━━━━━<br/>**PRODUKTIVITETSTJÄNSTER**<br/>(Gmail, Docs, Drive, Meet)<br/>• användarnamn, e-post<br/>• organisationsenhet<br/>• dokument/filer<br/>• kalenderdata<br/>━━━━━━━━━━━━━━━━━━━━<br/>EU-region: BEKRÄFTAD<br/>⚠️ EJ enhetshantering"]
        M365["🟢 Microsoft 365<br/>[PuB: Microsoft]<br/>✓ EU DATA BOUNDARY<br/>━━━━━━━━━━━━━━━━━━━━<br/>• namn, e-post<br/>• dokument/filer<br/>• Teams-meddelanden<br/>• kalenderdata"]
        APNs["🔴 Apple Push Notification<br/>[Apple]<br/>⚠️ TREDJE LAND (USA)<br/>━━━━━━━━━━━━━━━━━━━━<br/>• push-token<br/>• device-token<br/>━━━━━━━━━━━━━━━━━━━━<br/>Juridisk grund: SCC + CBPR"]
        GooglePlay["🟢 Google Play/Android Enterprise<br/>✓ EU<br/>━━━━━━━━━━━━━━━━━━━━<br/>• enterprise ID<br/>• app-tilldelningar"]
    end

    %% Dataflöden från källsystem
    BER -->|"elev-ID, namn,<br/>klass, skola<br/>(personnummer stannar i IPAK)"| IPAK
    LISA -->|"personal-ID, namn,<br/>anställning<br/>(personnummer stannar i IPAK)"| IPAK
    VEDA -->|"verksamhets-ID,<br/>org-struktur"| IPAK

    %% IPAK till AD (personnummer överförs EJ)
    IPAK -->|"UID, namn, e-post,<br/>gruppmedlemskap<br/>(envägssync)<br/>⛔ Ej personnummer"| AD

    %% AD till molntjänster via Azure AD Connect
    AD -->|"Azure AD Connect<br/>~70 attribut inkl:<br/>UPN, namn, mail, grupper<br/>(envägssync)"| EntraID

    %% AD till Google via GCDS
    AD -->|"GCDS<br/>namn, e-post, alias,<br/>department, title<br/>(envägssync)"| GoogleWorkspace

    %% Entra ID till MDM och tjänster
    EntraID -->|"automatisk sync<br/>användare, grupper"| Intune
    EntraID -->|"OIDC federation<br/>objectId, UPN, namn"| ASM
    EntraID -->|"licenstilldelning"| M365
    EntraID -->|"SDS API<br/>roster, klasser"| SDS

    %% Separat SFTP för roster-data till ASM
    AD -->|"SFTP (CSV)<br/>roster-data, klasslistor<br/>från SIS"| ASM

    %% MDM till enheter och tjänster
    Intune -->|"push-kommando"| APNs
    Intune -->|"policy, appar"| GooglePlay
    Jamf -->|"roster sync<br/>(envägssync ASM→Jamf)"| ASM
    GoogleAdmin -->|"Chromebook enrollment,<br/>policies"| Chromebooks["💻 Chromebooks"]
    SDS -->|"Teams klasser,<br/>assignments"| M365

    %% Styling av noder
    class BER,LISA,VEDA kallsystem
    class IPAK,AD,EntraID iam
    class Intune,Jamf,SCCM,GoogleAdmin,SDS mdm
    class M365,GoogleWorkspace,GooglePlay euService
    class ASM,APNs usaService
```

### Synkroniseringsriktningar SPV

| Källa | Destination | Riktning | Protokoll | Personuppgifter | Personnummer |
|-------|-------------|----------|-----------|-----------------|--------------|
| BER | IPAK | Envägs → | SQL/API | elev-ID, personnummer, namn, klass, skola | JA (stannar) |
| LISA | IPAK | Envägs → | SQL/API | personal-ID, personnummer, namn, anställning | JA (stannar) |
| VEDA | IPAK | Envägs → | SQL/API | verksamhets-ID, organisationsstruktur | NEJ |
| IPAK | On-prem AD | Envägs → | LDAP/API | UID, namn, e-post, gruppmedlemskap | **NEJ** |
| On-prem AD | Entra ID | Envägs → | Azure AD Connect | ~70 attribut: UPN, displayName, mail, memberOf, etc. | **NEJ** |
| Entra ID | Intune | Envägs → | Microsoft Graph | användare, enheter, grupper | **NEJ** |
| Entra ID | ASM | Envägs → | **OIDC** | objectId, UPN, givenName, surname | **NEJ** |
| AD/SIS | ASM | Envägs → | **SFTP (CSV)** | roster-data, klasslistor | **NEJ** |
| On-prem AD | Google Workspace | Envägs → | GCDS | namn, e-post, alias, department | **NEJ** |
| Entra ID | SDS | Envägs → | SDS API | roster, klasser, lärare-elevkopplingar | **NEJ** |
| ASM | Jamf Pro | Envägs → | ASM API | roster-data, klassinfo | **NEJ** |

---

## FOB - Förvaltningar och bolag

### Flödesschema

```mermaid
flowchart TD
    %% Styling
    classDef kallsystem fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
    classDef iam fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    classDef mdm fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
    classDef euService fill:#c8e6c9,stroke:#388e3c,stroke-width:3px
    classDef usaService fill:#ffcdd2,stroke:#c62828,stroke-width:3px
    classDef onprem fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px

    subgraph Kallsystem["KÄLLSYSTEM (On-prem, EU) [PuA: Stockholm stad]"]
        LISA_FOB["🗄️ LISA - HR-system<br/>━━━━━━━━━━━━━━━━━━━━<br/>• personal-ID<br/>• personnummer ⚠️<br/>• namn<br/>• anställningsform<br/>• förvaltning/bolag<br/>• organisationstillhörighet<br/>━━━━━━━━━━━━━━━━━━━━<br/>Rättslig grund: Art. 6(1)(b)(e)"]
        VEDA_FOB["🗄️ VEDA - Verksamhetsdatabasen<br/>━━━━━━━━━━━━━━━━━━━━<br/>• verksamhets-ID<br/>• organisationsstruktur<br/>• kostnadsställe<br/>• organisationsnummer<br/>• IT-leveransadress<br/>━━━━━━━━━━━━━━━━━━━━<br/>Inga personuppgifter"]
    end

    subgraph IAM["IDENTITETSTJÄNSTER (Primärt On-prem)"]
        IPAK_FOB["📋 IPAK - Privacy Hotspot ⚠️<br/>[PuA: Stockholm stad]<br/>━━━━━━━━━━━━━━━━━━━━<br/>• UID (unik identifierare)<br/>• aggregerade personuppgifter<br/>• attributmappning<br/>━━━━━━━━━━━━━━━━━━━━<br/>Skydd: AES-256, RBAC, loggning"]
        AD_FOB["🖥️ On-prem Active Directory<br/>[PuA: Stockholm stad]<br/>━━━━━━━━━━━━━━━━━━━━<br/>• sAMAccountName<br/>• userPrincipalName (UPN)<br/>• displayName<br/>• mail<br/>• memberOf (grupper)<br/>• proxyAddresses<br/>• department<br/>━━━━━━━━━━━━━━━━━━━━<br/>Skydd: Kerberos, TLS, BitLocker"]
        IdPortalen["🔐 Id-Portalen<br/>[PuA: Stockholm stad]<br/>━━━━━━━━━━━━━━━━━━━━<br/>• federationsplattform<br/>• BankID-integration<br/>• Freja eID+<br/>• SSO-tokens<br/>━━━━━━━━━━━━━━━━━━━━<br/>Ingen lagring av PU"]
    end

    subgraph MDM["MDM-SYSTEM (Hybrid: On-prem + Moln)"]
        SCCM_FOB["🖥️ SCCM [On-prem]<br/>━━━━━━━━━━━━━━━━━━━━<br/>• enhets-ID<br/>• hostname<br/>• IP-adress<br/>• MAC-adress<br/>• hårdvaruinventering<br/>• mjukvaruinventering<br/>• OS deployment<br/>• Win32 app deployment"]
        Intune_FOB["📱 Microsoft Intune<br/>[PuB: Microsoft - EU Data Boundary]<br/>━━━━━━━━━━━━━━━━━━━━<br/>• Intune device ID<br/>• compliance status<br/>• Conditional Access<br/>• policy enforcement<br/>• Apple DEP-integration<br/>━━━━━━━━━━━━━━━━━━━━<br/>**CO-MANAGEMENT MED SCCM**"]
    end

    subgraph Externa["EXTERNA TJÄNSTER (Begränsad användning)"]
        ABM["🔴 Apple Business Manager<br/>[PuB: Apple]<br/>⚠️ TREDJE LAND (USA)<br/>━━━━━━━━━━━━━━━━━━━━<br/>• enhets-serienummer<br/>• DEP-profil<br/>• Managed Apple ID (begränsad)<br/>• VPP-licenser<br/>━━━━━━━━━━━━━━━━━━━━<br/>TIA genomförd: JA<br/>Personnummer: NEJ"]
        M365_FOB["🟢 Microsoft 365<br/>[PuB: Microsoft]<br/>✓ EU DATA BOUNDARY<br/>━━━━━━━━━━━━━━━━━━━━<br/>• namn, e-post<br/>• dokument (begränsad)<br/>• kalenderdata (begränsad)"]
        APNs_FOB["🔴 Apple Push Notification<br/>[Apple]<br/>⚠️ TREDJE LAND (USA)<br/>━━━━━━━━━━━━━━━━━━━━<br/>• push-token<br/>• device-token<br/>━━━━━━━━━━━━━━━━━━━━<br/>Juridisk grund: SCC + CBPR"]
    end

    %% Dataflöden från källsystem
    LISA_FOB -->|"personal-ID, namn,<br/>anställning, förvaltning<br/>(personnummer stannar i IPAK)"| IPAK_FOB
    VEDA_FOB -->|"verksamhets-ID,<br/>org-struktur,<br/>kostnadsställe"| IPAK_FOB

    %% IPAK till AD
    IPAK_FOB -->|"UID, namn, e-post,<br/>gruppmedlemskap<br/>(envägssync)<br/>⛔ Ej personnummer"| AD_FOB

    %% AD till tjänster
    AD_FOB -->|"federation<br/>SSO"| IdPortalen
    AD_FOB -->|"användarkonton,<br/>grupper"| SCCM_FOB
    AD_FOB -->|"Azure AD Connect<br/>(begränsad sync)"| M365_FOB
    AD_FOB -->|"Azure AD Connect<br/>Hybrid Join"| Intune_FOB

    %% Co-management Windows
    SCCM_FOB <-->|"Co-management<br/>workload sync"| Intune_FOB

    %% MDM-integrationer (Intune hanterar Apple-enheter via ABM)
    Intune_FOB -->|"DEP-registrering<br/>enhets-serienummer"| ABM
    Intune_FOB -->|"push-kommando"| APNs_FOB

    %% Styling av noder
    class LISA_FOB,VEDA_FOB kallsystem
    class IPAK_FOB,AD_FOB,IdPortalen iam
    class SCCM_FOB,Intune_FOB mdm
    class M365_FOB euService
    class ABM,APNs_FOB usaService
```

### Synkroniseringsriktningar FOB

| Källa | Destination | Riktning | Protokoll | Personuppgifter | Personnummer |
|-------|-------------|----------|-----------|-----------------|--------------|
| LISA | IPAK | Envägs → | SQL/API | personal-ID, personnummer, namn, anställning, förvaltning | JA (stannar) |
| VEDA | IPAK | Envägs → | SQL/API | verksamhets-ID, organisationsstruktur, kostnadsställe | NEJ |
| IPAK | On-prem AD | Envägs → | LDAP/API | UID, namn, e-post, gruppmedlemskap | **NEJ** |
| On-prem AD | Id-Portalen | Envägs → | Federation/SSO | SSO-tokens (inga PU lagras) | **NEJ** |
| On-prem AD | SCCM | Envägs → | AD-integration | användarkonton, grupper | **NEJ** |
| On-prem AD | Intune | Envägs → | Azure AD Connect | användare, enheter (Hybrid Join) | **NEJ** |
| SCCM | Intune | Tvåvägs ↔ | Co-management | workload sync, compliance, inventory | **NEJ** |
| Intune | ABM | Envägs → | DEP API | enhets-serienummer (inga personuppgifter) | **NEJ** |
| Intune | APNs | Envägs → | APNs Protocol | push-token, device-token | **NEJ** |

---

## Nödvändighets- och proportionalitetsbedömning

*Enligt GDPR artikel 35(7)(b)*

### Bedömning av nödvändighet

| Behandling | Nödvändig? | Motivering |
|------------|------------|------------|
| Identitetshantering i IPAK/AD | **JA** | Användare måste ha konton för att använda IT-tjänster. Utan identitetshantering kan inte behörigheter tilldelas. |
| Personnummer i BER/LISA | **JA** | Krävs för säker identifiering vid anställning/inskrivning enligt svensk lag. |
| Personnummer i IPAK | **JA, begränsad** | Krävs för korrelering mellan källsystem. Överförs inte vidare. |
| MDM-registrering | **JA** | Nödvändigt för informationssäkerhet och skydd av data på enheter enligt MSB:s riktlinjer. |
| Apple School Manager-integration | **JA** | Nödvändigt för att hantera Managed Apple IDs och app-distribution i skolan. |
| Google Workspace-integration | **JA** | Nödvändigt för Chromebook-hantering och digitalt lärande. |

### Bedömning av proportionalitet

| Fråga | Bedömning |
|-------|-----------|
| Kan ändamålet uppnås med mindre ingripande medel? | **Delvis.** Personnummer skulle kunna ersättas med pseudonyma ID:n i nedströmsystem, men detta skulle kräva omfattande systemändringar. |
| Är mängden personuppgifter proportionerlig? | **Ja.** Endast nödvändiga attribut synkroniseras till respektive system. Personnummer stannar i källsystem/IPAK. |
| Finns tidsbegränsning? | **Ja.** Konton tas bort vid avslutad anställning/utskrivning via automatiserade processer. |

### Dataminimeringsåtgärder implementerade

1. **Personnummer överförs INTE** till tredjepartsleverantörer (Apple, Google, Microsoft)
2. **Envägssync** används genomgående - data propageras inte tillbaka
3. **Attributfiltrering** - endast nödvändiga attribut synkroniseras per integration
4. **Automatisk avprovisionering** - konton tas bort vid livscykelhändelser

### Anställningslivscykel (AD → Entra ID)

Anställningsstart och -slut hanteras via Active Directory och synkroniseras till Entra ID via Azure AD Connect.

| Händelse | Källsystem | AD-attribut | Entra ID-attribut | Effekt |
|----------|------------|-------------|-------------------|--------|
| **Anställningsstart** | LISA → IPAK → AD | accountEnabled=TRUE, anställningsdatum sätts | accountEnabled | Konto aktiveras |
| **Anställningsslut** | LISA → IPAK → AD | accountEnabled=FALSE | accountEnabled | Konto inaktiveras |
| **Avprovisionering** | Automatiserad | Konto raderas efter **30 dagars karantän** | Soft-delete (30 dagar) → Hard-delete | Fullständig radering |

**Avprovisioneringsprocess (teknisk specifikation):**

| Fas | Tidpunkt | Teknisk implementation | Verifiering |
|-----|----------|------------------------|-------------|
| 1. Inaktivering | T+0 (slutdatum) | accountEnabled=FALSE via IPAK | AD-logg |
| 2. Karantän | T+0 till T+30 | Konto kvar men inaktivt | Ingen åtkomst |
| 3. Soft-delete AD | T+30 | Konto flyttas till Deleted Objects | AD Recycle Bin |
| 4. Soft-delete Entra | T+30 | Automatisk via AD Connect | Entra Deleted Users |
| 5. Hard-delete Entra | T+60 | Automatisk efter 30 dagar i soft-delete | Audit log |
| 6. Hard-delete AD | T+180 | AD Recycle Bin rensas (default 180 dagar) | Scheduled task |

**Notering:** Nedströmssystem (Intune, Teams, SharePoint) rensas automatiskt vid Entra ID-radering. Kvartalsvis verifiering via Microsoft Graph API rekommenderas.

**Synkroniserade anställningsattribut (AD → Entra ID):**

| AD-attribut | Entra ID-attribut | Personuppgift | Källa |
|-------------|-------------------|---------------|-------|
| accountEnabled | accountEnabled | Ja (status) | Microsoft Learn |
| employeeId | employeeId | Ja | Microsoft Learn |
| employeeHireDate** | employeeHireDate | Ja | LISA/HR |
| employeeLeaveDateTime*** | employeeLeaveDateTime | Ja | LISA/HR |
| employeeType | employeeType | Ja | LISA/HR |
| department | department | Ja | LISA/HR |
| title | title | Ja | LISA/HR |
| manager | manager | Ja | LISA/HR |

**Från AD Connect v2.0.3.0 ingår employeeHireDate i standardsynkronisering
***Från AD Connect v2.1.19.0 ingår employeeLeaveDateTime i standardsynkronisering

**OBS:** Dessa attribut existerar inte nativt i on-premises AD. Ett mappningsattribut (t.ex. msDS-cloudExtensionAttribute1) måste konfigureras i AD och mappas i AD Connect. Datumformat krävs: "YYYY-MM-DDThh:mm:ssZ" (DateTimeOffset)

**Rättslig grund för anställningsdata:** Artikel 6(1)(b) - Fullgörande av anställningsavtal + Artikel 6(1)(e) - Myndighetsutövning

---

## Riskbedömning

*Enligt GDPR artikel 35(7)(c)*

### Riskmatris

| Risk-ID | Beskrivning | Sannolikhet | Konsekvens | Risknivå | Berört system |
|---------|-------------|-------------|------------|----------|---------------|
| R1 | **Obehörig åtkomst till IPAK** - aggregerad data om alla användare | Medel | Hög | **HÖG** | IPAK |
| R2 | **Dataintrång hos Apple (USA)** - elevdata exponeras | Låg | Hög | **MEDEL** | ASM |
| R3 | **Felaktig behörighetstilldelning** - användare får för vida rättigheter | Medel | Medel | **MEDEL** | AD, Entra ID |
| R4 | **Personnummer läcker** - synkas av misstag till tredjepartssystem | Låg | Mycket hög | **HÖG** | IPAK → AD |
| R5 | **USA-myndighetsåtkomst (FISA 702)** - tillgång till elevdata | Låg | Hög | **MEDEL** | ASM, ABM, APNs |
| R6 | **Barn identifieras** - kombination av namn+skola+klass ger identifiering | Medel | Hög | **HÖG** | ASM |
| R7 | **Enhetsdata kopplas till person** - lokaliseringsspårning | Låg | Medel | **LÅG** | Intune, Jamf |

### Riskbedömning för utsatta grupper (barn)

| Grupp | Antal | Särskild risk | Åtgärd |
|-------|-------|---------------|--------|
| Förskolebarn (3-6 år) | ~X 000 | Vårdnadshavare måste utöva rättigheter | Föräldraprocess dokumenterad |
| Grundskoleelever (7-15 år) | ~X 000 | Kan inte fullt ut förstå konsekvenser | Minimerad datadelning till tredjeland |
| Gymnasieelever (16-18 år) | ~X 000 | Kan delvis utöva egna rättigheter | Information via skolan |

---

## Särskild analys - Barns personuppgifter

*Enligt GDPR recital 38 och artikel 8*

### Bakgrund

> "Barn förtjänar särskilt skydd när det gäller deras personuppgifter, eftersom de kan vara mindre medvetna om de risker, följder och skyddsåtgärder som rör behandlingen av personuppgifter."
> — GDPR Recital 38

### Omfattning av barndata i SPV

| Åldersgrupp | Verksamhet | Uppskattad volym | Särskilda överväganden |
|-------------|------------|------------------|------------------------|
| 3-6 år | Förskola | ~X 000 | Alla rättigheter utövas av vårdnadshavare |
| 7-12 år | Grundskola F-6 | ~X 000 | Vårdnadshavare primära, barnet informeras |
| 13-15 år | Grundskola 7-9 | ~X 000 | Barnet börjar kunna utöva vissa rättigheter |
| 16-18 år | Gymnasium | ~X 000 | Barnet kan i högre grad utöva egna rättigheter |

### Rättslig grund för barndata

**Artikel 8 GDPR (Barns samtycke) tillämpas EJ** eftersom:
- Rättslig grund är artikel 6(1)(e) - uppgift av allmänt intresse (utbildning)
- Skolplikt enligt svensk lag gör samtycke olämpligt som grund
- EDPB bekräftar att utbildningsinstitutioner typiskt behandlar enligt artikel 6(1)(e)

### Skyddsåtgärder för barndata

| Åtgärd | Implementerad | Beskrivning |
|--------|---------------|-------------|
| Personnummer överförs ej till tredjeland | ✅ JA | Stannar i BER/IPAK |
| Minimerad datadelning till ASM | ✅ JA | Endast nödvändiga attribut |
| EU-lagring för Google Workspace | ✅ JA | Data Residency konfigurerad |
| Föräldraprocess för rättigheter | ✅ JA | Rutin finns via skolan |
| Särskild TIA för barndata | ✅ JA | Se nedan |

### Förhöjd riskbedömning för barndata till USA

| Aspekt | Bedömning |
|--------|-----------|
| **Data som överförs** | namn, e-post, skola, klass, årskurs |
| **Identifieringsrisk** | HÖG - kombination av attribut kan identifiera individ |
| **USA-lagstiftningsrisk** | MEDEL - FISA 702 kan tillämpas, men DPF ger skydd |
| **Apples skyddsåtgärder** | AES-256 kryptering, begränsad dataåtkomst |
| **Sammanvägd risk** | ACCEPTABEL med kompletterande åtgärder |

---

## Tredjelandsöverföringar och Transfer Impact Assessment

*Enligt GDPR kapitel V (artikel 44-49) och Schrems II*

### Sammanfattning av tredjelandsöverföringar

| Tjänst | Destination | Juridisk grund | Skyddsåtgärder | TIA-status |
|--------|-------------|----------------|----------------|------------|
| Apple School Manager | USA | **SCC + CBPR** | AES-256, begränsad åtkomst | ✅ Genomförd |
| Apple Business Manager | USA | **SCC + CBPR** | AES-256, begränsad åtkomst | ✅ Genomförd |
| Apple Push Notification (APNs) | USA | **SCC + CBPR** | TLS 1.3 kryptering | ✅ Genomförd |
| Google Workspace | EU | N/A (EU-lagring) | EU Data Residency aktiverad | N/A |
| Microsoft 365 | EU | N/A (EU-lagring) | EU Data Boundary | N/A |
| Microsoft Intune | EU | N/A (EU-lagring) | EU Data Boundary | N/A |

### Transfer Impact Assessment (TIA) - Apple-tjänster

#### 1. Bakgrund

Enligt EDPB:s rekommendationer 01/2020 om kompletterande åtgärder efter Schrems II-domen ska en Transfer Impact Assessment genomföras för överföringar till tredjeland.

#### 2. Mottagarland: USA

| Faktor | Bedömning |
|--------|-----------|
| **EU-US Data Privacy Framework** | USA har adekvat skyddsnivå för DPF-certifierade företag (EU-kommissionens beslut 2023/1795) |
| **FISA 702** | Tillämpligt på Apple som "electronic communication service provider" |
| **Executive Order 14086** | Inför proportionalitetskrav och rättsmedel för EU-medborgare |
| **PCLOB-övervakning** | Aktiv (efter politiska svårigheter 2024-2025, nu åter funktionell) |

#### 3. Apples överföringsmekanismer

**Status:** Apple Inc. är **INTE** certifierat under EU-US Data Privacy Framework
**Primär mekanism:** Standard Contractual Clauses (SCC) + Apples Global Cross-Border Privacy Rules (CBPR)
**Omfattning:** Alla Apple-tjänster inkl. ASM, ABM, APNs
**Notering:** Apple förlitar sig på SCC som primär överföringsmekanism, vilket är en giltig grund enligt GDPR kapitel V. Verifierat 2026-02-01.

#### 4. Kompletterande tekniska åtgärder

| Åtgärd | Apple | Status |
|--------|-------|--------|
| Kryptering i vila | AES-256 | ✅ |
| Kryptering vid överföring | TLS 1.3 | ✅ |
| Åtkomstkontroll | Role-based | ✅ |
| Data minimering | Endast nödvändiga attribut | ✅ |
| Loggning | Audit logs tillgängliga | ✅ |

#### 5. Kompletterande kontraktuella åtgärder

| Åtgärd | Status |
|--------|--------|
| Standard Contractual Clauses (SCC) | ✅ Del av Apple School/Business Terms |
| Data Processing Agreement | ✅ Inkluderat i tjänsteavtal |
| Underbiträdesförteckning | ✅ Tillgänglig på Apples Privacy-sida |

#### 6. TIA-slutsats för Apple-tjänster

| Bedömning | Motivering |
|-----------|------------|
| **GODKÄND** | Överföringen kan fortsätta med nuvarande skyddsåtgärder |

**Motivering:**
1. Apple använder SCC som primär överföringsmekanism (giltig grund enligt GDPR kapitel V)
2. CBPR (Global Cross-Border Privacy Rules) ger ytterligare skydd
3. Tekniska åtgärder (AES-256 kryptering) kompletterar juridiska skydd
4. Personnummer överförs INTE - endast namn, e-post, skola, klass
5. Regelbunden övervakning av Apples DPA-uppdateringar implementerad

#### 7. Övervakningsåtgärder

| Åtgärd | Frekvens | Ansvarig |
|--------|----------|----------|
| Kontrollera DPF-status | Kvartalsvis | DPO |
| Granska Apple DPA-uppdateringar | Vid ändring | Juridik |
| Utvärdera ny rättspraxis | Löpande | GDPR-jurist |

### EU Data Boundary-undantag (Microsoft)

Trots EU Data Boundary kan följande överföringar ske till USA:

| Undantag | Beskrivning | Risk | Åtgärd |
|----------|-------------|------|--------|
| Support/felsökning | Microsoft-personal kan behöva åtkomst | Låg | Loggning, begränsad åtkomst |
| Säkerhetsoperationer | Globala Security Operations Center | Låg | Nödvändigt för skydd |
| Juridiska krav | Compliance med USA-lag | Låg | SCC gäller |
| MFA via PSTN | Telefonsamtal/SMS för MFA | Minimal | Övergå till Authenticator |
| Push-notiser | Via Apple/Google-servrar | Minimal | Endast token, ej innehåll |

---

## Tekniska och organisatoriska skyddsåtgärder

*Enligt GDPR artikel 32*

### IPAK - Central aggregeringspunkt (Privacy Hotspot)

**Särskild dokumentation krävs då IPAK aggregerar data från BER, LISA och VEDA.**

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

### Skyddsåtgärder per systemkategori

| System | Kryptering vila | Kryptering transit | Åtkomst | MFA | Loggning |
|--------|-----------------|--------------------| --------|-----|----------|
| BER | SQL TDE | TLS 1.2+ | RBAC | Admin | ✅ |
| LISA | SQL TDE | TLS 1.2+ | RBAC | Admin | ✅ |
| IPAK | AES-256 | TLS 1.2+ | RBAC | Admin | ✅ |
| On-prem AD | BitLocker | LDAPS | AD-grupper | ⚠️ Delvis | ✅ |
| Entra ID | AES-256 (Microsoft) | TLS 1.2/1.3* | RBAC | ✅ Alla | ✅ |
| Intune | AES-256 (Microsoft) | TLS 1.2/1.3* | RBAC | ✅ Alla | ✅ |
| Jamf Pro | Jamf-hanterad | TLS 1.2+ | RBAC | Admin | ✅ |
| Google Workspace | AES-256 (Google) | TLS 1.2 | RBAC | ✅ Alla | ✅ |

*TLS 1.3 under utrullning hos Microsoft (2025-2026)

---

## Åtgärder för att hantera risker

*Enligt GDPR artikel 35(7)(d)*

### Implementerade åtgärder

| Risk-ID | Risk | Åtgärd | Status |
|---------|------|--------|--------|
| R1 | Obehörig åtkomst till IPAK | RBAC, MFA, nätverkssegmentering, loggning | ✅ Implementerad |
| R2 | Dataintrång hos Apple | DPF + SCC, kryptering, incident response-plan | ✅ Implementerad |
| R3 | Felaktig behörighetstilldelning | Automatiserad provisionering, kvartalsvis granskning | ✅ Implementerad |
| R4 | Personnummer läcker | Teknisk spärr - personnummer synkas ej från IPAK | ✅ Implementerad |
| R5 | USA-myndighetsåtkomst | TIA genomförd, DPF-övervakning | ✅ Implementerad |
| R6 | Barn identifieras via ASM | Dataminimering, pseudonymisering utreds | ⚠️ Delvis |
| R7 | Enhetsdata kopplas till person | Policy mot lokaliseringsspårning | ✅ Implementerad |

### Planerade åtgärder

| Åtgärd | Beskrivning | Tidplan | Ansvarig |
|--------|-------------|---------|----------|
| Pseudonymisering i ASM | Utreda om elevnamn kan ersättas med pseudonym | Q2 2026 | Arkitekt |
| BYOK för Apple | Utreda Customer Managed Keys | Q3 2026 | IT-säkerhet |
| Utökad loggövervakning | SIEM-integration för alla system | Q2 2026 | SOC |

### Övervakningsplan

| Aktivitet | Frekvens | Ansvarig |
|-----------|----------|----------|
| Granska åtkomstloggar IPAK | Månatlig | IT-säkerhet |
| Kontrollera DPF-certifieringar | Kvartalsvis | DPO |
| Penetrationstest | Årlig | Extern leverantör |
| DPIA-uppdatering | Årlig eller vid större ändringar | DPO |

---

## Legend och symbolförklaringar

### Datalagring - Geografisk klassificering

| Symbol | Betydelse | Beskrivning |
|--------|-----------|-------------|
| 🟢 | **EU Data Boundary** | Data lagras och behandlas inom EU/EES. Ingen ordinär tredjelandsöverföring. |
| 🟡 | **Hybrid** | EU-regioner tillgängliga och kan konfigureras. Standard kan vara globalt. |
| 🔴 | **Tredje land (USA)** | Data överförs till USA. Kräver lämpliga skyddsåtgärder enligt GDPR kapitel V. |

### GDPR-roller

| Förkortning | Roll | Beskrivning |
|-------------|------|-------------|
| **[PuA]** | Personuppgiftsansvarig | Bestämmer ändamål och medel för behandlingen |
| **[PuB]** | Personuppgiftsbiträde | Behandlar personuppgifter på uppdrag av PuA |

### Synkroniseringsriktningar

| Symbol | Betydelse |
|--------|-----------|
| → | Envägssync (data flödar endast i en riktning) |
| ↔ | Tvåvägssync (data flödar i båda riktningar) |

### Risknivåer

| Nivå | Beskrivning |
|------|-------------|
| **HÖG** | Kräver omedelbar åtgärd |
| **MEDEL** | Kräver åtgärd inom 90 dagar |
| **LÅG** | Acceptabel risk med befintliga åtgärder |

---

## Personuppgifter per system

### Källsystem

| System | Kategori | Personuppgifter | Känsliga uppgifter | Personnummer |
|--------|----------|-----------------|-------------------|--------------|
| **BER** | Elevdata | elev-ID, personnummer, namn, klass, skola, årskurs | Personnummer (art. 87) | JA |
| **LISA** | Personaldata | personal-ID, personnummer, namn, anställningsform, org | Personnummer (art. 87) | JA |
| **VEDA** | Organisationsdata | verksamhets-ID, organisationsstruktur, kostnadsställen | Inga | NEJ |

### Identitetstjänster

| System | Personuppgifter | Personnummer | Notering |
|--------|-----------------|--------------|----------|
| **IPAK** | UID, aggregerade personuppgifter från BER/LISA/VEDA | JA (för korrelering) | Privacy Hotspot - extra skydd |
| **On-prem AD** | sAMAccountName, UPN, displayName, mail, memberOf, department, employeeId, accountEnabled | **NEJ** | Primär katalogtjänst |
| **Entra ID** | objectId, UPN, displayName, mail, deviceId, grupper, MFA, employeeId, employeeHireDate, accountEnabled | **NEJ** | Molnbaserad katalog |
| **Id-Portalen** | SSO-tokens, federationsdata | **NEJ** | Ingen lagring av PU |

### Azure AD Connect - Synkroniserade attribut (verifierat mot Microsoft Learn)

**Standard-attribut som synkroniseras för Intune:**

| Attribut | Användare | Grupp | Kommentar |
|----------|-----------|-------|-----------|
| accountEnabled | ✅ | | Kontostatus (aktiv/inaktiv) |
| cn | ✅ | ✅ | Common name |
| description | ✅ | ✅ | Beskrivning |
| displayName | ✅ | ✅ | Visningsnamn |
| mail | ✅ | ✅ | E-postadress |
| mailnickname | ✅ | ✅ | E-postalias |
| objectSID | ✅ | ✅ | AD-identifierare |
| proxyAddresses | ✅ | ✅ | Proxy-adresser |
| pwdLastSet | ✅ | | Senaste lösenordsbyte |
| sourceAnchor | ✅ | ✅ | Immutable ID för sync |
| usageLocation | ✅ | | Land/region för licens |
| userPrincipalName | ✅ | | UPN (inloggnings-ID) |

**Ytterligare attribut för personaldata:**

| Attribut | Synkas | Källa | Personuppgift |
|----------|--------|-------|---------------|
| employeeId | ✅ | LISA → AD | Anställningsnummer |
| employeeHireDate | ✅* | LISA → AD | Anställningsdatum |
| employeeLeaveDateTime | ✅* | LISA → AD | Slutdatum |
| department | ✅ | LISA → AD | Avdelning |
| title | ✅ | LISA → AD | Befattning |
| manager | ✅ | LISA → AD | Chef-koppling |
| company | ✅ | VEDA → AD | Företag/förvaltning |
| c (country) | ✅ | Konfiguration | Land |

*Kräver konfiguration som extension attribute i AD Connect

**Källa:** [Microsoft Learn - Attributes synchronized to Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/reference-connect-sync-attributes-synchronized)

### MDM-system

| System | Användardata | Enhetsdata | Personnummer |
|--------|--------------|------------|--------------|
| **Microsoft Intune** | UPN, namn, e-post, grupper | device ID, serienummer, IMEI, MAC | **NEJ** |
| **Jamf Pro** | användarnamn, e-post, grupper | device ID, serienummer, UDID, modell | **NEJ** |
| **SCCM** | användarnamn, domän | hostname, IP, MAC, hårdvaruinfo | **NEJ** |
| **Google Admin** | e-post, organisationsenhet | device ID, serienummer, MAC | **NEJ** |
| **School Data Sync** | roster, klasser, lärare-elevkoppling | N/A | **NEJ** |

### Externa tjänster

| Tjänst | Personuppgifter | Lagringsplats | Personnummer |
|--------|-----------------|---------------|--------------|
| **Apple School Manager** | person_id, namn, e-post, skola, klass, årskurs, Managed Apple ID | 🔴 USA | **NEJ** |
| **Apple Business Manager** | enhets-serienummer, Managed Apple ID (begränsad) | 🔴 USA | **NEJ** |
| **Google Workspace** | användarnamn, e-post, dokument, kalenderdata | 🟢 EU (konfigurerat) | **NEJ** |
| **Microsoft 365** | namn, e-post, dokument, Teams-data, kalenderdata | 🟢 EU Data Boundary | **NEJ** |

---

## GDPR-roller

### Personuppgiftsansvarig (PuA)

| System | PuA | Rättslig grund | Kommentar |
|--------|-----|----------------|-----------|
| BER | Stockholm stad | Art. 6(1)(e) | Källsystem för elevdata |
| LISA | Stockholm stad | Art. 6(1)(b)(e) | Källsystem för personaldata |
| VEDA | Stockholm stad | N/A | Organisationsdata (inga PU) |
| IPAK | Stockholm stad | Art. 6(1)(e) | Aggregering av personuppgifter |
| On-prem Active Directory | Stockholm stad | Art. 6(1)(e) | Primär katalogtjänst |
| Id-Portalen | Stockholm stad | Art. 6(1)(e) | Federationsplattform |
| SCCM | Stockholm stad | Art. 6(1)(e) | On-prem MDM |

### Personuppgiftsbiträden (PuB)

| Leverantör | Tjänster | PuBA | DPF-certifierad |
|------------|----------|------|-----------------|
| **Microsoft** | Entra ID, Intune, Microsoft 365, SDS | Microsoft Products and Services DPA | JA |
| **Apple** | ASM, ABM, APNs | Apple School/Business Terms + SCC | **NEJ** (använder CBPR + SCC) |
| **Google** | Google Workspace, Google Admin | Google Workspace Agreement (EDU) | JA |
| **Jamf** | Jamf Pro | Jamf Data Processing Agreement | JA |

### Krav på PuBA enligt artikel 28(3)

| Krav | Microsoft | Apple | Google | Jamf |
|------|-----------|-------|--------|------|
| Behandla endast enligt instruktion | ✅ | ✅ | ✅ | ✅ |
| Sekretessåtagande | ✅ | ✅ | ✅ | ✅ |
| Säkerhetsåtgärder (art. 32) | ✅ | ✅ | ✅ | ✅ |
| Villkor för underbiträden | ✅ | ✅ | ✅ | ✅ |
| Bistå PuA med rättigheter | ✅ | ✅ | ✅ | ✅ |
| Radering vid avslut | ✅ | ✅ | ✅ | ✅ |
| Revision/granskning | ✅ | ✅ | ✅ | ✅ |

---

## Källor

### GDPR och svensk lagstiftning
1. Dataskyddsförordningen (EU) 2016/679 (GDPR)
2. Dataskyddslagen (2018:218) - särskilt 3 kap. 10 § om personnummer
3. Dataskyddsförordningen (2018:219)

### EDPB-riktlinjer
4. [EDPB Guidelines on DPIA](https://www.edpb.europa.eu/our-work-tools/our-documents/topic/data-protection-impact-assessment-dpia_en)
5. [EDPB Recommendations 01/2020 on Supplementary Measures (Schrems II)](https://www.edpb.europa.eu/our-work-tools/our-documents/recommendations/recommendations-012020-measures-supplement-transfer_en)
6. [EDPB Topic: Children](https://www.edpb.europa.eu/our-work-tools/our-documents/topic/children_en)

### EU-US Data Privacy Framework
7. [EU-US Data Privacy Framework Official Site](https://www.dataprivacyframework.gov/)
8. EU-kommissionens genomförandebeslut (EU) 2023/1795 om adekvat skyddsnivå för USA
9. [General Court judgment T-553/23 (DPF upheld)](https://curia.europa.eu/)

### Stockholm stad dokumentation
10. IAM.md - Förstudieuppdrag GSIT3, Katalogtjänster och behörighetshantering (Dnr KS 2023/461)
11. Bilaga_C_Stadens_Miljo.md - Beskrivning av IT-miljön
12. Referenskonsekvensbedomning_Enhetsmanagering.md - Tidigare GDPR-dokumentation

### Microsoft Learn
13. [Privacy and personal data in Intune](https://learn.microsoft.com/en-us/intune/intune-service/protect/privacy-personal-data)
14. [Data Intune sends to Apple](https://learn.microsoft.com/en-us/intune/intune-service/protect/data-intune-sends-to-apple)
15. [Data Intune sends to Google](https://learn.microsoft.com/en-us/intune/intune-service/protect/data-intune-sends-to-google)
16. [Microsoft Entra Connect Sync: Attributes synchronized](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/reference-connect-sync-attributes-synchronized)
17. [EU Data Boundary](https://learn.microsoft.com/en-us/privacy/eudb/eu-data-boundary-learn)
18. [School Data Sync Overview](https://learn.microsoft.com/en-us/schooldatasync/)
19. [Data collection in Intune](https://learn.microsoft.com/en-us/intune/intune-service/protect/privacy-data-collect)
20. [Data storage and processing in Intune](https://learn.microsoft.com/en-us/intune/intune-service/protect/privacy-data-store-process)
21. [Intune Data Subject Requests for GDPR](https://learn.microsoft.com/en-us/compliance/regulatory/gdpr-dsr-intune)

### Apple Support
19. [About Managed Apple Accounts in Apple School Manager](https://support.apple.com/guide/apple-school-manager/about-managed-apple-accounts-axm78b477c81/web)
20. [Device information queries for Apple devices](https://support.apple.com/guide/deployment/device-information-queries-depa9e8e14a4/web)
21. [Federated authentication with Apple School Manager](https://support.apple.com/guide/apple-school-manager/federated-authentication-apd5fd4c4e1d/web)

### Google
22. [Google Workspace for Education Privacy Notice](https://workspace.google.com/terms/education_privacy.html)
23. [GCDS - What is synced](https://support.google.com/a/answer/106368)
24. [Data regions for Google Workspace](https://support.google.com/a/answer/7630496)

### Jamf
25. [Integrating with Apple School Manager](https://docs.jamf.com/jamf-pro/administrator-guide/Integrating_with_Apple_School_Manager.html)

---

## Microsoft Intune Dataflöden (verifierat mot Microsoft Learn)

*Denna sektion dokumenterar de exakta dataflödena från Microsoft Intune till tredjepartstjänster baserat på officiell Microsoft-dokumentation.*

### Intune → Apple (Data Intune sends to Apple)

**Källa:** [Microsoft Learn - Data Intune sends to Apple](https://learn.microsoft.com/en-us/intune/intune-service/protect/data-intune-sends-to-apple)

| Datatyp | Beskrivning | Användning |
|---------|-------------|------------|
| Token | Push-token för APNs | Enhetshantering |
| PushMagic | Identifierare för push | Enhetskommandon |
| server_uuid | MDM-serveridentifierare | Registrering |
| org_name | Organisationsnamn | DEP-registrering |
| serial_number | Enhetsserienummer | Enhetsidentifiering |
| IMEI | Mobilidentifierare | Enhetsidentifiering |
| MEID | Mobilidentifierare | Enhetsidentifiering |
| DeviceName | Enhetsnamn | Administration |

**Via Apple School Manager (ASM) / Device Enrollment Program (DEP):**

| Datatyp | Beskrivning | Källa |
|---------|-------------|-------|
| profile_uuid | Enrolleringsprofil-ID | Intune |
| org_name | Organisationsnamn ("Stockholm stad") | Intune |
| org_phone | Supportnummer | Intune |
| org_email | Supportemail | Intune |
| org_magic | Enrolleringstoken | Intune |
| anchor_certs | Rot-CA-certifikat | Intune |
| supervising_host_certs | MDM-servercertifikat | Intune |
| department | Avdelning/verksamhet | Intune |
| devices (serial) | Enhetsserienummer | Apple |
| devices (model) | Enhetsmodell | Apple |

**Via Volume Purchase Program (VPP):**

| Datatyp | Beskrivning | Personuppgift |
|---------|-------------|---------------|
| Adam ID | App-identifierare | Nej |
| License assignment | Licenstilldelning (enhet/användare) | Ja (användar-ID) |
| vppToken | VPP-token för licenskontroll | Nej |
| Location token | Plats-token för app-distribution | Nej |

**Notering:** Inga personnummer eller direktidentifierande personuppgifter skickas till Apple. Användaridentifierare vid VPP-tilldelning är pseudonymiserade Intune-ID:n.

### Intune → Google (Data Intune sends to Google)

**Källa:** [Microsoft Learn - Data Intune sends to Google](https://learn.microsoft.com/en-us/intune/intune-service/protect/data-intune-sends-to-google)

| Datatyp | Beskrivning | Personuppgift |
|---------|-------------|---------------|
| EnterpriseId | Företagsidentifierare | Nej |
| Policy Body | Konfigurationspolicyer | Nej (teknisk data) |
| Device Data | Enhetsinfo för registrering | Nej (enhetsidentifierare) |
| Registration Token | Registreringstoken | Nej |

**Via Managed Google Play (Android Enterprise):**

| Datatyp | Beskrivning | Personuppgift |
|---------|-------------|---------------|
| userId | Managed Google Play-användar-ID | Ja (pseudonymiserat) |
| enterpriseId | Organisation-ID | Nej |
| managedConfigurationForDeviceId | Konfiguration för enhetsbaserad tilldelning | Nej |
| managedConfigurationForUserId | Konfiguration för användarbaserad tilldelning | Ja (pseudonymiserat) |
| webApps | Webb-appar som distribuerats | Nej |
| products (approved apps) | Godkända appar | Nej |
| productPermissions | App-behörigheter | Nej |
| devicePolicy | Enhetspolicyer | Nej |

**Via Work Profile Management:**

| Datatyp | Beskrivning | Personuppgift |
|---------|-------------|---------------|
| Work Profile ID | Arbetsprofil-identifierare | Nej |
| Account binding | Kontokoppling till Work Profile | Ja (användar-ID) |
| App inventory (work) | Installerade arbetsappar | Nej |
| Compliance state | Efterlevnadsstatus | Nej |

**Notering:** Inga personnummer eller direktidentifierande personuppgifter skickas till Google. Användaridentifierare är pseudonymiserade Intune-ID:n eller Google-genererade ID:n.

### Microsoft Intune Datalagring (EU Data Boundary)

**Källa:** [Microsoft Learn - Data storage and processing in Intune](https://learn.microsoft.com/en-us/intune/intune-service/protect/privacy-data-store-process)

| Region | Datacenter | Status |
|--------|------------|--------|
| **Europa** | EU/EFTA (EU Data Boundary) | ✅ Bekräftad |
| Nord-Amerika | USA | N/A för EU-kunder |
| Asien-Stillahavsområdet | Australien, Japan, Singapore, etc. | N/A för EU-kunder |

**EU Data Boundary-åtaganden:**

1. **Customer Data** lagras och behandlas inom EU/EFTA för EU-kunder
2. **Pseudonymiserad data** i system-loggar stannar inom EU Data Boundary
3. **Professional Services Data** lagras i vila inom EU
4. Tenant-placering baseras på land/region i Microsoft Entra directory vid skapandet

**Undantag (data som kan överföras utanför EU):**

| Undantag | Beskrivning | Rättslig grund (GDPR) | Kontroll |
|----------|-------------|----------------------|----------|
| Support | Microsoft-personal kan behöva åtkomst vid felsökning | Art. 49(1)(b) - Nödvändigt för avtal + Microsoft SCC | Loggning, tidsbegränsad, Customer Lockbox |
| Säkerhetsoperationer | Globala SOC för hotdetektion | Art. 49(1)(d) - Viktigt allmänt intresse (cybersäkerhet) + SCC | Nödvändigt för skydd |
| Push-notiser | Via Apple/Google-servrar | SCC (Apple CBPR, Google DPF) | Endast tokens, ej PII |
| MFA PSTN | Telefonsamtal/SMS | Art. 49(1)(b) - Nödvändigt för tjänsten | Rekommendation: Använd Authenticator |

**Notering:** Microsoft har SCC (Standard Contractual Clauses) som täcker samtliga undantag. Customer Lockbox kan aktiveras för att kräva godkännande före supportåtkomst.

### Intune Datainsamling (Required vs Optional)

**Källa:** [Microsoft Learn - Data collection in Intune](https://learn.microsoft.com/en-us/intune/intune-service/protect/privacy-data-collect)

**Required Data (samlas alltid in):**
- Access control information
- Admin and account information
- Application inventory (för managed devices)
- Audit log information
- Device data (enhets-ID, serienummer, OS-version)

**Optional Data (kan aktiveras):**
- Device query for Corporate-owned Windows Devices
- Enhanced device inventory (CPU, disk, minne)
- Diagnostik och telemetri

**Data som ALDRIG samlas in av Intune:**
- ❌ Webbläsarhistorik
- ❌ Personlig e-post
- ❌ SMS/textmeddelanden
- ❌ Kontakter
- ❌ Lösenord till personliga konton
- ❌ Kalenderhändelser (personliga)
- ❌ Foton från kamera/fotoapp

### Dataretention

| Datatyp | Retentionstid | Källa |
|---------|---------------|-------|
| Personal data (aktiv radering) | 30 dagar efter radering | Microsoft Learn |
| Personal data (passiv - subscription ends) | 30 dagar | Microsoft Learn |
| Audit logs | Upp till 2 år | Microsoft Learn |

---

## Inställningar för dataminimering (Microsoft 365 & Intune)

*Denna sektion dokumenterar administrativa inställningar för att begränsa valfri datainsamling enligt Privacy by Design-principen.*

### Intune - Valfri datainsamling

| Inställning | Sökväg | Rekommendation | Status |
|-------------|--------|----------------|--------|
| **Windows diagnostic data processor config** | Tenant admin > Connectors > Windows data | **Off** | ⬜ Ej verifierad |
| **Endpoint Analytics** | Reports > Analytics > Settings | **Inaktivera** eller ta bort policy | ⬜ Ej verifierad |
| **Anonymiserad datadelning** | Endpoint Analytics > Settings | **Avmarkera samtycke** | ⬜ Ej verifierad |
| **Device Query** | Kräver Intune Suite add-on | **Aktivera ej** om ej nödvändigt | ⬜ Ej verifierad |
| **Enhanced Device Inventory** | Kräver Intune Suite add-on | **Aktivera ej** om ej nödvändigt | ⬜ Ej verifierad |

### Microsoft 365 Apps - Privacy Controls (Cloud Policy)

| Policy | Sökväg | Rekommendation | Status |
|--------|--------|----------------|--------|
| **Diagnostic data level** | Cloud Policy > Privacy | **Required** eller **Neither** | ⬜ Ej verifierad |
| **Connected experiences (analyze content)** | Cloud Policy > Privacy | **Disabled** | ⬜ Ej verifierad |
| **Connected experiences (download content)** | Cloud Policy > Privacy | **Disabled** | ⬜ Ej verifierad |
| **Optional connected experiences** | Cloud Policy > Privacy | **Disabled** | ⬜ Ej verifierad |

**Funktionspåverkan vid inaktivering:**
- PowerPoint Designer, Translator, Smart Lookup inaktiveras
- Online templates och 3D-modeller otillgängliga
- Coauthoring och realtidssamarbete påverkas EJ

### Windows-enheter via Intune

| Inställning | OMA-URI/CSP | Rekommendation | Status |
|-------------|-------------|----------------|--------|
| **Allow Telemetry** | System/AllowTelemetry | **1 (Required/Basic)** | ⬜ Ej verifierad |
| **Device name in diagnostic data** | System/AllowDeviceNameInDiagnosticData | **0 (Not Allowed)** | ⬜ Ej verifierad |
| **Telemetry opt-in UI** | System/ConfigureTelemetryOptInSettingsUx | **1 (Disabled)** | ⬜ Ej verifierad |
| **Publish user activities** | Privacy/PublishUserActivities | **Block** | ⬜ Ej verifierad |

### Microsoft 365 Admin Center

| Inställning | Sökväg | Rekommendation | Status |
|-------------|--------|----------------|--------|
| **Display concealed user names** | Settings > Org Settings > Reports | **Avmarkerad** (standard) | ⬜ Ej verifierad |
| **Usage Analytics to Power BI** | Settings > Org Settings > Reports | **Avmarkerad** | ⬜ Ej verifierad |
| **Search & Intelligence filtering** | Settings > Org Settings > Search | **Begränsa** | ⬜ Ej verifierad |

### Åtgärdsplan för dataminimering

| Prioritet | Åtgärd | Ansvarig | Tidplan |
|-----------|--------|----------|---------|
| **HÖG** | Inaktivera Windows diagnostic data processor config | IT-drift | Q1 2026 |
| **HÖG** | Inaktivera Endpoint Analytics | IT-drift | Q1 2026 |
| **HÖG** | Konfigurera diagnostic data level = Required | IT-drift | Q1 2026 |
| **MEDEL** | Inaktivera optional connected experiences | IT-drift | Q2 2026 |
| **MEDEL** | Verifiera Windows telemetri = Basic | IT-drift | Q2 2026 |

**Detaljerad dokumentation:** Se `DPIA_Datainsamling_Microsoft365_Intune.md` för fullständiga konfigurationsdetaljer, registry-nycklar och OMA-URI-värden.

---

## Verifiering mot externa källor

*Detta avsnitt dokumenterar verifiering av dokumentets innehåll mot officiella källor.*

### Verifieringsdatum: 2026-02-02 (v2.4 uppdatering)

| Område | Verifierad mot | Status |
|--------|----------------|--------|
| EU-US Data Privacy Framework status | [dataprivacyframework.gov](https://www.dataprivacyframework.gov/) | ✅ Korrekt |
| Microsoft DPF-certifiering | [Microsoft DPF Covered Entities](https://www.microsoft.com/en-us/privacy/) | ✅ Korrekt |
| Google DPF-certifiering | [DPF Participant List](https://www.dataprivacyframework.gov/list) | ✅ Korrekt |
| Apple överföringsmekanismer | [Apple Privacy Governance](https://www.apple.com/legal/privacy/) | ✅ Korrigerat till SCC+CBPR |
| EDPB DPIA-riktlinjer | [EDPB Guidelines WP 248 rev.01](https://www.edpb.europa.eu/) | ✅ Korrekt |
| Dataskyddslagen 3 kap. 10 § | [Riksdagen SFS 2018:218](https://www.riksdagen.se/) | ✅ Korrekt |
| Microsoft EU Data Boundary | [Microsoft Learn](https://learn.microsoft.com/en-us/privacy/eudb/) | ✅ Korrekt |
| Azure AD Connect attribut | [Microsoft Learn](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/) | ✅ Korrekt (~90-100 attribut) |
| Google Workspace Data Regions | [Google Support](https://support.google.com/a/answer/14310028) | ✅ Korrekt |
| Intune datalagring | [Microsoft Learn](https://learn.microsoft.com/en-us/intune/) | ✅ Korrekt |
| TLS-versioner Microsoft | [Microsoft Learn](https://learn.microsoft.com/en-us/purview/) | ✅ Korrigerat till TLS 1.2/1.3 |
| TLS-versioner Google | [Google Security Docs](https://docs.cloud.google.com/) | ✅ Korrigerat till TLS 1.2 |
| School Data Sync | [Microsoft Learn](https://learn.microsoft.com/en-us/schooldatasync/) | ✅ Korrekt |
| Apple School Manager SFTP | [Apple Support HT207029](https://support.apple.com/en-gw/HT207029) | ✅ Korrekt |
| GCDS attribut | [Google Support](https://support.google.com/a/answer/106368) | ✅ Korrekt |
| **Intune dataflöden till Apple** | [Microsoft Learn - Data Intune sends to Apple](https://learn.microsoft.com/en-us/intune/intune-service/protect/data-intune-sends-to-apple) | ✅ Dokumenterat |
| **Intune dataflöden till Google** | [Microsoft Learn - Data Intune sends to Google](https://learn.microsoft.com/en-us/intune/intune-service/protect/data-intune-sends-to-google) | ✅ Dokumenterat |
| **Intune datainsamling** | [Microsoft Learn - Data collection in Intune](https://learn.microsoft.com/en-us/intune/intune-service/protect/privacy-data-collect) | ✅ Dokumenterat |
| **Intune datalagring** | [Microsoft Learn - Data storage and processing](https://learn.microsoft.com/en-us/intune/intune-service/protect/privacy-data-store-process) | ✅ Dokumenterat |
| **Azure AD Connect attribut** | [Microsoft Learn - Attributes synchronized](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/reference-connect-sync-attributes-synchronized) | ✅ Dokumenterat |
| **EU Data Boundary** | [Microsoft Privacy - EU Data Boundary](https://learn.microsoft.com/en-us/privacy/eudb/eu-data-boundary-learn) | ✅ Dokumenterat |
| **Anställningslivscykel AD→Entra** | [Microsoft Learn - Entra Connect Sync](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/) | ✅ Dokumenterat |
| **Jamf Pro EU datacenter** | [Jamf Trust Center](https://www.jamf.com/trust-center/) | ✅ Verifierat (Frankfurt) |
| **Jamf Pro API/dataflöden** | [Jamf Pro Administrator Guide](https://docs.jamf.com/jamf-pro/administrator-guide/) | ✅ Dokumenterat |
| **Apple Business Manager** | [Apple Business Manager User Guide](https://support.apple.com/guide/apple-business-manager/) | ✅ Dokumenterat |
| **Apple School Manager** | [Apple School Manager User Guide](https://support.apple.com/guide/apple-school-manager/) | ✅ Dokumenterat |
| **Chrome Enterprise MDM** | [Chrome Enterprise Documentation](https://support.google.com/chrome/a/) | ✅ Dokumenterat |
| **Google Chromebook Management** | [Chromebook Enrollment Guide](https://support.google.com/chrome/a/topic/9028468) | ✅ Dokumenterat |
| **Microsoft Co-management** | [Microsoft Learn - Co-management overview](https://learn.microsoft.com/en-us/mem/configmgr/comanage/overview) | ✅ Dokumenterat |
| **Co-management workloads** | [Microsoft Learn - Switch workloads to Intune](https://learn.microsoft.com/en-us/mem/configmgr/comanage/how-to-switch-workloads) | ✅ Dokumenterat |

### Nästa verifiering
Dokumentet ska verifieras på nytt senast **2026-08-01** eller vid väsentliga ändringar i lagstiftning/tjänster.

---

## Godkännande och signatur

| Roll | Namn | Datum | Signatur |
|------|------|-------|----------|
| IT-arkitekt | | | |
| GDPR-jurist | | | |
| Dataskyddsexpert | | | |
| IT-säkerhetsexpert | | | |
| Dataskyddsombud (DPO) | | | |
| Verksamhetsansvarig SPV | | | |
| Verksamhetsansvarig FOB | | | |

---

## JAMF Pro - Detaljerad dokumentation

*Denna sektion är tillagd i v2.4 baserat på teknisk granskning av MDM-säkerhetsexperter.*

### Jamf Pro Deployment Model

| Aspekt | Konfiguration | Status |
|--------|---------------|--------|
| **Hosting** | Jamf Cloud (EU-region) | ✅ Verifierad |
| **Datacenter** | Frankfurt, Tyskland (AWS eu-central-1) | ✅ EU |
| **Kryptering i vila** | AES-256 | ✅ Verifierad |
| **Kryptering vid överföring** | TLS 1.2+ | ✅ Verifierad |

### Jamf Pro Dataflöden

#### Upstream: Apple DEP → Jamf Pro

| Steg | System | Dataflöde | Personuppgifter |
|------|--------|-----------|-----------------|
| 1 | Apple Reseller | Enhetsserienummer vid inköp registreras i Apple DEP | NEJ |
| 2 | Apple Business/School Manager | Serienummer kopplas till Stockholm stads DEP-konto | NEJ |
| 3 | ABM/ASM | DEP-profil konfigureras och pekar mot Jamf Pro MDM | NEJ |
| 4 | Enhet (första uppstart) | Kontaktar Apple DEP-server → dirigeras till Jamf | NEJ |
| 5 | Jamf Pro | Enrollment med användarkoppling (namn, e-post från AD) | **JA** |

#### Downstream: Jamf Pro → Apple

| Datatyp | Beskrivning | Användning |
|---------|-------------|------------|
| Push-token | MDM push-identifierare | Enhetskommandon via APNs |
| Device-token | Enhetsidentifierare | Enrollering |
| Configuration profiles | Säkerhetspolicyer | Enhetskonfiguration |
| App-kommandon | Installation/borttagning | App-livscykel |

### Jamf Pro Personuppgifter (komplett lista)

| Datakategori | Attribut | Källa | Privacy impact |
|--------------|----------|-------|----------------|
| **Enhetsidentifierare** | Serial number, UDID, MAC, IMEI | Enhet | Låg |
| **Användarkoppling** | username, email, displayName | AD via LDAP | Medel |
| **Enhetsdata** | OS version, model, storage | Enhet | Låg |
| **Roster-data** | person_id, klass, skola, årskurs | ASM (envägssync) | **Hög** |
| **App-inventering** | Installerade appar | Enhet | Medel |
| **Profiler** | Konfigurationsprofiler | Jamf | Låg |

### Jamf Pro Säkerhetsåtgärder

| Åtgärd | Implementation | Status |
|--------|----------------|--------|
| API IP-allowlist | Endast Stockholm stads IP-ranges | ⬜ Att verifiera |
| API rate limiting | Jamf Cloud standard | ✅ Aktiv |
| Audit logging | Alla admin-aktiviteter loggas | ✅ Aktiv |
| Lokaliseringsspårning | **INAKTIVERAD** via policy | ⬜ Att verifiera |
| SIEM-integration | Jamf webhook → SIEM | ⬜ Planerad Q2 2026 |

**Källa:** [Jamf Pro Administrator Guide](https://docs.jamf.com/jamf-pro/administrator-guide/)

---

## Windows Co-Management (Intune + SCCM)

*Denna sektion dokumenterar hur Stockholm stad använder co-management för Windows-enheter i FOB-verksamheten.*

### Arkitekturmodell

Stockholm stad använder **Microsoft Endpoint Manager co-management** för Windows-enheter där arbetsbelastningar fördelas mellan:
- **Microsoft Intune** (moln): Policy compliance, Conditional Access, molnbaserad hantering
- **SCCM/ConfigMgr** (on-prem): Applikationsdeployment, OS-imaging, hårdvaruinventering

```
┌─────────────────────────────────────────────────────────────────┐
│                    CO-MANAGEMENT ARKITEKTUR                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   ┌──────────────┐         ┌──────────────┐                    │
│   │   On-prem    │ Azure   │   Microsoft  │                    │
│   │     AD       │ AD      │    Entra ID  │                    │
│   │              │ Connect │              │                    │
│   └──────┬───────┘ ───────►└──────┬───────┘                    │
│          │                        │                             │
│          ▼                        ▼                             │
│   ┌──────────────┐         ┌──────────────┐                    │
│   │    SCCM      │◄───────►│    Intune    │                    │
│   │ (On-prem)    │  co-mgmt│    (Moln)    │                    │
│   └──────┬───────┘         └──────┬───────┘                    │
│          │                        │                             │
│          └────────┬───────────────┘                             │
│                   ▼                                             │
│          ┌──────────────┐                                       │
│          │   Windows    │                                       │
│          │    Enhet     │                                       │
│          │ (Hybrid Join)│                                       │
│          └──────────────┘                                       │
└─────────────────────────────────────────────────────────────────┘
```

### Workload-fördelning

| Workload | Hanteras av | Motivering | Personuppgifter |
|----------|-------------|------------|-----------------|
| **Compliance policies** | Intune | Molnbaserad real-time compliance | Enhet compliance status |
| **Conditional Access** | Intune + Entra ID | Kräver molnintegration | N/A (autentiseringstjänst) |
| **Windows Update for Business** | Intune | Centraliserad uppdateringshantering | N/A |
| **App deployment (Win32)** | SCCM | Komplex paketdistribution | N/A |
| **OS deployment (OSD)** | SCCM | PXE/Task sequence | N/A |
| **Endpoint protection** | Intune (Defender) | Defender for Endpoint | Säkerhetstelemetri |
| **Hardware inventory** | SCCM | Detaljerad HW-inventering on-prem | Enhetsinformation |
| **Software inventory** | SCCM | Komplett SW-inventering | Applistor |
| **Resource access** | SCCM | Certificate deployment, VPN profiles | N/A |

### Dataflöden vid Co-Management

| Flöde | Riktning | Data | Protokoll |
|-------|----------|------|-----------|
| AD → Entra ID | Envägs | användare, enheter, grupper | Azure AD Connect |
| SCCM → Intune | Tvåvägs | workload status, compliance | CMG/Cloud attach |
| Intune → Enhet | Envägs | policies, compliance checks | MDM protokoll |
| SCCM → Enhet | Envägs | apps, scripts, OSD | SCCM client |
| Enhet → SCCM | Envägs | inventory, status | SCCM client |
| Enhet → Intune | Envägs | compliance attestation | MDM protokoll |

### Personuppgifter vid Co-Management

| Kategori | Data | Källa | Lagras i | Tredjeland |
|----------|------|-------|----------|------------|
| **Enhetsidentifierare** | device ID, serial, MAC | Enhet | SCCM + Intune | NEJ (EU) |
| **Användarkoppling** | UPN, displayName | AD | Entra ID → Intune | NEJ (EU Data Boundary) |
| **Compliance status** | compliant/non-compliant | Intune | Intune | NEJ (EU Data Boundary) |
| **Inventory** | HW/SW-inventering | Enhet | SCCM (on-prem) | NEJ |

### Risker specifika för Co-Management

| Risk | Beskrivning | Sannolikhet | Åtgärd |
|------|-------------|-------------|--------|
| **Sync-konflikt** | Workload status ur synk mellan SCCM/Intune | Medel | Övervakning via CMG dashboard |
| **Policy-överlappning** | Samma policy tillämpas från båda system | Låg | Strikt workload-separation |
| **Compliance-gap** | Enhet rapporterar olika status till SCCM vs Intune | Medel | Unified compliance baseline |

**Källa:** [Microsoft Learn - Co-management](https://learn.microsoft.com/en-us/mem/configmgr/comanage/)

---

## Apple Business Manager vs Apple School Manager

*Denna sektion förtydligar skillnaden mellan ABM (företag/FOB) och ASM (skolor/SPV).*

### Jämförelse ABM och ASM

| Aspekt | Apple Business Manager (ABM) | Apple School Manager (ASM) |
|--------|------------------------------|----------------------------|
| **Målgrupp** | Företag, förvaltningar, bolag | Skolor, utbildningsverksamheter |
| **Användning i Stockholm stad** | FOB (förvaltningar och bolag) | SPV (pedagogisk verksamhet) |
| **Managed Apple ID** | **Begränsad** - endast för specifika admin | **Omfattande** - alla elever och lärare |
| **Roster-data** | NEJ - inga klasslistor | JA - klasser, lärare-elevkoppling, årskurs |
| **SFTP CSV-import** | NEJ | JA (roster-data från SIS) |
| **OIDC Federation** | JA (begränsad) | JA (alla användare) |

### ABM - Apple Business Manager (FOB)

**Ändamål:** Hantering av Apple-enheter för anställda i förvaltningar och bolag.

**Personuppgifter som behandlas:**

| Datatyp | Beskrivning | Personnummer |
|---------|-------------|--------------|
| Enhets-serienummer | Unik enhetsidentifierare | NEJ |
| DEP-profil | MDM-enrolleringskonfiguration | NEJ |
| Managed Apple ID | **Begränsad användning** - endast för specifika admin-funktioner | NEJ |
| VPP-licenser | App-licenstilldelningar (enhet/användare) | NEJ |

**"Managed Apple ID (begränsad)" förklaring:**
I FOB-miljön skapas Managed Apple IDs endast för:
- IT-administratörer som behöver signera konfigurationsprofiler
- Specifika användare som behöver iCloud-funktioner
- Ej massutskick till alla anställda (till skillnad från SPV)

### ASM - Apple School Manager (SPV)

**Ändamål:** Hantering av Apple-enheter och Managed Apple IDs för elever och personal i skolor.

**Personuppgifter som behandlas:**

| Datatyp | Beskrivning | Källa | Personnummer |
|---------|-------------|-------|--------------|
| person_id/student_id | Unik identifierare | IPAK/BER | NEJ |
| namn | Förnamn, mellannamn, efternamn | BER/LISA | NEJ |
| e-postadress | Managed Apple ID-format | AD | NEJ |
| skola (location_id) | Verksamhetsidentifierare | VEDA | NEJ |
| klass/roster | Grupptillhörighet | BER | NEJ |
| årskurs (grade_level) | Utbildningsnivå | BER | NEJ |
| Managed Apple ID | fornamn.efternamn@edu.stockholm.se | Genererat | NEJ |

**Integrationsmetoder ASM:**

| Metod | Protokoll | Data | Användning |
|-------|-----------|------|------------|
| OIDC Federation | OAuth 2.0 | Autentisering | SSO för Managed Apple ID |
| SFTP CSV | SFTP | Roster-data | Klasslistor, lärare-elevkoppling |
| ASM API | REST | Roster sync | Jamf Pro-integration |

**Källa:** [Apple School Manager User Guide](https://support.apple.com/guide/apple-school-manager/)

---

## Google Chromebook-hantering - Separerad analys

*Denna sektion separerar Google Chromebook-hantering (MDM) från Google Workspace for Education (produktivitet).*

### VIKTIGT: Två separata behandlingar

| Tjänst | Typ | Ändamål | DPIA-scope |
|--------|-----|---------|------------|
| **Google Admin Console (Chrome Enterprise)** | MDM/Enhetshantering | Hantera Chromebook-enheter | ✅ **INGÅR** |
| **Google Workspace for Education** | Produktivitet | E-post, dokument, kalender | ⚠️ Separat DPIA rekommenderas |

### Google Admin Console - Chromebook MDM

**Ändamål:** Hantering av Chromebook-enheter för elever i SPV-miljön.

**Detta avsnitt behandlar ENDAST enhetshanteringsfunktioner, inte produktivitetsverktyg som Gmail, Drive, Docs.**

#### Dataflöde för Chromebook-hantering

```
AD → GCDS → Google Admin Console → Chrome Enterprise → Chromebook-enheter
```

| Källa | Destination | Protokoll | Personuppgifter |
|-------|-------------|-----------|-----------------|
| On-prem AD | Google Admin Console | GCDS | namn, e-post, organisationsenhet |
| Google Admin Console | Chromebook-enheter | Chrome Enterprise | enrollment-token, policies |

#### Personuppgifter vid Chromebook-hantering

| Datakategori | Attribut | Källa | Privacy impact |
|--------------|----------|-------|----------------|
| **Enhetsidentifierare** | Serial number, Device ID, MAC | Chromebook | Låg |
| **Användarkoppling** | E-post, namn (via GCDS) | AD | Medel |
| **Policy compliance** | OS-version, säkerhetsstatus | Chrome Enterprise | Låg |
| **Enrollment-status** | Registrerad/Avregistrerad | Google Admin | Låg |
| **Inloggningshistorik** | Tid, datum, användare | Chrome Enterprise | **Hög** |
| **Wi-Fi SSID-historik** | Anslutna nätverk | ChromeOS | **Hög** (lokalisering) |

#### Chromebook-specifika säkerhetspolicyer

| Policy | Rekommendation | Status |
|--------|----------------|--------|
| **Forced re-enrollment** | ENABLED | ⬜ Att verifiera |
| **Developer mode** | BLOCKED | ⬜ Att verifiera |
| **Guest mode** | DISABLED | ⬜ Att verifiera |
| **Chrome Sync** | BEGRÄNSAD för elever <13 år | ⬜ Att verifiera |
| **Extension whitelist** | ENABLED (block by default) | ⬜ Att verifiera |
| **Webbläsarhistorik-loggning** | INAKTIVERAD | ⬜ Att verifiera |

#### Chromebook-specifika risker

| Risk-ID | Beskrivning | Sannolikhet | Konsekvens | Risknivå |
|---------|-------------|-------------|------------|----------|
| **CR1** | Developer mode escape - elev tar bort MDM-kontroll | Medel | Hög | **HÖG** |
| **CR2** | Malicious Chrome extension | Medel | Hög | **HÖG** |
| **CR3** | Chrome Sync profiluppbyggnad (<13 år) | Medel | Medel | **MEDEL** |
| **CR4** | Offline data leakage vid förlust | Låg | Medel | **LÅG** |

#### Åtgärder för Chromebook-risker

| Risk | Åtgärd | Ansvarig | Tidplan |
|------|--------|----------|---------|
| CR1 | Aktivera forced re-enrollment | IT-drift | Q1 2026 |
| CR2 | Implementera extension whitelist | IT-drift | Q1 2026 |
| CR3 | Inaktivera Chrome Sync för elever <13 år | IT-drift | Q1 2026 |
| CR4 | Verifiera device encryption aktiverad | IT-drift | Q1 2026 |

### Google Workspace for Education - EJ enhetshantering

**OBS:** Google Workspace for Education (Gmail, Docs, Drive, Meet, Calendar) är **INTE** enhetshantering och behandlas därför **separat** från Chromebook MDM.

**Produktivitetstjänster i Google Workspace:**
- Gmail (e-post)
- Google Drive (fillagring)
- Google Docs/Sheets/Slides (dokumentredigering)
- Google Meet (videomöten)
- Google Calendar (kalender)
- Google Classroom (lärandehantering)

**Rekommendation:** En separat DPIA bör genomföras för Google Workspace for Education produktivitetstjänster.

**Källa:** [Chrome Enterprise Documentation](https://support.google.com/chrome/a/), [Google Workspace for Education](https://workspace.google.com/intl/sv/industries/education/)

---

## Utökad riskbedömning (v2.4)

*Baserat på red team-analys har följande risker lagts till i riskmatrisen.*

### Kompletterande risker (R8-R12)

| Risk-ID | Beskrivning | Sannolikhet | Konsekvens | Risknivå | Berört system |
|---------|-------------|-------------|------------|----------|---------------|
| R8 | **Insider threat med legitim access** - IT-admin exporterar personnummer från IPAK | Hög | Mycket hög | **KRITISK** | IPAK |
| R9 | **Service account compromise** - GCDS/Azure AD Connect credentials stulna | Medel | Mycket hög | **KRITISK** | GCDS, AAD Connect |
| R10 | **API abuse** - Kompromitterade API-nycklar för Jamf/Intune | Medel | Hög | **HÖG** | Jamf, Intune |
| R11 | **Supply chain compromise** - MDM-leverantör kompromitteras | Låg | Mycket hög | **MEDEL-HÖG** | Jamf Cloud |
| R12 | **Zero-day MDM exploit** - 0-day i Intune/Jamf/Google Admin | Låg-Medel | Mycket hög | **MEDEL-HÖG** | Alla MDM |
| R13 | **Co-management sync-fel** - Inkonsistent workload-status mellan SCCM/Intune | Medel | Medel | **MEDEL** | SCCM, Intune |

### Åtgärder för kompletterande risker

| Risk-ID | Risk | Åtgärd | Status | Tidplan |
|---------|------|--------|--------|---------|
| R8 | Insider threat | SQL audit logging för IPAK med SIEM-integration | ⬜ Planerad | Q1 2026 |
| R8 | Insider threat | DLP för personnummer-export (Microsoft Purview) | ⬜ Planerad | Q2 2026 |
| R9 | Service account | Reducera GCDS till least privilege (ej Super Admin) | ⬜ Planerad | Q1 2026 |
| R9 | Service account | Credential rotation var 90:e dag | ⬜ Planerad | Q1 2026 |
| R10 | API abuse | Jamf/Intune API IP-allowlist | ⬜ Planerad | Q2 2026 |
| R10 | API abuse | Audit log → SIEM-integration | ⬜ Planerad | Q2 2026 |
| R11 | Supply chain | Prenumerera på vendor security bulletins | ⬜ Planerad | Q1 2026 |
| R11 | Supply chain | Vendor breach response playbook | ⬜ Planerad | Q2 2026 |
| R12 | Zero-day | Incident response-plan för MDM-kompromiss | ⬜ Planerad | Q2 2026 |
| R13 | Co-management sync | CMG dashboard-övervakning + alert för sync-avvikelser | ⬜ Planerad | Q1 2026 |

---

*Dokumentet genererat: 2026-02-02*
*Version: 2.5*
*Nästa granskning: 2026-08-01 eller vid väsentlig ändring*
