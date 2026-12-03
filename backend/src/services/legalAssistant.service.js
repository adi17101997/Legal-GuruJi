const { Op } = require('sequelize');
const {
  LegalCategory,
  Law,
  Section,
  Advocate,
  User,
  LegalChecklistTemplate,
} = require('../models');
const { searchWebContext, generateWithConfiguredLLM } = require('../utils/aiProvider.util');

/**
 * Domain rules for specific Pan-India Legal Classification across all 36 categories.
 * Each rule provides weighted keywords, key statutes, layman explanation, and plan of action.
 */
const DOMAIN_RULES = [
  {
    slug: 'criminal-law',
    keywords: [
      ['fir', 4], ['police', 3], ['arrest', 4], ['bail', 4], ['anticipatory bail', 5],
      ['murder', 5], ['assault', 4], ['theft', 4], ['snatching', 4], ['robbery', 4],
      ['kidnap', 5], ['cheating', 3], ['fraud', 3], ['420', 4], ['302', 4], ['bns', 4],
      ['bnss', 4], ['ipc', 4], ['crpc', 4], ['chargesheet', 4], ['warrant', 4],
      ['threat', 3], ['extortion', 4], ['defamation', 3], ['custody', 3], ['beat', 3],
    ],
    laws: ['Bharatiya Nyaya Sanhita (BNS) 2023', 'Bharatiya Nagarik Suraksha Sanhita (BNSS) 2023', 'Bharatiya Sakshya Adhiniyam (BSA) 2023'],
    laymanSummary:
      'Your issue involves criminal law (offences against person, property, or police procedure). In India, you have the right to file a Zero FIR at any police station regardless of where the incident happened under BNSS Section 173, and the right to seek regular or anticipatory bail if accused.',
    planOfAction: [
      'Preserve all evidence immediately (CCTV footage, photos, medical/MLC report, call recordings, messages).',
      'File a written complaint or e-FIR / Zero FIR at the nearest police station under BNSS Sec 173 and collect a free copy.',
      'If police refuse to register an FIR, send the complaint to the Superintendent of Police (Sec 173(4)) or approach the Judicial Magistrate under BNSS Sec 175(3).',
      'If apprehending arrest, consult a criminal advocate immediately for Anticipatory Bail under BNSS Sec 482.',
    ],
    documents: ['Written complaint / FIR copy', 'Medical Legal Certificate (MLC) if injured', 'ID proof', 'Photos / CCTV / Digital evidence with BSA Sec 63 certificate'],
  },
  {
    slug: 'constitutional-law',
    keywords: [
      ['fundamental right', 5], ['article 21', 5], ['article 14', 5], ['article 19', 5],
      ['article 32', 5], ['article 226', 5], ['writ', 5], ['habeas corpus', 5],
      ['mandamus', 5], ['certiorari', 5], ['government', 2], ['constitution', 5],
      ['free speech', 4], ['privacy', 4], ['arbitrary', 3], ['illegal detention', 5],
      ['public authority', 3], ['reservation', 4], ['pil', 4],
    ],
    laws: ['Constitution of India, 1950 (Articles 12–35, 32 & 226)', 'Administrative Tribunals Act, 1985'],
    laymanSummary:
      'Your matter falls under Constitutional & Administrative Law, which protects citizens against arbitrary or unlawful actions by the State, government departments, or public authorities.',
    planOfAction: [
      'Document the exact government order, notice, or action that violates your fundamental or statutory rights.',
      'Submit a formal written representation to the concerned public authority and keep a stamped/email acknowledgement.',
      'Consult a High Court / Supreme Court advocate to evaluate filing a Writ Petition (Mandamus, Certiorari, or Habeas Corpus) under Article 226 or Article 32.',
    ],
    documents: ['Impugned government order or notice', 'Prior representations sent to authority', 'Identity & locus standi proof'],
  },
  {
    slug: 'ipr-law',
    keywords: [
      ['trademark', 5], ['brand', 4], ['logo', 5], ['copyright', 5], ['patent', 5],
      ['invention', 4], ['piracy', 4], ['infringement', 5], ['passing off', 5],
      ['design', 3], ['ipr', 5], ['intellectual property', 5], ['copied my work', 5],
      ['youtube strike', 4], ['software copy', 4], ['domain name', 3],
    ],
    laws: ['Trade Marks Act, 1999', 'Copyright Act, 1957', 'Patents Act, 1970', 'Designs Act, 2000'],
    laymanSummary:
      'Your issue relates to Intellectual Property Law (IPR), which protects brands, logos, creative works, software, designs, and inventions from unauthorized copying or commercial misuse.',
    planOfAction: [
      'Gather proof of prior creation, registration certificates (TM/Copyright/Patent), invoices, and screenshots of the infringing use.',
      'Have an IPR advocate issue a formal Cease & Desist Legal Notice demanding immediate stoppage.',
      'If infringement continues, file a civil suit for permanent injunction and damages (or Commercial Court action) and/or takedown requests on platforms.',
    ],
    documents: ['TM / Copyright / Patent registration certificate (or proof of prior use)', 'Screenshots & URLs of infringing product/content', 'Sales/brand usage invoices'],
  },
  {
    slug: 'family-law',
    keywords: [
      ['divorce', 5], ['marriage', 4], ['husband', 3], ['wife', 3], ['custody', 5],
      ['child custody', 5], ['alimony', 5], ['maintenance', 5], ['125 crpc', 5],
      ['mutual consent', 4], ['matrimonial', 5], ['inheritance', 4], ['ancestral property', 4],
      ['will', 3], ['probate', 4], ['succession', 5], ['adoption', 4], ['guardianship', 4],
      ['restitution of conjugal', 5], ['separation', 3],
    ],
    laws: ['Hindu Marriage Act, 1955', 'Hindu Succession Act, 1956', 'Special Marriage Act, 1954', 'BNSS Sec 144 (Maintenance)', 'Family Courts Act, 1984'],
    laymanSummary:
      'Your matter belongs to Family & Personal Law, covering marriage, divorce, maintenance/alimony, child custody, adoption, and ancestral or intestate inheritance.',
    planOfAction: [
      'Collect marriage certificate, birth certificates of children, income/bank proofs, and any relevant communication.',
      'Explore Family Court mediation/counselling for an amicable settlement (such as mutual consent divorce) if safe and feasible.',
      'File an appropriate petition before the Family Court (for divorce, Sec 144 BNSS maintenance, or child custody) through a family law advocate.',
    ],
    documents: ['Marriage certificate & wedding photos', 'Income / salary / asset affidavit', 'Children birth certificates', 'Property / succession records (if inheritance)'],
  },
  {
    slug: 'womens-rights',
    keywords: [
      ['domestic violence', 5], ['dowry', 5], ['498a', 5], ['posh', 5], ['sexual harassment', 5],
      ['workplace harassment', 5], ['internal committee', 4], ['maternity', 4],
      ['stalking', 4], ['molestation', 5], ['cruelty', 4], ['stridhan', 5],
    ],
    laws: ['Protection of Women from Domestic Violence Act, 2005', 'POSH Act, 2013', 'BNS Sec 85 / IPC 498A', 'Dowry Prohibition Act, 1961'],
    laymanSummary:
      'Your issue involves Women’s Rights & Gender Justice. Indian law provides strong civil protection orders (residence, monetary relief, protection) under the Domestic Violence Act 2005 and workplace redressal under the POSH Act 2013.',
    planOfAction: [
      'Ensure immediate personal safety; call 181 (Women Helpline) or 112 in emergencies.',
      'For domestic abuse, approach the Protection Officer or Magistrate under the DV Act 2005 for immediate protection, residence, and monetary relief.',
      'For workplace harassment, file a written complaint with your organization’s Internal Committee (IC) within 3 months under the POSH Act 2013.',
    ],
    documents: ['Written incident timeline', 'Medical reports / photos / messages', 'List of Stridhan / marriage proof', 'Employment ID (for POSH complaints)'],
  },
  {
    slug: 'property-law',
    keywords: [
      ['property', 4], ['land', 4], ['flat', 4], ['builder', 5], ['rera', 5],
      ['possession', 4], ['sale deed', 5], ['registry', 4], ['mutation', 4],
      ['encroachment', 5], ['illegal occupation', 5], ['title', 3], ['plot', 3],
      ['real estate', 5], ['homebuyer', 5], ['partition', 4], ['easement', 4],
    ],
    laws: ['Transfer of Property Act, 1882', 'RERA Act, 2016', 'Registration Act, 1908', 'Specific Relief Act, 1963'],
    laymanSummary:
      'Your issue falls under Property, Land & Real Estate Law. Whether it is a delayed flat by a builder (RERA) or an ownership/encroachment dispute, statutory civil and regulatory remedies are available.',
    planOfAction: [
      'Verify and collect all title documents (Sale Deed, Agreement for Sale, Allotment Letter, EC, Mutation/7-12 extract).',
      'For builder delays or defects, file a complaint before your State RERA Authority seeking possession with interest or refund under RERA Sec 18.',
      'For title or encroachment disputes, send a legal notice and file a civil suit for injunction/declaration/possession.',
    ],
    documents: ['Registered Sale Deed / Builder-Buyer Agreement', 'Payment receipts & bank statements', 'Encumbrance Certificate (EC)', 'Site photos / survey map'],
  },
  {
    slug: 'rent-tenancy-law',
    keywords: [
      ['tenant', 5], ['landlord', 5], ['rent', 4], ['eviction', 5], ['security deposit', 5],
      ['lease', 4], ['leave and license', 5], ['pg', 3], ['house owner', 4], ['vacate', 4],
    ],
    laws: ['Model Tenancy Act, 2021', 'State Rent Control Acts (Maharashtra/Delhi/etc.)', 'Transfer of Property Act, 1882 Sec 106'],
    laymanSummary:
      'Your issue belongs to Rent & Tenancy Law. Landlords cannot forcefully evict tenants without due process, and tenants are entitled to timely refund of security deposits after lawful deductions.',
    planOfAction: [
      'Review your registered Rent / Leave & License Agreement for notice period and deposit refund clauses.',
      'Communicate in writing (email/WhatsApp) and send a formal Legal Notice demanding deposit refund or lawful eviction.',
      'File a petition before the Rent Authority / Rent Controller / Small Causes Court if unresolved.',
    ],
    documents: ['Rent / Lease Agreement', 'Rent & security deposit payment receipts', 'Handover/inspection photos', 'Written notice/messages'],
  },
  {
    slug: 'cyber-law',
    keywords: [
      ['cyber', 5], ['hacked', 5], ['upi', 4], ['otp', 4], ['online fraud', 5],
      ['phishing', 5], ['scam', 4], ['data breach', 5], ['dpdp', 5], ['blackmail', 4],
      ['morphed', 5], ['social media', 3], ['instagram', 3], ['whatsapp hack', 5],
      ['identity theft', 5], ['bank fraud', 4],
    ],
    laws: ['Information Technology Act, 2000 (Sec 66C, 66D, 66E)', 'Digital Personal Data Protection (DPDP) Act, 2023', 'BNS Sec 318'],
    laymanSummary:
      'Your problem falls under Cyber & Technology Law. Immediate reporting within the "golden hour" is critical so banks and cyber police can freeze fraudulent fund transfers.',
    planOfAction: [
      'Call the National Cyber Crime Helpline 1930 immediately and file a complaint at cybercrime.gov.in.',
      'Inform your bank’s fraud desk in writing to freeze disputed transactions and preserve zero-liability protection.',
      'Preserve screenshots, URLs, transaction IDs, and headers with a BSA Sec 63 electronic evidence certificate.',
    ],
    documents: ['Transaction IDs & bank statements', 'Screenshots of chats/URLs/profiles', 'Cybercrime.gov.in acknowledgement', 'BSA Sec 63 certificate'],
  },
  {
    slug: 'consumer-law',
    keywords: [
      ['consumer', 5], ['defective', 5], ['refund', 4], ['warranty', 4], ['ecommerce', 4],
      ['amazon', 3], ['flipkart', 3], ['deficiency in service', 5], ['edaakhil', 5],
      ['insurance claim rejected', 4], ['flight cancelled', 3], ['overcharged', 4],
    ],
    laws: ['Consumer Protection Act, 2019', 'Consumer Protection (E-Commerce) Rules, 2020'],
    laymanSummary:
      'Your issue belongs to Consumer Protection Law. As a consumer, you can seek replacement, refund, compensation for mental agony, and litigation costs online via e-Daakhil / e-Jagriti.',
    planOfAction: [
      'Send a written grievance to the company’s Grievance Officer / Customer Care and keep the ticket number.',
      'Register a grievance on the National Consumer Helpline (1915 / consumerhelpline.gov.in).',
      'If unresolved, send a legal notice and file a consumer complaint online via e-Daakhil before the District/State/National Commission (within 2 years).',
    ],
    documents: ['Tax invoice / bill', 'Warranty card / service terms', 'Emails / complaint tickets', 'Photos/video of defect'],
  },
  {
    slug: 'banking-law',
    keywords: [
      ['cheque bounce', 5], ['138', 5], ['dishonour', 5], ['bank', 3], ['loan', 4],
      ['sarfaesi', 5], ['emi', 4], ['recovery agent', 5], ['harassment by recovery', 5],
      ['npa', 4], ['drt', 4], ['credit card', 3], ['cibil', 3],
    ],
    laws: ['Negotiable Instruments Act, 1881 (Sec 138)', 'SARFAESI Act, 2002', 'RBI Fair Practices Code'],
    laymanSummary:
      'Your matter falls under Banking & Financial Law. For cheque bounce, strict statutory timelines apply (30-day notice after bank return memo). Recovery agents cannot harass or threaten borrowers.',
    planOfAction: [
      'For cheque bounce: obtain the Bank Return Memo and send a statutory Sec 138 Legal Notice within 30 days.',
      'Wait 15 days for payment; if unpaid, file a Magistrate complaint within the next 30 days.',
      'For loan recovery harassment or SARFAESI notices, complain to the RBI Ombudsman and consult a banking advocate for DRT remedies (Sec 17).',
    ],
    documents: ['Dishonoured cheque & Bank Return Memo', 'Loan agreement / statements', 'Legal notices received/sent', 'Call/harassment recordings'],
  },
  {
    slug: 'labour-law',
    keywords: [
      ['salary', 5], ['fired', 5], ['terminated', 5], ['employer', 4], ['employee', 4],
      ['gratuity', 5], ['pf', 4], ['epf', 5], ['notice period', 4], ['layoff', 4],
      ['wages', 5], ['unpaid dues', 5], ['hr', 3], ['workplace', 3], ['offer letter', 3],
    ],
    laws: ['Code on Wages, 2019', 'Industrial Relations Code, 2020', 'Code on Social Security, 2020', 'Payment of Gratuity Act, 1972'],
    laymanSummary:
      'Your issue falls under Labour & Employment Law. Employees are legally entitled to earned wages, statutory PF/Gratuity, and protection against wrongful termination without due notice.',
    planOfAction: [
      'Collect your Appointment Letter, payslips, relieving/termination email, and attendance records.',
      'Send a formal written demand / Legal Notice to HR and management for unpaid salary, F&F settlement, or gratuity.',
      'File a claim before the Labour Commissioner (SAMADHAN portal) or Industrial Tribunal / Civil Court.',
    ],
    documents: ['Offer / Appointment Letter', 'Last 6 months payslips & bank statements', 'Termination / resignation emails', 'EPF UAN statement'],
  },
  {
    slug: 'contract-law',
    keywords: [
      ['contract', 5], ['agreement', 4], ['breach', 5], ['mou', 4], ['nda', 4],
      ['partnership', 4], ['vendor', 3], ['payment stuck', 4], ['invoice', 4],
      ['damages', 3], ['specific performance', 4], ['llp', 3],
    ],
    laws: ['Indian Contract Act, 1872 (Sec 73–74)', 'Specific Relief Act, 1963', 'Indian Partnership Act, 1932'],
    laymanSummary:
      'Your issue relates to Contract & Commercial Law. When a party breaches a written or oral agreement, you can claim compensation for losses or seek specific performance.',
    planOfAction: [
      'Review the signed agreement/MoU for dispute resolution, arbitration, and jurisdiction clauses.',
      'Compile invoices, delivery proofs, and written reminders showing breach.',
      'Send a formal Legal Notice (or invoke pre-institution mediation under Commercial Courts Act Sec 12A) before filing suit/arbitration.',
    ],
    documents: ['Signed Contract / MoU / Purchase Order', 'Invoices & delivery proofs', 'Email/WhatsApp acknowledgement of dues'],
  },
  {
    slug: 'corporate-law',
    keywords: [
      ['company', 4], ['director', 4], ['shareholder', 5], ['nclt', 4], ['oppression', 5],
      ['mismanagement', 5], ['startup', 3], ['equity', 4], ['board', 3], ['sebi', 4],
    ],
    laws: ['Companies Act, 2013', 'SEBI Act, 1992', 'LLP Act, 2008'],
    laymanSummary:
      'Your issue falls under Company & Corporate Law, governing shareholder rights, director duties, board disputes, and NCLT remedies.',
    planOfAction: [
      'Obtain MOA, AOA, SHA (Shareholders Agreement), and MCA Master Data / Form filings.',
      'Serve a formal notice for board/shareholder resolution or inspection of statutory registers.',
      'Consult a corporate/NCLT advocate for oppression & mismanagement petitions (Sec 241–242) or contractual remedies.',
    ],
    documents: ['MOA, AOA & Shareholders Agreement', 'MCA filings (DIR-12, PAS-3, etc.)', 'Board meeting minutes & notices'],
  },
  {
    slug: 'insolvency-law',
    keywords: ['ibc', 'insolvency', 'bankruptcy', 'cirp', 'nclt', 'liquidation', 'moratorium', 'operational creditor'].map((w) => [w, 5]),
    laws: ['Insolvency and Bankruptcy Code, 2016 (IBC)'],
    laymanSummary:
      'Your matter relates to Insolvency & Bankruptcy (IBC), allowing financial or operational creditors (with ₹1 crore+ default threshold) to initiate CIRP before NCLT.',
    planOfAction: [
      'Verify the default threshold (₹1 crore under IBC Sec 4) and debt documentation.',
      'For operational creditors, serve a mandatory Section 8 Demand Notice giving 10 days to pay or show pre-existing dispute.',
      'File a Section 7 or Section 9 application before the NCLT.',
    ],
    documents: ['Invoices & Ledger', 'Sec 8 Demand Notice & proof of delivery', 'Default record (NeSL)'],
  },
  {
    slug: 'taxation-law',
    keywords: [
      ['income tax', 5], ['gst', 5], ['tds', 5], ['tax notice', 5], ['itr', 4],
      ['148', 4], ['customs', 4], ['itat', 5], ['cgst', 5], ['itc', 4],
    ],
    laws: ['Income-tax Act, 1961', 'Central Goods and Services Tax (CGST) Act, 2017', 'Customs Act, 1962'],
    laymanSummary:
      'Your issue belongs to Taxation Law (Direct/Indirect). Never ignore a tax notice—statutory deadlines apply for filing replies and appeals.',
    planOfAction: [
      'Download the complete notice and DIN from the Income Tax / GST portal and note the response deadline.',
      'Reconcile 26AS / AIS / GSTR-2B records with your books of account.',
      'File a reasoned reply or appeal (CIT(A)/GSTAT/ITAT) through a tax advocate or CA.',
    ],
    documents: ['Tax Notice with DIN', 'ITR / GSTR filings & 26AS/AIS', 'Bank statements & invoices'],
  },
  {
    slug: 'arbitration-law',
    keywords: [
      ['arbitration', 5], ['arbitrator', 5], ['mediation', 5], ['lok adalat', 5],
      ['adr', 4], ['section 11', 4], ['section 34', 4], ['award', 3],
    ],
    laws: ['Arbitration and Conciliation Act, 1996', 'Mediation Act, 2023', 'Legal Services Authorities Act, 1987'],
    laymanSummary:
      'Your issue involves Arbitration & Alternative Dispute Resolution (ADR), offering faster private settlement outside traditional courts.',
    planOfAction: [
      'Check the arbitration clause in your agreement (seat, venue, and appointment procedure).',
      'Issue a Section 21 Notice invoking arbitration to stop limitation.',
      'If the other side fails to appoint an arbitrator, apply to the High Court under Section 11.',
    ],
    documents: ['Contract containing Arbitration Clause', 'Sec 21 Invocation Notice', 'Claim & quantification sheet'],
  },
  {
    slug: 'environmental-law',
    keywords: [
      ['pollution', 5], ['ngt', 5], ['environment', 5], ['forest', 4], ['tree cutting', 5],
      ['noise', 4], ['industrial waste', 5], ['water pollution', 5], ['air pollution', 5],
      ['eia', 4], ['green tribunal', 5],
    ],
    laws: ['Environment (Protection) Act, 1986', 'National Green Tribunal Act, 2010', 'Water Act, 1974', 'Air Act, 1981'],
    laymanSummary:
      'Your issue falls under Environmental & Forest Law. Citizens can seek immediate action from State Pollution Control Boards or file petitions before the National Green Tribunal (NGT).',
    planOfAction: [
      'Document the pollution/violation with dated photos, videos, and location details.',
      'File a formal complaint with the State Pollution Control Board (SPCB) and Municipal Commissioner.',
      'If unaddressed, file an Original Application before the National Green Tribunal (NGT) under Sec 14/15.',
    ],
    documents: ['Geo-tagged photos/videos', 'Complaint to SPCB/CPCB', 'Lab/AQI/water test reports if any'],
  },
  {
    slug: 'motor-vehicle-law',
    keywords: [
      ['accident', 5], ['challan', 5], ['traffic', 5], ['mact', 5], ['car', 3],
      ['bike', 3], ['driving licence', 4], ['hit and run', 5], ['vehicle', 4],
    ],
    laws: ['Motor Vehicles Act, 1988 (2019 Amendment)'],
    laymanSummary:
      'Your issue relates to Motor Vehicle & Traffic Law. Road accident victims or families can claim statutory compensation before the Motor Accident Claims Tribunal (MACT).',
    planOfAction: [
      'Ensure FIR / DAR (Detailed Accident Report) is recorded at the police station and obtain medical bills/MLC.',
      'Notify the vehicle insurer immediately.',
      'File a claim petition before MACT for injury, disability, or loss of dependency compensation.',
    ],
    documents: ['FIR / Police DAR', 'RC, Driving Licence & Insurance Policy', 'Hospital bills & discharge summary'],
  },
  {
    slug: 'rti-transparency',
    keywords: [
      ['rti', 5], ['right to information', 5], ['pio', 5], ['public information', 5],
      ['whistleblower', 4], ['government record', 4], ['cic', 4],
    ],
    laws: ['Right to Information Act, 2005', 'Whistle Blowers Protection Act, 2014'],
    laymanSummary:
      'Your query falls under Information & Transparency Law (RTI). Any Indian citizen can demand official records from public authorities for ₹10, with a 30-day statutory reply deadline.',
    planOfAction: [
      'Draft specific, factual queries asking for documents, file notings, or inspection (avoid "why" questions).',
      'Submit online at rtionline.gov.in (or State RTI portal) with ₹10 fee.',
      'If no reply within 30 days (48 hrs for life/liberty), file First Appeal, followed by Second Appeal to CIC/SIC.',
    ],
    documents: ['Drafted RTI questions', '₹10 fee receipt', 'First Appeal copy if delayed'],
  },
  {
    slug: 'human-rights',
    keywords: [
      ['human rights', 5], ['pocso', 5], ['child abuse', 5], ['senior citizen', 5],
      ['old parents', 5], ['disability', 5], ['sc/st', 5], ['atrocities', 5],
      ['transgender', 5], ['nhrc', 5], ['untouchability', 5],
    ],
    laws: ['Protection of Human Rights Act, 1993', 'POCSO Act, 2012', 'Senior Citizens Act, 2007', 'RPwD Act, 2016'],
    laymanSummary:
      'Your issue involves Human Rights & Social Welfare protections. Dedicated statutory tribunals (Maintenance Tribunal for senior citizens, Special Courts for POCSO/SC-ST, NHRC/SHRC) provide fast-track relief.',
    planOfAction: [
      'For child abuse (POCSO), immediately dial 1098 (Childline) / 112 and report to the Special Juvenile Police Unit.',
      'For senior citizens neglected by children, file a maintenance/property revocation application before the SDM Maintenance Tribunal.',
      'For human rights violations by public officials, file a complaint with NHRC / State HRC.',
    ],
    documents: ['Identity & age/relationship proof', 'Written statement of violation', 'Medical / witness records'],
  },
  {
    slug: 'medical-law',
    keywords: [
      ['medical negligence', 5], ['doctor', 4], ['hospital', 4], ['wrong treatment', 5],
      ['mental health', 4], ['nmc', 4], ['clinical', 3],
    ],
    laws: ['National Medical Commission Act, 2019', 'Consumer Protection Act, 2019', 'Mental Healthcare Act, 2017'],
    laymanSummary:
      'Your issue involves Medical & Healthcare Law. Patients can seek compensation for medical negligence before Consumer Commissions and file disciplinary complaints before the State Medical Council / NMC.',
    planOfAction: [
      'Demand complete certified copies of your indoor case papers, prescriptions, and diagnostic reports (hospitals must provide them within 72 hours).',
      'Obtain an independent medical opinion if alleging negligence.',
      'File a complaint before the State Medical Council and/or Consumer Commission.',
    ],
    documents: ['Complete hospital records & discharge summary', 'Bills & prescriptions', 'Diagnostic reports'],
  },
];

class LegalAssistantService {
  /**
   * Classify a layman's problem into specific Indian Legal Categories, Laws, and Plan of Action
   */
  async classifyIssue(problemText = '') {
    const text = String(problemText || '').trim();
    const lower = text.toLowerCase();

    if (!text || text.length < 5) {
      throw new Error('Please describe your legal issue in a few words so we can classify it.');
    }

    // Score every domain rule
    const scored = DOMAIN_RULES.map((rule) => {
      let score = 0;
      const matchedTerms = [];
      for (const [kw, weight] of rule.keywords) {
        if (lower.includes(kw)) {
          score += weight;
          matchedTerms.push(kw);
        }
      }
      return { rule, score, matchedTerms };
    }).sort((a, b) => b.score - a.score);

    const best = scored[0];
    const hasMatch = best && best.score > 0;
    const primarySlug = hasMatch ? best.rule.slug : 'civil-procedure';
    const secondarySlugs = scored
      .slice(1, 3)
      .filter((s) => s.score >= 3)
      .map((s) => s.rule.slug);

    // Fetch matching categories from DB
    const allCategories = await LegalCategory.findAll({
      where: { is_active: true },
      attributes: ['id', 'name', 'slug', 'description'],
    });
    const catBySlug = Object.fromEntries(allCategories.map((c) => [c.slug, c]));

    const primaryCategory = catBySlug[primarySlug] || allCategories[0] || {
      name: 'Civil Procedure & Litigation',
      slug: 'civil-procedure',
    };
    const secondaryCategories = secondarySlugs
      .map((slug) => catBySlug[slug])
      .filter(Boolean);

    // Fetch matching advocates in this domain
    const advocates = await Advocate.findAll({
      where: { is_available: true },
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'full_name', 'email', 'avatar_url'],
        },
      ],
      limit: 4,
    });

    const matchingAdvocates = advocates
      .filter((adv) => {
        const areas = Array.isArray(adv.practice_areas) ? adv.practice_areas.join(' ').toLowerCase() : '';
        return areas.includes(primaryCategory.name.split(' ')[0].toLowerCase()) || areas.length > 0;
      })
      .slice(0, 3)
      .map((adv) => ({
        id: adv.id,
        name: adv.user?.full_name || 'Registered Advocate',
        city: adv.city,
        state: adv.state,
        experience_years: adv.experience_years,
        consultation_fee: adv.consultation_fee,
        practice_areas: adv.practice_areas,
      }));

    // Fetch matching laws from DB
    const dbLaws = primaryCategory.id
      ? await Law.findAll({
          where: { legal_category_id: primaryCategory.id, is_active: true },
          attributes: ['id', 'title', 'short_name', 'slug', 'year', 'status'],
          limit: 5,
        })
      : [];

    // Fetch relevant sections by keyword if any
    const searchTokens = lower
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 4)
      .slice(0, 3);

    let relatedSections = [];
    if (searchTokens.length > 0) {
      relatedSections = await Section.findAll({
        where: {
          [Op.or]: searchTokens.map((tok) => ({
            [Op.or]: [
              { title: { [Op.like]: `%${tok}%` } },
              { layman_explanation: { [Op.like]: `%${tok}%` } },
            ],
          })),
        },
        include: [{ model: Law, as: 'law', attributes: ['id', 'short_name', 'slug'] }],
        attributes: ['id', 'section_number', 'title', 'layman_explanation'],
        limit: 4,
      });
    }

    // Fetch matching checklist if available
    const checklist = primaryCategory.id
      ? await LegalChecklistTemplate.findOne({
          where: { legal_category_id: primaryCategory.id, is_active: true },
        })
      : null;

    const ruleData = hasMatch
      ? best.rule
      : {
          laws: ['Code of Civil Procedure (CPC) 1908', 'Specific Relief Act 1963', 'Limitation Act 1963'],
          laymanSummary:
            'Based on your description, your matter appears to involve Civil / General Legal Remedies. A civil advocate can evaluate whether a formal Legal Notice, mediation, or civil suit is the right step.',
          planOfAction: [
            'Write down a chronological timeline of events with dates, names, and amounts involved.',
            'Gather all supporting agreements, receipts, messages, and notices.',
            'Consult an advocate to send a formal Legal Notice before approaching the appropriate court or tribunal.',
          ],
          documents: ['Written timeline of events', 'Agreements / receipts / messages', 'Government ID proof'],
        };

    const confidence = hasMatch
      ? Math.min(98, 62 + best.score * 5)
      : 55;

    return {
      query: text,
      classification: {
        primary_category: primaryCategory,
        secondary_categories: secondaryCategories,
        confidence_percent: confidence,
        matched_signals: hasMatch ? best.matchedTerms : [],
      },
      layman_explanation: ruleData.laymanSummary,
      applicable_laws: dbLaws.length > 0 ? dbLaws.map((l) => ({ id: l.id, title: l.title, short_name: l.short_name, status: l.status })) : ruleData.laws.map((t) => ({ title: t })),
      related_sections: relatedSections,
      plan_of_action: checklist?.steps?.length ? checklist.steps.map((s) => `${s.title}: ${s.detail}`) : ruleData.planOfAction,
      required_documents: checklist?.required_documents?.length ? checklist.required_documents : ruleData.documents,
      recommended_advocates: matchingAdvocates,
      disclaimer:
        'This AI-assisted legal classification and layman guide is for general legal awareness under Indian law and does not constitute formal legal advice.',
    };
  }

  /**
   * Conversational Layman Legal Chatbot endpoint.
   * Uses OpenAI ChatGPT / Google Gemini when configured, enriched with live Web lookup
   * (DuckDuckGo & Wikipedia) and local Indian legal classification.
   */
  async chat(message = '') {
    const [analysis, webResult] = await Promise.all([
      this.classifyIssue(message),
      searchWebContext(message),
    ]);

    const catName = analysis.classification.primary_category.name;
    const secondary = analysis.classification.secondary_categories.map((c) => c.name);
    const lawsText = (analysis.applicable_laws || [])
      .map((l) => l.short_name || l.title)
      .filter(Boolean)
      .join(', ');

    const systemPrompt = `You are LegalGuruji AI, a helpful Indian legal assistant. Answer the user's question clearly in plain English using Indian law (including BNS/BNSS/BSA 2023 where relevant), the provided legal classification, and any live web context. Be accurate, structured, and concise. End with a one-line note that this is general legal information, not formal legal advice.`;

    const userPrompt = [
      `USER QUESTION: ${message}`,
      `PRIMARY LEGAL CATEGORY: ${catName} (${analysis.classification.confidence_percent}% match)`,
      lawsText ? `APPLICABLE LAWS: ${lawsText}` : '',
      `LOCAL SUMMARY: ${analysis.layman_explanation}`,
      webResult.summary ? `LIVE WEB CONTEXT:\n${webResult.summary}` : '',
    ]
      .filter(Boolean)
      .join('\n\n');

    const llmResult = await generateWithConfiguredLLM(systemPrompt, userPrompt);

    if (llmResult?.text) {
      return {
        reply: llmResult.text,
        provider: llmResult.provider,
        web_sources: webResult.sources,
        analysis,
      };
    }

    const replyParts = [
      `Based on what you shared, your issue primarily falls under **${catName}** (${analysis.classification.confidence_percent}% match)${
        secondary.length ? `, with overlap in **${secondary.join(', ')}**` : ''
      }.`,
      '',
      `**What the Law Says (in Simple Words):**\n${analysis.layman_explanation}`,
      '',
      `**Recommended Plan of Action:**\n${analysis.plan_of_action.map((step, i) => `${i + 1}. ${step}`).join('\n')}`,
      '',
      `**Key Documents to Keep Ready:** ${analysis.required_documents.join(', ')}.`,
    ];

    if (webResult.summary) {
      replyParts.push('', `**Live Web Knowledge Lookup:**\n${webResult.summary}`);
    }

    if (webResult.sources.length > 0) {
      replyParts.push(
        '',
        `**Web References:**\n${webResult.sources.map((s) => `• ${s.title}: ${s.url}`).join('\n')}`
      );
    }

    return {
      reply: replyParts.join('\n'),
      provider: webResult.summary ? 'web+local' : 'local',
      web_sources: webResult.sources,
      analysis,
    };
  }
}

module.exports = new LegalAssistantService();
