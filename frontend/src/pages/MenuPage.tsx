import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Pencil, X } from 'lucide-react';
import { apiRequest } from '../shared/api';
import { MenuItem, User } from '../shared/types';

interface MenuPageProps {
  user: User;
  searchQuery?: string;
}

export const MenuPage: React.FC<MenuPageProps> = ({ user, searchQuery = '' }) => {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Pizza');
  const [price, setPrice] = useState('');
  const [imageUrl, setImageUrl] = useState('🍽️');
  const [error, setError] = useState('');

  const loadMenu = () => {
    apiRequest<MenuItem[]>('/menu')
      .then(setItems)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load menu'));
  };

  useEffect(() => {
    loadMenu();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      if (editingId !== null) {
        const updated = await apiRequest<MenuItem>(`/menu/${editingId}`, {
          method: 'PUT',
          body: JSON.stringify({
            name,
            category,
            price: Number(price),
            imageUrl
          })
        });
        setItems((prev) => prev.map((item) => (item.id === editingId ? updated : item)));
        setEditingId(null);
      } else {
        const created = await apiRequest<MenuItem>('/menu', {
          method: 'POST',
          body: JSON.stringify({
            name,
            category,
            price: Number(price),
            imageUrl
          })
        });
        setItems((prev) => [created, ...prev]);
      }
      setName('');
      setPrice('');
      setImageUrl('🍽️');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save item');
    }
  };

  const startEdit = (item: MenuItem) => {
    setEditingId(item.id);
    setName(item.name);
    setCategory(item.category);
    setPrice(String(item.price));
    setImageUrl(item.imageUrl || '🍽️');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setName('');
    setPrice('');
    setImageUrl('🍽️');
  };

  const handleDelete = async (id: number) => {
    setError('');
    try {
      await apiRequest(`/menu/${id}`, { method: 'DELETE' });
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete item');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-sedap-dark">Menu</h2>
        <p className="text-sm text-slate-500">Add and manage restaurant dishes</p>
      </div>

      {error && <div className="p-3 rounded-xl bg-rose-50 text-rose-600 text-sm">{error}</div>}

      <form
        onSubmit={handleSubmit}
        className="bg-white/75 backdrop-blur-md rounded-2xl p-6 border border-white/50 shadow-sm grid grid-cols-1 md:grid-cols-5 gap-4 items-end"
      >
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1">Dish Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Margherita"
            required
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
          >
            <option value="Pizza">Pizza</option>
            <option value="Burger">Burger</option>
            <option value="Pasta">Pasta</option>
            <option value="Salad">Salad</option>
            <option value="Drinks">Drinks</option>
            <option value="Main">Main</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1">Price ($)</label>
          <input
            type="number"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="12.50"
            required
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1">Icon</label>
          <input
            type="text"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
          />
        </div>
        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-sedap-green text-white text-sm font-semibold hover:bg-emerald-600 transition"
          >
            <Plus className="w-4 h-4" />
            {editingId !== null ? 'Save' : 'Add Dish'}
          </button>
          {editingId !== null && (
            <button
              type="button"
              onClick={cancelEdit}
              title="Cancel edit"
              className="p-2.5 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items
          .filter((item) => {
            const q = searchQuery.trim().toLowerCase();
            if (!q) return true;
            return (
              item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
            );
          })
          .map((item) => (
          <div
            key={item.id}
            className="bg-white/75 backdrop-blur-md rounded-2xl p-6 border border-white/50 shadow-sm flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              {item.imageUrl?.startsWith('http') ? (
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-16 h-16 rounded-2xl object-cover shrink-0 shadow-sm"
                />
              ) : (
                <div className="w-16 h-16 rounded-2xl bg-sedap-greenLight flex items-center justify-center text-2xl shrink-0">
                  {item.imageUrl || '🍽️'}
                </div>
              )}
              <div>
                <h3 className="font-bold text-sedap-dark">{item.name}</h3>
                <p className="text-xs text-slate-400">{item.category}</p>
                <p className="text-sm font-extrabold text-sedap-green mt-1">
                  ${item.price.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => startEdit(item)}
                title="Edit dish"
                className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 transition"
              >
                <Pencil className="w-4 h-4" />
              </button>
              {user.role === 'admin' && (
                <button
                  onClick={() => handleDelete(item.id)}
                  title="Delete dish"
                  className="p-2 rounded-xl text-rose-500 hover:bg-rose-50 transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
