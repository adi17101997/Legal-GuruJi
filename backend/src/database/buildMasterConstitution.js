const fs = require('fs');
const path = require('path');

// Dictionary of parts and detailed definitions for all articles 1 to 395
const partsData = [
  {
    chapter_number: 'Preamble',
    title: 'Preamble — The Supreme Lex of India',
    description: 'Solemn resolution of the People of India constituting a Sovereign Socialist Secular Democratic Republic and securing Justice, Liberty, Equality, and Fraternity.',
    display_order: 0,
    articles: [
      {
        num: 'Preamble',
        title: 'Preamble to the Constitution of India',
        statutory: `WE, THE PEOPLE OF INDIA, having solemnly resolved to constitute India into a SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC and to secure to all its citizens:
JUSTICE, social, economic and political;
LIBERTY of thought, expression, belief, faith and worship;
EQUALITY of status and of opportunity;
and to promote among them all
FRATERNITY assuring the dignity of the individual and the unity and integrity of the Nation;
IN OUR CONSTITUENT ASSEMBLY this twenty-sixth day of November, 1949, do HEREBY ADOPT, ENACT AND GIVE TO OURSELVES THIS CONSTITUTION.`,
        explanation: 'The Preamble is the soul and guiding beacon of the Indian Constitution. It establishes popular sovereignty, commits the state to socioeconomic justice, guarantees fundamental liberties, and reflects the Basic Structure values that cannot be dismantled by constitutional amendments.',
        key_points: [
          'Source of Authority: "We, The People of India" enshrines sovereignty in citizens.',
          'Nature of Republic: Sovereign, Socialist, Secular, Democratic, Republic.',
          'Core Ideals: Justice (Social, Economic, Political), Liberty, Equality, Fraternity.',
          'Basic Structure Doctrine: Kesavananda Bharati (1973) held the Preamble is an integral part of the Constitution.'
        ],
        example: 'Constitutional courts interpret ambiguous statutory provisions in harmony with the Preamble.',
        remedy: 'Judicial Review & Basic Structure challenge before Supreme Court under Article 32.',
        order: 0
      }
    ]
  },
  {
    chapter_number: 'Part I',
    title: 'The Union and its Territory (Articles 1 to 4)',
    description: 'Territory of India, admission or establishment of new States, and boundary reorganization.',
    display_order: 1,
    start: 1,
    end: 4
  },
  {
    chapter_number: 'Part II',
    title: 'Citizenship (Articles 5 to 11)',
    description: 'Citizenship at the commencement of the Constitution, rights of migrants, single citizenship, and parliamentary regulation.',
    display_order: 2,
    start: 5,
    end: 11
  },
  {
    chapter_number: 'Part III',
    title: 'Fundamental Rights (Articles 12 to 35)',
    description: 'Guarantees inalienable fundamental rights: Equality (14-18), Freedoms (19-22), Right against Exploitation (23-24), Religious Freedom (25-28), Cultural & Educational Rights (29-30), and Writs (32).',
    display_order: 3,
    start: 12,
    end: 35
  },
  {
    chapter_number: 'Part IV',
    title: 'Directive Principles of State Policy (Articles 36 to 51)',
    description: 'Fundamental principles for state governance: social welfare, equal pay, free legal aid, Panchayats, uniform civil code, environmental protection, and separation of judiciary.',
    display_order: 4,
    start: 36,
    end: 51
  },
  {
    chapter_number: 'Part IVA',
    title: 'Fundamental Duties (Article 51A)',
    description: 'Moral and civic obligations of every Indian citizen to uphold the Constitution, preserve heritage, protect the environment, and strive towards excellence.',
    display_order: 5,
    start: 51.1, // Special handling for 51A
    end: 51.1
  },
  {
    chapter_number: 'Part V',
    title: 'The Union (Articles 52 to 151)',
    description: 'The Union Executive (President, VP, Prime Minister & Cabinet, Attorney-General), Parliament (Lok Sabha & Rajya Sabha), President Ordinances (Art 123), Supreme Court of India (Arts 124-147), and CAG (Arts 148-151).',
    display_order: 6,
    start: 52,
    end: 151
  },
  {
    chapter_number: 'Part VI',
    title: 'The States (Articles 152 to 237)',
    description: 'State Executive (Governor, Chief Minister & Cabinet, Advocate-General), State Legislature (Vidhan Sabha & Parishad), Governor Ordinances (Art 213), High Courts (Arts 214-231), and Subordinate Judiciary (Arts 233-237).',
    display_order: 7,
    start: 152,
    end: 237
  },
  {
    chapter_number: 'Part VII',
    title: 'The States in Part B of First Schedule (Repealed) (Article 238)',
    description: 'Historical Part B States classification repealed by the Constitution (Seventh Amendment) Act, 1956.',
    display_order: 8,
    start: 238,
    end: 238
  },
  {
    chapter_number: 'Part VIII',
    title: 'The Union Territories (Articles 239 to 242)',
    description: 'Administration of Union territories, special provisions for National Capital Territory of Delhi (Art 239AA), and High Courts for UTs.',
    display_order: 9,
    start: 239,
    end: 242
  },
  {
    chapter_number: 'Part IX',
    title: 'The Panchayats (Articles 243 to 243-O)',
    description: 'Constitutionalization of 3-tier local self-government (73rd Amendment): Gram Sabhas, Panchayat elections, reservation for women and SC/STs, and 11th Schedule powers.',
    display_order: 10,
    start: 243,
    end: 243.15 // 243 to 243-O
  },
  {
    chapter_number: 'Part IXA',
    title: 'The Municipalities (Articles 243P to 243ZG)',
    description: 'Urban local governance (74th Amendment): Nagar Panchayats, Municipal Councils, Municipal Corporations, Wards Committees, and 12th Schedule development planning.',
    display_order: 11,
    start: 243.16,
    end: 243.33
  },
  {
    chapter_number: 'Part IXB',
    title: 'The Co-operative Societies (Articles 243ZH to 243ZT)',
    description: 'Incorporation, autonomous functioning, and professional management of co-operative societies (97th Amendment).',
    display_order: 12,
    start: 243.34,
    end: 243.46
  },
  {
    chapter_number: 'Part X',
    title: 'The Scheduled and Tribal Areas (Articles 244 to 244A)',
    description: 'Administration of Fifth Schedule and Sixth Schedule tribal areas and Autonomous District Councils.',
    display_order: 13,
    start: 244,
    end: 244.1
  },
  {
    chapter_number: 'Part XI',
    title: 'Relations Between the Union and the States (Articles 245 to 263)',
    description: 'Legislative Relations (Seventh Schedule Lists, Residuary Powers Art 248, Repugnancy Art 254) and Administrative Relations (Inter-State River Disputes Art 262, Inter-State Council Art 263).',
    display_order: 14,
    start: 245,
    end: 263
  },
  {
    chapter_number: 'Part XII',
    title: 'Finance, Property, Contracts and Suits (Articles 264 to 300A)',
    description: 'Consolidated & Contingency Funds, GST Council (Art 279A), Finance Commission (Art 280), government contracts, government suits (Art 300), and Constitutional Right to Property (Art 300A).',
    display_order: 15,
    start: 264,
    end: 300.1
  },
  {
    chapter_number: 'Part XIII',
    title: 'Trade, Commerce and Intercourse within the Territory of India (Articles 301 to 307)',
    description: 'Inter-state freedom of trade, commerce and intercourse across state borders, and reasonable public interest restrictions.',
    display_order: 16,
    start: 301,
    end: 307
  },
  {
    chapter_number: 'Part XIV',
    title: 'Services Under the Union and the States (Articles 308 to 323)',
    description: 'All-India Services (Art 312), constitutional safeguards for civil servants against arbitrary dismissal (Art 311), Union Public Service Commission (UPSC), and State PSCs.',
    display_order: 17,
    start: 308,
    end: 323
  },
  {
    chapter_number: 'Part XIVA',
    title: 'Tribunals (Articles 323A to 323B)',
    description: 'Central and State Administrative Tribunals (CAT/SAT) and specialized tribunals (NGT, NCLT, ITAT, CESTAT).',
    display_order: 18,
    start: 323.1,
    end: 323.2
  },
  {
    chapter_number: 'Part XV',
    title: 'Elections (Articles 324 to 329A)',
    description: 'Independent Election Commission of India (ECI), universal adult suffrage (Art 326), single electoral roll, and election petition jurisdiction.',
    display_order: 19,
    start: 324,
    end: 329.1
  },
  {
    chapter_number: 'Part XVI',
    title: 'Special Provisions Relating to Certain Classes (Articles 330 to 342A)',
    description: 'Reservation of seats for SCs and STs in Parliament & Assemblies, National Commission for Scheduled Castes (Art 338), NCST (Art 338A), and NCBC (Art 338B).',
    display_order: 20,
    start: 330,
    end: 342.1
  },
  {
    chapter_number: 'Part XVII',
    title: 'Official Language (Articles 343 to 351)',
    description: 'Official language of the Union (Hindi in Devanagari script), regional languages, and language to be used in the Supreme Court and High Courts (Art 348).',
    display_order: 21,
    start: 343,
    end: 351
  },
  {
    chapter_number: 'Part XVIII',
    title: 'Emergency Provisions (Articles 352 to 360)',
    description: 'National Emergency (Art 352), failure of constitutional machinery in States / President\'s Rule (Art 356), suspension of freedoms (Arts 358-359), and Financial Emergency (Art 360).',
    display_order: 22,
    start: 352,
    end: 360
  },
  {
    chapter_number: 'Part XIX',
    title: 'Miscellaneous (Articles 361 to 367)',
    description: 'Protection of the President and Governors (Art 361), protection of publication of parliamentary proceedings (Art 361A), treaties, definitions (Art 366), and interpretation.',
    display_order: 23,
    start: 361,
    end: 367
  },
  {
    chapter_number: 'Part XX',
    title: 'Amendment of the Constitution (Article 368)',
    description: 'Constituent power of Parliament to amend the Constitution and procedure therefor, constrained by the Basic Structure Doctrine.',
    display_order: 24,
    start: 368,
    end: 368
  },
  {
    chapter_number: 'Part XXI',
    title: 'Temporary, Transitional and Special Provisions (Articles 369 to 392)',
    description: 'Special provisions for States (Maharashtra, Gujarat, Nagaland, Assam, Manipur, Andhra Pradesh, Sikkim, Mizoram, Arunachal Pradesh, Goa, Karnataka - Arts 371 to 371J) and continuance of laws.',
    display_order: 25,
    start: 369,
    end: 392
  },
  {
    chapter_number: 'Part XXII',
    title: 'Short Title, Commencement, Authoritative Text in Hindi and Repeals (Articles 393 to 395)',
    description: 'Short title ("The Constitution of India"), commencement (26 Jan 1950), authoritative text in Hindi (Art 394A), and repeal of the Indian Independence Act, 1947.',
    display_order: 26,
    start: 393,
    end: 395
  }
];

console.log('Total Master Constitution Parts to compile:', partsData.length);
