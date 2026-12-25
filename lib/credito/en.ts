import type { Content } from "./content";

// Peruvian terms (junta, grati, gota a gota) stay in Spanish with a short
// explanation, because those are the words people see and hear in Peru.
export const en: Content = {
  locale: "en-US",
  switchLabel: "Language",
  title: "Know your credit",
  intro:
    "Answer a few short questions and get a plan built around how credit works in everyday Peru: savings circles, store cards, freelance income and the bonus salaries of July and December.",
  privacy: "We don't ask for your ID number or your name. Your answers never leave your browser.",
  quiz: {
    label: "Assessment",
    progress: (step, total) => `Question ${step} of ${total}`,
    back: "Back",
    next: "Continue",
    nothing: "None of these",
    noCard: "I don't have a card",
    line: "Total limit on your cards (S/)",
    debt: "What you owe on them today (S/)",
    usage: (percent) => `You're using ${percent}% of your limit.`,
    invalid: "Enter your limit and your balance as numbers. If you owe nothing, enter 0.",
    questions: {
      time: {
        text: "How long ago did you get your first loan or credit card?",
        help: "Store cards count, and so do loans from banks, cajas (local savings banks) and finance companies.",
        options: { none: "I don't have one yet", new: "Less than a year ago", mid: "1 to 3 years ago", old: "More than 3 years ago" },
      },
      income: {
        text: "How do you get paid?",
        options: {
          payroll: "On payroll, with pay slips",
          receipts: "As a freelancer with receipts, or a registered business",
          cash: "On my own, in cash or through Yape and Plin",
          student: "I study or don't have my own income",
        },
      },
      situations: {
        text: "Which of these apply to you today?",
        help: "Choose all that apply. They are more common than they seem.",
        options: {
          junta: "I'm in a junta, a savings circle with people I know",
          gota: "I owe a gota a gota (illegal street lender) or an app I don't know well",
          lentName: "I took out a loan or lent my card to help someone",
          guarantor: "I'm the guarantor on someone else's loan",
          minimum: "I often pay only the minimum on my card",
          cashOut: "I withdraw cash with my credit card",
          dollars: "I have debt in dollars and earn in soles",
        },
      },
      late: {
        text: "How are your payments going?",
        options: {
          now: "I have an overdue payment today",
          past: "I'm up to date, but I was late in the past year",
          never: "I haven't been late in the past year",
        },
      },
      use: { text: "How much of your card limit are you using?", help: "Add up all your cards, store cards included. A rough amount is fine.", options: {} },
      load: {
        text: "How much of your monthly income goes to debt payments?",
        options: { low: "Less than a third", mid: "Between a third and a half", high: "More than half" },
      },
      lenders: {
        text: "How many lenders do you owe today?",
        help: "Count banks, cajas, finance companies and store cards.",
        options: { "0": "None", "1": "One", "2": "Two or three", "4": "Four or more" },
      },
      bill: {
        text: "Do you have any unpaid phone, internet or utility bills?",
        help: "Think about phone lines you stopped using, too.",
        options: { yes: "Yes", unsure: "I'm not sure", no: "No" },
      },
      report: {
        text: "Have you checked your credit report in the past year?",
        options: { yes: "Yes, and everything was right", error: "Yes, and I found a mistake", no: "No" },
      },
      goal: {
        text: "What do you want better credit for?",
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
    titles: {
      urgent: "Something needs your attention first",
      starting: "You're in time to start well",
      improving: "You're doing well, with room to improve",
      solid: "Your credit is on a good path",
    },
    factors: "Your factors",
    plan: "Your plan",
    planHelp: "From most to least impact, with when to do each step.",
    impact: { high: "High impact", medium: "Medium impact", gradual: "Gradual impact" },
    when: { week: "This week", month: "This month", quarter: "Next 3 months" },
    levels: {
      good: "Good",
      overdue: "Act today",
      recovering: "Recovering",
      noHistory: "No history yet",
      noCard: "No card",
      percent: (percent) => `${percent}% of your limit`,
      starting: "Not started",
      short: "Short history",
      building: "Building",
      noDebt: "No debt",
      heavy: "Heavy load",
      watch: "Keep an eye on it",
      unpaidBill: "Unpaid bill",
      illegalLender: "Risk to you",
      toConfirm: "To confirm",
    },
    advice: {
      gota: {
        title: "Get help leaving the gota a gota",
        detail: () =>
          "Your safety comes first. If you are being threatened in Peru, report it for free and in confidence on 1818, and keep messages and receipts. In immediate danger, call 105. Don't take another informal loan to pay this one.",
      },
      overdue: {
        title: "Catch up on the overdue payment",
        detail: () =>
          "If you can't pay it all, call the lender before the delay grows and ask about rescheduling. If you meet the conditions set by the SBS, Peru's banking regulator, rescheduling doesn't hurt your rating. Get everything in writing.",
      },
      bill: {
        title: "Pay the outstanding bill",
        detail: () => "Phone and utility companies can report you too. Keep the receipt and ask for a letter saying you owe nothing.",
      },
      reportError: {
        title: "Dispute the mistake in your report",
        detail: () => "File a claim with the lender that reported the debt and with the credit bureau. Attach your proof of payment.",
      },
      noNewDebt: {
        title: "Take on no more debt for now",
        detail: () =>
          "More than half of your income is already committed. Rank your debts by total annual cost (TCEA) and put any extra money toward the most expensive one.",
      },
      usageHigh: {
        title: "Bring down your card balance",
        detail: ({ percent, excess }) =>
          `You're using ${percent}%. To reach 30% you would need to pay off about S/\u00a0${excess}. Try the calculator below to see how long that takes.`,
      },
      usage: {
        title: "Move your card use closer to 30%",
        detail: ({ percent, excess }) => `You're using ${percent}%. Paying off about S/\u00a0${excess} would bring you to 30%.`,
      },
      streak: {
        title: "Protect your payment streak",
        detail: () => "Turn on automatic payments or set an alarm a few days before the due date. Every month on time adds to your history.",
      },
      lentName: {
        title: "Take control of the debt in your name",
        detail: () =>
          "To the bank, you are the one who owes. Ask that person to pay you a few days early, and pay the lender yourself. If it's a card, lower its limit or block it.",
      },
      startSmall: {
        title: "Start with a single product",
        detail: () =>
          "Compare cards with a low limit. Every card issuer in Peru must offer at least one with no annual fee, so ask for it. Use it for one fixed expense, such as your phone plan, and pay it in full each month.",
      },
      minimum: {
        title: "Pay more than the minimum",
        detail: () =>
          "The minimum keeps you from being late, but the rest keeps earning interest and your card use stays high. Set a larger amount and repeat it every month, even if it's only S/\u00a050 more.",
      },
      guarantor: {
        title: "Check on the loan you guarantee",
        detail: () =>
          "If the other person doesn't pay, you have to, and the loan shows up in your history. Ask for the payment schedule and a screenshot of each payment.",
      },
      cashOut: {
        title: "Stop withdrawing cash with your card",
        detail: () =>
          "You pay interest from the day you withdraw, even if you pay it back quickly. If you often need cash, compare the total cost of a loan at your bank or caja.",
      },
      fewerDebts: {
        title: "Cut down the number of debts",
        detail: () => "Finish the smallest balance first, or ask about consolidating. Accept only if the total annual cost (TCEA) goes down.",
      },
      budget: {
        title: "Make room in your budget",
        detail: () =>
          "Debt payments already take more than a third of your income. Avoid adding another, even for back to school, Fiestas Patrias or Christmas, until you finish one.",
      },
      dollars: {
        title: "Watch your dollar debt",
        detail: () =>
          "When the exchange rate goes up, so does your payment in soles. Pay off what you owe in dollars first, and move the subscriptions you can to soles.",
      },
      checkReport: {
        title: "Get your free report",
        detail: () => "It lets you confirm that your debts are recorded correctly and that nobody used your name. The links are further down.",
      },
      oldBills: {
        title: "Make sure you don't owe old bills",
        detail: () => "Check phone lines or services you canceled. A small forgotten debt can show up in your report.",
      },
      grati: {
        title: "Give your next grati a job",
        detail: () =>
          "The grati is the bonus salary paid in mid-July and mid-December. Decide today how much will go to your most expensive debt, before it disappears into shopping.",
      },
      proveIncome: {
        title: "Build proof of your income",
        detail: () =>
          "You can show what you earn without pay slips. Gather your freelance receipts or sales receipts and your bank statements from recent months. Deposit your sales in one account so the pattern is visible.",
      },
      patience: {
        title: "Give your history time",
        detail: () => "Keep your first product up to date and avoid applying for several loans at once.",
      },
      junta: {
        title: "Don't let your junta be your only plan",
        detail: () =>
          "It helps you save with discipline, but nobody supervises it and your contributions usually aren't reported, so they don't build credit history. When your turn comes, use the money to pay down expensive debt or start savings.",
      },
      keepGoing: {
        title: "Keep doing what you're doing",
        detail: () => "Pay on time, watch your card use and check your report once a year.",
      },
    },
    goalTitle: "With your goal in mind",
    goals: {
      first: "Before you apply for a card, check your report and choose a single application. Compare the total annual cost and the annual fee, not only the discounts.",
      home: "Mortgage lenders tend to look at years of good order. Pay down your consumer debt, save the down payment in an account in your name and keep proof of your income.",
      business: "Keep business money apart from your own, even if that only means two accounts. Record your sales, and compare banks, cajas and finance companies before you sign.",
      debtFree: "List every debt with its total annual cost and its payment. Pay all of them on time and put anything extra toward the most expensive one until it's gone. Then move to the next.",
    },
    disclaimer:
      "This assessment is an educational guide. It is not your official score and doesn't predict whether a bank will approve you. The order of the advice is our own judgment, because credit bureaus don't publish how much each factor counts.",
    copy: "Copy my plan",
    copied: "Copied. Paste it into your notes or WhatsApp.",
    copyFailed: "Your browser didn't allow copying. Select the text of the plan instead.",
    edit: "Change answers",
    restart: "Start over",
  },
  factors: {
    title: "The 5 factors that move your credit",
    lead: "The score from Infocorp, Peru's best-known credit report, runs from 0 to 999 and estimates how likely you are to meet your payments over the next year. A higher number means less risk.",
    items: {
      payments: {
        name: "Paying on time",
        why: "Late payments are a sign of risk and stay in your history.",
        tip: "Schedule the payment a few days before it's due.",
      },
      usage: {
        name: "Use of your limit",
        why: "What matters is how much you owe compared with your card limits.",
        tip: "Try not to go over 30% of your limit.",
      },
      history: {
        name: "Time and history",
        why: "With little information there is less to assess you on, even if you've never been late.",
        tip: "Start with a small product and pay it in full.",
      },
      load: {
        name: "Debt load",
        why: "Both the amount you owe and the number of lenders count.",
        tip: "Before you apply for more credit, add up all your monthly payments.",
      },
      outside: {
        name: "Debts outside the bank",
        why: "An unpaid phone or utility bill can show up in your report too.",
        tip: "When you cancel a service, ask for a letter saying you owe nothing.",
      },
    },
  },
  life: {
    title: "Credit in real life",
    lead: "Nobody teaches this in school. Here is how it works when it comes up with family, in the neighborhood and at work.",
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
    lead: "Try it with your own card and see what changes if you add part of your grati. The amounts below are an example.",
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
  },
  sbs: {
    title: "Your SBS category is not the same as your score",
    lead: "The SBS, Peru's banking regulator, gathers what lenders report. They place you in one of five categories based on how many days late you are. These are the ones for consumer credit, such as cards and personal loans.",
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
