const fs = require("fs");
const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  Header,
  Footer,
  AlignmentType,
  HeadingLevel,
  BorderStyle,
  WidthType,
  ShadingType,
  PageNumber,
  PageBreak,
  LevelFormat,
  TableOfContents,
  ExternalHyperlink,
  UnderlineType,
} = require("docx");

// Microsoft Learn-länkar för varje tjänst
const SERVICE_DOCS = {
  "Exchange Online": "https://learn.microsoft.com/en-us/compliance/regulatory/gdpr-dpia-office365",
  "Microsoft Teams": "https://learn.microsoft.com/en-us/microsoftteams/privacy/policy-control-overview",
  "SharePoint Online": "https://learn.microsoft.com/en-us/sharepoint/compliant-environment",
  "Microsoft OneDrive": "https://learn.microsoft.com/en-us/sharepoint/onedrive-privacy-security-overview",
  "Copilot Chat": "https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy",
  "Microsoft Copilot": "https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy",
  "Copilot Power Platform": "https://learn.microsoft.com/en-us/power-platform/faqs-copilot-data-security-privacy",
  "M365 Suite": "https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/overview-privacy-controls",
  "M365 Apps": "https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/manage-privacy-controls",
  "M365 for Web": "https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/products-versions-privacy-controls",
  "Microsoft Bookings": "https://learn.microsoft.com/en-us/microsoft-365/bookings/bookings-faq",
  "Clipchamp": "https://learn.microsoft.com/en-us/microsoft-365/admin/setup/clipchamp",
  "Microsoft Forms": "https://learn.microsoft.com/en-us/microsoft-forms/set-up-microsoft-forms",
  "Microsoft Stream": "https://learn.microsoft.com/en-us/stream/",
  "Microsoft Planner": "https://learn.microsoft.com/en-us/planner/planner-security-privacy-compliance",
  "Defender XDR": "https://learn.microsoft.com/en-us/defender-xdr/data-privacy",
  "Microsoft Purview": "https://learn.microsoft.com/en-us/purview/audit-solutions-overview",
  "Microsoft Entra": "https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-reports-data-retention",
  "Basic Mobility": "https://learn.microsoft.com/en-us/microsoft-365/admin/security-and-compliance/m365b-devices-basic-mobility-security-overview",
  "Microsoft Intune": "https://learn.microsoft.com/en-us/intune/intune-service/protect/privacy-personal-data",
  "Windows 365": "https://learn.microsoft.com/en-us/windows-365/enterprise/privacy-personal-data",
  "Windows Autopatch": "https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/overview/windows-autopatch-privacy",
  "Universal Print": "https://learn.microsoft.com/en-us/universal-print/fundamentals/user-privacy-personal-data",
  "Power Automate": "https://learn.microsoft.com/en-us/power-automate/privacy-dsr-summary",
  "Power Apps": "https://learn.microsoft.com/en-us/power-platform/admin/powerapps-privacy-dsr-guide",
  "Power Platform": "https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention",
  "Project for Web": "https://learn.microsoft.com/en-us/project-for-the-web/export-user-data-from-project-for-the-web",
  "Project Online": "https://learn.microsoft.com/en-us/projectonline/export-user-data-from-project-online",
  "Microsoft Viva": "https://learn.microsoft.com/en-us/viva/insights/advanced/privacy/privacy",
};

// Konstanter
const PAGE_WIDTH = 11906; // A4
const PAGE_HEIGHT = 16838;
const MARGIN = 1440; // 1 inch
const CONTENT_WIDTH = PAGE_WIDTH - 2 * MARGIN;

// Färger
const COLORS = {
  primary: "1F4E79",
  secondary: "2E75B6",
  accent: "5B9BD5",
  warning: "C65911",
  critical: "C00000",
  headerBg: "D6E3F8",
  lightBg: "F2F2F2",
  tableBorder: "BFBFBF",
};

// Hjälpfunktioner
const border = { style: BorderStyle.SINGLE, size: 1, color: COLORS.tableBorder };
const borders = { top: border, bottom: border, left: border, right: border };
const noBorders = {
  top: { style: BorderStyle.NONE },
  bottom: { style: BorderStyle.NONE },
  left: { style: BorderStyle.NONE },
  right: { style: BorderStyle.NONE },
};

function createHeaderCell(text, width) {
  return new TableCell({
    borders,
    width: { size: width, type: WidthType.DXA },
    shading: { fill: COLORS.headerBg, type: ShadingType.CLEAR },
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children: [
      new Paragraph({
        children: [new TextRun({ text, bold: true, font: "Arial", size: 20 })],
      }),
    ],
  });
}

function createCell(text, width, options = {}) {
  const { bold = false, color = "000000", shading = null } = options;
  return new TableCell({
    borders,
    width: { size: width, type: WidthType.DXA },
    shading: shading ? { fill: shading, type: ShadingType.CLEAR } : undefined,
    margins: { top: 60, bottom: 60, left: 120, right: 120 },
    children: [
      new Paragraph({
        children: [new TextRun({ text, bold, color, font: "Arial", size: 20 })],
      }),
    ],
  });
}

function createTable(headers, rows, columnWidths) {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    columnWidths,
    rows: [
      new TableRow({
        children: headers.map((h, i) => createHeaderCell(h, columnWidths[i])),
      }),
      ...rows.map(
        (row) =>
          new TableRow({
            children: row.map((cell, i) => {
              if (typeof cell === "object") {
                return createCell(cell.text, columnWidths[i], cell);
              }
              return createCell(cell, columnWidths[i]);
            }),
          })
      ),
    ],
  });
}

function heading1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 400, after: 200 },
    children: [
      new TextRun({ text, bold: true, size: 36, color: COLORS.primary, font: "Arial" }),
    ],
  });
}

function heading2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 300, after: 150 },
    children: [
      new TextRun({ text, bold: true, size: 28, color: COLORS.secondary, font: "Arial" }),
    ],
  });
}

function heading3(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 200, after: 100 },
    children: [
      new TextRun({ text, bold: true, size: 24, color: COLORS.accent, font: "Arial" }),
    ],
  });
}

function para(text, options = {}) {
  const { bold = false, italic = false, color = "000000" } = options;
  return new Paragraph({
    spacing: { after: 120 },
    children: [new TextRun({ text, bold, italics: italic, color, font: "Arial", size: 22 })],
  });
}

function bulletList(items) {
  return items.map(
    (item) =>
      new Paragraph({
        numbering: { reference: "bullets", level: 0 },
        spacing: { after: 60 },
        children: [new TextRun({ text: item, font: "Arial", size: 22 })],
      })
  );
}

function warningBox(text) {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    columnWidths: [CONTENT_WIDTH],
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders: {
              top: { style: BorderStyle.SINGLE, size: 2, color: COLORS.warning },
              bottom: { style: BorderStyle.SINGLE, size: 2, color: COLORS.warning },
              left: { style: BorderStyle.SINGLE, size: 12, color: COLORS.warning },
              right: { style: BorderStyle.SINGLE, size: 2, color: COLORS.warning },
            },
            shading: { fill: "FFF2E5", type: ShadingType.CLEAR },
            margins: { top: 120, bottom: 120, left: 200, right: 120 },
            children: [
              new Paragraph({
                children: [
                  new TextRun({ text: "VARNING: ", bold: true, color: COLORS.warning, font: "Arial", size: 22 }),
                  new TextRun({ text, font: "Arial", size: 22 }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

function criticalBox(text) {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    columnWidths: [CONTENT_WIDTH],
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders: {
              top: { style: BorderStyle.SINGLE, size: 2, color: COLORS.critical },
              bottom: { style: BorderStyle.SINGLE, size: 2, color: COLORS.critical },
              left: { style: BorderStyle.SINGLE, size: 12, color: COLORS.critical },
              right: { style: BorderStyle.SINGLE, size: 2, color: COLORS.critical },
            },
            shading: { fill: "FFE5E5", type: ShadingType.CLEAR },
            margins: { top: 120, bottom: 120, left: 200, right: 120 },
            children: [
              new Paragraph({
                children: [
                  new TextRun({ text: "KRITISKT: ", bold: true, color: COLORS.critical, font: "Arial", size: 22 }),
                  new TextRun({ text, font: "Arial", size: 22 }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

function spacer() {
  return new Paragraph({ spacing: { after: 200 }, children: [] });
}

// Skapar en klickbar hyperlänk
function docLink(text, url) {
  return new ExternalHyperlink({
    link: url,
    children: [
      new TextRun({
        text: text,
        color: "0563C1",
        underline: { type: UnderlineType.SINGLE },
        font: "Arial",
        size: 22,
      }),
    ],
  });
}

// Skapar en paragraph med "Dokumentation:" och klickbar länk
function serviceDocLink(serviceName) {
  const url = SERVICE_DOCS[serviceName];
  if (!url) return spacer();
  return new Paragraph({
    spacing: { after: 120 },
    children: [
      new TextRun({ text: "📖 Dokumentation: ", bold: true, font: "Arial", size: 22 }),
      new ExternalHyperlink({
        link: url,
        children: [
          new TextRun({
            text: "Microsoft Learn",
            color: "0563C1",
            underline: { type: UnderlineType.SINGLE },
            font: "Arial",
            size: 22,
          }),
        ],
      }),
    ],
  });
}

// Skapa dokumentet
const doc = new Document({
  creator: "Stockholm stad",
  title: "Microsoft 365 Personuppgiftsbehandling - DPIA-underlag",
  subject: "GDPR DPIA",
  description: "Komplett kartläggning av personuppgifter i Microsoft 365",
  numbering: {
    config: [
      {
        reference: "bullets",
        levels: [
          {
            level: 0,
            format: LevelFormat.BULLET,
            text: "\u2022",
            alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 720, hanging: 360 } } },
          },
        ],
      },
      {
        reference: "numbers",
        levels: [
          {
            level: 0,
            format: LevelFormat.DECIMAL,
            text: "%1.",
            alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 720, hanging: 360 } } },
          },
        ],
      },
    ],
  },
  styles: {
    default: {
      document: {
        run: { font: "Arial", size: 22 },
      },
    },
    paragraphStyles: [
      {
        id: "Heading1",
        name: "Heading 1",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: { size: 36, bold: true, font: "Arial", color: COLORS.primary },
        paragraph: { spacing: { before: 400, after: 200 }, outlineLevel: 0 },
      },
      {
        id: "Heading2",
        name: "Heading 2",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: { size: 28, bold: true, font: "Arial", color: COLORS.secondary },
        paragraph: { spacing: { before: 300, after: 150 }, outlineLevel: 1 },
      },
      {
        id: "Heading3",
        name: "Heading 3",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: { size: 24, bold: true, font: "Arial", color: COLORS.accent },
        paragraph: { spacing: { before: 200, after: 100 }, outlineLevel: 2 },
      },
    ],
  },
  sections: [
    // FRAMSIDA
    {
      properties: {
        page: {
          size: { width: PAGE_WIDTH, height: PAGE_HEIGHT },
          margin: { top: MARGIN, right: MARGIN, bottom: MARGIN, left: MARGIN },
        },
      },
      children: [
        new Paragraph({ spacing: { after: 2000 }, children: [] }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({
              text: "MICROSOFT 365",
              bold: true,
              size: 72,
              color: COLORS.primary,
              font: "Arial",
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 400 },
          children: [
            new TextRun({
              text: "Personuppgiftsbehandling",
              bold: true,
              size: 48,
              color: COLORS.secondary,
              font: "Arial",
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 800 },
          children: [
            new TextRun({
              text: "DPIA-underlag enligt GDPR artikel 35",
              size: 32,
              color: COLORS.accent,
              font: "Arial",
            }),
          ],
        }),
        new Paragraph({ spacing: { after: 1600 }, children: [] }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({ text: "Stockholm stad", size: 28, font: "Arial" }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({ text: "Version 3.0", size: 24, font: "Arial" }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({ text: "2026-02-02", size: 24, font: "Arial" }),
          ],
        }),
        new Paragraph({ children: [new PageBreak()] }),
      ],
    },
    // INNEHÅLLSFÖRTECKNING
    {
      properties: {
        page: {
          size: { width: PAGE_WIDTH, height: PAGE_HEIGHT },
          margin: { top: MARGIN, right: MARGIN, bottom: MARGIN, left: MARGIN },
        },
      },
      headers: {
        default: new Header({
          children: [
            new Paragraph({
              alignment: AlignmentType.RIGHT,
              children: [
                new TextRun({
                  text: "Microsoft 365 DPIA-underlag",
                  size: 18,
                  color: "808080",
                  font: "Arial",
                }),
              ],
            }),
          ],
        }),
      },
      footers: {
        default: new Footer({
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              children: [
                new TextRun({ text: "Sida ", size: 18, font: "Arial" }),
                new TextRun({ children: [PageNumber.CURRENT], size: 18, font: "Arial" }),
                new TextRun({ text: " av ", size: 18, font: "Arial" }),
                new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 18, font: "Arial" }),
              ],
            }),
          ],
        }),
      },
      children: [
        heading1("Innehållsförteckning"),
        new TableOfContents("Innehållsförteckning", {
          hyperlink: true,
          headingStyleRange: "1-3",
        }),
        new Paragraph({ children: [new PageBreak()] }),

        // 1. SAMMANFATTNING
        heading1("1. Sammanfattning"),
        para(
          "Detta dokument kartlägger personuppgiftsbehandling för 32 Microsoft 365-tjänster. För varje tjänst anges vilka personuppgifter som behandlas, vilka som är obligatoriska respektive valbara, rättslig grund, licenskrav och möjligheter till dataminimering."
        ),
        spacer(),

        heading2("1.1 Kritiska fynd"),
        createTable(
          ["Område", "Status", "Åtgärd"],
          [
            [
              "Microsoft DPA (biträdesavtal)",
              { text: "Måste verifieras", color: COLORS.warning },
              "Juridisk avdelning bekräftar att avtal finns",
            ],
            [
              "Copilot och Anthropic",
              { text: "Högrisk", color: COLORS.critical, bold: true },
              "Transfer Impact Assessment krävs",
            ],
            [
              "Diagnostikdata",
              { text: "Samlas in i överflöd", color: COLORS.warning },
              'Ändra till "Required"-nivå',
            ],
            [
              "Viva Insights",
              { text: "Kan avslöja hälsomönster", color: COLORS.warning },
              "DPIA + MBL-förhandling före aktivering",
            ],
            [
              "EU Data Boundary",
              "Bör aktiveras",
              "Minimerar USA-överföringar",
            ],
          ],
          [3000, 2500, 3500]
        ),
        spacer(),

        heading2("1.2 Rekommenderade licenser"),
        createTable(
          ["Användartyp", "Licens", "Pris (ca/månad)"],
          [
            ["Grundläggande kommunikation", "Business Basic", "60 kr"],
            ["Administrativ personal", "Microsoft 365 E3", "360 kr"],
            ["IT-säkerhet och compliance", "Microsoft 365 E5", "570 kr"],
            ["Fältpersonal", "Microsoft 365 F3", "85 kr"],
          ],
          [3500, 3000, 2500]
        ),
        spacer(),

        heading2("1.3 Dataminimering - vad kan stängas av?"),
        createTable(
          ["Inställning", "Påverkar", "Var ändras det"],
          [
            ['Diagnostikdata → "Required"', "Alla M365-appar", "Group Policy eller Cloud Policy"],
            ["Connected Experiences (analyze)", "Copilot, Designer, Editor", "Cloud Policy"],
            ["Viva Insights", "E-post- och kalenderanalys", "Microsoft 365 Admin Center"],
            ["Mötesinspelningar", "Teams", "Teams Admin Center"],
            ["Enhanced Device Inventory", "Intune", "Intune Admin Center"],
          ],
          [3500, 2500, 3000]
        ),
        new Paragraph({ children: [new PageBreak()] }),

        // 2. TJÄNSTEÖVERSIKT
        heading1("2. Tjänsteöversikt"),
        para(
          "Nedan följer en detaljerad genomgång av alla 32 Microsoft 365-tjänster, grupperade efter funktionsområde."
        ),
        spacer(),

        // 2.1 Kommunikation
        heading2("2.1 Kommunikation och samarbete"),

        heading3("Exchange Online"),
        para("Molnbaserad e-posttjänst för e-post, kalender, kontakter och uppgifter."),
        createTable(
          ["Personuppgift", "Obligatorisk", "Valbar", "Syfte"],
          [
            ["E-postadress", "Ja", "", "Identifiering och leverans"],
            ["Visningsnamn", "Ja", "", "Identifiering i adressbok"],
            ["E-postinnehåll och bilagor", "Ja", "", "Meddelandeleverans"],
            ["Kalenderdata", "Ja", "", "Schemaläggning"],
            ["IP-adress vid inloggning", "Ja", "", "Säkerhet"],
            ["Granskningsloggar", "", "Ja", "Efterlevnad"],
            ["Viva Insights-data", "", "Ja", "Produktivitetsanalys"],
            ["Diagnostikdata (Optional)", "", "Ja", "Produktförbättring"],
          ],
          [3000, 1500, 1500, 3000]
        ),
        para('Dataminimering: Stäng av Viva Insights, sätt diagnostik till "Required".', { italic: true }),
        para("Rättslig grund: Artikel 6.1(e) - uppgift av allmänt intresse.", { bold: true }),
        para("Licens: Ingår i alla Microsoft 365-planer. Plan 2 i E3/E5."),
        serviceDocLink("Exchange Online"),
        spacer(),

        heading3("Microsoft Teams"),
        para("Samarbetsplattform för chatt, möten, samtal och fildelning."),
        createTable(
          ["Personuppgift", "Obligatorisk", "Valbar", "Syfte"],
          [
            ["Användaridentitet", "Ja", "", "Inloggning"],
            ["Chattmeddelanden", "Ja", "", "Kommunikation"],
            ["Mötesmetadata", "Ja", "", "Möteshantering"],
            ["Röst- och videodata", "Ja", "", "Realtidskommunikation"],
            ["Närvarostatus", "Ja", "", "Visa tillgänglighet"],
            ["Mötesinspelningar", "", "Ja", "Arkivering"],
            ["Transkriptioner", "", "Ja", "Tillgänglighet"],
          ],
          [3000, 1500, 1500, 3000]
        ),
        para('Dataminimering: Blockera inspelningar, inaktivera transkription, sätt diagnostik till "Required".', { italic: true }),
        para("Rättslig grund: Artikel 6.1(e) - nödvändig för myndighetens interna samverkan.", { bold: true }),
        serviceDocLink("Microsoft Teams"),
        spacer(),

        heading3("SharePoint Online"),
        para("Dokumenthantering, intranät och samarbetswebbplatser."),
        createTable(
          ["Personuppgift", "Obligatorisk", "Valbar", "Syfte"],
          [
            ["Användaridentitet", "Ja", "", "Behörighetskontroll"],
            ["Användarprofildata", "Ja", "", "Presentation"],
            ["Dokumentinnehåll", "Ja", "", "Lagring"],
            ["Behörighetsdata", "Ja", "", "Åtkomstkontroll"],
            ["Aktivitetsloggar", "Ja", "", "Efterlevnad"],
            ["Sökhistorik", "", "Ja", "Förbättrade sökresultat"],
          ],
          [3000, 1500, 1500, 3000]
        ),
        para("Rättslig grund: Artikel 6.1(e) - dokumenthantering enligt Lag om kommuners informationshantering.", { bold: true }),
        serviceDocLink("SharePoint Online"),
        spacer(),

        heading3("Microsoft OneDrive"),
        para("Personlig molnlagring och filsynkronisering."),
        createTable(
          ["Personuppgift", "Obligatorisk", "Valbar", "Syfte"],
          [
            ["Användaridentitet", "Ja", "", "Ägarskap"],
            ["Filinnehåll", "Ja", "", "Lagring"],
            ["Filmetadata", "Ja", "", "Filhantering"],
            ["Delningsinformation", "Ja", "", "Åtkomstkontroll"],
            ["Aktivitetsloggar", "", "Ja", "Insyn"],
          ],
          [3000, 1500, 1500, 3000]
        ),
        para("Rättslig grund: Artikel 6.1(e) - arbetsrelaterad dokumentlagring.", { bold: true }),
        serviceDocLink("Microsoft OneDrive"),
        new Paragraph({ children: [new PageBreak()] }),

        // 2.2 AI och Copilot
        heading2("2.2 AI och Copilot"),
        criticalBox(
          "Copilot-tjänster kan överföra data till Anthropic (USA) som INTE är certifierad under EU-US Data Privacy Framework. Transfer Impact Assessment (TIA) krävs innan användning."
        ),
        spacer(),

        heading3("Microsoft 365 Copilot Chat"),
        para("AI-chattfunktion som svarar på frågor baserat på webben och organisationsdata."),
        createTable(
          ["Personuppgift", "Obligatorisk", "Valbar", "Syfte"],
          [
            ["Användaridentitet", "Ja", "", "Inloggning"],
            ["Prompts (frågor till AI)", "Ja", "", "Generera svar"],
            ["AI-svar", "Ja", "", "Visas för användare"],
            ["Konversationshistorik", "Ja", "", "Behålla kontext"],
            ["Webbsökfrågor", "", "Ja", "Aktuell information"],
          ],
          [3000, 1500, 1500, 3000]
        ),
        para("Viktigt: Data används INTE för att träna AI-modeller.", { bold: true }),
        para("Licens: Ingår utan extra kostnad i Business Basic och uppåt."),
        serviceDocLink("Copilot Chat"),
        spacer(),

        heading3("Microsoft Copilot (i Microsoft 365-appar)"),
        para("AI-assistent integrerad i Word, Excel, PowerPoint, Outlook och Teams."),
        createTable(
          ["Personuppgift", "Obligatorisk", "Valbar", "Syfte"],
          [
            ["Användaridentitet", "Ja", "", "Inloggning"],
            ["Prompts", "Ja", "", "Generera AI-svar"],
            ["Microsoft Graph-data", "Ja", "", "Grunda svar i arbetsdata"],
            ["Känslighetsetiketter", "Ja", "", "Informationsskydd"],
            ["Webbsökfrågor", "", "Ja", "Kompletterande info"],
          ],
          [3000, 1500, 1500, 3000]
        ),
        warningBox(
          "Data kan överföras till Anthropic (USA). Kräver TIA. Rekommendation: Begränsa användning eller avvakta EU Data Boundary för Copilot."
        ),
        para("Licens: Kräver tilläggslicens (ca 300 kr/användare/månad) utöver E3/E5.", { bold: true }),
        serviceDocLink("Microsoft Copilot"),
        new Paragraph({ children: [new PageBreak()] }),

        // 2.3 Produktivitetsappar
        heading2("2.3 Produktivitetsappar"),
        para("Microsoft 365 innehåller en rad produktivitetsverktyg som behandlar personuppgifter i varierande omfattning."),
        spacer(),

        heading3("Microsoft 365 Apps (Word, Excel, PowerPoint, Outlook)"),
        para("Skrivbordsversioner av Office-programmen."),
        createTable(
          ["Personuppgift", "Obligatorisk", "Valbar", "Syfte"],
          [
            ["Användaridentitet", "Ja", "", "Licensiering"],
            ["Dokumentinnehåll", "Ja", "", "Kärnfunktion"],
            ["Required Diagnostic Data", "Ja", "", "Säkerhet"],
            ["Optional Diagnostic Data", "", "Ja", "Förbättringar"],
            ["Connected Experiences (analyze)", "", "Ja", "Designer, Editor"],
            ["Connected Experiences (download)", "", "Ja", "Mallar, bilder"],
          ],
          [3500, 1500, 1500, 2500]
        ),
        para('Dataminimering: Sätt diagnostik till "Required", stäng av "analyze content" om Copilot inte används.', { italic: true }),
        serviceDocLink("M365 Apps"),
        spacer(),

        heading3("Microsoft Forms"),
        para("Verktyg för enkäter och formulär."),
        createTable(
          ["Personuppgift", "Obligatorisk", "Valbar", "Syfte"],
          [
            ["Formulärskapare", "Ja", "", "Ägarskap"],
            ["Respondentens e-post", "", "Ja", "Identifiera svar"],
            ["Svar på frågor", "Ja", "", "Datainsamling"],
            ["IP-adress", "", "Ja", "Säkerhet"],
          ],
          [3000, 1500, 1500, 3000]
        ),
        para("Dataminimering: Tillåt anonyma svar, begränsa insamling av respondentdata.", { italic: true }),
        serviceDocLink("Microsoft Forms"),
        spacer(),

        heading3("Microsoft Bookings"),
        para("Bokningssystem för möten och tjänster."),
        createTable(
          ["Personuppgift", "Obligatorisk", "Valbar", "Syfte"],
          [
            ["Kundens namn", "Ja", "", "Identifiering"],
            ["E-postadress", "Ja", "", "Bekräftelser"],
            ["Telefonnummer", "", "Ja", "SMS-påminnelser"],
            ["Anteckningar", "", "Ja", "Bokningsinformation"],
          ],
          [3000, 1500, 1500, 3000]
        ),
        serviceDocLink("Microsoft Bookings"),
        spacer(),

        heading3("Övriga produktivitetsappar"),
        para("Följande appar behandlar liknande personuppgifter (användaridentitet, innehåll):"),
        ...bulletList([
          "Microsoft Stream - Videolagring och streaming",
          "Planner - Uppgiftshantering",
          "Sway - Presentationer",
          "Clipchamp - Videoredigering",
        ]),
        new Paragraph({ children: [new PageBreak()] }),

        // 2.4 Säkerhet
        heading2("2.4 Säkerhet och efterlevnad"),

        heading3("Microsoft Defender XDR"),
        para("Säkerhetstjänst för att upptäcka och hantera hot."),
        createTable(
          ["Personuppgift", "Obligatorisk", "Valbar", "Syfte"],
          [
            ["Fildata (namn, hash)", "Ja", "", "Hotidentifiering"],
            ["Processdata", "Ja", "", "Upptäcka avvikelser"],
            ["Nätverksanslutningar", "Ja", "", "Identifiera skadlig trafik"],
            ["Användaridentitet", "Ja", "", "Korrelation"],
            ["Platsdata (land, stad)", "Ja", "", 'Upptäcka "omöjliga resor"'],
            ["Provfiler", "", "Ja", "Djupare hotanalys"],
          ],
          [3000, 1500, 1500, 3000]
        ),
        para("Lagringstid: 180 dagar (standarddata), 30 dagar (Advanced Hunting).", { italic: true }),
        para("Rättslig grund: Artikel 6.1(e) + 6.1(f) berättigat intresse för säkerhet.", { bold: true }),
        para("Licens: Kräver Microsoft 365 E5 eller E5 Security-tillägg.", { bold: true }),
        serviceDocLink("Defender XDR"),
        spacer(),

        heading3("Microsoft Purview"),
        para("Plattform för efterlevnad - granskning, eDiscovery och informationsskydd."),
        createTable(
          ["Personuppgift", "Obligatorisk", "Valbar", "Syfte"],
          [
            ["Granskningsloggar", "Ja", "", "Spårbarhet"],
            ["E-postinnehåll (eDiscovery)", "Vid behov", "", "Utredningar"],
            ["Copilot-interaktioner", "Ja", "", "AI-övervakning"],
            ["Användarbeteende", "Ja", "", "Insiderrisk"],
          ],
          [3500, 1500, 1500, 2500]
        ),
        para("Lagringstid: 180 dagar (Standard), 1 år (E5), upp till 10 år med tillägg.", { italic: true }),
        serviceDocLink("Microsoft Purview"),
        spacer(),

        heading3("Microsoft Entra"),
        para("Identitets- och åtkomsthantering (tidigare Azure AD)."),
        createTable(
          ["Personuppgift", "Obligatorisk", "Valbar", "Syfte"],
          [
            ["Användarprofil", "Ja", "", "Identitet"],
            ["Inloggningsloggar", "Ja", "", "Säkerhetsövervakning"],
            ["Riskfyllda inloggningar", "Ja", "", "Kontoskydd"],
            ["Geografisk plats", "Ja", "", 'Upptäcka "omöjliga resor"'],
            ["MFA-detaljer", "Ja", "", "Granskning"],
          ],
          [3000, 1500, 1500, 3000]
        ),
        para("Licens: Free ingår i alla planer. P1 i E3, P2 i E5.", { bold: true }),
        serviceDocLink("Microsoft Entra"),
        new Paragraph({ children: [new PageBreak()] }),

        // 2.5 Enhetshantering
        heading2("2.5 Enhetshantering"),

        heading3("Microsoft Intune"),
        para("Fullskalig enhetshantering (MDM/MAM) för Windows, iOS, macOS och Android."),
        createTable(
          ["Personuppgift", "Obligatorisk", "Valbar", "Syfte"],
          [
            ["Användar-ID", "Ja", "", "Koppling till användare"],
            ["Enhets-ID", "Ja", "", "Hantering"],
            ["Serienummer", "Ja", "", "Identifiering"],
            ["IMEI-nummer (mobiler)", "Ja", "", "Mobilidentifiering"],
            ["Operativsystemversion", "Ja", "", "Kompatibilitet"],
            ["Appinventering", "Ja", "", "Efterlevnad"],
            ["Enhanced Device Inventory", "", "Ja", "Djupare insyn"],
            ["Platsdata", "", "Ja", 'Endast vid "Hitta enhet"'],
          ],
          [3500, 1500, 1500, 2500]
        ),
        para("Intune samlar ALDRIG in: Samtalshistorik, webbhistorik, personlig e-post, SMS, kontakter, lösenord, foton.", {
          bold: true,
        }),
        para("Dataminimering: Stäng av Enhanced Device Inventory. Använd MAM för privata enheter.", { italic: true }),
        serviceDocLink("Microsoft Intune"),
        spacer(),

        heading3("Övriga enhetshanteringstjänster"),
        createTable(
          ["Tjänst", "Obligatoriska uppgifter", "Licens"],
          [
            ["Basic Mobility and Security", "Enhets-ID, OS, efterlevnad", "Alla planer"],
            ["Windows 365", "Användar-ID, konfiguration", "Separat licens"],
            ["Windows Autopatch", "Enhets-ID, uppdateringsstatus", "E3/E5"],
            ["Universal Print", "E-post, jobbmetadata", "Business Premium/E3/E5"],
          ],
          [3000, 4000, 2000]
        ),
        new Paragraph({ children: [new PageBreak()] }),

        // 2.6 Automatisering
        heading2("2.6 Automatisering och plattform"),

        heading3("Power Platform (Power Automate, Power Apps)"),
        para("Verktyg för att automatisera arbetsflöden och bygga egna appar."),
        createTable(
          ["Personuppgift", "Obligatorisk", "Valbar", "Syfte"],
          [
            ["Användarkonto", "Ja", "", "Ägarskap"],
            ["Körningshistorik", "Ja", "", "Felsökning"],
            ["Anslutningsuppgifter", "Ja", "", "Integration"],
            ["Data via anslutningar", "Beroende", "", "Flödeslogik"],
          ],
          [3000, 1500, 1500, 3000]
        ),
        para("Lagringstid körningshistorik: 28 dagar.", { italic: true }),
        para("Licens: Begränsad version ingår i Microsoft 365. Fullständig licens separat.", { bold: true }),
        serviceDocLink("Power Platform"),
        spacer(),

        // 2.7 Projekt och HR
        heading2("2.7 Projekt och HR"),

        heading3("Microsoft Viva"),
        para("Plattform för medarbetarupplevelse med flera moduler."),
        criticalBox(
          "Viva Insights kan indirekt avslöja hälsomönster (potentiell artikel 9-data). Kräver MBL-förhandling och separat DPIA före aktivering. Får ALDRIG användas för prestandabedömning."
        ),
        spacer(),
        createTable(
          ["Modul", "Obligatoriska uppgifter", "Skydd"],
          [
            ["Viva Insights (personlig)", "E-post/kalendermetadata", "Opt-out möjlig"],
            ["Viva Insights (chef)", "Aggregerad beteendedata", "Min 5 personer, differential privacy"],
            ["Viva Glint", "E-post, enkätsvar", "Min 3 svar för resultat"],
          ],
          [3000, 3500, 2500]
        ),
        para("Licens: Personliga insikter ingår i E1+. Avancerade funktioner kräver Viva Suite.", { bold: true }),
        serviceDocLink("Microsoft Viva"),
        spacer(),

        heading3("Project"),
        createTable(
          ["Tjänst", "Obligatoriska uppgifter", "Licens", "Notering"],
          [
            ["Project for the Web", "Uppgifter, resurser", "Project Plan 1/3/5", "Data i Dataverse"],
            ["Project Online", "Namn, e-post, tidrapporter", "Project Plan 3/5", "Pensioneras sep 2026"],
          ],
          [2500, 2500, 2000, 2000]
        ),
        new Paragraph({ children: [new PageBreak()] }),

        // 3. JURIDISK ANALYS
        heading1("3. Juridisk analys"),

        heading2("3.1 Roller och ansvar"),
        createTable(
          ["Roll", "Organisation", "Ansvar"],
          [
            ["Personuppgiftsansvarig", "Stockholm stad", "Bestämmer ändamål och medel, juridiskt ansvarig"],
            ["Personuppgiftsbiträde", "Microsoft", "Behandlar data på uppdrag enligt avtal"],
            ["Underbiträden", "Anthropic m.fl.", "Måste godkännas av Stockholm stad"],
          ],
          [2500, 2500, 4000]
        ),
        spacer(),
        para("Microsoft DPA (Data Protection Addendum) omfattar alla Microsoft 365-tjänster och inkluderar:"),
        ...bulletList([
          "Standard Contractual Clauses (SCC 2021)",
          "Säkerhetsåtgärder enligt artikel 32",
          "Underbiträdesvillkor",
        ]),
        spacer(),

        heading2("3.2 Känsliga personuppgifter (Artikel 9)"),
        createTable(
          ["Uppgiftstyp", "Tjänst", "Artikel 9?", "Åtgärd"],
          [
            ["IMEI-nummer", "Intune", "Nej", "Begränsa åtkomst"],
            ["Personnummer", "Entra ID m.fl.", "Nej (men skyddsvärt)", "Minimera, DLP-policy"],
            [
              { text: "Viva Insights-data", bold: true },
              "Viva Insights",
              { text: "Potentiellt ja", color: COLORS.warning },
              "DPIA + MBL före aktivering",
            ],
            ["Sjukfrånvaro", "Outlook, HR-system", { text: "Ja", color: COLORS.critical }, "Separat HR-system"],
          ],
          [2500, 2000, 2000, 2500]
        ),
        spacer(),

        heading3("Personnummer - särskild hantering"),
        para("Svensk lagstiftning (artikel 87 GDPR + SFS 2018:218) ställer särskilda krav. Personnummer får ENDAST behandlas om:"),
        ...bulletList([
          "Det är klart motiverat med hänsyn till ändamålet",
          "Ändamålet inte kan tillgodoses på annat sätt",
          "Det är nödvändigt för säker identifiering",
        ]),
        para("Rekommendationer:", { bold: true }),
        ...bulletList([
          "Använd INTE personnummer i Entra ID om intern ID-kod fungerar",
          "Maskera personnummer i gränssnitt (visa XXXXXX-XXXX)",
          "Implementera DLP-policies för att förhindra läckage",
        ]),
        new Paragraph({ children: [new PageBreak()] }),

        heading2("3.3 Tredjelandsöverföringar (Kapitel V)"),
        para("Grundprincip (Artikel 44): Skyddsnivån för personuppgifter får inte undergrävas vid överföring till tredjeland.", {
          bold: true,
        }),
        spacer(),

        heading3("Överföringsmekanismer"),
        createTable(
          ["Mekanism", "Status", "Microsofts tillämpning"],
          [
            ["EU-US Data Privacy Framework", "Microsoft certifierad", "Gäller för Microsoft Corporation"],
            ["Standard Contractual Clauses", "Giltiga med TIA", "Ingår i Microsoft DPA"],
            ["Binding Corporate Rules", "Giltiga", "Microsoft har BCR"],
            ["EU Data Boundary", "Kompletterande åtgärd", "Aktiveras för de flesta tjänster"],
          ],
          [3500, 2500, 3000]
        ),
        spacer(),

        warningBox(
          "EU-US Data Privacy Framework förväntas utmanas i domstol (Schrems III). Kan ogiltigförklaras inom 2-5 år. Förlita dig INTE enbart på DPF - genomför TIA även för DPF-certifierade företag."
        ),
        spacer(),

        heading3("Amerikanska övervakningslagar"),
        createTable(
          ["Lag", "Vad den innebär", "Risk för Microsoft 365"],
          [
            ["FISA Section 702", "NSA kan övervaka icke-amerikaner", "Microsoft kan tvingas lämna ut data"],
            ["Executive Order 12333", "Underrättelseverksamhet utan domstol", "Avlyssning möjlig"],
            ["CLOUD Act", "USA kan kräva data lagrad utanför USA", "EU Data Boundary skyddar EJ"],
          ],
          [2500, 3500, 3000]
        ),
        spacer(),

        heading3("Transfer Impact Assessment (TIA)"),
        para("Stockholm stad måste genomföra TIA för varje tredjelandsöverföring:", { bold: true }),
        createTable(
          ["Överföring", "Risk", "Beslut"],
          [
            ["Diagnostikdata till Microsoft (USA)", 'Medel (om "Required")', 'Godkänd om diagnostik sätts till "Required"'],
            [
              { text: "Copilot-data till Anthropic (USA)", bold: true },
              { text: "HÖG", color: COLORS.critical, bold: true },
              "Begränsa användning eller avstå helt",
            ],
            ["Intune diagnostikdata", "Låg", "Godkänd"],
          ],
          [3500, 2500, 3000]
        ),
        spacer(),

        heading3("EU Data Boundary"),
        para("Microsofts åtagande att lagra kunddata i vila inom EU."),
        para("Omfattade tjänster: Exchange, SharePoint, OneDrive, Teams, Intune."),
        para("Viktiga begränsningar:", { bold: true }),
        ...bulletList([
          "Gäller data i vila, INTE i transit",
          "Undantag för AI-tjänster (Anthropic), diagnostik, support",
          "CLOUD Act gäller fortfarande",
        ]),
        new Paragraph({ children: [new PageBreak()] }),

        // 4. LICENSER
        heading1("4. Licenser och kostnader"),

        heading2("4.1 Enterprise-planer (E1/E3/E5)"),
        createTable(
          ["Funktion", "E1", "E3", "E5"],
          [
            ["Exchange Online", "Plan 1", "Plan 2", "Plan 2"],
            ["OneDrive", "1 TB", "Obegränsad", "Obegränsad"],
            ["Office-appar (desktop)", "Nej", "Ja", "Ja"],
            ["Intune", "Nej", "Plan 1", "Plan 1"],
            ["Entra ID", "Free", "P1", "P2"],
            ["Defender XDR", "Nej", "Nej", "Ja"],
            ["Purview Premium", "Nej", "Nej", "Ja"],
            ["Customer Key", "Nej", "Nej", "Ja"],
            [{ text: "Pris (ca/månad)", bold: true }, "100 kr", "360 kr", "570 kr"],
          ],
          [3500, 1800, 1800, 1900]
        ),
        spacer(),

        heading2("4.2 Business-planer"),
        createTable(
          ["Funktion", "Basic", "Standard", "Premium"],
          [
            ["Exchange Online", "Plan 1", "Plan 1", "Plan 1"],
            ["Office-appar (desktop)", "Nej", "Ja", "Ja"],
            ["Intune", "Nej", "Nej", "Plan 1"],
            ["Entra ID", "Free", "Free", "P1"],
            ["Defender for Office 365", "Nej", "Nej", "Plan 1"],
            [{ text: "Pris (ca/månad)", bold: true }, "60 kr", "125 kr", "220 kr"],
          ],
          [3500, 1800, 1800, 1900]
        ),
        spacer(),

        heading2("4.3 Frontline-planer (F1/F3)"),
        createTable(
          ["Funktion", "F1", "F3"],
          [
            ["Exchange Online", "Kiosk", "Kiosk"],
            ["OneDrive", "2 GB", "2 GB"],
            ["Intune", "Ja", "Ja"],
            ["Entra ID", "P1", "P1"],
            [{ text: "Pris (ca/månad)", bold: true }, "40 kr", "85 kr"],
          ],
          [5000, 2000, 2000]
        ),
        spacer(),

        heading2("4.4 Rekommendation för Stockholm stad"),
        createTable(
          ["Användartyp", "Rekommenderad licens", "Motivering"],
          [
            ["Administrativ personal", "Microsoft 365 E3", "Office-appar, Intune, Entra ID P1"],
            ["IT-säkerhet/Compliance", "Microsoft 365 E5", "Defender XDR, Purview Premium, Customer Key"],
            ["Frontline workers", "Microsoft 365 F3", "Begränsad funktionalitet, lägre kostnad"],
          ],
          [3000, 3000, 3000]
        ),
        spacer(),

        heading2("4.5 Kostnadsjämförelse (1000 användare)"),
        createTable(
          ["Scenario", "Månadskostnad", "Årskostnad"],
          [
            ["Grundläggande (Business Basic)", "60 000 kr", "720 000 kr"],
            ["Standard (E3)", "360 000 kr", "4 320 000 kr"],
            ["Hög säkerhet (E5)", "570 000 kr", "6 840 000 kr"],
            ["Blandad (800 E3 + 200 E5)", "402 000 kr", "4 824 000 kr"],
          ],
          [4000, 2500, 2500]
        ),
        new Paragraph({ children: [new PageBreak()] }),

        // 5. ÅTGÄRDSPLAN
        heading1("5. Åtgärdsplan"),

        heading2("5.1 Omedelbart (vecka 1-2)"),
        createTable(
          ["Nr", "Åtgärd", "Ansvarig"],
          [
            ["1", "Verifiera att Microsoft DPA är signerat", "Juridisk avdelning"],
            ["2", "Beslut om Copilot: Använd / Begränsa / Avstå", "IT-chef + DSO"],
            ["3", "Om Copilot: Genomför Transfer Impact Assessment", "DSO + IT"],
          ],
          [500, 6000, 2500]
        ),
        spacer(),

        heading2("5.2 Kort sikt (månad 1)"),
        createTable(
          ["Nr", "Åtgärd", "Ansvarig"],
          [
            ["4", 'Sätt diagnostikdata till "Required"-nivå', "IT"],
            ["5", "Stäng av Optional Diagnostic Data", "IT"],
            ["6", "Dokumentera rättslig grund per tjänst", "DSO"],
            ["7", "Genomför DPIA för Defender XDR", "DSO + Säkerhet"],
          ],
          [500, 6000, 2500]
        ),
        spacer(),

        heading2("5.3 Medellång sikt (månad 2-3)"),
        createTable(
          ["Nr", "Åtgärd", "Ansvarig"],
          [
            ["8", "Implementera DLP-policies för personnummer", "IT"],
            ["9", "Skapa AI-användningspolicy", "IT-chef + Juridisk"],
            ["10", "Granska Microsofts underbiträdeslista", "Juridisk + IT"],
            ["11", "Skapa incidenthanteringsprocess", "IT + DSO"],
          ],
          [500, 6000, 2500]
        ),
        spacer(),

        heading2("5.4 Om Viva Insights ska aktiveras"),
        createTable(
          ["Nr", "Åtgärd", "Ansvarig"],
          [
            ["12", "MBL-förhandling med fackliga organisationer", "HR + Juridisk"],
            ["13", "Genomför separat DPIA för Viva Insights", "DSO"],
            ["14", 'Skapa policy: "Aldrig för prestandabedömning"', "HR"],
          ],
          [500, 6000, 2500]
        ),
        spacer(),

        heading2("5.5 Långsiktigt (månad 3-6)"),
        createTable(
          ["Nr", "Åtgärd", "Ansvarig"],
          [
            ["15", "Implementera Customer Key (kräver E5)", "IT"],
            ["16", "Uppdatera integritetsinformation till anställda", "DSO + HR"],
            ["17", "Skapa integritetsinformation för Forms/Bookings", "DSO"],
          ],
          [500, 6000, 2500]
        ),
        new Paragraph({ children: [new PageBreak()] }),

        // 6. ORDLISTA
        heading1("6. Ordlista"),
        createTable(
          ["Term", "Förklaring"],
          [
            ["Connected Experiences", "Molnfunktioner som analyserar eller laddar ner innehåll"],
            ["Customer Key", "Funktion där organisationen hanterar egna krypteringsnycklar"],
            ["DLP", "Data Loss Prevention - skydd mot dataläckage"],
            ["DPA", "Data Protection Addendum - Microsofts personuppgiftsbiträdesavtal"],
            ["DPF", "EU-US Data Privacy Framework - ersätter Privacy Shield"],
            ["DPIA", "Data Protection Impact Assessment - konsekvensbedömning"],
            ["DSO", "Dataskyddsombud"],
            ["eDiscovery", "Verktyg för juridisk sökning och bevarande av data"],
            ["EU Data Boundary", "Microsofts åtagande att lagra data inom EU"],
            ["MAM", "Mobile Application Management - hantering av appar"],
            ["MBL", "Medbestämmandelagen - kräver förhandling vid arbetsmiljöåtgärder"],
            ["MDM", "Mobile Device Management - hantering av hela enheter"],
            ["PuA", "Personuppgiftsansvarig"],
            ["PuB", "Personuppgiftsbiträde"],
            ["SCC", "Standard Contractual Clauses - EU:s standardavtalsklausuler"],
            ["TIA", "Transfer Impact Assessment - bedömning av tredjelandsöverföring"],
          ],
          [2500, 6500]
        ),
        new Paragraph({ children: [new PageBreak()] }),

        // 7. REFERENSER
        heading1("7. Referenser"),
        heading2("Övergripande dokumentation"),
        new Paragraph({
          numbering: { reference: "bullets", level: 0 },
          spacing: { after: 60 },
          children: [
            new TextRun({ text: "Microsoft Trust Center: ", font: "Arial", size: 22 }),
            docLink("www.microsoft.com/trust-center", "https://www.microsoft.com/trust-center"),
          ],
        }),
        new Paragraph({
          numbering: { reference: "bullets", level: 0 },
          spacing: { after: 60 },
          children: [
            new TextRun({ text: "Microsoft Privacy Statement: ", font: "Arial", size: 22 }),
            docLink("privacy.microsoft.com/privacystatement", "https://privacy.microsoft.com/privacystatement"),
          ],
        }),
        new Paragraph({
          numbering: { reference: "bullets", level: 0 },
          spacing: { after: 60 },
          children: [
            new TextRun({ text: "Microsoft DPA: ", font: "Arial", size: 22 }),
            docLink("Microsoft Products and Services DPA", "https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA"),
          ],
        }),
        new Paragraph({
          numbering: { reference: "bullets", level: 0 },
          spacing: { after: 60 },
          children: [
            new TextRun({ text: "GDPR DPIA för Office 365: ", font: "Arial", size: 22 }),
            docLink("Microsoft Learn", "https://learn.microsoft.com/en-us/compliance/regulatory/gdpr-dpia-office365"),
          ],
        }),
        spacer(),

        heading2("Integritetsinställningar"),
        new Paragraph({
          numbering: { reference: "bullets", level: 0 },
          spacing: { after: 60 },
          children: [
            new TextRun({ text: "Privacy controls overview: ", font: "Arial", size: 22 }),
            docLink("Microsoft Learn", "https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/overview-privacy-controls"),
          ],
        }),
        new Paragraph({
          numbering: { reference: "bullets", level: 0 },
          spacing: { after: 60 },
          children: [
            new TextRun({ text: "Manage privacy controls: ", font: "Arial", size: 22 }),
            docLink("Microsoft Learn", "https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/manage-privacy-controls"),
          ],
        }),
        spacer(),
        spacer(),

        // Footer
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 400 },
          children: [
            new TextRun({
              text: "Version 3.0 | Stockholm stad | 2026-02-02",
              size: 20,
              color: "808080",
              font: "Arial",
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({
              text: "Detta dokument ersätter inte juridisk rådgivning.",
              size: 18,
              italics: true,
              color: "808080",
              font: "Arial",
            }),
          ],
        }),
      ],
    },
  ],
});

// Generera dokumentet
const outputFile = process.argv[2] || "MICROSOFT_365_DPIA.docx";
Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync(outputFile, buffer);
  console.log(`Dokument skapat: ${outputFile}`);
});
