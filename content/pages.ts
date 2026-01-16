
import { PageRegistry } from '../types';

export const PAGES: PageRegistry = {
  home: {
    id: 'home',
    hero: {
      title: "Die Hundeschule Satke – mit Logik und Leichtigkeit zum Erfolg",
      subtitle: "Professionelle Hundeerziehung nahe München – vom Welpenalter bis zum erwachsenen Hund. Fokus auf vertrauensvoller, konsequenter und fairer Erziehung.",
      scriptSubline: "Ausbildung ohne Leckerli",
      primaryCTA: "Beratungsgespräch buchen",
      secondaryCTA: "Unsere Angebote",
      image: "https://i.ibb.co/VW39Tfq6/NEU-Home-Titelbild-oben-1600px-IMG-9275.jpg"
    },
    problemSolution: {
      title: "Philosophie und Trainingsansatz",
      problems: [
        { title: "Respekt & Vertrauen", description: "Die Basis jeder stabilen Beziehung zwischen Mensch und Hund.", iconName: "Heart" },
        { title: "Konsequenz & Geduld", description: "Klare Regeln und ruhige Führung statt Bestechung oder Gewalt.", iconName: "Zap" },
        { title: "Körpersprache", description: "Lernen Sie, Ihrem Hund durch Präsenz und Ruhe Orientierung zu geben.", iconName: "Activity" }
      ],
      philosophyTitle: "Der Mensch als Rudelführer",
      philosophyText: "Wichtig ist die klare Führung durch den Menschen. Der Halter lernt, wie er mit Körpersprache, Hörzeichen und Ruhe seinem Hund Sicherheit vermittelt. Der Hund soll auf Mensch und Führung hören, nicht auf Belohnung.",
      image: "https://i.ibb.co/Xn1LRYP/Kasten-Kundenbewertungen-DSC6198-1.jpg"
    },
    services: {
      title: "Unsere Angebote",
      cards: [
        { title: "Hundeausbildung", description: "Für Junghunde und erwachsenene Hunde: Sozialtraining, Leinenführigkeit und Grundkommandos.", iconName: "User" },
        { title: "Einzeltraining", description: "Individuelle Betreuung bei Erziehungsproblemen – als Einzelstunde oder in Gruppen.", iconName: "Users" },
        { title: "Problemhunde-Training", description: "Spezialisierung auf Ängste, Unsicherheit oder Aggressionsprobleme bei Markus Satke.", iconName: "WifiOff" },
        { title: "Welpenschule", description: "Kontrollierte Welpenerziehung und soziales Lernen von Anfang an.", iconName: "Heart" },
        { title: "Junghundekurs", description: "Konditionierung von Sitz, Platz, Fuß und Rückruf für einen sicheren Begleiter.", iconName: "Compass" },
        { title: "Hundeinternat", description: "Stationäres Programm: Intensive Betreuung und Erziehung während Ihrer Abwesenheit.", iconName: "Home" },
        { title: "Mantrailing", description: "Artgerechte Auslastung durch Spurensuche für Hunde mit ausgeprägtem Spürsinn.", iconName: "Wind" }
      ]
    },
    news: [
      {
        title: "Hundeschule Stadttraining",
        text: "Termin für das nächste Stadttraining steht noch nicht fest",
        iconName: "Building2"
      },
      {
        title: "Hundeschule Münchner Süden",
        text: "Die Hundeschule Satke bietet jetzt Hundetraining im Münchner Süden an",
        iconName: "Map"
      },
      {
        title: "Hundeschule Gutschein verschenken",
        text: "Verschenken Sie einen Gutschein über Hundetraining an einen lieben Bekannten.",
        iconName: "Gift"
      },
      {
        title: "Was uns wichtig ist",
        text: "Wir unterstützen Menschen mit Handicap.",
        iconName: "Heart"
      }
    ],
    offer: {
      title: "Ihr perfekter Start: Das Kennenlern-Paket",
      subtitle: "Drei intensive Einzelsitzungen, um das Fundament für Ihre Zukunft zu legen. 365 Tage im Jahr verfügbar.",
      price: "399",
      oldPrice: "475",
      benefits: ["Analyse des Ist-Zustands", "Individueller Trainingsplan", "Direkte Umsetzung im Alltag", "Training auch an Feiertagen"],
      image: "https://i.ibb.co/v4bNdz2M/freie-Wahl-DSC8407-1.jpg"
    },
    trust: {
      title: "Über 1000 zufriedene Kunden",
      testimonials: [
        { name: "Michael K.", dog: "Schäferhund 'Bello'", text: "Endlich verstehe ich, was mein Hund mir sagen will.", image: "https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?auto=format&fit=crop&q=80&w=300&h=300" },
        { name: "Sandra M.", dog: "Labrador 'Luna'", text: "Das Training war lebensverändernd. Luna läuft nun entspannt.", image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=300&h=300" },
        { name: "Thomas R.", dog: "Border Collie 'Jack'", text: "Kompetent, ehrlich and direkt. SATKE ist die beste Wahl.", image: "https://images.unsplash.com/photo-1503256207526-0d5d80fa2f47?auto=format&fit=crop&q=80&w=300&h=300" }
      ]
    },
    faqs: [
      { question: "Wo findet das Training statt?", answer: "Geltendorf / Kaltenberg und München-Süd." },
      { question: "Who sind die Trainer?", answer: "Markus Satke, Tobias Satke und Kai Hänseler." }
    ],
    deepText: [
      { title: "Nicht nur reden, sondern zeigen", content: ["Wir zeigen direkt am Hund, wie Probleme gelöst werden.", "In der Hundeschule Satke geht man auf Probleme ein."] }
    ]
  },
  welpen: {
    id: 'seite1',
    hero: {
      title: "Die Hundeschule Satke – Respekt, Vertrauen, Zuneigung",
      subtitle: "Die Hundeschule Satke legt großen Wert auf eine artgerechte Hundeerziehung — ohne Leckerlis, sondern auf Basis von Respekt, Vertrauen, Zuneigung, Ruhe, Geduld und klaren Signalen.",
      scriptSubline: "Sicherheit und klare Orientierung",
      primaryCTA: "Beratungsgespräch anfragen",
      secondaryCTA: "Unser Angebot",
      image: "https://i.ibb.co/Xn1LRYP/Kasten-Kundenbewertungen-DSC6198-1.jpg"
    },
    problemSolution: {
      title: "Zentral sind zwei Phasen",
      problems: [
        { title: "1. Soziales Lernen", description: "Der Hund soll sich am Halter orientieren, auch in reizvollen Situationen ruhig bleiben.", iconName: "Users" },
        { title: "2. Formales Lernen", description: "Klassische Kommandos wie Leinenführigkeit, Sitz, Platz und Rückruf im Alltag.", iconName: "Zap" }
      ],
      philosophyTitle: "Lernen Sie Ihren Hund zu verstehen",
      philosophyText: "Die Ausbildung richtet sich nicht nur an Hunde, sondern auch an die Halter: Diese lernen, wie sie durch Körpersprache die Führung übernehmen.",
      image: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&q=80&w=800"
    },
    services: {
      title: "Die 5 wichtigsten Grundsignale",
      cards: [
        { 
          title: "Soziales Lernen", 
          description: "Die Basis: Aufmerksamkeit und Orientierung am Menschen.", 
          iconName: "Heart",
          image: "https://i.ibb.co/DBmNJtM/freie-Wahl-DSC6445.jpg"
        },
        { 
          title: "Leinenführigkeit", 
          description: "Entspanntes Gehen an der Leine ohne Ziehen.", 
          iconName: "Compass",
          image: "https://i.ibb.co/4nC03px1/freie-Wahl-DSC7667.jpg"
        },
        { 
          title: "Sitz", 
          description: "Ruhiges Sitzenbleiben in jeder Situation.", 
          iconName: "User",
          image: "https://i.ibb.co/j9HBvcYj/freie-Wahl-DSC6026.jpg"
        },
        { 
          title: "Platz", 
          description: "Ruhiges Liegenbleiben, auch bei Ablenkung.", 
          iconName: "Activity",
          image: "https://i.ibb.co/TBjG4G4K/freie-Wahl-DSC7822.jpg"
        },
        { 
          title: "Abruf", 
          description: "Aus jeder Situation jederzeit abrufbereit sein.", 
          iconName: "FastForward",
          image: "https://i.ibb.co/Gv72CFZf/Serie-1-DSC8289.jpg"
        }
      ]
    },
    news: [
      { title: "Unser Angebot", text: "Welpenschule, Junghundekurse, Gruppen- und Einzeltraining.", iconName: "Gift" },
      { title: "Problemhunde", text: "Training exklusiv bei Markus Satke.", iconName: "WifiOff" },
      { title: "Spaßfaktor", text: "Motivation durch Freude am Lernen.", iconName: "Zap" }
    ],
    offer: {
      title: "Erst-Beratungsgespräch",
      subtitle: "Grundsätzlich mit Video-Analyse auf dem Trainingsgelände in Geltendorf.",
      price: "95",
      oldPrice: "150",
      benefits: ["Video-Analyse inklusive", "Persönlichkeits-Check", "Trainingsempfehlung"],
      image: "https://i.ibb.co/v4bNdz2M/freie-Wahl-DSC8407-1.jpg"
    },
    trust: {
      title: "Unsere Experten",
      testimonials: [
        { name: "Markus Satke", dog: "Gründer", text: "Über 30 Jahre Erfahrung.", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300&h=300" }
      ]
    },
    faqs: [
      { 
        question: "Wo findet das Training statt?", 
        answer: "Die Ausbildungen finden auf dem Trainingsgelände der Hundeschule Satke in Geltendorf / Kaltenberg statt. Ausgenommen ist das Training in München-Süd, welches dort an verschiedenen Standorten stattfindet." 
      },
      { 
        question: "Ist das Erst-Beratungsgespräch notwendig?", 
        answer: "Ja. Damit Markus Satke sich ein Bild von Ihnen und Ihrem Hund machen kann, sind zu Beginn jedes Trainingsblocks 1 oder 2 Beratungsstunden inklusive Problemanalyse (+ Videoanalyse) erforderlich. Kosten: 95 € pro Stunde (einmalig)." 
      },
      { 
        question: "Für welche Hundehalter ist das Erst-Beratungsgespräch?", 
        answer: "Für alle Neukunden – unabhängig von Hunderasse, Größe oder Alter des Hundes. Ausgenommen sind lediglich Welpen." 
      },
      { 
        question: "Wer sind die Trainer?", 
        answer: "Markus Satke mit über 30 Jahren Erfahrung in der Hundeausbildung, Tobias Satke und Kai Hänseler. Alle verfügen über eine zertifizierte Hundetrainerausbildung." 
      },
      { 
        question: "Wie melde ich mich an?", 
        answer: "Sie können sich über die Buchungsanfrage am Ende dieser Seite anmelden. Haben Sie Fragen oder benötigen Hilfe? Rufen Sie uns einfach an unter 08193/99 95 03." 
      }
    ],
    deepText: [
      { title: "Leitfaden", content: ["Soziales- und Formales Lernen bei der Hundeerziehung ist der Leitfaden, der sich durch die Hundeausbildung von Markus Satke zieht. Hunde sind von Natur aus Rudeltiere und äußerst soziale Wesen.", "Ein Hund fühlt sich am wohlsten, wenn er eine klare Orientierung innerhalb seiner Familie findet, denn nur so kann er sich artgerecht entwickeln und wird seinem Herrchen oder Frauchen gehorsam schenken."] }
    ]
  }
};
