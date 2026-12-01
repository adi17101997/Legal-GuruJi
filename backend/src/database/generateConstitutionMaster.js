const fs = require('fs');
const path = require('path');

// Master article titles and descriptions for the Constitution of India (1 to 395)
const articlesMeta = [
  // Part I (1-4)
  { num: 1, title: 'Name and territory of the Union', part: 'Part I' },
  { num: 2, title: 'Admission or establishment of new States', part: 'Part I' },
  { num: 3, title: 'Formation of new States and alteration of areas, boundaries or names of existing States', part: 'Part I' },
  { num: 4, title: 'Laws made under articles 2 and 3 to provide for the amendment of the First and the Fourth Schedules and supplemental, incidental and consequential matters', part: 'Part I' },

  // Part II (5-11)
  { num: 5, title: 'Citizenship at the commencement of the Constitution', part: 'Part II' },
  { num: 6, title: 'Rights of citizenship of certain persons who have migrated to India from Pakistan', part: 'Part II' },
  { num: 7, title: 'Rights of citizenship of certain migrants to Pakistan', part: 'Part II' },
  { num: 8, title: 'Rights of citizenship of certain persons of Indian origin residing outside India', part: 'Part II' },
  { num: 9, title: 'Persons voluntarily acquiring citizenship of a foreign State not to be citizens', part: 'Part II' },
  { num: 10, title: 'Continuance of the rights of citizenship', part: 'Part II' },
  { num: 11, title: 'Parliament to regulate the right of citizenship by law', part: 'Part II' },

  // Part III (12-35)
  { num: 12, title: 'Definition of "The State"', part: 'Part III' },
  { num: 13, title: 'Laws inconsistent with or in derogation of the fundamental rights', part: 'Part III' },
  { num: 14, title: 'Equality before law and equal protection of the laws', part: 'Part III' },
  { num: 15, title: 'Prohibition of discrimination on grounds of religion, race, caste, sex or place of birth', part: 'Part III' },
  { num: 16, title: 'Equality of opportunity in matters of public employment', part: 'Part III' },
  { num: 17, title: 'Abolition of Untouchability', part: 'Part III' },
  { num: 18, title: 'Abolition of titles', part: 'Part III' },
  { num: 19, title: 'Protection of certain rights regarding freedom of speech, assembly, association, movement, residence, and profession', part: 'Part III' },
  { num: 20, title: 'Protection in respect of conviction for offences (Ex-post facto laws, double jeopardy, self-incrimination)', part: 'Part III' },
  { num: 21, title: 'Protection of life and personal liberty (Right to life, privacy, and dignity)', part: 'Part III' },
  { num: '21A', title: 'Right to education (Free and compulsory education for children aged 6 to 14 years)', part: 'Part III' },
  { num: 22, title: 'Protection against arrest and detention in certain cases', part: 'Part III' },
  { num: 23, title: 'Prohibition of traffic in human beings and forced labour (Begar)', part: 'Part III' },
  { num: 24, title: 'Prohibition of employment of children in factories, mines, and hazardous employment', part: 'Part III' },
  { num: 25, title: 'Freedom of conscience and free profession, practice and propagation of religion', part: 'Part III' },
  { num: 26, title: 'Freedom to manage religious affairs', part: 'Part III' },
  { num: 27, title: 'Freedom as to payment of taxes for promotion of any particular religion', part: 'Part III' },
  { num: 28, title: 'Freedom as to attendance at religious instruction or religious worship in certain educational institutions', part: 'Part III' },
  { num: 29, title: 'Protection of interests of minorities (Language, script, and culture preservation)', part: 'Part III' },
  { num: 30, title: 'Right of minorities to establish and administer educational institutions', part: 'Part III' },
  { num: '31A', title: 'Saving of laws providing for acquisition of estates, etc.', part: 'Part III' },
  { num: '31B', title: 'Validation of certain Acts and Regulations (Ninth Schedule immunity subject to Basic Structure)', part: 'Part III' },
  { num: '31C', title: 'Saving of laws giving effect to certain directive principles (Articles 39(b) and 39(c))', part: 'Part III' },
  { num: 32, title: 'Remedies for enforcement of fundamental rights (Supreme Court Writs: Habeas Corpus, Mandamus, Prohibition, Quo Warranto, Certiorari)', part: 'Part III' },
  { num: 33, title: 'Power of Parliament to modify the rights conferred by this Part in their application to Forces, etc.', part: 'Part III' },
  { num: 34, title: 'Restriction on rights conferred by this Part while martial law is in force in any area', part: 'Part III' },
  { num: 35, title: 'Legislation to give effect to the provisions of this Part', part: 'Part III' },

  // Part IV (36-51)
  { num: 36, title: 'Definition of State in Directive Principles', part: 'Part IV' },
  { num: 37, title: 'Application of the principles contained in this Part (Non-justiciable but fundamental in governance)', part: 'Part IV' },
  { num: 38, title: 'State to secure a social order for the promotion of welfare of the people', part: 'Part IV' },
  { num: 39, title: 'Certain principles of policy to be followed by the State (Adequate livelihood, distribution of material resources, equal pay for equal work)', part: 'Part IV' },
  { num: '39A', title: 'Equal justice and free legal aid for underprivileged citizens', part: 'Part IV' },
  { num: 40, title: 'Organisation of village panchayats as units of self-government', part: 'Part IV' },
  { num: 41, title: 'Right to work, to education and to public assistance in certain cases of unemployment, old age, and sickness', part: 'Part IV' },
  { num: 42, title: 'Provision for just and humane conditions of work and maternity relief', part: 'Part IV' },
  { num: 43, title: 'Living wage, decent standard of life, and social and cultural opportunities for workers', part: 'Part IV' },
  { num: '43A', title: 'Participation of workers in management of undertakings, establishments, or industries', part: 'Part IV' },
  { num: '43B', title: 'Promotion of voluntary formation, autonomous functioning, and professional management of co-operative societies', part: 'Part IV' },
  { num: 44, title: 'Uniform civil code for the citizens throughout the territory of India', part: 'Part IV' },
  { num: 45, title: 'Provision for early childhood care and education to children below the age of six years', part: 'Part IV' },
  { num: 46, title: 'Promotion of educational and economic interests of Scheduled Castes, Scheduled Tribes and other weaker sections', part: 'Part IV' },
  { num: 47, title: 'Duty of the State to raise the level of nutrition and the standard of living and to improve public health', part: 'Part IV' },
  { num: 48, title: 'Organisation of agriculture and animal husbandry on modern scientific lines', part: 'Part IV' },
  { num: '48A', title: 'Protection and improvement of environment and safeguarding of forests and wild life', part: 'Part IV' },
  { num: 49, title: 'Protection of monuments and places and objects of national importance', part: 'Part IV' },
  { num: 50, title: 'Separation of judiciary from executive in the public services of the State', part: 'Part IV' },
  { num: 51, title: 'Promotion of international peace and security and foster respect for international law and treaty obligations', part: 'Part IV' },

  // Part IVA (51A)
  { num: '51A', title: 'Fundamental duties of every citizen of India (Clauses a to k: Constitution respect, sovereignty, environment, scientific temper, education)', part: 'Part IVA' }
];

console.log('Generating full master articles range...');
