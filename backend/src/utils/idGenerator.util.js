const generateId = (prefix, digits = 6) => {
  const year = new Date().getFullYear();
  const randomNum = Math.floor(Math.random() * Math.pow(10, digits))
    .toString()
    .padStart(digits, '0');
  return `${prefix}-${year}-${randomNum}`;
};

module.exports = {
  generateLegalRequestId: () => generateId('LG', 6),
  generateCaseNumber: () => generateId('CAS', 4),
  generateAppointmentNumber: () => generateId('APT', 4),
  generatePaymentNumber: () => generateId('PAY', 6),
};
