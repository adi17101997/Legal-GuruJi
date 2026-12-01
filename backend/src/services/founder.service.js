const { FounderProfile } = require('../models');

class FounderService {
  async getFounderProfile() {
    let profile = await FounderProfile.findOne();
    if (!profile) {
      profile = await FounderProfile.create({
        name: 'Aditya Akash Kashyap',
        title: 'Founder & Software Engineer',
        bio_short:
          'Aditya Akash Kashyap is a software engineer who wishes to serve society by making legal knowledge easier to understand and freely accessible to everyone.',
        story:
          'Recognizing the immense procedural opacity and informational barrier everyday Indian citizens face when encountering legal issues, software engineer Aditya Akash Kashyap conceptualized LegalGuruji. Under the institutional guidance of senior legal officers, the platform was created to democratize legal awareness through technology, plain-language statutory explanations, and transparent access to verified advocates.',
        vision:
          'To empower every citizen with clear, accessible, and structured legal knowledge so that the rule of law serves as an accessible shield for all.',
        mission:
          '1. Provide free statutory legal education and layman explanations across all major areas of Indian law.\n2. Enable citizens to connect seamlessly with verified independent advocates.\n3. Uphold highest ethical compliance with Bar Council of India standards.',
        philosophy:
          'Knowledge of the law is a fundamental public good. When people understand their statutory rights and procedures, justice becomes tangible and accessible.',
        email: 'founder@legalguruji.in',

        owner_name: 'Vijya Kashyap',
        owner_title: 'Ex Law Officer, Ministry of Environment, Forest and Climate Change (MoEFCC)',
        owner_bio:
          'Vijya Kashyap is an esteemed former Law Officer with the Ministry of Environment, Forest and Climate Change (MoEFCC), Government of India. With decades of distinguished legal service in statutory drafting, administrative jurisprudence, and environmental regulation, she serves as the institutional patron and owner of LegalGuruji.',
        owner_experience_years: 30,
        owner_ministry: 'Ministry of Environment, Forest and Climate Change, Govt. of India',
        owner_email: 'owner@legalguruji.in',
      });
    }
    return profile;
  }

  async updateFounderProfile(data, file) {
    let profile = await this.getFounderProfile();
    const updateData = { ...data };

    if (file) {
      if (data.upload_target === 'owner') {
        updateData.owner_image_url = `/uploads/documents/${file.filename}`;
      } else {
        updateData.image_url = `/uploads/documents/${file.filename}`;
      }
    }

    await profile.update(updateData);
    return profile;
  }
}

module.exports = new FounderService();
