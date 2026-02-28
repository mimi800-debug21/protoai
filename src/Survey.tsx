import { useState, useEffect, useRef } from 'react';
import {
  Diamond,
  ArrowRight,
  ArrowLeft,
  Check,
  ChevronDown,
  Clock,
  Smartphone,
  Save,
  Loader2,
} from 'lucide-react';

/* ── Colors ── */
const C = {
  bg: '#09090B',
  surface: '#18181B',
  border: '#27272A',
  text: '#FAFAFA',
  textSec: '#A1A1AA',
  textMuted: '#71717A',
  accent: '#3B82F6',
  accentHover: '#2563EB',
  success: '#22C55E',
  danger: '#EF4444',
  inputBg: '#0F0F12',
};

const F = "'Inter', system-ui, sans-serif";

/* ═══════════════════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════════════════ */
type QuestionType = 'text' | 'longtext' | 'dropdown' | 'single' | 'multi' | 'yesno';

interface Question {
  id: string;
  text: string;
  type: QuestionType;
  required: boolean;
  placeholder?: string;
  hint?: string;
  options?: string[];
  showIf?: (answers: Record<string, any>) => boolean;
  followUp?: Question[];
  followUpCondition?: (answer: any) => boolean;
}

interface Block {
  id: string;
  title: string;
  icon: string;
  questions: Question[];
}

/* ═══════════════════════════════════════════════════════
   QUESTION DATA — ALL 6 BLOCKS
   ═══════════════════════════════════════════════════════ */
const BLOCKS: Block[] = [
  {
    id: 'B1',
    title: 'Ihr Unternehmen',
    icon: '🏢',
    questions: [
      {
        id: 'B1_F01',
        text: 'Wie heißt Ihr Unternehmen? (vollständiger Name)',
        type: 'text',
        required: true,
        placeholder: 'z.B. Müller Webdesign GmbH',
      },
      {
        id: 'B1_F02',
        text: 'Welche Rechtsform hat Ihr Unternehmen?',
        type: 'dropdown',
        required: true,
        options: [
          'Einzelunternehmen',
          'GbR',
          'GmbH',
          'UG (haftungsbeschränkt)',
          'GmbH & Co. KG',
          'OHG / KG',
          'AG',
          'Freiberufler',
          'Sonstige',
        ],
      },
      {
        id: 'B1_F03',
        text: 'In welcher Branche sind Sie tätig?',
        type: 'dropdown',
        required: true,
        options: [
          'IT / Software / Agentur',
          'Handwerk (Bau, Elektro, Maler, etc.)',
          'Handel / E-Commerce',
          'Gastronomie / Hotellerie',
          'Dienstleistung / Beratung',
          'Gesundheit / Praxis',
          'Produktion / Fertigung',
          'Immobilien / Hausverwaltung',
          'Transport / Logistik',
          'Sonstige',
        ],
      },
      {
        id: 'B1_F04',
        text: 'Wie viele Mitarbeiter hat Ihr Unternehmen ungefähr?',
        type: 'single',
        required: true,
        options: [
          'Nur ich (keine Mitarbeiter)',
          '2 – 5',
          '6 – 20',
          '21 – 50',
          '51 – 100',
          'Über 100',
        ],
      },
      {
        id: 'B1_F05',
        text: 'Wer kümmert sich bei Ihnen um die Buchhaltung?',
        type: 'multi',
        required: true,
        options: [
          'Ich selbst',
          'Ein/e Mitarbeiter/in im Unternehmen',
          'Unser Steuerberater / Steuerkanzlei',
          'Ein externer Buchhalter',
          'Sonstige',
        ],
      },
      {
        id: 'B1_F06',
        text: 'Hat Ihr Unternehmen mehrere Standorte oder Filialen?',
        type: 'yesno',
        required: true,
        followUp: [
          {
            id: 'B1_F06a',
            text: 'Wie viele Standorte?',
            type: 'text',
            required: true,
            placeholder: 'z.B. 3',
          },
        ],
        followUpCondition: (answer: any) => answer === 'Ja',
      },
    ],
  },
  {
    id: 'B2',
    title: 'Ihre Software und Tools',
    icon: '💻',
    questions: [
      {
        id: 'B2_F01',
        text: 'Mit welchem Programm schreiben Sie Ihre Rechnungen?',
        type: 'multi',
        required: true,
        options: [
          'Lexoffice',
          'sevDesk',
          'FastBill',
          'Debitoor / SumUp Invoices',
          'BuchhaltungsButler',
          'DATEV',
          'SAP',
          'Word / Excel',
          'Anderes Programm',
        ],
      },
      {
        id: 'B2_F02',
        text: 'Nutzen Sie ein Buchhaltungsprogramm? Wenn ja, welches?',
        type: 'multi',
        required: true,
        options: [
          'Lexoffice',
          'sevDesk',
          'DATEV Unternehmen Online',
          'DATEV (andere Version)',
          'BuchhaltungsButler',
          'Agenda',
          'Addison',
          'SAP',
          'Mein Steuerberater macht alles — ich nutze kein eigenes Programm',
          'Excel / Tabellen',
          'Anderes',
        ],
      },
      {
        id: 'B2_F03',
        text: 'Wie senden Sie Belege und Unterlagen an Ihren Steuerberater?',
        type: 'multi',
        required: true,
        options: [
          'Über DATEV Unternehmen Online (Belege hochladen)',
          'Per E-Mail',
          'Über eine Cloud (z.B. Dropbox, Google Drive, OneDrive)',
          'Per Post (Papier im Ordner/Schuhkarton)',
          'Persönliche Übergabe',
          'Über die Buchhaltungssoftware (Steuerberater hat Zugriff)',
          'Sonstiges',
        ],
      },
      {
        id: 'B2_F04',
        text: 'Nutzen Sie eine Warenwirtschaft oder ein ERP-System?',
        type: 'single',
        required: true,
        options: ['Ja', 'Nein', 'Weiß ich nicht'],
        followUp: [
          {
            id: 'B2_F04a',
            text: 'Welches System nutzen Sie?',
            type: 'text',
            required: true,
            placeholder: 'z.B. JTL, Sage, Weclapp',
          },
        ],
        followUpCondition: (answer: any) => answer === 'Ja',
      },
      {
        id: 'B2_F05',
        text: 'Nutzen Sie ein Kassensystem?',
        type: 'single',
        required: true,
        options: [
          'Ja, ein elektronisches Kassensystem',
          'Ja, eine offene Ladenkasse',
          'Nein, wir haben keinen Barverkauf',
        ],
        followUp: [
          {
            id: 'B2_F05a',
            text: 'Welches Kassensystem nutzen Sie?',
            type: 'text',
            required: true,
            placeholder: 'z.B. SumUp, Zettle, Lightspeed, Vectron',
            showIf: (a) => a['B2_F05'] === 'Ja, ein elektronisches Kassensystem',
          },
          {
            id: 'B2_F05b',
            text: 'Hat Ihre Kasse eine sogenannte TSE (Technische Sicherheitseinrichtung)?',
            type: 'single',
            required: true,
            options: ['Ja', 'Nein', 'Weiß ich nicht'],
            hint: 'Seit 2020 sind TSE für elektronische Kassen in Deutschland Pflicht.',
            showIf: (a) => a['B2_F05'] === 'Ja, ein elektronisches Kassensystem',
          },
          {
            id: 'B2_F05c',
            text: 'Führen Sie ein Kassenbuch?',
            type: 'single',
            required: true,
            options: ['Ja, täglich', 'Ja, aber nicht täglich', 'Nein'],
            showIf: (a) => a['B2_F05'] === 'Ja, eine offene Ladenkasse',
          },
        ],
        followUpCondition: (answer: any) =>
          answer === 'Ja, ein elektronisches Kassensystem' || answer === 'Ja, eine offene Ladenkasse',
      },
      {
        id: 'B2_F06',
        text: 'Verkaufen Sie über Online-Plattformen?',
        type: 'multi',
        required: true,
        options: [
          'Nein',
          'Eigener Online-Shop (Shopify, WooCommerce, etc.)',
          'Amazon',
          'eBay',
          'Etsy',
          'Andere Plattformen',
        ],
        followUp: [
          {
            id: 'B2_F06a',
            text: 'Nutzen Sie ein Tool um Bestellungen von verschiedenen Plattformen zu verwalten?',
            type: 'single',
            required: false,
            options: ['Ja', 'Nein, jede Plattform einzeln'],
          },
        ],
        followUpCondition: (answer: any) => {
          if (Array.isArray(answer)) {
            return answer.length > 0 && !answer.includes('Nein');
          }
          return false;
        },
      },
      {
        id: 'B2_F07',
        text: 'Welche Zahlungsanbieter nutzen Sie für Ihre Kunden?',
        type: 'multi',
        required: false,
        options: [
          'PayPal',
          'Stripe',
          'Klarna',
          'Kreditkarte (direkt)',
          'Überweisung / Rechnung',
          'Lastschrift',
          'Barzahlung',
          'Andere',
        ],
      },
      {
        id: 'B2_F08',
        text: 'Gibt es weitere Programme oder Apps, die Sie regelmäßig für Ihr Geschäft nutzen?',
        type: 'longtext',
        required: false,
        placeholder: 'z.B. Zeiterfassung, Projektmanagement, CRM, Vertragsverwaltung...',
        hint: 'Auch wenn Sie nicht sicher sind ob es relevant ist — schreiben Sie es gerne auf.',
      },
    ],
  },
  {
    id: 'B3',
    title: 'Rechnungen und Belege',
    icon: '📄',
    questions: [
      {
        id: 'B3_F01',
        text: 'Wie kommen Rechnungen von Lieferanten bei Ihnen an?',
        type: 'multi',
        required: true,
        options: [
          'Per E-Mail (als PDF)',
          'Per Post (Papier)',
          'Über ein Online-Portal des Lieferanten',
          'Als Download (z.B. Amazon Business, Telekom Kundencenter)',
          'Werden von Mitarbeitern mitgebracht (z.B. Tankquittungen)',
          'Sonstiges',
        ],
      },
      {
        id: 'B3_F02',
        text: 'Was machen Sie mit Rechnungen, die per E-Mail kommen?',
        type: 'multi',
        required: true,
        showIf: (a) => {
          const v = a['B3_F01'];
          return Array.isArray(v) && v.includes('Per E-Mail (als PDF)');
        },
        options: [
          'In der Buchhaltungssoftware hochladen',
          'In einem speziellen E-Mail-Ordner aufbewahren',
          'Auf dem Computer / in einem Ordner speichern',
          'Ausdrucken und abheften',
          'In einer Cloud speichern (Dropbox, Google Drive, etc.)',
          'Nichts Bestimmtes — bleiben im E-Mail-Postfach',
        ],
      },
      {
        id: 'B3_F03',
        text: 'Was machen Sie mit Rechnungen, die auf Papier kommen?',
        type: 'multi',
        required: true,
        showIf: (a) => {
          const v = a['B3_F01'];
          return Array.isArray(v) && v.includes('Per Post (Papier)');
        },
        options: [
          'Einscannen / Abfotografieren und digital speichern',
          'In Ordner abheften',
          'Beides (scannen UND abheften)',
          'An den Steuerberater weitergeben',
        ],
        followUp: [
          {
            id: 'B3_F03a',
            text: 'Wie scannen oder fotografieren Sie Ihre Belege?',
            type: 'multi',
            required: true,
            options: [
              'Mit dem Handy (Kamera oder App)',
              'Mit einem Scanner',
              'Über die App der Buchhaltungssoftware (z.B. Lexoffice App)',
              'Sonstiges',
            ],
          },
        ],
        followUpCondition: (answer: any) => {
          if (Array.isArray(answer)) {
            return (
              answer.includes('Einscannen / Abfotografieren und digital speichern') ||
              answer.includes('Beides (scannen UND abheften)')
            );
          }
          return false;
        },
      },
      {
        id: 'B3_F04',
        text: 'Werden Papierbelege nach dem Einscannen aufbewahrt oder weggeworfen?',
        type: 'single',
        required: true,
        showIf: (a) => {
          const v = a['B3_F03'];
          if (!Array.isArray(v)) return false;
          return (
            v.includes('Einscannen / Abfotografieren und digital speichern') ||
            v.includes('Beides (scannen UND abheften)')
          );
        },
        options: ['Aufbewahrt (im Ordner)', 'Nach dem Scannen weggeworfen', 'Unterschiedlich'],
        hint: 'Ob Sie Papierbelege nach dem Scannen aufbewahren müssen, hängt von der Art des Belegs ab. Ihr Steuerberater kann Sie dazu beraten.',
      },
      {
        id: 'B3_F05',
        text: 'Wie erstellen Sie Rechnungen an Ihre Kunden?',
        type: 'multi',
        required: true,
        options: [
          'In der Buchhaltungssoftware (Lexoffice, sevDesk, etc.)',
          'In einem separaten Rechnungsprogramm',
          'In Word oder Excel',
          'Handschriftlich',
          'Über eine Plattform (Amazon, eBay — Rechnung wird automatisch erstellt)',
          'Sonstiges',
        ],
      },
      {
        id: 'B3_F06',
        text: 'Bekommen Ihre Rechnungen fortlaufende Nummern?',
        type: 'single',
        required: true,
        options: [
          'Ja, automatisch durch die Software',
          'Ja, ich vergebe die Nummern selbst',
          'Nein / Nicht sicher',
        ],
      },
      {
        id: 'B3_F07',
        text: 'Prüft jemand eingehende Rechnungen, bevor sie bezahlt werden?',
        type: 'single',
        required: true,
        options: [
          'Ja, ich prüfe alle selbst',
          'Ja, ein/e Mitarbeiter/in prüft',
          'Ja, mehrere Personen (z.B. Prüfung + Freigabe)',
          'Nein, Rechnungen werden direkt bezahlt',
        ],
      },
      {
        id: 'B3_F08',
        text: 'Müssen Rechnungen ab einem bestimmten Betrag von jemand Bestimmtem freigegeben werden?',
        type: 'single',
        required: true,
        options: [
          'Ja, ab einem bestimmten Betrag muss der Chef / die Geschäftsführung freigeben',
          'Nein, es gibt keine Betragsgrenzen',
          'Nur ich entscheide über alle Zahlungen',
        ],
        followUp: [
          {
            id: 'B3_F08a',
            text: 'Ab welchem Betrag ungefähr?',
            type: 'text',
            required: true,
            placeholder: 'z.B. ab €500',
          },
        ],
        followUpCondition: (answer: any) =>
          answer === 'Ja, ab einem bestimmten Betrag muss der Chef / die Geschäftsführung freigeben',
      },
      {
        id: 'B3_F09',
        text: 'Haben Sie regelmäßige Reisekosten oder Spesen?',
        type: 'single',
        required: true,
        options: ['Ja, regelmäßig', 'Ja, gelegentlich', 'Nein, kaum oder gar nicht'],
        followUp: [
          {
            id: 'B3_F09a',
            text: 'Wie werden Reisekosten / Spesen eingereicht?',
            type: 'multi',
            required: true,
            options: [
              'Über eine App (z.B. Circula, Lexoffice, Spendesk)',
              'Per Excel-Liste / Formular',
              'Belege werden gesammelt und eingereicht (Papier/Foto)',
              'Formloser Prozess',
            ],
          },
        ],
        followUpCondition: (answer: any) =>
          answer === 'Ja, regelmäßig' || answer === 'Ja, gelegentlich',
      },
    ],
  },
  {
    id: 'B4',
    title: 'Zahlungsverkehr',
    icon: '💳',
    questions: [
      {
        id: 'B4_F01',
        text: 'Wie erledigen Sie Ihren Zahlungsverkehr (Überweisungen, etc.)?',
        type: 'multi',
        required: true,
        options: [
          'Online-Banking im Browser',
          'Banking-App auf dem Handy',
          'Banking-Software am Computer (z.B. StarMoney, Lexoffice Banking)',
          'DATEV Zahlungsverkehr',
          'Direkt in der Buchhaltungssoftware',
          'Papier-Überweisungen bei der Bank',
          'Sonstiges',
        ],
      },
      {
        id: 'B4_F02',
        text: 'Bei welcher Bank oder welchen Banken haben Sie Ihre Geschäftskonten?',
        type: 'text',
        required: true,
        placeholder: 'z.B. Sparkasse, Volksbank, Commerzbank, N26, Qonto...',
      },
      {
        id: 'B4_F03',
        text: 'Werden Kontoauszüge automatisch in Ihre Buchhaltungssoftware übernommen?',
        type: 'single',
        required: true,
        options: [
          'Ja, automatisch (Bankanbindung)',
          'Nein, ich lade sie manuell hoch (CSV / PDF)',
          'Nein, mein Steuerberater holt die Daten',
          'Weiß ich nicht',
        ],
      },
      {
        id: 'B4_F04',
        text: 'Wer darf Überweisungen ausführen?',
        type: 'multi',
        required: true,
        options: [
          'Nur ich (Inhaber/Geschäftsführer)',
          'Bestimmte Mitarbeiter',
          'Steuerberater / Buchhaltungsbüro',
          'Automatische Lastschriften / Daueraufträge',
        ],
      },
    ],
  },
  {
    id: 'B5',
    title: 'IT und Datensicherung',
    icon: '🔒',
    questions: [
      {
        id: 'B5_F01',
        text: 'Wo speichern Sie Ihre geschäftlichen Daten und Dokumente hauptsächlich?',
        type: 'multi',
        required: true,
        options: [
          'Auf meinem Computer / Laptop',
          'Auf einem Server im Büro',
          'Auf einem NAS (Netzwerkfestplatte)',
          'In der Cloud (Dropbox, Google Drive, OneDrive, iCloud)',
          'Alles ist nur in der Buchhaltungssoftware (Cloud)',
          'Auf einer externen Festplatte',
          'Weiß ich nicht genau',
        ],
      },
      {
        id: 'B5_F02',
        text: 'Kopieren Sie Ihre wichtigen Daten regelmäßig als Sicherung (Backup)?',
        type: 'single',
        required: true,
        options: [
          'Ja, automatisch (z.B. Cloud-Sync, automatisches Backup)',
          'Ja, aber manuell (z.B. auf externe Festplatte kopieren)',
          'Nein',
          'Die Daten sind nur in der Cloud-Software — ich mache kein zusätzliches Backup',
          'Weiß ich nicht',
        ],
        followUp: [
          {
            id: 'B5_F02a',
            text: 'Wie wird das automatische Backup gemacht?',
            type: 'text',
            required: true,
            placeholder: 'z.B. TimeMachine, Synology Backup, Acronis, Cloud-Sync...',
            showIf: (a) =>
              a['B5_F02'] === 'Ja, automatisch (z.B. Cloud-Sync, automatisches Backup)',
          },
          {
            id: 'B5_F02b',
            text: 'Wie oft machen Sie das manuelle Backup ungefähr?',
            type: 'single',
            required: true,
            options: ['Täglich', 'Wöchentlich', 'Monatlich', 'Unregelmäßig / selten'],
            showIf: (a) =>
              a['B5_F02'] === 'Ja, aber manuell (z.B. auf externe Festplatte kopieren)',
          },
        ],
        followUpCondition: (answer: any) =>
          answer === 'Ja, automatisch (z.B. Cloud-Sync, automatisches Backup)' ||
          answer === 'Ja, aber manuell (z.B. auf externe Festplatte kopieren)',
      },
      {
        id: 'B5_F03',
        text: 'Wird Ihre Datensicherung an einem anderen Ort aufbewahrt als Ihr Computer?',
        type: 'single',
        required: true,
        showIf: (a) => {
          const v = a['B5_F02'];
          return (
            v === 'Ja, automatisch (z.B. Cloud-Sync, automatisches Backup)' ||
            v === 'Ja, aber manuell (z.B. auf externe Festplatte kopieren)'
          );
        },
        options: [
          'Ja (z.B. Cloud, anderer Standort, Bankschließfach)',
          'Nein, am gleichen Ort',
          'Weiß ich nicht',
        ],
      },
      {
        id: 'B5_F04',
        text: 'Nutzen Sie ein E-Mail-Programm für geschäftliche E-Mails?',
        type: 'multi',
        required: true,
        options: [
          'Gmail / Google Workspace',
          'Outlook / Microsoft 365',
          'Apple Mail / iCloud',
          'Web.de / GMX',
          'Eigene Domain (info@meinefirma.de)',
          'Sonstiges',
        ],
      },
      {
        id: 'B5_F05',
        text: 'Werden Ihre geschäftlichen E-Mails archiviert?',
        type: 'single',
        required: true,
        options: [
          'Ja, automatisch (z.B. durch ein Archivierungstool oder den E-Mail-Anbieter)',
          'Ja, ich speichere wichtige E-Mails manuell',
          'Nein, nur im normalen Postfach',
          'Weiß ich nicht',
        ],
        hint: 'Geschäftliche E-Mails mit Rechnungen oder Verträgen müssen aufbewahrt werden.',
      },
      {
        id: 'B5_F06',
        text: 'Nutzen Sie einen Virenscanner oder eine Firewall?',
        type: 'single',
        required: true,
        options: ['Ja', 'Nein', 'Weiß ich nicht'],
      },
      {
        id: 'B5_F07',
        text: 'Werden auf Ihren Computern regelmäßig Updates installiert?',
        type: 'single',
        required: true,
        options: [
          'Ja, automatisch',
          'Ja, aber manuell / wenn ich daran denke',
          'Nein / selten',
          'Ein IT-Dienstleister kümmert sich darum',
        ],
      },
    ],
  },
  {
    id: 'B6',
    title: 'Zugriff und Kontrolle',
    icon: '🛡️',
    questions: [
      {
        id: 'B6_F01',
        text: 'Wer hat Zugriff auf Ihre Buchhaltungssoftware?',
        type: 'multi',
        required: true,
        options: [
          'Nur ich',
          'Bestimmte Mitarbeiter',
          'Mein Steuerberater / Steuerkanzlei',
          'Externer Buchhalter',
          'Alle Mitarbeiter',
        ],
      },
      {
        id: 'B6_F02',
        text: 'Haben verschiedene Personen unterschiedliche Zugriffsrechte?',
        type: 'single',
        required: true,
        showIf: (a) => {
          const v = a['B6_F01'];
          return Array.isArray(v) && v.length > 1;
        },
        options: [
          'Ja, jeder hat einen eigenen Zugang mit eigenen Rechten',
          'Nein, alle nutzen den gleichen Zugang',
          'Weiß ich nicht / nicht eingerichtet',
        ],
        hint: 'Z.B.: Mitarbeiter dürfen Belege hochladen, aber nicht löschen. Chef darf alles.',
      },
      {
        id: 'B6_F03',
        text: 'Nutzen Sie Passwörter für Ihre geschäftlichen Programme und Geräte?',
        type: 'single',
        required: true,
        options: [
          'Ja, jeder hat eigene Passwörter',
          'Ja, aber wir teilen uns teilweise Passwörter',
          'Teilweise',
          'Nein, die meisten Geräte/Programme sind offen',
        ],
      },
      {
        id: 'B6_F04',
        text: 'Können Buchungen oder Rechnungen nachträglich verändert oder gelöscht werden?',
        type: 'single',
        required: true,
        options: [
          'Nein, die Software verhindert das',
          'Ja, das ist möglich',
          'Weiß ich nicht',
        ],
        hint: 'Keine Sorge — das ist eine Standard-Frage die Ihr Steuerberater klären muss. Antworten Sie einfach ehrlich.',
      },
      {
        id: 'B6_F05',
        text: 'Wissen Sie, wie lange Sie geschäftliche Unterlagen aufbewahren müssen?',
        type: 'single',
        required: true,
        options: [
          'Ja, ich kenne die Fristen (6 bzw. 10 Jahre)',
          'Ungefähr, aber nicht genau',
          'Nein, weiß ich nicht',
          'Darum kümmert sich mein Steuerberater',
        ],
      },
    ],
  },
];

/* ═══════════════════════════════════════════════════════
   REUSABLE INPUT COMPONENTS
   ═══════════════════════════════════════════════════════ */

function TextInput({
  value,
  onChange,
  placeholder,
  multiline,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  multiline?: boolean;
}) {
  const baseStyle: React.CSSProperties = {
    width: '100%',
    background: C.inputBg,
    border: `1px solid ${C.border}`,
    borderRadius: 10,
    padding: multiline ? '14px 16px' : '12px 16px',
    fontSize: 16,
    color: C.text,
    fontFamily: F,
    outline: 'none',
    transition: 'border-color 0.2s ease',
    resize: multiline ? 'vertical' : 'none',
    minHeight: multiline ? 120 : undefined,
  };

  const [focused, setFocused] = useState(false);

  if (multiline) {
    return (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          ...baseStyle,
          borderColor: focused ? C.accent : C.border,
        }}
      />
    );
  }

  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        ...baseStyle,
        borderColor: focused ? C.accent : C.border,
      }}
    />
  );
}

function DropdownInput({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  const [open, setOpen] = useState(false);
  const [sonstiges, setSonstiges] = useState('');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const displayValue = value && value.startsWith('Sonstige:')
    ? value
    : value || '';

  const needsSonstige = options.includes('Sonstige');

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          background: C.inputBg,
          border: `1px solid ${open ? C.accent : C.border}`,
          borderRadius: 10,
          padding: '12px 16px',
          fontSize: 16,
          color: displayValue ? C.text : C.textMuted,
          fontFamily: F,
          textAlign: 'left',
          cursor: 'pointer',
          outline: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          transition: 'border-color 0.2s ease',
        }}
      >
        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {displayValue || 'Bitte auswählen...'}
        </span>
        <ChevronDown
          size={18}
          color={C.textMuted}
          style={{
            flexShrink: 0,
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s ease',
          }}
        />
      </button>
      {open && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            left: 0,
            right: 0,
            background: C.surface,
            border: `1px solid ${C.border}`,
            borderRadius: 10,
            overflow: 'hidden',
            zIndex: 20,
            maxHeight: 280,
            overflowY: 'auto',
            boxShadow: '0 16px 40px rgba(0,0,0,0.5)',
          }}
        >
          {options.map((opt) => {
            if (opt === 'Sonstige' && needsSonstige) {
              return (
                <div key={opt}>
                  <div
                    style={{
                      padding: '10px 16px',
                      fontSize: 15,
                      color: value?.startsWith('Sonstige') ? C.accent : C.text,
                      cursor: 'pointer',
                      background: value?.startsWith('Sonstige') ? 'rgba(59,130,246,0.08)' : 'transparent',
                      borderBottom: `1px solid ${C.border}`,
                      fontFamily: F,
                    }}
                  >
                    Sonstige:
                  </div>
                  <div style={{ padding: '8px 16px 12px' }}>
                    <input
                      type="text"
                      placeholder="Bitte angeben..."
                      value={sonstiges}
                      onChange={(e) => {
                        setSonstiges(e.target.value);
                        onChange(`Sonstige: ${e.target.value}`);
                      }}
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        width: '100%',
                        background: C.inputBg,
                        border: `1px solid ${C.border}`,
                        borderRadius: 6,
                        padding: '8px 12px',
                        fontSize: 14,
                        color: C.text,
                        fontFamily: F,
                        outline: 'none',
                      }}
                    />
                  </div>
                </div>
              );
            }
            return (
              <div
                key={opt}
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                }}
                style={{
                  padding: '12px 16px',
                  fontSize: 15,
                  color: value === opt ? C.accent : C.text,
                  cursor: 'pointer',
                  background: value === opt ? 'rgba(59,130,246,0.08)' : 'transparent',
                  transition: 'background 0.15s ease',
                  fontFamily: F,
                }}
                onMouseEnter={(e) => {
                  if (value !== opt) (e.target as HTMLDivElement).style.background = 'rgba(255,255,255,0.04)';
                }}
                onMouseLeave={(e) => {
                  if (value !== opt) (e.target as HTMLDivElement).style.background = 'transparent';
                }}
              >
                {opt}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function SingleChoice({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {options.map((opt) => {
        const selected = value === opt;
        return (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              width: '100%',
              textAlign: 'left',
              padding: '14px 18px',
              background: selected ? 'rgba(59,130,246,0.08)' : C.inputBg,
              border: `1px solid ${selected ? C.accent : C.border}`,
              borderRadius: 10,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              outline: 'none',
              fontFamily: F,
            }}
          >
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: '50%',
                border: `2px solid ${selected ? C.accent : C.border}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                transition: 'border-color 0.2s ease',
              }}
            >
              {selected && (
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    background: C.accent,
                  }}
                />
              )}
            </div>
            <span style={{ fontSize: 15, color: selected ? C.text : C.textSec }}>{opt}</span>
          </button>
        );
      })}
    </div>
  );
}

function MultiChoice({
  value,
  onChange,
  options,
}: {
  value: string[];
  onChange: (v: string[]) => void;
  options: string[];
}) {
  const toggle = (opt: string) => {
    if (opt === 'Nein') {
      onChange(value.includes('Nein') ? [] : ['Nein']);
      return;
    }
    const without = value.filter((v) => v !== 'Nein');
    if (without.includes(opt)) {
      onChange(without.filter((v) => v !== opt));
    } else {
      onChange([...without, opt]);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {options.map((opt) => {
        const selected = value.includes(opt);
        return (
          <button
            key={opt}
            onClick={() => toggle(opt)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              width: '100%',
              textAlign: 'left',
              padding: '14px 18px',
              background: selected ? 'rgba(59,130,246,0.08)' : C.inputBg,
              border: `1px solid ${selected ? C.accent : C.border}`,
              borderRadius: 10,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              outline: 'none',
              fontFamily: F,
            }}
          >
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: 5,
                border: `2px solid ${selected ? C.accent : C.border}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                background: selected ? C.accent : 'transparent',
                transition: 'all 0.2s ease',
              }}
            >
              {selected && <Check size={13} color="#fff" strokeWidth={3} />}
            </div>
            <span style={{ fontSize: 15, color: selected ? C.text : C.textSec }}>{opt}</span>
          </button>
        );
      })}
    </div>
  );
}

function YesNoInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div style={{ display: 'flex', gap: 12 }}>
      {['Ja', 'Nein'].map((opt) => {
        const selected = value === opt;
        return (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            style={{
              flex: 1,
              padding: '14px 24px',
              background: selected ? 'rgba(59,130,246,0.08)' : C.inputBg,
              border: `1px solid ${selected ? C.accent : C.border}`,
              borderRadius: 10,
              cursor: 'pointer',
              fontSize: 16,
              fontWeight: 500,
              color: selected ? C.text : C.textSec,
              transition: 'all 0.2s ease',
              outline: 'none',
              fontFamily: F,
            }}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   QUESTION RENDERER
   ═══════════════════════════════════════════════════════ */
function QuestionField({
  question,
  answers,
  setAnswer,
}: {
  question: Question;
  answers: Record<string, any>;
  setAnswer: (id: string, val: any) => void;
}) {
  const val = answers[question.id];

  return (
    <div style={{ marginBottom: 32 }}>
      <label
        style={{
          display: 'block',
          fontSize: 16,
          fontWeight: 500,
          color: C.text,
          marginBottom: 6,
          fontFamily: F,
          lineHeight: 1.5,
        }}
      >
        {question.text}
        {question.required && (
          <span style={{ color: C.danger, marginLeft: 4 }}>*</span>
        )}
      </label>
      {question.hint && (
        <p
          style={{
            fontSize: 13,
            color: C.textMuted,
            marginBottom: 14,
            lineHeight: 1.5,
            fontFamily: F,
          }}
        >
          {question.hint}
        </p>
      )}
      {!question.hint && <div style={{ height: 8 }} />}

      {question.type === 'text' && (
        <TextInput
          value={val || ''}
          onChange={(v) => setAnswer(question.id, v)}
          placeholder={question.placeholder}
        />
      )}
      {question.type === 'longtext' && (
        <TextInput
          value={val || ''}
          onChange={(v) => setAnswer(question.id, v)}
          placeholder={question.placeholder}
          multiline
        />
      )}
      {question.type === 'dropdown' && (
        <DropdownInput
          value={val || ''}
          onChange={(v) => setAnswer(question.id, v)}
          options={question.options || []}
        />
      )}
      {question.type === 'single' && (
        <SingleChoice
          value={val || ''}
          onChange={(v) => setAnswer(question.id, v)}
          options={question.options || []}
        />
      )}
      {question.type === 'multi' && (
        <MultiChoice
          value={val || []}
          onChange={(v) => setAnswer(question.id, v)}
          options={question.options || []}
        />
      )}
      {question.type === 'yesno' && (
        <YesNoInput value={val || ''} onChange={(v) => setAnswer(question.id, v)} />
      )}

      {/* Follow-up questions */}
      {question.followUp &&
        question.followUpCondition &&
        question.followUpCondition(val) && (
          <div
            style={{
              marginTop: 24,
              paddingLeft: 20,
              borderLeft: `2px solid ${C.accent}`,
            }}
          >
            {question.followUp.map((fq) => {
              // Check showIf for follow-up
              if (fq.showIf && !fq.showIf(answers)) return null;
              return (
                <QuestionField
                  key={fq.id}
                  question={fq}
                  answers={answers}
                  setAnswer={setAnswer}
                />
              );
            })}
          </div>
        )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   INTRO PAGE
   ═══════════════════════════════════════════════════════ */
function IntroPage({ onStart }: { onStart: () => void }) {
  const [btnHover, setBtnHover] = useState(false);

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Glow */}
      <div
        style={{
          position: 'absolute',
          top: -200,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 800,
          height: 500,
          background:
            'radial-gradient(ellipse at center, rgba(59,130,246,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: 560,
          width: '100%',
          textAlign: 'center',
        }}
      >
        {/* Logo */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            marginBottom: 56,
          }}
        >
          <Diamond size={22} color={C.accent} fill={C.accent} />
          <span
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: '#fff',
              letterSpacing: '-0.01em',
              fontFamily: F,
            }}
          >
            GoBDone
          </span>
        </div>

        <h1
          style={{
            fontSize: 'clamp(24px, 4vw, 32px)',
            fontWeight: 700,
            color: '#fff',
            lineHeight: 1.3,
            marginBottom: 20,
            fontFamily: F,
          }}
        >
          Ihr Steuerberater braucht ein paar Informationen von Ihnen.
        </h1>
        <p
          style={{
            fontSize: 16,
            color: C.textSec,
            lineHeight: 1.7,
            marginBottom: 48,
            fontFamily: F,
          }}
        >
          Es geht darum, wie Ihr Unternehmen seine Buchhaltung und IT organisiert. Keine Sorge:
          Sie brauchen kein Fachwissen. Antworten Sie einfach so, wie es bei Ihnen im Alltag
          läuft.
        </p>

        {/* Info pills */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            marginBottom: 52,
            textAlign: 'left',
            maxWidth: 360,
            margin: '0 auto 52px',
          }}
        >
          {[
            { icon: <Clock size={18} color={C.accent} />, text: 'Dauert ca. 15 Minuten' },
            { icon: <Smartphone size={18} color={C.accent} />, text: 'Funktioniert auch am Handy' },
            {
              icon: <Save size={18} color={C.accent} />,
              text: 'Ihre Antworten werden automatisch gespeichert',
            },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '14px 20px',
                background: C.surface,
                border: `1px solid ${C.border}`,
                borderRadius: 10,
              }}
            >
              {item.icon}
              <span style={{ fontSize: 15, color: C.textSec, fontFamily: F }}>
                {item.text}
              </span>
            </div>
          ))}
        </div>

        <button
          onClick={onStart}
          onMouseEnter={() => setBtnHover(true)}
          onMouseLeave={() => setBtnHover(false)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '16px 44px',
            background: btnHover ? C.accentHover : C.accent,
            color: '#fff',
            fontSize: 18,
            fontWeight: 600,
            borderRadius: 12,
            border: 'none',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            boxShadow: btnHover
              ? '0 0 50px rgba(59,130,246,0.4)'
              : '0 0 24px rgba(59,130,246,0.18)',
            fontFamily: F,
          }}
        >
          Los geht's <ArrowRight size={19} />
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   COMPLETION PAGE
   ═══════════════════════════════════════════════════════ */
function CompletionPage({
  answers,
  setAnswer,
  onSubmit,
  submitting,
}: {
  answers: Record<string, any>;
  setAnswer: (id: string, val: any) => void;
  onSubmit: () => void;
  submitting: boolean;
}) {
  const [btnHover, setBtnHover] = useState(false);

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at center, rgba(34,197,94,0.06) 0%, transparent 60%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: 520,
          width: '100%',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: '50%',
            background: 'rgba(34,197,94,0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 32px',
          }}
        >
          <Check size={36} color={C.success} strokeWidth={3} />
        </div>

        <h1
          style={{
            fontSize: 'clamp(26px, 4vw, 36px)',
            fontWeight: 700,
            color: '#fff',
            marginBottom: 18,
            fontFamily: F,
          }}
        >
          Geschafft!
        </h1>
        <p
          style={{
            fontSize: 16,
            color: C.textSec,
            lineHeight: 1.7,
            marginBottom: 12,
            fontFamily: F,
          }}
        >
          Vielen Dank für Ihre Antworten. Ihr Steuerberater wird informiert und meldet sich bei
          Ihnen, falls noch etwas fehlt.
        </p>
        <p
          style={{
            fontSize: 16,
            color: C.text,
            fontWeight: 600,
            marginBottom: 48,
            fontFamily: F,
          }}
        >
          Sie müssen nichts weiter tun.
        </p>

        <div
          style={{
            borderTop: `1px solid ${C.border}`,
            paddingTop: 36,
            marginBottom: 40,
            textAlign: 'left',
          }}
        >
          <p
            style={{
              fontSize: 15,
              color: C.textSec,
              marginBottom: 16,
              fontFamily: F,
            }}
          >
            Optional: Gibt es noch etwas, das Sie uns mitteilen möchten?
          </p>
          <TextInput
            value={answers['_final_note'] || ''}
            onChange={(v) => setAnswer('_final_note', v)}
            placeholder="Freitext..."
            multiline
          />
        </div>

        <button
          onClick={onSubmit}
          disabled={submitting}
          onMouseEnter={() => setBtnHover(true)}
          onMouseLeave={() => setBtnHover(false)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '16px 44px',
            background: submitting ? C.textMuted : btnHover ? C.accentHover : C.accent,
            color: '#fff',
            fontSize: 18,
            fontWeight: 600,
            borderRadius: 12,
            border: 'none',
            cursor: submitting ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s ease',
            boxShadow: btnHover
              ? '0 0 50px rgba(59,130,246,0.4)'
              : '0 0 24px rgba(59,130,246,0.18)',
            fontFamily: F,
            opacity: submitting ? 0.7 : 1,
          }}
        >
          {submitting ? (
            <>
              <Loader2 size={19} style={{ animation: 'spin 1s linear infinite' }} />
              Wird gesendet...
            </>
          ) : (
            <>
              Abschließen <ArrowRight size={19} />
            </>
          )}
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   SUBMITTED (FINAL THANK YOU)
   ═══════════════════════════════════════════════════════ */
function SubmittedPage() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: 440 }}>
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            background: 'rgba(34,197,94,0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 32px',
          }}
        >
          <Check size={40} color={C.success} strokeWidth={3} />
        </div>
        <h1
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: '#fff',
            marginBottom: 16,
            fontFamily: F,
          }}
        >
          Ihre Antworten wurden gespeichert.
        </h1>
        <p
          style={{
            fontSize: 16,
            color: C.textSec,
            lineHeight: 1.7,
            marginBottom: 36,
            fontFamily: F,
          }}
        >
          Vielen Dank! Ihr Steuerberater wird sich bei Ihnen melden.
        </p>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          <Diamond size={16} color={C.accent} fill={C.accent} />
          <span style={{ fontSize: 14, color: C.textMuted, fontFamily: F }}>
            GoBDone
          </span>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   MAIN SURVEY COMPONENT
   ═══════════════════════════════════════════════════════ */
export default function Survey() {
  const [phase, setPhase] = useState<'intro' | 'survey' | 'complete' | 'submitted'>('intro');
  const [currentBlock, setCurrentBlock] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-save to localStorage
  useEffect(() => {
    const saved = localStorage.getItem('gobdone_survey');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setAnswers(parsed);
      } catch (e) { /* ignore */ }
    }
  }, []);

  useEffect(() => {
    if (Object.keys(answers).length > 0) {
      localStorage.setItem('gobdone_survey', JSON.stringify(answers));
    }
  }, [answers]);

  const setAnswer = (id: string, val: any) => {
    setAnswers((prev) => ({ ...prev, [id]: val }));
    setErrors((prev) => prev.filter((e) => e !== id));
  };

  const block = BLOCKS[currentBlock];

  // Get visible questions for current block
  const getVisibleQuestions = () => {
    if (!block) return [];
    return block.questions.filter((q) => {
      if (q.showIf) return q.showIf(answers);
      return true;
    });
  };

  // Validate current block
  const validateBlock = (): string[] => {
    const visible = getVisibleQuestions();
    const missing: string[] = [];

    const validateQ = (q: Question) => {
      if (!q.required) return;
      if (q.showIf && !q.showIf(answers)) return;

      const val = answers[q.id];
      if (q.type === 'multi') {
        if (!val || !Array.isArray(val) || val.length === 0) missing.push(q.id);
      } else {
        if (!val || (typeof val === 'string' && val.trim() === '')) missing.push(q.id);
      }

      // Check follow-ups
      if (q.followUp && q.followUpCondition && q.followUpCondition(val)) {
        q.followUp.forEach((fq) => {
          if (fq.showIf && !fq.showIf(answers)) return;
          validateQ(fq);
        });
      }
    };

    visible.forEach(validateQ);
    return missing;
  };

  const scrollToTop = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goNext = () => {
    const missing = validateBlock();
    if (missing.length > 0) {
      setErrors(missing);
      // Scroll to first error
      const el = document.getElementById(`q-${missing[0]}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setErrors([]);

    if (currentBlock < BLOCKS.length - 1) {
      setCurrentBlock((p) => p + 1);
      scrollToTop();
    } else {
      setPhase('complete');
      scrollToTop();
    }
  };

  const goBack = () => {
    if (currentBlock > 0) {
      setCurrentBlock((p) => p - 1);
      scrollToTop();
    }
  };

  const handleSubmit = () => {
    setSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      setSubmitting(false);
      setPhase('submitted');
      localStorage.removeItem('gobdone_survey');
    }, 2000);
  };

  // Calculate progress
  const totalBlocks = BLOCKS.length;
  const progress = phase === 'complete' || phase === 'submitted'
    ? 100
    : ((currentBlock) / totalBlocks) * 100;

  if (phase === 'intro') {
    return (
      <div style={{ minHeight: '100vh', background: C.bg, color: C.text, fontFamily: F }}>
        <IntroPage onStart={() => setPhase('survey')} />
      </div>
    );
  }

  if (phase === 'complete') {
    return (
      <div style={{ minHeight: '100vh', background: C.bg, color: C.text, fontFamily: F }}>
        <CompletionPage
          answers={answers}
          setAnswer={setAnswer}
          onSubmit={handleSubmit}
          submitting={submitting}
        />
      </div>
    );
  }

  if (phase === 'submitted') {
    return (
      <div style={{ minHeight: '100vh', background: C.bg, color: C.text, fontFamily: F }}>
        <SubmittedPage />
      </div>
    );
  }

  const visibleQuestions = getVisibleQuestions();

  return (
    <div
      ref={scrollRef}
      style={{
        minHeight: '100vh',
        background: C.bg,
        color: C.text,
        fontFamily: F,
      }}
    >
      {/* Top bar with progress */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          background: 'rgba(9,9,11,0.9)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          borderBottom: `1px solid ${C.border}`,
        }}
      >
        {/* Progress bar */}
        <div style={{ height: 3, background: C.border }}>
          <div
            style={{
              height: '100%',
              width: `${progress}%`,
              background: `linear-gradient(90deg, ${C.accent}, #8B5CF6)`,
              transition: 'width 0.5s ease',
              borderRadius: '0 2px 2px 0',
            }}
          />
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 24px',
            maxWidth: 720,
            margin: '0 auto',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Diamond size={16} color={C.accent} fill={C.accent} />
            <span style={{ fontSize: 15, fontWeight: 700, color: '#fff', fontFamily: F }}>
              GoBDone
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ fontSize: 13, color: C.textMuted, fontFamily: F }}>
              Block {currentBlock + 1} von {totalBlocks}
            </span>
            <span
              style={{
                fontSize: 13,
                color: C.textSec,
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 600,
              }}
            >
              {Math.round(progress)}%
            </span>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div
        style={{
          maxWidth: 640,
          margin: '0 auto',
          padding: '100px 24px 120px',
        }}
      >
        {/* Block header */}
        <div style={{ marginBottom: 48 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '8px 16px',
              background: C.surface,
              border: `1px solid ${C.border}`,
              borderRadius: 8,
              marginBottom: 20,
            }}
          >
            <span style={{ fontSize: 18 }}>{block.icon}</span>
            <span
              style={{
                fontSize: 13,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: C.accent,
                fontWeight: 600,
                fontFamily: F,
              }}
            >
              Block {currentBlock + 1} — {block.title}
            </span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(22px, 3.5vw, 30px)',
              fontWeight: 700,
              color: '#fff',
              lineHeight: 1.25,
              fontFamily: F,
            }}
          >
            {block.title}
          </h2>
        </div>

        {/* Questions */}
        {visibleQuestions.map((q) => (
          <div
            key={q.id}
            id={`q-${q.id}`}
            style={{
              borderLeft: errors.includes(q.id)
                ? `3px solid ${C.danger}`
                : '3px solid transparent',
              paddingLeft: errors.includes(q.id) ? 16 : 0,
              transition: 'all 0.3s ease',
            }}
          >
            <QuestionField question={q} answers={answers} setAnswer={setAnswer} />
            {errors.includes(q.id) && (
              <p
                style={{
                  fontSize: 13,
                  color: C.danger,
                  marginTop: -20,
                  marginBottom: 24,
                  fontFamily: F,
                }}
              >
                Bitte beantworten Sie diese Frage.
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Bottom nav */}
      <div
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          background: 'rgba(9,9,11,0.92)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          borderTop: `1px solid ${C.border}`,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 24px',
            maxWidth: 720,
            margin: '0 auto',
          }}
        >
          <button
            onClick={goBack}
            disabled={currentBlock === 0}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '10px 20px',
              background: 'transparent',
              border: `1px solid ${currentBlock === 0 ? 'transparent' : C.border}`,
              borderRadius: 8,
              color: currentBlock === 0 ? 'transparent' : C.textSec,
              fontSize: 15,
              fontWeight: 500,
              cursor: currentBlock === 0 ? 'default' : 'pointer',
              fontFamily: F,
              transition: 'all 0.2s ease',
            }}
          >
            <ArrowLeft size={16} />
            Zurück
          </button>

          <NextButton onClick={goNext} isLast={currentBlock === BLOCKS.length - 1} />
        </div>
      </div>
    </div>
  );
}

function NextButton({ onClick, isLast }: { onClick: () => void; isLast: boolean }) {
  const [hover, setHover] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '10px 28px',
        background: hover ? C.accentHover : C.accent,
        border: 'none',
        borderRadius: 8,
        color: '#fff',
        fontSize: 15,
        fontWeight: 600,
        cursor: 'pointer',
        fontFamily: F,
        transition: 'all 0.2s ease',
        boxShadow: hover ? '0 0 30px rgba(59,130,246,0.3)' : 'none',
      }}
    >
      {isLast ? 'Abschließen' : 'Weiter'}
      <ArrowRight size={16} />
    </button>
  );
}
