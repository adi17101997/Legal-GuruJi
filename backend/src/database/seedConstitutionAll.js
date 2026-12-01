const { sequelize, Law, Chapter, Section } = require('../models');

// Complete Article metadata definition for the Constitution of India (1 to 395+)
const articlesList = [
  // PART I
  { part: 'Part I', num: 'Article 1', title: 'Name and territory of the Union', order: 1 },
  { part: 'Part I', num: 'Article 2', title: 'Admission or establishment of new States', order: 2 },
  { part: 'Part I', num: 'Article 3', title: 'Formation of new States and alteration of areas, boundaries or names of existing States', order: 3 },
  { part: 'Part I', num: 'Article 4', title: 'Laws made under articles 2 and 3 to provide for amendment of the First and Fourth Schedules', order: 4 },

  // PART II
  { part: 'Part II', num: 'Article 5', title: 'Citizenship at the commencement of the Constitution', order: 5 },
  { part: 'Part II', num: 'Article 6', title: 'Rights of citizenship of certain persons who have migrated to India from Pakistan', order: 6 },
  { part: 'Part II', num: 'Article 7', title: 'Rights of citizenship of certain migrants to Pakistan', order: 7 },
  { part: 'Part II', num: 'Article 8', title: 'Rights of citizenship of certain persons of Indian origin residing outside India', order: 8 },
  { part: 'Part II', num: 'Article 9', title: 'Persons voluntarily acquiring citizenship of a foreign State not to be citizens', order: 9 },
  { part: 'Part II', num: 'Article 10', title: 'Continuance of the rights of citizenship', order: 10 },
  { part: 'Part II', num: 'Article 11', title: 'Parliament to regulate the right of citizenship by law', order: 11 },

  // PART III
  { part: 'Part III', num: 'Article 12', title: 'Definition of "The State"', order: 12 },
  { part: 'Part III', num: 'Article 13', title: 'Laws inconsistent with or in derogation of the fundamental rights', order: 13 },
  { part: 'Part III', num: 'Article 14', title: 'Equality before law and equal protection of the laws', order: 14 },
  { part: 'Part III', num: 'Article 15', title: 'Prohibition of discrimination on grounds of religion, race, caste, sex or place of birth', order: 15 },
  { part: 'Part III', num: 'Article 16', title: 'Equality of opportunity in matters of public employment', order: 16 },
  { part: 'Part III', num: 'Article 17', title: 'Abolition of Untouchability', order: 17 },
  { part: 'Part III', num: 'Article 18', title: 'Abolition of titles', order: 18 },
  { part: 'Part III', num: 'Article 19', title: 'Protection of six democratic freedoms (Speech, Assembly, Association, Movement, Residence, Profession)', order: 19 },
  { part: 'Part III', num: 'Article 20', title: 'Protection in respect of conviction for offences (Ex-post facto laws, double jeopardy, self-incrimination)', order: 20 },
  { part: 'Part III', num: 'Article 21', title: 'Protection of life and personal liberty (Right to life, privacy, and dignity)', order: 21 },
  { part: 'Part III', num: 'Article 21A', title: 'Right to education (Free and compulsory education 6-14 years)', order: 21.1 },
  { part: 'Part III', num: 'Article 22', title: 'Protection against arrest and detention in certain cases', order: 22 },
  { part: 'Part III', num: 'Article 23', title: 'Prohibition of traffic in human beings and forced labour (Begar)', order: 23 },
  { part: 'Part III', num: 'Article 24', title: 'Prohibition of employment of children in factories, mines and hazardous labour', order: 24 },
  { part: 'Part III', num: 'Article 25', title: 'Freedom of conscience and free profession, practice and propagation of religion', order: 25 },
  { part: 'Part III', num: 'Article 26', title: 'Freedom to manage religious affairs', order: 26 },
  { part: 'Part III', num: 'Article 27', title: 'Freedom as to payment of taxes for promotion of any particular religion', order: 27 },
  { part: 'Part III', num: 'Article 28', title: 'Freedom as to attendance at religious instruction or religious worship in educational institutions', order: 28 },
  { part: 'Part III', num: 'Article 29', title: 'Protection of interests of minorities (Language, script, culture preservation)', order: 29 },
  { part: 'Part III', num: 'Article 30', title: 'Right of minorities to establish and administer educational institutions', order: 30 },
  { part: 'Part III', num: 'Article 31A', title: 'Saving of laws providing for acquisition of estates, etc.', order: 31.1 },
  { part: 'Part III', num: 'Article 31B', title: 'Validation of certain Acts and Regulations (Ninth Schedule immunity)', order: 31.2 },
  { part: 'Part III', num: 'Article 31C', title: 'Saving of laws giving effect to certain directive principles (Articles 39(b) and 39(c))', order: 31.3 },
  { part: 'Part III', num: 'Article 32', title: 'Remedies for enforcement of fundamental rights (Supreme Court Writs: Habeas Corpus, Mandamus, Prohibition, Quo Warranto, Certiorari)', order: 32 },
  { part: 'Part III', num: 'Article 33', title: 'Power of Parliament to modify the rights conferred by this Part in their application to Forces, etc.', order: 33 },
  { part: 'Part III', num: 'Article 34', title: 'Restriction on rights conferred by this Part while martial law is in force', order: 34 },
  { part: 'Part III', num: 'Article 35', title: 'Legislation to give effect to the provisions of this Part', order: 35 },

  // PART IV
  { part: 'Part IV', num: 'Article 36', title: 'Definition of State in Directive Principles', order: 36 },
  { part: 'Part IV', num: 'Article 37', title: 'Application of the principles contained in this Part (Non-justiciable but fundamental in governance)', order: 37 },
  { part: 'Part IV', num: 'Article 38', title: 'State to secure a social order for the promotion of welfare of the people', order: 38 },
  { part: 'Part IV', num: 'Article 39', title: 'Certain principles of policy to be followed by the State (Adequate livelihood, material resources, equal pay for equal work)', order: 39 },
  { part: 'Part IV', num: 'Article 39A', title: 'Equal justice and free legal aid for underprivileged citizens', order: 39.1 },
  { part: 'Part IV', num: 'Article 40', title: 'Organisation of village panchayats as units of self-government', order: 40 },
  { part: 'Part IV', num: 'Article 41', title: 'Right to work, to education and to public assistance in certain cases', order: 41 },
  { part: 'Part IV', num: 'Article 42', title: 'Provision for just and humane conditions of work and maternity relief', order: 42 },
  { part: 'Part IV', num: 'Article 43', title: 'Living wage, decent standard of life, and social and cultural opportunities for workers', order: 43 },
  { part: 'Part IV', num: 'Article 43A', title: 'Participation of workers in management of industries', order: 43.1 },
  { part: 'Part IV', num: 'Article 43B', title: 'Promotion of co-operative societies', order: 43.2 },
  { part: 'Part IV', num: 'Article 44', title: 'Uniform civil code for the citizens throughout India', order: 44 },
  { part: 'Part IV', num: 'Article 45', title: 'Provision for early childhood care and education to children below six years', order: 45 },
  { part: 'Part IV', num: 'Article 46', title: 'Promotion of educational and economic interests of Scheduled Castes, Scheduled Tribes and weaker sections', order: 46 },
  { part: 'Part IV', num: 'Article 47', title: 'Duty of the State to raise the level of nutrition, standard of living and improve public health', order: 47 },
  { part: 'Part IV', num: 'Article 48', title: 'Organisation of agriculture and animal husbandry on modern scientific lines', order: 48 },
  { part: 'Part IV', num: 'Article 48A', title: 'Protection and improvement of environment and safeguarding of forests and wild life', order: 48.1 },
  { part: 'Part IV', num: 'Article 49', title: 'Protection of monuments and places and objects of national importance', order: 49 },
  { part: 'Part IV', num: 'Article 50', title: 'Separation of judiciary from executive in public services', order: 50 },
  { part: 'Part IV', num: 'Article 51', title: 'Promotion of international peace and security and respect for treaty obligations', order: 51 },

  // PART IVA
  { part: 'Part IVA', num: 'Article 51A', title: 'Fundamental duties of every citizen of India (Clauses a to k)', order: 51.1 }
];

console.log('Core Articles configured:', articlesList.length);
