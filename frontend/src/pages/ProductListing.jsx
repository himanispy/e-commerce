import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Star, SlidersHorizontal, ArrowUpDown, AlertTriangle, Grid, List, Eye, X, ShoppingCart } from 'lucide-react';
import SkeletonCard from '../components/common/SkeletonCard.jsx';
import Button from '../components/ui/Button.jsx';
import Badge from '../components/ui/Badge.jsx';

const PLACEHOLDER_IMG = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80';

export const ProductListing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Layout states
  const [isListView, setIsListView] = useState(false);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Filter trackers
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [rating, setRating] = useState(searchParams.get('rating') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || '');

  const searchWord = searchParams.get('search') || '';

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get('/api/products/categories');
        if (res.data?.success) {
          setCategories(res.data.data || []);
        }
      } catch (err) {
        console.error('Failed to load categories:', err);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const query = new URLSearchParams();
        if (searchWord) query.append('search', searchWord);
        if (selectedCategory) query.append('category', selectedCategory);
        if (minPrice) query.append('minPrice', minPrice);
        if (maxPrice) query.append('maxPrice', maxPrice);
        if (rating) query.append('rating', rating);
        if (sort) query.append('sort', sort);

        const res = await axios.get(`/api/products?${query.toString()}`);
        const fetched = res.data?.data ?? res.data?.products ?? [];
        setProducts(Array.isArray(fetched) ? fetched : []);
      } catch (err) {
        console.error('Failed to load products:', err);
        setError(err.response?.data?.message || 'Unable to load products. Please try again.');
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [searchWord, selectedCategory, minPrice, maxPrice, rating, sort]);

  const handleApplyFilters = () => {
    const params = {};
    if (searchWord) params.search = searchWord;
    if (selectedCategory) params.category = selectedCategory;
    if (minPrice) params.minPrice = minPrice;
    if (maxPrice) params.maxPrice = maxPrice;
    if (rating) params.rating = rating;
    if (sort) params.sort = sort;
    setSearchParams(params);
    setIsFilterDrawerOpen(false);
  };

  const handleResetFilters = () => {
    setSelectedCategory('');
    setMinPrice('');
    setMaxPrice('');
    setRating('');
    setSort('');
    setSearchParams({});
  };

  const handleRemoveChip = (key) => {
    const params = Object.fromEntries(searchParams.entries());
    delete params[key];
    
    if (key === 'category') setSelectedCategory('');
    if (key === 'minPrice') setMinPrice('');
    if (key === 'maxPrice') setMaxPrice('');
    if (key === 'rating') setRating('');
    if (key === 'search') params.search = '';

    setSearchParams(params);
  };

  const activeChips = [];
  if (searchWord) activeChips.push({ label: `Search: ${searchWord}`, key: 'search' });
  if (selectedCategory) {
    const catName = categories.find(c => c._id === selectedCategory)?.name || 'Category';
    activeChips.push({ label: catName, key: 'category' });
  }
  if (minPrice) activeChips.push({ label: `Min: $${minPrice}`, key: 'minPrice' });
  if (maxPrice) activeChips.push({ label: `Max: $${maxPrice}`, key: 'maxPrice' });
  if (rating) activeChips.push({ label: `${rating} ★ & above`, key: 'rating' });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Sticky/Collapsible Filters Drawer Button & Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-neutral-200 dark:border-zinc-850">
        <div>
          <h1 className="text-2xl font-extrabold text-neutral-900 dark:text-neutral-50 tracking-tight">Catalog Collection</h1>
          <p className="text-xs text-neutral-450 dark:text-neutral-400 font-medium">
            Showing <span className="font-bold text-neutral-800 dark:text-neutral-200">{products.length}</span> results
          </p>
        </div>
        
        <div className="flex items-center space-x-3.5">
          {/* Toggle filter drawer for mobile */}
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setIsFilterDrawerOpen(true)}
            className="lg:hidden flex items-center space-x-1"
          >
            <SlidersHorizontal className="w-4 h-4 text-purple-650" />
            <span>Filters</span>
          </Button>

          {/* Grid/List View Toggles */}
          <div className="flex items-center bg-neutral-100 dark:bg-zinc-850 p-1 rounded-full border border-neutral-200 dark:border-zinc-800">
            <button
              onClick={() => setIsListView(false)}
              className={`p-1.5 rounded-full transition-colors ${!isListView ? 'bg-white dark:bg-zinc-900 text-purple-600 shadow-xs' : 'text-neutral-400 hover:text-neutral-600'}`}
              title="Grid Layout"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsListView(true)}
              className={`p-1.5 rounded-full transition-colors ${isListView ? 'bg-white dark:bg-zinc-900 text-purple-600 shadow-xs' : 'text-neutral-400 hover:text-neutral-600'}`}
              title="List Layout"
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          {/* Sort Utilities */}
          <div className="flex items-center space-x-2">
            <ArrowUpDown className="w-4 h-4 text-neutral-400" />
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                const params = Object.fromEntries(searchParams.entries());
                params.sort = e.target.value;
                setSearchParams(params);
              }}
              className="bg-white dark:bg-zinc-900 text-neutral-800 dark:text-neutral-200 border border-neutral-250 dark:border-zinc-800 rounded-full py-1.5 px-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-purple-500/50"
            >
              <option value="">Sort by: Relevance</option>
              <option value="priceAsc">Price: Low to High</option>
              <option value="priceDesc">Price: High to Low</option>
              <option value="bestSelling">Best Selling</option>
            </select>
          </div>
        </div>
      </div>

      {/* Active Filter Chips */}
      {activeChips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-neutral-400 font-semibold uppercase tracking-wider mr-1">Active filters:</span>
          {activeChips.map(chip => (
            <span
              key={chip.key}
              className="inline-flex items-center bg-purple-50 dark:bg-purple-950/20 text-purple-750 dark:text-purple-300 text-xs font-bold px-3 py-1 rounded-full border border-purple-100 dark:border-purple-900/30"
            >
              <span>{chip.label}</span>
              <button onClick={() => handleRemoveChip(chip.key)} className="ml-1.5 text-purple-400 hover:text-purple-600">
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          ))}
          <button onClick={handleResetFilters} className="text-xs font-bold text-neutral-400 hover:text-purple-600 underline">
            Clear all
          </button>
        </div>
      )}

      {/* Main Listing Layout */}
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar Filters - Desktop layout */}
        <aside className="hidden lg:block w-64 bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-neutral-200 dark:border-zinc-850 space-y-6 h-fit shrink-0">
          <div className="flex items-center justify-between border-b border-neutral-200 dark:border-zinc-800 pb-3">
            <h3 className="font-bold text-base flex items-center space-x-2">
              <SlidersHorizontal className="w-4 h-4 text-purple-600" />
              <span>Filters</span>
            </h3>
            <button onClick={handleResetFilters} className="text-xs text-neutral-400 hover:text-purple-600 font-bold">
              Reset
            </button>
          </div>

          {/* Category */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-neutral-450 dark:text-neutral-405 uppercase tracking-wider">Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-neutral-50 dark:bg-zinc-950 text-neutral-850 dark:text-neutral-200 border border-neutral-200 dark:border-zinc-800 rounded-xl p-2.5 text-xs font-semibold focus:outline-none"
            >
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat._id} value={cat._id}>{cat.name}</option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-neutral-450 dark:text-neutral-405 uppercase tracking-wider">Price Range ($)</label>
            <div className="flex items-center space-x-2">
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full bg-neutral-50 dark:bg-zinc-950 text-neutral-850 dark:text-neutral-100 border border-neutral-200 dark:border-zinc-800 rounded-xl p-2 text-xs font-semibold focus:outline-none"
              />
              <span className="text-neutral-400">-</span>
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full bg-neutral-50 dark:bg-zinc-950 text-neutral-850 dark:text-neutral-100 border border-neutral-200 dark:border-zinc-800 rounded-xl p-2 text-xs font-semibold focus:outline-none"
              />
            </div>
          </div>

          {/* Rating */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-neutral-450 dark:text-neutral-405 uppercase tracking-wider">Customer Review</label>
            <select
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              className="w-full bg-neutral-50 dark:bg-zinc-950 text-neutral-855 dark:text-neutral-200 border border-neutral-200 dark:border-zinc-800 rounded-xl p-2.5 text-xs font-semibold focus:outline-none"
            >
              <option value="">Any Rating</option>
              <option value="4">4 ★ &amp; above</option>
              <option value="3">3 ★ &amp; above</option>
              <option value="2">2 ★ &amp; above</option>
            </select>
          </div>

          <Button variant="primary" size="sm" onClick={handleApplyFilters} className="w-full text-xs font-semibold">
            Apply Filters
          </Button>
        </aside>

        {/* Product Grid Area */}
        <main className="flex-1">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </div>
          ) : error ? (
            <div className="text-center py-20 bg-white dark:bg-zinc-900 border border-red-200 dark:border-red-900/50 rounded-3xl space-y-4">
              <AlertTriangle className="w-10 h-10 text-red-405 mx-auto" />
              <p className="text-red-500 font-semibold">{error}</p>
              <button onClick={() => window.location.reload()} className="text-sm text-purple-600 hover:underline font-bold">
                Try Again
              </button>
            </div>
          ) : products.length > 0 ? (
            <div className={isListView ? 'space-y-4' : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'}>
              {products.map(prod => (
                <div
                  key={prod._id}
                  className={`bg-white dark:bg-zinc-900 border border-neutral-250 dark:border-zinc-850 rounded-2xl overflow-hidden group shadow-xs hover:shadow-md transition-shadow flex ${
                    isListView ? 'flex-row h-48 sm:h-52' : 'flex-col justify-between'
                  }`}
                >
                  <Link to={`/products/${prod._id}`} className={`shrink-0 ${isListView ? 'w-40 sm:w-56 h-full' : 'w-full h-56'} overflow-hidden bg-neutral-50 dark:bg-zinc-850 relative`}>
                    <img
                      src={prod.images?.[0] || PLACEHOLDER_IMG}
                      alt={prod.title || 'Product'}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => { e.target.src = PLACEHOLDER_IMG; }}
                    />
                  </Link>

                  <div className={`p-4 flex-1 flex flex-col justify-between ${isListView ? 'pl-6' : ''}`}>
                    <div className="space-y-1">
                      <div className="flex items-start justify-between">
                        <Link to={`/products/${prod._id}`} className="font-semibold text-neutral-850 dark:text-neutral-200 line-clamp-1 group-hover:text-purple-650 transition-colors text-sm sm:text-base">
                          {prod.title}
                        </Link>
                        
                        {/* Quick View Button */}
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            setQuickViewProduct(prod);
                          }}
                          className="opacity-0 group-hover:opacity-100 p-1 bg-neutral-100 hover:bg-purple-100 text-neutral-600 hover:text-purple-600 dark:bg-zinc-800 dark:hover:bg-zinc-700 dark:text-neutral-400 rounded-full transition-opacity ml-2 shrink-0"
                          title="Quick View"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      
                      <p className="text-xs text-neutral-450 font-medium">{prod.brand}</p>
                      
                      <div className="flex items-center space-x-1 text-amber-500">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span className="text-xs font-bold text-neutral-800 dark:text-neutral-200">
                          {prod.ratings != null ? prod.ratings.toFixed(1) : '0.0'}
                        </span>
                      </div>
                    </div>

                    <div className={`flex items-center justify-between pt-2.5 border-t border-neutral-100 dark:border-zinc-850/50 ${isListView ? 'mt-4' : ''}`}>
                      <span className="font-bold text-base text-neutral-900 dark:text-neutral-100">
                        ${prod.price?.toFixed(2) ?? '—'}
                      </span>
                      <Link
                        to={`/products/${prod._id}`}
                        className="bg-purple-605 hover:bg-purple-700 text-white px-4 py-1.5 rounded-full text-xs font-bold transition-all hover:scale-102"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-850 rounded-3xl space-y-4">
              <div className="text-5xl">🔍</div>
              <h3 className="text-lg font-bold text-neutral-850 dark:text-neutral-150">No Products Found</h3>
              <p className="text-neutral-500 text-xs">Try adjusting your filters or search term.</p>
              <button onClick={handleResetFilters} className="text-sm text-purple-600 hover:underline font-bold">
                Clear Filters
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Slide-Up Mobile Filter Drawer */}
      {isFilterDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end lg:hidden">
          <div className="w-full bg-white dark:bg-zinc-900 rounded-t-3xl p-6 space-y-6 max-h-[85vh] overflow-y-auto animate-slide-up">
            <div className="flex items-center justify-between border-b border-neutral-200 dark:border-zinc-800 pb-3">
              <h3 className="font-bold text-base">Adjust Filters</h3>
              <button onClick={() => setIsFilterDrawerOpen(false)} className="p-1.5 bg-neutral-100 dark:bg-zinc-800 rounded-full">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Category */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-neutral-450 uppercase tracking-wider">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-neutral-50 dark:bg-zinc-950 text-neutral-850 dark:text-neutral-200 border border-neutral-200 rounded-xl p-2.5 text-xs font-semibold focus:outline-none"
                >
                  <option value="">All Categories</option>
                  {categories.map(cat => (
                    <option key={cat._id} value={cat._id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-neutral-455 uppercase tracking-wider">Price Range ($)</label>
                <div className="flex items-center space-x-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="w-full bg-neutral-50 dark:bg-zinc-955 text-neutral-855 dark:text-neutral-100 border border-neutral-200 rounded-xl p-2 text-xs font-semibold focus:outline-none"
                  />
                  <span className="text-neutral-400">-</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="w-full bg-neutral-50 dark:bg-zinc-955 text-neutral-855 dark:text-neutral-100 border border-neutral-200 rounded-xl p-2 text-xs font-semibold focus:outline-none"
                  />
                </div>
              </div>

              {/* Rating */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-neutral-455 uppercase tracking-wider">Customer Review</label>
                <select
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                  className="w-full bg-neutral-50 dark:bg-zinc-955 text-neutral-855 dark:text-neutral-200 border border-neutral-200 rounded-xl p-2.5 text-xs font-semibold focus:outline-none"
                >
                  <option value="">Any Rating</option>
                  <option value="4">4 ★ &amp; above</option>
                  <option value="3">3 ★ &amp; above</option>
                  <option value="2">2 ★ &amp; above</option>
                </select>
              </div>
            </div>

            <div className="pt-4 flex gap-3">
              <Button variant="outline" size="sm" onClick={handleResetFilters} className="w-1/3 text-xs font-semibold">
                Reset
              </Button>
              <Button variant="primary" size="sm" onClick={handleApplyFilters} className="w-2/3 text-xs font-semibold">
                Apply
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Quick View Product Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl relative border border-neutral-200 dark:border-zinc-800 animate-scale-up">
            <button 
              onClick={() => setQuickViewProduct(null)} 
              className="absolute right-4 top-4 z-10 p-1.5 bg-neutral-100 hover:bg-neutral-200 dark:bg-zinc-800 dark:hover:bg-zinc-705 text-neutral-600 dark:text-neutral-400 rounded-full"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="h-64 md:h-full bg-neutral-50 dark:bg-zinc-850">
                <img
                  src={quickViewProduct.images?.[0] || PLACEHOLDER_IMG}
                  alt={quickViewProduct.title}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = PLACEHOLDER_IMG; }}
                />
              </div>
              <div className="p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[10px] bg-purple-100 dark:bg-purple-950 text-purple-750 dark:text-purple-300 font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    Quick Preview
                  </span>
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-50 leading-tight">
                    {quickViewProduct.title}
                  </h3>
                  <p className="text-xs text-neutral-450 font-bold">{quickViewProduct.brand}</p>
                  <p className="text-xs text-neutral-500 leading-relaxed line-clamp-3">
                    {quickViewProduct.description || 'Experience premium quality components designed to deliver unparalleled user comfort, durability, and top-tier industrial performance.'}
                  </p>
                  <div className="flex items-center space-x-1.5 text-amber-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-xs font-bold text-neutral-805 dark:text-neutral-105">
                      {quickViewProduct.ratings?.toFixed(1) ?? '0.0'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-neutral-100 dark:border-zinc-850/50">
                  <span className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
                    ${quickViewProduct.price?.toFixed(2)}
                  </span>
                  
                  <div className="flex space-x-2">
                    <Link
                      to={`/products/${quickViewProduct._id}`}
                      onClick={() => setQuickViewProduct(null)}
                      className="bg-neutral-100 dark:bg-zinc-800 text-neutral-750 dark:text-neutral-300 px-4 py-2 rounded-full text-xs font-bold hover:bg-neutral-200 transition-colors"
                    >
                      View Details
                    </Link>
                    <Link
                      to={`/products/${quickViewProduct._id}`}
                      onClick={() => setQuickViewProduct(null)}
                      className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-full text-xs font-bold flex items-center space-x-1.5 transition-all shadow-md"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>Buy Now</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default ProductListing;
