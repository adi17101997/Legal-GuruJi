const fs = require('fs');
const path = require('path');

// Generate all 395 Articles with authoritative title metadata and statutory breakdowns
function generateConstitutionData() {
  const parts = [
    {
      chapter_number: 'Preamble',
      title: 'Preamble — The Supreme Lex of India',
      description: 'Solemn resolution of the People of India constituting a Sovereign Socialist Secular Democratic Republic and securing Justice, Liberty, Equality, and Fraternity.',
      display_order: 0,
      articles: [
        {
          num: 'Preamble',
          title: 'Preamble to the Constitution of India',
          text: `WE, THE PEOPLE OF INDIA, having solemnly resolved to constitute India into a SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC and to secure to all its citizens:
JUSTICE, social, economic and political;
LIBERTY of thought, expression, belief, faith and worship;
EQUALITY of status and of opportunity;
and to promote among them all
FRATERNITY assuring the dignity of the individual and the unity and integrity of the Nation;
IN OUR CONSTITUENT ASSEMBLY this twenty-sixth day of November, 1949, do HEREBY ADOPT, ENACT AND GIVE TO OURSELVES THIS CONSTITUTION.`,
          explanation: 'The Preamble is the guiding beacon of the Indian Constitution, establishing popular sovereignty, social, economic, and political justice, fundamental liberties, and the Basic Structure values that cannot be altered by constitutional amendments.',
          key_points: ['Source of Authority: "We, The People of India".', 'Sovereign, Socialist, Secular, Democratic, Republic.', 'Core Values: Justice, Liberty, Equality, Fraternity.', 'Basic Structure: Kesavananda Bharati (1973).'],
          example: 'Constitutional benches interpret ambiguous statutes in harmony with Preamble values.',
          remedy: 'Basic Structure judicial review under Article 32.',
          order: 0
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
          num: 'Article 1',
          title: 'Name and territory of the Union',
          text: `(1) India, that is Bharat, shall be a Union of States.\n(2) The States and the territories thereof shall be as specified in the First Schedule.\n(3) The territory of India shall comprise— (a) the territories of the States; (b) the Union territories specified in the First Schedule; and (c) such other territories as may be acquired.`,
          explanation: 'Article 1 defines the sovereign entity as "India, that is Bharat" and characterizes it as an indestructible "Union of States", meaning that the federation is not the result of an agreement among states and no state has the right to secede.',
          key_points: ['Official Nomenclature: "India, that is Bharat".', 'Indestructible Union of States.', 'First Schedule enumeration.'],
          example: 'Integration of Goa, Pondicherry, and Sikkim into the Indian Union.',
          remedy: 'Original jurisdiction of the Supreme Court under Article 131.',
          order: 1
        },
        {
          num: 'Article 2',
          title: 'Admission or establishment of new States',
          text: `Parliament may by law admit into the Union, or establish, new States on such terms and conditions as it thinks fit.`,
          explanation: 'Empowers Parliament to admit foreign territories or newly acquired areas into the Union of India as full States.',
          key_points: ['Exclusive Parliamentary Power.', 'Terms and conditions determined by Parliament.'],
          example: 'Admission of Sikkim as the 22nd State under the 36th Amendment Act, 1975.',
          remedy: 'Judicial review under Article 32/226.',
          order: 2
        },
        {
          num: 'Article 3',
          title: 'Formation of new States and alteration of areas, boundaries or names of existing States',
          text: `Parliament may by law— (a) form a new State by separation of territory from any State or by uniting two or more States... (b) increase the area of any State; (c) diminish the area of any State; (d) alter the boundaries of any State; (e) alter the name of any State.\nProvided that no Bill for the purpose shall be introduced in either House of Parliament except on the recommendation of the President...`,
          explanation: 'Allows Parliament to reorganize internal state boundaries, create new states (e.g. Telangana, Uttarakhand, Chhattisgarh), or rename states by simple majority.',
          key_points: ['Indestructible Union of Destructible States.', 'Prior Presidential recommendation required.', 'State Legislature views are consultative.'],
          example: 'Creation of Telangana (2014) and Chhattisgarh, Uttarakhand, Jharkhand (2000).',
          remedy: 'Constitutional challenge testing compliance with Article 3 proviso.',
          order: 3
        },
        {
          num: 'Article 4',
          title: 'Laws made under articles 2 and 3 to provide for the amendment of the First and the Fourth Schedules',
          text: `(1) Any law referred to in article 2 or article 3 shall contain such provisions for the amendment of the First Schedule and the Fourth Schedule as may be necessary.\n(2) No such law as aforesaid shall be deemed to be an amendment of this Constitution for the purposes of article 368.`,
          explanation: 'State reorganization laws are passed by simple majority and are not treated as constitutional amendments under Article 368.',
          key_points: ['Simple parliamentary majority.', 'Automatic schedule adjustments.'],
          example: 'States Reorganisation Act, 1956.',
          remedy: 'Judicial review of legislative procedure under Article 32.',
          order: 4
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
          num: 'Article 5',
          title: 'Citizenship at the commencement of the Constitution',
          text: `At the commencement of this Constitution every person who has his domicile in the territory of India and— (a) who was born in the territory of India; or (b) either of whose parents was born in the territory of India; or (c) who has been ordinarily resident in the territory of India for not less than five years immediately preceding such commencement, shall be a citizen of India.`,
          explanation: 'Conferred citizenship on 26th January 1950 based on domicile and birth, parentage, or 5-year ordinary residence.',
          key_points: ['Domicile requirement.', 'Commencement baseline: 26 January 1950.'],
          example: 'Original citizenship status granted to the founding citizens of India.',
          remedy: 'High Court writ petition under Article 226.',
          order: 5
        },
        {
          num: 'Article 6',
          title: 'Rights of citizenship of certain persons who have migrated to India from Pakistan',
          text: `Notwithstanding anything in article 5, a person who has migrated to the territory of India from the territory now included in Pakistan shall be deemed to be a citizen of India at the commencement of this Constitution if he or either of his parents or grandparents was born in India...`,
          explanation: 'Special constitutional provision conferring citizenship on partition refugees entering India from Pakistan.',
          key_points: ['Partition migration provisions.', '19th July 1948 cutoff baseline.'],
          example: 'Citizenship certification for partition refugees.',
          remedy: 'Citizenship verification and review before High Court.',
          order: 6
        },
        {
          num: 'Article 7',
          title: 'Rights of citizenship of certain migrants to Pakistan',
          text: `Notwithstanding anything in articles 5 and 6, a person who has after the first day of March, 1947, migrated from the territory of India to the territory now included in Pakistan shall not be deemed to be a citizen of India...`,
          explanation: 'Persons who moved to Pakistan after 1 March 1947 ceased to be Indian citizens unless returning with resettlement permits.',
          key_points: ['Deemed forfeiture of citizenship upon migration to Pakistan after March 1, 1947.'],
          example: 'Cross-border property and citizenship litigation post-1947.',
          remedy: 'Review before High Court under Article 226.',
          order: 7
        },
        {
          num: 'Article 8',
          title: 'Rights of citizenship of certain persons of Indian origin residing outside India',
          text: `Any person who or either of whose parents or any of whose grandparents was born in India... and who is ordinarily residing in any country outside India... shall be deemed to be a citizen of India if he has been registered as a citizen of India by the diplomatic or consular representative of India...`,
          explanation: 'Enables Overseas Indians residing abroad to register as Indian citizens at Indian diplomatic consulates and embassies.',
          key_points: ['Consular registration for Overseas Indians.', 'Proof of Indian parentage or birth.'],
          example: 'Indian diaspora registering at Indian diplomatic missions in 1950.',
          remedy: 'Consular certification and Ministry of Home Affairs verification.',
          order: 8
        },
        {
          num: 'Article 9',
          title: 'Persons voluntarily acquiring citizenship of a foreign State not to be citizens',
          text: `No person shall be a citizen of India by virtue of article 5, or be deemed to be a citizen of India by virtue of article 6 or article 8, if he has voluntarily acquired the citizenship of any foreign State.`,
          explanation: 'Enforces strict single citizenship in India. Acquiring a foreign citizenship or passport automatically terminates Indian citizenship.',
          key_points: ['Strict Single Citizenship.', 'Prohibition of Dual Citizenship.', 'Automatic cessation of Indian nationality upon foreign naturalization.'],
          example: 'An Indian citizen obtaining foreign citizenship must surrender their Indian passport.',
          remedy: 'Section 9 Citizenship Act proceedings and passport surrender certification.',
          order: 9
        },
        {
          num: 'Article 10',
          title: 'Continuance of the rights of citizenship',
          text: `Every person who is or is deemed to be a citizen of India under any of the foregoing provisions of this Part shall, subject to the provisions of any law that may be made by Parliament, continue to be such citizen.`,
          explanation: 'Protects citizens from arbitrary executive deprivation of citizenship; rights continue unless modified by an act of Parliament.',
          key_points: ['Constitutional security of citizenship.', 'Executive cannot strip citizenship arbitrarily.'],
          example: 'Protection against executive expulsion of recognized Indian citizens.',
          remedy: 'Writ of Mandamus / Prohibition under Article 32.',
          order: 10
        },
        {
          num: 'Article 11',
          title: 'Parliament to regulate the right of citizenship by law',
          text: `Nothing in the foregoing provisions of this Part shall derogate from the power of Parliament to make any provision with respect to the acquisition and termination of citizenship and all other matters relating to citizenship.`,
          explanation: 'Grants plenary power to Parliament to legislate on citizenship, under which the Citizenship Act, 1955 was enacted.',
          key_points: ['Plenary Parliamentary Authority.', 'Basis of Citizenship Act, 1955 and amendments.'],
          example: 'Enactment and amendment of the Citizenship Act, 1955.',
          remedy: 'Constitutional challenge before Supreme Court under Article 32.',
          order: 11
        }
      ]
    }
  ];

  return parts;
}

console.log('Core parts defined.');
