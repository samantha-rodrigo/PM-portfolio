import type { Content } from "./content";

// Peruvian terms (junta, grati, gota a gota) stay in Spanish with a short
// explanation, because those are the words people see and hear in Peru.
export const en: Content = {
  locale: "en-US",
  switchLabel: "Language",
  title: "Know your credit",
  intro:
    "Estimate your Peruvian credit score, from 0 to 999, the scale used by Infocorp, the country's best-known credit bureau. Answer up to 12 questions and see what raises it, what lowers it and what to do first.",
  privacy: "We don't ask for your ID number or your name. Your answers never leave your browser.",
  tabs: { label: "Sections", score: "My score", calculator: "Calculator", learn: "Learn" },
  start: { begin: "Estimate my score", resume: "Pick up where I left off", result: "See my result" },
  quiz: {
    label: "Assessment",
    counts: (factor, percent) => `Counts toward ${factor.toLowerCase()}: ${percent}% of the score`,
    slide: "Slide to choose",
    less: "Less",
    more: "More",
    shouts: {
      time: "Hop on, hop on!",
      cards: "Room at the back!",
      loans: "Move along, move along!",
      situations: "Almost there!",
      goal: "Next corner, please!",
    },
    short: {
      cards: { "0": "0", "1": "1", "2": "2", "3": "3 or 4", "5": "5 or more" },
      lenders: { "0": "0", "1": "1", "2": "2", "3": "3", "4": "4", "5": "5 or more" },
      applications: { "0": "0", "1": "1", "2": "2 or 3", "4": "4 or more" },
    },
    progress: (step, total) => `Question ${step} of ${total}`,
    back: "Back",
    next: "Continue",
    nothing: "None of these",
    questions: {
      time: {
        text: "How long ago did you get your first loan or credit card?",
        help: "Store cards count, and so do loans from banks, cajas (local savings banks) and finance companies.",
        options: {
          none: "I don't have one yet",
          m6: "Less than 6 months ago",
          m12: "6 months to 1 year ago",
          y3: "1 to 3 years ago",
          y7: "3 to 7 years ago",
          more: "More than 7 years ago",
        },
      },
      cards: {
        text: "How many credit cards do you have?",
        help: "Include store cards and cards you don't use. Leave out debit cards.",
        options: { "0": "None", "1": "One", "2": "Two", "3": "Three or four", "5": "Five or more" },
      },
      line: {
        text: "What is the total limit across all your cards?",
        help: "The limit is the most they let you use. A rough range is enough.",
        options: {
          "1k": "Up to S/\u00a01,000",
          "5k": "S/\u00a01,000 to S/\u00a05,000",
          "15k": "S/\u00a05,000 to S/\u00a015,000",
          "40k": "S/\u00a015,000 to S/\u00a040,000",
          more: "More than S/\u00a040,000",
        },
      },
      use: {
        text: "How much of that limit do you owe today?",
        help: "For example, if your limit is S/\u00a010,000 and you owe S/\u00a03,000, you're using 30%.",
        options: {
          zero: "Nothing",
          p10: "Less than 10%",
          p30: "10% to 30%",
          p50: "30% to 50%",
          p80: "50% to 80%",
          max: "Over 80%, almost at the limit",
        },
      },
      loans: {
        text: "What other loans are you paying?",
        help: "Choose all that you have.",
        options: {
          personal: "Personal loan",
          device: "Phone or appliance in installments",
          car: "Car loan",
          home: "Mortgage",
          business: "Business loan",
        },
      },
      lenders: {
        text: "How many lenders do you owe today?",
        help: "Count banks, cajas, finance companies and store cards.",
        options: { "0": "None", "1": "One", "2": "Two", "3": "Three", "4": "Four", "5": "Five or more" },
      },
      overdue: {
        text: "Do you have an overdue payment today?",
        help: "If you have several, choose the one that is most overdue.",
        options: {
          no: "No, I'm up to date",
          d8: "Yes, up to 8 days",
          d30: "Yes, 9 to 30 days",
          d60: "Yes, 31 to 60 days",
          d120: "Yes, 61 to 120 days",
          more: "Yes, more than 120 days",
        },
      },
      lates: {
        text: "What was your longest delay in the past two years?",
        options: {
          never: "I haven't been late",
          d8: "Up to 8 days",
          d30: "9 to 30 days",
          d60: "31 to 60 days",
          more: "Over 60 days, or a debt that was written off or refinanced",
        },
      },
      applications: {
        text: "How many loans or cards did you apply for in the past 6 months?",
        help: "Count applications that were turned down, too.",
        options: { "0": "None", "1": "One", "2": "Two or three", "4": "Four or more" },
      },
      bill: {
        text: "Do you have any unpaid phone, internet or utility bills?",
        help: "Think about phone lines you stopped using, too.",
        options: { no: "No", unsure: "I'm not sure", yes: "Yes" },
      },
      situations: {
        text: "Which of these apply to you today?",
        help: "Choose all that apply. They are more common than they seem.",
        options: {
          payroll: "I'm on payroll and get the grati, the July and December bonus salary",
          independent: "I work for myself, without pay slips",
          minimum: "I often pay only the minimum on my card",
          cashOut: "I withdraw cash with my credit card",
          lentName: "I took out a loan or lent my card to help someone",
          guarantor: "I'm the guarantor on someone else's loan",
          junta: "I'm in a junta, a savings circle with people I know",
          gota: "I owe a gota a gota (illegal street lender) or an app I don't know well",
          dollars: "I have debt in dollars and earn in soles",
        },
      },
      goal: {
        text: "What do you want a better score for?",
        options: {
          first: "Getting my first card, or a better one",
          home: "Buying an apartment or a house",
          business: "Starting or growing my business",
          debtFree: "Getting out of debt and sleeping well",
        },
      },
    },
  },
  result: {
    label: "Your result",
    title: "Your estimated score",
    scale: "out of 999",
    range: (low, high) => `Estimated range: ${low} to ${high}.`,
    bands: {
      veryLow: { name: "Very low", meaning: "It would be hard to get formal credit approved today. Settling late payments comes first." },
      low: { name: "Low", meaning: "Lenders may see you as a risk, or have little information about you." },
      fair: { name: "Fair", meaning: "You could qualify for some products, perhaps with lower limits or higher rates." },
      good: { name: "Good", meaning: "This is the level where bank cards and loans usually start to open up." },
      excellent: { name: "Excellent", meaning: "Your profile shows little risk. You have more power to compare and negotiate rates." },
    },
    thinFile: "Because you have no credit yet, there is little to go on. Your real score could be quite different or not exist yet.",
    factors: "Where your score comes from",
    factorsHelp: "The points you earn in each factor. A serious delay also limits the total.",
    points: (points, max) => `${points} of ${max}`,
    plan: "How to raise it",
    simulatorHelp: "Switch on a change and see how far up the combi, Lima's minibus, gets.",
    gain: (points) => `Up to +${points} points`,
    when: { week: "This week", month: "This month", quarter: "Next 3 months" },
    advice: {
      gota: {
        title: "Get help leaving the gota a gota",
        detail:
          "It doesn't change your score, but your safety comes first. If you are being threatened in Peru, report it for free and in confidence on 1818, and keep messages and receipts. In immediate danger, call 105.",
      },
      overdue: {
        title: "Catch up on the overdue payment",
        detail:
          "If you can't pay it all, call the lender before the delay grows and ask about rescheduling. If you meet the conditions set by the SBS, Peru's banking regulator, rescheduling doesn't hurt your rating. Get everything in writing.",
      },
      bill: {
        title: "Pay the outstanding bill",
        detail: "Phone and utility companies can report you too. Keep the receipt and ask for a letter saying you owe nothing.",
      },
      usage: {
        title: "Bring your card debt down to 30% of your limit",
        detail: "Pay more than the minimum and avoid new purchases until you get there. The calculator shows how long it would take.",
      },
      streak: {
        title: "Protect your payment streak",
        detail: "A past delay matters less over time if it doesn't happen again. Turn on automatic payments or set an alarm a few days before the due date.",
      },
      applications: {
        title: "Take a break from applying",
        detail: "Several applications in a row can look like an urgent need for money. Wait about 6 months before you apply for more credit.",
      },
      lentName: {
        title: "Take control of the debt in your name",
        detail:
          "To the bank, you are the one who owes. Ask that person to pay you a few days early, and pay the lender yourself. If it's a card, lower its limit or block it.",
      },
      startSmall: {
        title: "Start with a single product",
        detail:
          "Compare cards with a low limit. Every card issuer in Peru must offer at least one with no annual fee, so ask for it. Use it for one fixed expense, such as your phone plan, and pay it in full each month.",
      },
      minimum: {
        title: "Pay more than the minimum",
        detail:
          "The minimum keeps you from being late, but the rest keeps building interest and your card use stays high. Set a larger amount, even if it's only S/\u00a050 more.",
      },
      guarantor: {
        title: "Check on the loan you guarantee",
        detail:
          "If the other person doesn't pay, you have to, and the loan shows up in your history. Ask for the payment schedule and a screenshot of each payment.",
      },
      cashOut: {
        title: "Stop withdrawing cash with your card",
        detail:
          "You pay interest from the day you withdraw, even if you pay it back quickly. If you often need cash, compare the total annual cost (TCEA) of a loan at your bank or caja.",
      },
      fewerLenders: {
        title: "Owe fewer lenders",
        detail: "Finish the smallest balance first, or ask about consolidating. Accept only if the total annual cost (TCEA) goes down.",
      },
      dollars: {
        title: "Watch your dollar debt",
        detail:
          "When the exchange rate goes up, so does your payment in soles. Pay off what you owe in dollars first, and move the subscriptions you can to soles.",
      },
      oldBills: {
        title: "Make sure you don't owe old bills",
        detail: "Check phone lines or services you canceled. A small forgotten debt can show up in your report.",
      },
      grati: {
        title: "Give your next grati a job",
        detail:
          "It arrives in mid-July and mid-December. Decide today how much will go to your most expensive debt, before it disappears into shopping.",
      },
      proveIncome: {
        title: "Build proof of your income",
        detail:
          "It doesn't change your score, but the bank also looks at what you earn. Gather your freelance or sales receipts and your bank statements, and get paid into one account so the pattern is visible.",
      },
      patience: {
        title: "Give your history time",
        detail: "Keep your first product open and up to date. Its age adds points on its own, month by month.",
      },
      junta: {
        title: "Don't let your junta be your only plan",
        detail:
          "It helps you save, but your contributions usually aren't reported and don't raise your score. When your turn comes, use the money to pay down expensive debt or start savings.",
      },
      keepGoing: {
        title: "Protect what you've built",
        detail: "Pay on time, keep your card use low and check your report once a year.",
      },
    },
    goalTitle: "With your goal in mind",
    goals: {
      first:
        "Many guides mention around 700 points for a basic card, though each bank decides. Choose a single application and compare the total annual cost and the annual fee, not only the discounts.",
      home: "Guides mention around 700 points and a record without delays for a mortgage. Pay down your consumer debt, save the down payment in an account in your name and keep proof of your income.",
      business: "Keep business money apart from your own, even if that only means two accounts. Record your sales, and compare banks, cajas and finance companies before you sign.",
      debtFree: "List every debt with its total annual cost and its payment. Pay all of them on time and put anything extra toward the most expensive one until it's gone. Then move to the next.",
    },
    disclaimer:
      "This is an educational estimate, not your official score. Credit bureaus don't publish their formula, and each one can give you a different number. The point changes are approximate too, and they don't happen right away.",
    today: "Today",
    withChanges: "With these changes",
    added: (points) => `+${points} points`,
    habits: "More steps for you",
    answers: "Your answers",
    answersHelp: "Tap one to change it.",
    none: "None",
    compare: {
      title: "Compare it with your real score",
      text: "Request your free Infocorp report once a year and check that every debt on it is yours.",
      cta: "See how to request it",
    },
    whatsapp: "Send on WhatsApp",
    copy: "Copy my result",
    copyScore: (score, low, high) => `My estimated Peruvian credit score: ${score} out of 999 (between ${low} and ${high})`,
    copied: "Copied. Paste it into your notes or WhatsApp.",
    copyFailed: "Your browser didn't allow copying. Select the text of the result instead.",
    restart: "Start over",
  },
  factors: {
    title: "The 5 factors in your score",
    lead: "The score estimates how likely you are to meet your payments over the next year. A higher number means less risk. This is how our estimate divides the points.",
    weight: (percent) => `${percent}% of the score`,
    items: {
      payments: {
        name: "Paying on time",
        why: "This counts the most. What matters is how many days late you were and how recently. Unpaid bills that companies report count too.",
        tip: "Schedule the payment a few days before it's due.",
      },
      debt: {
        name: "Debt and use of your limit",
        why: "What matters is how much you owe compared with your card limits. Being close to the limit is linked to higher risk.",
        tip: "Try not to go over 30% of your limit.",
      },
      history: {
        name: "Length of history",
        why: "With only a few months of history there is less to assess you on, even if you've never been late.",
        tip: "Keep your oldest card open and up to date.",
      },
      mix: {
        name: "Lenders and types of credit",
        why: "Paying different kinds of credit well helps. Owing many lenders or withdrawing cash with your card takes points away.",
        tip: "Don't take out a loan just to add variety.",
      },
      applications: {
        name: "Recent applications",
        why: "Applying for several loans in a short time can look like an urgent need for money.",
        tip: "Compare first, then send a single application.",
      },
    },
    method: {
      title: "How we calculate it",
      text: "Infocorp and the other bureaus don't publish how much each factor counts. We use the public weights of FICO, the best-known score in the United States, and adjust them with what an analysis by Peru's central bank and a study from Universidad ESAN show. The limits for late payments and the points inside each factor are our own judgment. The bands from low to excellent are market references, not official cut-offs.",
    },
  },
  record: {
    title: "What goes into your credit history",
    lead: "It is the record of how you handle what you borrow. The score sums up that record in one number.",
    question: "Does it go on your history?",
    yes: "Yes, it does",
    no: "No, it doesn't",
    right: "Correct!",
    wrong: "Close. It's the other way around.",
    tally: (hits, total) => `You got ${hits} of ${total}`,
    next: "Next",
    finish: "See how I did",
    again: "Play again",
    seeAll: "See the full list",
    inside: {
      title: "It includes",
      items: [
        "Credit cards, their limits and what you owe on them",
        "Personal, car, home and business loans",
        "Days late and your category with the SBS, Peru's banking regulator",
        "Loans you guarantee for someone else",
        "Phone, utility and store debts, if the company reports them",
        "Formally protested debts, and which lenders checked your history",
      ],
    },
    outside: {
      title: "It usually leaves out",
      items: [
        "Your salary, which the bank looks at separately",
        "Your savings and your debit card",
        "Juntas, the savings circles",
        "Money you move through Yape or Plin, Peru's payment apps",
        "Debts to family, friends or informal lenders",
      ],
    },
  },
  life: {
    title: "Credit in real life",
    lead: "Schools rarely teach this. Here is how it works when it comes up with family, in the neighborhood and at work.",
    cards: [
      {
        name: "The junta or pandero",
        tag: "Saves, builds no history",
        text: "Ten people put in S/\u00a0300 a month, and each month one of them takes home S/\u00a03,000. It builds discipline, but it runs on trust, and nobody steps in if someone stops paying.",
        tip: "Join only with people you know, and write down amounts, dates and turns.",
      },
      {
        name: "“Lend me your name”",
        tag: "Risk to you",
        text: "A relative asks you to take out a loan or use your card for them. You do it out of love, but the debt and the late payments go on your history, not theirs.",
        tip: "If you want to help, lend only an amount you could afford to lose.",
      },
      {
        name: "The gota a gota",
        tag: "Danger",
        text: "Fast money with only an ID, from a flyer or an app. They collect daily, the interest is abusive, and it often ends in threats.",
        tip: "Check the lender on the SBS website. If you are threatened in Peru, report it on 1818.",
      },
      {
        name: "The grati",
        tag: "Your best chance",
        text: "If you're on payroll in Peru, this bonus salary arrives in mid-July and mid-December. A single payment toward expensive debt can save you months of interest.",
        tip: "Split it before it arrives: debt, savings and something you enjoy.",
      },
      {
        name: "The store card",
        tag: "It counts too",
        text: "The one you signed up for at checkout to get a discount is a credit card. A late payment there goes on your history too.",
        tip: "If you don't use it, ask about the annual fee and cancel it in writing.",
      },
      {
        name: "Working for yourself",
        tag: "You can prove it",
        text: "Without pay slips, what convinces a lender is a pattern: freelance receipts, recorded sales and steady deposits over several months.",
        tip: "Get paid into one account and keep your statements.",
      },
    ],
  },
  calculator: {
    title: "What does that debt really cost?",
    lead: "Try it with your own card and see what changes if you add part of your grati. The amounts are an example: change them to yours.",
    debt: "Debt today (S/)",
    rate: "Annual interest rate, TEA (%)",
    rateHelp: "It's on your card statement.",
    payment: "Fixed monthly payment (S/)",
    extra: "One-off payment today, such as your grati (S/)",
    invalid: "Fill in the amounts as numbers to see the result.",
    never: (minimum) => `At that amount the debt doesn't go down. You need more than S/\u00a0${minimum} a month just to cover the interest.`,
    outcome: (months) => (months === 0 ? "You pay it off today" : months === 1 ? "Done in 1 month" : `Done in ${months} months`),
    interest: (amount) => `You pay S/\u00a0${amount} in interest.`,
    saved: (months, amount) => `That payment gets you there ${months === 1 ? "1 month" : `${months} months`} sooner and saves S/\u00a0${amount} in interest.`,
    note: "Approximate. It leaves out fees, insurance and new purchases.",
    chart: "What you owe, month by month",
    plain: "Your fixed payment only",
    boosted: "With today's one-off payment",
    months: (months) => (months === 1 ? "1 month" : `${months} months`),
  },
  sbs: {
    title: "Your SBS category is not the same as your score",
    lead: "The SBS, Peru's banking regulator, gathers what lenders report. They place you in one of five categories based on how many days late you are. These are the ones for consumer credit, such as cards and personal loans.",
    slider: "Days late",
    days: (days) => (days === 1 ? "1 day" : days > 120 ? "More than 120 days" : `${days} days`),
    categories: [
      { name: "Normal", days: "up to 8 days" },
      { name: "Potential problems (CPP)", days: "9 to 30 days" },
      { name: "Substandard (Deficiente)", days: "31 to 60 days" },
      { name: "Doubtful (Dudoso)", days: "61 to 120 days" },
      { name: "Loss (Pérdida)", days: "over 120 days" },
    ],
  },
  reports: {
    title: "See your information for free",
    items: [
      {
        name: "Infocorp (Equifax)",
        text: "You can request one free report a year. You sign up with your Peruvian ID (DNI) and verify your identity. It includes debts reported from outside the banks, such as phone bills.",
        cta: "Go to Equifax Peru",
      },
      {
        name: "SBS debt report",
        text: "It shows your debts and your category with the lenders the SBS supervises. It doesn't cover debts with companies outside the financial system.",
        cta: "Go to the SBS",
      },
    ],
    error: {
      question: "Do you see a debt that isn't yours?",
      answer: "Save the report and file a claim with the lender that reported it and with the credit bureau.",
    },
  },
  glossary: {
    title: "Words you will come across",
    items: [
      { term: "Línea de crédito (credit limit)", meaning: "The most your card lets you use. It is borrowed money, not part of your salary." },
      { term: "Pago mínimo (minimum payment)", meaning: "The least you can pay without being late. The rest keeps earning interest." },
      { term: "TEA and TCEA", meaning: "TEA is only the annual interest. TCEA also adds fees and insurance. Always compare using the TCEA." },
      { term: "Fecha de cierre (closing date)", meaning: "The day your statement closes. Anything you buy afterwards goes on the next one." },
      { term: "Reprogramar (reschedule)", meaning: "Changing the dates or installments of your loan with the lender when you have a temporary problem." },
      { term: "Central de riesgo (credit bureau)", meaning: "An organization that collects your record of debts and payments. Being “in Infocorp” isn't bad: what you pay on time is there too." },
    ],
  },
  disclaimer:
    "Know your credit is an independent educational project. It is not affiliated with the SBS, Equifax or any bank, and it doesn't replace financial advice.",
  sources: "Sources (in Spanish), reviewed in December 2026",
};
