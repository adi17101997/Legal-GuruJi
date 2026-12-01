const bcrypt = require('bcryptjs');
const {
  sequelize,
  User,
  Advocate,
  Client,
  AdvocateVerification,
  LegalCategory,
  Law,
  Chapter,
  Section,
  LegalArticle,
  ArticleVersion,
  LegalRequest,
  Case,
  Availability,
  Appointment,
  FounderProfile,
  PlatformSetting,
  Course,
  Module,
  Lesson,
  Quiz,
  Question,
  Answer,
  UserProgress
} = require('../models');

async function seedDatabase() {
  console.log('🌱 Seeding Master 26-Domain Statutory Knowledge & Advocate Platform Database...');

  // Disable SQLite foreign keys during schema sync
  await sequelize.query('PRAGMA foreign_keys = OFF;');
  await sequelize.sync({ force: true });
  await sequelize.query('PRAGMA foreign_keys = ON;');
  console.log('✅ SQLite Schema Initialized.');

  // ==========================================
  // 1. FOUNDER & OWNER (VIJYA KASHYAP) PROFILE
  // ==========================================
  await FounderProfile.create({
    name: 'Aditya Akash Kashyap',
    title: 'Founder & Software Engineer',
    bio_short:
      'Aditya Akash Kashyap is a software engineer who wishes to serve society by making legal knowledge easier to understand and freely accessible to everyone.',
    story:
      'Recognizing the immense procedural opacity and informational barriers everyday Indian citizens face when encountering legal issues, software engineer Aditya Akash Kashyap conceptualized LegalGuruji. Under the institutional guidance of senior legal officers, the platform was created to democratize legal awareness through technology, plain-language statutory explanations, and transparent access to verified advocates.',
    vision:
      'To empower every citizen with clear, accessible, and structured legal knowledge so that the rule of law serves as an accessible shield for all.',
    mission:
      '1. Provide free open-access statutory laws and plain-language layman explanations.\n2. Enable citizens to discover and contact verified advocates directly.\n3. Uphold strict Bar Council of India standards.',
    philosophy:
      'Knowledge of the law is a fundamental public good. When people understand their statutory rights and procedures, justice becomes tangible and accessible.',
    email: 'founder@legalguruji.in',

    // Owner / Institutional Patron
    owner_name: 'Vijya Kashyap',
    owner_title: 'Ex Law Officer, Ministry of Environment, Forest and Climate Change (MoEFCC)',
    owner_bio:
      'Vijya Kashyap is an esteemed former Law Officer with the Ministry of Environment, Forest and Climate Change (MoEFCC), Government of India. With decades of distinguished legal service in statutory drafting, administrative jurisprudence, and environmental regulation, she serves as the institutional patron and owner of LegalGuruji.',
    owner_experience_years: 30,
    owner_ministry: 'Ministry of Environment, Forest and Climate Change, Govt. of India',
    owner_email: 'owner@legalguruji.in',
  });
  console.log('✅ Founder & Owner profiles seeded: Aditya Akash Kashyap & Vijya Kashyap (Ex Law Officer, MoEFCC).');

  // ==========================================
  // 2. PLATFORM SETTINGS & ASSISTANCE FEES
  // ==========================================
  await PlatformSetting.create({
    key: 'legal_assistance_fee',
    value_json: {
      minimum_consultation_fee: 500,
      currency: 'INR',
      currency_symbol: '₹',
      fee_policy_text:
        'Legal assistance on LegalGuruji is provided by independent registered advocates. While the platform recommends a nominal minimum introductory consultation fee, the applicable legal assistance fee is mutually determined and agreed upon between the citizen and the advocate depending on complexity, jurisdiction, and proceedings.',
      is_free_initial_assessment: true,
      pro_bono_enabled: true,
    },
  });

  await PlatformSetting.create({
    key: 'platform_disclaimer',
    value_json: {
      disclaimer_text:
        'LegalGuruji is an Indian legal knowledge and legal assistance platform designed to make Indian laws easier for ordinary people to understand and access. The statutory information and articles provided do not constitute formal legal advice. For specific legal representation, users may contact independent verified advocates.',
    },
  });
  console.log('✅ Platform Settings seeded.');

  // ==========================================
  // 3. MASTER 26 INDIAN LEGAL CATEGORIES
  // ==========================================
  const categoriesData = [
    { name: 'Constitutional & Administrative Law', slug: 'constitutional-law', description: 'Supreme Lex, Fundamental Rights (Art 12–35), Directive Principles, Fundamental Duties, Writ Jurisprudence (Art 32 & 226), and Center-State relations.' },
    { name: 'Criminal Law & Procedure', slug: 'criminal-law', description: 'Indian Penal Code 1860 (IPC), Code of Criminal Procedure 1973 (CrPC), bail (Sec 437/438/439), mandatory FIR (Sec 154), trials, appeals, and High Court quashing (Sec 482).' },
    { name: 'Environmental & Forest Law', slug: 'environmental-law', description: 'National Green Tribunal (NGT), Environment (Protection) Act 1986, Forest Conservation, pollution control boards, and EIA compliance.' },
    { name: 'Civil Procedure & Litigation', slug: 'civil-procedure', description: 'Code of Civil Procedure 1908 (CPC), Limitation Act, Specific Relief Act, Court Fees, and Commercial Courts litigation.' },
    { name: 'Contract & Commercial Law', slug: 'contract-law', description: 'Indian Contract Act 1872, Sale of Goods Act, Partnership Act, LLP Act 2008, and Negotiable Instruments Act Section 138.' },
    { name: 'Company & Corporate Law', slug: 'corporate-law', description: 'Companies Act 2013, NCLT tribunal petitions, shareholder rights, director duties, SEBI regulations, and corporate governance.' },
    { name: 'Property, Land & Real Estate Law', slug: 'property-law', description: 'Transfer of Property Act 1882, RERA regulations, registration, easements, revenue laws, and landlord-tenant disputes.' },
    { name: 'Family & Personal Law', slug: 'family-law', description: 'Hindu Marriage Act, Hindu Succession Act, Special Marriage Act, Muslim personal law, child custody, and Family Courts Act.' },
    { name: 'Consumer Protection Law', slug: 'consumer-law', description: 'Consumer Protection Act 2019, District/State/National Commissions, product liability, deficiency in service, and e-commerce rules.' },
    { name: 'Cyber & Technology Law', slug: 'cyber-law', description: 'Information Technology Act 2000, Digital Personal Data Protection Act 2023 (DPDP), digital fraud, and online cybercrimes.' },
    { name: 'Labour & Employment Law', slug: 'labour-law', description: 'New Labour Codes (Wages, Industrial Relations, Social Security, OSH), Gratuity, EPF, and workplace harassment (POSH).' },
    { name: 'Intellectual Property Law (IPR)', slug: 'ipr-law', description: 'Copyright Act 1957, Patents Act 1970, Trade Marks Act 1999, Designs Act 2000, and Geographical Indications.' },
    { name: 'Banking & Financial Law', slug: 'banking-law', description: 'Reserve Bank of India Act, Banking Regulation Act, SARFAESI Act, DRT proceedings, and PMLA 2002.' },
    { name: 'Insolvency & Bankruptcy (IBC)', slug: 'insolvency-law', description: 'Insolvency and Bankruptcy Code 2016 (IBC), CIRP corporate insolvency process, liquidation, and NCLT appeals.' },
    { name: 'Taxation Law (Direct & Indirect)', slug: 'taxation-law', description: 'Income-tax Act 1961, Central GST Act 2017, IGST, tax tribunals, customs duties, assessments, and appeals.' },
    { name: 'Arbitration & ADR', slug: 'arbitration-law', description: 'Arbitration and Conciliation Act 1996, Mediation Act 2023, domestic and international commercial arbitration, and Lok Adalats.' },
    { name: 'Motor Vehicle & Traffic Law', slug: 'motor-vehicle-law', description: 'Motor Vehicles Act 1988, MACT accident compensation claims, third-party liability, and road traffic safety rules.' },
    { name: 'Women’s Rights & Gender Justice', slug: 'womens-rights', description: 'Protection of Women from Domestic Violence Act 2005, POSH Act 2013, Dowry Prohibition, and Maternity Benefit Act.' },
    { name: 'Information & Transparency (RTI)', slug: 'rti-transparency', description: 'Right to Information Act 2005 (RTI), public authority disclosures, First/Second Appeals, and Whistleblowers Protection.' },
    { name: 'Human Rights & Social Welfare', slug: 'human-rights', description: 'Protection of Human Rights Act 1993, Senior Citizens Act 2007, Rights of Persons with Disabilities Act 2016, and POCSO 2012.' },
    { name: 'Education Law', slug: 'education-law', description: 'Right to Education Act 2009 (RTE), UGC/AICTE regulations, university dispute tribunals, and anti-ragging mandates.' },
    { name: 'Election & Representation Law', slug: 'election-law', description: 'Representation of the People Acts 1950 & 1951, Election Commission constitutional powers, and election petitions.' },
    { name: 'Citizenship & Immigration', slug: 'citizenship-law', description: 'Citizenship Act 1955, Passport Act 1967, Foreigners Act 1946, OCI status, and immigration regulations.' },
    { name: 'Medical & Healthcare Law', slug: 'medical-law', description: 'National Medical Commission Act 2019, clinical establishments, medical negligence claims, and Mental Healthcare Act 2017.' },
    { name: 'Competition & Market Regulation', slug: 'competition-law', description: 'Competition Act 2002, Competition Commission of India (CCI), anti-competitive agreements, and abuse of dominant position.' },
    { name: 'Rent & Tenancy Law', slug: 'rent-tenancy-law', description: 'Model Tenancy Act, State Rent Control Acts, eviction petitions, standard rent determination, and lease agreements.' },
  ];

  const catMap = {};
  for (const c of categoriesData) {
    const created = await LegalCategory.create(c);
    catMap[c.slug] = created.id;
  }
  console.log(`✅ Seeded ${categoriesData.length} Master Legal Categories.`);

  // ==========================================
  // 4. STATUTORY LAWS & BARE ACTS
  // ==========================================
  const lawsData = [
    // 1. Supreme Lex
    {
      title: 'The Constitution of India, 1950',
      short_name: 'Constitution of India',
      slug: 'the-constitution-of-india-1950',
      year: 1950,
      act_number: 'Supreme Lex of India',
      legal_category_id: catMap['constitutional-law'],
      law_type: 'CONSTITUTION',
      jurisdiction: 'ALL_INDIA',
      description: 'The supreme law of India establishing the constitutional framework, fundamental rights (Articles 12–35), directive principles, federal structure, and writ jurisprudence.',
      objective_preamble: 'WE, THE PEOPLE OF INDIA, having solemnly resolved to constitute India into a SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC and to secure to all its citizens: JUSTICE, LIBERTY, EQUALITY, and FRATERNITY...',
      enactment_date: '1949-11-26',
      enforcement_date: '1950-01-26',
    },
    // 2. Criminal Law Substantive & Procedural Codes
    {
      title: 'The Indian Penal Code, 1860',
      short_name: 'IPC 1860',
      slug: 'the-indian-penal-code-1860',
      year: 1860,
      act_number: 'Act No. 45 of 1860',
      legal_category_id: catMap['criminal-law'],
      law_type: 'CENTRAL_ACT',
      jurisdiction: 'ALL_INDIA',
      description: 'The historic substantive criminal code of India defining offences against the human body, property, state, and reputation, applicable to offences committed prior to 1 July 2024.',
      objective_preamble: 'An Act to provide a general Penal Code for India.',
      enactment_date: '1860-10-06',
      enforcement_date: '1862-05-01',
    },
    {
      title: 'The Code of Criminal Procedure, 1973',
      short_name: 'CrPC 1973',
      slug: 'the-code-of-criminal-procedure-1973',
      year: 1973,
      act_number: 'Act No. 2 of 1974',
      legal_category_id: catMap['criminal-law'],
      law_type: 'CENTRAL_ACT',
      jurisdiction: 'ALL_INDIA',
      description: 'The procedural criminal code of India governing criminal investigation, FIR registration (Sec 154), arrest procedures (Sec 41), remand (Sec 167), regular bail (Sec 437/439), anticipatory bail (Sec 438), maintenance (Sec 125), and High Court quashing (Sec 482).',
      objective_preamble: 'An Act to consolidate and amend the law relating to Criminal Procedure.',
      enactment_date: '1974-01-25',
      enforcement_date: '1974-04-01',
    },
    // 3. Environmental Laws (MoEFCC Patronage)
    {
      title: 'The Environment (Protection) Act, 1986',
      short_name: 'Environment Protection Act',
      slug: 'the-environment-protection-act-1986',
      year: 1986,
      act_number: 'Act No. 29 of 1986',
      legal_category_id: catMap['environmental-law'],
      law_type: 'CENTRAL_ACT',
      jurisdiction: 'ALL_INDIA',
      description: 'Umbrella legislation for the protection and improvement of environment, prevention of hazards to humans and plants, and regulation of environmental pollutants.',
      objective_preamble: 'An Act to provide for the protection and improvement of environment and for matters connected there with.',
      enactment_date: '1986-05-23',
      enforcement_date: '1986-11-19',
    },
    {
      title: 'The National Green Tribunal Act, 2010',
      short_name: 'NGT Act 2010',
      slug: 'the-national-green-tribunal-act-2010',
      year: 2010,
      act_number: 'Act No. 19 of 2010',
      legal_category_id: catMap['environmental-law'],
      law_type: 'CENTRAL_ACT',
      jurisdiction: 'ALL_INDIA',
      description: 'Establishes the specialized National Green Tribunal for effective and expeditious disposal of cases relating to environmental protection and forest conservation.',
      objective_preamble: 'An Act to provide for the establishment of a National Green Tribunal...',
      enactment_date: '2010-06-02',
      enforcement_date: '2010-10-18',
    },
    // 4. Civil Procedure & Commercial
    {
      title: 'The Code of Civil Procedure, 1908',
      short_name: 'CPC 1908',
      slug: 'the-code-of-civil-procedure-1908',
      year: 1908,
      act_number: 'Act No. 5 of 1908',
      legal_category_id: catMap['civil-procedure'],
      law_type: 'CENTRAL_ACT',
      jurisdiction: 'ALL_INDIA',
      description: 'The procedural law governing the administration of civil proceedings, suits, plaints, written statements, temporary injunctions, execution of decrees, and appeals in India.',
      objective_preamble: 'An Act to consolidate and amend the laws relating to the procedure of the Courts of Civil Judicature.',
      enactment_date: '1908-03-21',
      enforcement_date: '1909-01-01',
    },
    {
      title: 'The Indian Contract Act, 1872',
      short_name: 'Contract Act 1872',
      slug: 'the-indian-contract-act-1872',
      year: 1872,
      act_number: 'Act No. 9 of 1872',
      legal_category_id: catMap['contract-law'],
      law_type: 'CENTRAL_ACT',
      jurisdiction: 'ALL_INDIA',
      description: 'Governs the law relating to contracts in India, offer, acceptance, consideration, void agreements, breach of contract, liquidated damages, indemnity, and guarantee.',
      objective_preamble: 'An Act to define and amend certain parts of the law relating to contracts.',
      enactment_date: '1872-04-25',
      enforcement_date: '1872-09-01',
    },
    {
      title: 'The Negotiable Instruments Act, 1881',
      short_name: 'NI Act 1881',
      slug: 'the-negotiable-instruments-act-1881',
      year: 1881,
      act_number: 'Act No. 26 of 1881',
      legal_category_id: catMap['banking-law'],
      law_type: 'CENTRAL_ACT',
      jurisdiction: 'ALL_INDIA',
      description: 'Governs promissory notes, bills of exchange, and criminal remedies under Section 138 for dishonour of cheques with statutory notice guidelines.',
      objective_preamble: 'An Act to define and amend the law relating to Promissory Notes, Bills of Exchange and Cheques.',
      enactment_date: '1881-12-09',
      enforcement_date: '1882-03-01',
    },
    // 5. Corporate & Insolvency
    {
      title: 'The Companies Act, 2013',
      short_name: 'Companies Act 2013',
      slug: 'the-companies-act-2013',
      year: 2013,
      act_number: 'Act No. 18 of 2013',
      legal_category_id: catMap['corporate-law'],
      law_type: 'CENTRAL_ACT',
      jurisdiction: 'ALL_INDIA',
      description: 'Regulates the incorporation, responsibilities, director duties, shareholder rights, mergers, and dissolution of companies in India under MCA and NCLT.',
      objective_preamble: 'An Act to consolidate and amend the law relating to companies.',
      enactment_date: '2013-08-29',
      enforcement_date: '2013-09-12',
    },
    {
      title: 'The Insolvency and Bankruptcy Code, 2016',
      short_name: 'IBC 2016',
      slug: 'the-insolvency-and-bankruptcy-code-2016',
      year: 2016,
      act_number: 'Act No. 31 of 2016',
      legal_category_id: catMap['insolvency-law'],
      law_type: 'CENTRAL_ACT',
      jurisdiction: 'ALL_INDIA',
      description: 'Consolidates and amends the laws relating to reorganization and insolvency resolution of corporate persons, partnership firms and individuals in a time-bound manner.',
      objective_preamble: 'An Act to consolidate and amend the laws relating to reorganization and insolvency resolution...',
      enactment_date: '2016-05-28',
      enforcement_date: '2016-08-05',
    },
    // 6. Property & Real Estate
    {
      title: 'The Transfer of Property Act, 1882',
      short_name: 'Transfer of Property Act',
      slug: 'the-transfer-of-property-act-1882',
      year: 1882,
      act_number: 'Act No. 4 of 1882',
      legal_category_id: catMap['property-law'],
      law_type: 'CENTRAL_ACT',
      jurisdiction: 'ALL_INDIA',
      description: 'Regulates the transfer of immovable property by act of parties, sale deeds, mortgages, charges, leases, exchanges, and gifts.',
      objective_preamble: 'An Act to define and amend certain parts of the law relating to the transfer of property by act of parties.',
      enactment_date: '1882-02-17',
      enforcement_date: '1882-07-01',
    },
    {
      title: 'The Real Estate (Regulation and Development) Act, 2016',
      short_name: 'RERA 2016',
      slug: 'the-real-estate-regulation-and-development-act-2016',
      year: 2016,
      act_number: 'Act No. 16 of 2016',
      legal_category_id: catMap['property-law'],
      law_type: 'CENTRAL_ACT',
      jurisdiction: 'ALL_INDIA',
      description: 'Protects homebuyers from delayed possession and builder fraud, establishing State Real Estate Regulatory Authorities (RERA) and Appellate Tribunals.',
      objective_preamble: 'An Act to establish the Real Estate Regulatory Authority...',
      enactment_date: '2016-03-25',
      enforcement_date: '2016-05-01',
    },
    // 7. Consumer & Cyber
    {
      title: 'The Consumer Protection Act, 2019',
      short_name: 'CPA 2019',
      slug: 'the-consumer-protection-act-2019',
      year: 2019,
      act_number: 'Act No. 35 of 2019',
      legal_category_id: catMap['consumer-law'],
      law_type: 'CENTRAL_ACT',
      jurisdiction: 'ALL_INDIA',
      description: 'Empowers Indian consumers with statutory remedies against unfair trade practices, defective products, e-commerce grievances, and service deficiency.',
      objective_preamble: 'An Act to provide for protection of the interests of consumers...',
      enactment_date: '2019-08-09',
      enforcement_date: '2020-07-20',
    },
    {
      title: 'The Information Technology Act, 2000',
      short_name: 'IT Act 2000',
      slug: 'the-information-technology-act-2000',
      year: 2000,
      act_number: 'Act No. 21 of 2000',
      legal_category_id: catMap['cyber-law'],
      law_type: 'CENTRAL_ACT',
      jurisdiction: 'ALL_INDIA',
      description: 'Provides legal recognition for electronic transactions, cybercrime penalties, identity theft liability, and electronic evidence governance.',
      objective_preamble: 'An Act to provide legal recognition for transactions carried out by means of electronic data interchange...',
      enactment_date: '2000-06-09',
      enforcement_date: '2000-10-17',
    },
    {
      title: 'The Digital Personal Data Protection Act, 2023',
      short_name: 'DPDP Act 2023',
      slug: 'the-digital-personal-data-protection-act-2023',
      year: 2023,
      act_number: 'Act No. 22 of 2023',
      legal_category_id: catMap['cyber-law'],
      law_type: 'CENTRAL_ACT',
      jurisdiction: 'ALL_INDIA',
      description: 'Provides for the processing of digital personal data in a manner that recognizes both the right of individuals to protect their personal data and the need to process such data for lawful purposes.',
      objective_preamble: 'An Act to provide for the processing of digital personal data...',
      enactment_date: '2023-08-11',
      enforcement_date: '2023-08-11',
    },
    // 8. Women's Rights & Transparency
    {
      title: 'The Sexual Harassment of Women at Workplace Act, 2013',
      short_name: 'POSH Act 2013',
      slug: 'the-sexual-harassment-of-women-at-workplace-act-2013',
      year: 2013,
      act_number: 'Act No. 14 of 2013',
      legal_category_id: catMap['womens-rights'],
      law_type: 'CENTRAL_ACT',
      jurisdiction: 'ALL_INDIA',
      description: 'Provides protection against sexual harassment of women at workplace and for the prevention and redressal of complaints of sexual harassment via Internal Committees (IC).',
      objective_preamble: 'An Act to provide protection against sexual harassment of women at workplace...',
      enactment_date: '2013-04-22',
      enforcement_date: '2013-12-09',
    },
    {
      title: 'The Right to Information Act, 2005',
      short_name: 'RTI Act 2005',
      slug: 'the-right-to-information-act-2005',
      year: 2005,
      act_number: 'Act No. 22 of 2005',
      legal_category_id: catMap['rti-transparency'],
      law_type: 'CENTRAL_ACT',
      jurisdiction: 'ALL_INDIA',
      description: 'Sets out the practical regime of right to information for citizens to secure access to information under the control of public authorities, promoting transparency.',
      objective_preamble: 'An Act to provide for setting out the practical regime of right to information for citizens...',
      enactment_date: '2005-06-15',
      enforcement_date: '2005-10-12',
    },
    {
      title: 'The Arbitration and Conciliation Act, 1996',
      short_name: 'Arbitration Act 1996',
      slug: 'the-arbitration-and-conciliation-act-1996',
      year: 1996,
      act_number: 'Act No. 26 of 1996',
      legal_category_id: catMap['arbitration-law'],
      law_type: 'CENTRAL_ACT',
      jurisdiction: 'ALL_INDIA',
      description: 'Consolidates and amends the law relating to domestic arbitration, international commercial arbitration and enforcement of foreign arbitral awards.',
      objective_preamble: 'An Act to consolidate and amend the law relating to domestic arbitration...',
      enactment_date: '1996-08-16',
      enforcement_date: '1996-08-22',
    },
    {
      title: 'The Motor Vehicles Act, 1988',
      short_name: 'Motor Vehicles Act',
      slug: 'the-motor-vehicles-act-1988',
      year: 1988,
      act_number: 'Act No. 59 of 1988',
      legal_category_id: catMap['motor-vehicle-law'],
      law_type: 'CENTRAL_ACT',
      jurisdiction: 'ALL_INDIA',
      description: 'Consolidates and amends the law relating to motor vehicles, licensing of drivers, registration of vehicles, third-party insurance, and MACT claims.',
      objective_preamble: 'An Act to consolidate and amend the law relating to motor vehicles.',
      enactment_date: '1988-10-14',
      enforcement_date: '1989-07-01',
    },
  ];

  const lawMap = {};
  for (const l of lawsData) {
    const createdLaw = await Law.create(l);
    lawMap[createdLaw.short_name] = createdLaw.id;
  }
  console.log(`✅ Seeded ${lawsData.length} Master Statutory Acts.`);

  // ==========================================
  // 5. STATUTORY CHAPTERS & PARTS
  // ==========================================
  const constLawId = lawMap['Constitution of India'];
  const bnsLawId = lawMap['BNS 2023'];
  const bnssLawId = lawMap['BNSS 2023'];
  const bsaLawId = lawMap['BSA 2023'];
  const envLawId = lawMap['Environment Protection Act'];
  const cpcLawId = lawMap['CPC 1908'];
  const contractLawId = lawMap['Contract Act 1872'];
  const niLawId = lawMap['NI Act 1881'];
  const cpaLawId = lawMap['CPA 2019'];
  const rtiLawId = lawMap['RTI Act 2005'];
  const poshLawId = lawMap['POSH Act 2013'];

  // Constitution Parts (I - XXII structure)
  const partConst3 = await Chapter.create({
    law_id: constLawId,
    chapter_number: 'Part III',
    title: 'Fundamental Rights (Articles 12 to 35)',
    description: 'Guarantees inalienable fundamental rights including Equality (Art 14-18), Freedoms (Art 19-22), Right against Exploitation (Art 23-24), Freedom of Religion (Art 25-28), and Constitutional Remedies (Art 32).',
    display_order: 3,
  });

  const partConst4 = await Chapter.create({
    law_id: constLawId,
    chapter_number: 'Part IV & IVA',
    title: 'Directive Principles of State Policy & Fundamental Duties',
    description: 'Directives for state governance (Art 36-51), environmental protection (Art 48A), and fundamental duties of citizens (Art 51A).',
    display_order: 4,
  });

  const partConst6 = await Chapter.create({
    law_id: constLawId,
    chapter_number: 'Part VI (Chapter V)',
    title: 'The High Courts in the States & Writ Jurisdiction',
    description: 'High Court jurisdiction, superintendence over subordinate courts, and Writ Jurisdiction under Article 226.',
    display_order: 6,
  });

  // BNS Chapters
  const chapBnsBody = await Chapter.create({
    law_id: bnsLawId,
    chapter_number: 'Chapter VI',
    title: 'Offences Affecting the Human Body',
    description: 'Deals with offences affecting life, murder, rash driving/hit-and-run, hurt, and kidnapping.',
    display_order: 6,
  });

  const chapBnsProp = await Chapter.create({
    law_id: bnsLawId,
    chapter_number: 'Chapter XVII',
    title: 'Offences Against Property',
    description: 'Theft (with community service), extortion, robbery, cheating, and criminal breach of trust.',
    display_order: 17,
  });

  // BNSS Chapters
  const chapBnssArrest = await Chapter.create({
    law_id: bnssLawId,
    chapter_number: 'Chapter V',
    title: 'Arrest of Persons & Procedural Safeguards',
    description: 'Conditions for arrest without warrant, notice of appearance, and protections for senior citizens and women.',
    display_order: 5,
  });

  const chapBnssFir = await Chapter.create({
    law_id: bnssLawId,
    chapter_number: 'Chapter XIII',
    title: 'Information to Police and Powers to Investigate',
    description: 'Statutory registration of FIRs, mandatory Zero FIRs across all stations, and investigation timelines.',
    display_order: 13,
  });

  const chapBnssBail = await Chapter.create({
    law_id: bnssLawId,
    chapter_number: 'Chapter XXXV',
    title: 'Provisions as to Bail and Bonds',
    description: 'Bail in bailable and non-bailable offences, anticipatory bail (Section 482), and undertrial release.',
    display_order: 35,
  });

  // BSA Chapter
  const chapBsaEvidence = await Chapter.create({
    law_id: bsaLawId,
    chapter_number: 'Chapter V',
    title: 'Of Documentary Evidence & Electronic Records',
    description: 'Primary and secondary evidence, admissibility of electronic or digital records under Section 61.',
    display_order: 5,
  });

  // Environmental Law Chapter
  const chapEnvGov = await Chapter.create({
    law_id: envLawId,
    chapter_number: 'Chapter II & III',
    title: 'Powers of Central Government and Pollution Control Standards',
    description: 'Environmental pollutant limits, citizen complaints, and statutory penalties under Section 15.',
    display_order: 2,
  });

  // CPC Chapter
  const chapCpcInjunction = await Chapter.create({
    law_id: cpcLawId,
    chapter_number: 'Part I & Order XXXIX',
    title: 'Suits in General, Temporary Injunctions and Interlocutory Orders',
    description: 'Procedure for instituting suits, stay orders, and grant of temporary injunctions.',
    display_order: 1,
  });

  // NI Act Chapter
  const chapNiCheque = await Chapter.create({
    law_id: niLawId,
    chapter_number: 'Chapter XVII',
    title: 'Penalties for Dishonour of Cheques',
    description: 'Section 138 criminal remedies, statutory 30-day legal notice, and 15-day cure timeline.',
    display_order: 17,
  });

  // CPA Chapter
  const chapCpaRedressal = await Chapter.create({
    law_id: cpaLawId,
    chapter_number: 'Chapter IV',
    title: 'Consumer Disputes Redressal Commissions',
    description: 'Filing complaints, pecuniary limits, and remedies for defective products and deficient services.',
    display_order: 4,
  });

  // RTI Chapter
  const chapRtiAccess = await Chapter.create({
    law_id: rtiLawId,
    chapter_number: 'Chapter II',
    title: 'Right to Information and Obligations of Public Authorities',
    description: 'Procedure for filing RTI applications, 30-day timeline, and public information officer duties.',
    display_order: 2,
  });

  // POSH Chapter
  const chapPoshRedressal = await Chapter.create({
    law_id: poshLawId,
    chapter_number: 'Chapter II & IV',
    title: 'Constitution of Internal Committee & Redressal of Grievances',
    description: 'Mandatory workplace Internal Committees (IC) and 90-day inquiry timelines.',
    display_order: 2,
  });

  // ==========================================
  // INDIAN CONTRACT ACT, 1872 CHAPTERS (I - XI)
  // ==========================================
  const chapContractPrelim = await Chapter.create({
    law_id: contractLawId,
    chapter_number: 'Preliminary',
    title: 'Short Title, Extent, Commencement & Interpretation-Clause',
    description: 'Sections 1–2: Extent to whole of India, definitions of proposal, acceptance, promisor, promisee, consideration, agreement, reciprocal promises, void agreements, contract, and voidable contracts.',
    display_order: 1,
  });

  const chapContract1 = await Chapter.create({
    law_id: contractLawId,
    chapter_number: 'Chapter I',
    title: 'Of the Communication, Acceptance and Revocation of Proposals',
    description: 'Sections 3–9: How proposals are communicated, when acceptance is complete against proposer and acceptor, postal rule, revocation rules, and absolute/unqualified acceptance.',
    display_order: 2,
  });

  const chapContract2 = await Chapter.create({
    law_id: contractLawId,
    chapter_number: 'Chapter II',
    title: 'Of Contracts, Voidable Contracts and Void Agreements',
    description: 'Sections 10–30: Competency of parties, sound mind, free consent, coercion (Sec 15), undue influence (Sec 16), fraud (Sec 17), misrepresentation (Sec 18), mistake of fact/law (Sec 20-22), lawful consideration (Sec 23), agreements without consideration (Sec 25), restraint of trade (Sec 27), and wagering agreements (Sec 30).',
    display_order: 3,
  });

  const chapContract3 = await Chapter.create({
    law_id: contractLawId,
    chapter_number: 'Chapter III',
    title: 'Of Contingent Contracts',
    description: 'Sections 31–36: Definitions of contingent contracts, enforcement on happening or non-happening of collateral events, and void contingent agreements.',
    display_order: 4,
  });

  const chapContract4 = await Chapter.create({
    law_id: contractLawId,
    chapter_number: 'Chapter IV',
    title: 'Of the Performance of Contracts',
    description: 'Sections 37–67: Obligations of parties, tender of performance, joint promisors and contribution (Sec 43), time as essence of contract (Sec 55), doctrine of frustration/impossibility (Sec 56), novation (Sec 62), remission (Sec 63), and restitution of benefits (Sec 65).',
    display_order: 5,
  });

  const chapContract5 = await Chapter.create({
    law_id: contractLawId,
    chapter_number: 'Chapter V',
    title: 'Of Certain Relations Resembling Those Created by Contract (Quasi-Contracts)',
    description: 'Sections 68–72: Necessaries supplied to incapable persons, reimbursement of interested payments, obligation of person enjoying non-gratuitous acts (Sec 70), responsibility of finder of goods (Sec 71), and money paid by mistake or coercion (Sec 72).',
    display_order: 6,
  });

  const chapContract6 = await Chapter.create({
    law_id: contractLawId,
    chapter_number: 'Chapter VI',
    title: 'Of the Consequences of Breach of Contract',
    description: 'Sections 73–75: Compensation for loss or damage caused by breach of contract (Hadley v. Baxendale rule), compensation where penalty is stipulated (Sec 74), and right to compensation on rescission (Sec 75).',
    display_order: 7,
  });

  const chapContract7 = await Chapter.create({
    law_id: contractLawId,
    chapter_number: 'Chapter VII',
    title: 'Of Sale of Goods [Sections 76 to 123 - Repealed]',
    description: 'Sections 76–123 repealed by the Indian Sale of Goods Act, 1930 (Act 3 of 1930, Section 65).',
    display_order: 8,
  });

  const chapContract8 = await Chapter.create({
    law_id: contractLawId,
    chapter_number: 'Chapter VIII',
    title: 'Of Indemnity and Guarantee',
    description: 'Sections 124–147: Contract of indemnity defined (Sec 124), rights of indemnity holder, contract of guarantee, surety liability (Sec 128), continuing guarantee, discharge of surety by variance/release (Sec 133-139), and surety subrogation rights (Sec 140-141).',
    display_order: 9,
  });

  const chapContract9 = await Chapter.create({
    law_id: contractLawId,
    chapter_number: 'Chapter IX',
    title: 'Of Bailment and Pledges',
    description: 'Sections 148–181: Bailment, bailor and bailee (Sec 148), bailee duty of care (Sec 151), particular and general liens (Sec 170-171), pledge, pawnor and pawnee rights (Sec 172-179).',
    display_order: 10,
  });

  const chapContract10 = await Chapter.create({
    law_id: contractLawId,
    chapter_number: 'Chapter X',
    title: 'Agency',
    description: 'Sections 182–238: Appointment and authority of agents, no consideration needed (Sec 185), sub-agents, ratification of unauthorized acts (Sec 196), revocation of agency (Sec 201), agent duties and accounts (Sec 211-213), principal duty to indemnify (Sec 222), and undisclosed principal liability (Sec 231).',
    display_order: 11,
  });

  const chapContract11 = await Chapter.create({
    law_id: contractLawId,
    chapter_number: 'Chapter XI',
    title: 'Of Partnership [Sections 239 to 266 - Repealed]',
    description: 'Sections 239–266 repealed by the Indian Partnership Act, 1932 (Act 9 of 1932, Section 73).',
    display_order: 12,
  });

  // =========================================================================
  // 6. MASTER STATUTORY ARTICLES & SECTIONS (COMPLETE CURRICULUM COVERAGE)
  // =========================================================================
  const sectionsData = [
    // =======================================================================
    // CONSTITUTION OF INDIA: PART III — FUNDAMENTAL RIGHTS (ARTICLES 12 TO 35)
    // =======================================================================
    {
      law_id: constLawId,
      chapter_id: partConst3.id,
      content_type: 'ARTICLE',
      section_number: 'Article 12',
      title: 'Definition of "The State"',
      statutory_text: 'In this Part, unless the context otherwise requires, "the State" includes the Government and Parliament of India and the Government and the Legislature of each of the States and all local or other authorities within the territory of India or under the control of the Government of India.',
      layman_explanation: 'Defines against whom Fundamental Rights can be enforced. "The State" encompasses the Central Government, Parliament, State Governments, Municipal Corporations, Panchayats, and statutory bodies/agencies functioning as instrumentalities of the State (e.g. PSU banks, universities, electricity boards).',
      practical_examples: 'A government department, municipal corporation, or state-run transport corporation cannot arbitrarily terminate an employee without constitutional fair procedure under Part III.',
      key_points: ['Determines who is accountable for Fundamental Rights violations.', 'Expanded through landmark judicial rulings (e.g. Ajay Hasia, R.D. Shetty) to include state instrumentalities and PSUs.', 'Does not ordinarily apply against purely private individuals.'],
      punishment_or_remedy: 'Writ petitions under Article 32 (Supreme Court) and Article 226 (High Court).',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 12,
    },
    {
      law_id: constLawId,
      chapter_id: partConst3.id,
      content_type: 'ARTICLE',
      section_number: 'Article 13',
      title: 'Laws Inconsistent with or in Derogation of Fundamental Rights',
      statutory_text: '(1) All laws in force in the territory of India immediately before the commencement of this Constitution, in so far as they are inconsistent with the provisions of this Part, shall, to the extent of such inconsistency, be void.\n\n(2) The State shall not make any law which takes away or abridges the rights conferred by this Part and any law made in contravention of this clause shall, to the extent of the contravention, be void.\n\n(3) In this article, unless the context otherwise requires,—\n(a) "law" includes any Ordinance, order, bye-law, rule, regulation, notification, custom or usages having in the territory of India the force of law;\n(b) "laws in force" includes laws passed or made by a Legislature or other competent authority in the territory of India before the commencement of this Constitution and not previously repealed, notwithstanding that any such law or any part thereof may not be then in operation either at all or in particular areas.\n\n(4) Nothing in this article shall apply to any amendment of this Constitution made under article 368.',
      layman_explanation: 'Empowers the Supreme Court and High Courts with the power of Judicial Review. Any central, state, or municipal law, ordinance, or administrative order that violates or dilutes a fundamental right is automatically void to the extent of that violation.',
      practical_examples: 'If a State Assembly enacts a statute censoring peaceful assembly without constitutional justification, the High Court strikes down that section under Article 13(2).',
      key_points: ['Codifies the Doctrine of Judicial Review in India.', 'Doctrine of Severability: only the unconstitutional portion is struck down if separable.', 'Doctrine of Eclipse: pre-constitutional inconsistent laws remain dormant.'],
      punishment_or_remedy: 'Judicial declaration of statutory invalidity by Constitutional Courts.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 13,
    },
    {
      law_id: constLawId,
      chapter_id: partConst3.id,
      content_type: 'ARTICLE',
      section_number: 'Article 14',
      title: 'Equality before Law & Equal Protection of the Laws',
      statutory_text: 'The State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India.',
      layman_explanation: 'Article 14 is the bedrock of Indian justice. It guarantees two universal safeguards: (1) Equality before Law (no citizen is above the law), and (2) Equal Protection of Laws (equals must be treated equally). It strikes down all state arbitrariness.',
      practical_examples: 'A state government cannot secretly grant commercial mining or public spectrum contracts to favoured private firms without an open, fair, and transparent public bidding process.',
      key_points: ['Applies to citizens, non-citizens, and corporate legal entities alike.', 'Prohibits class legislation while permitting reasonable classification with an intelligible differentia.', 'Anti-arbitrariness doctrine established in E.P. Royappa & Maneka Gandhi.'],
      punishment_or_remedy: 'Constitutional writs quashing arbitrary state orders.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 14,
    },
    {
      law_id: constLawId,
      chapter_id: partConst3.id,
      content_type: 'ARTICLE',
      section_number: 'Article 15',
      title: 'Prohibition of Discrimination on Grounds of Religion, Race, Caste, Sex or Place of Birth',
      statutory_text: '(1) The State shall not discriminate against any citizen on grounds only of religion, race, caste, sex, place of birth or any of them.\n\n(2) No citizen shall, on grounds only of religion, race, caste, sex, place of birth or any of them, be subject to any disability, liability, restriction or condition with regard to—\n(a) access to shops, public restaurants, hotels and places of public entertainment; or\n(b) the use of wells, tanks, bathing ghats, roads and places of public resort maintained wholly or partly out of State funds or dedicated to the use of the general public.\n\n(3) Nothing in this article shall prevent the State from making any special provision for women and children.\n\n(4) Nothing in this article or in clause (2) of article 29 shall prevent the State from making any special provision for the advancement of any socially and educationally backward classes of citizens or for the Scheduled Castes and the Scheduled Tribes.\n\n(5) Nothing in this article or in sub-clause (g) of clause (1) of article 19 shall prevent the State from making any special provision, by law, for the advancement of any socially and educationally backward classes of citizens or for the Scheduled Castes or the Scheduled Tribes in so far as such special provisions relate to their admission to educational institutions including private educational institutions, whether aided or unaided by the State, other than the minority educational institutions referred to in clause (1) of article 30.\n\n(6) Nothing in this article or sub-clause (g) of clause (1) of article 19 or clause (2) of article 29 shall prevent the State from making any special provision for the advancement of any economically weaker sections of citizens other than the classes mentioned in clauses (4) and (5).',
      layman_explanation: 'Prohibits the State and private establishment operators from denying access to public places, wells, tanks, restaurants, or parks based on religion, caste, or gender. Permits special affirmative provisions for women, children, socially and educationally backward classes (SEBC), and EWS.',
      practical_examples: 'A public restaurant or amusement park refusing entry to an individual based on caste or religion is in direct violation of Article 15(2).',
      key_points: ['Enforceable against both State and private individuals regarding public venues.', 'Allows affirmative action for women and children (Art 15(3)).', 'Enables educational reservations for OBCs, SC/ST, and EWS (Art 15(4), 15(5), 15(6)).'],
      punishment_or_remedy: 'Constitutional remedies and penal prosecution under civil rights statutes.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 15,
    },
    {
      law_id: constLawId,
      chapter_id: partConst3.id,
      content_type: 'ARTICLE',
      section_number: 'Article 16',
      title: 'Equality of Opportunity in Matters of Public Employment',
      statutory_text: '(1) There shall be equality of opportunity for all citizens in matters relating to employment or appointment to any office under the State.\n\n(2) No citizen shall, on grounds only of religion, race, caste, sex, descent, place of birth, residence or any of them, be ineligible for, or discriminated against in respect of, any employment or office under the State.\n\n(3) Nothing in this article shall prevent Parliament from making any law prescribing, in regard to a class or classes of employment or appointment to an office under the Government of, or any local or other authority within, a State or Union territory, any requirement as to residence within that State or Union territory prior to such employment or appointment.\n\n(4) Nothing in this article shall prevent the State from making any provision for the reservation of appointments or posts in favour of any backward class of citizens which, in the opinion of the State, is not adequately represented in the services under the State.\n\n(4A) Nothing in this article shall prevent the State from making any provision for reservation in matters of promotion, with consequential seniority, to any class or classes of posts in the services under the State in favour of the Scheduled Castes and the Scheduled Tribes which, in the opinion of the State, are not adequately represented in the services under the State.\n\n(6) Nothing in this article shall prevent the State from making any provision for the reservation of appointments or posts in favour of any economically weaker sections of citizens other than the classes mentioned in clause (4), in addition to the existing reservation and subject to a maximum of ten per cent of the posts in each category.',
      layman_explanation: 'Guarantees equal opportunity for every Indian citizen to apply for government jobs, civil services, and public sector employment without discrimination, while enabling reservation quotas for underrepresented backward classes and economically weaker sections.',
      practical_examples: 'All civil service exams (UPSC/State PSC) must publish transparent eligibility criteria and provide fair recruitment avenues without nepotism or discriminatory exclusion.',
      key_points: ['Guarantees non-discriminatory public recruitment.', 'Permits reservation in appointments under Art 16(4) for backward classes not adequately represented.', 'Permits 10% EWS reservation under Art 16(6).'],
      punishment_or_remedy: 'High Court / CAT (Central Administrative Tribunal) petitions.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 16,
    },
    {
      law_id: constLawId,
      chapter_id: partConst3.id,
      content_type: 'ARTICLE',
      section_number: 'Article 17',
      title: 'Abolition of Untouchability',
      statutory_text: '"Untouchability" is abolished and its practice in any form is forbidden. The enforcement of any disability arising out of "Untouchability" shall be an offence punishable in accordance with law.',
      layman_explanation: 'An absolute fundamental right that completely abolishes the practice of untouchability in India. Enforcing social, religious, or caste disabilities against any person is a cognizable criminal offence backed by the Protection of Civil Rights Act, 1955.',
      practical_examples: 'Preventing an individual from entering a place of public worship or drawing drinking water from a public water source on grounds of untouchability attracts rigorous penal prosecution.',
      key_points: ['An absolute right with zero exceptions or reasonable restrictions.', 'Enforceable against private individuals as well as the State.', 'Supported by the Protection of Civil Rights Act 1955 and SC/ST Act 1989.'],
      punishment_or_remedy: 'Criminal prosecution with imprisonment and fines under statutory penal acts.',
      is_cognizable: true,
      is_bailable: false,
      is_compoundable: false,
      order_index: 17,
    },
    {
      law_id: constLawId,
      chapter_id: partConst3.id,
      content_type: 'ARTICLE',
      section_number: 'Article 18',
      title: 'Abolition of Titles',
      statutory_text: '(1) No title, not being a military or academic distinction, shall be conferred by the State.\n\n(2) No citizen of India shall accept any title from any foreign State.\n\n(3) No person who is not a citizen of India shall, while he holds any office of profit or trust under the State, accept without the consent of the President any title from any foreign State.\n\n(4) No person holding any office of profit or trust under the State shall, without the consent of the President, accept any present, emolument, or office of any kind from or under any foreign State.',
      layman_explanation: 'Abolishes aristocratic and colonial titles (such as Rai Bahadur, Sir, Maharaja) to maintain a republican democracy where all citizens stand on equal footing. Permits only military ranks (Captain, Major, General) and academic achievements (Doctor, Professor).',
      practical_examples: 'The Republic of India confers civilian awards (Bharat Ratna, Padma Vibhushan) as state decorations, but recipients cannot use them as hereditary prefix or suffix titles.',
      key_points: ['Eliminates feudal and aristocratic social hierarchies.', 'National Awards (Padma awards) are honors, not titles (*Balaji Raghavan v. UOI*).'],
      punishment_or_remedy: 'Forfeiture of civilian honors upon misuse as titles.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 18,
    },
    {
      law_id: constLawId,
      chapter_id: partConst3.id,
      content_type: 'ARTICLE',
      section_number: 'Article 19',
      title: 'Protection of Six Democratic Freedoms',
      statutory_text: '(1) All citizens shall have the right—\n(a) to freedom of speech and expression;\n(b) to assemble peaceably and without arms;\n(c) to form associations or unions or co-operative societies;\n(d) to move freely throughout the territory of India;\n(e) to reside and settle in any part of the territory of India; and\n(g) to practise any profession, or to carry on any occupation, trade or business.\n\n(2) Nothing in sub-clause (a) of clause (1) shall affect the operation of any existing law, or prevent the State from making any law, in so far as such law imposes reasonable restrictions on the exercise of the right conferred by the said sub-clause in the interests of the sovereignty and integrity of India, the security of the State, friendly relations with foreign States, public order, decency or morality, or in relation to contempt of court, defamation or incitement to an offence.\n\n(3) Nothing in sub-clause (b) of clause (1) shall affect the operation of any existing law in so far as it imposes, or prevent the State from making any law imposing, in the interests of the sovereignty and integrity of India or public order, reasonable restrictions on the exercise of the right conferred by the said sub-clause.\n\n(4) Nothing in sub-clause (c) of clause (1) shall affect the operation of any existing law in so far as it imposes, or prevent the State from making any law imposing, in the interests of the sovereignty and integrity of India or public order or morality, reasonable restrictions on the exercise of the right conferred by the said sub-clause.\n\n(5) Nothing in sub-clauses (d) and (e) of clause (1) shall affect the operation of any existing law in so far as it imposes, or prevent the State from making any law imposing, reasonable restrictions on the exercise of any of the rights conferred by the said sub-clauses either in the interests of the general public or for the protection of the interests of any Scheduled Tribe.\n\n(6) Nothing in sub-clause (g) of clause (1) shall affect the operation of any existing law in so far as it imposes, or prevent the State from making any law imposing, in the interests of the general public, reasonable restrictions on the exercise of the right conferred by the said sub-clause.',
      layman_explanation: 'Guarantees six essential democratic freedoms to Indian citizens: Freedom of Speech and Press, Peaceful Assembly, Forming Unions, Nationwide Movement, Residence Anywhere in India, and Trade/Profession. Subject to reasonable restrictions in the interest of sovereignty, public order, and morality.',
      practical_examples: 'A journalist publishing an analytical investigative report on government policies is protected under Article 19(1)(a) freedom of speech and press.',
      key_points: ['Available exclusively to Indian citizens.', 'Subject only to exhaustively enumerated reasonable restrictions under Articles 19(2)–19(6).', 'Includes Right to Information, Freedom of Press, and Right to Internet access (*Anuradha Bhasin*).'],
      punishment_or_remedy: 'Writ of Mandamus or Certiorari quashing arbitrary bans and restrictions.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 19,
    },
    {
      law_id: constLawId,
      chapter_id: partConst3.id,
      content_type: 'ARTICLE',
      section_number: 'Article 20',
      title: 'Protection in Respect of Conviction for Offences',
      statutory_text: '(1) No person shall be convicted of any offence except for violation of a law in force at the time of the commission of the act charged as an offence, nor be subjected to a penalty greater than that which might have been inflicted under the law in force at the time of the commission of the offence.\n\n(2) No person shall be prosecuted and punished for the same offence more than once.\n\n(3) No person accused of any offence shall be compelled to be a witness against himself.',
      layman_explanation: 'Provides three vital constitutional shields against criminal prosecution: (1) Protection against retrospective criminal laws (Ex-Post Facto), (2) Protection against Double Jeopardy (cannot be punished twice for the exact same offence), and (3) Protection against Self-Incrimination (cannot be forced to confess).',
      practical_examples: 'Police cannot compel an accused to sign a forced confession or undergo involuntary narco-analysis tests without consent (*Selvi v. State of Karnataka*).',
      key_points: ['Cannot be suspended even during a National Emergency (Article 359).', 'Prohibits retroactive criminal penalties.', 'Inviolable privilege against self-incrimination.'],
      punishment_or_remedy: 'Discharge, acquittal, or quashing of illegal charge sheets.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 20,
    },
    {
      law_id: constLawId,
      chapter_id: partConst3.id,
      content_type: 'ARTICLE',
      section_number: 'Article 21',
      title: 'Protection of Life and Personal Liberty',
      statutory_text: 'No person shall be deprived of his life or personal liberty except according to procedure established by law.',
      layman_explanation: 'The supreme fundamental right in Indian constitutional jurisprudence. It guarantees life with human dignity, right to clean air and water, right to privacy, right to health, right against custodial torture, right to shelter, right to speedy trial, and right to free legal aid.',
      practical_examples: 'In K.S. Puttaswamy (2017), a 9-judge Constitution Bench held that the Right to Privacy is an intrinsic and inalienable part of Article 21.',
      key_points: ['Cannot be suspended during National Emergency.', 'Expanded through landmark rulings (*Maneka Gandhi*, *Puttaswamy*, *Olga Tellis*).', 'Requires procedure established by law to be just, fair, and reasonable.'],
      punishment_or_remedy: 'Supreme Court & High Court writs, emergency stay orders, and compensation for illegal detention.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 21,
    },
    {
      law_id: constLawId,
      chapter_id: partConst3.id,
      content_type: 'ARTICLE',
      section_number: 'Article 21A',
      title: 'Right to Free and Compulsory Education (Ages 6 to 14)',
      statutory_text: 'The State shall provide free and compulsory education to all children of the age of six to fourteen years in such manner as the State may, by law, determine.',
      layman_explanation: 'Mandates the State to provide free and compulsory elementary school education to every child between the ages of 6 and 14 years. Enforced through the Right of Children to Free and Compulsory Education (RTE) Act, 2009.',
      practical_examples: 'Every government school must provide free admission, textbooks, and meals to children aged 6–14, and private schools must reserve 25% seats for underprivileged children under the RTE Act.',
      key_points: ['Inserted by the 86th Constitutional Amendment Act, 2002.', 'Creates an enforceable fundamental right for elementary schooling.', 'Backed by statutory mandates in the RTE Act 2009.'],
      punishment_or_remedy: 'Mandamus petitions commanding state school education authorities to grant admission.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 21.1,
    },
    {
      law_id: constLawId,
      chapter_id: partConst3.id,
      content_type: 'ARTICLE',
      section_number: 'Article 22',
      title: 'Protection Against Arrest and Detention in Certain Cases',
      statutory_text: '(1) No person who is arrested shall be detained in custody without being informed, as soon as may be, of the grounds for such arrest nor shall he be denied the right to consult, and to be defended by, a legal practitioner of his choice.\n\n(2) Every person who is arrested and detained in custody shall be produced before the nearest magistrate within a period of twenty-four hours of such arrest excluding the time necessary for the journey from the place of arrest to the court of the magistrate and no such person shall be detained in custody beyond the said period without the authority of a magistrate.\n\n(3) Nothing in clauses (1) and (2) shall apply—\n(a) to any person who for the time being is an enemy alien; or\n(b) to any person who is arrested or detained under any law providing for preventive detention.\n\n(4) No law providing for preventive detention shall authorise the detention of a person for a longer period than three months unless an Advisory Board consisting of persons who are, or have been, or are qualified to be appointed as, Judges of a High Court has reported before the expiration of the said period of three months that there is in its opinion sufficient cause for such detention.',
      layman_explanation: 'Mandates that any arrested person must be informed of the grounds of arrest, has the fundamental right to consult a lawyer, and must be produced before a Judicial Magistrate within 24 hours of arrest (excluding journey time). Also regulates preventive detention limits.',
      practical_examples: 'If police detain a suspect without producing them before a magistrate within 24 hours, the detention becomes unconstitutional and illegal.',
      key_points: ['Mandatory production before Judicial Magistrate within 24 hours.', 'Right to consult and be represented by an advocate of choice.', 'Grounds of arrest must be communicated in writing promptly (*Pankaj Bansal*).'],
      punishment_or_remedy: 'Writ of Habeas Corpus ordering immediate release from unlawful custody.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 22,
    },
    {
      law_id: constLawId,
      chapter_id: partConst3.id,
      content_type: 'ARTICLE',
      section_number: 'Article 23',
      title: 'Prohibition of Traffic in Human Beings and Forced Labour (Begar)',
      statutory_text: '(1) Traffic in human beings and begar and other similar forms of forced labour are prohibited and any contravention of this provision shall be an offence punishable in accordance with law.\n\n(2) Nothing in this article shall prevent the State from imposing compulsory service for public purposes, and in imposing such service the State shall not make any discrimination on grounds only of religion, race, caste or class or any of them.',
      layman_explanation: 'Bans all forms of human trafficking, commercial exploitation, bonded labour, and forced work without fair remuneration (Begar). Enforceable against the State and private employers alike.',
      practical_examples: 'A brick kiln operator forcing labourers to work without wages to repay inherited family debts is guilty of bonded labour under Article 23 and penal statutes.',
      key_points: ['Prohibits bonded labour and commercial human trafficking.', 'Enforceable against both State and private actors.', 'Paying less than statutory minimum wage constitutes forced labour (*PUDR v. UOI*).'],
      punishment_or_remedy: 'Criminal prosecution under Bonded Labour System (Abolition) Act & BNS.',
      is_cognizable: true,
      is_bailable: false,
      is_compoundable: false,
      order_index: 23,
    },
    {
      law_id: constLawId,
      chapter_id: partConst3.id,
      content_type: 'ARTICLE',
      section_number: 'Article 24',
      title: 'Prohibition of Employment of Children in Factories and Hazardous Work',
      statutory_text: 'No child below the age of fourteen years shall be employed to work in any factory or mine or engaged in any other hazardous employment.',
      layman_explanation: 'Completely bans employing any child under 14 years in factories, mines, chemical units, or hazardous occupations to protect their physical development and ensure schooling under Article 21A.',
      practical_examples: 'Employing children under 14 in firecracker manufacturing, mining, or textile spinning units constitutes a severe constitutional and statutory crime.',
      key_points: ['Absolute ban on hazardous child employment below 14 years.', 'Reinforced by the Child and Adolescent Labour (Prohibition and Regulation) Act 1986.'],
      punishment_or_remedy: 'Rigorous penal imprisonment and statutory fines on employers.',
      is_cognizable: true,
      is_bailable: false,
      is_compoundable: false,
      order_index: 24,
    },
    {
      law_id: constLawId,
      chapter_id: partConst3.id,
      content_type: 'ARTICLE',
      section_number: 'Article 25',
      title: 'Freedom of Conscience and Free Profession, Practice and Propagation of Religion',
      statutory_text: '(1) Subject to public order, morality and health and to the other provisions of this Part, all persons are equally entitled to freedom of conscience and the right freely to profess, practise and propagate religion.\n\n(2) Nothing in this article shall affect the operation of any existing law or prevent the State from making any law—\n(a) regulating or restricting any economic, financial, political or other secular activity which may be associated with religious practice;\n(b) providing for social welfare and reform or the throwing open of Hindu religious institutions of a public character to all classes and sections of Hindus.',
      layman_explanation: 'Guarantees every individual the spiritual freedom of conscience and the right to freely follow, practice rituals, and peacefully share their religious faith, subject to public order, morality, and health.',
      practical_examples: 'Citizens have the constitutional right to build places of worship and observe religious festivals peacefully without state interference, provided public order is maintained.',
      key_points: ['Applies to both citizens and foreign nationals.', 'Subject to the Essential Religious Practices doctrine established by the Supreme Court.', 'Subject to public order, health, and morality restrictions.'],
      punishment_or_remedy: 'High Court / Supreme Court writs protecting religious freedom.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 25,
    },
    {
      law_id: constLawId,
      chapter_id: partConst3.id,
      content_type: 'ARTICLE',
      section_number: 'Article 26',
      title: 'Freedom to Manage Religious Affairs',
      statutory_text: 'Subject to public order, morality and health, every religious denomination or any section thereof shall have the right—\n(a) to establish and maintain institutions for religious and charitable purposes;\n(b) to manage its own affairs in matters of religion;\n(c) to own and acquire movable and immovable property; and\n(d) to administer such property in accordance with law.',
      layman_explanation: 'Grants religious denominations and institutions the constitutional autonomy to establish trusts, manage temples, mosques, churches, or gurudwaras, own assets, and conduct internal rituals in accordance with law.',
      practical_examples: 'A religious trust has the legal standing to purchase property, construct community halls, and administer religious rituals without state takeover.',
      key_points: ['Guarantees collective institutional freedom for religious groups.', 'Protects ownership and administration of religious trust properties.'],
      punishment_or_remedy: 'Civil and constitutional suits challenging unlawful state management takeovers.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 26,
    },
    {
      law_id: constLawId,
      chapter_id: partConst3.id,
      content_type: 'ARTICLE',
      section_number: 'Article 27',
      title: 'Freedom as to Payment of Taxes for Promotion of Any Particular Religion',
      statutory_text: 'No person shall be compelled to pay any taxes, the proceeds of which are specifically appropriated in payment of expenses for the promotion or maintenance of any particular religion or religious denomination.',
      layman_explanation: 'Maintains India’s secular character by prohibiting the State from levying any tax where public funds would be exclusively spent on promoting or maintaining one specific religion.',
      practical_examples: 'The government cannot impose a specific religious tax on citizens to fund the construction or maintenance of shrines of any single faith.',
      key_points: ['Prohibits state taxation for religious patronage.', 'Allows fee collection for public administrative services and pilgrim security.'],
      punishment_or_remedy: 'Judicial quashing of discriminatory tax levies.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 27,
    },
    {
      law_id: constLawId,
      chapter_id: partConst3.id,
      content_type: 'ARTICLE',
      section_number: 'Article 28',
      title: 'Freedom as to Attendance at Religious Instruction in Educational Institutions',
      statutory_text: '(1) No religious instruction shall be provided in any educational institution wholly maintained out of State funds.\n\n(2) Nothing in clause (1) shall apply to an educational institution which is administered by the State but has been established under any endowment or trust which requires that religious instruction shall be imparted in such institution.\n\n(3) No person attending any educational institution recognised by the State or receiving aid out of State funds shall be required to take part in any religious instruction that may be imparted in such institution or to attend any religious worship that may be conducted in such institution or in any premises attached thereto unless such person or, if such person is a minor, his guardian has given his consent thereto.',
      layman_explanation: 'Prohibits compulsory religious prayers or religious preaching in schools and colleges that are fully funded by the State. In state-aided institutions, students cannot be forced to participate without voluntary consent.',
      practical_examples: 'A government degree college funded by public exchequer cannot mandate compulsory religious classes or exams for its students.',
      key_points: ['Complete ban on religious instruction in fully state-maintained institutions.', 'Voluntary consent required in state-recognized or state-aided schools.'],
      punishment_or_remedy: 'Writs restraining educational authorities from imposing religious mandates.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 28,
    },
    {
      law_id: constLawId,
      chapter_id: partConst3.id,
      content_type: 'ARTICLE',
      section_number: 'Article 29',
      title: 'Protection of Interests of Minorities (Language, Script & Culture)',
      statutory_text: '(1) Any section of the citizens residing in the territory of India or any part thereof having a distinct language, script or culture of its own shall have the right to conserve the same.\n\n(2) No citizen shall be denied admission into any educational institution maintained by the State or receiving aid out of State funds on grounds only of religion, race, caste, language or any of them.',
      layman_explanation: 'Protects cultural diversity by granting any group of citizens the constitutional right to conserve their distinct language, script, or cultural heritage. Also guarantees that no citizen can be denied admission to state-funded educational institutions based on language or religion.',
      practical_examples: 'Linguistic communities residing anywhere in India have the right to operate cultural literature societies and schools to preserve their native dialect.',
      key_points: ['Protects linguistic and cultural heritage of all citizen groups.', 'Prohibits discriminatory denial of admission in state-aided institutions.'],
      punishment_or_remedy: 'Constitutional writs against discriminatory admission bans.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 29,
    },
    {
      law_id: constLawId,
      chapter_id: partConst3.id,
      content_type: 'ARTICLE',
      section_number: 'Article 30',
      title: 'Right of Minorities to Establish and Administer Educational Institutions',
      statutory_text: '(1) All minorities, whether based on religion or language, shall have the right to establish and administer educational institutions of their choice.\n\n(1A) In making any law providing for the compulsory acquisition of any property of an educational institution established and administered by a minority, referred to in clause (1), the State shall ensure that the amount fixed by or determined under such law for the acquisition of such property is such as would not restrict or abrogate the right guaranteed under that clause.\n\n(2) The State shall not, in granting aid to educational institutions, discriminate against any educational institution on the ground that it is under the management of a minority, whether based on religion or language.',
      layman_explanation: 'Grants religious and linguistic minorities the fundamental right to establish and run schools, colleges, and universities of their choice, and prohibits the State from discriminating in grants or aid.',
      practical_examples: 'Minority-managed colleges have the constitutional right to administrative autonomy and faculty selection without arbitrary state takeovers (*T.M.A. Pai Foundation*).',
      key_points: ['Applies to religious and linguistic minorities.', 'Guarantees institutional autonomy in administration and governance.'],
      punishment_or_remedy: 'High Court / Supreme Court orders quashing unauthorized state interference.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 30,
    },
    {
      law_id: constLawId,
      chapter_id: partConst3.id,
      content_type: 'ARTICLE',
      section_number: 'Article 31A',
      title: 'Saving of Laws Providing for Acquisition of Estates',
      statutory_text: '(1) Notwithstanding anything contained in article 13, no law providing for—\n(a) the acquisition by the State of any estate or of any rights therein or the extinguishment or modification of any such rights, or\n(b) the taking over of the management of any property by the State for a limited period either in the public interest or in order to secure the proper management of the property, or\n(c) the amalgamation of two or more corporations either in the public interest or in order to secure the proper management of any of the corporations, or\n(d) the extinguishment or modification of any rights of managing agents, secretaries and treasurers, managing directors, directors or managers of corporations, or of any voting rights of shareholders thereof, or\n(e) the extinguishment or modification of any rights accruing by virtue of any agreement, lease or licence for the purpose of searching for, or winning, any mineral or mineral oil, or the premature termination or cancellation of any such agreement, lease or licence,\nshall be deemed to be void on the ground that it is inconsistent with, or takes away or abridges any of the rights conferred by article 14 or article 19.',
      layman_explanation: 'Protects major land reform, agrarian reform, and mineral acquisition laws from being challenged under Article 14 (Equality) or Article 19 (Freedom of Trade) to enable fair distribution of agricultural land.',
      practical_examples: 'State land ceiling laws redistributing vast agricultural land to landless farmers are protected under Article 31A.',
      key_points: ['Enables agrarian land reforms and state takeover of mineral leases.', 'Shields social welfare legislation from Article 14 & 19 challenges.'],
      punishment_or_remedy: 'Statutory compensation under agricultural land ceiling laws.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 31.1,
    },
    {
      law_id: constLawId,
      chapter_id: partConst3.id,
      content_type: 'ARTICLE',
      section_number: 'Article 31B',
      title: 'Validation of Certain Acts and Regulations (Ninth Schedule)',
      statutory_text: 'Without prejudice to the generality of the provisions contained in article 31A, none of the Acts and Regulations specified in the Ninth Schedule nor any of the provisions thereof shall be deemed to be void, or ever to have become void, on the ground that such Act, Regulation or provision is inconsistent with, or takes away or abridges any of the rights conferred by, any provisions of this Part, and notwithstanding any judgment, decree or order of any court or tribunal to the contrary, each of the said Acts and Regulations shall, subject to the power of any competent Legislature to repeal or amend it, continue in force.',
      layman_explanation: 'Creates the Ninth Schedule of the Constitution to protect vital socio-economic statutes from judicial challenges. However, under the landmark Supreme Court ruling in *I.R. Coelho (2007)*, any Ninth Schedule law violating the Basic Structure of the Constitution is subject to judicial review.',
      practical_examples: 'Land reform statutes placed in the Ninth Schedule are valid, but laws violating basic rights (like judicial review or fair elections) can be reviewed by the Supreme Court.',
      key_points: ['Constitutional shield for listed Ninth Schedule statutes.', 'Subject to Basic Structure doctrine review post-1973 (*I.R. Coelho*).'],
      punishment_or_remedy: 'Constitutional challenge before a 9-judge Constitution Bench.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 31.2,
    },
    {
      law_id: constLawId,
      chapter_id: partConst3.id,
      content_type: 'ARTICLE',
      section_number: 'Article 31C',
      title: 'Saving of Laws Giving Effect to Certain Directive Principles',
      statutory_text: 'Notwithstanding anything contained in article 13, no law giving effect to the policy of the State towards securing all or any of the principles laid down in Part IV shall be deemed to be void on the ground that it is inconsistent with, or takes away or abridges any of the rights conferred by article 14 or article 19; and no law containing a declaration that it is for giving effect to such policy shall be called in question in any court on the ground that it does not give effect to such policy.',
      layman_explanation: 'Protects socialist and public welfare legislation aimed at distributing community resources (Article 39(b)) and preventing concentration of wealth (Article 39(c)) from being struck down under Article 14 or 19.',
      practical_examples: 'Nationalization of critical national resources and essential utility services to prevent private monopolies is protected under Article 31C.',
      key_points: ['Subordinates Article 14 & 19 to Article 39(b) and 39(c) welfare directives (*Kesavananda Bharati*).', 'Judicial review retained over the nexus between law and Directive Principles.'],
      punishment_or_remedy: 'Constitutional scrutiny of legislative nexus.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 31.3,
    },
    {
      law_id: constLawId,
      chapter_id: partConst3.id,
      content_type: 'ARTICLE',
      section_number: 'Article 32',
      title: 'Remedies for Enforcement of Fundamental Rights (Supreme Court Writs)',
      statutory_text: '(1) The right to move the Supreme Court by appropriate proceedings for the enforcement of the rights conferred by this Part is guaranteed.\n\n(2) The Supreme Court shall have power to issue directions or orders or writs, including writs in the nature of habeas corpus, mandamus, prohibition, quo warranto and certiorari, whichever may be appropriate, for the enforcement of any of the rights conferred by this Part.\n\n(3) Without prejudice to the powers conferred on the Supreme Court by clauses (1) and (2), Parliament may by law empower any other court to exercise within the local limits of its jurisdiction all or any of the powers exercisable by the Supreme Court under clause (2).\n\n(4) The right guaranteed by this article shall not be suspended except as otherwise provided for by this Constitution.',
      layman_explanation: 'Dr. B.R. Ambedkar called Article 32 the "Heart and Soul of the Constitution". It gives every citizen the fundamental right to approach the Supreme Court of India directly for the issuance of 5 Constitutional Writs: Habeas Corpus (release from unlawful custody), Mandamus (compel performance of public duty), Prohibition (halt unauthorized tribunal proceedings), Certiorari (quash illegal administrative orders), and Quo Warranto (challenge unlawful public office holders).',
      practical_examples: 'A citizen illegally detained in police custody without magistrate production can file an urgent Habeas Corpus petition under Article 32 directly before the Chief Justice of India.',
      key_points: ['A fundamental right in itself to enforce all other fundamental rights.', 'Enables the 5 Constitutional Writs: Habeas Corpus, Mandamus, Prohibition, Certiorari, and Quo Warranto.', 'Direct standing before the Supreme Court of India.'],
      punishment_or_remedy: 'Issuance of binding Constitutional Writs and compensation for rights violations.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 32,
    },
    {
      law_id: constLawId,
      chapter_id: partConst3.id,
      content_type: 'ARTICLE',
      section_number: 'Article 33',
      title: 'Power of Parliament to Modify Rights in Application to Armed Forces',
      statutory_text: 'Parliament may, by law, determine to what extent any of the rights conferred by this Part shall, in their application to—\n(a) the members of the Armed Forces; or\n(b) the members of the Forces charged with the maintenance of public order; or\n(c) persons employed in any bureau or other organisation established by the State for purposes of intelligence or counter intelligence; or\n(d) person employed in, or in connection with, the telecommunication systems set up for the purposes of any Force, bureau or organisation referred to in clauses (a) to (c),\nbe restricted or abrogated so as to ensure the proper discharge of their duties and the maintenance of discipline among them.',
      layman_explanation: 'Empowers Parliament to modify or restrict certain fundamental rights (such as forming unions, public political demonstrations, or media communication) for members of the Army, Navy, Air Force, Police, and Intelligence agencies (RAW, IB) to maintain military discipline.',
      practical_examples: 'Military personnel cannot form political trade unions or strike because Parliament has enacted the Army Act 1950 restricting Article 19 rights under Article 33 authority.',
      key_points: ['Exclusive power of Parliament (State Legislatures cannot enact Article 33 laws).', 'Maintains military discipline and operational confidentiality in armed forces.'],
      punishment_or_remedy: 'Armed Forces Tribunal (AFT) proceedings and court martial review.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 33,
    },
    {
      law_id: constLawId,
      chapter_id: partConst3.id,
      content_type: 'ARTICLE',
      section_number: 'Article 34',
      title: 'Restriction on Rights Conferred by this Part while Martial Law is in Force',
      statutory_text: 'Notwithstanding anything in the foregoing provisions of this Part, Parliament may by law indemnify any person in the service of the Union or of a State or any other person in respect of any act done by him in connection with the maintenance or restoration of order in any area within the territory of India where martial law was in force or validate any sentence passed, punishment inflicted, forfeiture ordered or other act done under martial law in such area.',
      layman_explanation: 'Enables Parliament to indemnify military officers and state servants for actions taken in good faith to restore public order when Martial Law (military rule) is declared in an area experiencing extreme insurrection or war.',
      practical_examples: 'Parliament can pass an Indemnity Act protecting armed forces personnel who operated under martial law to restore peace during extreme civil rebellion.',
      key_points: ['Applies only when military rule (Martial Law) is officially in force.', 'Parliament can pass an Indemnity Act validating emergency restoration measures.'],
      punishment_or_remedy: 'Statutory indemnity provisions enacted by Parliament.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 34,
    },
    {
      law_id: constLawId,
      chapter_id: partConst3.id,
      content_type: 'ARTICLE',
      section_number: 'Article 35',
      title: 'Legislation to Give Effect to the Provisions of this Part',
      statutory_text: 'Notwithstanding anything in this Constitution,—\n(a) Parliament shall have, and the Legislature of a State shall not have, power to make laws—\n(i) with respect to any of the matters which under clause (3) of article 16, clause (3) of article 32, article 33 and article 34 may be provided for by law; and\n(ii) for prescribing punishment for those acts which are declared to be offences under this Part;\nand Parliament shall, as soon as may be after the commencement of this Constitution, make laws for prescribing punishment for the acts referred to in sub-clause (ii);\n(b) any law in force immediately before the commencement of this Constitution in the territory of India with respect to any of the matters referred to in sub-clause (i) of clause (a) or providing for punishment for any act referred to in sub-clause (ii) of that clause shall, subject to the terms thereof and to any adaptations and modifications that may be made therein under article 372, continue in force until altered or repealed or amended by Parliament.',
      layman_explanation: 'Vests exclusive legislative power in the Parliament of India (to the exclusion of State Assemblies) to prescribe penal punishments for offences declared under Part III (e.g. Untouchability under Art 17, Forced Labour under Art 23) ensuring uniform criminal penalties across all states.',
      practical_examples: 'Only the Parliament of India can enact laws punishing untouchability (Protection of Civil Rights Act) or forced labour (Bonded Labour Abolition Act), ensuring identical protection across every Indian state.',
      key_points: ['Exclusive jurisdiction of Parliament to legislate penal sanctions under Part III.', 'State legislatures cannot alter or enact laws prescribing Part III criminal offences.'],
      punishment_or_remedy: 'Uniform central penal statutes enacted by Parliament.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 35,
    },

    // =======================================================================
    // CONSTITUTION OF INDIA: PART IV & IVA (DIRECTIVE PRINCIPLES & DUTIES)
    // =======================================================================
    {
      law_id: constLawId,
      chapter_id: partConst4.id,
      content_type: 'ARTICLE',
      section_number: 'Article 38',
      title: 'State to Secure a Social Order for the Promotion of Welfare of the People',
      statutory_text: '(1) The State shall strive to promote the welfare of the people by securing and protecting as effectively as it may a social order in which justice, social, economic and political, shall inform all the institutions of the national life.\n\n(2) The State shall, in particular, strive to minimise the inequalities in income, and endeavour to eliminate inequalities in status, facilities and opportunities, not only amongst individuals but also amongst groups of people residing in different areas or engaged in different vocations.',
      layman_explanation: 'Directs the State to create a fair and just social order by reducing income inequality and eliminating disparities in opportunities, education, healthcare, and employment across India.',
      practical_examples: 'Government welfare schemes providing free public healthcare, subsidized ration, and direct benefit transfers are enacted under the mandate of Article 38.',
      key_points: ['Constitutional mandate for a welfare state.', 'Directs elimination of income, status, and opportunity inequalities.'],
      punishment_or_remedy: 'Guiding constitutional principle for legislative welfare policies.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 38,
    },
    {
      law_id: constLawId,
      chapter_id: partConst4.id,
      content_type: 'ARTICLE',
      section_number: 'Article 39A',
      title: 'Equal Justice and Free Legal Aid',
      statutory_text: 'The State shall secure that the operation of the legal system promotes justice, on a basis of equal opportunity, and shall, in particular, provide free legal aid, by suitable legislation or schemes or in any other way, to ensure that opportunities for securing justice are not denied to any citizen by reason of economic or other disabilities.',
      layman_explanation: 'Constitutional basis for the National Legal Services Authority (NALSA) and State Legal Services Authorities (SLSA). Guarantees free legal advice, court lawyers, and bail assistance to poor, undertrial prisoners, and marginalized citizens so that no one is denied justice due to poverty.',
      practical_examples: 'An undertrial prisoner unable to afford a private lawyer is assigned a free legal aid advocate by the District Legal Services Authority (DLSA) under Article 39A and the Legal Services Authorities Act, 1987.',
      key_points: ['Mandates free legal aid as a state obligation.', 'Statutory realization through NALSA, Lok Adalats, and DLSA legal aid clinics.', 'Part of Article 21 fair procedure (*Hussainara Khatoon*).'],
      punishment_or_remedy: 'Statutory appointment of free legal aid advocate via NALSA / DLSA.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 39.1,
    },
    {
      law_id: constLawId,
      chapter_id: partConst4.id,
      content_type: 'ARTICLE',
      section_number: 'Article 44',
      title: 'Uniform Civil Code for the Citizens',
      statutory_text: 'The State shall endeavour to secure for the citizens a Uniform Civil Code throughout the territory of India.',
      layman_explanation: 'Directs the State to formulate a unified, secular set of civil laws governing marriage, divorce, maintenance, adoption, and inheritance applicable equally to all Indian citizens regardless of religion.',
      practical_examples: 'The enactment of uniform laws on inheritance, marriage registration, and succession applicable across all communities (*Shah Bano*, *Sarla Mudgal*).',
      key_points: ['Directive Principle aimed at gender equality and secular civil law harmony.', 'Enacted and implemented in the State of Uttarakhand and Goa.'],
      punishment_or_remedy: 'Legislative enactment by Parliament and State Assemblies.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 44,
    },
    {
      law_id: constLawId,
      chapter_id: partConst4.id,
      content_type: 'ARTICLE',
      section_number: 'Article 48A',
      title: 'Protection and Improvement of Environment and Safeguarding of Forests',
      statutory_text: 'The State shall endeavour to protect and improve the environment and to safeguard the forests and wild life of the country.',
      layman_explanation: 'Constitutional charter for environmental governance in India. Mandates the State to protect forests, wetlands, air, and water bodies, and enforce environmental protection laws through MoEFCC, State Pollution Control Boards, and the National Green Tribunal (NGT).',
      practical_examples: 'Orders passed by the Supreme Court and NGT shutting down polluting industrial units or halting illegal forest clearing are grounded in Article 48A and Article 21.',
      key_points: ['Inserted by the 42nd Constitutional Amendment Act, 1976.', 'Constitutional bedrock for Environment (Protection) Act, Forest Act, and NGT Act.', 'Enforced jointly with Article 51A(g) citizen environmental duty.'],
      punishment_or_remedy: 'NGT environmental compensation orders and penal closure of non-compliant industries.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 48.1,
    },
    {
      law_id: constLawId,
      chapter_id: partConst4.id,
      content_type: 'ARTICLE',
      section_number: 'Article 50',
      title: 'Separation of Judiciary from Executive',
      statutory_text: 'The State shall take steps to separate the judiciary from the executive in the public services of the State.',
      layman_explanation: 'Guarantees the complete independence of the Indian Judiciary from executive control or political interference, ensuring that Judicial Magistrates and Judges operate impartially under High Court administrative control.',
      practical_examples: 'Judicial magistrates conducting criminal trials are appointed by High Courts, completely independent of police and district executive collectors.',
      key_points: ['Core foundation of the Rule of Law and Basic Structure Doctrine.', 'Ensures criminal and civil trials are adjudicated by an independent judiciary.'],
      punishment_or_remedy: 'Judicial autonomy protected under Articles 233–237.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 50,
    },
    {
      law_id: constLawId,
      chapter_id: partConst4.id,
      content_type: 'ARTICLE',
      section_number: 'Article 51A',
      title: 'Fundamental Duties of Every Indian Citizen',
      statutory_text: 'It shall be the duty of every citizen of India—\n(a) to abide by the Constitution and respect its ideals and institutions, the National Flag and the National Anthem;\n(b) to cherish and follow the noble ideals which inspired our national struggle for freedom;\n(c) to uphold and protect the sovereignty, unity and integrity of India;\n(d) to defend the country and render national service when called upon to do so;\n(e) to promote harmony and the spirit of common brotherhood amongst all the people of India transcending religious, linguistic and regional or sectional diversities; to renounce practices derogatory to the dignity of women;\n(f) to value and preserve the rich heritage of our composite culture;\n(g) to protect and improve the natural environment including forests, lakes, rivers and wild life, and to have compassion for living creatures;\n(h) to develop the scientific temper, humanism and the spirit of inquiry and reform;\n(i) to safeguard public property and to abjure violence;\n(j) to strive towards excellence in all spheres of individual and collective activity so that the nation constantly rises to higher levels of endeavour and achievement;\n(k) who is a parent or guardian to provide opportunities for education to his child or, as the case may be, ward between the age of six and fourteen years.',
      layman_explanation: 'Enumerates the 11 Fundamental Duties of every Indian citizen, including respecting the National Flag and Constitution, protecting forests, rivers and animals (Art 51A(g)), abjuring violence, promoting scientific temper, renouncing practices derogatory to women, and providing schooling to children aged 6–14 (Art 51A(k)).',
      practical_examples: 'Citizens have a constitutional duty under Article 51A(g) and 51A(i) to refrain from polluting rivers or damaging public infrastructure during demonstrations.',
      key_points: ['10 duties added by 42nd Amendment (1976) on Swaran Singh Committee recommendation; 11th duty (k) added by 86th Amendment (2002).', 'Non-enforceable directly by writs, but used by Courts to interpret statutes and test reasonable restrictions.'],
      punishment_or_remedy: 'Statutory penal acts (Prevention of Insults to National Honour Act, Wildlife Protection Act, Prevention of Damage to Public Property Act).',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 51.1,
    },

    // =======================================================================
    // CONSTITUTION OF INDIA: PART VI (CHAPTER V) — THE HIGH COURTS IN THE STATES
    // =======================================================================
    {
      law_id: constLawId,
      chapter_id: partConst6.id,
      content_type: 'ARTICLE',
      section_number: 'Article 226',
      title: 'Power of High Courts to Issue Certain Writs',
      statutory_text: '(1) Notwithstanding anything in article 32, every High Court shall have power, throughout the territories in relation to which it exercises jurisdiction, to issue to any person or authority, including in appropriate cases, any Government, within those territories directions, orders or writs, including writs in the nature of habeas corpus, mandamus, prohibition, quo warranto and certiorari, or any of them, for the enforcement of any of the rights conferred by Part III and for any other purpose.\n\n(2) The power conferred by clause (1) to issue directions, orders or writs to any Government, authority or person may also be exercised by any High Court exercising jurisdiction in relation to the territories within which the cause of action, wholly or in part, arises for the exercise of such power, notwithstanding that the seat of such Government or authority or the residence of such person is not within those territories.\n\n(3) Where any party against whom an interim order, whether by way of injunction or stay or in any other manner, is made on, or in any proceedings relating to, a petition under clause (1)... such party may make an application to the High Court for the vacation of such order...\n\n(4) The power conferred on a High Court by this article shall not be in derogation of the power conferred on the Supreme Court by clause (2) of article 32.',
      layman_explanation: 'Empowers State High Courts with extraordinary writ jurisdiction. The High Court can issue the 5 Prerogative Writs (Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto) not only for Fundamental Rights violations but also for "any other legal right", making its scope wider than Article 32.',
      practical_examples: 'A citizen challenging an arbitrary administrative license cancellation or an illegal demolition notice files a Writ Petition under Article 226 before their State High Court for immediate stay.',
      key_points: ['Wider jurisdiction than Article 32: covers Fundamental Rights AND any ordinary legal rights.', 'High Court has power across its state territorial jurisdiction and where cause of action arises wholly or in part (Art 226(2)).', 'Discretionary constitutional remedy based on natural justice.'],
      punishment_or_remedy: 'High Court Writs, quashing illegal state administrative actions, interim injunctions, and monetary compensation.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 226,
    },
    {
      law_id: constLawId,
      chapter_id: partConst6.id,
      content_type: 'ARTICLE',
      section_number: 'Article 227',
      title: 'Power of Superintendence Over All Courts by the High Court',
      statutory_text: '(1) Every High Court shall have superintendence over all courts and tribunals throughout the territories in relation to which it exercises jurisdiction.\n\n(2) Without prejudice to the generality of the foregoing provisions, the High Court may—\n(a) call for returns from such courts;\n(b) make and issue general rules and prescribe forms for regulating the practice and proceedings of such courts; and\n(c) prescribe forms in which books, entries and accounts shall be kept by the officers of any such courts.\n\n(4) Nothing in this article shall be deemed to confer on a High Court powers of superintendence over any court or tribunal constituted by or under any law relating to the Armed Forces.',
      layman_explanation: 'Vests administrative and judicial superintendence in the High Court over all subordinate District Courts, Sessions Courts, and administrative tribunals in the State to correct grave jurisdictional errors, miscarriage of justice, or tribunal overreach.',
      practical_examples: 'If a Rent Control Tribunal or Consumer Commission acts completely without statutory jurisdiction, an aggrieved party can file a supervisory petition under Article 227 to rectify the jurisdictional defect.',
      key_points: ['Judicial and administrative superintendence over all state courts and tribunals.', 'Exercised sparingly to prevent patent miscarriage of justice and keep inferior courts within bounds.', 'Excludes Armed Forces Tribunals under Art 227(4).'],
      punishment_or_remedy: 'Supervisory orders setting aside illegal subordinate court or tribunal orders.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 227,
    },

    // =======================================================================
    // BHARATIYA NYAYA SANHITA (BNS 2023) SECTIONS
    // =======================================================================
    {
      law_id: bnsLawId,
      chapter_id: chapBnsBody.id,
      content_type: 'SECTION',
      section_number: 'Section 103',
      title: 'Punishment for Murder & Mob Lynching Provisions',
      statutory_text: '(1) Whoever commits murder shall be punished with death or imprisonment for life, and shall also be liable to fine.\n(2) When a group of five or more persons acting in concert commits murder on the ground of race, caste or community, sex, place of birth, language, personal belief or any other similar ground, each member of such group shall be punished with death or with imprisonment for life, and shall also be liable to fine.',
      layman_explanation: 'Replaces Section 302 of the old IPC. It prescribes capital punishment or life imprisonment for intentional killing. Sub-section (2) specifically introduces historic penal provisions against mob lynching and group hate killings by five or more persons.',
      practical_examples: 'A planned poisoning of a business partner is prosecuted under Section 103(1). A group mob attack targeting an individual over communal animosity is prosecuted under Section 103(2).',
      key_points: ['Replaces Section 302 IPC.', 'Introduces specific sub-clause for mob lynching.', 'Requires proof of intention (mens rea) and unlawful killing (actus reus).'],
      punishment_or_remedy: 'Death penalty or Imprisonment for Life, and liable to fine.',
      is_cognizable: true,
      is_bailable: false,
      is_compoundable: false,
      order_index: 103,
    },
    {
      law_id: bnsLawId,
      chapter_id: chapBnsBody.id,
      content_type: 'SECTION',
      section_number: 'Section 106',
      title: 'Causing Death by Negligence (Hit-and-Run Provisions)',
      statutory_text: '(1) Whoever causes the death of any person by doing any rash or negligent act not amounting to culpable homicide, shall be punished with imprisonment of either description for a term which may extend to five years, and shall also be liable to fine...\n(2) Whoever causes the death of any person by rash and negligent driving of vehicle not amounting to culpable homicide, and escapes without reporting it to a police officer or a Magistrate soon after the incident, shall be punished with imprisonment of either description of a term which may extend to ten years, and shall also be liable to fine.',
      layman_explanation: 'Deals with accidental deaths caused by speeding or negligence. Notably, Section 106(2) imposes rigorous punishment up to 10 years imprisonment on drivers who cause a fatal road accident and flee the scene without reporting.',
      practical_examples: 'A driver running a red light at 100 km/h hits a pedestrian, causes death, and speeds away without alerting police. He is prosecuted under Section 106(2) with up to 10 years prison.',
      key_points: ['Replaces Section 304A IPC.', 'Up to 5 years for standard negligence.', 'Up to 10 years for hit-and-run escape without reporting.'],
      punishment_or_remedy: 'Up to 5 years (standard) or up to 10 years (hit-and-run escape), plus fine.',
      is_cognizable: true,
      is_bailable: false,
      is_compoundable: false,
      order_index: 106,
    },
    {
      law_id: bnsLawId,
      chapter_id: chapBnsProp.id,
      content_type: 'SECTION',
      section_number: 'Section 303',
      title: 'Theft & Petty Theft with Reformed Community Service Provision',
      statutory_text: '(1) Whoever, intending to take dishonestly any movable property out of the possession of any person without that person’s consent, moves that property in order to such taking, is said to commit theft.\n(2) Whoever commits theft shall be punished with imprisonment of either description for a term which may extend to three years, or with fine, or with both: Provided that in cases where the value of stolen property is less than five thousand rupees, and the person is convicted for the first time and upon return of the stolen property, the person shall be punished with community service.',
      layman_explanation: 'Standard theft carries up to 3 years imprisonment. However, the BNS introduces a landmark judicial reform: for first-time offenders where the stolen value is less than ₹5,000 and the property is restored, the court awards Community Service instead of jail time.',
      practical_examples: 'A first-time offender steals an item worth ₹1,200 and returns it. The Magistrate sentences him to 2 weeks of public community service rather than imprisonment.',
      key_points: ['Replaces Sections 378 & 379 IPC.', 'First time introduction of "Community Service" as a reformed statutory sentence in Indian criminal law.', 'Requires dishonest intention and physical movement of property.'],
      punishment_or_remedy: 'Imprisonment up to 3 years, or fine. For first-time theft under ₹5,000 restored: Community Service.',
      is_cognizable: true,
      is_bailable: false,
      is_compoundable: true,
      order_index: 303,
    },

    // =======================================================================
    // BHARATIYA NAGARIK SURAKSHA SANHITA (BNSS 2023) SECTIONS
    // =======================================================================
    {
      law_id: bnssLawId,
      chapter_id: chapBnssArrest.id,
      content_type: 'SECTION',
      section_number: 'Section 35',
      title: 'When Police May Arrest Without Warrant & Senior Citizen Safeguards',
      statutory_text: '(1) Any police officer may without an order from a Magistrate and without a warrant, arrest any person who commits, in the presence of a police officer, a cognizable offence...\n(7) No arrest shall be made without prior permission of the officer not below the rank of Deputy Superintendent of Police in case of an offence punishable for a term less than three years if the person is aged sixty years or above or infirm.',
      layman_explanation: 'Regulates police arrest powers and mandates prior written sanction from a senior officer (DSP rank) before arresting senior citizens (60+ years) or infirm persons for offences punishable with less than 3 years.',
      practical_examples: 'In a minor property boundary dispute carrying 1 year penalty, police cannot arbitrarily arrest a 67-year-old pensioner without prior DSP written sanction.',
      key_points: ['Replaces Section 41 CrPC.', 'Mandates Notice of Appearance for offences carrying up to 7 years.', 'Protects senior citizens and infirm individuals from arbitrary custody.'],
      punishment_or_remedy: 'Statutory procedural safeguard protecting citizens against unlawful arrest.',
      is_cognizable: true,
      is_bailable: null,
      is_compoundable: null,
      order_index: 35,
    },
    {
      law_id: bnssLawId,
      chapter_id: chapBnssFir.id,
      content_type: 'SECTION',
      section_number: 'Section 173',
      title: 'Registration of FIRs & Mandatory Zero FIR Provision',
      statutory_text: '(1) Every information relating to the commission of a cognizable offence... shall be recorded in writing by or under the direction of the officer in charge of a police station... and irrespective of the area where the offence was committed, may be given orally or by electronic communication (Zero FIR)...',
      layman_explanation: 'Formally codifies the Zero FIR mandate across all Indian police stations: any police station must register an FIR for a serious crime regardless of jurisdictional territory and transfer it later. Also recognizes electronic FIRs (e-FIRs).',
      practical_examples: 'A citizen whose wallet and phone are snatched at a railway station can register a Zero FIR at any nearby police station without being turned away.',
      key_points: ['Replaces Section 154 CrPC.', 'Statutory codification of Zero FIR across India.', 'Copy of FIR must be provided to the informant free of cost immediately.'],
      punishment_or_remedy: 'Statutory duty enforceable against errant police officers under Section 199 BNS.',
      is_cognizable: true,
      is_bailable: null,
      is_compoundable: null,
      order_index: 173,
    },
    {
      law_id: bnssLawId,
      chapter_id: chapBnssBail.id,
      content_type: 'SECTION',
      section_number: 'Section 482',
      title: 'Anticipatory Bail (Direction for Grant of Bail to Person Apprehending Arrest)',
      statutory_text: '(1) Where any person has reason to believe that he may be arrested on accusation of having committed a non-bailable offence, he may apply to the High Court or the Court of Session for a direction under this section that in the event of such arrest, he shall be released on bail.',
      layman_explanation: 'Allows individuals who reasonably fear wrongful arrest on fabricated criminal charges to approach the Sessions Court or High Court in advance for Anticipatory Bail.',
      practical_examples: 'A corporate director facing malicious criminal threats from a rival files an Anticipatory Bail petition before the High Court under Section 482 BNSS, securing interim protection from arrest.',
      key_points: ['Successor to Section 438 CrPC 1973.', 'Protects personal liberty against vexatious arrests.', 'Bail granted upon furnishing pre-agreed surety bonds.'],
      punishment_or_remedy: 'Court order granting pre-arrest bail protection.',
      is_cognizable: null,
      is_bailable: true,
      is_compoundable: null,
      order_index: 482,
    },

    // =======================================================================
    // BHARATIYA SAKSHYA ADHINIYAM (BSA 2023) SECTIONS
    // =======================================================================
    {
      law_id: bsaLawId,
      chapter_id: chapBsaEvidence.id,
      content_type: 'SECTION',
      section_number: 'Section 61',
      title: 'Admissibility of Electronic or Digital Records',
      statutory_text: 'Nothing in this Adhiniyam shall apply to electronic or digital records and the contents of electronic records may be proved in accordance with the provisions of section 63.',
      layman_explanation: 'Modernizes Indian evidence law by placing electronic and digital records (emails, server logs, WhatsApp messages, digital contracts) on equal footing with paper documents, governing digital admissibility in trials.',
      practical_examples: 'In a corporate fraud trial, digital bank transfer logs and authenticated encrypted emails are admitted as primary documentary evidence under Section 61 & 63 BSA.',
      key_points: ['Replaces Sections 65A & 65B of Indian Evidence Act 1872.', 'Provides seamless statutory recognition for cloud and digital records in Indian courts.'],
      punishment_or_remedy: 'Statutory rules governing legal admissibility of evidence.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 61,
    },

    // =======================================================================
    // ENVIRONMENTAL (PROTECTION) ACT 1986 SECTIONS
    // =======================================================================
    {
      law_id: envLawId,
      chapter_id: chapEnvGov.id,
      content_type: 'SECTION',
      section_number: 'Section 15',
      title: 'Penalty for Contravention of Environment Protection Act',
      statutory_text: '(1) Whoever fails to comply with or contravenes any of the provisions of this Act, or the rules made or orders or directions issued thereunder, shall, in respect of each such failure or contravention, be punishable with imprisonment for a term which may extend to five years with fine which may extend to one lakh rupees, or with both...',
      layman_explanation: 'Commercial industries and municipal bodies that discharge toxic effluents or violate environmental clearance conditions face up to 5 years imprisonment and ₹1,00,000 fine, with daily continuing penalties.',
      practical_examples: 'A chemical plant that dumps untreated industrial waste into a river is prosecuted under Section 15 EPA by the Pollution Control Board, alongside environmental compensation orders before the NGT.',
      key_points: ['Statutory enforcement of the Polluter Pays Principle.', 'Personal liability for company directors and department heads under Sections 16 & 17.'],
      punishment_or_remedy: 'Imprisonment up to 5 years, plus ₹1,00,000 fine (additional ₹5,000/day for continuing contravention).',
      is_cognizable: true,
      is_bailable: false,
      is_compoundable: false,
      order_index: 15,
    },

    // =======================================================================
    // NEGOTIABLE INSTRUMENTS ACT 1881 SECTIONS
    // =======================================================================
    {
      law_id: niLawId,
      chapter_id: chapNiCheque.id,
      content_type: 'SECTION',
      section_number: 'Section 138',
      title: 'Dishonour of Cheque for Insufficiency of Funds in Accounts',
      statutory_text: 'Where any cheque drawn by a person on an account maintained by him with a banker for payment of any amount of money to another person... is returned by the bank unpaid, either because of the amount of money standing to the credit of that account is insufficient... such person shall be deemed to have committed an offence and shall... be punished with imprisonment for a term which may be extended to two years, or with fine which may extend to twice the amount of the cheque, or with both.',
      layman_explanation: 'When a cheque bounces due to insufficient funds, the drawer commits a criminal offence. The payee must send a formal statutory Legal Notice within 30 days of the bounce memo giving 15 days to pay, after which a criminal complaint can be filed before the Magistrate.',
      practical_examples: 'A cheque of ₹3,00,000 bounces with "Funds Insufficient". The payee sends a 15-day statutory legal notice. The drawer ignores it. The payee files a complaint under Section 138 NI Act within 30 days before the Judicial Magistrate.',
      key_points: ['Strict statutory timelines: Notice within 30 days of bank memo; 15 days cure period; complaint within 30 days thereafter.', 'Court can award imprisonment up to 2 years and a fine up to double the cheque amount.'],
      punishment_or_remedy: 'Imprisonment up to 2 years, or fine up to twice the cheque amount, or both.',
      is_cognizable: false,
      is_bailable: true,
      is_compoundable: true,
      order_index: 138,
    },

    // =======================================================================
    // CONSUMER PROTECTION ACT 2019 SECTIONS
    // =======================================================================
    {
      law_id: cpaLawId,
      chapter_id: chapCpaRedressal.id,
      content_type: 'SECTION',
      section_number: 'Section 35',
      title: 'Manner of Making Complaint before District Consumer Commission',
      statutory_text: '(1) A complaint, in relation to any goods sold or delivered or agreed to be sold or delivered or any service provided or agreed to be provided, may be filed with a District Commission by—\n(a) the consumer to whom such goods are sold or delivered or agreed to be sold or delivered or such service is provided or agreed to be provided;\n(b) any recognized consumer association...',
      layman_explanation: 'Empowers any aggrieved consumer to file a formal complaint against defective goods or deficient services before the District Consumer Commission, including online filing via E-Daakhil without heavy legal fees.',
      practical_examples: 'A consumer purchases a smartphone that malfunctions in 2 months. The service center refuses warranty repair. The consumer files a petition under Section 35 CPA seeking replacement, refund, and harassment compensation.',
      key_points: ['District Commission has pecuniary jurisdiction up to ₹50 Lakhs.', 'Online e-filing enabled via national E-Daakhil system.', 'Allows compensation for mental agony, litigation costs, and product replacement.'],
      punishment_or_remedy: 'Order for replacement of goods, refund of price, and punitive compensation for damages.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: true,
      order_index: 35,
    },

    // =======================================================================
    // RIGHT TO INFORMATION ACT 2005 SECTIONS
    // =======================================================================
    {
      law_id: rtiLawId,
      chapter_id: chapRtiAccess.id,
      content_type: 'SECTION',
      section_number: 'Section 6',
      title: 'Request for Obtaining Information under RTI',
      statutory_text: '(1) A person, who desires to obtain any information under this Act, shall make a request in writing or through electronic means in English or Hindi or in the official language of the area in which the application is being made...',
      layman_explanation: 'Allows every Indian citizen to seek certified public records, government expenditure details, or tender files from any public authority. The Public Information Officer (PIO) must respond within 30 days (or within 48 hours if it concerns life or liberty).',
      practical_examples: 'A citizen files an online RTI application on the RTI portal asking the Municipal Corporation for road repair expenditure records and contractor completion certificates for their sector.',
      key_points: ['Nominal application fee (usually ₹10).', 'Mandatory 30-day response timeline (48 hours for life/liberty).', 'First Appeal before Appellate Authority within 30 days of rejection.'],
      punishment_or_remedy: 'Penalties of ₹250 per day (up to ₹25,000) on errant Public Information Officers under Section 20.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 6,
    },

    // =======================================================================
    // =======================================================================
    // INDIAN CONTRACT ACT, 1872 (ACT NO. 9 OF 1872) SECTIONS
    // =======================================================================
    {
      law_id: contractLawId,
      chapter_id: chapContractPrelim.id,
      content_type: 'SECTION',
      section_number: 'Section 1',
      title: 'Short Title, Extent, Commencement & Saving',
      statutory_text: 'This Act may be called the Indian Contract Act, 1872.\nIt extends to the whole of India; and it shall come into force on the first day of September, 1872.\nSaving.—Nothing herein contained shall affect the provisions of any Statute, Act or Regulation not hereby expressly repealed, nor any usage or custom of trade, nor any incident of any contract, not inconsistent with the provisions of this Act.',
      layman_explanation: 'Establishes the title, national territorial extent across the whole of India, the date of commencement (1st September 1872), and saves customary trade practices not inconsistent with the Act.',
      practical_examples: 'A commercial contract executed in Mumbai, Delhi, or Bengaluru is uniformly governed by the Indian Contract Act, 1872.',
      key_points: ['Came into force on 1 September 1872.', 'Applies across all States and Union Territories of India.', 'Preserves mercantile trade usages not inconsistent with statutory provisions.'],
      punishment_or_remedy: 'Civil remedies, specific performance, and damages under the Specific Relief Act and Contract Act.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 1,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContractPrelim.id,
      content_type: 'SECTION',
      section_number: 'Section 2',
      title: 'Interpretation-Clause (Definitions)',
      statutory_text: 'In this Act the following words and expressions are used in the following senses, unless a contrary intention appears from the context:—\n(a) When one person signifies to another his willingness to do or to abstain from doing anything, with a view to obtaining the assent of that other to such act or abstinence, he is said to make a proposal;\n(b) When the person to whom the proposal is made signifies his assent thereto, the proposal is said to be accepted. A proposal, when accepted, becomes a promise;\n(c) The person making the proposal is called the "promisor", and the person accepting the proposal is called the "promisee";\n(d) When, at the desire of the promisor, the promisee or any other person has done or abstained from doing, or does or abstains from doing, or promises to do or to abstain from doing, something, such act or abstinence or promise is called a consideration for the promise;\n(e) Every promise and every set of promises, forming the consideration for each other, is an agreement;\n(f) Promises which form the consideration or part of the consideration for each other are called reciprocal promises;\n(g) An agreement not enforceable by law is said to be void;\n(h) An agreement enforceable by law is a contract;\n(i) An agreement which is enforceable by law at the option of one or more of the parties thereto, but not at the option of the other or others, is a voidable contract;\n(j) A contract which ceases to be enforceable by law becomes void when it ceases to be enforceable.',
      layman_explanation: 'The foundation of all Indian contract law: defines offer/proposal (2a), acceptance/promise (2b), promisor & promisee (2c), consideration (2d), agreement (2e), reciprocal promises (2f), void agreement (2g), contract (2h), voidable contract (2i), and void contract (2j).',
      practical_examples: 'A offers to sell his laptop to B for ₹50,000. B accepts. A is the promisor, B is the promisee, the ₹50,000 and the laptop form mutual consideration under Sec 2(d), resulting in a valid contract under Sec 2(h).',
      key_points: ['Proposal + Acceptance = Promise.', 'Promise + Consideration = Agreement.', 'Agreement + Legal Enforceability = Contract.', 'Sec 2(d) codifies that consideration can move from promisee or any other person (Chinnaya v. Ramayya).'],
      punishment_or_remedy: 'Civil enforcement through civil courts and commercial tribunals.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 2,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract1.id,
      content_type: 'SECTION',
      section_number: 'Section 4',
      title: 'Communication When Complete (Postal Rule & Electronic Acceptance)',
      statutory_text: 'The communication of a proposal is complete when it comes to the knowledge of the person to whom it is made.\nThe communication of an acceptance is complete,—\nas against the proposer, when it is put in a course of transmission to him, so as to be out of the power of the acceptor;\nas against the acceptor, when it comes to the knowledge of the proposer.\nThe communication of a revocation is complete,—\nas against the person who makes it, when it is put into a course of transmission to the person to whom it is made, so as to be out of the power of the person who makes it;\nas against the person to whom it is made, when it comes to his knowledge.\n\nIllustrations\n(a) A proposes, by letter, to sell a house to B at a certain price. The communication of the proposal is complete when B receives the letter.\n(b) B accepts A\'s proposal by a letter sent by post. The communication of the acceptance is complete: as against A when the letter is posted; as against B, when the letter is received by A.',
      layman_explanation: 'Specifies the exact legal moment when an offer, acceptance, or cancellation becomes binding. For acceptance sent by post, the proposer is bound the moment the letter is posted, while the acceptor is bound when the letter reaches the proposer.',
      practical_examples: 'If B posts a signed acceptance letter to A on Monday morning, A cannot revoke his offer afterwards, because acceptance is already complete against A on Monday morning.',
      key_points: ['Establishes the English postal rule in statutory Indian law.', 'Instantaneous communication (phone/email/WhatsApp) is complete when received by the proposer (Bhagwandas Goverdhandas Kedia v. Girdharilal & Co.).', 'Revocation must reach the other party before acceptance is complete.'],
      punishment_or_remedy: 'Determination of contract formation date and jurisdictional locus.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 4,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract2.id,
      content_type: 'SECTION',
      section_number: 'Section 10',
      title: 'What Agreements are Contracts (Core Validity Prerequisites)',
      statutory_text: 'All agreements are contracts if they are made by the free consent of parties competent to contract, for a lawful consideration and with a lawful object, and are not hereby expressly declared to be void.\nNothing herein contained shall affect any law in force in India and not hereby expressly repealed by which any contract is required to be made in writing or in the presence of witnesses, or any law relating to the registration of documents.',
      layman_explanation: 'Every legally enforceable contract must satisfy 5 statutory tests: (1) Free consent without coercion/fraud, (2) Competent parties of sound mind and majority, (3) Lawful consideration, (4) Lawful object, and (5) Not declared void by statute.',
      practical_examples: 'A written and signed commercial lease agreement between two adults of sound mind with agreed monthly rent is a valid contract enforceable in court.',
      key_points: ['"All contracts are agreements, but not all agreements are contracts."', 'Requires free consent, competency, consideration, and lawful object.', 'Preserves formal legal requirements like registration under the Registration Act 1908.'],
      punishment_or_remedy: 'Enforceability under civil law and Specific Relief Act.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 10,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract2.id,
      content_type: 'SECTION',
      section_number: 'Section 11',
      title: 'Who are Competent to Contract (Capacity of Parties & Minor Agreements)',
      statutory_text: 'Every person is competent to contract who is of the age of majority according to the law to which he is subject, and who is of sound mind, and is not disqualified from contracting by any law to which he is subject.',
      layman_explanation: 'A person can legally enter into a binding contract only if they have reached the age of 18 (majority), are mentally sound at the time of agreement, and are not disqualified by law (e.g. insolvent or alien enemy). Contracts with minors are void ab initio.',
      practical_examples: 'A 16-year-old school student mortgaging a house to a lender cannot be sued for repayment because the mortgage is void ab initio under Mohori Bibee v. Dharmodas Ghose.',
      key_points: ['Minors cannot enter into valid contracts (Mohori Bibee v. Dharmodas Ghose, 1903).', 'Estoppel does not apply against a minor.', 'Rule of restitution under Section 65 does not apply against a minor unless equity mandates under Section 33 Specific Relief Act.'],
      punishment_or_remedy: 'Contract declared void ab initio; no specific performance can be ordered against a minor.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 11,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract2.id,
      content_type: 'SECTION',
      section_number: 'Section 14',
      title: '"Free Consent" Defined (Vitiating Factors)',
      statutory_text: 'Consent is said to be free when it is not caused by—\n(1) coercion, as defined in section 15, or\n(2) undue influence, as defined in section 16, or\n(3) fraud, as defined in section 17, or\n(4) misrepresentation, as defined in section 18, or\n(5) mistake, subject to the provisions of sections 20, 21 and 22.\nConsent is said to be so caused when it would not have been given but for the existence of such coercion, undue influence, fraud, misrepresentation or mistake.',
      layman_explanation: 'Consent must be completely genuine and unforced. If consent is obtained by blackmail/threats (coercion), fiduciary domination (undue influence), intentional deceit (fraud), innocent false claims (misrepresentation), or factual mistake, the contract is invalid or voidable.',
      practical_examples: 'If a seller tricks a buyer by forging vehicle odometer readings, the buyer did not give free consent and can void the contract under Section 19.',
      key_points: ['Coercion, fraud, misrepresentation make contract voidable under Section 19.', 'Undue influence makes contract voidable under Section 19A.', 'Bilateral mistake of fact makes agreement void under Section 20.'],
      punishment_or_remedy: 'Rescission of contract and restitution under Section 64 & 65.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 14,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract2.id,
      content_type: 'SECTION',
      section_number: 'Section 15',
      title: '"Coercion" Defined',
      statutory_text: '"Coercion" is the committing, or threatening to commit, any act forbidden by the Indian Penal Code (or Bharatiya Nyaya Sanhita) or the unlawful detaining, or threatening to detain, any property, to the prejudice of any person whatever, with the intention of causing any person to enter into an agreement.\nExplanation.—It is immaterial whether the Indian Penal Code is or is not in force in the place where the coercion is employed.',
      layman_explanation: 'Coercion means forcing someone into a contract by committing or threatening a criminal offence (such as assault, kidnapping, extortion, or suicide threat) or unlawfully seizing someone\'s property.',
      practical_examples: 'A husband threatening to commit suicide unless his wife and son release their property rights amounts to coercion (Chikkam Ammiraju v. Chikkam Seshamma).',
      key_points: ['Threatening any penal offence constitutes coercion.', 'Unlawful detention of goods is statutory coercion.', 'Renders the contract voidable at the option of the victimized party under Section 19.'],
      punishment_or_remedy: 'Contract set aside; refund of property and criminal prosecution.',
      is_cognizable: true,
      is_bailable: false,
      is_compoundable: true,
      order_index: 15,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract2.id,
      content_type: 'SECTION',
      section_number: 'Section 16',
      title: '"Undue Influence" Defined (Dominating the Will & Fiduciary Relations)',
      statutory_text: '(1) A contract is said to be induced by "undue influence" where the relations subsisting between the parties are such that one of the parties is in a position to dominate the will of the other and uses that position to obtain an unfair advantage over the other.\n(2) In particular and without prejudice to the generality of the foregoing principle, a person is deemed to be in a position to dominate the will of another—\n(a) where he holds a real or apparent authority over the other, or where he stands in a fiduciary relation to the other; or\n(b) where he makes a contract with a person whose mental capacity is temporarily or permanently affected by reason of age, illness, or mental or bodily distress.\n(3) Where a person who is in a position to dominate the will of another, enters into a contract with him, and the transaction appears, on the face of it or on the evidence adduced, to be unconscionable, the burden of proving that such contract was not induced by undue influence shall lie upon the person in a position to dominate the will of the other.',
      layman_explanation: 'When one person in a position of power or trust (such as doctor-patient, parent-child, lawyer-client, spiritual guru-disciple) exploits that trust to extract an unconscionable contract or asset transfer.',
      practical_examples: 'A doctor inducing an elderly, critically ill patient to transfer an ancestral property at nominal value is presumed to have exercised undue influence.',
      key_points: ['Applies to fiduciary relations: parent/child, trustee/beneficiary, lawyer/client.', 'Burden of proof shifts to the dominating party if transaction is unconscionable on its face.', 'Court has statutory power under Section 19A to set aside the contract absolutely or conditionally.'],
      punishment_or_remedy: 'Contract set aside by court under Section 19A with restitution of benefits.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 16,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract2.id,
      content_type: 'SECTION',
      section_number: 'Section 17',
      title: '"Fraud" Defined (Deceit & Active Concealment)',
      statutory_text: '"Fraud" means and includes any of the following acts committed by a party to a contract, or with his connivance, or by his agent, with intent to deceive another party thereto or his agent, or to induce him to enter into the contract:—\n(1) the suggestion, as a fact, of that which is not true, by one who does not believe it to be true;\n(2) the active concealment of a fact by one having knowledge or belief of the fact;\n(3) a promise made without any intention of performing it;\n(4) any other act fitted to deceive;\n(5) any such act or omission as the law specially declares to be fraudulent.\nExplanation.—Mere silence as to facts likely to affect the willingness of a person to enter into a contract is not fraud, unless the circumstances of the case are such that, regard being had to them, it is the duty of the person keeping silence to speak, or unless his silence is, in itself, equivalent to speech.',
      layman_explanation: 'Fraud involves intentional deception: making assertions known to be false, actively hiding defects (e.g. painting over a major engine crack), making promises with zero intention to perform, or keeping silence when there was a duty to speak (uberrimae fidei contracts like insurance).',
      practical_examples: 'A seller paints over structural cracks in a house wall specifically to prevent the buyer from inspecting them during a sale viewing. This is active concealment under Sec 17(2).',
      key_points: ['Intention to deceive is the cardinal element distinguishing fraud from innocent misrepresentation.', 'Mere silence is not fraud, except where there is a fiduciary duty of disclosure (e.g. insurance policies).', 'Gives the aggrieved party both right to rescind and right to claim damages in tort of deceit.'],
      punishment_or_remedy: 'Rescission of contract, damages for fraud, and potential criminal cheating proceedings.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 17,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract2.id,
      content_type: 'SECTION',
      section_number: 'Section 23',
      title: 'What Considerations and Objects are Lawful, and What Not',
      statutory_text: 'The consideration or object of an agreement is lawful, unless—\nit is forbidden by law; or\nis of such a nature that, if permitted, it would defeat the provisions of any law; or\nis fraudulent; or\ninvolves or implies injury to the person or property of another; or\nthe Court regards it as immoral, or opposed to public policy.\nIn each of these cases, the consideration or object of an agreement is said to be unlawful. Every agreement of which the object or consideration is unlawful is void.',
      layman_explanation: 'An agreement is completely illegal and void if its purpose or consideration is prohibited by statute, evades laws, involves fraud or physical injury, or is opposed to public policy (such as bribes for public offices or agreements to stifle criminal prosecutions).',
      practical_examples: 'An agreement where A promises to pay B ₹5 lakhs if B secures a government civil service job for A\'s son is void under Section 23 as opposed to public policy.',
      key_points: ['Void ex turpi causa non oritur actio (no action arises from an unlawful cause).', 'Agreements opposing public policy: trading with enemy, trafficking in public offices, stifling prosecution.', 'Court will not assist any party to enforce an unlawful contract.'],
      punishment_or_remedy: 'Complete nullity; agreement is void ab initio with no legal remedy.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 23,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract2.id,
      content_type: 'SECTION',
      section_number: 'Section 25',
      title: 'Agreement Without Consideration Void (Nudum Pactum & Exceptions)',
      statutory_text: 'An agreement made without consideration is void, unless—\n(1) it is expressed in writing and registered under the law for the time being in force for the registration of documents, and is made on account of natural love and affection between parties standing in a near relation to each other; or unless\n(2) it is a promise to compensate, wholly or in part, a person who has already voluntarily done something for the promisor, or something which the promisor was legally compellable to do; or unless\n(3) it is a promise, made in writing and signed by the person to be charged therewith, or by his agent generally or specially authorized in that behalf, to pay wholly or in part a debt of which the creditor might have enforced payment but for the law for the limitation of suits.\nIn any of these cases, such an agreement is a contract.\nExplanation 1.—Nothing in this section shall affect the validity, as between the donor and donee, of any gift actually made.\nExplanation 2.—An agreement to which the consent of the promisor is freely given is not void merely because the consideration is inadequate.',
      layman_explanation: 'A promise without consideration is generally void ("nudum pactum"). However, Section 25 recognizes 3 crucial exceptions where a contract is valid without consideration: (1) Written & registered gift out of natural love & affection between close family, (2) Promise to compensate for past voluntary service, (3) Written promise to pay a time-barred debt.',
      practical_examples: 'A owes B ₹50,000, but the 3-year limitation period has expired. If A signs a written letter promising to pay B ₹25,000 to settle the account, this is a legally binding contract under Section 25(3).',
      key_points: ['Codifies the rule "Ex nudo pacto non oritur actio".', 'Inadequacy of consideration does not void a contract if consent was freely given.', 'Allows revival of time-barred debts if acknowledged in writing and signed.'],
      punishment_or_remedy: 'Enforceability of promises meeting statutory exception criteria.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 25,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract2.id,
      content_type: 'SECTION',
      section_number: 'Section 27',
      title: 'Agreement in Restraint of Trade Void (Non-Compete Covenants)',
      statutory_text: 'Every agreement by which any one is restrained from exercising a lawful profession, trade or business of any kind, is to that extent void.\nException 1.—Saving of agreement not to carry on business of which good-will is sold.—One who sells the good-will of a business may agree with the buyer to refrain from carrying on a similar business, within specified local limits, so long as the buyer, or any person deriving title to the good-will from him, carries on a like business therein, provided that such limits appear to the Court reasonable, regard being had to the nature of the business.',
      layman_explanation: 'Every contract that restricts a person from freely practicing their profession, business, or trade is legally void in India. Post-employment non-compete clauses barring employees from joining competitors are void under Indian law, except when selling the goodwill of a business within reasonable geographical limits.',
      practical_examples: 'An employment clause stating an employee cannot join any competitor company for 2 years after resigning is void and unenforceable under Section 27 (Percept D\'Mark v. Zaheer Khan).',
      key_points: ['Indian law is stricter than English common law; any post-contractual restraint is void.', 'Restraints during the term of employment are valid, but post-termination non-competes are void.', 'Only statutory exception is sale of goodwill with reasonable local limits.'],
      punishment_or_remedy: 'Injunction refused against former employees; restraint declared void.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 27,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract2.id,
      content_type: 'SECTION',
      section_number: 'Section 28',
      title: 'Agreements in Restraint of Legal Proceedings Void (Arbitration Exception)',
      statutory_text: 'Every agreement,—\n(a) by which any party thereto is restricted absolutely from enforcing his rights under or in respect of any contract, by the usual legal proceedings in the ordinary tribunals, or which limits the time within which he may thus enforce his rights; or\n(b) which extinguishes the rights of any party thereto, or discharges any party thereto, from any liability, under or in respect of any contract on the expiry of a specified period so as to restrict any party from enforcing his rights,\nis void to that extent.\nException 1.—Saving of contract to refer to arbitration dispute that may arise.\nException 2.—Saving of contract to refer questions that have already arisen.\nException 3.—Saving of a guarantee agreement of a bank or a financial institution (minimum 1 year limitation).',
      layman_explanation: 'Parties cannot contractually restrict each other from approaching courts or shorten statutory limitation periods. However, arbitration clauses referring disputes to private arbitration are completely valid and protected.',
      practical_examples: 'A clause in an insurance contract stating that claims must be filed in court within 3 months of rejection (shortening the 3-year statutory limitation) is void under Section 28.',
      key_points: ['Protects citizen right to judicial and legal recourse.', 'Arbitration agreements are fully valid under Exceptions 1 & 2.', 'Bank guarantees can specify a minimum 1-year claim enforcement window under Exception 3.'],
      punishment_or_remedy: 'Contractual restriction struck down; parties permitted to file court/arbitration proceedings.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 28,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract3.id,
      content_type: 'SECTION',
      section_number: 'Section 31',
      title: '"Contingent Contract" Defined (Conditional Obligations)',
      statutory_text: 'A "contingent contract" is a contract to do or not to do something, if some event, collateral to such contract, does or does not happen.\n\nIllustration\nA contracts to pay B Rs. 10,000 if B\'s house is burnt. This is a contingent contract.',
      layman_explanation: 'A contingent contract is an agreement where the obligation to perform depends upon the happening or non-happening of an uncertain future collateral event (e.g. fire insurance policies, indemnity bonds, cargo shipping guarantees).',
      practical_examples: 'An insurance company agreeing to reimburse a factory owner for flood damage if the river overflows during monsoon is a contingent contract.',
      key_points: ['Performance depends entirely on an uncertain collateral event.', 'Distinguished from wagering agreements because parties have an insurable interest in the subject matter.', 'Enforceable only when the contingent event occurs under Section 32.'],
      punishment_or_remedy: 'Specific enforcement upon occurrence of the specified condition.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 31,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract4.id,
      content_type: 'SECTION',
      section_number: 'Section 56',
      title: 'Agreement to Do Impossible Act & Doctrine of Frustration',
      statutory_text: 'An agreement to do an act impossible in itself is void.\nContract to do an act afterwards becoming impossible or unlawful.—A contract to do an act which, after the contract is made, becomes impossible, or, by reason of some event which the promisor could not prevent, unlawful, becomes void when the act becomes impossible or unlawful.\nCompensation for loss through non-performance of act known to be impossible or unlawful.—Where one person has promised to do something which he knew, or, with reasonable diligence, might have known, and which the promisee did not know, to be impossible or unlawful, such promisor must make compensation to such promisee for any loss which such promisee sustains through the non-performance of the promise.',
      layman_explanation: 'Codifies the Doctrine of Frustration. If an unexpected supervening event beyond both parties\' control (such as war, sudden government embargo, destruction of subject matter, or pandemic lockdown) makes performance impossible or unlawful, the contract automatically becomes void and both parties are discharged from future performance.',
      practical_examples: 'A music hall rented for a concert burns down accidentally before the concert date. The contract is frustrated and discharged under Section 56 (Taylor v. Caldwell / Satyabrata Ghose v. Mugneeram Bangur).',
      key_points: ['Codifies supervening impossibility in Indian law.', 'Requires fundamental change in circumstances destroying the foundation of the contract (Satyabrata Ghose v. Mugneeram Bangur & Co.).', 'Any advance payment received must be restored under Section 65.'],
      punishment_or_remedy: 'Contract discharged; restitution of benefits and advance monies under Section 65.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 56,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract4.id,
      content_type: 'SECTION',
      section_number: 'Section 62',
      title: 'Effect of Novation, Rescission, and Alteration of Contract',
      statutory_text: 'If the parties to a contract agree to substitute a new contract for it, or to rescind or alter it, the original contract need not be performed.\n\nIllustrations\n(a) A owes money to B under a contract. It is agreed between A, B and C that B shall thenceforth accept C as his debtor, instead of A. The old debt of A to B is at an end, and a new debt from C to B has been contracted.\n(b) A owes B 10,000 rupees. A enters into an arrangement with B and gives B a mortgage of his (A\'s) estate for 5,000 rupees in place of the debt of 10,000 rupees. This is a new contract and extinguishes the old.',
      layman_explanation: 'Parties can mutually agree to replace their old contract with a completely new one (novation), cancel it altogether (rescission), or modify its terms (alteration). Once novation occurs, the old contract is extinguished and cannot be revived.',
      practical_examples: 'A borrower, bank, and new buyer execute a tripartite novation deed transferring the home loan liability to the new buyer. The original borrower is discharged from all past obligations.',
      key_points: ['Novation requires mutual consent of all parties.', 'Extinguishes original contract completely.', 'Can involve substitution of new terms or substitution of new parties.'],
      punishment_or_remedy: 'Enforcement of substituted contract terms.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 62,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract4.id,
      content_type: 'SECTION',
      section_number: 'Section 65',
      title: 'Obligation of Person Who Has Received Advantage Under Void Agreement (Restitution)',
      statutory_text: 'When an agreement is discovered to be void, or when a contract becomes void, any person who has received any advantage under such agreement or contract is bound to restore it, or to make compensation for it to the person from whom he received it.',
      layman_explanation: 'Codifies the Doctrine of Restitution. If a contract is discovered to be void or becomes void (e.g. due to frustration under Sec 56), anyone who received money, goods, or advances under that contract must return them to prevent unjust enrichment.',
      practical_examples: 'A pays B an advance booking fee of ₹1,00,000 for a wedding banquet hall. A government curfew forces the banquet hall to shut down. B must refund the ₹1,00,000 advance to A under Section 65.',
      key_points: ['Prevents unjust enrichment of either party.', 'Applies to agreements discovered to be void and contracts that become void after execution.', 'Does not apply if both parties knowingly entered into an illegal contract (in pari delicto).'],
      punishment_or_remedy: 'Civil court order for restitution and refund of advance amounts.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 65,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract5.id,
      content_type: 'SECTION',
      section_number: 'Section 70',
      title: 'Obligation of Person Enjoying Benefit of Non-Gratuitous Act (Quasi-Contract)',
      statutory_text: 'Where a person lawfully does anything for another person, or delivers anything to him, not intending to do so gratuitously, and such other person enjoys the benefit thereof, the latter is bound to make compensation to the former in respect of, or to restore, the thing so done or delivered.',
      layman_explanation: 'If a person provides goods or services to someone without intending to do so for free, and the other person willingly accepts and benefits from those services, they are legally bound to pay fair compensation even without a formal written contract.',
      practical_examples: 'A construction contractor carries out emergency repair work on a municipal bridge at the oral request of city engineers. The municipality uses the repaired bridge and is bound to pay the contractor under Section 70 (State of W.B. v. B.K. Mondal).',
      key_points: ['Creates a quasi-contractual equitable obligation.', 'Three requirements: (1) Act must be lawful, (2) No intention to act gratuitously, (3) Benefit enjoyed by defendant.', 'Applicable against government and private entities alike.'],
      punishment_or_remedy: 'Quantum meruit recovery of reasonable remuneration in civil courts.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 70,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract6.id,
      content_type: 'SECTION',
      section_number: 'Section 73',
      title: 'Compensation for Loss or Damage Caused by Breach of Contract (Hadley v. Baxendale Rule)',
      statutory_text: 'When a contract has been broken, the party who suffers by such breach is entitled to receive, from the party who has broken the contract, compensation for any loss or damage caused to him thereby, which naturally arose in the usual course of things from such breach, or which the parties knew, when they made the contract, to be likely to result from the breach of it.\nSuch compensation is not to be given for any remote and indirect loss or damage sustained by reason of the breach.\nCompensation for failure to discharge obligation resembling those created by contract.—When an obligation resembling those created by contract has been incurred and has not been discharged, any person injured by the failure to discharge it is entitled to receive the same compensation from the party in default, as if such person had contracted to discharge it and had broken his contract.\nExplanation.—In estimating the loss or damage arising from a breach of contract, the means which existed of remedying the inconvenience caused by the non-performance of the contract must be taken into account.',
      layman_explanation: 'The cornerstone rule on breach of contract damages: The innocent party is entitled to compensation for losses that naturally arise in the ordinary course of business, or special damages that both parties foresaw when making the contract. No compensation is given for remote/indirect losses.',
      practical_examples: 'A supplier fails to deliver industrial raw material on time. The buyer has to purchase replacement stock from the open market at ₹10,000 higher price. The supplier must pay the ₹10,000 market difference to the buyer under Section 73.',
      key_points: ['Codifies the rule in Hadley v. Baxendale (1854).', 'Damages are compensatory, not punitive or exemplary.', 'Injured party has a statutory duty to mitigate losses (Explanation to Section 73).', 'Remote and indirect damages are strictly excluded.'],
      punishment_or_remedy: 'Commercial damages and interest awarded by civil courts and arbitral tribunals.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 73,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract6.id,
      content_type: 'SECTION',
      section_number: 'Section 74',
      title: 'Compensation for Breach Where Penalty Stipulated (Liquidated Damages vs. Penalty)',
      statutory_text: 'When a contract has been broken, if a sum is named in the contract as the amount to be paid in case of such breach, or if the contract contains any other stipulation by way of penalty, the party complaining of the breach is entitled, whether or not actual damage or loss is proved to have been caused thereby, to receive from the party who has broken the contract reasonable compensation not exceeding the amount so named or, as the case may be, the penalty stipulated for.\nExplanation.—A stipulation for increased interest from the date of default may be a stipulation by way of penalty.\nException.—When any person enters into any bail-bond, recognizance or other instrument of the same nature, or gives any bond for the performance of any public duty or act in which the public are interested, he shall be liable, upon breach of the condition, to pay the whole sum mentioned therein.',
      layman_explanation: 'Under Indian law, courts do not automatically enforce penalty clauses. Even if a contract specifies a fixed penalty amount for breach (e.g. ₹10 lakhs), the court will only award reasonable compensation up to that maximum ceiling, based on actual loss suffered.',
      practical_examples: 'A software agreement specifies ₹5,00,000 penalty for 1-day delay. The actual loss incurred is ₹20,000. The court awards ₹20,000 as reasonable compensation rather than the full ₹5,00,000 penalty (Fateh Chand v. Balkishan Dass / Kailash Nath Associates).',
      key_points: ['Indian law eliminates the English distinction between liquidated damages and penalty; both are subject to the test of reasonable compensation.', 'The named sum acts as an upper ceiling.', 'Actual proof of loss is required unless assessment is impossible or difficult (Kailash Nath Associates v. DDA, 2015).'],
      punishment_or_remedy: 'Reasonable compensation capped at the contractually stipulated limit.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 74,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract8.id,
      content_type: 'SECTION',
      section_number: 'Section 124',
      title: '"Contract of Indemnity" Defined',
      statutory_text: 'A contract by which one party promises to save the other from loss caused to him by the conduct of the promisor himself, or by the conduct of any other person, is called a "contract of indemnity".\n\nIllustration\nA contracts to indemnify B against the consequences of any proceedings which C may take against B in respect of a certain sum of 200 rupees. This is a contract of indemnity.',
      layman_explanation: 'A contract of indemnity is a promise where one party (indemnifier) promises to protect another party (indemnity holder) against financial losses caused by the actions of the indemnifier or any third party.',
      practical_examples: 'A software vendor promises to indemnify a corporate client against any copyright infringement lawsuits arising from using their software.',
      key_points: ['Covers losses caused by human agency (promisor or third parties).', 'Indemnity holder can compel indemnifier to pay as soon as liability becomes absolute (Gajanan Moreshwar v. Moreshwar Madan).', 'Rights of indemnity holder detailed in Section 125.'],
      punishment_or_remedy: 'Recovery of all damages, litigation costs, and compromise sums under Section 125.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 124,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract8.id,
      content_type: 'SECTION',
      section_number: 'Section 126',
      title: '"Contract of Guarantee", "Surety", "Principal Debtor" and "Creditor"',
      statutory_text: 'A "contract of guarantee" is a contract to perform the promise, or discharge the liability, of a third person in case of his default. The person who gives the guarantee is called the "surety"; the person in respect of whose default the guarantee is given is called the "principal debtor", and the person to whom the guarantee is given is called the "creditor". A guarantee may be either oral or written.',
      layman_explanation: 'A tripartite legal agreement involving 3 parties: (1) Principal Debtor (borrower), (2) Creditor (lender), and (3) Surety (guarantor who promises to pay if the debtor defaults).',
      practical_examples: 'A father signs a personal guarantee with a bank for his daughter\'s educational loan. If the daughter defaults, the bank can recover the loan directly from the father.',
      key_points: ['Tripartite contract with 3 distinct agreements.', 'Liability of surety is co-extensive with principal debtor under Section 128 (Bank of Bihar v. Damodar Prasad).', 'Guarantee may be oral or in writing under Indian law.'],
      punishment_or_remedy: 'Enforcement of guarantee against surety without first exhausting remedies against debtor.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 126,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract8.id,
      content_type: 'SECTION',
      section_number: 'Section 128',
      title: 'Surety\'s Liability (Co-Extensive with Principal Debtor)',
      statutory_text: 'The liability of the surety is co-extensive with that of the principal debtor, unless it is otherwise provided by the contract.\n\nIllustration\nA guarantees to B the payment of a bill of exchange by C, the acceptor. The bill is dishonoured by C. A is liable, not only for the amount of the bill, but also for any interest and charges which may have become due on it.',
      layman_explanation: 'The guarantor\'s financial liability is identical in amount and timing to that of the primary borrower. The creditor can directly sue the surety immediately upon default without having to sue the principal debtor first.',
      practical_examples: 'When a commercial borrower defaults on loan repayments, the bank can proceed against the guarantor\'s pledged assets immediately without waiting for liquidation of the main borrower.',
      key_points: ['Creditor need not exhaust remedies against principal debtor before suing surety (Bank of Bihar v. Damodar Prasad).', 'Surety is liable for principal, interest, and incidental legal charges.', 'Surety is discharged if terms are varied without consent (Sec 133) or debtor is released (Sec 134).'],
      punishment_or_remedy: 'Joint and several decree execution against guarantor.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 128,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract8.id,
      content_type: 'SECTION',
      section_number: 'Section 140',
      title: 'Rights of Surety on Payment or Performance (Doctrine of Subrogation)',
      statutory_text: 'Where a guaranteed debt has become due, or default of the principal debtor to perform a guaranteed duty has taken place, the surety upon payment or performance of all that he is liable for, is invested with all the rights which the creditor had against the principal debtor.',
      layman_explanation: 'Doctrine of Subrogation: Once the guarantor pays off the debt to the creditor, the guarantor steps directly into the shoes of the creditor and inherits all legal rights and securities to recover that full amount from the borrower.',
      practical_examples: 'A surety pays ₹10 lakhs to the bank to clear a borrower\'s defaulted loan. The surety now has the legal right to enforce all mortgage securities against the borrower to recover the ₹10 lakhs.',
      key_points: ['Codifies the Principle of Subrogation.', 'Surety acquires all creditor rights and collateral securities (Section 141).', 'Debtor is under an implied statutory promise to indemnify surety under Section 145.'],
      punishment_or_remedy: 'Surety files suit for indemnification and recovery against principal debtor.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 140,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract9.id,
      content_type: 'SECTION',
      section_number: 'Section 148',
      title: '"Bailment", "Bailor" and "Bailee" Defined',
      statutory_text: 'A "bailment" is the delivery of goods by one person to another for some purpose, upon a contract that they shall, when the purpose is accomplished, be returned or otherwise disposed of according to the directions of the person delivering them. The person delivering the goods is called the "bailor". The person to whom they are delivered is called the "bailee".\nExplanation.—If a person already in possession of the goods of another contracts to hold them as a bailee, he thereby becomes the bailee, and the owner becomes the bailor of such goods, although they may not have been delivered by way of bailment.',
      layman_explanation: 'Bailment occurs when you hand over movable physical goods to another person for a specific purpose (such as car servicing, tailoring cloth, dry cleaning, or warehouse storage), with the clear contract that the goods will be returned once the work is done.',
      practical_examples: 'Leaving your car at an authorized service center for maintenance creates a bailment where you are the bailor and the service center is the bailee.',
      key_points: ['Delivery of possession of movable goods is essential.', 'Ownership remains with the bailor; only possession is transferred.', 'Goods must be returned in specie or disposed of as directed.'],
      punishment_or_remedy: 'Action for return of goods or compensation for deterioration.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 148,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract9.id,
      content_type: 'SECTION',
      section_number: 'Section 151',
      title: 'Care to be Taken by Bailee (Standard of Ordinary Prudence)',
      statutory_text: 'In all cases of bailment the bailee is bound to take as much care of the goods bailed to him as a man of ordinary prudence would, under similar circumstances, take of his own goods of the same bulk, quality and value as the goods bailed.',
      layman_explanation: 'A bailee (e.g. workshop, valet parking, dry cleaner, warehouse) must take the same reasonable degree of care of customer goods as an ordinarily prudent person would take of their own goods. If goods are damaged due to negligence, the bailee is liable.',
      practical_examples: 'A hotel valet leaves a guest\'s car unlocked with keys in the ignition and it gets stolen. The hotel failed the ordinary prudence standard of Section 151 and must compensate the car owner (Taj Mahal Hotel v. United India Insurance).',
      key_points: ['Statutory minimum standard of care for all bailees.', 'Cannot be completely contracted out to evade gross negligence.', 'If ordinary care was taken, bailee is not liable for unavoidable accidents under Section 152.'],
      punishment_or_remedy: 'Compensation for damage, destruction, or loss of bailed property.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 151,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract9.id,
      content_type: 'SECTION',
      section_number: 'Section 170',
      title: 'Bailee\'s Particular Lien (Right to Retain Goods Until Payment)',
      statutory_text: 'Where the bailee has, in accordance with the purpose of the bailment, rendered any service involving the exercise of labour or skill in respect of the goods bailed, he has, in the absence of a contract to the contrary, a right to retain such goods until he receives due remuneration for the services he has rendered in respect of them.\n\nIllustrations\n(a) A delivers a rough diamond to B, a jeweller, to be cut and polished, which is accordingly done. B is entitled to retain the stone till he is paid for the services he has rendered.\n(b) A gives cloth to B, a tailor, to make into a coat. B promises A to deliver the coat as soon as it is finished, and to give a three months\' credit for the price. B is not entitled to retain the coat until he is paid.',
      layman_explanation: 'Anyone who applies skilled labour to improve or repair goods (such as a mechanic repairing a machine, a tailor stitching a suit, or a jeweller polishing diamonds) has a legal right to hold onto those goods until the repair bill is paid.',
      practical_examples: 'A garage mechanic can refuse to return a repaired car until the car owner pays the agreed labour and servicing invoice.',
      key_points: ['Applies only when labour or skill has improved the specific goods.', 'Retainer is limited to the specific item worked upon (Particular Lien).', 'Lost if bailee willingly parts with possession.'],
      punishment_or_remedy: 'Right to retain possession as security until outstanding bill is settled.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 170,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract9.id,
      content_type: 'SECTION',
      section_number: 'Section 172',
      title: '"Pledge", "Pawnor" and "Pawnee" Defined (Pledge of Movables)',
      statutory_text: 'The bailment of goods as security for payment of a debt or performance of a promise is called "pledge". The bailor is in this case called the "pawnor". The bailee is called the "pawnee".',
      layman_explanation: 'A pledge is a special type of bailment where valuable goods (like gold jewellery, shares, or warehouse warrants) are handed over to a lender as collateral security for a loan.',
      practical_examples: 'Pledging gold ornaments to a bank or financial institution to secure an instant gold loan creates a statutory pledge under Section 172.',
      key_points: ['Pawnor = Borrower who deposits collateral.', 'Pawnee = Lender who holds possession of collateral.', 'Upon default, pawnee has statutory right to sell collateral on giving reasonable notice under Section 176.'],
      punishment_or_remedy: 'Pawnee right to sell collateral on reasonable notice or sue on the debt under Section 176.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 172,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract10.id,
      content_type: 'SECTION',
      section_number: 'Section 182',
      title: '"Agent" and "Principal" Defined',
      statutory_text: 'An "agent" is a person employed to do any act for another, or to represent another in dealings with third persons. The person for whom such act is done, or who is so represented, is called the "principal".',
      layman_explanation: 'An agency is a legal relationship where an agent is authorized by a principal to represent them and create binding legal relationships with third parties.',
      practical_examples: 'A real estate broker holding a registered Power of Attorney (PoA) from a property owner to execute a sale deed acts as an authorized statutory agent.',
      key_points: ['Agent has legal capacity to bind the principal in contracts with third persons.', 'No consideration is necessary to create a valid agency under Section 185.', 'Qui facit per alium facit per se (he who acts through another does the act himself).'],
      punishment_or_remedy: 'Contracts entered by agent enforced against principal under Section 226.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 182,
    },
    {
      law_id: contractLawId,
      chapter_id: chapContract10.id,
      content_type: 'SECTION',
      section_number: 'Section 222',
      title: 'Agent to be Indemnified Against Consequences of Lawful Acts',
      statutory_text: 'The employer of an agent is bound to indemnify him against the consequences of all lawful acts done by such agent in exercise of the authority conferred upon him.\n\nIllustrations\n(a) B, at Singapore, under instructions from A of Calcutta, contracts with C to deliver certain goods to him. A does not send the goods to B, and C sues B for breach of contract. B informs A of the suit, and A authorizes him to defend the suit. B defends the suit, and is compelled to pay damages and costs, and incurs expenses. A is liable to B for such damages, costs and expenses.',
      layman_explanation: 'The principal is legally bound to reimburse and indemnify the agent against all expenses, damages, and legal costs incurred while carrying out lawful instructions on the principal\'s behalf.',
      practical_examples: 'If an authorized sales agent is sued by a customer for delayed shipment caused by the manufacturer, the manufacturer must indemnify the agent for all litigation costs and damages.',
      key_points: ['Statutory right of indemnification for all lawful acts.', 'Does not protect an agent employed to commit a criminal act under Section 224.', 'Agent also has statutory lien on principal\'s property for unpaid commission under Section 221.'],
      punishment_or_remedy: 'Agent can recover all losses and expenses from principal in civil court.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: null,
      order_index: 222,
    },
    // =======================================================================
    // POSH ACT 2013 SECTIONS
    // =======================================================================
    {
      law_id: poshLawId,
      chapter_id: chapPoshRedressal.id,
      content_type: 'SECTION',
      section_number: 'Section 4',
      title: 'Constitution of Internal Committee (IC) at Workplaces',
      statutory_text: '(1) Every employer of a workplace shall, by an order in writing, constitute a Committee to be known as the "Internal Committee": Provided that where the offices or administrative units of the workplace are located at different places or divisional or sub-divisional level, the Internal Committee shall be constituted at all administrative units or offices.',
      layman_explanation: 'Mandates every organization employing 10 or more employees to establish an Internal Committee (IC) headed by a senior woman employee and an external NGO member to adjudicate workplace sexual harassment complaints within 90 days.',
      practical_examples: 'A private tech firm with 50 employees must constitute a 4-member Internal Committee with at least 50% women members and an external legal expert to handle workplace POSH grievances.',
      key_points: ['Mandatory for all workplaces with 10+ employees.', 'IC must be headed by a Presiding Woman Officer.', 'Failure to constitute IC attracts ₹50,000 fine and cancellation of business license for repeat violations under Section 26.'],
      punishment_or_remedy: 'Interim transfer, leave, termination of service for offender, and monetary compensation deducted from salary.',
      is_cognizable: null,
      is_bailable: null,
      is_compoundable: true,
      order_index: 4,
    },
  ];

  for (const s of sectionsData) {
    await Section.create(s);
  }
  console.log(`✅ Seeded ${sectionsData.length} Master Statutory Sections & Constitutional Articles.`);

  // =========================================================================
  // 7. LEGAL EDUCATION SYLLABUS & STATUTORY CURRICULUM MODULES
  // (Purely educational syllabus, procedural study guides, and legal principles)
  // =========================================================================
  const articlesData = [
    {
      title: 'Constitutional Law Syllabus: Fundamental Rights Doctrine & Writs under Articles 32 & 226',
      slug: 'constitutional-law-fundamental-rights-writs-syllabus',
      legal_category_id: catMap['constitutional-law'],
      law_id: constLawId,
      excerpt: 'Comprehensive academic study module on the Golden Triangle of Fundamental Rights (Articles 14, 19, 21), Judicial Review, and High Court / Supreme Court Prerogative Writs.',
      content_markdown: `## Module Overview: Constitutional Jurisprudence
This syllabus module covers the theoretical foundations, constitutional mechanics, and landmark doctrines governing Part III of the Constitution of India.

### 1. The Golden Triangle Doctrine (Articles 14, 19, and 21)
- **Article 14 (Equality & Non-Arbitrariness)**: Principle of reasonable classification (*State of W.B. v. Anwar Ali Sarkar*) and the anti-arbitrariness doctrine established in *E.P. Royappa v. State of Tamil Nadu* and *Maneka Gandhi v. Union of India*.
- **Article 19 (Six Democratic Freedoms)**: Protection of Speech, Expression, Peaceful Assembly, Association, Movement, Residence, and Profession. Scope of reasonable restrictions under Article 19(2)–(6).
- **Article 21 (Life & Personal Liberty)**: Evolution from formal procedure (*A.K. Gopalan*) to substantive "just, fair and reasonable" due process (*Maneka Gandhi*). Expansions: Right to Privacy (*Puttaswamy*), Right to Clean Environment (*Subhash Kumar*), and Right to Free Legal Aid (*Hussainara Khatoon*).

### 2. Prerogative Writs & Constitutional Remedies
Under **Article 32** (Supreme Court) and **Article 226** (High Courts):
1. **Habeas Corpus**: Directs production of a person detained unlawfully.
2. **Mandamus**: Commands a public authority to perform a mandatory statutory duty.
3. **Prohibition**: Restrains an inferior tribunal from exceeding its jurisdiction.
4. **Certiorari**: Quashes an order passed without jurisdiction or in violation of natural justice.
5. **Quo Warranto**: Challenges the legal authority of a person holding a public office.

### 3. Key Judicial Precedents to Master
- *Kesavananda Bharati v. State of Kerala (1973)*: Basic Structure Doctrine.
- *Minerva Mills Ltd. v. Union of India (1980)*: Harmony between Fundamental Rights and Directive Principles.
- *I.R. Coelho v. State of Tamil Nadu (2007)*: Judicial review of Ninth Schedule laws.`,
      read_time_minutes: 8,
      status: 'PUBLISHED',
      is_featured: true,
      published_at: new Date(),
    },
    {
      title: 'Criminal Procedure Syllabus: Investigation, Zero FIR (BNSS 173) & Bail Jurisprudence',
      slug: 'criminal-procedure-investigation-zero-fir-bail-syllabus',
      legal_category_id: catMap['criminal-law'],
      law_id: bnssLawId,
      excerpt: 'Educational syllabus on criminal investigation stages under the Bharatiya Nagarik Suraksha Sanhita (BNSS 2023), arrest safeguards, Zero FIR, and Anticipatory Bail.',
      content_markdown: `## Module Overview: Criminal Procedure & Investigation Under BNSS 2023
A structured curriculum module analyzing pre-trial criminal procedure, arrest limitations, and citizen liberty safeguards.

### 1. Classification of Criminal Offences
- **Cognizable vs. Non-Cognizable**: Police powers of arrest without warrant under Section 35 BNSS vs. requirement of Magistrate permission under Section 174 BNSS.
- **Bailable vs. Non-Bailable**: Statutory right to bail under Section 478 BNSS vs. discretionary judicial bail under Section 480 BNSS.

### 2. Registration of First Information Report (FIR)
- **Section 173(1) BNSS — Zero FIR**: Statutory mandate to register information regarding a cognizable offence irrespective of jurisdictional boundaries.
- **Section 173(3) BNSS — Remedies for Non-Registration**: Written representation to Superintendent of Police (SP).
- **Section 175(3) BNSS — Magistrate Direction**: Power of Judicial Magistrate to order police investigation and FIR registration.

### 3. Bail Jurisprudence & Senior Citizen Safeguards
- **Section 35(7) BNSS**: Mandatory prior written permission from DSP-rank officer before arresting senior citizens (60+ years) or infirm persons for offences with penalty under 3 years.
- **Section 482 BNSS (Anticipatory Bail)**: Pre-arrest bail issued by Court of Session or High Court where there is reasonable apprehension of arrest in non-bailable cases.
- **Default Bail (Section 187 BNSS)**: Inviolable right to release when police fail to file Charge Sheet within 60 or 90 days.`,
      read_time_minutes: 7,
      status: 'PUBLISHED',
      is_featured: true,
      published_at: new Date(),
    },
    {
      title: 'Law of Contracts Syllabus: Formation, Free Consent, Consideration & Breach Remedies',
      slug: 'law-of-contracts-formation-consent-breach-syllabus',
      legal_category_id: catMap['contract-law'],
      law_id: constLawId,
      excerpt: 'Complete law school curriculum guide to the Indian Contract Act, 1872—from offer, acceptance, and consideration to vitiating factors and damages under Section 73.',
      content_markdown: `## Module Overview: General Principles of Contract Law
The foundational curriculum for understanding civil obligations, mercantile transactions, and statutory contract enforcement in India.

### 1. Essential Elements of a Valid Contract (Section 10)
An agreement is enforceable by law when made with:
1. **Offer & Acceptance (Sections 2–9)**: Communication, revocation, and standard form contracts.
2. **Lawful Consideration (Section 2(d) & 25)**: *Quid pro quo*, past vs. present consideration, and the rule that consideration must move at the desire of the promisor (*Durga Prasad v. Baldeo*).
3. **Capacity of Parties (Section 11)**: Minors' agreements are *void ab initio* (*Mohori Bibee v. Dharmodas Ghose*).

### 2. Vitiating Factors Affecting Free Consent (Section 14)
- **Coercion (Section 15)**: Committing or threatening to commit any act forbidden by IPC/BNS.
- **Undue Influence (Section 16)**: Dominating the will of another through fiduciary relationships.
- **Fraud (Section 17)**: Active concealment, intentional misrepresentation.
- **Misrepresentation (Section 18)**: Innocent assertion of untrue facts.
- **Mistake (Sections 20–22)**: Bilateral mistake as to matter of fact renders agreement void.

### 3. Breach of Contract & Statutory Damages
- **Section 73 (Unliquidated Damages)**: Compensation for loss naturally arising in the usual course of things (*Hadley v. Baxendale* rule).
- **Section 74 (Liquidated Damages & Penalty)**: Reasonable compensation not exceeding the amount stipulated in the contract (*Fateh Chand v. Balkishan Dass*).`,
      read_time_minutes: 8,
      status: 'PUBLISHED',
      is_featured: true,
      published_at: new Date(),
    },
    {
      title: 'Civil Litigation Syllabus: Plaint Drafting, Res Judicata & Order 39 Injunctions (CPC 1908)',
      slug: 'civil-litigation-plaint-res-judicata-injunctions-syllabus',
      legal_category_id: catMap['civil-procedure'],
      law_id: cpcLawId,
      excerpt: 'Comprehensive study guide to the Code of Civil Procedure (CPC 1908), including civil court jurisdiction (Section 9), pleadings, and temporary injunctions.',
      content_markdown: `## Module Overview: Civil Court Practice & Procedure
A structured procedural guide for understanding civil litigation stages, injunctions, and decree execution under the CPC 1908.

### 1. Foundations of Civil Jurisdiction
- **Section 9 CPC**: Courts have jurisdiction to try all suits of a civil nature unless expressly or impliedly barred.
- **Section 10 CPC (*Res Sub-Judice*)**: Stay of suit when the matter in issue is directly and substantially pending in another competent court.
- **Section 11 CPC (*Res Judicata*)**: Finality of litigation; no court shall try a suit on an issue that has been directly, substantially, and finally decided between the same parties.

### 2. Pleadings & Stages of a Civil Suit
1. **Institution of Suit (Section 26 & Order IV)**: Filing of Plaint (Order VII) with verified affidavit.
2. **Issue of Summons (Order V)**: Service upon defendant within 30 days.
3. **Written Statement (Order VIII Rule 1)**: Mandatory 30-day (extendable to 90/120 days) deadline for defendant's response.
4. **Framing of Issues (Order XIV)**: Determination of points of law and fact by the court.
5. **Trial & Evidence (Order XVIII)**: Examination-in-chief, cross-examination, and final arguments.

### 3. Temporary Injunctions (Order XXXIX Rules 1 & 2)
Three mandatory tripartite tests for grant of stay / temporary injunction:
1. **Prima Facie Case**: A substantial question to be investigated.
2. **Balance of Convenience**: The comparative mischief or hardship likely to arise from withholding the injunction.
3. **Irreparable Injury**: Monetary compensation would not be an adequate remedy.`,
      read_time_minutes: 9,
      status: 'PUBLISHED',
      is_featured: true,
      published_at: new Date(),
    },
    {
      title: 'Environmental Jurisprudence Syllabus: Polluter Pays, Precautionary Principle & NGT Powers',
      slug: 'environmental-jurisprudence-polluter-pays-ngt-syllabus',
      legal_category_id: catMap['environmental-law'],
      law_id: envLawId,
      excerpt: 'Educational syllabus on Indian environmental law, MoEFCC regulatory framework, EPA 1986 Section 15 penalties, and National Green Tribunal (NGT) jurisdiction.',
      content_markdown: `## Module Overview: Environmental Law & Ecological Jurisprudence
Developed under statutory environmental principles endorsed by the Ministry of Environment, Forest and Climate Change (MoEFCC) and Supreme Court environmental jurisprudence.

### 1. Constitutional & Statutory Framework
- **Article 48A (DPSP)**: Mandate upon the State to protect and improve the environment and safeguard forests and wildlife.
- **Article 51A(g) (Fundamental Duties)**: Duty of every citizen to protect and improve the natural environment.
- **Environment (Protection) Act, 1986 (EPA)**: Umbrella legislation empowering the Central Government to establish environmental clearance rules and emission standards.

### 2. Core Environmental Doctrines
- **Polluter Pays Principle**: The financial cost of preventing or remedying ecological damage lies with the party causing the pollution (*Indian Council for Enviro-Legal Action v. UOI*).
- **Precautionary Principle**: Lack of full scientific certainty shall not be used as a reason for postponing cost-effective measures to prevent environmental degradation (*Vellore Citizens Welfare Forum v. UOI*).
- **Public Trust Doctrine**: The State is a trustee of all natural resources (rivers, forests, seashores) for the public (*M.C. Mehta v. Kamal Nath*).

### 3. National Green Tribunal (NGT) Act, 2010
- **Section 14**: Original jurisdiction over civil environmental disputes arising out of the implementation of 7 scheduled environmental Acts.
- **Section 15**: Powers to grant relief, compensation to victims of pollution, and restitution of damaged ecology.
- **Section 20**: Mandates NGT to apply the principles of Sustainable Development, the Precautionary Principle, and the Polluter Pays Principle in all its orders.`,
      read_time_minutes: 8,
      status: 'PUBLISHED',
      is_featured: true,
      published_at: new Date(),
    },
    {
      title: 'Commercial Law Syllabus: Cheque Bounce Trials & Section 138 NI Act Mechanics',
      slug: 'commercial-law-cheque-bounce-section-138-syllabus',
      legal_category_id: catMap['banking-law'],
      law_id: niLawId,
      excerpt: 'Academic and procedural study guide on Section 138 Negotiable Instruments Act: 30-day demand notices, presumptions of debt under Sec 139, and judicial trials.',
      content_markdown: `## Module Overview: Negotiable Instruments & Section 138 Litigation
An educational module on the statutory trial procedure, presumptions, and defenses in cheque dishonour cases under Chapter XVII of the NI Act 1881.

### 1. Essential Ingredients of Offence under Section 138
1. **Legally Enforceable Debt**: The cheque must be drawn towards discharge of a legally enforceable debt or liability.
2. **Presentation within Validity**: Cheque presented to the bank within 3 months of issuance.
3. **Dishonour Memo**: Cheque returned unpaid due to "Funds Insufficient" or "Exceeds Arrangement".
4. **Demand Notice within 30 Days**: Written legal notice issued within 30 days of receiving bank dishonour memo.
5. **15-Day Cure Window**: The drawer fails to make payment within 15 days of notice delivery.
6. **Complaint within 30 Days**: Criminal complaint filed before Magistrate within 30 days of the expiry of the 15-day cure window.

### 2. Statutory Presumptions & Burden of Proof
- **Section 118(a) NI Act**: Presumption as to consideration; court presumes cheque was drawn for consideration until contrary is proved.
- **Section 139 NI Act**: Presumption in favour of holder that cheque was received for discharge of debt (*Rangappa v. Sri Mohan*).
- **Standard of Proof for Accused**: Preponderance of probabilities through cross-examination or circumstantial evidence (*Basalingappa v. Mudibasappa*).`,
      read_time_minutes: 6,
      status: 'PUBLISHED',
      is_featured: true,
      published_at: new Date(),
    },
    {
      title: 'Law of Evidence Syllabus: Digital Records & Section 61 Admissibility under BSA 2023',
      slug: 'law-of-evidence-digital-records-bsa-syllabus',
      legal_category_id: catMap['criminal-law'],
      law_id: bsaLawId,
      excerpt: 'Comprehensive study module on the Bharatiya Sakshya Adhiniyam (BSA 2023), electronic evidence certificates, primary vs secondary proof, and digital trial standards.',
      content_markdown: `## Module Overview: Modern Evidence Jurisprudence & Digital Records
A modern law curriculum module breaking down the transition from the Indian Evidence Act 1872 to the Bharatiya Sakshya Adhiniyam (BSA 2023).

### 1. Core Principles of Evidence
- **Relevancy vs. Admissibility**: Facts which are legally relevant may only be admitted if proved through statutory modes.
- **Direct Evidence vs. Hearsay**: The foundational rule that oral evidence must in all cases be direct.
- **Burden of Proof (Section 104 BSA)**: The party asserting a fact must prove it; in criminal cases, proof beyond reasonable doubt.

### 2. Electronic & Digital Evidence (Sections 61 & 63 BSA)
- **Section 61 BSA**: Statutory recognition that electronic or digital records have the same legal standing as paper documentary evidence.
- **Section 63 BSA (Certificate of Authenticity)**: Replaces Section 65B of the Indian Evidence Act 1872. Provides the statutory certificate format signed by the person in charge of the computer system or electronic storage device.
- **Scope of Digital Records**: Includes emails, server access logs, smartphone geolocation metadata, encrypted chats, audio recordings, and blockchain records.`,
      read_time_minutes: 7,
      status: 'PUBLISHED',
      is_featured: true,
      published_at: new Date(),
    },
    {
      title: 'Corporate & Insolvency Law Syllabus: CIRP Process under IBC 2016 & Directors Duties',
      slug: 'corporate-insolvency-ibc-cirp-process-syllabus',
      legal_category_id: catMap['corporate-law'],
      law_id: constLawId,
      excerpt: 'Law curriculum module on Corporate Insolvency Resolution Process (CIRP) under IBC 2016, NCLT jurisdiction, Committee of Creditors (CoC), and liquidation.',
      content_markdown: `## Module Overview: Corporate Restructuring & Insolvency Jurisprudence
A specialized corporate law syllabus module examining creditor rights, corporate rehabilitation, and insolvency litigation before the NCLT and NCLAT.

### 1. The Insolvency & Bankruptcy Code, 2016 (IBC)
- **Objective**: Shift from "Debtor in Possession" to "Creditor in Control" model to maximize asset value and preserve corporate existence.
- **Initiation Threshold**: Minimum default threshold of ₹1 Crore.
- **Filing Petitions**:
  - **Section 7 IBC**: Financial Creditors (Banks, NBFCs, Homebuyers).
  - **Section 9 IBC**: Operational Creditors (Vendors, Employees) after mandatory 10-day demand notice under Section 8.
  - **Section 10 IBC**: Corporate Debtor itself.

### 2. CIRP Mechanics & Statutory Timelines
1. **Admission & Moratorium (Section 14)**: NCLT declares moratorium prohibiting institution of suits, execution of decrees, or recovery actions.
2. **Appointment of Interim Resolution Professional (IRP)**: Board of Directors is suspended; management vests in the Resolution Professional (RP).
3. **Committee of Creditors (CoC)**: Financial creditors deliberate and vote on resolution plans (66% voting majority required).
4. **Resolution Plan vs. Liquidation (Section 33)**: If no viable resolution plan is approved within statutory 180 (+90/330) days, liquidation is ordered.`,
      read_time_minutes: 8,
      status: 'PUBLISHED',
      is_featured: true,
      published_at: new Date(),
    },
  ];

  for (const art of articlesData) {
    await LegalArticle.create(art);
  }
  console.log(`✅ Seeded ${articlesData.length} Master Legal Education Syllabus & Curriculum Modules.`);

  // ==========================================
  // 8. SEED USERS & VERIFIED ADVOCATES
  // ==========================================
  const salt = await bcrypt.genSalt(10);
  const adminHash = await bcrypt.hash('Admin@123', salt);
  const advocateHash = await bcrypt.hash('Advocate@123', salt);
  const clientHash = await bcrypt.hash('Client@123', salt);
  const ownerHash = await bcrypt.hash('Owner@123', salt);

  // Users
  const ownerUser = await User.create({
    full_name: 'Vijya Kashyap',
    email: 'owner@legalguruji.in',
    phone: '+91 98100 11223',
    password_hash: ownerHash,
    role: 'OWNER',
    status: 'ACTIVE',
    is_verified: true,
  });

  const adminUser = await User.create({
    full_name: 'Aditya Akash Kashyap',
    email: 'admin@legalguruji.in',
    phone: '+91 98765 00000',
    password_hash: adminHash,
    role: 'ADMIN',
    status: 'ACTIVE',
    is_verified: true,
  });

  const clientUser = await User.create({
    full_name: 'Rohan Sharma (Law Student)',
    email: 'student@legalguruji.in',
    phone: '+91 98111 00001',
    password_hash: clientHash,
    role: 'CLIENT',
    status: 'ACTIVE',
    is_verified: true,
  });

  const clientProfile = await Client.create({
    user_id: clientUser.id,
    address: '14/B, Janakpuri District Centre',
    city: 'New Delhi',
    state: 'Delhi',
    pincode: '110058',
  });

  // Verified Advocates (Team Lawyers List)
  const adv1User = await User.create({
    full_name: 'Adv. Vikramaditya Sen',
    email: 'advocate.vikram@legalguruji.in',
    phone: '+91 98111 22334',
    password_hash: advocateHash,
    role: 'ADVOCATE',
    status: 'ACTIVE',
    is_verified: true,
  });

  const adv1 = await Advocate.create({
    user_id: adv1User.id,
    bar_council_enrollment_number: 'D/1428/2014',
    state_bar_council: 'Bar Council of Delhi',
    experience_years: 12,
    city: 'New Delhi',
    state: 'Delhi',
    office_address: 'Chamber 412, Lawyers Chambers Block, Delhi High Court',
    bio: 'Practicing advocate before the High Court of Delhi and District Courts with over 12 years standing in criminal trials (BNS/BNSS), bail jurisprudence, and cyber offence litigation.',
    practice_areas: ['Criminal Law & Procedure', 'Constitutional & Administrative Law', 'Cyber & Technology Law'],
    languages: ['English', 'Hindi'],
    consultation_fee: 750,
    verification_status: 'VERIFIED',
    is_available: true,
    is_published: true,
    verified_at: new Date(),
    rating: 5.0,
  });

  const adv2User = await User.create({
    full_name: 'Adv. Ananya Roy',
    email: 'advocate.ananya@legalguruji.in',
    phone: '+91 98222 33445',
    password_hash: advocateHash,
    role: 'ADVOCATE',
    status: 'ACTIVE',
    is_verified: true,
  });

  const adv2 = await Advocate.create({
    user_id: adv2User.id,
    bar_council_enrollment_number: 'WB/892/2016',
    state_bar_council: 'Bar Council of West Bengal',
    experience_years: 10,
    city: 'Kolkata',
    state: 'West Bengal',
    office_address: 'Chambers at 12/A, Old Post Office Street, Kolkata',
    bio: 'Advocate at Calcutta High Court specializing in property title dispute resolution, RERA petitions, consumer forum compensation claims, and environmental matters before NGT.',
    practice_areas: ['Property, Land & Real Estate Law', 'Consumer Protection Law', 'Environmental & Forest Law'],
    languages: ['English', 'Bengali', 'Hindi'],
    consultation_fee: 600,
    verification_status: 'VERIFIED',
    is_available: true,
    is_published: true,
    verified_at: new Date(),
    rating: 4.9,
  });

  const adv3User = await User.create({
    full_name: 'Adv. Karthik Sundaram',
    email: 'advocate.karthik@legalguruji.in',
    phone: '+91 98333 44556',
    password_hash: advocateHash,
    role: 'ADVOCATE',
    status: 'ACTIVE',
    is_verified: true,
  });

  const adv3 = await Advocate.create({
    user_id: adv3User.id,
    bar_council_enrollment_number: 'MS/645/2012',
    state_bar_council: 'Bar Council of Tamil Nadu & Puducherry',
    experience_years: 14,
    city: 'Chennai',
    state: 'Tamil Nadu',
    office_address: 'High Court Chamber Block II, Chennai',
    bio: 'Specialist in commercial arbitration under 1996 Act, Mediation Act 2023, company insolvency before NCLT Chennai, and SARFAESI banking recovery.',
    practice_areas: ['Company & Corporate Law', 'Arbitration & ADR', 'Banking & Financial Law'],
    languages: ['English', 'Tamil', 'Hindi'],
    consultation_fee: 1000,
    verification_status: 'VERIFIED',
    is_available: true,
    is_published: true,
    verified_at: new Date(),
    rating: 5.0,
  });

  const adv4User = await User.create({
    full_name: 'Adv. Megha Kashyap',
    email: 'advocate.megha@legalguruji.in',
    phone: '+91 98444 55667',
    password_hash: advocateHash,
    role: 'ADVOCATE',
    status: 'ACTIVE',
    is_verified: true,
  });

  const adv4 = await Advocate.create({
    user_id: adv4User.id,
    bar_council_enrollment_number: 'MAH/2311/2015',
    state_bar_council: 'Bar Council of Maharashtra & Goa',
    experience_years: 11,
    city: 'Mumbai',
    state: 'Maharashtra',
    office_address: 'Fort Chambers, Kala Ghoda, Mumbai',
    bio: 'Senior practitioner before the Bombay High Court dealing with POSH workplace tribunal compliance, employee rights, trademark litigation, and commercial civil suits.',
    practice_areas: ['Labour & Employment Law', 'Women’s Rights & Gender Justice', 'Intellectual Property Law (IPR)'],
    languages: ['English', 'Marathi', 'Hindi'],
    consultation_fee: 800,
    verification_status: 'VERIFIED',
    is_available: true,
    is_published: true,
    verified_at: new Date(),
    rating: 4.8,
  });

  // Seed Advocate Availabilities
  const days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'];
  for (const adv of [adv1, adv2, adv3, adv4]) {
    for (const day of days) {
      await Availability.create({
        advocate_id: adv.id,
        day_of_week: day,
        start_time: '16:00',
        end_time: '19:00',
        slot_duration_minutes: 30,
        is_active: true,
      });
    }
  }

  // Sample Legal Request & Case
  const sampleRequest = await LegalRequest.create({
    request_number: 'LG-2026-904128',
    client_id: clientProfile.id,
    legal_category_id: catMap['consumer-law'],
    title: 'Defective Electric Vehicle Battery & Warranty Refusal',
    description: 'Purchased an electric two-wheeler in Jan 2026 with 3-year warranty. Battery failed completely in 4 months. Service center refusing replacement demanding ₹45,000 additional payment.',
    state: 'Delhi',
    city: 'New Delhi',
    has_fir: false,
    has_court_case: false,
    has_legal_notice: false,
    is_urgent: false,
    preferred_contact_method: 'PHONE',
    contact_name: 'Rohan Sharma',
    contact_phone: '+91 98111 00001',
    status: 'ASSIGNED',
    advocate_id: adv1.id,
  });

  await Case.create({
    case_number: 'LG-CASE-2026-0042',
    legal_request_id: sampleRequest.id,
    client_id: clientProfile.id,
    advocate_id: adv1.id,
    legal_category_id: catMap['consumer-law'],
    description: 'Complaint seeking compensation for defective battery and deficiency of service under Consumer Protection Act 2019.',
    title: 'Sharma vs ElectroDrive Motors (Consumer Compensation Suit)',
    status: 'ACTIVE',
    court_name: 'District Consumer Disputes Redressal Commission (West Delhi)',
    docket_number: 'CC/2026/184',
    agreed_fee: 15000,
    next_hearing_date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    filing_date: new Date(),
  });

  console.log('✅ Seeded Users, Verified Advocates (Team Lawyers List), Availabilities, Sample Request & Case.');

  // ==========================================
  // 9. MASTER LEGAL EDUCATION COURSES & LESSONS
  // ==========================================
  const course1 = await Course.create({
    title: 'Constitutional Jurisprudence & Fundamental Writs Mastery',
    slug: 'constitutional-jurisprudence-fundamental-writs',
    description: 'Master the Supreme Lex of India: Part III Fundamental Rights (Articles 12–35), Judicial Review, and Extraordinary High Court & Supreme Court Writ Jurisprudence under Articles 32 and 226.',
    category_id: catMap['constitutional-law'],
    difficulty: 'INTERMEDIATE',
    estimated_duration_minutes: 180,
    thumbnail_url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800',
    status: 'PUBLISHED',
    is_featured: true,
    author_id: adminUser.id,
  });

  const m1 = await Module.create({
    course_id: course1.id,
    title: 'Module 1: The Matrix of Fundamental Rights (Art 12–21)',
    description: 'Definition of State, Basic Structure Doctrine, Equality Before Law, and the Golden Triangle (Articles 14, 19, 21).',
    order_index: 1,
  });

  await Lesson.create({
    module_id: m1.id,
    title: 'Lesson 1.1: Expanding the Definition of "The State" under Article 12',
    slug: 'defining-the-state-article-12',
    content_markdown: `# Expanding the Definition of "The State" under Article 12

Under Article 12 of the Constitution of India, Fundamental Rights are primarily enforceable against the State. The definition includes:
1. The Government and Parliament of India
2. The Government and Legislature of each of the States
3. All local or other authorities within the territory of India or under the control of the Government of India.

## Landmark Test for "Other Authorities": *Ajay Hasia v. Khalid Mujib (1981)*
The Supreme Court laid down 6 cumulative tests to determine if a corporation is an instrumentality or agency of the State:
- Entire share capital held by Government
- Deep and pervasive State control
- Monopoly status conferred or protected by State
- Functions of public importance closely related to governmental functions.`,
    order_index: 1,
    read_time_minutes: 8,
    is_free: true,
  });

  await Lesson.create({
    module_id: m1.id,
    title: 'Lesson 1.2: The Five Prerogative Writs (Habeas Corpus to Quo Warranto)',
    slug: 'five-prerogative-writs',
    content_markdown: `# The Five Prerogative Constitutional Writs

Articles 32 and 226 empower the Supreme Court and High Courts to issue writs for the enforcement of Fundamental Rights:

1. **Habeas Corpus** ("You shall have the body"): Remedy against illegal detention (*Sunil Batra v. Delhi Admin*).
2. **Mandamus** ("We command"): Directing public officials to perform mandatory statutory duties.
3. **Certiorari**: Quashing orders of subordinate courts/tribunals lacking jurisdiction or violating natural justice.
4. **Prohibition**: Preventing inferior tribunals from usurping jurisdiction.
5. **Quo Warranto**: Challenging the legal authority of a person holding a substantive public office.`,
    order_index: 2,
    read_time_minutes: 10,
    is_free: true,
  });

  const course2 = await Course.create({
    title: 'The New Criminal Law Codes (BNS, BNSS & BSA 2023)',
    slug: 'new-criminal-law-codes-bns-bnss-bsa',
    description: 'Comprehensive analysis of the 2024 transition from IPC, CrPC, and IEA to Bharatiya Nyaya Sanhita (BNS), Bharatiya Nagarik Suraksha Sanhita (BNSS), and Bharatiya Sakshya Adhiniyam (BSA).',
    category_id: catMap['criminal-law'],
    difficulty: 'ADVANCED',
    estimated_duration_minutes: 240,
    thumbnail_url: 'https://images.unsplash.com/photo-1453728013993-6d66e9c9123a?auto=format&fit=crop&q=80&w=800',
    status: 'PUBLISHED',
    is_featured: true,
    author_id: adminUser.id,
  });

  const m2 = await Module.create({
    course_id: course2.id,
    title: 'Module 1: Substantive Changes in BNS 2023',
    description: 'Detailed analysis of reorganized offenses against human body, property, organized crime, and digital evidence.',
    order_index: 1,
  });

  await Lesson.create({
    module_id: m2.id,
    title: 'Lesson 1.1: Murder, Culpable Homicide & Mob Lynching under BNS Sections 100-103',
    slug: 'bns-homicide-and-mob-lynching',
    content_markdown: `# BNS 2023: Offenses Affecting the Human Body

Under Section 103(2) of the Bharatiya Nyaya Sanhita, 2023, mob lynching by a group of five or more persons acting in concert on grounds of race, caste, sex, place of birth, language, or personal belief has been established as a specific capital offence.`,
    order_index: 1,
    read_time_minutes: 12,
    is_free: true,
  });

  const course3 = await Course.create({
    title: 'Environmental Law, MoEFCC Regulations & NGT Jurisprudence',
    slug: 'environmental-law-moefcc-ngt-practice',
    description: 'Authored with institutional oversight from Ex MoEFCC Law Officers. Master the Environment (Protection) Act 1986, Forest Conservation, Environmental Impact Assessment (EIA), and National Green Tribunal (NGT) litigation.',
    category_id: catMap['environmental-law'],
    difficulty: 'INTERMEDIATE',
    estimated_duration_minutes: 150,
    thumbnail_url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800',
    status: 'PUBLISHED',
    is_featured: true,
    author_id: adminUser.id,
  });

  const course4 = await Course.create({
    title: 'Indian Contract Act 1872 & Corporate Drafting Essentials',
    slug: 'indian-contract-act-1872-corporate-drafting',
    description: 'Learn the principles of contract formation, free consent (Sections 10–19), breach & liquidated damages (Sections 73–74), indemnities, and arbitration drafting.',
    category_id: catMap['contract-law'],
    difficulty: 'BEGINNER',
    estimated_duration_minutes: 120,
    thumbnail_url: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&q=80&w=800',
    status: 'PUBLISHED',
    is_featured: false,
    author_id: adminUser.id,
  });

  // Seed Student Enrollment Progress for Demo
  await UserProgress.create({
    user_id: clientUser.id,
    course_id: course1.id,
    completed_lessons: [1],
    quiz_scores: { 1: 85 },
    completion_percentage: 50,
    last_accessed_at: new Date(),
  });

  console.log('✅ Seeded 4 Master Legal Education Courses, Modules, Lessons & Student Progress.');
  console.log('🎉 26-Domain Statutory Knowledge Database Seeding Complete!');
}

seedDatabase()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('❌ Seeder Failed:', err);
    process.exit(1);
  });
