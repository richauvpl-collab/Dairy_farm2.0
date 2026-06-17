import { useMemo } from 'react';
import { UNIT_OPTIONS } from '../../utils/dailyFoodForm';

export default function DailyFoodFormFields({ form, setForm, animals = [], fodderItems = [] }) {
  const cows = useMemo(
    () => animals.filter((a) => a.is_active !== 0 && a.is_active !== false),
    [animals]
  );

  // --- MORNING HANDLERS ---
  const nameOptions = useMemo(() => {
    if (!form.tag_number) return cows;
    return cows.filter((a) => a.tag_number === form.tag_number);
  }, [cows, form.tag_number]);

  const selectedFodder = useMemo(() => {
    return fodderItems.find((i) => String(i.id) === String(form.item_id));
  }, [fodderItems, form.item_id]);

  const onTagChange = (tag) => {
    const animal = cows.find((a) => a.tag_number === tag);
    setForm((prev) => ({
      ...prev,
      tag_number: tag,
      animal_id: animal ? animal.id : '',
      animal_name: animal ? animal.name : '',
    }));
  };

  const onNameChange = (id) => {
    const animal = cows.find((a) => String(a.id) === String(id));
    setForm((prev) => ({
      ...prev,
      animal_id: id,
      tag_number: animal ? animal.tag_number : '',
      animal_name: animal ? animal.name : '',
    }));
  };

  const onItemChange = (itemId) => {
    const item = fodderItems.find((i) => String(i.id) === String(itemId));
    setForm((prev) => ({
      ...prev,
      item_id: itemId,
      item_name: item ? item.item_name : '',
    }));
  };

  // --- AFTERNOON HANDLERS ---
  const afternoonNameOptions = useMemo(() => {
    if (!form.afternoon_tag_number) return cows;
    return cows.filter((a) => a.tag_number === form.afternoon_tag_number);
  }, [cows, form.afternoon_tag_number]);

  const selectedAfternoonFodder = useMemo(() => {
    return fodderItems.find((i) => String(i.id) === String(form.afternoon_item_id));
  }, [fodderItems, form.afternoon_item_id]);

  const onAfternoonTagChange = (tag) => {
    const animal = cows.find((a) => a.tag_number === tag);
    setForm((prev) => ({
      ...prev,
      afternoon_tag_number: tag,
      afternoon_animal_id: animal ? animal.id : '',
      afternoon_animal_name: animal ? animal.name : '',
    }));
  };

  const onAfternoonNameChange = (id) => {
    const animal = cows.find((a) => String(a.id) === String(id));
    setForm((prev) => ({
      ...prev,
      afternoon_animal_id: id,
      afternoon_tag_number: animal ? animal.tag_number : '',
      afternoon_animal_name: animal ? animal.name : '',
    }));
  };

  const onAfternoonItemChange = (itemId) => {
    const item = fodderItems.find((i) => String(i.id) === String(itemId));
    setForm((prev) => ({
      ...prev,
      afternoon_item_id: itemId,
      afternoon_item_name: item ? item.item_name : '',
    }));
  };

  // --- EVENING HANDLERS ---
  const eveningNameOptions = useMemo(() => {
    if (!form.evening_tag_number) return cows;
    return cows.filter((a) => a.tag_number === form.evening_tag_number);
  }, [cows, form.evening_tag_number]);

  const selectedEveningFodder = useMemo(() => {
    return fodderItems.find((i) => String(i.id) === String(form.evening_item_id));
  }, [fodderItems, form.evening_item_id]);

  const onEveningTagChange = (tag) => {
    const animal = cows.find((a) => a.tag_number === tag);
    setForm((prev) => ({
      ...prev,
      evening_tag_number: tag,
      evening_animal_id: animal ? animal.id : '',
      evening_animal_name: animal ? animal.name : '',
    }));
  };

  const onEveningNameChange = (id) => {
    const animal = cows.find((a) => String(a.id) === String(id));
    setForm((prev) => ({
      ...prev,
      evening_animal_id: id,
      evening_tag_number: animal ? animal.tag_number : '',
      evening_animal_name: animal ? animal.name : '',
    }));
  };

  const onEveningItemChange = (itemId) => {
    const item = fodderItems.find((i) => String(i.id) === String(itemId));
    setForm((prev) => ({
      ...prev,
      evening_item_id: itemId,
      evening_item_name: item ? item.item_name : '',
    }));
  };

  // --- NIGHT HANDLERS ---
  const nightNameOptions = useMemo(() => {
    if (!form.night_tag_number) return cows;
    return cows.filter((a) => a.tag_number === form.night_tag_number);
  }, [cows, form.night_tag_number]);

  const selectedNightFodder = useMemo(() => {
    return fodderItems.find((i) => String(i.id) === String(form.night_item_id));
  }, [fodderItems, form.night_item_id]);

  const onNightTagChange = (tag) => {
    const animal = cows.find((a) => a.tag_number === tag);
    setForm((prev) => ({
      ...prev,
      night_tag_number: tag,
      night_animal_id: animal ? animal.id : '',
      night_animal_name: animal ? animal.name : '',
    }));
  };

  const onNightNameChange = (id) => {
    const animal = cows.find((a) => String(a.id) === String(id));
    setForm((prev) => ({
      ...prev,
      night_animal_id: id,
      night_tag_number: animal ? animal.tag_number : '',
      night_animal_name: animal ? animal.name : '',
    }));
  };

  const onNightItemChange = (itemId) => {
    const item = fodderItems.find((i) => String(i.id) === String(itemId));
    setForm((prev) => ({
      ...prev,
      night_item_id: itemId,
      night_item_name: item ? item.item_name : '',
    }));
  };

  return (
    <>
      {/* MORNING SECTION */}
      <div className="mb-4">
        <h3 className="text-lg font-bold mb-3 border-b pb-2 text-gray-800 dark:text-gray-100">
          Morning Feeding
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Food Date</label>
            <input
              type="date"
              className="input-field"
              value={form.food_date || ''}
              onChange={(e) => setForm({ ...form, food_date: e.target.value })}
              
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Time of Day</label>
            <input type="text" className="input-field" value="Morning" readOnly />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium mb-1">Animal Tag</label>
            <select
              className="input-field"
              value={form.tag_number || ''}
              onChange={(e) => onTagChange(e.target.value)}
             
            >
              <option value="">-- Select Tag --</option>
              {cows.map((a) => (
                <option key={a.id} value={a.tag_number}>
                  {a.tag_number}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Animal Name</label>
            <select
              className="input-field"
              value={form.animal_id || ''}
              onChange={(e) => onNameChange(e.target.value)}
              
            >
              <option value="">-- Select Name --</option>
              {nameOptions.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name || `Cow #${a.tag_number}`}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium mb-1">Fodder Item</label>
            <select
              className="input-field"
              value={form.item_id || ''}
              onChange={(e) => onItemChange(e.target.value)}
             
            >
              <option value="">-- Select Fodder Item --</option>
              {fodderItems.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.item_name} (Stock: {Number(item.stock_qty ?? 0).toFixed(2)} Kg)
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Available Stock</label>
            <input
              type="text"
              className="input-field"
              readOnly
              value={selectedFodder ? `${Number(selectedFodder.stock_qty ?? 0).toFixed(2)} Kg` : ''}
              placeholder="Select an item"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium mb-1">Quantity</label>
            <input
              type="number"
              step="0.01"
              min="0"
              className="input-field"
              value={form.quantity || ''}
              onChange={(e) => setForm({ ...form, quantity: e.target.value })}
              
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Unit</label>
            <select
              className="input-field"
              value={form.unit || ''}
              onChange={(e) => setForm({ ...form, unit: e.target.value })}
              
            >
              <option value="">-- Select Unit --</option>
              {UNIT_OPTIONS.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Second Fodder Item */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 border-l-4 border-blue-300 pl-4">
          <div>
            <label className="block text-sm font-medium mb-1">Fodder Item 2</label>
            <select
              className="input-field"
              value={form.item_id_2 || ''}
              onChange={(e) => {
                const item = fodderItems.find((i) => String(i.id) === String(e.target.value));
                setForm({ ...form, item_id_2: e.target.value, item_name_2: item ? item.item_name : '' });
              }}
            >
              <option value="">-- Select Fodder Item 2 (Optional) --</option>
              {fodderItems.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.item_name} (Stock: {Number(item.stock_qty ?? 0).toFixed(2)} Kg)
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Available Stock 2</label>
            <input
              type="text"
              className="input-field"
              readOnly
              value={form.item_id_2 ? `${Number(fodderItems.find((i) => String(i.id) === String(form.item_id_2))?.stock_qty ?? 0).toFixed(2)} Kg` : ''}
              placeholder="Select an item"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium mb-1">Quantity 2</label>
            <input
              type="number"
              step="0.01"
              min="0"
              className="input-field"
              value={form.quantity_2 || ''}
              onChange={(e) => setForm({ ...form, quantity_2: e.target.value })}
              placeholder="Optional"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Unit 2</label>
            <select
              className="input-field"
              value={form.unit_2 || 'Kg'}
              onChange={(e) => setForm({ ...form, unit_2: e.target.value })}
            >
              <option value="">-- Select Unit --</option>
              {UNIT_OPTIONS.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium mb-1">Fodder Count</label>
            <input
              type="number"
              min="0"
              className="input-field"
              value={form.fodder_count || ''}
              onChange={(e) => setForm({ ...form, fodder_count: e.target.value })}
              placeholder="Enter Fodder Count"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Remarks</label>
            <textarea
              className="input-field"
              rows={2}
              value={form.remarks || ''}
              onChange={(e) => setForm({ ...form, remarks: e.target.value })}
              placeholder="Optional notes"
            />
          </div>
        </div>
      </div>

      {/* AFTERNOON SECTION */}
      <div className="mt-8 mb-4">
        <h3 className="text-lg font-bold mb-3 border-b pb-2 text-gray-800 dark:text-gray-100">
          Afternoon Feeding
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Food Date</label>
            <input
              type="date"
              className="input-field"
              value={form.afternoon_food_date || form.food_date || ''}
              onChange={(e) => setForm({ ...form, afternoon_food_date: e.target.value })}
              
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Time of Day</label>
            <input type="text" className="input-field" value="Afternoon" readOnly />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium mb-1">Animal Tag</label>
            <select
              className="input-field"
              value={form.afternoon_tag_number || ''}
              onChange={(e) => onAfternoonTagChange(e.target.value)}
              
            >
              <option value="">-- Select Tag --</option>
              {cows.map((a) => (
                <option key={a.id} value={a.tag_number}>
                  {a.tag_number}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Animal Name</label>
            <select
              className="input-field"
              value={form.afternoon_animal_id || ''}
              onChange={(e) => onAfternoonNameChange(e.target.value)}
              
            >
              <option value="">-- Select Name --</option>
              {afternoonNameOptions.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name || `Cow #${a.tag_number}`}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium mb-1">Fodder Item</label>
            <select
              className="input-field"
              value={form.afternoon_item_id || ''}
              onChange={(e) => onAfternoonItemChange(e.target.value)}
            >
              <option value="">-- Select Fodder Item --</option>
              {fodderItems.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.item_name} (Stock: {Number(item.stock_qty ?? 0).toFixed(2)} Kg)
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Available Stock</label>
            <input
              type="text"
              className="input-field"
              readOnly
              value={selectedAfternoonFodder ? `${Number(selectedAfternoonFodder.stock_qty ?? 0).toFixed(2)} Kg` : ''}
              placeholder="Select an item"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium mb-1">Quantity</label>
            <input
              type="number"
              step="0.01"
              min="0"
              className="input-field"
              value={form.afternoon_quantity || ''}
              onChange={(e) => setForm({ ...form, afternoon_quantity: e.target.value })}
              
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Unit</label>
            <select
              className="input-field"
              value={form.afternoon_unit || 'Kg'}
              onChange={(e) => setForm({ ...form, afternoon_unit: e.target.value })}
              
            >
              <option value="">-- Select Unit --</option>
              {UNIT_OPTIONS.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Second Fodder Item - Afternoon */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 border-l-4 border-blue-300 pl-4">
          <div>
            <label className="block text-sm font-medium mb-1">Fodder Item 2</label>
            <select
              className="input-field"
              value={form.afternoon_item_id_2 || ''}
              onChange={(e) => {
                const item = fodderItems.find((i) => String(i.id) === String(e.target.value));
                setForm({ ...form, afternoon_item_id_2: e.target.value, afternoon_item_name_2: item ? item.item_name : '' });
              }}
            >
              <option value="">-- Select Fodder Item 2 (Optional) --</option>
              {fodderItems.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.item_name} (Stock: {Number(item.stock_qty ?? 0).toFixed(2)} Kg)
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Available Stock 2</label>
            <input
              type="text"
              className="input-field"
              readOnly
              value={form.afternoon_item_id_2 ? `${Number(fodderItems.find((i) => String(i.id) === String(form.afternoon_item_id_2))?.stock_qty ?? 0).toFixed(2)} Kg` : ''}
              placeholder="Select an item"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium mb-1">Quantity 2</label>
            <input
              type="number"
              step="0.01"
              min="0"
              className="input-field"
              value={form.afternoon_quantity_2 || ''}
              onChange={(e) => setForm({ ...form, afternoon_quantity_2: e.target.value })}
              placeholder="Optional"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Unit 2</label>
            <select
              className="input-field"
              value={form.afternoon_unit_2 || 'Kg'}
              onChange={(e) => setForm({ ...form, afternoon_unit_2: e.target.value })}
            >
              <option value="">-- Select Unit --</option>
              {UNIT_OPTIONS.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium mb-1">Fodder Count</label>
            <input
              type="number"
              min="0"
              className="input-field"
              value={form.afternoon_fodder_count || ''}
              onChange={(e) => setForm({ ...form, afternoon_fodder_count: e.target.value })}
              placeholder="Enter Fodder Count"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Remarks</label>
            <textarea
              className="input-field"
              rows={2}
              value={form.afternoon_remarks || ''}
              onChange={(e) => setForm({ ...form, afternoon_remarks: e.target.value })}
              placeholder="Optional notes"
            />
          </div>
        </div>
      </div>

      {/* EVENING SECTION */}
      <div className="mt-8 mb-4">
        <h3 className="text-lg font-bold mb-3 border-b pb-2 text-gray-800 dark:text-gray-100">
          Evening Feeding
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Food Date</label>
            <input
              type="date"
              className="input-field"
              value={form.evening_food_date || form.food_date || ''}
              onChange={(e) => setForm({ ...form, evening_food_date: e.target.value })}
              
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Time of Day</label>
            <input type="text" className="input-field" value="Evening" readOnly />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium mb-1">Animal Tag</label>
            <select
              className="input-field"
              value={form.evening_tag_number || ''}
              onChange={(e) => onEveningTagChange(e.target.value)}
              
            >
              <option value="">-- Select Tag --</option>
              {cows.map((a) => (
                <option key={a.id} value={a.tag_number}>
                  {a.tag_number}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Animal Name</label>
            <select
              className="input-field"
              value={form.evening_animal_id || ''}
              onChange={(e) => onEveningNameChange(e.target.value)}
             
            >
              <option value="">-- Select Name --</option>
              {eveningNameOptions.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name || `Cow #${a.tag_number}`}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium mb-1">Fodder Item</label>
            <select
              className="input-field"
              value={form.evening_item_id || ''}
              onChange={(e) => onEveningItemChange(e.target.value)}
              
            >
              <option value="">-- Select Fodder Item --</option>
              {fodderItems.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.item_name} (Stock: {Number(item.stock_qty ?? 0).toFixed(2)} Kg)
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Available Stock</label>
            <input
              type="text"
              className="input-field"
              readOnly
              value={selectedEveningFodder ? `${Number(selectedEveningFodder.stock_qty ?? 0).toFixed(2)} Kg` : ''}
              placeholder="Select an item"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium mb-1">Quantity</label>
            <input
              type="number"
              step="0.01"
              min="0"
              className="input-field"
              value={form.evening_quantity || ''}
              onChange={(e) => setForm({ ...form, evening_quantity: e.target.value })}
            
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Unit</label>
            <select
              className="input-field"
              value={form.evening_unit || 'Kg'}
              onChange={(e) => setForm({ ...form, evening_unit: e.target.value })}
             
            >
              <option value="">-- Select Unit --</option>
              {UNIT_OPTIONS.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Second Fodder Item - Evening */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 border-l-4 border-blue-300 pl-4">
          <div>
            <label className="block text-sm font-medium mb-1">Fodder Item 2</label>
            <select
              className="input-field"
              value={form.evening_item_id_2 || ''}
              onChange={(e) => {
                const item = fodderItems.find((i) => String(i.id) === String(e.target.value));
                setForm({ ...form, evening_item_id_2: e.target.value, evening_item_name_2: item ? item.item_name : '' });
              }}
            >
              <option value="">-- Select Fodder Item 2 (Optional) --</option>
              {fodderItems.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.item_name} (Stock: {Number(item.stock_qty ?? 0).toFixed(2)} Kg)
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Available Stock 2</label>
            <input
              type="text"
              className="input-field"
              readOnly
              value={form.evening_item_id_2 ? `${Number(fodderItems.find((i) => String(i.id) === String(form.evening_item_id_2))?.stock_qty ?? 0).toFixed(2)} Kg` : ''}
              placeholder="Select an item"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium mb-1">Quantity 2</label>
            <input
              type="number"
              step="0.01"
              min="0"
              className="input-field"
              value={form.evening_quantity_2 || ''}
              onChange={(e) => setForm({ ...form, evening_quantity_2: e.target.value })}
              placeholder="Optional"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Unit 2</label>
            <select
              className="input-field"
              value={form.evening_unit_2 || 'Kg'}
              onChange={(e) => setForm({ ...form, evening_unit_2: e.target.value })}
            >
              <option value="">-- Select Unit --</option>
              {UNIT_OPTIONS.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium mb-1">Fodder Count</label>
            <input
              type="number"
              min="0"
              className="input-field"
              value={form.evening_fodder_count || ''}
              onChange={(e) => setForm({ ...form, evening_fodder_count: e.target.value })}
              placeholder="Enter Fodder Count"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Remarks</label>
            <textarea
              className="input-field"
              rows={2}
              value={form.evening_remarks || ''}
              onChange={(e) => setForm({ ...form, evening_remarks: e.target.value })}
              placeholder="Optional notes"
            />
          </div>
        </div>
      </div>

      {/* NIGHT SECTION */}
      <div className="mt-8 mb-4">
        <h3 className="text-lg font-bold mb-3 border-b pb-2 text-gray-800 dark:text-gray-100">
          Night Feeding
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Food Date</label>
            <input
              type="date"
              className="input-field"
              value={form.night_food_date || form.food_date || ''}
              onChange={(e) => setForm({ ...form, night_food_date: e.target.value })}
             
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Time of Day</label>
            <input type="text" className="input-field" value="Night" readOnly />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium mb-1">Animal Tag</label>
            <select
              className="input-field"
              value={form.night_tag_number || ''}
              onChange={(e) => onNightTagChange(e.target.value)}
              
            >
              <option value="">-- Select Tag --</option>
              {cows.map((a) => (
                <option key={a.id} value={a.tag_number}>
                  {a.tag_number}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Animal Name</label>
            <select
              className="input-field"
              value={form.night_animal_id || ''}
              onChange={(e) => onNightNameChange(e.target.value)}
              
            >
              <option value="">-- Select Name --</option>
              {nightNameOptions.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name || `Cow #${a.tag_number}`}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium mb-1">Fodder Item</label>
            <select
              className="input-field"
              value={form.night_item_id || ''}
              onChange={(e) => onNightItemChange(e.target.value)}
              
            >
              <option value="">-- Select Fodder Item --</option>
              {fodderItems.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.item_name} (Stock: {Number(item.stock_qty ?? 0).toFixed(2)} Kg)
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Available Stock</label>
            <input
              type="text"
              className="input-field"
              readOnly
              value={selectedNightFodder ? `${Number(selectedNightFodder.stock_qty ?? 0).toFixed(2)} Kg` : ''}
              placeholder="Select an item"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium mb-1">Quantity</label>
            <input
              type="number"
              step="0.01"
              min="0"
              className="input-field"
              value={form.night_quantity || ''}
              onChange={(e) => setForm({ ...form, night_quantity: e.target.value })}
              
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Unit</label>
            <select
              className="input-field"
              value={form.night_unit || 'Kg'}
              onChange={(e) => setForm({ ...form, night_unit: e.target.value })}
              
            >
              <option value="">-- Select Unit --</option>
              {UNIT_OPTIONS.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Second Fodder Item - Night */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 border-l-4 border-blue-300 pl-4">
          <div>
            <label className="block text-sm font-medium mb-1">Fodder Item 2</label>
            <select
              className="input-field"
              value={form.night_item_id_2 || ''}
              onChange={(e) => {
                const item = fodderItems.find((i) => String(i.id) === String(e.target.value));
                setForm({ ...form, night_item_id_2: e.target.value, night_item_name_2: item ? item.item_name : '' });
              }}
            >
              <option value="">-- Select Fodder Item 2 (Optional) --</option>
              {fodderItems.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.item_name} (Stock: {Number(item.stock_qty ?? 0).toFixed(2)} Kg)
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Available Stock 2</label>
            <input
              type="text"
              className="input-field"
              readOnly
              value={form.night_item_id_2 ? `${Number(fodderItems.find((i) => String(i.id) === String(form.night_item_id_2))?.stock_qty ?? 0).toFixed(2)} Kg` : ''}
              placeholder="Select an item"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium mb-1">Quantity 2</label>
            <input
              type="number"
              step="0.01"
              min="0"
              className="input-field"
              value={form.night_quantity_2 || ''}
              onChange={(e) => setForm({ ...form, night_quantity_2: e.target.value })}
              placeholder="Optional"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Unit 2</label>
            <select
              className="input-field"
              value={form.night_unit_2 || 'Kg'}
              onChange={(e) => setForm({ ...form, night_unit_2: e.target.value })}
            >
              <option value="">-- Select Unit --</option>
              {UNIT_OPTIONS.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium mb-1">Fodder Count</label>
            <input
              type="number"
              min="0"
              className="input-field"
              value={form.night_fodder_count || ''}
              onChange={(e) => setForm({ ...form, night_fodder_count: e.target.value })}
              placeholder="Enter Fodder Count"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Remarks</label>
            <textarea
              className="input-field"
              rows={2}
              value={form.night_remarks || ''}
              onChange={(e) => setForm({ ...form, night_remarks: e.target.value })}
              placeholder="Optional notes"
            />
          </div>
        </div>
      </div>
    </>
  );
}