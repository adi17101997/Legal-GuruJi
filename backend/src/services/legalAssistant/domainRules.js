const part1 = require('./domainRulesPart1');
const part2 = require('./domainRulesPart2');
const part3 = require('./domainRulesPart3');

const DOMAIN_RULES = [...part1, ...part2, ...part3];

const FALLBACK_RULE = {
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

module.exports = { DOMAIN_RULES, FALLBACK_RULE };
