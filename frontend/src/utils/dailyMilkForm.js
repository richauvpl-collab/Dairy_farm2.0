const today = () => new Date().toISOString().slice(0, 10);

export const TIME_OF_DAY_OPTIONS = [
  'Morning',
  'Evening'
];


export const UNIT_OPTIONS = [
  'Kg',
  'L',
  'Pieces',
  'Bags'
];
export function getInitialDailyMilkForm() {
  const date = today();
  return {
    // Morning
    milk_date: date,
    animal_id: '',
    tag_number: '',
    animal_name: '',
    milk_type: '',
    quantity_ltr: '',
    unit: 'Kg',
    fat_percentage: '',
    lactose_percentage: '',
    protein_percentage: '',
    acidity_percentage: '',
    snf_percentage: '',
    remarks: '',
    collected_by: '',

    // Evening
    evening_milk_date: date,
    evening_animal_id: '',
    evening_tag_number: '',
    evening_animal_name: '',
    evening_milk_type: '',
    evening_quantity_ltr: '',
    evening_unit: 'Kg',
    evening_fat_percentage: '',
    evening_lactose_percentage: '',
    evening_protein_percentage: '',
    evening_acidity_percentage: '',
    evening_snf_percentage: '',
    evening_remarks: '',
    evening_collected_by: '',
  };
}

export const initialDailyMilkForm = getInitialDailyMilkForm();

export function buildDailyMilkPayloads(form) {
  const payloads = [];
  const todayDate = today();

  const emptyToNull = (v) => {
    if (v === '' || v === undefined || v === null) return null;
    return v;
  };

  // Morning
  if (form.animal_id && form.quantity_ltr) {
    payloads.push({
      animal_id: parseInt(form.animal_id, 10),
      milk_date: form.milk_date || todayDate,
      milk_type: String(form.milk_type || '').trim(),
      quantity_ltr: parseFloat(form.quantity_ltr),
      unit: form.unit || 'Kg',
      fat_percentage: emptyToNull(form.fat_percentage),
      lactose_percentage: emptyToNull(form.lactose_percentage),
      protein_percentage: emptyToNull(form.protein_percentage),
      acidity_percentage: emptyToNull(form.acidity_percentage),
      snf_percentage: emptyToNull(form.snf_percentage),
      time_of_day: 'Morning',
      remarks: emptyToNull(form.remarks),
      collected_by: emptyToNull(form.collected_by),
    });
  }

  // Evening
  ['evening'].forEach((time) => {
    const prefix = `${time}_`;
    const animal_id = form[`${prefix}animal_id`];
    const quantity_ltr = form[`${prefix}quantity_ltr`];

    if (animal_id && quantity_ltr) {
      payloads.push({
        animal_id: parseInt(animal_id, 10),
        milk_date: form[`${prefix}milk_date`] || todayDate,
        milk_type: String(form[`${prefix}milk_type`] || '').trim(),
        quantity_ltr: parseFloat(quantity_ltr),
        unit: form[`${prefix}unit`] || 'Kg',
        fat_percentage: emptyToNull(form[`${prefix}fat_percentage`]),
        lactose_percentage: emptyToNull(form[`${prefix}lactose_percentage`]),
        protein_percentage: emptyToNull(form[`${prefix}protein_percentage`]),
        acidity_percentage: emptyToNull(form[`${prefix}acidity_percentage`]),
        snf_percentage: emptyToNull(form[`${prefix}snf_percentage`]),
        time_of_day: time.charAt(0).toUpperCase() + time.slice(1),
        remarks: emptyToNull(form[`${prefix}remarks`]),
        collected_by: emptyToNull(form[`${prefix}collected_by`]),
      });
    }
  });

  return payloads;
}

// Backward compatibility for the old import where only 1 payload was used
export function buildDailyMilkPayload(form) {
  const payloads = buildDailyMilkPayloads(form);
  return payloads.length > 0 ? payloads[0] : null;
}

export function dailyMilkFromRecord(r) {
  return {
    animal_id: r.animal_id ? String(r.animal_id) : '',
    tag_number: r.tag_number || '',
    animal_name: r.animal_name || '',
    milk_date: r.milk_date || today(),
    milk_type: r.milk_type || '',
    quantity_ltr: r.quantity_ltr ?? '',
    unit: r.unit || 'Kg',
    fat_percentage: r.fat_percentage ?? '',
    lactose_percentage: r.lactose_percentage ?? '',
    protein_percentage: r.protein_percentage ?? '',
    acidity_percentage: r.acidity_percentage ?? '',
    snf_percentage: r.snf_percentage ?? '',
    time_of_day: r.time_of_day || 'Morning',
    remarks: r.remarks || '',
    collected_by: r.collected_by || '',
  };
}
