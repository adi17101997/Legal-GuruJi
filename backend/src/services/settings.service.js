const { PlatformSetting } = require('../models');

class SettingsService {
  /**
   * Get dynamic legal assistance fee configuration
   */
  async getLegalAssistanceFee() {
    let feeSetting = await PlatformSetting.findOne({
      where: { key: 'legal_assistance_fee' },
    });

    if (!feeSetting) {
      const defaultFee = {
        minimum_consultation_fee: 500,
        currency: 'INR',
        currency_symbol: '₹',
        fee_policy_text:
          'Legal assistance on LegalGuruji is provided by independent registered advocates. While the platform recommends a nominal minimum introductory consultation fee, the applicable legal assistance fee is mutually determined and agreed upon between the citizen and the advocate depending on complexity, jurisdiction, and proceedings.',
        is_free_initial_assessment: true,
        pro_bono_enabled: true,
      };

      feeSetting = await PlatformSetting.create({
        key: 'legal_assistance_fee',
        value_json: defaultFee,
      });
    }

    return feeSetting.value_json;
  }

  async getAllSettings() {
    const settings = await PlatformSetting.findAll();
    const map = {};
    settings.forEach((s) => {
      map[s.key] = s.value_json;
    });
    return map;
  }

  async updateSetting(key, value, userId) {
    let setting = await PlatformSetting.findOne({ where: { key } });
    if (!setting) {
      setting = await PlatformSetting.create({
        key,
        value_json: value,
        updated_by_user_id: userId,
      });
    } else {
      setting.value_json = value;
      setting.updated_by_user_id = userId;
      await setting.save();
    }
    return setting;
  }
}

module.exports = new SettingsService();
