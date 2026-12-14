const { sequelize, Advocate, Availability } = require('../../models');

async function updateAvailability(userId, availabilities) {
  const advocate = await Advocate.findOne({ where: { user_id: userId } });
  if (!advocate) throw new Error('Advocate profile not found.');

  await Availability.destroy({ where: { advocate_id: advocate.id } });
  const created = [];
  for (const item of availabilities) {
    created.push(
      await Availability.create({
        advocate_id: advocate.id,
        day_of_week: item.day_of_week,
        start_time: item.start_time,
        end_time: item.end_time,
        slot_duration_minutes: item.slot_duration_minutes || 30,
        is_active: true,
      })
    );
  }
  return created;
}

async function updateAllLawyersAvailability(availabilities = []) {
  const advocates = await Advocate.findAll({ attributes: ['id'] });
  const advocateIds = advocates.map((a) => a.id);
  if (advocateIds.length === 0) {
    return { updated_advocates: 0, slots_per_advocate: availabilities.length };
  }

  await sequelize.transaction(async (t) => {
    await Availability.destroy({ where: { advocate_id: advocateIds }, transaction: t });
    const rows = [];
    for (const advocateId of advocateIds) {
      for (const item of availabilities) {
        rows.push({
          advocate_id: advocateId,
          day_of_week: Number(item.day_of_week),
          start_time: item.start_time,
          end_time: item.end_time,
          slot_duration_minutes: Number(item.slot_duration_minutes) || 30,
          is_active: true,
        });
      }
    }
    if (rows.length > 0) await Availability.bulkCreate(rows, { transaction: t });
  });

  return { updated_advocates: advocateIds.length, slots_per_advocate: availabilities.length };
}

async function deleteAvailability(userId, dayOfWeek = null) {
  const advocate = await Advocate.findOne({ where: { user_id: userId } });
  if (!advocate) throw new Error('Advocate profile not found.');

  const where = { advocate_id: advocate.id };
  if (dayOfWeek !== null && dayOfWeek !== undefined && dayOfWeek !== '') {
    where.day_of_week = Number(dayOfWeek);
  }
  const deleted = await Availability.destroy({ where });
  return { deleted };
}

module.exports = { updateAvailability, updateAllLawyersAvailability, deleteAvailability };
