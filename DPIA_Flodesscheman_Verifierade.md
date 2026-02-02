# Verifierade Personuppgiftsflödesscheman - Stockholm stad MDM

**Version:** 2.2
**Datum:** 2026-02-02
**Baserat på:** DPIA personuppgiftsfloden_enhetsmanagering.md v2.6
**Fokus:** Komplett MDM-miljö för alla enhetstyper
**Status:** Verifierad mot DPIA-dokumentation - Synkroniserad 2026-02-02

**Ändringslogg v2.2:**
- Lagt till Id-Portalen i FOB-diagrammet (BankID, Freja eID+)
- Uppdaterat FOB-flödestabell med Id-Portalen (rad 5)
- Synkroniserat med källdokument v2.6 (Ivanti/Citrix borttagna)

### Enhetstyper och MDM-system

| Enhetstyp | MDM-system | Målgrupp |
|-----------|------------|----------|
| **Chromebook** | Google Admin Console | SPV (elever/personal) |
| **Android** | Microsoft Intune | SPV + FOB |
| **Windows** | Microsoft Intune + SCCM | SPV + FOB |
| **Apple (iPad/Mac)** | Jamf Pro + ASM | SPV |
| **Apple (företag)** | Intune + ABM | FOB |

---

## Verifierade personuppgifter per system

### Enligt DPIA-dokumentet (radnummer 614-688)

| System | Dokumenterade personuppgifter | Enhetstyp | Personnummer |
|--------|------------------------------|-----------|--------------|
| **BER** | elev-ID, personnummer, namn, klass, skola, årskurs | - | JA |
| **LISA** | personal-ID, personnummer, namn, anställningsform, org | - | JA |
| **VEDA** | verksamhets-ID, organisationsstruktur, kostnadsställen | - | NEJ (inga PU) |
| **IPAK** | UID, aggregerade personuppgifter från BER/LISA/VEDA | - | JA (stannar) |
| **On-prem AD** | sAMAccountName, UPN, displayName, mail, memberOf, department, employeeId, accountEnabled | - | NEJ |
| **Entra ID** | objectId, UPN, displayName, mail, deviceId, grupper, MFA, employeeId, employeeHireDate, accountEnabled | - | NEJ |
| **Microsoft Intune** | UPN, namn, e-post, grupper + device ID, serienummer, IMEI, MAC | Android, Windows | NEJ |
| **Jamf Pro** | användarnamn, e-post, grupper + device ID, serienummer, UDID, modell | Apple (iPad/Mac) | NEJ |
| **SCCM** | användarnamn, domän + hostname, IP, MAC, hårdvaruinfo | Windows | NEJ |
| **Google Admin** | e-post, organisationsenhet + device ID, serienummer, MAC | Chromebook | NEJ |
| **SDS** | roster, klasser, lärare-elevkoppling | - | NEJ |
| **Apple School Manager** | person_id, namn, e-post, skola, klass, årskurs, Managed Apple ID | Apple (SPV) | NEJ |
| **Apple Business Manager** | enhets-serienummer, Managed Apple ID (begränsad) | Apple (FOB) | NEJ |
| **Google Workspace** | användarnamn, e-post, dokument, kalenderdata | - | NEJ |
| **Microsoft 365** | namn, e-post, dokument, Teams-data, kalenderdata | - | NEJ |

---

## 1. SPV - Stadens Pedagogiska Verksamhet

### 1.1 Komplett flödesschema med verifierade personuppgifter

```mermaid
flowchart TD
    subgraph KALLSYSTEM["KALLSYSTEM - On-prem EU"]
        BER["BER - Barn- och elevregistret
        ─────────────────────
        elev-ID
        personnummer
        namn (för/mellan/efter)
        klass
        skola
        årskurs
        ─────────────────────
        PERSONNUMMER: JA"]

        LISA["LISA - HR-system
        ─────────────────────
        personal-ID
        personnummer
        namn
        anställningsform
        organisationstillhörighet
        ─────────────────────
        PERSONNUMMER: JA"]

        VEDA["VEDA - Verksamhetsdatabasen
        ─────────────────────
        verksamhets-ID
        organisationsstruktur
        kostnadsställe
        ─────────────────────
        INGA PERSONUPPGIFTER"]
    end

    subgraph AGGREGERING["PRIVACY HOTSPOT"]
        IPAK["IPAK - Aggregering
        ─────────────────────
        UID (genererad)
        aggregerade PU från källor
        ─────────────────────
        PERSONNUMMER STANNAR HÄR
        AES-256, RBAC, MFA"]
    end

    subgraph IDENTITET["IDENTITETSTJANSTER"]
        AD["On-prem Active Directory
        ─────────────────────
        sAMAccountName
        userPrincipalName (UPN)
        displayName
        mail
        memberOf (grupper)
        department
        employeeId
        accountEnabled
        ─────────────────────
        PERSONNUMMER: NEJ"]

        ENTRA["Microsoft Entra ID
        ─────────────────────
        objectId
        UPN
        displayName
        mail
        deviceId
        grupper
        MFA-status
        employeeId
        employeeHireDate
        accountEnabled
        ─────────────────────
        EU Data Boundary
        PERSONNUMMER: NEJ"]
    end

    subgraph MDM_SYSTEM["MDM-SYSTEM - Enhetshantering"]
        INTUNE["Microsoft Intune
        ─────────────────────
        ANVÄNDARDATA:
        UPN, namn, e-post, grupper

        ENHETSDATA:
        device ID, serienummer
        IMEI, MAC
        ─────────────────────
        Android + Windows
        EU Data Boundary
        PERSONNUMMER: NEJ"]

        JAMF["Jamf Pro
        ─────────────────────
        ANVÄNDARDATA:
        användarnamn, e-post, grupper

        ENHETSDATA:
        device ID, serienummer
        UDID, modell
        ─────────────────────
        Apple (iPad/Mac)
        EU Datacenter
        PERSONNUMMER: NEJ"]

        SCCM["SCCM (On-prem)
        ─────────────────────
        ANVÄNDARDATA:
        användarnamn, domän

        ENHETSDATA:
        hostname, IP
        MAC, hårdvaruinfo
        ─────────────────────
        Windows
        On-prem EU
        PERSONNUMMER: NEJ"]

        SDS["School Data Sync
        ─────────────────────
        roster
        klasser
        lärare-elevkoppling
        ─────────────────────
        EU
        PERSONNUMMER: NEJ"]

        GOOGLEADMIN["Google Admin Console
        ─────────────────────
        ANVÄNDARDATA:
        e-post, organisationsenhet

        ENHETSDATA:
        device ID, serienummer, MAC
        ─────────────────────
        Chromebook
        EU Data Residency
        PERSONNUMMER: NEJ"]
    end

    subgraph EXTERNA_EU["EXTERNA TJANSTER - EU"]
        GOOGLE["Google Workspace for Education
        ─────────────────────
        användarnamn
        e-post
        dokument
        kalenderdata
        ─────────────────────
        EU Data Residency
        PERSONNUMMER: NEJ"]

        M365["Microsoft 365
        ─────────────────────
        namn
        e-post
        dokument
        Teams-data
        kalenderdata
        ─────────────────────
        EU Data Boundary
        PERSONNUMMER: NEJ"]
    end

    subgraph TREDJELAND["TREDJELAND - USA"]
        ASM["Apple School Manager
        ─────────────────────
        person_id
        namn (för/mellan/efter)
        e-post
        skola
        klass
        årskurs
        Managed Apple ID
        ─────────────────────
        USA - SCC + CBPR
        PERSONNUMMER: NEJ"]

        APNS["Apple Push (APNs)
        ─────────────────────
        push-token
        device-token
        ─────────────────────
        USA - SCC + CBPR
        Endast teknisk data"]
    end

    %% Flöden från källsystem
    BER -->|"SQL/API
    elev-ID, pnr, namn,
    klass, skola, årskurs"| IPAK

    LISA -->|"SQL/API
    personal-ID, pnr, namn,
    anställning, org"| IPAK

    VEDA -->|"SQL/API
    verksamhets-ID, org-struktur
    (inga PU)"| IPAK

    %% IPAK till AD - UTAN personnummer
    IPAK -->|"LDAP/API
    UID, namn, e-post,
    gruppmedlemskap
    ───────────────
    EJ PERSONNUMMER"| AD

    %% AD till Entra ID
    AD -->|"Azure AD Connect
    ~70 attribut:
    UPN, displayName, mail,
    memberOf, department,
    employeeId, accountEnabled"| ENTRA

    %% AD till Google (GCDS för Chromebook)
    AD -->|"GCDS
    namn, e-post, alias,
    department, title"| GOOGLE

    %% AD till SCCM (Windows on-prem)
    AD -->|"AD-integration
    användarkonton, grupper"| SCCM

    %% Entra ID-flöden
    ENTRA -->|"MS Graph
    användare, grupper"| INTUNE

    ENTRA -->|"OIDC Federation
    objectId, UPN,
    givenName, surname"| ASM

    ENTRA -->|"Licenstilldelning"| M365

    ENTRA -->|"SDS API
    roster, klasser"| SDS

    %% AD/SIS till ASM (separat SFTP)
    AD -->|"SFTP (CSV)
    roster-data, klasslistor"| ASM

    %% MDM-flöden
    INTUNE -->|"APNs Protocol
    push-token"| APNS

    ASM -->|"ASM API
    roster, klassinfo"| JAMF

    SDS -->|"Teams klasser"| M365

    GOOGLE --> GOOGLEADMIN

    %% Styling
    classDef kalla fill:#c8e6c9,stroke:#2e7d32,stroke-width:2px
    classDef hotspot fill:#ffcdd2,stroke:#c62828,stroke-width:3px
    classDef ident fill:#bbdefb,stroke:#1565c0,stroke-width:2px
    classDef mdm fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
    classDef eu fill:#e8f5e9,stroke:#388e3c,stroke-width:2px
    classDef usa fill:#ffebee,stroke:#c62828,stroke-width:3px

    class BER,LISA,VEDA kalla
    class IPAK hotspot
    class AD,ENTRA ident
    class INTUNE,JAMF,SCCM,SDS,GOOGLEADMIN mdm
    class GOOGLE,M365 eu
    class ASM,APNS usa
```

### 1.2 SPV - Detaljerad flödestabell (verifierad)

| Nr | Källa | Destination | Exakta personuppgifter (från DPIA) | Protokoll | Enhetstyp | Pnr |
|----|-------|-------------|-----------------------------------|-----------|-----------|-----|
| 1 | BER | IPAK | elev-ID, personnummer, namn, klass, skola, årskurs | SQL/API | - | JA |
| 2 | LISA | IPAK | personal-ID, personnummer, namn, anställningsform, org | SQL/API | - | JA |
| 3 | VEDA | IPAK | verksamhets-ID, organisationsstruktur, kostnadsställe | SQL/API | - | - |
| 4 | IPAK | AD | UID, namn, e-post, gruppmedlemskap | LDAP/API | - | **NEJ** |
| 5 | AD | Entra ID | sAMAccountName, UPN, displayName, mail, memberOf, department, employeeId (~70 attr) | Azure AD Connect | - | NEJ |
| 6 | AD | Google Workspace | namn, e-post, alias, department, title | GCDS | Chromebook | NEJ |
| 7 | AD | SCCM | användarkonton, grupper | AD-integration | Windows | NEJ |
| 8 | AD/SIS | ASM | roster-data, klasslistor (person_id, namn, e-post, skola, klass, årskurs) | SFTP (CSV) | Apple | NEJ |
| 9 | Entra ID | ASM | objectId, UPN, givenName, surname | OIDC | Apple | NEJ |
| 10 | Entra ID | Intune | UPN, namn, e-post, grupper | MS Graph | Android, Windows | NEJ |
| 11 | Entra ID | SDS | roster, klasser, lärare-elevkopplingar | SDS API | - | NEJ |
| 12 | Entra ID | M365 | namn, e-post (via licenstilldelning) | Intern | - | NEJ |
| 13 | Google Workspace | Google Admin | användardata, organisationsenhet | Intern | Chromebook | NEJ |
| 14 | Intune | APNs | push-token, device-token | APNs Protocol | Android | NEJ |
| 15 | ASM | Jamf Pro | roster-data, klassinfo | ASM API | Apple | NEJ |
| 16 | SDS | M365/Teams | Teams klasser, assignments | Intern | - | NEJ |

---

## 2. FOB - Förvaltningar och Bolag

### 2.1 Komplett flödesschema med verifierade personuppgifter

```mermaid
flowchart TD
    subgraph KALLSYSTEM_FOB["KALLSYSTEM - On-prem EU"]
        LISA_FOB["LISA - HR-system
        ─────────────────────
        personal-ID
        personnummer
        namn
        anställningsform
        förvaltning/bolag
        organisationstillhörighet
        ─────────────────────
        PERSONNUMMER: JA"]

        VEDA_FOB["VEDA - Verksamhetsdatabasen
        ─────────────────────
        verksamhets-ID
        organisationsstruktur
        kostnadsställe
        organisationsnummer
        IT-leveransadress
        ─────────────────────
        INGA PERSONUPPGIFTER"]
    end

    subgraph AGGREGERING_FOB["PRIVACY HOTSPOT"]
        IPAK_FOB["IPAK - Aggregering
        ─────────────────────
        UID (genererad)
        aggregerade PU från källor
        ─────────────────────
        PERSONNUMMER STANNAR HÄR
        AES-256, RBAC, MFA"]
    end

    subgraph IDENTITET_FOB["IDENTITETSTJANSTER"]
        AD_FOB["On-prem Active Directory
        ─────────────────────
        sAMAccountName
        userPrincipalName (UPN)
        displayName
        mail
        memberOf (grupper)
        department
        employeeId
        accountEnabled
        ─────────────────────
        PERSONNUMMER: NEJ"]

        ENTRA_FOB["Microsoft Entra ID
        ─────────────────────
        objectId
        UPN
        displayName
        mail
        grupper
        MFA-status
        ─────────────────────
        EU Data Boundary
        PERSONNUMMER: NEJ"]

        IDPORTALEN["Id-Portalen
        ─────────────────────
        Federationsplattform
        BankID-integration
        Freja eID+
        SSO-tokens
        ─────────────────────
        On-prem EU
        INGEN LAGRING AV PU"]
    end

    subgraph MDM_FOB["MDM-SYSTEM - Enhetshantering"]
        INTUNE_FOB["Microsoft Intune
        ─────────────────────
        ANVÄNDARDATA:
        UPN, namn, e-post, grupper

        ENHETSDATA:
        device ID, serienummer
        IMEI, MAC
        ─────────────────────
        Android + Windows
        EU Data Boundary
        PERSONNUMMER: NEJ"]

        SCCM_FOB["SCCM (On-prem)
        ─────────────────────
        ANVÄNDARDATA:
        användarnamn, domän

        ENHETSDATA:
        hostname, IP
        MAC, hårdvaruinfo
        ─────────────────────
        Windows
        On-prem EU
        PERSONNUMMER: NEJ"]
    end

    subgraph M365_FOB["MICROSOFT 365 - EU"]
        M365_FOB2["Microsoft 365
        ─────────────────────
        namn
        e-post
        dokument
        Teams-data
        kalenderdata
        ─────────────────────
        EU Data Boundary
        PERSONNUMMER: NEJ"]
    end

    subgraph TREDJELAND_FOB["TREDJELAND - USA"]
        ABM["Apple Business Manager
        ─────────────────────
        enhets-serienummer
        Managed Apple ID
        (begränsad PU)
        ─────────────────────
        Apple-enheter
        USA - SCC + CBPR
        PERSONNUMMER: NEJ"]

        APNS_FOB["Apple Push (APNs)
        ─────────────────────
        push-token
        device-token
        ─────────────────────
        USA - SCC + CBPR
        Endast teknisk data"]
    end

    %% Flöden från källsystem
    LISA_FOB -->|"SQL/API
    personal-ID, pnr, namn,
    anställning, förvaltning"| IPAK_FOB

    VEDA_FOB -->|"SQL/API
    verksamhets-ID, org-struktur
    (inga PU)"| IPAK_FOB

    %% IPAK till AD - UTAN personnummer
    IPAK_FOB -->|"LDAP/API
    UID, namn, e-post,
    gruppmedlemskap
    ───────────────
    EJ PERSONNUMMER"| AD_FOB

    %% AD till Entra ID
    AD_FOB -->|"Azure AD Connect
    UPN, displayName, mail,
    memberOf, department"| ENTRA_FOB

    %% AD till Id-Portalen (Federation/SSO)
    AD_FOB -->|"Federation/SSO
    BankID, Freja eID+"| IDPORTALEN

    %% AD till SCCM (Windows on-prem)
    AD_FOB -->|"AD-integration
    användarkonton, grupper"| SCCM_FOB

    %% Entra ID-flöden
    ENTRA_FOB -->|"MS Graph
    användare, grupper"| INTUNE_FOB

    ENTRA_FOB -->|"Licenstilldelning"| M365_FOB2

    %% MDM till Apple
    INTUNE_FOB -->|"DEP API
    enhets-serienummer"| ABM

    INTUNE_FOB -->|"APNs Protocol
    push-token"| APNS_FOB

    %% Styling
    classDef kalla fill:#c8e6c9,stroke:#2e7d32,stroke-width:2px
    classDef hotspot fill:#ffcdd2,stroke:#c62828,stroke-width:3px
    classDef ident fill:#bbdefb,stroke:#1565c0,stroke-width:2px
    classDef mdm fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
    classDef eu fill:#e8f5e9,stroke:#388e3c,stroke-width:2px
    classDef usa fill:#ffebee,stroke:#c62828,stroke-width:3px

    class LISA_FOB,VEDA_FOB kalla
    class IPAK_FOB hotspot
    class AD_FOB,ENTRA_FOB,IDPORTALEN ident
    class INTUNE_FOB,SCCM_FOB mdm
    class M365_FOB2 eu
    class ABM,APNS_FOB usa
```

### 2.2 FOB - Detaljerad flödestabell (verifierad)

| Nr | Källa | Destination | Exakta personuppgifter (från DPIA) | Protokoll | Enhetstyp | Pnr |
|----|-------|-------------|-----------------------------------|-----------|-----------|-----|
| 1 | LISA | IPAK | personal-ID, personnummer, namn, anställningsform, förvaltning/bolag | SQL/API | - | JA |
| 2 | VEDA | IPAK | verksamhets-ID, organisationsstruktur, kostnadsställe | SQL/API | - | - |
| 3 | IPAK | AD | UID, namn, e-post, gruppmedlemskap | LDAP/API | - | **NEJ** |
| 4 | AD | Entra ID | UPN, displayName, mail, memberOf, department | Azure AD Connect | - | NEJ |
| 5 | AD | Id-Portalen | SSO-tokens (inga PU lagras) | Federation/SSO | - | NEJ |
| 6 | AD | SCCM | användarkonton, grupper | AD-integration | Windows | NEJ |
| 7 | Entra ID | Intune | UPN, namn, e-post, grupper | MS Graph | Android, Windows | NEJ |
| 8 | Entra ID | M365 | namn, e-post (via licenstilldelning) | Intern | - | NEJ |
| 9 | Intune | ABM | enhets-serienummer (inga personuppgifter) | DEP API | Apple | NEJ |
| 10 | Intune | APNs | push-token, device-token | APNs Protocol | Apple, Android | NEJ |

---

## 3. Personnummerspärr - Kritisk kontrollpunkt

```mermaid
flowchart LR
    subgraph INNAN["INNAN IPAK"]
        BER2["BER: personnummer JA"]
        LISA2["LISA: personnummer JA"]
    end

    subgraph IPAK2["IPAK - SPARR"]
        SPARR["PERSONNUMMER
        STANNAR HÄR
        ─────────────────
        Teknisk spärr
        Synkas EJ vidare"]
    end

    subgraph EFTER["EFTER IPAK - Alla system"]
        AD2["AD: personnummer NEJ"]
        ENTRA2["Entra ID: NEJ"]
        INTUNE2["Intune: NEJ
        (Android/Windows)"]
        JAMF2["Jamf Pro: NEJ
        (Apple)"]
        SCCM2["SCCM: NEJ
        (Windows)"]
        SDS2["SDS: NEJ"]
        GOOGLE2["Google Admin: NEJ
        (Chromebook)"]
        ASM2["ASM: NEJ
        (Apple SPV)"]
        ABM2["ABM: NEJ
        (Apple FOB)"]
    end

    BER2 --> SPARR
    LISA2 --> SPARR
    SPARR -->|"UID, namn, e-post
    EJ personnummer"| AD2
    AD2 --> ENTRA2
    ENTRA2 --> INTUNE2
    ENTRA2 --> ASM2
    ASM2 --> JAMF2
    AD2 --> SCCM2
    AD2 --> GOOGLE2
    ENTRA2 --> SDS2
    INTUNE2 --> ABM2

    classDef pnr fill:#ffcdd2,stroke:#c62828,stroke-width:3px
    classDef safe fill:#c8e6c9,stroke:#2e7d32,stroke-width:2px
    classDef sparr fill:#fff59d,stroke:#f9a825,stroke-width:3px
    classDef mdm fill:#fff3e0,stroke:#ef6c00,stroke-width:2px

    class BER2,LISA2 pnr
    class SPARR sparr
    class AD2,ENTRA2 safe
    class INTUNE2,JAMF2,SCCM2,SDS2,GOOGLE2,ASM2,ABM2 mdm
```

---

## 4. Barndata till USA (SPV) - Högriskflöde

```mermaid
flowchart TD
    subgraph EU["EU - KÄLLDATA"]
        BER3["BER
        ─────────────────
        elev-ID
        namn
        klass
        skola
        årskurs"]

        IPAK3["IPAK"]
        AD3["AD"]
        ENTRA3["Entra ID"]
    end

    subgraph USA["USA - Apple School Manager"]
        ASM3["ASM lagrar:
        ─────────────────
        person_id
        namn (för/mellan/efter)
        e-post
        skola
        klass
        årskurs
        Managed Apple ID
        ─────────────────
        Juridisk grund: SCC + CBPR
        Ej DPF-certifierad"]
    end

    BER3 -->|"pnr stannar"| IPAK3
    IPAK3 -->|"EJ pnr"| AD3
    AD3 --> ENTRA3

    AD3 -->|"SFTP (CSV)
    roster-data"| ASM3

    ENTRA3 -->|"OIDC
    objectId, UPN, namn"| ASM3

    classDef eu fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    classDef risk fill:#ffcdd2,stroke:#c62828,stroke-width:3px

    class BER3,IPAK3,AD3,ENTRA3 eu
    class ASM3 risk
```

**Risk:** Kombination av namn + skola + klass + årskurs kan identifiera enskilda barn.

**Skyddsåtgärder:**
- AES-256 kryptering hos Apple
- SCC + CBPR som juridisk grund
- TIA genomförd och godkänd
- Personnummer överförs ALDRIG

---

## 5. Sammanfattning - Verifierade personuppgifter

### SPV-flöde (elever + personal) - Alla enhetstyper

| Steg | System | Personuppgifter | Enhetstyp | Pnr |
|------|--------|-----------------|-----------|-----|
| 1 | BER → IPAK | elev-ID, personnummer, namn, klass, skola, årskurs | - | JA |
| 2 | LISA → IPAK | personal-ID, personnummer, namn, anställningsform, org | - | JA |
| 3 | IPAK → AD | UID, namn, e-post, gruppmedlemskap | - | **NEJ** |
| 4 | AD → Entra ID | ~70 attribut (UPN, displayName, mail, etc.) | - | NEJ |
| 5 | AD → Google Workspace | namn, e-post, alias, department (GCDS) | - | NEJ |
| 6 | Google → Google Admin | användardata, device ID, serienummer | Chromebook | NEJ |
| 7 | Entra ID → Intune | UPN, namn, e-post, grupper, device ID | Android, Windows | NEJ |
| 8 | AD → SCCM | användarkonton, hostname, IP, MAC | Windows | NEJ |
| 9 | Entra ID → SDS | roster, klasser, lärare-elevkoppling | - | NEJ |
| 10 | SDS → M365/Teams | Teams-klasser, assignments | - | NEJ |
| 11 | AD/Entra → ASM | person_id, namn, e-post, skola, klass, årskurs | - | NEJ |
| 12 | ASM → Jamf Pro | roster-data, klassinfo, device ID | Apple (iPad/Mac) | NEJ |
| 13 | Intune → APNs | push-token, device-token | Android | NEJ |
| 14 | Jamf → APNs | push-token, device-token | Apple | NEJ |

### FOB-flöde (endast personal) - Alla enhetstyper

| Steg | System | Personuppgifter | Enhetstyp | Pnr |
|------|--------|-----------------|-----------|-----|
| 1 | LISA → IPAK | personal-ID, personnummer, namn, anställningsform, förvaltning | - | JA |
| 2 | IPAK → AD | UID, namn, e-post, gruppmedlemskap | - | **NEJ** |
| 3 | AD → Entra ID | UPN, displayName, mail, memberOf, department | - | NEJ |
| 4 | Entra ID → Intune | UPN, namn, e-post, grupper, device ID | Android, Windows | NEJ |
| 5 | AD → SCCM | användarkonton, hostname, IP, MAC | Windows | NEJ |
| 6 | Entra ID → M365 | namn, e-post (licenstilldelning) | - | NEJ |
| 7 | Intune → ABM | enhets-serienummer (DEP-registrering) | Apple | NEJ |
| 8 | Intune → APNs | push-token, device-token | Apple, Android | NEJ |

---

## 6. Källor

Alla personuppgifter i detta dokument är verifierade mot:

- **DPIA-dokument:** `personuppgiftsfloden_enhetsmanagering.md` v2.3
- **Avsnitt:** "Personuppgifter per system" (rad 614-688)
- **Avsnitt:** "Azure AD Connect - Synkroniserade attribut" (rad 633-667)
- **Avsnitt:** "Synkroniseringsriktningar SPV" (rad 175-189)
- **Avsnitt:** "Synkroniseringsriktningar FOB" (rad 258-268)

---

*Dokument genererat: 2026-02-01*
*Uppdaterad: 2026-02-02 - Version 2.2 - Synkroniserad med källdokument v2.6*
*MDM-system: Google Admin (Chromebook), Intune (Android/Windows/Apple FOB), Jamf Pro (Apple SPV), SCCM (Windows), SDS (roster), ASM (Apple SPV), ABM (Apple FOB)*
*Identitetstjänster: AD, Entra ID, Id-Portalen (FOB)*
*Verifierad av: Mermaid-arkitekt baserat på DPIA-dokumentation*
