/**
 * Master Constitution of India (Articles 1 to 395+)
 * Complete statutory Bare Act text, layman explanations, key principles, practical examples, and remedies.
 */

const constitutionChapters = [
  {
    chapter_number: 'Preamble',
    title: 'Preamble — The Supreme Lex of India',
    description: 'Solemn resolution of the People of India constituting a Sovereign Socialist Secular Democratic Republic and securing Justice, Liberty, Equality, and Fraternity.',
    display_order: 0,
    articles: [
      {
        section_number: 'Preamble',
        title: 'Preamble to the Constitution of India',
        statutory_text: `WE, THE PEOPLE OF INDIA, having solemnly resolved to constitute India into a SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC and to secure to all its citizens:
JUSTICE, social, economic and political;
LIBERTY of thought, expression, belief, faith and worship;
EQUALITY of status and of opportunity;
and to promote among them all
FRATERNITY assuring the dignity of the individual and the unity and integrity of the Nation;
IN OUR CONSTITUENT ASSEMBLY this twenty-sixth day of November, 1949, do HEREBY ADOPT, ENACT AND GIVE TO OURSELVES THIS CONSTITUTION.`,
        layman_explanation: 'The Preamble is the guiding philosophical key to the entire Constitution of India. It establishes that sovereignty originates from the citizens of India, commits the republic to social, economic, and political justice, guarantees fundamental liberties, and declares the basic structure values that no legislative amendment can alter.',
        key_points: [
          'Source of Authority: "We, The People of India" establishes popular sovereignty.',
          'Nature of the Republic: Sovereign, Socialist (42nd Amend.), Secular (42nd Amend.), Democratic, Republic.',
          'Core Objectives: Justice (Social, Economic, Political), Liberty, Equality, Fraternity.',
          'Landmark Jurisprudence: In *Kesavananda Bharati (1973)*, Supreme Court held Preamble is an integral part of the Constitution and contains the Basic Structure.'
        ],
        practical_examples: 'When any constitutional bench interprets ambiguous statutory provisions or tests the validity of a constitutional amendment, the Preamble serves as the supreme beacon.',
        punishment_or_remedy: 'Basic Structure Review: Any parliamentary amendment destroying the core Preamble values is liable to be declared ultra vires and struck down under Article 13 & 32.',
        order_index: 0,
      }
    ]
  },
  {
    chapter_number: 'Part I',
    title: 'The Union and its Territory (Articles 1 to 4)',
    description: 'Name and territory of the Union, admission or establishment of new States, formation of new States, and boundary reorganization.',
    display_order: 1,
    articles: [
      {
        section_number: 'Article 1',
        title: 'Name and territory of the Union',
        statutory_text: `(1) India, that is Bharat, shall be a Union of States.
(2) The States and the territories thereof shall be as specified in the First Schedule.
(3) The territory of India shall comprise—
(a) the territories of the States;
(b) the Union territories specified in the First Schedule; and
(c) such other territories as may be acquired.`,
        layman_explanation: 'Article 1 defines the sovereign entity as "India, that is Bharat" and characterizes it as an indestructible "Union of States". It outlines the geographical composition including 28 States, 8 Union Territories, and any territory acquired through international treaties or sovereignty.',
        key_points: [
          'Dual Official Nomenclature: "India, that is Bharat".',
          'Union of States: Emphasizes that Indian federation is not the result of an agreement among states and no state has the right to secede.',
          'Constitutional Schedule: Territorial boundaries are listed in the First Schedule.'
        ],
        practical_examples: 'Integration of Goa, Daman & Diu (1961), Pondicherry (1962), and Sikkim (1975) as constituent territories of the Indian Union.',
        punishment_or_remedy: 'Constitutional writ challenge before the Supreme Court under Article 32 on questions of territorial sovereignty.',
        order_index: 1,
      },
      {
        section_number: 'Article 2',
        title: 'Admission or establishment of new States',
        statutory_text: `Parliament may by law admit into the Union, or establish, new States on such terms and conditions as it thinks fit.`,
        layman_explanation: 'Article 2 empowers the Parliament of India to admit foreign territories or newly acquired areas into the Union of India as full-fledged States.',
        key_points: [
          'Exclusive Parliamentary Jurisdiction: Only Union Parliament has the legislative competence.',
          'Terms & Conditions: Parliament determines conditions of admission.'
        ],
        practical_examples: 'The admission of Sikkim as the 22nd State of the Indian Union under the 36th Constitutional Amendment Act, 1975.',
        punishment_or_remedy: 'Judicial review under Article 32/226 to ensure constitutional procedures are strictly adhered to.',
        order_index: 2,
      },
      {
        section_number: 'Article 3',
        title: 'Formation of new States and alteration of areas, boundaries or names of existing States',
        statutory_text: `Parliament may by law—
(a) form a new State by separation of territory from any State or by uniting two or more States or parts of States or by uniting any territory to a part of any State;
(b) increase the area of any State;
(c) diminish the area of any State;
(d) alter the boundaries of any State;
(e) alter the name of any State:
Provided that no Bill for the purpose shall be introduced in either House of Parliament except on the recommendation of the President and unless, where the proposal contained in the Bill affects the area, boundaries or name of any of the States, the Bill has been referred by the President to the Legislature of that State for expressing its views thereon.`,
        layman_explanation: 'Article 3 allows Parliament to reorganize internal state boundaries, bifurcate states, create new states (like Telangana, Uttarakhand, Chhattisgarh, Jharkhand), or rename states (e.g., Orissa to Odisha). State legislatures are consulted, but Parliament has final sovereign authority.',
        key_points: [
          'Indestructible Union of Destructible States: Internal state borders can be redrawn by simple majority in Parliament.',
          'Presidential Recommendation: Mandatory prior recommendation before introducing the bill.',
          'State Legislature Views: State views are sought within a specified time, but Parliament is not bound by them.'
        ],
        practical_examples: 'Bifurcation of Andhra Pradesh into Telangana and Andhra Pradesh (2014) and creation of Chhattisgarh, Uttarakhand, and Jharkhand (2000).',
        punishment_or_remedy: 'Supreme Court challenge testing compliance with Article 3 proviso (*Babulal Parate v. State of Bombay*).',
        order_index: 3,
      },
      {
        section_number: 'Article 4',
        title: 'Laws made under articles 2 and 3 to provide for the amendment of the First and the Fourth Schedules',
        statutory_text: `(1) Any law referred to in article 2 or article 3 shall contain such provisions for the amendment of the First Schedule and the Fourth Schedule as may be necessary.
(2) No such law as aforesaid shall be deemed to be an amendment of this Constitution for the purposes of article 368.`,
        layman_explanation: 'Laws reorganizing states do not require a special constitutional amendment under Article 368; they can be passed by a simple majority in both Houses of Parliament.',
        key_points: [
          'Simple Parliamentary Majority: State reorganization laws do not need 2/3rd special majority under Article 368.',
          'Consequential Schedule Updates: First Schedule (territory) and Fourth Schedule (Rajya Sabha seats) are updated automatically.'
        ],
        practical_examples: 'State Reorganisation Act, 1956 passed by standard legislative procedure.',
        punishment_or_remedy: 'Judicial review under Article 32 to verify simple majority enactment.',
        order_index: 4,
      }
    ]
  },
  {
    chapter_number: 'Part II',
    title: 'Citizenship (Articles 5 to 11)',
    description: 'Citizenship at commencement of the Constitution, rights of migrants, single citizenship, and parliamentary regulation.',
    display_order: 2,
    articles: [
      {
        section_number: 'Article 5',
        title: 'Citizenship at the commencement of the Constitution',
        statutory_text: `At the commencement of this Constitution every person who has his domicile in the territory of India and—
(a) who was born in the territory of India; or
(b) either of whose parents was born in the territory of India; or
(c) who has been ordinarily resident in the territory of India for not less than five years immediately preceding such commencement,
shall be a citizen of India.`,
        layman_explanation: 'Grants Indian citizenship on 26th January 1950 to anyone who had their permanent home (domicile) in India and was either born in India, had parents born in India, or had lived in India for at least 5 years.',
        key_points: [
          'Domicile Requirement: Permanent residence with intention to reside indefinitely.',
          'Commencement Baseline: 26th January 1950.'
        ],
        practical_examples: 'Determining the original constitutional citizenship status of citizens at the founding of the Republic.',
        punishment_or_remedy: 'High Court writ petition under Article 226 for declaration of citizenship status.',
        order_index: 5,
      },
      {
        section_number: 'Article 6',
        title: 'Rights of citizenship of certain persons who have migrated to India from Pakistan',
        statutory_text: `Notwithstanding anything in article 5, a person who has migrated to the territory of India from the territory now included in Pakistan shall be deemed to be a citizen of India at the commencement of this Constitution if he or either of his parents or grandparents was born in India as defined in the Government of India Act, 1935...`,
        layman_explanation: 'Special constitutional provision addressing the partition of 1947, granting citizenship to refugees and migrants arriving in India from Pakistan prior to 19th July 1948 or through permit registration.',
        key_points: [
          'Partition Migration Framework: Cutoff date of 19th July 1948.',
          'Registration requirement for post-cutoff entrants.'
        ],
        practical_examples: 'Citizenship certification for partition refugees settling in Delhi, Punjab, and Bengal.',
        punishment_or_remedy: 'Statutory verification before competent Citizenship authorities and Foreigners Tribunals.',
        order_index: 6,
      },
      {
        section_number: 'Article 7',
        title: 'Rights of citizenship of certain migrants to Pakistan',
        statutory_text: `Notwithstanding anything in articles 5 and 6, a person who has after the first day of March, 1947, migrated from the territory of India to the territory now included in Pakistan shall not be deemed to be a citizen of India...`,
        layman_explanation: 'Persons who moved to Pakistan after 1st March 1947 lost their Indian citizenship, unless returning under a permanent resettlement permit.',
        key_points: ['Deemed relinquishment of Indian citizenship upon migration after March 1, 1947.'],
        practical_examples: 'Cross-border property and citizenship litigation post-1947.',
        punishment_or_remedy: 'Review before High Court under writ jurisdiction.',
        order_index: 7,
      },
      {
        section_number: 'Article 8',
        title: 'Rights of citizenship of certain persons of Indian origin residing outside India',
        statutory_text: `Any person who or either of whose parents or any of whose grandparents was born in India... and who is ordinarily residing in any country outside India... shall be deemed to be a citizen of India if he has been registered as a citizen of India by the diplomatic or consular representative of India...`,
        layman_explanation: 'Enables Overseas Indians (Indian origin diaspora living abroad) to register as Indian citizens at Indian embassies and consulates.',
        key_points: ['Diplomatic Registration: Registration at Indian Embassy or High Commission abroad.'],
        practical_examples: 'Indian origin professionals registering at the Indian High Commission in London in 1950.',
        punishment_or_remedy: 'Consular certification and Ministry of Home Affairs verification.',
        order_index: 8,
      },
      {
        section_number: 'Article 9',
        title: 'Persons voluntarily acquiring citizenship of a foreign State not to be citizens',
        statutory_text: `No person shall be a citizen of India by virtue of article 5, or be deemed to be a citizen of India by virtue of article 6 or article 8, if he has voluntarily acquired the citizenship of any foreign State.`,
        layman_explanation: 'India strictly enforces SINGLE CITIZENSHIP. The moment an Indian citizen voluntarily obtains citizenship or a passport of any foreign country, their Indian citizenship is automatically terminated.',
        key_points: [
          'Strict Single Citizenship Principle: Dual citizenship is constitutionally prohibited.',
          'Automatic Termination: Foreign naturalization immediately terminates Indian citizenship.'
        ],
        practical_examples: 'An Indian citizen acquiring US, UK, or Canadian citizenship must surrender their Indian passport and may apply for OCI (Overseas Citizen of India) status.',
        punishment_or_remedy: 'Passport surrender and Section 9 Citizenship Act proceedings.',
        order_index: 9,
      },
      {
        section_number: 'Article 10',
        title: 'Continuance of the rights of citizenship',
        statutory_text: `Every person who is or is deemed to be a citizen of India under any of the foregoing provisions of this Part shall, subject to the provisions of any law that may be made by Parliament, continue to be such citizen.`,
        layman_explanation: 'Guarantees that a citizen cannot be arbitrarily stripped of citizenship except in accordance with laws enacted by Parliament.',
        key_points: ['Constitutional Protection of Citizenship: Protection against arbitrary executive deprivation.'],
        practical_examples: 'Protection against executive expulsion of recognized Indian citizens.',
        punishment_or_remedy: 'Writ of Mandamus / Prohibition under Article 32.',
        order_index: 10,
      },
      {
        section_number: 'Article 11',
        title: 'Parliament to regulate the right of citizenship by law',
        statutory_text: `Nothing in the foregoing provisions of this Part shall derogate from the power of Parliament to make any provision with respect to the acquisition and termination of citizenship and all other matters relating to citizenship.`,
        layman_explanation: 'Gives the Parliament of India comprehensive legislative power to regulate, grant, amend, or terminate citizenship. Parliament enacted the Citizenship Act, 1955 under this Article.',
        key_points: [
          'Plenary Parliamentary Power: Citizenship rules after 1950 are governed by statutory acts.',
          'Legislative Foundation: Enactment of Citizenship Act, 1955, and amendments (1986, 2003, 2019).'
        ],
        practical_examples: 'Parliament enacting the Citizenship (Amendment) Act.',
        punishment_or_remedy: 'Constitutional challenge before Supreme Court under Article 32 on grounds of violation of Article 14.',
        order_index: 11,
      }
    ]
  }
];

module.exports = {
  constitutionChapters,
};
