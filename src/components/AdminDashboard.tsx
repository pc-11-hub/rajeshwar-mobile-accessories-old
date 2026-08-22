import { useEffect, useState, useCallback } from 'react';
import { Session } from '@supabase/supabase-js';
import { Upload, Trash2, LogOut, Loader2, X, CheckCircle2, Image as ImageIcon, Pencil } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Category, Product } from '@/lib/types';

interface Props {
  session: Session;
}

const CONDITIONS = ['Like New', 'Good', 'Fair'];

export default function AdminDashboard({ session }: Props) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCat, setSelectedCat] = useState<string>('');
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingCats, setLoadingCats] = useState(true);
  const [loadingProducts, setLoadingProducts] = useState(false);

  // Upload form state
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [condition, setCondition] = useState('');
  const [brand, setBrand] = useState('');
  const [ram, setRam] = useState('');
  const [storage, setStorage] = useState('');
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Edit modal state
  const [editing, setEditing] = useState<Product | null>(null);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('categories').select('*').order('sort_order');
      setCategories(data || []);
      if (data && data.length > 0) setSelectedCat(data[0].id);
      setLoadingCats(false);
    })();
  }, []);

  const loadProducts = useCallback(async () => {
    if (!selectedCat) return;
    setLoadingProducts(true);
    const { data } = await supabase
      .from('products')
      .select('*')
      .eq('category_id', selectedCat)
      .order('created_at', { ascending: false });
    setProducts(data || []);
    setLoadingProducts(false);
  }, [selectedCat]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const selectedCategory = categories.find((c) => c.id === selectedCat);
  const isSecondHand = selectedCategory?.slug === 'second-hand-mobiles';

  const resetForm = () => {
    setName('');
    setPrice('');
    setDescription('');
    setImageFile(null);
    setImagePreview(null);
    setCondition('');
    setBrand('');
    setRam('');
    setStorage('');
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCat || !name.trim() || !imageFile) {
      setMessage({ type: 'error', text: 'Please fill in the name and select a photo.' });
      return;
    }
    setUploading(true);
    setMessage(null);

    try {
      const ext = imageFile.name.split('.').pop()?.toLowerCase() || 'jpg';
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const filePath = `${selectedCat}/${fileName}`;

      const { error: upErr } = await supabase.storage
        .from('product-images')
        .upload(filePath, imageFile, { cacheControl: '3600', upsert: false });

      if (upErr) throw upErr;

      const { data: urlData } = supabase.storage
        .from('product-images')
        .getPublicUrl(filePath);

      const { error: insErr } = await supabase.from('products').insert({
        category_id: selectedCat,
        name: name.trim(),
        price: price.trim() || null,
        description: description.trim() || null,
        image_url: urlData.publicUrl,
        condition: isSecondHand ? condition || null : null,
        brand: isSecondHand ? brand.trim() || null : null,
        ram: isSecondHand ? ram.trim() || null : null,
        storage: isSecondHand ? storage.trim() || null : null,
      });

      if (insErr) throw insErr;

      setMessage({ type: 'success', text: 'Product added successfully!' });
      resetForm();
      loadProducts();
    } catch (err) {
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Upload failed. Please try again.' });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (product: Product) => {
    if (!confirm(`Delete "${product.name}"? This cannot be undone.`)) return;
    const { error } = await supabase.from('products').delete().eq('id', product.id);
    if (error) {
      setMessage({ type: 'error', text: error.message });
      return;
    }
    if (product.image_url && product.image_url.includes('product-images')) {
      const url = new URL(product.image_url);
      const idx = url.pathname.indexOf('product-images/');
      if (idx !== -1) {
        const filePath = decodeURIComponent(url.pathname.slice(idx + 'product-images/'.length));
        await supabase.storage.from('product-images').remove([filePath]);
      }
    }
    setMessage({ type: 'success', text: 'Product deleted.' });
    loadProducts();
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  if (loadingCats) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-[#0a1733] sm:text-2xl">Admin Dashboard</h1>
          <p className="text-sm text-gray-500">Signed in as {session.user.email}</p>
        </div>
        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-600 transition hover:bg-gray-200"
        >
          <LogOut className="h-4 w-4" /> Logout
        </button>
      </div>

      {message && (
        <div className={`mb-4 flex items-start justify-between gap-2 rounded-lg px-4 py-3 text-sm ${
          message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'
        }`}>
          <span className="flex items-center gap-2">
            {message.type === 'success' && <CheckCircle2 className="h-4 w-4" />}
            {message.text}
          </span>
          <button onClick={() => setMessage(null)} className="shrink-0"><X className="h-4 w-4" /></button>
        </div>
      )}

      {/* Category tabs */}
      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setSelectedCat(c.id)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
              selectedCat === c.id
                ? 'bg-[#0a1733] text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Upload form */}
        <div className="rounded-xl bg-white p-6 shadow-md ring-1 ring-gray-100">
          <h2 className="mb-4 flex items-center gap-2 text-sm font-bold text-[#0a1733]">
            <Upload className="h-4 w-4 text-orange-500" /> Add New Product
            {selectedCategory && <span className="font-normal text-gray-400">— {selectedCategory.name}</span>}
          </h2>
          <form onSubmit={handleUpload} className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-600">Product Name *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none ring-orange-400 focus:ring-2"
                placeholder="e.g. Designer Back Cover for iPhone 14"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-gray-600">Price (optional)</label>
                <input
                  type="text"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none ring-orange-400 focus:ring-2"
                  placeholder="Rs. 250"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-gray-600">Short Description</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none ring-orange-400 focus:ring-2"
                  placeholder="Premium quality, slim fit"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-600">Product Photo *</label>
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 py-6 transition hover:border-orange-400 hover:bg-orange-50/50">
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="max-h-32 rounded-lg object-contain" />
                ) : (
                  <>
                    <ImageIcon className="h-8 w-8 text-gray-400" />
                    <span className="mt-2 text-xs text-gray-500">Click to select an image</span>
                  </>
                )}
                <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
              </label>
            </div>

            {isSecondHand && (
              <div className="space-y-3 rounded-lg bg-orange-50/50 p-4">
                <p className="text-xs font-bold text-orange-600">Second-hand mobile details</p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-gray-600">Condition</label>
                    <select
                      value={condition}
                      onChange={(e) => setCondition(e.target.value)}
                      className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none ring-orange-400 focus:ring-2"
                    >
                      <option value="">Select...</option>
                      {CONDITIONS.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-gray-600">Brand</label>
                    <input
                      type="text"
                      value={brand}
                      onChange={(e) => setBrand(e.target.value)}
                      className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none ring-orange-400 focus:ring-2"
                      placeholder="Samsung, Xiaomi..."
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-gray-600">RAM</label>
                    <input
                      type="text"
                      value={ram}
                      onChange={(e) => setRam(e.target.value)}
                      className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none ring-orange-400 focus:ring-2"
                      placeholder="4 GB"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-gray-600">Storage</label>
                    <input
                      type="text"
                      value={storage}
                      onChange={(e) => setStorage(e.target.value)}
                      className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none ring-orange-400 focus:ring-2"
                      placeholder="64 GB"
                    />
                  </div>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={uploading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:opacity-50"
            >
              {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
              {uploading ? 'Uploading...' : 'Add Product'}
            </button>
          </form>
        </div>

        {/* Product list for this category */}
        <div className="rounded-xl bg-white p-6 shadow-md ring-1 ring-gray-100">
          <h2 className="mb-4 text-sm font-bold text-[#0a1733]">
            Products in {selectedCategory?.name}
            <span className="ml-2 text-gray-400">({products.length})</span>
          </h2>
          {loadingProducts ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-gray-400" />
            </div>
          ) : products.length === 0 ? (
            <div className="py-12 text-center text-sm text-gray-400">
              No products yet. Add your first one using the form.
            </div>
          ) : (
            <div className="max-h-[600px] space-y-3 overflow-y-auto pr-1">
              {products.map((p) => (
                <div key={p.id} className="flex items-center gap-3 rounded-lg border border-gray-100 p-3">
                  <img src={p.image_url} alt={p.name} className="h-14 w-14 shrink-0 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[#0a1733]">{p.name}</p>
                    {p.price && <p className="text-xs text-orange-500">{p.price}</p>}
                    {p.description && <p className="truncate text-xs text-gray-400">{p.description}</p>}
                  </div>
                  <button
                    onClick={() => setEditing(p)}
                    className="shrink-0 rounded-lg p-2 text-blue-500 transition hover:bg-blue-50"
                    aria-label="Edit"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(p)}
                    className="shrink-0 rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                    aria-label="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {editing && (
        <EditModal
          product={editing}
          isSecondHand={isSecondHand}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            loadProducts();
          }}
        />
      )}
    </div>
  );
}

/* ---------- Edit Modal ---------- */

interface EditProps {
  product: Product;
  isSecondHand: boolean;
  onClose: () => void;
  onSaved: () => void;
}

function EditModal({ product, isSecondHand, onClose, onSaved }: EditProps) {
  const [name, setName] = useState(product.name);
  const [price, setPrice] = useState(product.price || '');
  const [description, setDescription] = useState(product.description || '');
  const [condition, setCondition] = useState(product.condition || '');
  const [brand, setBrand] = useState(product.brand || '');
  const [ram, setRam] = useState(product.ram || '');
  const [storage, setStorage] = useState(product.storage || '');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState(product.image_url);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Product name is required.');
      return;
    }
    setSaving(true);
    setError(null);

    try {
      let imageUrl = product.image_url;

      if (imageFile) {
        const ext = imageFile.name.split('.').pop()?.toLowerCase() || 'jpg';
        const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
        const filePath = `${product.category_id}/${fileName}`;

        const { error: upErr } = await supabase.storage
          .from('product-images')
          .upload(filePath, imageFile, { cacheControl: '3600', upsert: false });
        if (upErr) throw upErr;

        const { data: urlData } = supabase.storage
          .from('product-images')
          .getPublicUrl(filePath);
        imageUrl = urlData.publicUrl;

        if (product.image_url && product.image_url.includes('product-images')) {
          const url = new URL(product.image_url);
          const idx = url.pathname.indexOf('product-images/');
          if (idx !== -1) {
            const oldPath = decodeURIComponent(url.pathname.slice(idx + 'product-images/'.length));
            await supabase.storage.from('product-images').remove([oldPath]);
          }
        }
      }

      const { error: updErr } = await supabase
        .from('products')
        .update({
          name: name.trim(),
          price: price.trim() || null,
          description: description.trim() || null,
          image_url: imageUrl,
          condition: isSecondHand ? condition || null : null,
          brand: isSecondHand ? brand.trim() || null : null,
          ram: isSecondHand ? ram.trim() || null : null,
          storage: isSecondHand ? storage.trim() || null : null,
        })
        .eq('id', product.id);

      if (updErr) throw updErr;

      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/60 p-4 pt-10" onClick={onClose}>
      <div
        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-base font-bold text-[#0a1733]">
            <Pencil className="h-4 w-4 text-blue-500" /> Edit Product
          </h2>
          <button onClick={onClose} className="rounded-full p-1.5 text-gray-400 hover:bg-gray-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-600">Product Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none ring-orange-400 focus:ring-2"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-600">Price</label>
              <input
                type="text"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none ring-orange-400 focus:ring-2"
                placeholder="Rs. 250"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-600">Short Description</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none ring-orange-400 focus:ring-2"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-600">Product Photo</label>
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 py-4 transition hover:border-orange-400 hover:bg-orange-50/50">
              {imagePreview ? (
                <img src={imagePreview} alt="Preview" className="max-h-28 rounded-lg object-contain" />
              ) : (
                <>
                  <ImageIcon className="h-7 w-7 text-gray-400" />
                  <span className="mt-1 text-xs text-gray-500">Click to change image</span>
                </>
              )}
              <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
            </label>
          </div>

          {isSecondHand && (
            <div className="space-y-3 rounded-lg bg-orange-50/50 p-4">
              <p className="text-xs font-bold text-orange-600">Second-hand mobile details</p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-gray-600">Condition</label>
                  <select
                    value={condition}
                    onChange={(e) => setCondition(e.target.value)}
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none ring-orange-400 focus:ring-2"
                  >
                    <option value="">Select...</option>
                    {CONDITIONS.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-gray-600">Brand</label>
                  <input
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none ring-orange-400 focus:ring-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-gray-600">RAM</label>
                  <input
                    type="text"
                    value={ram}
                    onChange={(e) => setRam(e.target.value)}
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none ring-orange-400 focus:ring-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-gray-600">Storage</label>
                  <input
                    type="text"
                    value={storage}
                    onChange={(e) => setStorage(e.target.value)}
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none ring-orange-400 focus:ring-2"
                  />
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="rounded-lg bg-red-50 px-4 py-3 text-xs text-red-600">{error}</div>
          )}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg bg-gray-100 px-4 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:opacity-50"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
