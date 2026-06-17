import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { dailyFoodAPI, animalsAPI } from '../services/api';
import { Search, Trash2, Beef, Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import AdminTablePanel from '../components/layout/AdminTablePanel';
import DailyFoodModal from '../components/animals/DailyFoodModal';
import { getInitialDailyFoodForm, buildDailyFoodPayloads } from '../utils/dailyFoodForm';

const TABLE_FIELDS = [
  { key: 'id', label: 'ID' },
  { key: 'food_date', label: 'Food Date' },
  { key: 'time_of_day', label: 'Time of Day' },
  { key: 'tag_number', label: 'Animal Tag' },
  { key: 'animal_name', label: 'Animal Name' },
  { key: 'item_name', label: 'Item 1' },
  { key: 'quantity', label: 'Qty 1' },
  { key: 'unit', label: 'Unit 1' },
  { key: 'item_name_2', label: 'Item 2' },
  { key: 'quantity_2', label: 'Qty 2' },
  { key: 'unit_2', label: 'Unit 2' },
  { key: 'fodder_count', label: 'Fodder Count' },
  { key: 'remarks', label: 'Remarks' },
  { key: 'created_at', label: 'Created At' },
  { key: 'updated_at', label: 'Updated At' },
];

export default function DailyFood() {
  const [records, setRecords] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [animals, setAnimals] = useState([]);
  const [fodderItems, setFodderItems] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(getInitialDailyFoodForm());

  const load = async () => {
    setLoading(true);
    try {
      const [listRes, animRes, itemsRes] = await Promise.all([
        dailyFoodAPI.list({ limit: 100 }),
        animalsAPI.list({ limit: 200 }),
        dailyFoodAPI.listItems()
      ]);
      setRecords(listRes.data?.records || []);
      setAnimals(animRes.data?.animals || []);
      setFodderItems(itemsRes.data?.items || []);
    } catch {
      toast.error('Failed to load records');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payloads = buildDailyFoodPayloads(form);
    
    if (payloads.length === 0) {
      toast.error('Please fill at least one complete feeding record (Morning, Afternoon, Evening, or Night).');
      return;
    }

    setSaving(true);
    try {
      for (const p of payloads) {
        await dailyFoodAPI.create(p);
      }
      toast.success(`${payloads.length} daily food record(s) saved successfully!`);
      setShowModal(false);
      setForm(getInitialDailyFoodForm());
      await load();
    } catch (err) {
      const msg = err.response?.data?.error || 'Error saving records';
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this record?')) return;
    try {
      await dailyFoodAPI.delete(id);
      toast.success('Deleted');
      await load();
    } catch {
      toast.error('Could not delete');
    }
  };

  const filtered = records.filter((r) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      String(r.id || '').toLowerCase().includes(q) ||
      String(r.animal_name || '').toLowerCase().includes(q) ||
      String(r.tag_number || '').toLowerCase().includes(q) ||
      String(r.food_date || '').includes(q) ||
      String(r.item_name || '').toLowerCase().includes(q) ||
      String(r.item_name_2 || '').toLowerCase().includes(q) ||
      String(r.time_of_day || '').toLowerCase().includes(q) ||
      String(r.item_id || '').toLowerCase().includes(q) ||
      String(r.item_id_2 || '').toLowerCase().includes(q) ||
      String(r.animal_id || '').toLowerCase().includes(q) ||
      String(r.fodder_count || '').toLowerCase().includes(q) ||
      String(r.remarks || '').toLowerCase().includes(q)
    );
  });

  const renderCell = (fieldKey, record) => {
    switch (fieldKey) {
      case 'animal_name':
        return (
          <span className="inline-flex items-center gap-2">
            <Beef size={14} style={{ color: '#10b981' }} />
            {record.animal_name || '—'}
          </span>
        );
      case 'fodder_count':
        return (record.fodder_count !== null && record.fodder_count !== undefined && record.fodder_count !== 'null' && record.fodder_count !== '') ? record.fodder_count : '—';
      case 'remarks':
        return record.remarks || '—';
      case 'quantity':
        return record.quantity != null ? record.quantity : '—';
      case 'quantity_2':
        return record.quantity_2 != null ? record.quantity_2 : '—';
      case 'item_name':
        return record.item_name || '—';
      case 'item_name_2':
        return record.item_name_2 || '—';
      case 'unit':
        return record.unit || '—';
      case 'unit_2':
        return record.unit_2 || '—';
      case 'time_of_day':
        return record.time_of_day || '—';
      case 'food_date':
        return record.food_date || '—';
      case 'tag_number':
        return record.tag_number || '—';
      case 'created_at':
        return record.created_at ? new Date(record.created_at).toLocaleString() : '—';
      case 'updated_at':
        return record.updated_at ? new Date(record.updated_at).toLocaleString() : '—';
      case 'animal_id':
      case 'item_id':
      case 'item_id_2':
      case 'id':
        return record[fieldKey] != null ? record[fieldKey] : '—';
      default:
        return record[fieldKey] || '—';
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="admin-page">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text)' }}>
            Daily Food Records
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
            Log new entries from All Animals → Daily Food
          </p>
        </div>
        <button
          type="button"
          className="btn-primary flex items-center gap-2"
          onClick={() => {
            setForm(getInitialDailyFoodForm());
            setShowModal(true);
          }}
        >
          <Plus size={16} />
          Daily Food Log
        </button>
      </div>

      <AdminTablePanel
        noPadding
        toolbar={
          <div
            className="p-4 border-b flex flex-wrap items-center justify-between gap-3"
            style={{ borderColor: 'var(--border)' }}
          >
            <h2 className="text-lg font-semibold" style={{ color: 'var(--text)' }}>
              Recent Records
            </h2>
            <div className="relative w-full max-w-xs">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2"
                style={{ color: 'var(--text-soft)' }}
              />
              <input
                className="input-field pl-9 text-sm w-full"
                placeholder="Search records..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] admin-data-table">
            <thead>
              <tr style={{ background: 'var(--surface-2)', color: 'var(--text-muted)' }}>
                {TABLE_FIELDS.map((f) => (
                  <th
                    key={f.key}
                    className="text-left px-4 py-3 text-xs font-semibold uppercase whitespace-nowrap"
                  >
                    {f.label}
                  </th>
                ))}
                <th className="text-right px-4 py-3 text-xs font-semibold uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={TABLE_FIELDS.length + 1} className="text-center py-12">
                    Loading...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={TABLE_FIELDS.length + 1}
                    className="text-center py-12"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    No daily food records yet
                  </td>
                </tr>
              ) : (
                filtered.map((r) => (
                  <tr key={r.id} className="border-t" style={{ borderColor: 'var(--border)' }}>
                    {TABLE_FIELDS.map((field) => (
                      <td
                        key={field.key}
                        className="px-4 py-3 text-sm whitespace-nowrap"
                        style={field.key === 'remarks' ? { maxWidth: '200px' } : undefined}
                      >
                        {renderCell(field.key, r)}
                      </td>
                    ))}
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => handleDelete(r.id)}
                        className="p-2 rounded-lg hover:bg-red-50"
                        style={{ color: '#ef4444' }}
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </AdminTablePanel>

      {showModal && (
        <DailyFoodModal
          form={form}
          setForm={setForm}
          animals={animals}
          fodderItems={fodderItems}
          onSubmit={handleSubmit}
          onClose={() => setShowModal(false)}
          saving={saving}
        />
      )}
    </motion.div>
  );
}
