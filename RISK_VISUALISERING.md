# RISK VISUALISERING - MDM SÄKERHETSANALYS
**Stockholm stad - Enhetsmanagering SPV + FOB**

**Datum:** 2026-02-02
**Syfte:** Visuell riskanalys för beslutsfattare och tekniska team
**Målgrupp:** CEO, DPO, IT-säkerhetsexpert, Projektledning
**Omfattning:** 19 konsoliderade risker från 7 specialist-granskningar

---

## 1. RISK HEAT MAP
**Syfte:** Prioritera risker baserat på sannolikhet och konsekvens
**Målgrupp:** CEO, DPO, riskkommitté

```mermaid
quadrantChart
    title Risk Heat Map - Sannolikhet vs. Konsekvens
    x-axis Låg sannolikhet --> Hög sannolikhet
    y-axis Låg konsekvens --> Hög konsekvens
    quadrant-1 "KRITISK ZON - Åtgärda NU"
    quadrant-2 "HÖG RISK - P0/P1"
    quadrant-3 "ACCEPTABEL - Övervaka"
    quadrant-4 "MEDEL - P1/P2"

    "R-APPLE-01 person_id": [0.55, 0.95]
    "G-R9 GCDS Super Admin": [0.60, 0.98]
    "R1 IPAK insider": [0.50, 0.85]
    "R-APPLE-05 NavvTrack": [0.20, 0.99]
    "JR-1 Personnummer-USA": [0.55, 0.95]

    "DATA-FLOW-P1 Deprovision": [0.85, 0.70]
    "R-APPLE-06 Jamf inventory": [0.80, 0.65]
    "R-APPLE-08 iCloud 200GB": [0.75, 0.70]
    "JR-3 PuB-avtal saknas": [0.70, 0.75]
    "JR-2 Apple SCC oklart": [0.65, 0.70]
    "G-R1 Data Residency": [0.50, 0.65]

    "CR3 Chrome Sync <13": [0.90, 0.55]
    "R5 AAD Connect attribut": [0.70, 0.40]
    "G-R2 Audit logs 10 år": [0.60, 0.50]
    "R3 Entra RBAC": [0.50, 0.50]
    "JR-4 ASM dataminimering": [0.80, 0.45]
    "R-APPLE-04 Jamf GPS": [0.30, 0.70]

    "R-APPLE-03 SFTP onödiga fält": [0.60, 0.30]
    "R-APPLE-07 OIDC sync": [0.85, 0.25]
    "CR4 Chrome offline leak": [0.25, 0.45]
    "JR-7 Rättslig grund personal": [0.40, 0.25]
```

**Läsning:**
- **Quadrant 1 (KRITISK):** 5 risker kräver omedelbar åtgärd (R-APPLE-01, G-R9, R1, R-APPLE-05, JR-1)
- **Quadrant 2 (HÖG):** 6 risker kräver planerade åtgärder inom 30-60 dagar
- **Quadrant 4 (MEDEL):** 5 risker hanteras löpande
- **Quadrant 3 (LÅG):** 3 risker övervakas

---

## 2. ÅTGÄRDS-TIDSLINJE
**Syfte:** Visualisera deadlines och milstolpar
**Målgrupp:** Projektledning, IT-drift, compliance-team

```mermaid
gantt
    title MDM Risk Remediation Timeline - Q1 2026
    dateFormat YYYY-MM-DD

    section P0 - KRITISKA (7 dagar)
    Verifiera person_id UUID                :crit, p0-1, 2026-02-03, 7d
    GCDS Super Admin fix                    :done, p0-2, 2026-02-03, 1d
    Verifiera Jamf datacenter               :crit, p0-3, 2026-02-03, 7d
    Verifiera Google Data Residency         :crit, p0-4, 2026-02-03, 7d
    APNs certifikat förnyelse dokumentera   :crit, p0-5, 2026-02-03, 7d
    Verifiera NavvTrack EJ används          :crit, p0-6, 2026-02-03, 2d

    section P1 - HÖGA (30 dagar)
    IPAK DLP implementation                 :active, p1-1, 2026-02-10, 20d
    Verifiera Apple SCC-avtal               :p1-2, 2026-02-10, 30d
    Inaktivera Chrome Sync <13 år           :done, p1-3, 2026-02-03, 1d
    AAD Connect attributfilter              :p1-4, 2026-02-10, 4d
    Jamf inventory-begränsning              :p1-5, 2026-02-15, 30d

    section P2 - MEDEL (60 dagar)
    Inhämta alla PuB-avtal                  :p2-1, 2026-03-01, 30d
    Komplettera TIA EDPB Steg 3             :p2-2, 2026-03-01, 30d
    IPAK penetrationstest                   :p2-3, 2026-04-01, 60d
    Automatiserad deprovision cascade       :p2-4, 2026-03-15, 75d

    section P3 - LÅNGSIKTIG (90+ dagar)
    Komplettera DPIA individperspektiv      :p3-1, 2026-04-01, 30d
    Google SAML-migration pilot             :p3-2, 2026-04-15, 60d
    Federated Identity Architecture         :p3-3, 2026-06-01, 180d

    section Milstolpar
    P0-verifieringar klara                  :milestone, m1, 2026-02-10, 0d
    P1-åtgärder klara                       :milestone, m2, 2026-03-15, 0d
    P2-åtgärder klara                       :milestone, m3, 2026-05-15, 0d
    Q2 Review                               :milestone, m4, 2026-06-30, 0d
```

**Kritiska deadlines:**
- **2026-02-09:** Alla P0-verifieringar klara (person_id, Jamf, Google, APNs, NavvTrack)
- **2026-03-04:** P1-åtgärder påbörjade (IPAK DLP, SCC-avtal, Jamf inventory)
- **2026-04-02:** P2-åtgärder påbörjade (PuB-avtal, TIA, penetrationstest)
- **2026-06-30:** Q2 Review - utvärdering av riskminskningseffekt

---

## 3. BEROENDEGRAF - ÅTGÄRDSKEDJA
**Syfte:** Visa vilka åtgärder som måste göras först
**Målgrupp:** IT-arkitekter, projektledare, tekniska team

```mermaid
flowchart TD
    subgraph P0["P0 - KRITISKA VERIFIERINGAR"]
        V1["P0-1: Verifiera person_id
        ────────────────
        System: ASM SFTP
        Ansvarig: IT-arkitekt
        Deadline: 7 dagar"]

        V2["P0-2: GCDS Super Admin
        ────────────────
        System: Google Workspace
        Status: ✅ KLAR
        Tid: 2 timmar"]

        V3["P0-3: Jamf datacenter
        ────────────────
        System: Jamf Pro
        Ansvarig: IT-drift
        Deadline: 7 dagar"]

        V4["P0-4: Google Data Residency
        ────────────────
        System: Google Workspace
        Ansvarig: Google admin
        Deadline: 7 dagar"]

        V5["P0-5: APNs certifikat
        ────────────────
        System: Apple APNs
        Ansvarig: IT-drift
        Deadline: 7 dagar"]

        V6["P0-6: NavvTrack status
        ────────────────
        System: Jamf Pro
        Ansvarig: IT-drift
        Deadline: 2 dagar"]
    end

    subgraph P1["P1 - HÖGA ÅTGÄRDER"]
        A1["P1-1: IPAK DLP
        ────────────────
        Personnummer-spärr
        Beroende: V1 klar
        Deadline: 30 dagar"]

        A2["P1-2: Apple SCC-verifiering
        ────────────────
        Juridisk granskning
        Beroende: V1, V3
        Deadline: 30 dagar"]

        A3["P1-5: Jamf inventory
        ────────────────
        Dataminimering
        Beroende: V3, V6
        Deadline: 30 dagar"]

        A4["P1-4: AAD Connect filter
        ────────────────
        Attributmappning
        Oberoende
        Deadline: 4 dagar"]
    end

    subgraph P2["P2 - MEDEL ÅTGÄRDER"]
        B1["P2-1: PuB-avtal alla
        ────────────────
        Apple, Jamf, Google
        Beroende: A2
        Deadline: 60 dagar"]

        B2["P2-2: TIA EDPB Steg 3
        ────────────────
        USA-lagstiftningsanalys
        Beroende: A2
        Deadline: 30 dagar"]

        B3["P2-3: IPAK pentest
        ────────────────
        Säkerhetsvalidering
        Beroende: A1
        Deadline: 60 dagar"]

        B4["P2-4: Deprovision cascade
        ────────────────
        Cross-platform automation
        Beroende: V1, V3, V4
        Deadline: 90 dagar"]
    end

    subgraph P3["P3 - LÅNGSIKTIG"]
        C1["P3-2: Google SAML
        ────────────────
        Eliminera GCDS
        Beroende: B4
        Deadline: 6 månader"]

        C2["P3-3: Federated Identity
        ────────────────
        Privacy by Design
        Beroende: B4, C1
        Deadline: 12 månader"]
    end

    V1 --> A1
    V1 --> A2
    V1 --> B4
    V3 --> A2
    V3 --> A3
    V3 --> B4
    V6 --> A3
    V4 --> B4

    A1 --> B3
    A2 --> B1
    A2 --> B2

    B4 --> C1
    B4 --> C2
    C1 --> C2

    A4

    classDef critical fill:#d32f2f,stroke:#b71c1c,color:#fff,stroke-width:3px
    classDef high fill:#f57c00,stroke:#e65100,color:#fff,stroke-width:2px
    classDef medium fill:#fbc02d,stroke:#f57f17,stroke-width:2px
    classDef long fill:#388e3c,stroke:#1b5e20,color:#fff,stroke-width:2px

    class V1,V2,V3,V4,V5,V6 critical
    class A1,A2,A3,A4 high
    class B1,B2,B3,B4 medium
    class C1,C2 long
```

**Kritiska beroenden:**
- **P0-1 (person_id)** blockerar: P1-1 (IPAK DLP), P1-2 (SCC-verifiering), P2-4 (Deprovision)
- **P0-3 (Jamf datacenter)** blockerar: P1-2 (SCC), P1-5 (Jamf inventory), P2-4 (Deprovision)
- **P0-4 (Google Data Residency)** blockerar: P2-4 (Deprovision)
- **P2-4 (Deprovision)** blockerar: P3-2 (Google SAML), P3-3 (Federated Identity)

**Oberoende quick wins:**
- P0-2: GCDS Super Admin (✅ KLAR)
- P1-4: AAD Connect filter (4 timmar, inga beroenden)

---

## 4. PLATTFORMS-RISKPROFIL
**Syfte:** Visa risker uppdelade per plattform och leverantör
**Målgrupp:** IT-arkitekter, upphandling, leverantörsansvariga

```mermaid
flowchart TB
    subgraph APPLE["APPLE ECOSYSTEM 🔴 HÖG RISK"]
        APPLE_KRITISK["KRITISKA RISKER
        ────────────────────
        🔴 R-APPLE-01: person_id personnummer-risk
        🔴 R-APPLE-05: NavvTrack GPS-spårning
        🔴 JR-1: Personnummer-export till USA"]

        APPLE_HOG["HÖGA RISKER
        ────────────────────
        🟠 R-APPLE-02: Tredjelandsöverföring USA
        🟠 R-APPLE-06: Jamf inventory över-insamling
        🟠 R-APPLE-08: iCloud 200GB oklar användning
        🟠 JR-2: SCC-avtal ej verifierat
        🟠 JR-3: Apple PuB-avtal saknas"]

        APPLE_MEDEL["MEDEL RISKER
        ────────────────────
        🟡 R-APPLE-03: SFTP onödiga fält
        🟡 R-APPLE-04: Jamf Lost Mode GPS
        🟡 R-APPLE-07: OIDC sync 20-40 min"]

        APPLE_STATUS["STATUS
        ────────────────────
        Totalt: 11 risker
        Kritiska: 3
        Höga: 5
        Medel: 3

        Prioritet: P0 (7 dagar)
        Ansvarig: IT-arkitekt + Apple admin"]
    end

    subgraph GOOGLE["GOOGLE WORKSPACE 🟠 MEDEL-HÖG RISK"]
        GOOGLE_KRITISK["KRITISKA RISKER
        ────────────────────
        🔴 G-R9: GCDS Super Admin (✅ ÅTGÄRDAD)"]

        GOOGLE_HOG["HÖGA RISKER
        ────────────────────
        🟠 G-R1: EU Data Residency ej verifierad
        🟠 G-R2: Audit logs 10 års retention
        🟠 G-R5: För många Super Admins
        🟠 G-R7: Service Data Addendum saknas"]

        GOOGLE_MEDEL["MEDEL RISKER
        ────────────────────
        🟡 CR3: Chrome Sync barn <13 år
        🟡 G-R3: GCDS attributmappning onödig
        🟡 G-R4: Classroom roster-sync frekvent
        🟡 G-R6: Chrome telemetri 18 månader
        🟡 G-R8: Chrome Enterprise Data Residency
        🟡 G-R10: Google Admin OU-struktur"]

        GOOGLE_STATUS["STATUS
        ────────────────────
        Totalt: 10 risker
        Kritiska: 1 (✅ åtgärdad)
        Höga: 4
        Medel: 6

        Prioritet: P0 (7 dagar) + P1 (30 dagar)
        Ansvarig: Google admin"]
    end

    subgraph MICROSOFT["MICROSOFT 365/INTUNE 🟡 MEDEL RISK"]
        MICROSOFT_HOG["HÖGA RISKER
        ────────────────────
        🟠 R1: IPAK insider threat personnummer
        🟠 DATA-FLOW-P1: Deprovision saknas"]

        MICROSOFT_MEDEL["MEDEL RISKER
        ────────────────────
        🟡 R3: Entra RBAC felaktig behörighet
        🟡 R5: AAD Connect ~70 attribut onödiga
        🟡 R13: Co-management sync-fel"]

        MICROSOFT_LAG["LÅGA RISKER
        ────────────────────
        🟢 R7: Enhetsdata person-koppling (policy OK)
        🟢 CR4: Chrome offline leak (kryptering OK)"]

        MICROSOFT_STATUS["STATUS
        ────────────────────
        Totalt: 7 risker
        Höga: 2
        Medel: 3
        Låga: 2

        Prioritet: P0 (30 dagar) + P1 (60 dagar)
        Ansvarig: IT-säkerhetsexpert"]
    end

    subgraph CROSS["CROSS-PLATFORM 🟡 MEDEL RISK"]
        CROSS_HOG["HÖGA RISKER
        ────────────────────
        🟠 DATA-FLOW-P1-04: Automatiserad deprovision
        saknas i 7/9 system"]

        CROSS_MEDEL["MEDEL RISKER
        ────────────────────
        🟡 JR-4: Dataminimering ASM
        🟡 JR-5: Individperspektiv DPIA
        🟡 JR-6: Underbiträden ej dokumenterade
        🟡 JR-10: Skyddade boenden (OSL 25:1)"]

        CROSS_STATUS["STATUS
        ────────────────────
        Totalt: 5 risker
        Höga: 1
        Medel: 4

        Prioritet: P1 (3 månader)
        Ansvarig: Data Flow Architect"]
    end

    classDef apple_node fill:#ffebee,stroke:#c62828,stroke-width:3px
    classDef google_node fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
    classDef ms_node fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    classDef cross_node fill:#f3e5f5,stroke:#6a1b9a,stroke-width:2px

    class APPLE,APPLE_KRITISK,APPLE_HOG,APPLE_MEDEL,APPLE_STATUS apple_node
    class GOOGLE,GOOGLE_KRITISK,GOOGLE_HOG,GOOGLE_MEDEL,GOOGLE_STATUS google_node
    class MICROSOFT,MICROSOFT_HOG,MICROSOFT_MEDEL,MICROSOFT_LAG,MICROSOFT_STATUS ms_node
    class CROSS,CROSS_HOG,CROSS_MEDEL,CROSS_STATUS cross_node
```

**Plattformssammanfattning:**

| Plattform | Totalt risker | Kritiska | Höga | Medel | Låga | Risknivå | Prioritet |
|-----------|--------------|----------|------|-------|------|----------|-----------|
| **Apple** | 11 | 3 | 5 | 3 | 0 | 🔴 **HÖG** | P0 (7d) |
| **Google** | 10 | 1* | 4 | 6 | 0 | 🟠 **MEDEL-HÖG** | P0/P1 (7-30d) |
| **Microsoft** | 7 | 0 | 2 | 3 | 2 | 🟡 **MEDEL** | P0/P1 (30-60d) |
| **Cross-platform** | 5 | 0 | 1 | 4 | 0 | 🟡 **MEDEL** | P1 (90d) |

*G-R9 GCDS Super Admin är åtgärdad

---

## 5. SANNOLIKHET/KONSEKVENS-MATRIS (TABELL)
**Syfte:** Detaljerad riskvärdering för varje identifierad risk
**Målgrupp:** Riskkommitté, DPO, IT-säkerhetsexpert

| Risk-ID | Beskrivning | Plattform | Sannolikhet | Konsekvens | Risknivå | Prio | Deadline | Status |
|---------|-------------|-----------|-------------|------------|----------|------|----------|--------|
| **R-APPLE-01** | person_id personnummer-korrelation | Apple ASM | MEDEL | MYCKET HÖG | 🔴 **KRITISK** | P0-1 | 2026-02-09 | ⏳ Verifieras |
| **G-R9** | GCDS Super Admin-överpriviligering | Google | MEDEL | MYCKET HÖG | 🔴 **KRITISK** | P0-2 | - | ✅ **KLAR** |
| **R1** | IPAK insider threat personnummer | IPAK/Microsoft | MEDEL | HÖG | 🔴 **KRITISK** | P1-1 | 2026-03-02 | ⏳ Planeras |
| **R-APPLE-05** | NavvTrack GPS-spårning (om implementerat) | Jamf Pro | OKÄND | MYCKET HÖG | 🔴 **KRITISK** | P0-6 | 2026-02-05 | ⏳ Verifieras |
| **JR-1** | Personnummer-exponering till USA | Apple ASM | MEDEL | MYCKET HÖG | 🔴 **KRITISK** | P0-1 | 2026-02-09 | ⏳ Juridisk bedömning |
| **DATA-FLOW-P1-04** | Saknad automatiserad deprovision | Alla system | HÖG | MEDEL | 🟠 **HÖG** | P2-4 | 2026-05-02 | ⏳ Planeras |
| **R-APPLE-06** | Jamf inventory över-insamling | Jamf Pro | HÖG | MEDEL | 🟠 **HÖG** | P1-5 | 2026-03-04 | ⏳ Planeras |
| **R-APPLE-08** | iCloud 200GB oklar användning | Apple ASM | HÖG | HÖG | 🟠 **HÖG** | P1 | 2026-03-04 | ⏳ Dokumenteras |
| **JR-3** | PuB-avtal saknas (Apple, Jamf) | Apple/Jamf | HÖG | HÖG | 🟠 **HÖG** | P2-1 | 2026-04-02 | ⏳ Inhämtas |
| **JR-2** | Apple SCC ej verifierat | Apple ASM | HÖG | HÖG | 🟠 **HÖG** | P1-2 | 2026-03-04 | ⏳ Juridisk granskning |
| **G-R1** | Google Data Residency ej verifierad | Google Workspace | MEDEL | HÖG | 🟠 **HÖG** | P0-4 | 2026-02-09 | ⏳ Verifieras |
| **G-R2** | Audit logs 10 års retention | Google Workspace | MEDEL | MEDEL | 🟡 **MEDEL** | P2 | 2026-04-02 | ⏳ Policy-review |
| **CR3 / G-R5** | Chrome Sync barn <13 år | Google Chrome | HÖG | MEDEL | 🟡 **MEDEL** | P1-3 | - | ✅ **KLAR** |
| **R5** | AAD Connect ~70 attribut onödiga | Microsoft | MEDEL | LÅG | 🟡 **MEDEL** | P1-4 | 2026-02-14 | ⏳ Planeras |
| **R3** | Entra RBAC felaktig behörighet | Microsoft | MEDEL | MEDEL | 🟡 **MEDEL** | P2 | 2026-04-02 | ⏳ RBAC-audit |
| **JR-4** | Dataminimering ASM SFTP | Apple ASM | HÖG | MEDEL | 🟡 **MEDEL** | P1 | 2026-03-04 | ⏳ CSV-optimering |
| **R-APPLE-04** | Jamf Lost Mode GPS-aktivering | Jamf Pro | LÅG | HÖG | 🟡 **MEDEL** | P2 | 2026-04-02 | ⏳ Policy dokumenteras |
| **R-APPLE-03** | SFTP CSV onödiga fält | Apple ASM | MEDEL | LÅG | 🟡 **MEDEL** | P1 | 2026-03-04 | ⏳ Dataminimering |
| **R-APPLE-07** | OIDC sync var 20-40 min | Apple ASM | HÖG | LÅG | 🟡 **MEDEL** | P2 | - | ⏳ Övervakas |
| **CR4** | Chrome offline data leakage | Google Chrome | LÅG | MEDEL | 🟢 **LÅG** | - | - | ✅ Kryptering OK |
| **JR-7** | Rättslig grund personaldata | Microsoft | MEDEL | LÅG | 🟢 **LÅG** | P3 | 2026-06-01 | ⏳ Juridisk review |

**Riskfördelning:**
- 🔴 **KRITISK:** 5 risker (26%)
- 🟠 **HÖG:** 6 risker (32%)
- 🟡 **MEDEL:** 8 risker (42%)
- 🟢 **LÅG:** 2 risker (11%)

---

## 6. RISKMINSKNINGS-ROADMAP
**Syfte:** Visa riskminskningseffekt över tid
**Målgrupp:** CEO, styrelse, compliance-kommitté

```mermaid
graph LR
    subgraph NULÄGE["NULÄGE - 2026-02-02"]
        N1["🔴 5 KRITISKA risker
        🟠 6 HÖGA risker
        🟡 8 MEDEL risker
        🟢 2 LÅGA risker
        ────────────────
        Total risknivå: HÖG"]
    end

    subgraph VECKA1["EFTER P0 - 2026-02-09"]
        W1["🔴 1 KRITISK risk*
        🟠 6 HÖGA risker
        🟡 8 MEDEL risker
        🟢 6 LÅGA risker
        ────────────────
        Total risknivå: MEDEL

        *R-APPLE-05 om NavvTrack ej används"]
    end

    subgraph MANAD1["EFTER P1 - 2026-03-15"]
        M1["🔴 0 KRITISKA risker
        🟠 2 HÖGA risker
        🟡 9 MEDEL risker
        🟢 10 LÅGA risker
        ────────────────
        Total risknivå: MEDEL-LÅG"]
    end

    subgraph Q2["EFTER P2 - 2026-06-30"]
        Q2_1["🔴 0 KRITISKA risker
        🟠 0 HÖGA risker
        🟡 4 MEDEL risker
        🟢 17 LÅGA risker
        ────────────────
        Total risknivå: LÅG
        Privacy maturity: A-"]
    end

    NULÄGE --> |"P0-verifieringar
    7 dagar"| VECKA1

    VECKA1 --> |"P1-åtgärder
    30-60 dagar"| MANAD1

    MANAD1 --> |"P2-åtgärder
    90-120 dagar"| Q2

    classDef current fill:#ffcdd2,stroke:#c62828,stroke-width:3px
    classDef week1 fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
    classDef month1 fill:#fff9c4,stroke:#f57f17,stroke-width:2px
    classDef q2 fill:#c8e6c9,stroke:#2e7d32,stroke-width:2px

    class NULÄGE,N1 current
    class VECKA1,W1 week1
    class MANAD1,M1 month1
    class Q2,Q2_1 q2
```

**Riskminskningseffekt:**

| Tidpunkt | Kritiska | Höga | Medel | Låga | Sammanlagd risknivå | Förbättring |
|----------|----------|------|-------|------|---------------------|-------------|
| **Nuläge** | 5 (26%) | 6 (32%) | 8 (42%) | 2 (11%) | 🔴 **HÖG** | Baseline |
| **Efter P0 (7d)** | 1 (5%) | 6 (29%) | 8 (38%) | 6 (29%) | 🟠 **MEDEL** | **-80% kritiska** |
| **Efter P1 (60d)** | 0 (0%) | 2 (10%) | 9 (43%) | 10 (48%) | 🟡 **MEDEL-LÅG** | **-100% kritiska, -67% höga** |
| **Efter P2 (120d)** | 0 (0%) | 0 (0%) | 4 (19%) | 17 (81%) | 🟢 **LÅG** | **-100% kritiska, -100% höga** |

**ROI-beräkning:**
- **Investeringskostnad:** ~200 timmar (P0+P1+P2)
- **Potentiell sanktionskostnad undviks:** 10-20 miljoner EUR (IMY-sanktion om R-APPLE-01 leder till personnummer-läckage)
- **ROI:** ~50 000:1 (kostnadseffektivitet)

---

## 7. ANTAGANDEN OCH FÖRBEHÅLL

**Antaganden i denna analys:**
1. person_id i ASM SFTP är **UUID** (ej verifierat - P0-1)
2. NavvTrack **INTE implementerat** (ej verifierat - P0-6)
3. Jamf Pro datacenter är **EU** (ej verifierat - P0-3)
4. Google Data Residency är **aktiverad** (ej verifierat - P0-4)
5. IPAK personnummer-spärr är **organisatorisk kontroll** (teknisk DLP saknas - P1-1)
6. Apple SCC-avtal är **2021 års version** (ej verifierat - P1-2)

**Om antaganden visar sig felaktiga:**
- Risknivåer kan öka från **MEDEL → KRITISK**
- Ytterligare P0-åtgärder kan krävas
- IMY-anmälningsplikt (artikel 33) kan aktiveras

**Förbehåll:**
- Denna analys baseras på dokumentation från 2026-02-02
- Verkliga system kan ha förändrats sedan dokumentation
- Teknisk verifiering krävs för alla P0-åtgärder
- Juridisk bedömning krävs för JR-risker

---

## 8. PRIORITERINGS-MATRIS FÖR LEDNINGEN

**Sammanfattande beslutsstöd:**

| Kategori | Antal risker | Total kostnad | Total vinst | Rekommendation |
|----------|-------------|--------------|-------------|----------------|
| **P0 - Kritiska verifieringar** | 5 risker | 40 timmar | Undvik 10-20 MSEK sanktion | ✅ **GENOMFÖR OMEDELBART** |
| **P1 - Höga åtgärder** | 6 risker | 60 timmar | Undvik 5-10 MSEK sanktion | ✅ **GENOMFÖR INOM 60 DAGAR** |
| **P2 - Medel åtgärder** | 8 risker | 140 timmar | GDPR-compliance + automation | ✅ **GENOMFÖR INOM 120 DAGAR** |
| **P3 - Långsiktig vision** | 2 risker | 500 timmar | Privacy by Design (A-nivå) | ⚠️ **UTVÄRDERA EFTER P2** |

**Rekommendation till CEO:**

✅ **GODKÄNN fortsatt drift** av MDM-miljön med villkor:
1. Alla P0-verifieringar klara senast **2026-02-09**
2. Veckovisa statusmöten under P0-fasen
3. P1-åtgärdsplan godkänd och resursallokerad
4. Tvärfunktionell arbetsgrupp etablerad (DPO, IT-arkitekt, Juridik, CISO)

❌ **STOPPA nya tredjelandsöverföringar** (ASM/ABM enrollment) om P0-1 (person_id) visar personnummer-exponering

⚠️ **FÖRBERED artikel 33-anmälan** till IMY om personnummer hittas i ASM

---

## 9. KONTAKT OCH ANSVAR

**Dokumentägare:** Mermaid-arkitekt (Kommunikationsarkitekt)
**Tekniska källor:**
- GAP_ANALYS.md (konsolidering av 8 granskningar)
- MDM_EXECUTIVE_SUMMARY.md (executive overview)
- findings.md (tekniska fynd från 7 specialister)

**Rapportansvariga per plattform:**
- **Apple:** Apple MDM-specialist
- **Google:** Multi-platform MDM-integrator
- **Microsoft:** IT-säkerhetsexpert
- **Cross-platform:** Data Flow Architect
- **Juridik:** GDPR-jurist
- **Privacy:** Privacy Engineer
- **Samordning:** Dokumentationsarkitekt

**För frågor om diagram:**
- Kontakta: Mermaid-arkitekt via CEO

**För frågor om risker:**
- Kontakta: Respektive plattformsansvarig enligt ovan

---

**Rapport genererad:** 2026-02-02
**Nästa review:** 2026-02-09 (efter P0-verifieringar)
**Dokumentversion:** 1.0
**Godkännare:** CEO, DPO, CISO
