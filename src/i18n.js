export const translations = {
  de: {
    privacy: {
      prefix: 'Deine', title: 'Privatsphäre',
      question: 'Dürfen wir Besuche und die Nutzung unserer Rechner zählen, um Equa zu verbessern? Namen und Beträge erfassen wir dabei nicht.',
      policy: 'Datenschutz', settings: 'Datenschutzeinstellungen',
      decline: 'Ablehnen', allow: 'Zulassen', save: 'Auswahl speichern', close: 'Schließen',
      withdraw: 'Einwilligung widerrufen', rejectAll: 'Alle ablehnen',
      necessary: 'Notwendig', always: 'Immer aktiv',
      essentialText: 'Deine Auswahl bleibt in diesem Browser gespeichert. Alle Rechner funktionieren auch ohne Statistik.',
      visits: 'Seitenbesuche',
      visitsText: 'Vercel Web Analytics zählt Besuche und zeigt uns, welche Seiten und Geräte ihr nutzt.',
      calculators: 'Rechnernutzung',
      calculatorsText: 'Mit Supabase zählen wir, wie oft ihr eine Rechnung startet, ein Ergebnis erhaltet oder auf Teilen klickt. Eure Eingaben bleiben privat.',
      receipt: 'Nachweis herunterladen', local: 'Nur in diesem Browser',
      unavailable: 'Deine Auswahl lässt sich nicht speichern. Die Statistik bleibt aus.',
      off: 'Statistik aus', partial: 'Statistik teilweise an', on: 'Statistik an',
    },
    download: {
      soon: 'Bald verfügbar',
      nav: 'Download',
      store: 'Laden im App Store',
      play: 'Jetzt bei Google Play',
      pending: 'Bald bei ',
      description: 'Für den Urlaub, die WG und jeden Abend, an dem einer für alle zahlt.',
      heading: 'Für iPhone',
      device: 'und Android.',
    },
    invitation: {
      title: 'Freundschaftsanfrage – Equa',
      label: 'Deine Einladung',
      heading: 'Mit Freunden',
      emphasis: 'teilen.',
      hint: 'Öffne das Profil in Equa. Dort entscheidest du, ob du eine Freundschaftsanfrage senden möchtest.',
      invalid: 'Der Link ist unvollständig. Scanne den QR-Code im Profil noch einmal mit deiner Handykamera.',
      open: 'In Equa öffnen',
    },
    nav: {
      features: 'Features',
      howItWorks: "So funktioniert's",
      testimonials: 'Erfahrungen',
    },
    hero: {
      badge: 'Ausgaben teilen &middot; Überblick behalten',
      title: 'Split. Pay. Done.',
      subtitle: 'Teile Ausgaben fair mit Freunden. Kein Chaos mehr – nur Klarheit.',
      cta: 'Mehr erfahren',
    },
    features: {
      heading: 'Alles, was du brauchst',
      subheading: 'Equa vereint Übersichtlichkeit mit Spaß – inspiriert von den besten Fintech-Apps.',
      dashboard: {
        title: 'Dashboard',
        desc: 'Alle Ausgaben auf einen Blick. Übersichtliche Darstellung deiner Gruppen, Schulden und Zahlungsströme.',
      },
      friends: {
        title: 'Freunde & Gruppen',
        desc: 'Erstelle Gruppen, lade Freunde ein und teile Ausgaben fair und transparent. Ideal für WG, Urlaub oder Events.',
      },
      quiz: {
        title: 'Quiz-Challenge',
        desc: 'Spielerisch Schulden abbauen. Lerne deine Ausgabengewohnheiten kennen und gewinne Challenges.',
      },
      stats: {
        title: 'Statistiken & Analysen',
        desc: 'Detaillierte Auswertungen deiner Ausgaben. Diagramme, Trends und Einblicke für bessere Kontrolle.',
      },
    },
    howItWorks: {
      heading: "So funktioniert's",
      subheading: 'In vier einfachen Schritten zur fairen Kostenaufteilung.',
      steps: [
        { title: 'Erfassen', desc: 'Trage gemeinsame Ausgaben ein – schnell und unkompliziert.' },
        { title: 'Aufteilen', desc: 'Teile die Kosten fair auf. Flexibel nach Person oder Anteil.' },
        { title: 'Quiz spielen', desc: 'Reduziere Schulden spielerisch mit Quiz-Challenges.' },
        { title: 'Überblick', desc: 'Alle Forderungen im Blick. Statistiken in Echtzeit.' },
      ],
    },
    appPreview: {
      screens: [{ label: 'Dashboard', desc: 'Alle Ausgaben auf einen Blick' }],
      heading: 'Designed für Klarheit',
    },
    testimonials: {
      heading: ['Erste', 'Stimmen.'],
      items: [
        {
          quote: 'Wir testen Equa seit 2 Wochen in der WG. Klappt super – jeder trägt seine Ausgaben ein und wir sehen sofort wer wem was schuldet.',
          name: 'Lukas M.',
          role: 'Pilottester',
        },
        {
          quote: 'Für unseren Urlaub mit 4 Freunden super praktisch. Nach dem Setup lief alles reibungslos. Absolute Empfehlung!',
          name: 'Sarah K.',
          role: 'Pilottesterin',
        },
        {
          quote: 'Einfach gehalten, genau das was ich brauche. Teile Miete und Einkäufe mit meinem Mitbewohner – kein Stress mehr.',
          name: 'Alex T.',
          role: 'Pilottester',
        },
      ],
    },
    cta: {
      heading: 'Bereit, Ordnung in deine Ausgaben zu bringen?',
    },
    footer: {
      howItWorks: "So funktioniert's",
      testimonials: 'Erfahrungen',
      copyright: `© ${new Date().getFullYear()} Equa. Alle Rechte vorbehalten.`,
      privacy: 'Datenschutz',
      terms: 'AGB',
    },
  },

  en: {
    privacy: {
      prefix: 'Your', title: 'privacy',
      question: 'May we count visits and calculator use to improve Equa? We don’t collect names or amounts for analytics.',
      policy: 'Privacy policy', settings: 'Privacy settings',
      decline: 'Decline', allow: 'Allow', save: 'Save choices', close: 'Close',
      withdraw: 'Withdraw consent', rejectAll: 'Reject all',
      necessary: 'Essential', always: 'Always on',
      essentialText: 'We save your choices in this browser. All calculators work without analytics.',
      visits: 'Page visits',
      visitsText: 'Vercel Web Analytics counts visits and tells us which pages and devices people use.',
      calculators: 'Calculator use',
      calculatorsText: 'We use Supabase to count how often people start a calculation, get a result or click Share. Your entries stay private.',
      receipt: 'Download record', local: 'Only in this browser',
      unavailable: 'We couldn’t save your choices. Analytics will stay off.',
      off: 'Analytics off', partial: 'Some analytics on', on: 'Analytics on',
    },
    download: {
      soon: 'Coming soon',
      nav: 'Download',
      store: 'Download on the App Store',
      play: 'Get it on Google Play',
      pending: 'Coming soon to ',
      description: 'For trips, shared homes and every night one friend picks up the bill.',
      heading: 'For iPhone',
      device: 'and Android.',
    },
    invitation: {
      title: 'Friend request – Equa',
      label: 'Your invitation',
      heading: 'Split with',
      emphasis: 'friends.',
      hint: 'Open the profile in Equa and decide whether to send a friend request.',
      invalid: 'This link is incomplete. Use your phone camera to scan the profile QR code again.',
      open: 'Open in Equa',
    },
    nav: {
      features: 'Features',
      howItWorks: 'How it works',
      testimonials: 'Reviews',
    },
    hero: {
      badge: 'Split expenses &middot; Stay on track',
      title: 'Split. Pay. Done.',
      subtitle: 'Split expenses fairly with friends. No more chaos – just clarity.',
      cta: 'Learn more',
    },
    features: {
      heading: 'Everything you need',
      subheading: 'Equa combines clarity with fun – inspired by the best fintech apps.',
      dashboard: {
        title: 'Dashboard',
        desc: 'All expenses at a glance. Clear overview of your groups, debts and payment flows.',
      },
      friends: {
        title: 'Friends & Groups',
        desc: 'Create groups, invite friends and split expenses fairly and transparently. Perfect for flatshares, trips or events.',
      },
      quiz: {
        title: 'Quiz Challenge',
        desc: 'Pay off debts playfully. Learn about your spending habits and win challenges.',
      },
      stats: {
        title: 'Statistics & Analytics',
        desc: 'Detailed analysis of your expenses. Charts, trends and insights for better control.',
      },
    },
    howItWorks: {
      heading: 'How it works',
      subheading: 'Fair cost splitting in four simple steps.',
      steps: [
        { title: 'Record', desc: 'Enter shared expenses – quick and easy.' },
        { title: 'Split', desc: 'Split costs fairly. Flexible by person or share.' },
        { title: 'Play Quiz', desc: 'Reduce debts playfully with quiz challenges.' },
        { title: 'Overview', desc: 'All balances at a glance. Real-time statistics.' },
      ],
    },
    appPreview: {
      screens: [{ label: 'Dashboard', desc: 'All expenses at a glance' }],
      heading: 'Designed for clarity',
    },
    testimonials: {
      heading: ['Early', 'feedback.'],
      items: [
        {
          quote: "We've been testing Equa for 2 weeks in our flat. Works great – everyone logs their expenses and we instantly see who owes whom.",
          name: 'Lukas M.',
          role: 'Pilot tester',
        },
        {
          quote: 'Super handy for our vacation with 4 friends. After setup everything ran smoothly. Highly recommended!',
          name: 'Sarah K.',
          role: 'Pilot tester',
        },
        {
          quote: 'Simple and exactly what I need. Splitting rent and groceries with my roommate – no more stress.',
          name: 'Alex T.',
          role: 'Pilot tester',
        },
      ],
    },
    cta: {
      heading: 'Ready to bring order to your expenses?',
    },
    footer: {
      howItWorks: 'How it works',
      testimonials: 'Reviews',
      copyright: `© ${new Date().getFullYear()} Equa. All rights reserved.`,
      privacy: 'Privacy',
      terms: 'Terms',
    },
  },
}
