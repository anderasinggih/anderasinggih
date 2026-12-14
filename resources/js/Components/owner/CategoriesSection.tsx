import { useState } from 'react';
import { router } from '@inertiajs/react';
import { Plus, Trash2, Edit3, Check, X } from 'lucide-react';
import { CategoryItem } from '@/types/portfolio';

interface CategoriesSectionProps {
  categories: CategoryItem[];
}

export function CategoriesSection({ categories }: CategoriesSectionProps) {
  const [newName, setNewName] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingName, setEditingName] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    router.post('/owner/categories', { name: trimmed }, {
      preserveScroll: true,
      onSuccess: () => setNewName(''),
    });
  };

  const handleUpdate = (id: number) => {
    const trimmed = editingName.trim();
    if (!trimmed) return;
    router.put(`/owner/categories/${id}`, { name: trimmed }, {
      preserveScroll: true,
      onSuccess: () => {
        setEditingId(null);
        setEditingName('');
      },
    });
  };

  const handleDelete = (id: number, name: string) => {
    if (!window.confirm(`Delete category "${name}"?`)) return;
    router.delete(`/owner/categories/${id}`, { preserveScroll: true });
  };

  return (
    <div className="space-y-5">
      <form onSubmit={handleAdd} className="studio-card p-4 flex gap-2">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="New category name..."
          className="studio-input"
        />
        <button type="submit" disabled={!newName.trim()} className="studio-btn-primary shrink-0">
          <Plus className="h-4 w-4" />
          <span>Add</span>
        </button>
      </form>

      <div className="studio-card divide-y divide-white/[0.06] overflow-hidden">
        {categories.length === 0 ? (
          <p className="p-6 text-center font-sans text-sm text-white/45">No categories configured.</p>
        ) : (
          categories.map((cat) => (
            <div key={cat.id} className="flex items-center justify-between gap-3 px-4 py-3.5">
              {editingId === cat.id ? (
                <div className="flex flex-1 items-center gap-2">
                  <input
                    type="text"
                    value={editingName}
                    onChange={(e) => setEditingName(e.target.value)}
                    className="studio-input py-1.5"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => handleUpdate(cat.id)}
                    className="p-2 rounded-lg text-white hover:bg-white/10 cursor-pointer"
                  >
                    <Check className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingId(null)}
                    className="p-2 rounded-lg text-white/50 hover:text-white cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <>
                  <div>
                    <p className="font-sans text-sm text-white">{cat.name}</p>
                    <p className="font-sans text-xs text-white/40">/{cat.slug}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(cat.id);
                        setEditingName(cat.name);
                      }}
                      className="p-2 rounded-lg text-white/45 hover:text-white hover:bg-white/[0.06] cursor-pointer"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(cat.id, cat.name)}
                      className="p-2 rounded-lg text-white/45 hover:text-red-400 hover:bg-white/[0.06] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
