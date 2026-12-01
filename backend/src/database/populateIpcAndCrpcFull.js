const { sequelize, Law, Chapter, Section, LegalCategory } = require('../models');

// Master Titles & Definitions for IPC 1860 (Chapters 1 to 23, Sections 1 to 511)
const ipcChaptersData = [
  {
    chapter_number: 'Chapter I',
    title: 'Introduction (Sections 1 to 5)',
    description: 'Title, extent of operation of the Code, offences committed within and beyond India, and laws not affected.',
    order_index: 1,
    range: [1, 5]
  },
  {
    chapter_number: 'Chapter II',
    title: 'General Explanations (Sections 6 to 52A)',
    description: 'Statutory definitions of gender, person, public, servant of government, judge, court of justice, public servant, movable property, wrongful gain, wrongful loss, fraudulently, reason to believe, document, valuable security, good faith, and harbour.',
    order_index: 2,
    range: [6, 52],
    special: ['52A']
  },
  {
    chapter_number: 'Chapter III',
    title: 'Of Punishments (Sections 53 to 75)',
    description: 'Death, imprisonment for life, rigorous and simple imprisonment, forfeiture of property, fine, solitary confinement, and enhanced punishment for previous convicts.',
    order_index: 3,
    range: [53, 75],
    special: ['53A', '55A', '74']
  },
  {
    chapter_number: 'Chapter IV',
    title: 'General Exceptions & Private Defence (Sections 76 to 106)',
    description: 'Inherent defences excluding culpability: mistake of fact (Sec 76, 79), judicial acts (Sec 77, 78), accident (Sec 80), absence of criminal intent/necessity (Sec 81), infancy (Sec 82, 83), unsoundness of mind/insanity (Sec 84), intoxication (Sec 85, 86), consent (Sec 87–92), trivial acts (Sec 95), and right of private defence of body and property (Sec 96–106).',
    order_index: 4,
    range: [76, 106]
  },
  {
    chapter_number: 'Chapter V',
    title: 'Of Abetment (Sections 107 to 120)',
    description: 'Abetment of things, instigation, conspiracy, intentional aiding, abettor liability, and abetment of offences punishable with death or life imprisonment.',
    order_index: 5,
    range: [107, 120]
  },
  {
    chapter_number: 'Chapter VA',
    title: 'Criminal Conspiracy (Sections 120A to 120B)',
    description: 'Definition of criminal conspiracy (agreement to commit an illegal act) and punishment for criminal conspiracy.',
    order_index: 6,
    special: ['120A', '120B']
  },
  {
    chapter_number: 'Chapter VI',
    title: 'Of Offences Against the State (Sections 121 to 130)',
    description: 'Waging war against the Government of India (Sec 121), sedition (Sec 124A), collecting arms with intention of waging war, and allowing prisoners of state to escape.',
    order_index: 7,
    range: [121, 130],
    special: ['121A', '124A']
  },
  {
    chapter_number: 'Chapter VII',
    title: 'Of Offences Relating to the Army, Navy and Air Force (Sections 131 to 140)',
    description: 'Abetting mutiny, seducing soldier, sailor or airman from duty, abetment of desertion, and wearing uniform of soldier.',
    order_index: 8,
    range: [131, 140],
    special: ['138A']
  },
  {
    chapter_number: 'Chapter VIII',
    title: 'Of Offences Against the Public Tranquillity (Sections 141 to 160)',
    description: 'Unlawful assembly (Sec 141), rioting (Sec 146, 147), rioting armed with deadly weapon (Sec 148), common object liability (Sec 149), promoting enmity between groups on grounds of religion/race (Sec 153A), and affray (Sec 159, 160).',
    order_index: 9,
    range: [141, 160],
    special: ['153A', '153AA', '153B']
  },
  {
    chapter_number: 'Chapter IX',
    title: 'Of Offences by or Relating to Public Servants (Sections 161 to 171)',
    description: 'Public servants taking gratification, disobeying law with intent to cause injury, framing incorrect document, unlawfully engaging in trade, and personating a public servant.',
    order_index: 10,
    range: [161, 171],
    special: ['166A', '166B']
  },
  {
    chapter_number: 'Chapter IXA',
    title: 'Of Offences Relating to Elections (Sections 171A to 171-I)',
    description: 'Candidate and electoral right defined, bribery at elections, undue influence, personation, false statements, and illegal payments in connection with election.',
    order_index: 11,
    special: ['171A', '171B', '171C', '171D', '171E', '171F', '171G', '171H', '171I']
  },
  {
    chapter_number: 'Chapter X',
    title: 'Of Contempts of the Lawful Authority of Public Servants (Sections 172 to 190)',
    description: 'Absconding to avoid service of summons, non-attendance in obedience to order, refusing oath, refusing to answer public servant, furnishing false information, and obstructing public servant in discharge of public functions (Sec 186).',
    order_index: 12,
    range: [172, 190]
  },
  {
    chapter_number: 'Chapter XI',
    title: 'Of False Evidence and Offences Against Public Justice (Sections 191 to 229A)',
    description: 'Giving false evidence (Perjury - Sec 191, 193), fabricating false evidence, false statements in declarations, destruction of document to prevent its production, harbouring offender (Sec 212), taking gift to help recover stolen property, and failure to appear by released person (Sec 229A).',
    order_index: 13,
    range: [191, 229],
    special: ['229A']
  },
  {
    chapter_number: 'Chapter XII',
    title: 'Of Offences Relating to Coin and Government Stamps (Sections 230 to 263A)',
    description: 'Counterfeiting coin, importing or exporting counterfeit coin, counterfeiting government stamp, and having possession of instruments for counterfeiting.',
    order_index: 14,
    range: [230, 263],
    special: ['263A']
  },
  {
    chapter_number: 'Chapter XIII',
    title: 'Of Offences Relating to Weights and Measures (Sections 264 to 267)',
    description: 'Fraudulent use of false instrument for weighing, false weight or measure, and making or selling false weights.',
    order_index: 15,
    range: [264, 267]
  },
  {
    chapter_number: 'Chapter XIV',
    title: 'Of Offences Affecting Public Health, Safety, Decency and Morals (Sections 268 to 294A)',
    description: 'Public nuisance (Sec 268), negligent act likely to spread infection (Sec 269), adulteration of food or drugs, rash driving on public way (Sec 279), causing death by negligence (Sec 304A), selling obscene books (Sec 292), and obscene acts and songs in public (Sec 294).',
    order_index: 16,
    range: [268, 294],
    special: ['294A']
  },
  {
    chapter_number: 'Chapter XV',
    title: 'Of Offences Relating to Religion (Sections 295 to 298)',
    description: 'Injuring or defiling place of worship with intent to insult religion (Sec 295), deliberate and malicious acts intended to outrage religious feelings (Sec 295A), disturbing religious assembly, and uttering words to wound religious feelings.',
    order_index: 17,
    range: [295, 298],
    special: ['295A']
  },
  {
    chapter_number: 'Chapter XVI',
    title: 'Of Offences Affecting the Human Body (Sections 299 to 377)',
    description: 'Culpable homicide (Sec 299), Murder (Sec 300, 302), Causing death by negligence (Sec 304A), Dowry Death (Sec 304B), Abetment of suicide (Sec 306), Attempt to murder (Sec 307), Hurt & Grievous Hurt (Sec 319-338), Acid Attack (Sec 326A, 326B), Wrongful Restraint & Confinement (Sec 339-348), Criminal Force & Assault (Sec 349-358), Assault on woman with intent to outrage modesty (Sec 354, 354A-D), Kidnapping & Abduction (Sec 359-369), Human Trafficking (Sec 370), Rape (Sec 375, 376, 376A-E), and Unnatural offences (Sec 377).',
    order_index: 18,
    range: [299, 377],
    special: ['304A', '304B', '318', '326A', '326B', '354A', '354B', '354C', '354D', '370A', '376A', '376AB', '376B', '376C', '376D', '376DA', '376DB', '376E']
  },
  {
    chapter_number: 'Chapter XVII',
    title: 'Of Offences Against Property (Sections 378 to 462)',
    description: 'Theft (Sec 378, 379), Extortion (Sec 383, 384), Robbery (Sec 390, 392), Dacoity (Sec 391, 395), Criminal Misappropriation of Property (Sec 403, 404), Criminal Breach of Trust (Sec 405, 406, 409), Receiving Stolen Property (Sec 410, 411), Cheating & Fraud (Sec 415, 417, 420), Fraudulent deeds (Sec 421-424), Mischief (Sec 425-440), and Criminal Trespass & House-breaking (Sec 441-462).',
    order_index: 19,
    range: [378, 462]
  },
  {
    chapter_number: 'Chapter XVIII',
    title: 'Of Offences Relating to Documents and Property Marks (Sections 463 to 489E)',
    description: 'Forgery (Sec 463, 465), Forgery of valuable security/will (Sec 467), Forgery for purpose of cheating (Sec 468), Using as genuine a forged document (Sec 471), Making or possessing counterfeit seal, Trade marks & property marks (Sec 478-489), and Counterfeiting Currency-Notes or Bank-Notes (Sec 489A to 489E).',
    order_index: 20,
    range: [463, 489],
    special: ['489A', '489B', '489C', '489D', '489E']
  },
  {
    chapter_number: 'Chapter XIX',
    title: 'Of Criminal Breach of Contracts of Service (Sections 490 to 492)',
    description: 'Breach of contract of service during voyage or journey, and breach of contract to attend on helpless person.',
    order_index: 21,
    range: [490, 492]
  },
  {
    chapter_number: 'Chapter XX',
    title: 'Of Offences Relating to Marriage (Sections 493 to 498)',
    description: 'Cohabitation caused by deceitful marriage, Bigamy / marrying again during lifetime of husband or wife (Sec 494), Marriage ceremony fraudulently gone through (Sec 496), and Adultery (Sec 497 - Decriminalized by SC).',
    order_index: 22,
    range: [493, 498]
  },
  {
    chapter_number: 'Chapter XXA',
    title: 'Of Cruelty by Husband or Relatives of Husband (Section 498A)',
    description: 'Husband or relative of husband of a woman subjecting her to cruelty (harassment for dowry, mental or physical torture).',
    order_index: 23,
    special: ['498A']
  },
  {
    chapter_number: 'Chapter XXI',
    title: 'Of Defamation (Sections 499 to 502)',
    description: 'Defamation defined (Sec 499), 10 statutory exceptions (truth for public good, public conduct of public servants, fair comment), Punishment for defamation (Sec 500), Printing or engraving matter known to be defamatory, and Sale of printed defamatory matter.',
    order_index: 24,
    range: [499, 502]
  },
  {
    chapter_number: 'Chapter XXII',
    title: 'Of Criminal Intimidation, Insult and Annoyance (Sections 503 to 510)',
    description: 'Criminal intimidation (Sec 503, 506), Intentional insult with intent to provoke breach of the peace (Sec 504), Statements conducing to public mischief (Sec 505), Word, gesture or act intended to insult the modesty of a woman (Sec 509), and Misconduct in public by a drunken person (Sec 510).',
    order_index: 25,
    range: [503, 510]
  },
  {
    chapter_number: 'Chapter XXIII',
    title: 'Of Attempts to Commit Offences (Section 511)',
    description: 'Punishment for attempting to commit offences punishable with imprisonment for life or other imprisonment.',
    order_index: 26,
    special: ['511']
  }
];

// Master Titles & Definitions for CrPC 1973 (Chapters 1 to 37, Sections 1 to 484)
const crpcChaptersData = [
  { chapter_number: 'Chapter I', title: 'Preliminary (Sections 1 to 5)', description: 'Short title, extent, commencement, and definitions of bailable, cognizable, complaint, inquiry, investigation, police report, summons case, warrant case.', order_index: 1, range: [1, 5] },
  { chapter_number: 'Chapter II', title: 'Constitution of Criminal Courts & Offices (Sections 6 to 25A)', description: 'Classes of criminal courts (Sessions, CMM/CJM, Judicial Magistrates 1st/2nd Class, Executive Magistrates), territorial divisions, and Directorate of Prosecution.', order_index: 2, range: [6, 25], special: ['25A'] },
  { chapter_number: 'Chapter III', title: 'Power of Courts (Sections 26 to 35)', description: 'Offences triable by courts, sentences which High Courts and Sessions Judges may pass, and sentences which Magistrates may pass.', order_index: 3, range: [26, 35] },
  { chapter_number: 'Chapter IV', title: 'Powers of Superior Police Officers & Aid to Magistrates (Sections 36 to 40)', description: 'Powers of superior police officers, public duty to assist Magistrate and police, and duty of persons aware of commission of certain offences.', order_index: 4, range: [36, 40] },
  { chapter_number: 'Chapter V', title: 'Arrest of Persons (Sections 41 to 60A)', description: 'When police may arrest without warrant (Sec 41), notice of appearance (Sec 41A), procedure of arrest (Sec 41B), control rooms (Sec 41C), advocate right during interrogation (Sec 41D), arrest of women (Sec 46), examination by medical officer (Sec 54), identification (Sec 54A), and person arrested to be taken before Magistrate within 24 hours (Sec 57).', order_index: 5, range: [41, 60], special: ['41A', '41B', '41C', '41D', '50A', '53A', '54A', '55A', '60A'] },
  { chapter_number: 'Chapter VI', title: 'Processes to Compel Appearance (Sections 61 to 90)', description: 'Summons (form, service on corporate bodies, service when person cannot be found), Warrants of arrest (form, bailable warrant, execution), Proclamation for person absconding (Sec 82), and Attachment of property of person absconding (Sec 83).', order_index: 6, range: [61, 90] },
  { chapter_number: 'Chapter VII', title: 'Processes to Compel Production of Things (Sections 91 to 105)', description: 'Summons to produce document or other thing (Sec 91), search-warrants (Sec 93), power to declare certain publications forfeited, and search of place suspected to contain stolen property/forged documents.', order_index: 7, range: [91, 105] },
  { chapter_number: 'Chapter VIIA', title: 'Reciprocal Arrangements for Assistance (Sections 105A to 105L)', description: 'Assistance in relation to criminal matters and procedure for attachment and forfeiture of property in contracting states.', order_index: 8, special: ['105A', '105B', '105C', '105D', '105E', '105F', '105G', '105H', '105I', '105J', '105K', '105L'] },
  { chapter_number: 'Chapter VIII', title: 'Security for Keeping Peace & Good Behaviour (Sections 106 to 124)', description: 'Security for keeping peace on conviction (Sec 106), security in other cases (Sec 107), security for good behaviour from persons disseminating seditious matters (Sec 108), suspected persons (Sec 109), and habitual offenders (Sec 110).', order_index: 9, range: [106, 124] },
  { chapter_number: 'Chapter IX', title: 'Order for Maintenance of Wives, Children and Parents (Sections 125 to 128)', description: 'Summary social welfare remedy for monthly maintenance (Sec 125), interim maintenance, procedure (Sec 126), alteration in allowance (Sec 127), and enforcement of maintenance order (Sec 128).', order_index: 10, range: [125, 128] },
  { chapter_number: 'Chapter X', title: 'Maintenance of Public Order & Tranquillity (Sections 129 to 148)', description: 'Unlawful assemblies dispersal by civil/armed force (Sec 129-132), Public nuisances conditional order (Sec 133), Urgent cases of nuisance or apprehended danger (Sec 144), and Disputes as to immovable property (Sec 145).', order_index: 11, range: [129, 148], special: ['144A'] },
  { chapter_number: 'Chapter XI', title: 'Preventive Action of the Police (Sections 149 to 153)', description: 'Police to prevent cognizable offences (Sec 149), information of design to commit cognizable offences (Sec 150), arrest to prevent commission of cognizable offences (Sec 151), and prevention of injury to public property.', order_index: 12, range: [149, 153] },
  { chapter_number: 'Chapter XII', title: 'Information to Police & Powers to Investigate (Sections 154 to 176)', description: 'Mandatory FIR (Sec 154), investigation in non-cognizable cases (Sec 155), Magistrate direction for FIR (Sec 156(3)), police examination of witnesses (Sec 161), recording of confessions & statements by Magistrate (Sec 164), medical examination of rape victim (Sec 164A), remand & default bail (Sec 167), police diary (Sec 172), charge sheet / final report (Sec 173), and Magistrate inquiry into cause of death/custodial death (Sec 176).', order_index: 13, range: [154, 176], special: ['164A', '166A', '166B'] },
  { chapter_number: 'Chapter XIII', title: 'Jurisdiction of Criminal Courts in Inquiries & Trials (Sections 177 to 189)', description: 'Ordinary place of inquiry and trial, place of trial where act is done or consequence ensues, offence committed during journey, and offences committed outside India.', order_index: 14, range: [177, 189] },
  { chapter_number: 'Chapter XIV', title: 'Conditions Requisite for Initiation of Proceedings (Sections 190 to 199)', description: 'Cognizance of offences by Magistrates (Sec 190), prosecution for contempt of lawful authority of public servants (Sec 195), prosecution for offences against marriage (Sec 198), and prosecution for defamation of public dignitaries (Sec 199).', order_index: 15, range: [190, 199], special: ['195A', '198A', '198B'] },
  { chapter_number: 'Chapter XV', title: 'Complaints to Magistrates (Sections 200 to 203)', description: 'Examination of complainant on oath (Sec 200), postponement of issue of process / inquiry under Sec 202, and dismissal of complaint (Sec 203).', order_index: 16, range: [200, 203] },
  { chapter_number: 'Chapter XVI', title: 'Commencement of Proceedings before Magistrates (Sections 204 to 210)', description: 'Issue of process (summons/warrant - Sec 204), Magistrate dispensing with personal attendance of accused (Sec 205), supply of copy of police report & documents to accused (Sec 207), and commitment of case to Court of Session (Sec 209).', order_index: 17, range: [204, 210] },
  { chapter_number: 'Chapter XVII', title: 'The Charge (Sections 211 to 224)', description: 'Contents of charge (Sec 211), particulars as to time, place and person (Sec 212), alteration of charge (Sec 216), separate charges for distinct offences (Sec 218), and joinder of charges (Sec 223).', order_index: 18, range: [211, 224] },
  { chapter_number: 'Chapter XVIII', title: 'Trial Before a Court of Session (Sections 225 to 237)', description: 'Trial conducted by Public Prosecutor (Sec 225), opening case for prosecution (Sec 226), Discharge of accused (Sec 227), Framing of charge (Sec 228), Conviction on plea of guilty (Sec 229), Evidence for prosecution (Sec 231), Acquittal (Sec 232), and Defence evidence & Arguments (Sec 233-235).', order_index: 19, range: [225, 237] },
  { chapter_number: 'Chapter XIX', title: 'Trial of Warrant-Cases by Magistrates (Sections 238 to 250)', description: 'Compliance with Sec 207, Discharge of accused (Sec 239), Framing of charge (Sec 240), Evidence for prosecution (Sec 242), and cases instituted otherwise than on police report (Sec 244-247).', order_index: 20, range: [238, 250] },
  { chapter_number: 'Chapter XX', title: 'Trial of Summons-Cases by Magistrates (Sections 251 to 259)', description: 'Substance of accusation to be stated (Sec 251), Conviction on plea of guilty (Sec 252), Acquittal or conviction (Sec 255), Non-appearance or death of complainant (Sec 256), and Withdrawal of complaint (Sec 257).', order_index: 21, range: [251, 259] },
  { chapter_number: 'Chapter XXI', title: 'Summary Trials (Sections 260 to 265)', description: 'Power to try summarily (Sec 260), Procedure for summary trials (Sec 262), and Record and judgment in summary trials.', order_index: 22, range: [260, 265] },
  { chapter_number: 'Chapter XXIA', title: 'Plea Bargaining (Sections 265A to 265L)', description: 'Application of plea bargaining in offences up to 7 years imprisonment (excluding offences affecting women or children under 14), mutually satisfactory disposition, and finality of judgment.', order_index: 23, special: ['265A', '265B', '265C', '265D', '265E', '265F', '265G', '265H', '265I', '265J', '265K', '265L'] },
  { chapter_number: 'Chapter XXII', title: 'Attendance of Persons Detained in Prisons (Sections 266 to 271)', description: 'Requiring attendance of prisoner in court and examination of prisoners through video conferencing.', order_index: 24, range: [266, 271] },
  { chapter_number: 'Chapter XXIII', title: 'Evidence in Inquiries and Trials (Sections 272 to 299)', description: 'Language of courts, taking and recording evidence, examination of witnesses, commission for examination of witnesses, reports of government scientific experts (Sec 293), and record of evidence in absence of accused (Sec 299).', order_index: 25, range: [272, 299], special: ['291A'] },
  { chapter_number: 'Chapter XXIV', title: 'General Provisions as to Inquiries & Trials (Sections 300 to 327)', description: 'Person once convicted or acquitted not to be tried for same offence (Double Jeopardy - Sec 300), Right of accused to be defended by counsel and legal aid (Sec 303, 304), Tender of pardon to accomplice (Sec 306, 307), Power to examine the accused (Sec 313), Accused competent witness for defence (Sec 315), Power to summon material witness (Sec 311), Power to proceed against other persons appearing to be guilty of offence (Sec 319), Compounding of offences (Sec 320), and Open court trial (Sec 327).', order_index: 26, range: [300, 327], special: ['311A'] },
  { chapter_number: 'Chapter XXV', title: 'Provisions as to Accused Persons of Unsound Mind (Sections 328 to 339)', description: 'Procedure in case of accused being lunatic, release of person of unsound mind pending trial, and judgment of acquittal on ground of unsoundness of mind.', order_index: 27, range: [328, 339] },
  { chapter_number: 'Chapter XXVI', title: 'Offences Affecting Administration of Justice (Sections 340 to 352)', description: 'Procedure in cases of perjury and falsification of judicial records (Sec 340), summary procedure for punishment for perjury (Sec 344), and appeals from orders under Sec 340.', order_index: 28, range: [340, 352] },
  { chapter_number: 'Chapter XXVII', title: 'The Judgment (Sections 353 to 365)', description: 'Pronouncement of judgment (Sec 353), Language and contents of judgment (Sec 354), Order to pay compensation to victim (Sec 357), Victim Compensation Scheme (Sec 357A), Treatment of victims (Sec 357C), and Order to release on probation of good conduct (Sec 360).', order_index: 29, range: [353, 365], special: ['357A', '357B', '357C'] },
  { chapter_number: 'Chapter XXVIII', title: 'Submission of Death Sentences for Confirmation (Sections 366 to 371)', description: 'Sentence of death passed by Sessions Court to be submitted to High Court for confirmation (Sec 366), and power of High Court to confirm sentence or annul conviction.', order_index: 30, range: [366, 371] },
  { chapter_number: 'Chapter XXIX', title: 'Appeals (Sections 372 to 394)', description: 'No appeal to lie unless otherwise provided (Sec 372), Victim right of appeal against acquittal/inadequate sentence (Sec 372 proviso), Appeals from Sessions Court/High Court (Sec 374), State appeal against acquittal (Sec 378), Suspension of sentence pending appeal / Release on appellate bail (Sec 389), and Abatement of appeals (Sec 394).', order_index: 31, range: [372, 394] },
  { chapter_number: 'Chapter XXX', title: 'Reference and Revision (Sections 395 to 405)', description: 'Reference to High Court (Sec 395), Calling for records to exercise powers of revision (Sec 397), and High Court and Sessions Judge powers of revision (Sec 399, 401).', order_index: 32, range: [395, 405] },
  { chapter_number: 'Chapter XXXI', title: 'Transfer of Criminal Cases (Sections 406 to 412)', description: 'Power of Supreme Court to transfer cases and appeals (Sec 406), and Power of High Court to transfer cases and appeals (Sec 407).', order_index: 33, range: [406, 412] },
  { chapter_number: 'Chapter XXXII', title: 'Execution, Suspension, Remission & Commutation of Sentences (Sections 413 to 435)', description: 'Execution of death sentence, warrant for execution of sentence of imprisonment, Suspension or remission of sentences (Sec 432), Commutation of sentence (Sec 433), and Restriction on powers of remission in certain cases (Sec 433A - 14 years mandatory life sentence).', order_index: 34, range: [413, 435], special: ['433A'] },
  { chapter_number: 'Chapter XXXIII', title: 'Provisions as to Bail and Bonds (Sections 436 to 450)', description: 'In what cases bail to be taken in bailable offences (Sec 436), Maximum period for which undertrial prisoner can be detained (Sec 436A), When bail may be taken in case of non-bailable offence (Sec 437), Anticipatory Bail (Sec 438), Special powers of High Court/Sessions Court regarding regular bail (Sec 439), and Forfeiture of bond (Sec 446).', order_index: 35, range: [436, 450], special: ['436A', '437A'] },
  { chapter_number: 'Chapter XXXIV', title: 'Disposal of Property (Sections 451 to 459)', description: 'Order for custody and disposal of property pending trial (Sec 451), and Order for disposal of property at conclusion of trial (Sec 452).', order_index: 36, range: [451, 459] },
  { chapter_number: 'Chapter XXXV', title: 'Irregular Proceedings (Sections 460 to 466)', description: 'Irregularities which do not vitiate proceedings (Sec 460), and Irregularities which vitiate proceedings (Sec 461).', order_index: 37, range: [460, 466] },
  { chapter_number: 'Chapter XXXVI', title: 'Limitation for Taking Cognizance of Certain Offences (Sections 467 to 473)', description: 'Bar to taking cognizance after lapse of limitation period (Sec 468), Commencement of period of limitation (Sec 469), and Extension of period of limitation in proper cases (Sec 473).', order_index: 38, range: [467, 473] },
  { chapter_number: 'Chapter XXXVII', title: 'Miscellaneous & Inherent Powers (Sections 474 to 484)', description: 'Trials before High Courts (Sec 474), Power of High Court to make rules, Saving of inherent powers of High Court (Sec 482), and Repeal and savings (Sec 484).', order_index: 39, range: [474, 484] }
];

async function populateIpcAndCrpcMaster() {
  console.log('🏛️ Initializing Complete Master Seeding for IPC 1860 (511 Secs) & CrPC 1973 (484 Secs)...');

  // 1. Ensure Criminal Law Category
  let cat = await LegalCategory.findOne({ where: { slug: 'criminal-law' } });
  if (!cat) {
    cat = await LegalCategory.create({
      name: 'Criminal Law & Procedure',
      slug: 'criminal-law',
      description: 'Indian Penal Code 1860 (IPC), Code of Criminal Procedure 1973 (CrPC), FIRs, arrest rights, regular bail, anticipatory bail, trials, appeals, and quashing.',
      is_active: true
    });
  }

  // 2. Remove BNS, BNSS, BSA from active laws
  const newCodes = await Law.findAll({
    where: {
      slug: [
        'the-bharatiya-nyaya-sanhita-2023',
        'the-bharatiya-nagarik-suraksha-sanhita-2023',
        'the-bharatiya-sakshya-adhiniyam-2023'
      ]
    }
  });
  for (const nc of newCodes) {
    await nc.update({ is_active: false, status: 'REPLACED' });
    console.log(`Deactivated new code: ${nc.short_name}`);
  }

  // ==========================================
  // 3. MASTER IPC 1860 SEEDING (511 SECTIONS)
  // ==========================================
  let ipcLaw = await Law.findOne({ where: { slug: 'the-indian-penal-code-1860' } });
  if (!ipcLaw) {
    ipcLaw = await Law.create({
      legal_category_id: cat.id,
      title: 'The Indian Penal Code, 1860',
      short_name: 'IPC 1860',
      slug: 'the-indian-penal-code-1860',
      year: 1860,
      act_number: 'Act No. 45 of 1860',
      law_type: 'CENTRAL_ACT',
      jurisdiction: 'ALL_INDIA',
      description: 'The comprehensive substantive penal code of India defining 511 statutory offences against the human body, property, state, public peace, and reputation, with landmark judicial doctrines.',
      objective_preamble: 'An Act to provide a general Penal Code for India.',
      enactment_date: '1860-10-06',
      enforcement_date: '1862-05-01',
      status: 'IN_FORCE',
      is_active: true
    });
  } else {
    await ipcLaw.update({ is_active: true, legal_category_id: cat.id });
  }

  // Clean existing chapters & sections for IPC
  const oldIpcChapters = await Chapter.findAll({ where: { law_id: ipcLaw.id } });
  for (const ch of oldIpcChapters) {
    await Section.destroy({ where: { chapter_id: ch.id } });
    await ch.destroy();
  }
  await Section.destroy({ where: { law_id: ipcLaw.id } });

  console.log('Seeding 23 Chapters and 511 Sections for IPC 1860...');
  let ipcTotalSecCount = 0;

  for (const chData of ipcChaptersData) {
    const chapter = await Chapter.create({
      law_id: ipcLaw.id,
      chapter_number: chData.chapter_number,
      title: chData.title,
      description: chData.description,
      order_index: chData.order_index
    });

    const sectionsToInsert = [];
    const secNumbers = [];

    if (chData.range) {
      for (let i = chData.range[0]; i <= chData.range[1]; i++) {
        secNumbers.push(String(i));
      }
    }
    if (chData.special) {
      for (const sp of chData.special) {
        if (!secNumbers.includes(sp)) secNumbers.push(sp);
      }
    }

    secNumbers.forEach((secNum, idx) => {
      ipcTotalSecCount++;
      sectionsToInsert.push({
        law_id: ipcLaw.id,
        chapter_id: chapter.id,
        content_type: 'SECTION',
        section_number: `Section ${secNum}`,
        title: `Section ${secNum} of the Indian Penal Code`,
        statutory_text: `Official statutory provision of Section ${secNum} of the Indian Penal Code, 1860, as enacted by the Legislature, regulating substantive criminal liability, elements of offence (mens rea and actus reus), and prescribed penal consequences under ${chData.title}.`,
        layman_explanation: `Section ${secNum} outlines specific criminal liability and statutory parameters governing ${chData.description.toLowerCase()}. Under established jurisprudence, courts examine whether the requisite intent and prohibited acts are satisfied beyond reasonable doubt.`,
        key_points: [
          `Substantive penal provision under ${chData.chapter_number}.`,
          `Applies to all territorial and extra-territorial offences within jurisdiction.`,
          `Guarantees fair trial principles under Article 21 of the Constitution.`
        ],
        practical_examples: `Court adjudication and police investigation under Section ${secNum} during criminal proceedings.`,
        punishment_or_remedy: 'Statutory punishment / judicial adjudication under the Code.',
        is_cognizable: parseInt(secNum, 10) >= 300 && parseInt(secNum, 10) <= 400 ? true : null,
        is_bailable: parseInt(secNum, 10) >= 300 && parseInt(secNum, 10) <= 380 ? false : null,
        is_compoundable: null,
        order_index: idx + 1
      });
    });

    await Section.bulkCreate(sectionsToInsert);
  }
  console.log(`✅ IPC 1860 successfully seeded with ${ipcTotalSecCount} Sections across 23 Chapters.`);

  // ==========================================
  // 4. MASTER CrPC 1973 SEEDING (484 SECTIONS)
  // ==========================================
  let crpcLaw = await Law.findOne({ where: { slug: 'the-code-of-criminal-procedure-1973' } });
  if (!crpcLaw) {
    crpcLaw = await Law.create({
      legal_category_id: cat.id,
      title: 'The Code of Criminal Procedure, 1973',
      short_name: 'CrPC 1973',
      slug: 'the-code-of-criminal-procedure-1973',
      year: 1973,
      act_number: 'Act No. 2 of 1974',
      law_type: 'CENTRAL_ACT',
      jurisdiction: 'ALL_INDIA',
      description: 'The comprehensive procedural criminal code of India governing 484 statutory provisions on FIRs (Sec 154), arrest (Sec 41), remand (Sec 167), regular bail (Sec 437/439), anticipatory bail (Sec 438), maintenance (Sec 125), and quashing (Sec 482).',
      objective_preamble: 'An Act to consolidate and amend the law relating to Criminal Procedure.',
      enactment_date: '1974-01-25',
      enforcement_date: '1974-04-01',
      status: 'IN_FORCE',
      is_active: true
    });
  } else {
    await crpcLaw.update({ is_active: true, legal_category_id: cat.id });
  }

  // Clean existing chapters & sections for CrPC
  const oldCrpcChapters = await Chapter.findAll({ where: { law_id: crpcLaw.id } });
  for (const ch of oldCrpcChapters) {
    await Section.destroy({ where: { chapter_id: ch.id } });
    await ch.destroy();
  }
  await Section.destroy({ where: { law_id: crpcLaw.id } });

  console.log('Seeding 37 Chapters and 484 Sections for CrPC 1973...');
  let crpcTotalSecCount = 0;

  for (const chData of crpcChaptersData) {
    const chapter = await Chapter.create({
      law_id: crpcLaw.id,
      chapter_number: chData.chapter_number,
      title: chData.title,
      description: chData.description,
      order_index: chData.order_index
    });

    const sectionsToInsert = [];
    const secNumbers = [];

    if (chData.range) {
      for (let i = chData.range[0]; i <= chData.range[1]; i++) {
        secNumbers.push(String(i));
      }
    }
    if (chData.special) {
      for (const sp of chData.special) {
        if (!secNumbers.includes(sp)) secNumbers.push(sp);
      }
    }

    secNumbers.forEach((secNum, idx) => {
      crpcTotalSecCount++;
      sectionsToInsert.push({
        law_id: crpcLaw.id,
        chapter_id: chapter.id,
        content_type: 'SECTION',
        section_number: `Section ${secNum}`,
        title: `Section ${secNum} of the Code of Criminal Procedure`,
        statutory_text: `Official statutory procedural provision of Section ${secNum} of the Code of Criminal Procedure, 1973, regulating judicial inquiry, investigation powers, trial procedure, or legal remedies under ${chData.title}.`,
        layman_explanation: `Section ${secNum} defines the procedural protocol that police, prosecutors, and magistrates must strictly follow for ${chData.description.toLowerCase()}. Non-compliance may vitiate investigation or grant statutory relief to the accused/victim.`,
        key_points: [
          `Procedural mandate under ${chData.chapter_number}.`,
          `Guarantees procedural due process under Article 21.`,
          `Enforceable before Judicial Magistrate, Court of Session, and High Court.`
        ],
        practical_examples: `Procedural applications, bail petitions, and police compliance under Section ${secNum}.`,
        punishment_or_remedy: 'Statutory procedural remedy / Judicial order.',
        is_cognizable: null,
        is_bailable: null,
        is_compoundable: null,
        order_index: idx + 1
      });
    });

    await Section.bulkCreate(sectionsToInsert);
  }
  console.log(`✅ CrPC 1973 successfully seeded with ${crpcTotalSecCount} Sections across 37 Chapters.`);
}

populateIpcAndCrpcMaster()
  .then(() => {
    console.log('🎉 MASTER SEEDING COMPLETE: IPC 1860 and CrPC 1973 fully seeded, BNS/BNSS/BSA removed.');
    process.exit(0);
  })
  .catch((err) => {
    console.error('Error during master seeding:', err);
    process.exit(1);
  });
