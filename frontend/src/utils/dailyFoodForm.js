const today = () => new Date().toISOString().split('T')[0];

export const TIME_OF_DAY_OPTIONS = [
  'Morning',
  'Afternoon',
  'Evening',
  'Night'
];

export const UNIT_OPTIONS = [
  'Kg',
  'L',
  'Pieces',
  'Bags'
];

export function getInitialDailyFoodForm() {
  const date = today();
  return {
    // Morning
    food_date: date,
    tag_number: '',
    animal_id: '',
    animal_name: '',
    item_id: '',
    item_name: '',
    quantity: '',
    unit: 'Kg',
    item_id_2: '',
    item_name_2: '',
    quantity_2: '',
    unit_2: 'Kg',
    fodder_count: '',
    remarks: '',

    // Afternoon
    afternoon_food_date: date,
    afternoon_tag_number: '',
    afternoon_animal_id: '',
    afternoon_animal_name: '',
    afternoon_item_id: '',
    afternoon_item_name: '',
    afternoon_quantity: '',
    afternoon_unit: 'Kg',
    afternoon_item_id_2: '',
    afternoon_item_name_2: '',
    afternoon_quantity_2: '',
    afternoon_unit_2: 'Kg',
    afternoon_fodder_count: '',
    afternoon_remarks: '',

    // Evening
    evening_food_date: date,
    evening_tag_number: '',
    evening_animal_id: '',
    evening_animal_name: '',
    evening_item_id: '',
    evening_item_name: '',
    evening_quantity: '',
    evening_unit: 'Kg',
    evening_item_id_2: '',
    evening_item_name_2: '',
    evening_quantity_2: '',
    evening_unit_2: 'Kg',
    evening_fodder_count: '',
    evening_remarks: '',

    // Night
    night_food_date: date,
    night_tag_number: '',
    night_animal_id: '',
    night_animal_name: '',
    night_item_id: '',
    night_item_name: '',
    night_quantity: '',
    night_unit: 'Kg',
    night_item_id_2: '',
    night_item_name_2: '',
    night_quantity_2: '',
    night_unit_2: 'Kg',
    night_fodder_count: '',
    night_remarks: '',
  };
}

export function buildDailyFoodPayloads(form) {
  const payloads = [];
  const todayDate = today();

  // Morning
  const hasMorningPrimary = (form.item_id || form.item_name) && form.quantity;
  const hasMorningSecondary = (form.item_id_2 || form.item_name_2) && form.quantity_2;

  if (form.animal_id && (hasMorningPrimary || hasMorningSecondary)) {
    let payload = {
      animal_id: parseInt(form.animal_id, 10),
      food_date: form.food_date || todayDate,
      quantity: form.quantity ? parseFloat(form.quantity) : null,
      unit: form.unit || 'Kg',
      time_of_day: 'Morning',
      fodder_count: form.fodder_count ? parseInt(form.fodder_count, 10) : null,
      remarks: form.remarks || null,
      item_id: form.item_id ? parseInt(form.item_id, 10) : null,
      item_name: form.item_name || null,
      item_id_2: form.item_id_2 ? parseInt(form.item_id_2, 10) : null,
      item_name_2: form.item_name_2 || null,
      quantity_2: form.quantity_2 ? parseFloat(form.quantity_2) : null,
      unit_2: form.unit_2 || null,
    };

    if (!hasMorningPrimary && hasMorningSecondary) {
      payload.item_id = payload.item_id_2;
      payload.item_name = payload.item_name_2;
      payload.quantity = payload.quantity_2;
      payload.unit = payload.unit_2;

      payload.item_id_2 = null;
      payload.item_name_2 = null;
      payload.quantity_2 = null;
      payload.unit_2 = 'Kg';
    }

    payloads.push(payload);
  }

  // Afternoon, Evening, Night
  ['afternoon', 'evening', 'night'].forEach((time) => {
    const prefix = `${time}_`;
    const animal_id = form[`${prefix}animal_id`] || form.animal_id;
    const item_id = form[`${prefix}item_id`];
    const item_name = form[`${prefix}item_name`];
    const quantity = form[`${prefix}quantity`];
    const item_id_2 = form[`${prefix}item_id_2`];
    const item_name_2 = form[`${prefix}item_name_2`];
    const quantity_2 = form[`${prefix}quantity_2`];

    const hasPrimary = (item_id || item_name) && quantity;
    const hasSecondary = (item_id_2 || item_name_2) && quantity_2;

    if (animal_id && (hasPrimary || hasSecondary)) {
      let payload = {
        animal_id: parseInt(animal_id, 10),
        food_date: form[`${prefix}food_date`] || form.food_date || todayDate,
        quantity: quantity ? parseFloat(quantity) : null,
        unit: form[`${prefix}unit`] || 'Kg',
        time_of_day: time.charAt(0).toUpperCase() + time.slice(1),
        fodder_count: form[`${prefix}fodder_count`] ? parseInt(form[`${prefix}fodder_count`], 10) : null,
        remarks: form[`${prefix}remarks`] || null,
        item_id: item_id ? parseInt(item_id, 10) : null,
        item_name: item_name || null,
        item_id_2: item_id_2 ? parseInt(item_id_2, 10) : null,
        item_name_2: item_name_2 || null,
        quantity_2: quantity_2 ? parseFloat(quantity_2) : null,
        unit_2: form[`${prefix}unit_2`] || null,
      };

      if (!hasPrimary && hasSecondary) {
        payload.item_id = payload.item_id_2;
        payload.item_name = payload.item_name_2;
        payload.quantity = payload.quantity_2;
        payload.unit = payload.unit_2;

        payload.item_id_2 = null;
        payload.item_name_2 = null;
        payload.quantity_2 = null;
        payload.unit_2 = 'Kg';
      }

      payloads.push(payload);
    }
  });

  return payloads;
}

// Backward compatibility for the old import
export function buildDailyFoodPayload(form) {
  const payloads = buildDailyFoodPayloads(form);
  return payloads.length > 0 ? payloads[0] : null;
}

export function dailyFoodFromRecord(r) {
  return {
    // Map the fetched record back to the form
    food_date: r.food_date || today(),
    tag_number: r.tag_number || '',
    animal_id: r.animal_id ? String(r.animal_id) : '',
    animal_name: r.animal_name || '',
    item_id: r.item_id ? String(r.item_id) : '',
    item_name: r.item_name || '',
    quantity: r.quantity ?? '',
    unit: r.unit || 'Kg',
    item_id_2: r.item_id_2 ? String(r.item_id_2) : '',
    item_name_2: r.item_name_2 || '',
    quantity_2: r.quantity_2 ?? '',
    unit_2: r.unit_2 || 'Kg',
    fodder_count: r.fodder_count ?? '',
    remarks: r.remarks || '',
    time_of_day: r.time_of_day || 'Morning',
  };
}