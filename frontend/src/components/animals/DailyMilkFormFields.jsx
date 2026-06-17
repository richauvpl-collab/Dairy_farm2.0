import { useMemo } from 'react';

export default function DailyMilkFormFields({ form, setForm, animals = [], errors = {} }) {
  const activeAnimals = useMemo(() => animals.filter((a) => a.is_active !== 0 && a.is_active !== false), [animals]);

  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <>
      {/* MORNING SECTION */}
      <div className="mb-6">
        <h3 className="text-lg font-bold mb-3 border-b pb-2 text-gray-800 dark:text-gray-100">
          Morning Milking
        </h3>
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Milking Date</label>
              <input type="date" className="input-field" value={form.milk_date} onChange={(e) => set('milk_date', e.target.value)} />
              {errors.milk_date && <div className="text-sm mt-1" style={{ color: '#b91c1c' }}>{errors.milk_date}</div>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Time of Day</label>
              <input type="text" className="input-field" value="Morning" readOnly />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Animal</label>
              <select className="input-field" value={form.animal_id} onChange={(e) => set('animal_id', e.target.value)}>
                <option value="">-- Select Animal --</option>
                {activeAnimals.map((a) => (<option key={a.id} value={a.id}>#{a.tag_number} — {a.name}</option>))}
              </select>
              {errors.animal_id && <div className="text-sm mt-1" style={{ color: '#b91c1c' }}>{errors.animal_id}</div>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Milk Type</label>
              <input className="input-field" value={form.milk_type} onChange={(e) => set('milk_type', e.target.value)} placeholder="e.g. Cow milk" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Quantity</label>
              <input type="number" step="0.01" className="input-field" value={form.quantity_ltr} onChange={(e) => set('quantity_ltr', e.target.value)} />
              {errors.quantity_ltr && <div className="text-sm mt-1" style={{ color: '#b91c1c' }}>{errors.quantity_ltr}</div>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Unit</label>
              <select className="input-field" value={form.unit} onChange={(e) => set('unit', e.target.value)}>
                <option value="Kg">Kg</option>
                <option value="Litre">Litre</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
            <div>
              <label className="block text-sm font-medium mb-1">Fat (%)</label>
              <input type="number" step="0.01" className="input-field" value={form.fat_percentage} onChange={(e) => set('fat_percentage', e.target.value)} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Lactose (%)</label>
              <input type="number" step="0.01" className="input-field" value={form.lactose_percentage} onChange={(e) => set('lactose_percentage', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Protein (%)</label>
              <input type="number" step="0.01" className="input-field" value={form.protein_percentage} onChange={(e) => set('protein_percentage', e.target.value)} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Acidity (%)</label>
              <input type="number" step="0.01" className="input-field" value={form.acidity_percentage} onChange={(e) => set('acidity_percentage', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">SnF (%)</label>
              <input type="number" step="0.01" className="input-field" value={form.snf_percentage} onChange={(e) => set('snf_percentage', e.target.value)} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Collected by</label>
              <input className="input-field" value={form.collected_by} onChange={(e) => set('collected_by', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Remarks</label>
              <input className="input-field" value={form.remarks} onChange={(e) => set('remarks', e.target.value)} placeholder="Optional notes" />
            </div>
          </div>
        </div>
      </div>

      {/* EVENING SECTION */}
      <div className="mt-6">
        <h3 className="text-lg font-bold mb-3 border-b pb-2 text-gray-800 dark:text-gray-100">
          Evening Milking
        </h3>
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Milking Date</label>
              <input type="date" className="input-field" value={form.evening_milk_date} onChange={(e) => set('evening_milk_date', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Time of Day</label>
              <input type="text" className="input-field" value="Evening" readOnly />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Animal</label>
              <select className="input-field" value={form.evening_animal_id} onChange={(e) => set('evening_animal_id', e.target.value)}>
                <option value="">-- Select Animal --</option>
                {activeAnimals.map((a) => (<option key={a.id} value={a.id}>#{a.tag_number} — {a.name}</option>))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Milk Type</label>
              <input className="input-field" value={form.evening_milk_type} onChange={(e) => set('evening_milk_type', e.target.value)} placeholder="e.g. Cow milk" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Quantity</label>
              <input type="number" step="0.01" className="input-field" value={form.evening_quantity_ltr} onChange={(e) => set('evening_quantity_ltr', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Unit</label>
              <select className="input-field" value={form.evening_unit} onChange={(e) => set('evening_unit', e.target.value)}>
                <option value="Kg">Kg</option>
                <option value="Litre">Litre</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Fat (%)</label>
              <input type="number" step="0.01" className="input-field" value={form.evening_fat_percentage} onChange={(e) => set('evening_fat_percentage', e.target.value)} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Lactose (%)</label>
              <input type="number" step="0.01" className="input-field" value={form.evening_lactose_percentage} onChange={(e) => set('evening_lactose_percentage', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Protein (%)</label>
              <input type="number" step="0.01" className="input-field" value={form.evening_protein_percentage} onChange={(e) => set('evening_protein_percentage', e.target.value)} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Acidity (%)</label>
              <input type="number" step="0.01" className="input-field" value={form.evening_acidity_percentage} onChange={(e) => set('evening_acidity_percentage', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">SnF (%)</label>
              <input type="number" step="0.01" className="input-field" value={form.evening_snf_percentage} onChange={(e) => set('evening_snf_percentage', e.target.value)} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Collected by</label>
              <input className="input-field" value={form.evening_collected_by} onChange={(e) => set('evening_collected_by', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Remarks</label>
              <input className="input-field" value={form.evening_remarks} onChange={(e) => set('evening_remarks', e.target.value)} placeholder="Optional notes" />
            </div>
          </div>
        </div>
      </div>

      {errors.form && <div className="text-sm" style={{ color: '#b91c1c' }}>{errors.form}</div>}
    </>
  );
}
