import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Badge from '../ui/Badge.jsx';
import Button from '../ui/Button.jsx';
import Skeleton from '../ui/Skeleton.jsx';
import ToastProvider, { useToast } from '../ui/Toast.jsx';
import { Search, Plus, Filter, ArrowUpDown, RefreshCw, CheckSquare, Square, Trash2, X } from 'lucide-react';

const RetailerInventoryContent = () => {
  const toast = useToast();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStock, setFilterStock] = useState('all');
  const [selectedIds, setSelectedIds] = useState([]);

  // States for CRUD Modals and form fields
  const [categories, setCategories] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('add'); // 'add' | 'edit'
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState('');

  // Form inputs
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [brand, setBrand] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [category, setCategory] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const fetchInventory = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/products?limit=50');
      if (res.data?.success) {
        setProducts(res.data.data || []);
      }
    } catch (err) {
      console.error('Error fetching inventory products:', err);
      // Fallback mocks
      setProducts([
        { _id: '1', title: 'Wireless Noise-Cancelling Headphones', brand: 'Sony', price: 299, countInStock: 3, category: { name: 'Electronics' } },
        { _id: '2', title: 'Premium Leather Smart Wallet', brand: 'Bellroy', price: 89, countInStock: 1, category: { name: 'Fashion' } },
        { _id: '3', title: 'Ergonomic Standing Office Desk', brand: 'ApexDesk', price: 549, countInStock: 12, category: { name: 'Home' } },
        { _id: '4', title: 'Matte Liquid Lipstick Set', brand: 'Fenty Beauty', price: 45, countInStock: 0, category: { name: 'Beauty' } },
        { _id: '5', title: 'Active Sports Running Shoe', brand: 'Nike', price: 120, countInStock: 25, category: { name: 'Fashion' } }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get('/api/products/categories');
      if (res.data?.success) {
        setCategories(res.data.data || []);
      }
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  useEffect(() => {
    fetchInventory();
    fetchCategories();
  }, []);

  const handleSelectAll = () => {
    if (selectedIds.length === filteredProducts.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredProducts.map(p => p._id));
    }
  };

  const handleSelectOne = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(item => item !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleOpenModal = (type, product = null) => {
    setModalType(type);
    setFormError('');
    if (type === 'edit' && product) {
      setSelectedProduct(product);
      setTitle(product.title || '');
      setDescription(product.description || '');
      setBrand(product.brand || '');
      setPrice(product.price?.toString() || '');
      const currentStock = product.countInStock ?? product.variants?.reduce((sum, v) => sum + (v.stock || 0), 0) ?? 0;
      setStock(currentStock.toString());
      setCategory(product.category?._id || product.category || '');
      setImageUrl(product.images?.[0] || '');
    } else {
      setSelectedProduct(null);
      setTitle('');
      setDescription('');
      setBrand('');
      setPrice('');
      setStock('0');
      setCategory('');
      setImageUrl('');
    }
    setIsModalOpen(true);
  };

  const handleOpenDeleteModal = (product) => {
    setSelectedProduct(product);
    setIsDeleteModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    // Validation
    if (!title.trim() || !description.trim() || !brand.trim() || !price || !category || !imageUrl.trim()) {
      setFormError('Please fill in all required fields.');
      return;
    }

    if (isNaN(price) || Number(price) <= 0) {
      setFormError('Price must be a positive number.');
      return;
    }

    if (isNaN(stock) || Number(stock) < 0 || !Number.isInteger(Number(stock))) {
      setFormError('Stock must be a non-negative integer.');
      return;
    }

    setFormLoading(true);

    try {
      if (modalType === 'add') {
        const payload = {
          title: title.trim(),
          description: description.trim(),
          brand: brand.trim(),
          price: Number(price),
          category,
          images: [imageUrl.trim()],
          variants: [
            {
              size: 'Standard',
              color: 'Standard',
              sku: `SKU-${Date.now()}`,
              stock: Number(stock)
            }
          ]
        };

        const res = await axios.post('/api/products', payload);
        if (res.data?.success) {
          toast.success('Product Added', 'Product has been created successfully.');
          setIsModalOpen(false);
          fetchInventory();
        }
      } else {
        const existingVariants = selectedProduct.variants || [];
        const updatedVariants = existingVariants.length > 0
          ? existingVariants.map((v, i) => i === 0 ? { ...v, stock: Number(stock) } : v)
          : [{ size: 'Standard', color: 'Standard', sku: `SKU-${Date.now()}`, stock: Number(stock) }];

        const payload = {
          title: title.trim(),
          description: description.trim(),
          brand: brand.trim(),
          price: Number(price),
          category,
          images: [imageUrl.trim()],
          variants: updatedVariants
        };

        const res = await axios.put(`/api/products/${selectedProduct._id}`, payload);
        if (res.data?.success) {
          toast.success('Product Updated', 'Product changes have been saved.');
          setIsModalOpen(false);
          fetchInventory();
        }
      }
    } catch (err) {
      console.error('Error saving product:', err);
      setFormError(err.response?.data?.message || 'Failed to save product. Please try again.');
      toast.error('Operation Failed', err.response?.data?.message || 'Could not save product.');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedProduct) return;
    setFormLoading(true);
    try {
      const res = await axios.delete(`/api/products/${selectedProduct._id}`);
      if (res.data?.success || res.status === 200) {
        toast.success('Product Deleted', 'Product has been removed from inventory.');
        setIsDeleteModalOpen(false);
        setSelectedProduct(null);
        fetchInventory();
      }
    } catch (err) {
      console.error('Error deleting product:', err);
      toast.error('Deletion Failed', err.response?.data?.message || 'Could not delete product.');
    } finally {
      setFormLoading(false);
    }
  };

  const handleBulkDelete = async () => {
    if (!window.confirm(`Are you sure you want to delete ${selectedIds.length} selected product(s)?`)) {
      return;
    }
    setLoading(true);
    try {
      await Promise.all(selectedIds.map(id => axios.delete(`/api/products/${id}`)));
      toast.success('Products Deleted', `${selectedIds.length} products deleted successfully.`);
      setSelectedIds([]);
      fetchInventory();
    } catch (err) {
      console.error('Error deleting products:', err);
      toast.error('Deletion Failed', err.response?.data?.message || 'Could not delete selected products.');
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(prod => {
    const matchesSearch = prod.title?.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          prod.brand?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const stock = prod.countInStock ?? prod.variants?.reduce((sum, v) => sum + (v.stock || 0), 0) ?? 0;
    if (filterStock === 'inStock') return matchesSearch && stock > 5;
    if (filterStock === 'lowStock') return matchesSearch && stock > 0 && stock <= 5;
    if (filterStock === 'outOfStock') return matchesSearch && stock === 0;
    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Controls Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        {/* Search & Filter */}
        <div className="flex flex-1 items-center space-x-3 max-w-lg">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              type="text"
              placeholder="Search inventory products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white dark:bg-zinc-900 text-neutral-855 dark:text-neutral-100 placeholder-neutral-400 rounded-full py-2 pl-10 pr-4 text-sm border border-neutral-250 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
            />
          </div>
          
          <select
            value={filterStock}
            onChange={(e) => setFilterStock(e.target.value)}
            className="bg-white dark:bg-zinc-900 border border-neutral-250 dark:border-zinc-800 rounded-full py-2 px-4 text-xs font-semibold focus:outline-none text-neutral-700 dark:text-neutral-300"
          >
            <option value="all">All Stocks</option>
            <option value="inStock">In Stock ({'>'}5)</option>
            <option value="lowStock">Low Stock (1-5)</option>
            <option value="outOfStock">Out of Stock (0)</option>
          </select>
        </div>

        {/* Buttons */}
        <div className="flex items-center space-x-3">
          <Button variant="secondary" size="sm" onClick={fetchInventory} className="flex items-center space-x-1.5">
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Refresh</span>
          </Button>
          <Button variant="primary" size="sm" onClick={() => handleOpenModal('add')} className="flex items-center space-x-1.5">
            <Plus className="w-3.5 h-3.5" />
            <span>Add Product</span>
          </Button>
        </div>
      </div>

      {/* Bulk Actions Panel */}
      {selectedIds.length > 0 && (
        <div className="bg-purple-50 dark:bg-zinc-850 border border-purple-100 dark:border-zinc-800 rounded-2xl p-4 flex items-center justify-between transition-all duration-300">
          <span className="text-xs font-bold text-purple-700 dark:text-purple-300">
            {selectedIds.length} product(s) selected
          </span>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" className="text-xs py-1" onClick={() => setSelectedIds([])}>
              Cancel
            </Button>
            <Button variant="danger" size="sm" className="text-xs py-1" onClick={handleBulkDelete}>
              Delete Selected
            </Button>
          </div>
        </div>
      )}

      {/* Product Inventory Table */}
      <div className="bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-855 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-neutral-50 dark:bg-zinc-955/50 text-neutral-450 dark:text-neutral-400 font-semibold border-b border-neutral-200 dark:border-zinc-855">
              <tr>
                <th className="py-4 px-5 w-12 text-center">
                  <button onClick={handleSelectAll} className="text-neutral-400 hover:text-purple-600">
                    {selectedIds.length === filteredProducts.length && filteredProducts.length > 0 ? (
                      <CheckSquare className="w-4 h-4 fill-purple-100 dark:fill-purple-950/20 text-purple-650" />
                    ) : (
                      <Square className="w-4 h-4" />
                    )}
                  </button>
                </th>
                <th className="py-4 px-4">Product details</th>
                <th className="py-4 px-4">Category</th>
                <th className="py-4 px-4">Price</th>
                <th className="py-4 px-4">Stock Levels</th>
                <th className="py-4 px-4">Status</th>
                <th className="py-4 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-zinc-850/50">
              {loading ? (
                Array.from({ length: 4 }).map((_, idx) => (
                  <tr key={idx}>
                    <td className="py-5 px-5"><Skeleton className="w-4 h-4 mx-auto rounded" /></td>
                    <td className="py-5 px-4"><Skeleton className="w-48 h-4 rounded" /></td>
                    <td className="py-5 px-4"><Skeleton className="w-20 h-4 rounded" /></td>
                    <td className="py-5 px-4"><Skeleton className="w-12 h-4 rounded" /></td>
                    <td className="py-5 px-4"><Skeleton className="w-16 h-4 rounded" /></td>
                    <td className="py-5 px-4"><Skeleton className="w-16 h-4 rounded" /></td>
                    <td className="py-5 px-4 text-right"><Skeleton className="w-10 h-4 ml-auto rounded" /></td>
                  </tr>
                ))
              ) : filteredProducts.length > 0 ? (
                filteredProducts.map((prod) => {
                  const isSelected = selectedIds.includes(prod._id);
                  const stock = prod.countInStock ?? prod.variants?.reduce((sum, v) => sum + (v.stock || 0), 0) ?? 0;
                  return (
                    <tr key={prod._id} className={`hover:bg-neutral-50/50 dark:hover:bg-zinc-850/20 transition-colors ${isSelected ? 'bg-purple-50/20 dark:bg-purple-950/5' : ''}`}>
                      <td className="py-4 px-5 text-center">
                        <button onClick={() => handleSelectOne(prod._id)} className="text-neutral-400 hover:text-purple-600">
                          {isSelected ? (
                            <CheckSquare className="w-4 h-4 fill-purple-100 dark:fill-purple-950/20 text-purple-650" />
                          ) : (
                            <Square className="w-4 h-4" />
                          )}
                        </button>
                      </td>
                      <td className="py-4 px-4">
                        <div className="font-semibold text-neutral-850 dark:text-neutral-100 line-clamp-1">{prod.title}</div>
                        <div className="text-xs text-neutral-450 dark:text-neutral-400">{prod.brand}</div>
                      </td>
                      <td className="py-4 px-4 text-neutral-600 dark:text-neutral-350">{prod.category?.name || 'General'}</td>
                      <td className="py-4 px-4 font-semibold text-neutral-800 dark:text-neutral-100">${prod.price}</td>
                      <td className="py-4 px-4 font-semibold text-neutral-650 dark:text-neutral-300">{stock} units</td>
                      <td className="py-4 px-4">
                        <Badge
                          variant={
                            stock > 5 ? 'success' : stock > 0 ? 'warning' : 'danger'
                          }
                        >
                          {stock > 5 ? 'In Stock' : stock > 0 ? 'Low Stock' : 'Out of Stock'}
                        </Badge>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <div className="flex justify-end space-x-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="text-xs font-semibold py-1 px-3"
                            onClick={() => handleOpenModal('edit', prod)}
                          >
                            Edit
                          </Button>
                          <Button 
                            variant="danger" 
                            size="sm" 
                            className="text-xs font-semibold py-1 px-3"
                            onClick={() => handleOpenDeleteModal(prod)}
                          >
                            Delete
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="7" className="text-center py-12 text-neutral-450 dark:text-neutral-400 font-medium">
                    No matching products found in inventory.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-zinc-900 border border-neutral-250 dark:border-zinc-800 rounded-3xl w-full max-w-lg p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto relative">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute right-4 top-4 p-1 hover:bg-neutral-100 dark:hover:bg-zinc-800 rounded-full text-neutral-450 hover:text-neutral-600 dark:hover:text-neutral-200"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-bold text-neutral-850 dark:text-neutral-100">
              {modalType === 'add' ? 'Add New Product' : 'Edit Product'}
            </h3>

            {formError && (
              <div className="bg-red-50 dark:bg-red-955/20 text-red-650 p-3 rounded-xl text-xs border border-red-200 dark:border-red-900">
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-neutral-550 dark:text-neutral-450 mb-1">Product Title *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Wireless Noise-Cancelling Headphones"
                  className="w-full bg-neutral-50 dark:bg-zinc-955 text-neutral-800 dark:text-neutral-100 placeholder-neutral-400 rounded-xl py-2 px-3 text-sm border border-neutral-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-550 dark:text-neutral-450 mb-1">Description *</label>
                <textarea
                  required
                  rows="3"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the product details..."
                  className="w-full bg-neutral-50 dark:bg-zinc-955 text-neutral-800 dark:text-neutral-100 placeholder-neutral-400 rounded-xl py-2 px-3 text-sm border border-neutral-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-purple-500/50 resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-550 dark:text-neutral-450 mb-1">Brand *</label>
                  <input
                    type="text"
                    required
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="e.g. Sony"
                    className="w-full bg-neutral-50 dark:bg-zinc-955 text-neutral-800 dark:text-neutral-100 placeholder-neutral-400 rounded-xl py-2 px-3 text-sm border border-neutral-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-550 dark:text-neutral-450 mb-1">Category *</label>
                  <select
                    required
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-neutral-50 dark:bg-zinc-955 text-neutral-800 dark:text-neutral-100 rounded-xl py-2 px-3 text-sm border border-neutral-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  >
                    <option value="">Select Category</option>
                    {categories.map((cat) => (
                      <option key={cat._id} value={cat._id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-550 dark:text-neutral-455 mb-1">Price ($) *</label>
                  <input
                    type="number"
                    required
                    min="0.01"
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="0.00"
                    className="w-full bg-neutral-50 dark:bg-zinc-955 text-neutral-800 dark:text-neutral-100 placeholder-neutral-400 rounded-xl py-2 px-3 text-sm border border-neutral-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-550 dark:text-neutral-455 mb-1">Stock Level *</label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="1"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    placeholder="0"
                    className="w-full bg-neutral-50 dark:bg-zinc-955 text-neutral-800 dark:text-neutral-100 placeholder-neutral-400 rounded-xl py-2 px-3 text-sm border border-neutral-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-550 dark:text-neutral-450 mb-1">Image URL *</label>
                <input
                  type="url"
                  required
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="e.g. https://images.unsplash.com/..."
                  className="w-full bg-neutral-50 dark:bg-zinc-955 text-neutral-800 dark:text-neutral-100 placeholder-neutral-400 rounded-xl py-2 px-3 text-sm border border-neutral-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <Button variant="secondary" type="button" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button variant="primary" type="submit" loading={formLoading}>
                  {modalType === 'add' ? 'Create Product' : 'Save Changes'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-zinc-900 border border-neutral-250 dark:border-zinc-800 rounded-3xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <h3 className="text-xl font-bold text-neutral-850 dark:text-neutral-100">Delete Product</h3>
            <p className="text-sm text-neutral-550 dark:text-neutral-400 leading-relaxed">
              Are you sure you want to delete <span className="font-semibold text-neutral-850 dark:text-neutral-100">"{selectedProduct?.title}"</span>? This action cannot be undone.
            </p>
            <div className="flex justify-end space-x-3 pt-2">
              <Button variant="secondary" onClick={() => setIsDeleteModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="danger" loading={formLoading} onClick={handleDelete}>
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const RetailerInventory = () => {
  return (
    <ToastProvider>
      <RetailerInventoryContent />
    </ToastProvider>
  );
};

export default RetailerInventory;


