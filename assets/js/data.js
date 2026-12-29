/* ============================================================
   NIRBHAR — Seed data for the checkpoint 1 prototype
   Everything here is fictional demo content.
   Shared file: only Track 1 (lead) should edit it.
   ============================================================ */
(function () {
  'use strict';

  const plans = [
    {
      id: 'term-essential',
      name: 'Term Life Essential',
      category: 'Term Life',
      filter: 'term',
      icon: 'shield',
      tone: 'forest',
      badge: 'Most popular',
      featured: true,
      rate: 28,
      minCoverage: 2500000,
      maxCoverage: 15000000,
      stepCoverage: 500000,
      defaultCoverage: 5000000,
      minAge: 18,
      maxAge: 60,
      termOptions: [15, 20, 25, 30],
      defaultTerm: 20,
      tagline: 'Straightforward protection for the people who depend on you.',
      description:
        'Pure life cover with a premium that stays level for the full term. If something happens to you, your family receives a tax-free lump sum to cover loans, daily expenses and future plans.',
      features: [
        'Life cover from ৳25 lakh up to ৳1.5 crore',
        'Accidental death benefit included',
        'Level premium for the whole term',
        'Optional critical illness rider'
      ],
      bestFor: 'Young families and first-time buyers',
      waitingPeriod: '30 days (accidental cover starts on day one)',
      status: 'Published'
    },
    {
      id: 'whole-life-secure',
      name: 'Whole Life Secure',
      category: 'Whole Life',
      filter: 'whole',
      icon: 'umbrella',
      tone: 'gold',
      badge: 'Lifelong cover',
      featured: true,
      rate: 118,
      minCoverage: 1000000,
      maxCoverage: 10000000,
      stepCoverage: 500000,
      defaultCoverage: 3000000,
      minAge: 18,
      maxAge: 55,
      termOptions: [20, 25, 30],
      defaultTerm: 25,
      tagline: 'Protection that stays with you, not just for a set number of years.',
      description:
        'Cover that lasts for life with a guaranteed cash value you can borrow against or receive when you retire. Premiums are paid for the term you choose, while protection continues.',
      features: [
        'Lifelong protection up to age 85',
        'Guaranteed cash value builds over time',
        'Policy loan available after 3 years',
        'Add family income or critical illness riders'
      ],
      bestFor: 'Long-term planners and breadwinners',
      waitingPeriod: '90 days for natural causes; accidents covered from day one',
      status: 'Published'
    },
    {
      id: 'family-protection-plus',
      name: 'Family Protection Plus',
      category: 'Family Protection',
      filter: 'family',
      icon: 'heart',
      tone: 'rose',
      badge: 'Best for parents',
      featured: true,
      rate: 36,
      minCoverage: 2500000,
      maxCoverage: 20000000,
      stepCoverage: 500000,
      defaultCoverage: 6000000,
      minAge: 21,
      maxAge: 58,
      termOptions: [20, 25, 30],
      defaultTerm: 25,
      tagline: 'One plan that looks after school fees, rent and everyday life.',
      description:
        'A family-first plan that combines life cover with a monthly income benefit for your household if you are no longer there. Designed for parents with school-going children.',
      features: [
        'Life cover up to ৳2 crore',
        'Monthly family income benefit for 10 years',
        'Child education bonus on milestones',
        'Spouse cover can be added at 50% extra'
      ],
      bestFor: 'Parents with children under 18',
      waitingPeriod: '30 days (accidental cover starts on day one)',
      status: 'Published'
    },
    {
      id: 'endowment-savings',
      name: 'Endowment Savings Plan',
      category: 'Savings + Protection',
      filter: 'savings',
      icon: 'wallet',
      tone: 'teal',
      badge: 'Maturity benefit',
      featured: false,
      rate: 140,
      minCoverage: 500000,
      maxCoverage: 5000000,
      stepCoverage: 250000,
      defaultCoverage: 1500000,
      minAge: 18,
      maxAge: 55,
      termOptions: [15, 20, 25],
      defaultTerm: 20,
      tagline: 'Protect today and build a guaranteed savings pot for tomorrow.',
      description:
        'A traditional endowment plan that pays a maturity benefit if you see out the term, or the full sum assured to your family if the unexpected happens.',
      features: [
        'Guaranteed maturity payout plus bonuses',
        'Life cover for the full term',
        'Flexible premium payment frequency',
        'Optional waiver of premium rider'
      ],
      bestFor: 'People who want protection and disciplined savings together',
      waitingPeriod: '90 days for natural causes; accidents covered from day one',
      status: 'Published'
    },
    {
      id: 'critical-illness-shield',
      name: 'Critical Illness Shield',
      category: 'Critical Illness',
      filter: 'health',
      icon: 'activity',
      tone: 'blue',
      badge: 'Lump-sum payout',
      featured: false,
      rate: 65,
      minCoverage: 500000,
      maxCoverage: 5000000,
      stepCoverage: 250000,
      defaultCoverage: 2000000,
      minAge: 18,
      maxAge: 55,
      termOptions: [10, 15, 20],
      defaultTerm: 15,
      tagline: 'A financial cushion when a serious diagnosis changes everything.',
      description:
        'Pays a lump sum when you are diagnosed with one of 32 covered critical illnesses. Use the money for treatment, recovery or everyday bills while you focus on getting better.',
      features: [
        'Covers 32 major conditions including cancer and stroke',
        'Lump-sum payment — no hospital bills to submit',
        'Survival period of 30 days after diagnosis',
        'Adds a second-claim option for a related condition'
      ],
      bestFor: 'Self-employed people and anyone without employer health cover',
      waitingPeriod: '90 days from policy start',
      status: 'Published'
    },
    {
      id: 'child-future-builder',
      name: 'Child Future Builder',
      category: 'Child Plan',
      filter: 'child',
      icon: 'graduation',
      tone: 'purple',
      badge: 'Education ready',
      featured: false,
      rate: 96,
      minCoverage: 500000,
      maxCoverage: 5000000,
      stepCoverage: 250000,
      defaultCoverage: 2000000,
      minAge: 25,
      maxAge: 55,
      termOptions: [15, 20, 25],
      defaultTerm: 20,
      tagline: 'Make sure their dreams stay funded, whatever happens to you.',
      description:
        'Build a dedicated education fund for your child with automatic payouts at school, college and university milestones — and life cover that keeps the plan on track.',
      features: [
        'Guaranteed payouts at education milestones',
        'Waiver of premium if the parent passes away',
        'Life cover for the earning parent',
        'Option to add a second child to the same plan'
      ],
      bestFor: 'Parents planning for higher education',
      waitingPeriod: '90 days for natural causes; accidents covered from day one',
      status: 'Published'
    }
  ];

  const faqs = [
    {
      q: 'What is life insurance, in plain language?',
      a: 'Life insurance is an agreement where you pay a regular premium and, in return, the insurer pays a fixed amount to the people you choose if you pass away during the policy term. Some plans also build savings or pay out when you are diagnosed with a serious illness.'
    },
    {
      q: 'How much cover do I actually need?',
      a: 'A common starting point is 10 to 15 times your annual income, plus any large loans you want to clear. Try the premium calculator with a few different cover amounts to see what fits your monthly budget.'
    },
    {
      q: 'Which documents are needed to apply?',
      a: 'For most plans you will need a copy of your National ID, a recent income or salary certificate, and a passport-size photo. Depending on the cover amount, the insurer may also ask for a medical check-up.'
    },
    {
      q: 'How can I pay my premium?',
      a: 'Our prototype supports bKash, Nagad, Rocket, debit or credit card, and internet banking. In checkpoint 1 the payment screens are a simulated demo — no real money moves.'
    },
    {
      q: 'How long does a claim take?',
      a: 'Once all documents are received, straightforward claims are reviewed within 5 to 7 working days. You can follow every step from your claim status page, and we notify you when a decision is made.'
    },
    {
      q: 'Can I change my nominee later?',
      a: 'Yes. You can update your nominee from your profile at any time. Changes made through the prototype are stored only in this browser for demonstration.'
    },
    {
      q: 'What happens if I miss a premium?',
      a: 'There is a 30-day grace period after each due date. If a premium is still unpaid after that, the policy may lapse. You can see the status of every policy in your dashboard.'
    },
    {
      q: 'Is my personal data safe in this prototype?',
      a: 'This is an academic prototype. Accounts, documents and payments are simulated in your browser using local storage and are not connected to a real insurer or payment provider.'
    }
  ];

  const testimonials = [
    {
      quote:
        'I always thought life insurance was paperwork and jargon. I compared three plans in ten minutes and finally understood what I was buying.',
      name: 'Nusrat Jahan',
      role: 'Teacher, Dhaka',
      plan: 'Endowment Savings Plan',
      initials: 'NJ'
    },
    {
      quote:
        'The premium calculator helped me choose a cover that fits my salary. The application steps were clear and I always knew what was next.',
      name: 'Sabbir Ahmed',
      role: 'Software engineer, Chattogram',
      plan: 'Whole Life Secure',
      initials: 'SA'
    },
    {
      quote:
        'I filed a claim from my phone and could see every update. The quiz rewards are a nice touch too — I finally understand how nominees work.',
      name: 'Farhana Kabir',
      role: 'Small business owner, Sylhet',
      plan: 'Family Protection Plus',
      initials: 'FK'
    }
  ];

  const quiz = [
    {
      id: 'q1',
      question: 'What is the main purpose of life insurance?',
      options: [
        'To grow your money in the stock market',
        'To financially protect your loved ones if you pass away',
        'To replace a savings account',
        'To avoid paying tax completely'
      ],
      answer: 1,
      explanation:
        'Life insurance gives your nominees a lump sum or regular income if you pass away during the cover period. Savings plans add a maturity benefit, but protection is always the core.'
    },
    {
      id: 'q2',
      question: 'Which two factors usually affect your premium the most?',
      options: [
        'Your favourite colour and city',
        'Your age and health',
        'Your phone model and email provider',
        'The day of the week you apply'
      ],
      answer: 1,
      explanation:
        'Younger, healthier applicants generally pay less because their risk of illness or death during the term is lower.'
    },
    {
      id: 'q3',
      question: 'Who is a nominee in a life insurance policy?',
      options: [
        'The insurance agent who sells the plan',
        'The person who receives the payout if the policyholder passes away',
        'The bank that collects your premium',
        'The doctor who certifies the claim'
      ],
      answer: 1,
      explanation:
        'A nominee is the person you name to receive the policy benefits. Keep this detail up to date, especially after marriage or a change in family circumstances.'
    },
    {
      id: 'q4',
      question: 'What does a waiting period mean?',
      options: [
        'The time you must wait before your first premium is due',
        'A period at the start of a policy when certain causes are not covered yet',
        'The time between two job interviews',
        'The time it takes to download your policy document'
      ],
      answer: 1,
      explanation:
        'Most plans apply a short waiting period — often 30 or 90 days — before natural-cause or illness claims are covered. Accidental cover usually starts on day one.'
    },
    {
      id: 'q5',
      question: 'Which of these is a formal request to receive a policy benefit?',
      options: ['A premium receipt', 'A claim', 'A nominee change', 'A free look cancellation'],
      answer: 1,
      explanation:
        'A claim is how you ask the insurer to pay a benefit — for example after hospitalisation or the loss of a loved one. Supporting documents help speed up the review.'
    },
    {
      id: 'q6',
      question: 'What is term life insurance?',
      options: [
        'Cover that lasts for a fixed number of years and has no cash value',
        'A savings account with a debit card',
        'Insurance that only covers hospital bills',
        'A plan that invests entirely in shares'
      ],
      answer: 0,
      explanation:
        'Term plans provide pure protection for a chosen period, such as 20 years. Because there is no savings component, term cover is usually the most affordable way to buy a large cover amount.'
    }
  ];

  const data = {
    brand: {
      name: 'NIRBHAR',
      tagline: 'Your Future, Our responsibility',
      phone: '+880 1700-000000',
      email: 'hello@nirbhar.test',
      address: 'Level 4, 27 Kemal Ataturk Avenue, Banani, Dhaka 1213'
    },
    plans,
    faqs,
    testimonials,
    quiz,
    paymentMethods: [
      { id: 'bkash', name: 'bKash', hint: 'Mobile banking', color: '#E2136E', icon: 'smartphone' },
      { id: 'nagad', name: 'Nagad', hint: 'Mobile banking', color: '#F6921E', icon: 'smartphone' },
      { id: 'rocket', name: 'Rocket', hint: 'Mobile banking', color: '#8C3494', icon: 'smartphone' },
      { id: 'card', name: 'Card', hint: 'Visa / Mastercard', color: '#1F4B99', icon: 'credit-card' },
      { id: 'internet', name: 'Internet banking', hint: 'Bank transfer', color: '#0F6B57', icon: 'landmark' }
    ],
    seedState: {
      version: 1,
      session: null,
      plans: plans.map((plan) => ({ ...plan })),
      users: [
        {
          id: 'u-1001',
          role: 'customer',
          name: 'Ayesha Rahman',
          email: 'customer@nirbhar.test',
          phone: '+880 1712-345678',
          password: 'demo1234',
          dob: '1994-06-14',
          gender: 'Female',
          occupation: 'Product designer',
          monthlyIncome: 95000,
          address: 'House 12, Road 5, Dhanmondi, Dhaka 1209',
          division: 'Dhaka',
          nid: '1994 1234 567 890',
          nominee: {
            name: 'Tanvir Rahman',
            relation: 'Spouse',
            phone: '+880 1811-223344',
            share: 100
          },
          status: 'Active',
          joinedAt: '2026-03-01'
        },
        {
          id: 'u-1002',
          role: 'customer',
          name: 'Sabbir Ahmed',
          email: 'sabbir@example.test',
          phone: '+880 1715-882211',
          password: 'demo1234',
          dob: '1988-02-09',
          gender: 'Male',
          occupation: 'Software engineer',
          monthlyIncome: 140000,
          address: 'Flat 6B, Road 2, Khulshi, Chattogram',
          division: 'Chattogram',
          nid: '1988 7712 004 221',
          nominee: { name: 'Rumana Ahmed', relation: 'Spouse', phone: '+880 1812-774455', share: 100 },
          status: 'Active',
          joinedAt: '2026-07-12'
        },
        {
          id: 'u-1003',
          role: 'customer',
          name: 'Nusrat Jahan',
          email: 'nusrat@example.test',
          phone: '+880 1911-445566',
          password: 'demo1234',
          dob: '1991-09-23',
          gender: 'Female',
          occupation: 'School teacher',
          monthlyIncome: 52000,
          address: 'House 8, Block C, Uttara, Dhaka 1230',
          division: 'Dhaka',
          nid: '1991 4420 118 776',
          nominee: { name: 'Abdul Karim', relation: 'Father', phone: '+880 1711-665544', share: 100 },
          status: 'Active',
          joinedAt: '2026-09-05'
        },
        {
          id: 'u-1004',
          role: 'customer',
          name: 'Farhan Kabir',
          email: 'farhan@example.test',
          phone: '+880 1813-778899',
          password: 'demo1234',
          dob: '1986-12-02',
          gender: 'Male',
          occupation: 'Small business owner',
          monthlyIncome: 120000,
          address: '24 Zindabazar, Sylhet 3100',
          division: 'Sylhet',
          nid: '1986 9031 554 108',
          nominee: { name: 'Farzana Kabir', relation: 'Spouse', phone: '+880 1713-221100', share: 100 },
          status: 'Active',
          joinedAt: '2026-10-18'
        },
        {
          id: 'u-1005',
          role: 'customer',
          name: 'Jannatul Ferdous',
          email: 'jannatul@example.test',
          phone: '+880 1614-220099',
          password: 'demo1234',
          dob: '1996-04-17',
          gender: 'Female',
          occupation: 'Freelance writer',
          monthlyIncome: 38000,
          address: 'House 3, Road 9, Banani, Dhaka 1213',
          division: 'Dhaka',
          nid: '1996 5501 882 340',
          nominee: { name: 'Mariam Ferdous', relation: 'Sister', phone: '+880 1614-220011', share: 100 },
          status: 'Inactive',
          joinedAt: '2024-02-20'
        }
      ],
      admins: [
        {
          id: 'a-1001',
          role: 'admin',
          name: 'Nirbhar Admin',
          email: 'admin@nirbhar.test',
          password: 'admin1234'
        }
      ],
      applications: [
        {
          id: 'APP-2026-0148',
          userId: 'u-1001',
          planId: 'term-essential',
          planName: 'Term Life Essential',
          coverage: 7500000,
          term: 25,
          monthlyPremium: 2910,
          status: 'Under review',
          submittedAt: '2026-12-22T10:30:00',
          documents: ['National ID.pdf', 'Income certificate.pdf'],
          nominee: { name: 'Tanvir Rahman', relation: 'Spouse', phone: '+880 1811-223344' },
          health: { height: '165 cm', weight: '58 kg', smoker: 'No', conditions: 'None' },
          note: ''
        },
        {
          id: 'APP-2026-0144',
          userId: 'u-1001',
          planId: 'whole-life-secure',
          planName: 'Whole Life Secure',
          coverage: 3000000,
          term: 25,
          monthlyPremium: 5170,
          status: 'Action required',
          submittedAt: '2026-12-18T14:10:00',
          documents: ['National ID.pdf'],
          nominee: { name: 'Tanvir Rahman', relation: 'Spouse', phone: '+880 1811-223344' },
          health: { height: '165 cm', weight: '58 kg', smoker: 'No', conditions: 'None' },
          note: 'Please upload a clear copy of your income certificate.'
        },
        {
          id: 'APP-2026-0132',
          userId: 'u-1004',
          planId: 'endowment-savings',
          planName: 'Endowment Savings Plan',
          coverage: 2000000,
          term: 20,
          monthlyPremium: 4340,
          status: 'Approved',
          submittedAt: '2026-12-10T09:45:00',
          documents: ['National ID.pdf', 'Trade licence.pdf', 'Income certificate.pdf'],
          nominee: { name: 'Farzana Kabir', relation: 'Spouse', phone: '+880 1713-221100' },
          health: { height: '173 cm', weight: '78 kg', smoker: 'No', conditions: 'None' },
          note: 'Welcome to NIRBHAR. Your policy is now active.'
        },
        {
          id: 'APP-2026-0151',
          userId: 'u-1003',
          planId: 'critical-illness-shield',
          planName: 'Critical Illness Shield',
          coverage: 2500000,
          term: 15,
          monthlyPremium: 2210,
          status: 'Submitted',
          submittedAt: '2026-12-27T09:05:00',
          documents: ['National ID.pdf', 'Salary certificate.pdf'],
          nominee: { name: 'Abdul Karim', relation: 'Father', phone: '+880 1711-665544' },
          health: { height: '158 cm', weight: '55 kg', smoker: 'No', conditions: 'None' },
          note: ''
        },
        {
          id: 'APP-2026-0152',
          userId: 'u-1002',
          planId: 'child-future-builder',
          planName: 'Child Future Builder',
          coverage: 3000000,
          term: 20,
          monthlyPremium: 4180,
          status: 'Submitted',
          submittedAt: '2026-12-28T16:40:00',
          documents: ['National ID.pdf', 'Salary certificate.pdf'],
          nominee: { name: 'Rumana Ahmed', relation: 'Spouse', phone: '+880 1812-774455' },
          health: { height: '175 cm', weight: '74 kg', smoker: 'No', conditions: 'None' },
          note: ''
        },
        {
          id: 'APP-2026-0127',
          userId: 'u-1005',
          planId: 'term-essential',
          planName: 'Term Life Essential',
          coverage: 2500000,
          term: 20,
          monthlyPremium: 1100,
          status: 'Rejected',
          submittedAt: '2026-12-04T12:25:00',
          documents: ['National ID.pdf', 'Bank statement.pdf'],
          nominee: { name: 'Mariam Ferdous', relation: 'Sister', phone: '+880 1614-220011' },
          health: { height: '160 cm', weight: '52 kg', smoker: 'No', conditions: 'None' },
          note: 'Income proof does not match the declared monthly income.'
        }
      ],
      policies: [
        {
          id: 'POL-2026-00871',
          policyNumber: 'NIR-TL-00871',
          userId: 'u-1001',
          planId: 'term-essential',
          planName: 'Term Life Essential',
          coverage: 5000000,
          monthlyPremium: 1850,
          status: 'Active',
          startDate: '2026-03-01',
          nextDueDate: '2027-01-05',
          maturityDate: '2046-03-01',
          nominee: 'Tanvir Rahman',
          paidToDate: 16650,
          documents: ['Policy certificate', 'Terms & conditions', 'Premium schedule']
        },
        {
          id: 'POL-2026-00614',
          policyNumber: 'NIR-FP-00614',
          userId: 'u-1001',
          planId: 'family-protection-plus',
          planName: 'Family Protection Plus',
          coverage: 6000000,
          monthlyPremium: 2240,
          status: 'Active',
          startDate: '2026-08-01',
          nextDueDate: '2027-01-05',
          maturityDate: '2046-08-01',
          nominee: 'Tanvir Rahman',
          paidToDate: 8960,
          documents: ['Policy certificate', 'Family benefit schedule']
        },
        {
          id: 'POL-2025-00319',
          policyNumber: 'NIR-CI-00319',
          userId: 'u-1001',
          planId: 'critical-illness-shield',
          planName: 'Critical Illness Shield',
          coverage: 2000000,
          monthlyPremium: 1380,
          status: 'Lapsed',
          startDate: '2025-11-15',
          nextDueDate: '2026-11-15',
          maturityDate: '2035-11-15',
          nominee: 'Tanvir Rahman',
          paidToDate: 12420,
          documents: ['Policy certificate']
        },
        {
          id: 'POL-2026-00702',
          policyNumber: 'NIR-WL-00702',
          userId: 'u-1002',
          planId: 'whole-life-secure',
          planName: 'Whole Life Secure',
          coverage: 3000000,
          monthlyPremium: 4200,
          status: 'Active',
          startDate: '2026-07-12',
          nextDueDate: '2027-01-10',
          maturityDate: '2051-07-12',
          nominee: 'Rumana Ahmed',
          paidToDate: 25200,
          documents: ['Policy certificate', 'Terms & conditions']
        },
        {
          id: 'POL-2026-00755',
          policyNumber: 'NIR-EN-00755',
          userId: 'u-1003',
          planId: 'endowment-savings',
          planName: 'Endowment Savings Plan',
          coverage: 1500000,
          monthlyPremium: 2750,
          status: 'Active',
          startDate: '2026-09-05',
          nextDueDate: '2027-01-15',
          maturityDate: '2041-09-05',
          nominee: 'Abdul Karim',
          paidToDate: 11000,
          documents: ['Policy certificate']
        },
        {
          id: 'POL-2026-00810',
          policyNumber: 'NIR-CF-00810',
          userId: 'u-1004',
          planId: 'child-future-builder',
          planName: 'Child Future Builder',
          coverage: 2000000,
          monthlyPremium: 2380,
          status: 'Active',
          startDate: '2026-10-18',
          nextDueDate: '2027-01-20',
          maturityDate: '2041-10-18',
          nominee: 'Farzana Kabir',
          paidToDate: 7140,
          documents: ['Policy certificate', 'Education payout schedule']
        },
        {
          id: 'POL-2024-00195',
          policyNumber: 'NIR-TL-00195',
          userId: 'u-1005',
          planId: 'term-essential',
          planName: 'Term Life Essential',
          coverage: 2500000,
          monthlyPremium: 920,
          status: 'Lapsed',
          startDate: '2024-02-20',
          nextDueDate: '2026-10-01',
          maturityDate: '2044-02-20',
          nominee: 'Mariam Ferdous',
          paidToDate: 18400,
          documents: ['Policy certificate']
        }
      ],
      payments: [
        { id: 'PAY-2026-12899', userId: 'u-1001', policyId: 'POL-2026-00871', policyName: 'Term Life Essential', planId: 'term-essential', amount: 1850, method: 'bKash', status: 'Failed', date: '2026-12-05T09:08:00', receiptNo: '', period: 'December 2026' },
        { id: 'PAY-2026-12981', userId: 'u-1001', policyId: 'POL-2026-00871', policyName: 'Term Life Essential', planId: 'term-essential', amount: 1850, method: 'bKash', status: 'Paid', date: '2026-12-05T09:12:00', receiptNo: 'RCPT-12981', period: 'December 2026' },
        { id: 'PAY-2026-12982', userId: 'u-1001', policyId: 'POL-2026-00614', policyName: 'Family Protection Plus', planId: 'family-protection-plus', amount: 2240, method: 'Nagad', status: 'Paid', date: '2026-12-05T09:18:00', receiptNo: 'RCPT-12982', period: 'December 2026' },
        { id: 'PAY-2026-12590', userId: 'u-1001', policyId: 'POL-2026-00871', policyName: 'Term Life Essential', planId: 'term-essential', amount: 1850, method: 'bKash', status: 'Paid', date: '2026-11-05T08:45:00', receiptNo: 'RCPT-12590', period: 'November 2026' },
        { id: 'PAY-2026-12591', userId: 'u-1001', policyId: 'POL-2026-00614', policyName: 'Family Protection Plus', planId: 'family-protection-plus', amount: 2240, method: 'Rocket', status: 'Paid', date: '2026-11-05T08:52:00', receiptNo: 'RCPT-12591', period: 'November 2026' },
        { id: 'PAY-2026-12140', userId: 'u-1001', policyId: 'POL-2026-00871', policyName: 'Term Life Essential', planId: 'term-essential', amount: 1850, method: 'Card', status: 'Paid', date: '2026-10-05T19:20:00', receiptNo: 'RCPT-12140', period: 'October 2026' },
        { id: 'PAY-2026-12141', userId: 'u-1001', policyId: 'POL-2026-00614', policyName: 'Family Protection Plus', planId: 'family-protection-plus', amount: 2240, method: 'bKash', status: 'Paid', date: '2026-10-05T19:26:00', receiptNo: 'RCPT-12141', period: 'October 2026' },
        { id: 'PAY-2026-11720', userId: 'u-1001', policyId: 'POL-2026-00871', policyName: 'Term Life Essential', planId: 'term-essential', amount: 1850, method: 'bKash', status: 'Paid', date: '2026-09-05T10:05:00', receiptNo: 'RCPT-11720', period: 'September 2026' },
        { id: 'PAY-2026-11721', userId: 'u-1001', policyId: 'POL-2026-00614', policyName: 'Family Protection Plus', planId: 'family-protection-plus', amount: 2240, method: 'Nagad', status: 'Paid', date: '2026-09-05T10:11:00', receiptNo: 'RCPT-11721', period: 'September 2026' },
        { id: 'PAY-2026-11330', userId: 'u-1001', policyId: 'POL-2026-00871', policyName: 'Term Life Essential', planId: 'term-essential', amount: 1850, method: 'Card', status: 'Paid', date: '2026-08-05T07:58:00', receiptNo: 'RCPT-11330', period: 'August 2026' },
        { id: 'PAY-2026-11331', userId: 'u-1001', policyId: 'POL-2026-00614', policyName: 'Family Protection Plus', planId: 'family-protection-plus', amount: 2240, method: 'bKash', status: 'Paid', date: '2026-08-05T08:04:00', receiptNo: 'RCPT-11331', period: 'August 2026' },
        { id: 'PAY-2026-13105', userId: 'u-1002', policyId: 'POL-2026-00702', policyName: 'Whole Life Secure', planId: 'whole-life-secure', amount: 4200, method: 'Internet banking', status: 'Paid', date: '2026-12-10T11:30:00', receiptNo: 'RCPT-13105', period: 'December 2026' },
        { id: 'PAY-2026-13120', userId: 'u-1003', policyId: 'POL-2026-00755', policyName: 'Endowment Savings Plan', planId: 'endowment-savings', amount: 2750, method: 'Nagad', status: 'Paid', date: '2026-12-15T15:22:00', receiptNo: 'RCPT-13120', period: 'December 2026' },
        { id: 'PAY-2026-13148', userId: 'u-1004', policyId: 'POL-2026-00810', policyName: 'Child Future Builder', planId: 'child-future-builder', amount: 2380, method: 'Card', status: 'Pending', date: '2026-12-20T18:05:00', receiptNo: '', period: 'December 2026' }
      ],
      claims: [
        {
          id: 'CLM-2026-00418',
          userId: 'u-1001',
          policyId: 'POL-2026-00614',
          policyName: 'Family Protection Plus',
          type: 'Hospitalisation',
          amount: 45000,
          status: 'Under review',
          submittedAt: '2026-12-18T11:20:00',
          incidentDate: '2026-12-11',
          description: 'Three-day hospital stay for acute gastroenteritis.',
          documents: ['Discharge certificate.pdf', 'Hospital bill.pdf', 'Lab reports.pdf'],
          timeline: [
            { label: 'Claim submitted', date: '18 Dec 2026', done: true },
            { label: 'Documents verified', date: '20 Dec 2026', done: true },
            { label: 'Medical review', date: '22 Dec 2026', done: true, current: true },
            { label: 'Decision & settlement', date: 'Expected by 27 Dec 2026', done: false }
          ],
          note: ''
        },
        {
          id: 'CLM-2026-00351',
          userId: 'u-1001',
          policyId: 'POL-2026-00871',
          policyName: 'Term Life Essential',
          type: 'Accidental injury',
          amount: 32000,
          status: 'Approved',
          submittedAt: '2026-11-09T16:40:00',
          incidentDate: '2026-11-04',
          description: 'Fractured wrist after a bicycle accident. Emergency treatment and follow-up.',
          documents: ['Hospital bill.pdf', 'X-ray report.pdf', 'Police GD copy.pdf'],
          timeline: [
            { label: 'Claim submitted', date: '9 Nov 2026', done: true },
            { label: 'Documents verified', date: '11 Nov 2026', done: true },
            { label: 'Medical review', date: '18 Nov 2026', done: true },
            { label: 'Decision & settlement', date: '28 Nov 2026', done: true }
          ],
          note: 'Settlement of ৳32,000 sent to your bKash account.'
        },
        {
          id: 'CLM-2026-00426',
          userId: 'u-1002',
          policyId: 'POL-2026-00702',
          policyName: 'Whole Life Secure',
          type: 'Hospitalisation',
          amount: 68000,
          status: 'Submitted',
          submittedAt: '2026-12-26T13:15:00',
          incidentDate: '2026-12-20',
          description: 'Four-day admission for dengue with low platelet count.',
          documents: ['Hospital bill.pdf'],
          timeline: [
            { label: 'Claim submitted', date: '26 Dec 2026', done: true, current: true },
            { label: 'Documents verified', date: 'Pending', done: false },
            { label: 'Medical review', date: 'Pending', done: false },
            { label: 'Decision & settlement', date: 'Pending', done: false }
          ],
          note: ''
        },
        {
          id: 'CLM-2026-00390',
          userId: 'u-1004',
          policyId: 'POL-2026-00810',
          policyName: 'Child Future Builder',
          type: 'Critical illness',
          amount: 250000,
          status: 'Action required',
          submittedAt: '2026-12-08T10:05:00',
          incidentDate: '2026-11-29',
          description: 'Diagnosis of a covered heart condition. Claim filed under the critical illness rider.',
          documents: ['Hospital discharge summary.pdf'],
          timeline: [
            { label: 'Claim submitted', date: '8 Dec 2026', done: true },
            { label: 'Documents verified', date: '11 Dec 2026', done: true, current: true },
            { label: 'Medical review', date: 'Awaiting document', done: false },
            { label: 'Decision & settlement', date: 'Pending', done: false }
          ],
          note: 'Please upload the specialist diagnosis report and angiography summary.'
        },
        {
          id: 'CLM-2026-00265',
          userId: 'u-1003',
          policyId: 'POL-2026-00755',
          policyName: 'Endowment Savings Plan',
          type: 'Hospitalisation',
          amount: 28000,
          status: 'Approved',
          submittedAt: '2026-11-02T09:30:00',
          incidentDate: '2026-10-27',
          description: 'Two-day hospital stay for a minor surgical procedure.',
          documents: ['Discharge certificate.pdf', 'Hospital bill.pdf'],
          timeline: [
            { label: 'Claim submitted', date: '2 Nov 2026', done: true },
            { label: 'Documents verified', date: '4 Nov 2026', done: true },
            { label: 'Medical review', date: '9 Nov 2026', done: true },
            { label: 'Decision & settlement', date: '15 Nov 2026', done: true }
          ],
          note: 'Settlement of ৳28,000 sent to your Nagad account.'
        }
      ],
      notifications: [
        { id: 'NTF-1001', userId: 'u-1001', title: 'Application is under review', body: 'APP-2026-0148 (Term Life Essential) is being reviewed by our underwriting team.', date: '2026-12-22T10:35:00', read: false, type: 'application' },
        { id: 'NTF-1002', userId: 'u-1001', title: 'Claim medical review started', body: 'CLM-2026-00418 has moved to medical review. No action is needed from you right now.', date: '2026-12-22T09:10:00', read: false, type: 'claim' },
        { id: 'NTF-1003', userId: 'u-1001', title: 'Payment received', body: 'We received ৳1,850 for Term Life Essential (December 2026). Your receipt is ready.', date: '2026-12-05T09:12:00', read: true, type: 'payment' },
        { id: 'NTF-1004', userId: 'u-1001', title: 'Action needed on your application', body: 'Please upload a clear copy of your income certificate for APP-2026-0144.', date: '2026-12-19T11:00:00', read: true, type: 'application' },
        { id: 'NTF-1005', userId: 'u-1002', title: 'Claim submitted successfully', body: 'We received CLM-2026-00426 and will verify your documents within 2 working days.', date: '2026-12-26T13:16:00', read: false, type: 'claim' },
        { id: 'NTF-1006', userId: 'u-1004', title: 'More documents needed', body: 'Please upload the specialist diagnosis report for CLM-2026-00390.', date: '2026-12-11T15:30:00', read: false, type: 'claim' }
      ],
      rewards: {
        'u-1001': {
          points: 1240,
          level: 'Silver Saver',
          streak: 4,
          quizzesTaken: 6,
          badges: ['First quiz', 'Premium pro', 'Terms & conditions', 'Claim confident'],
          history: [
            { date: '2026-12-21', title: 'Completed: Protecting your income', points: 80 },
            { date: '2026-12-14', title: 'Completed: Nominees explained', points: 80 },
            { date: '2026-12-07', title: '4-week learning streak', points: 150 }
          ]
        },
        'u-1002': { points: 640, level: 'Bronze Learner', streak: 2, quizzesTaken: 3, badges: ['First quiz'], history: [] },
        'u-1003': { points: 380, level: 'Bronze Learner', streak: 1, quizzesTaken: 2, badges: ['First quiz'], history: [] },
        'u-1004': { points: 520, level: 'Bronze Learner', streak: 2, quizzesTaken: 2, badges: ['First quiz', 'Premium pro'], history: [] }
      }
    }
  };

  window.NIRBHAR_DATA = data;
})();
