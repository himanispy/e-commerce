import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { addToCart } from '../redux/slices/cartSlice.js';
import { Star, ShoppingBag, Truck, ShieldCheck, Undo2, ArrowLeft, Heart, CheckCircle2 } from 'lucide-react';
import Button from '../components/ui/Button.jsx';
import Badge from '../components/ui/Badge.jsx';
import { Card, CardContent } from '../components/ui/Card.jsx';

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth);

  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [related, setRelated] = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Zoom state
  const [zoomStyle, setZoomStyle] = useState({ display: 'none', backgroundPosition: '0% 0%' });

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        const productRes = await axios.get(`/api/products/${id}`);
        const reviewRes = await axios.get(`/api/products/${id}/reviews`);
        const relatedRes = await axios.get(`/api/products/${id}/related`);
        
        if (productRes.data?.success) {
          const fetchedProd = productRes.data.data;
          setProduct(fetchedProd);
          setActiveImage(fetchedProd.images[0]);
          if (fetchedProd.variants?.[0]) {
            setSelectedSize(fetchedProd.variants[0].size || '');
            setSelectedColor(fetchedProd.variants[0].color || '');
          }
          
          // Add to recently viewed localStorage tracker
          const recentList = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
          const filtered = recentList.filter(item => item._id !== fetchedProd._id);
          const newList = [fetchedProd, ...filtered].slice(0, 4);
          localStorage.setItem('recentlyViewed', JSON.stringify(newList));
          setRecentlyViewed(newList);
        }
        if (reviewRes.data?.success) setReviews(reviewRes.data.data);
        if (relatedRes.data?.success) setRelated(relatedRes.data.data);

        // Register view for AI suggestions
        await axios.post(`/api/ai/view/${id}`);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  useEffect(() => {
    const recentList = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
    setRecentlyViewed(recentList.filter(item => item._id !== id));
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    dispatch(addToCart({
      product: product._id,
      title: product.title,
      price: product.price,
      quantity,
      image: product.images[0],
      variant: { size: selectedSize, color: selectedColor }
    }));
    navigate('/cart');
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!userInfo) {
      navigate('/login');
      return;
    }
    try {
      const response = await axios.post(`/api/products/${id}/reviews`, { rating, comment });
      if (response.data?.success) {
        setReviews(prev => [response.data.data, ...prev]);
        setComment('');
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Error submitting review');
    }
  };

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.target.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    setZoomStyle({
      display: 'block',
      backgroundImage: `url(${activeImage})`,
      backgroundPosition: `${x}% ${y}%`,
      backgroundSize: '200%'
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: 'none', backgroundPosition: '0% 0%' });
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center text-neutral-450 font-medium">
        Loading product details...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center text-red-500 font-bold">
        Product not found
      </div>
    );
  }

  const activeVariant = product.variants?.find(
    v => (!selectedSize || v.size === selectedSize) && (!selectedColor || v.color === selectedColor)
  );
  const currentStock = activeVariant ? activeVariant.stock : (product.countInStock ?? 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* Back Button */}
      <div>
        <Link to="/products" className="inline-flex items-center space-x-1.5 text-xs font-bold text-neutral-450 hover:text-purple-650 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Products</span>
        </Link>
      </div>

      {/* Details Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Images zoom panel */}
        <div className="space-y-4">
          <div 
            className="bg-neutral-50 dark:bg-zinc-900 border border-neutral-250 dark:border-zinc-850 h-[450px] rounded-3xl overflow-hidden flex items-center justify-center relative group select-none"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <img 
              src={activeImage} 
              alt={product.title} 
              className="w-full h-full object-cover transition-transform duration-300"
            />
            {/* Magnifying zoom overlay */}
            <div 
              className="absolute inset-0 pointer-events-none rounded-3xl border border-neutral-200 dark:border-zinc-800"
              style={zoomStyle}
            />
          </div>
          
          <div className="flex space-x-3 overflow-x-auto pb-1">
            {product.images.map((img, i) => (
              <button 
                key={i} 
                onClick={() => setActiveImage(img)}
                className={`w-20 h-20 rounded-2xl overflow-hidden border bg-neutral-50 shrink-0 transition-all ${
                  activeImage === img ? 'border-purple-605 ring-2 ring-purple-100 dark:ring-purple-950/40' : 'border-neutral-200 dark:border-zinc-800'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Configurations panel */}
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold text-purple-650 uppercase tracking-widest">{product.brand}</span>
            <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50 leading-tight">
              {product.title}
            </h1>
            <div className="flex items-center space-x-2 text-amber-500">
              <div className="flex">
                {[...Array(5)].map((_, idx) => (
                  <Star 
                    key={idx} 
                    className={`w-3.5 h-3.5 fill-current ${idx < Math.round(product.ratings ?? 0) ? 'text-amber-500' : 'text-neutral-200'}`} 
                  />
                ))}
              </div>
              <span className="text-xs text-neutral-450 font-bold">
                {(product.ratings ?? 0).toFixed(1)} ({product.numReviews ?? 0} customer reviews)
              </span>
            </div>
          </div>

          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-neutral-900 dark:text-neutral-50">${product.price}</span>
            {product.discountPrice > 0 && (
              <span className="text-sm text-neutral-400 line-through">${product.discountPrice}</span>
            )}
          </div>

          <p className="text-neutral-600 dark:text-neutral-350 text-sm leading-relaxed">
            {product.description || 'Experience premium industrial configuration options tailored to satisfy daily high performance workloads with user ergonomics at focus.'}
          </p>

          {/* Variants Selectors */}
          <div className="space-y-4 pt-4 border-t border-neutral-200 dark:border-zinc-850">
            {product.variants?.some(v => v.size) && (
              <div className="space-y-2">
                <span className="text-xs font-bold text-neutral-450 uppercase tracking-wider">Select Size</span>
                <div className="flex flex-wrap gap-2">
                  {Array.from(new Set(product.variants.map(v => v.size))).map(size => (
                    <button 
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 text-xs font-bold rounded-xl border transition-all duration-200 ${
                        selectedSize === size 
                          ? 'border-purple-605 bg-purple-50 dark:bg-purple-950/20 text-purple-650' 
                          : 'border-neutral-200 dark:border-zinc-800 hover:border-neutral-400 text-neutral-600 dark:text-neutral-300'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.variants?.some(v => v.color) && (
              <div className="space-y-2">
                <span className="text-xs font-bold text-neutral-455 uppercase tracking-wider">Select Color</span>
                <div className="flex flex-wrap gap-2">
                  {Array.from(new Set(product.variants.map(v => v.color))).map(color => (
                    <button 
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 text-xs font-bold rounded-xl border transition-all duration-200 ${
                        selectedColor === color 
                          ? 'border-purple-605 bg-purple-50 dark:bg-purple-955/20 text-purple-650' 
                          : 'border-neutral-200 dark:border-zinc-800 hover:border-neutral-400 text-neutral-600 dark:text-neutral-300'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="flex items-center space-x-4">
              <span className="text-xs font-bold text-neutral-455 uppercase tracking-wider">Quantity</span>
              <div className="flex items-center border border-neutral-250 dark:border-zinc-800 rounded-xl overflow-hidden">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-3 py-1.5 bg-neutral-50 dark:bg-zinc-950 hover:bg-neutral-100 dark:hover:bg-zinc-850 transition-colors font-bold text-sm"
                >
                  -
                </button>
                <span className="px-4 py-1.5 font-bold text-xs text-neutral-800 dark:text-neutral-100">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="px-3 py-1.5 bg-neutral-50 dark:bg-zinc-950 hover:bg-neutral-100 dark:hover:bg-zinc-855 transition-colors font-bold text-sm"
                >
                  +
                </button>
              </div>
              <span className="text-xs font-semibold text-neutral-450">
                {currentStock > 0 ? `${currentStock} units in stock` : 'Out of Stock'}
              </span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex space-x-4 pt-4">
            <Button
              variant="primary"
              size="lg"
              onClick={handleAddToCart}
              disabled={currentStock === 0}
              className="flex-1 py-4 flex items-center justify-center space-x-2 shadow-lg hover:scale-102"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>Add to Cart</span>
            </Button>
            <Button variant="outline" size="lg" className="px-4 hover:scale-102">
              <Heart className="w-5 h-5 text-neutral-400 hover:text-red-500" />
            </Button>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-neutral-200 dark:border-zinc-850 text-center">
            <div className="flex flex-col items-center p-3 bg-neutral-50 dark:bg-zinc-900/50 rounded-2xl">
              <Truck className="w-5 h-5 text-purple-650 mb-1" />
              <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">Free Delivery</span>
            </div>
            <div className="flex flex-col items-center p-3 bg-neutral-50 dark:bg-zinc-900/50 rounded-2xl">
              <ShieldCheck className="w-5 h-5 text-purple-650 mb-1" />
              <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">1 Yr Warranty</span>
            </div>
            <div className="flex flex-col items-center p-3 bg-neutral-50 dark:bg-zinc-900/50 rounded-2xl">
              <Undo2 className="w-5 h-5 text-purple-650 mb-1" />
              <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">30 Day Returns</span>
            </div>
          </div>

        </div>

      </div>

      {/* Specifications */}
      {product.specifications?.length > 0 && (
        <section className="bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-850 p-6 rounded-2xl">
          <h2 className="text-lg font-bold mb-4 text-neutral-900 dark:text-neutral-50">Product Specifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.specifications.map((spec, i) => (
              <div key={i} className="flex justify-between py-2 border-b border-neutral-100 dark:border-zinc-800 text-xs font-medium">
                <span className="text-neutral-450">{spec.key}</span>
                <span className="font-bold text-neutral-800 dark:text-neutral-200">{spec.value}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Reviews */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Create Review Form */}
        <div className="bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-850 p-6 rounded-2xl h-fit space-y-4">
          <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-50">Write a Review</h3>
          <form onSubmit={handleReviewSubmit} className="space-y-4">
            <div>
              <label className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider block mb-1">Rating</label>
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="w-full bg-neutral-50 dark:bg-zinc-950 text-neutral-850 dark:text-neutral-150 border border-neutral-200 dark:border-zinc-800 rounded-xl p-2.5 text-xs font-semibold focus:outline-none"
              >
                <option value="5">5 ★ - Excellent</option>
                <option value="4">4 ★ - Very Good</option>
                <option value="3">3 ★ - Average</option>
                <option value="2">2 ★ - Poor</option>
                <option value="1">1 ★ - Terrible</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-bold text-neutral-455 uppercase tracking-wider block mb-1">Comment</label>
              <textarea
                rows="4"
                placeholder="Share your experience..."
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full bg-neutral-50 dark:bg-zinc-955 text-neutral-855 dark:text-neutral-100 border border-neutral-200 dark:border-zinc-800 rounded-xl p-2.5 text-xs font-semibold focus:outline-none"
              ></textarea>
            </div>
            <Button type="submit" variant="primary" size="md" className="w-full text-xs font-semibold shadow-md">
              Submit Review
            </Button>
          </form>
        </div>

        {/* Customer reviews listing */}
        <div className="md:col-span-2 space-y-4">
          <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-50">Customer Reviews ({reviews.length})</h3>
          {reviews.length > 0 ? (
            <div className="space-y-4">
              {reviews.map((rev, i) => (
                <div key={i} className="bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-850 p-4 rounded-2xl space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-neutral-800 dark:text-neutral-200">{rev.name}</span>
                      <span className="inline-flex items-center text-[10px] text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 px-2 py-0.5 rounded-full font-bold">
                        <CheckCircle2 className="w-3 h-3 mr-0.5" /> Verified Purchase
                      </span>
                    </div>
                    <div className="flex text-amber-500">
                      {[...Array(rev.rating)].map((_, idx) => <Star key={idx} className="w-3 h-3 fill-current" />)}
                    </div>
                  </div>
                  <p className="text-neutral-605 dark:text-neutral-350 text-xs leading-relaxed">
                    {rev.comment}
                  </p>
                  <span className="text-[10px] text-neutral-400 block">{new Date(rev.createdAt).toLocaleDateString()}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 bg-neutral-50 dark:bg-zinc-900/50 rounded-2xl text-neutral-400 italic text-xs">
              No reviews for this product yet.
            </div>
          )}
        </div>

      </section>

      {/* Related Products Carousel */}
      {related.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-xl font-bold text-neutral-900 dark:text-neutral-550">Related Products</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {related.slice(0, 4).map(prod => (
              <Card 
                key={prod._id}
                className="group flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <Link to={`/products/${prod._id}`}>
                  <div className="h-40 overflow-hidden bg-neutral-50 dark:bg-zinc-850">
                    <img src={prod.images?.[0] || PLACEHOLDER_IMG} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                </Link>
                <div className="p-3.5 space-y-1.5">
                  <Link to={`/products/${prod._id}`}>
                    <h4 className="font-semibold text-xs text-neutral-850 dark:text-neutral-200 line-clamp-1 group-hover:text-purple-650 transition-colors">{prod.title}</h4>
                  </Link>
                  <span className="text-xs font-bold text-purple-600">${prod.price}</span>
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed Products */}
      {recentlyViewed.length > 0 && (
        <section className="space-y-6 border-t border-neutral-200 dark:border-zinc-850 pt-8">
          <h2 className="text-xl font-bold text-neutral-900 dark:text-neutral-550">Recently Viewed</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {recentlyViewed.map(prod => (
              <Card 
                key={prod._id}
                className="group flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <Link to={`/products/${prod._id}`}>
                  <div className="h-40 overflow-hidden bg-neutral-50 dark:bg-zinc-850">
                    <img src={prod.images?.[0] || PLACEHOLDER_IMG} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                </Link>
                <div className="p-3.5 space-y-1.5">
                  <Link to={`/products/${prod._id}`}>
                    <h4 className="font-semibold text-xs text-neutral-850 dark:text-neutral-200 line-clamp-1 group-hover:text-purple-650 transition-colors">{prod.title}</h4>
                  </Link>
                  <span className="text-xs font-bold text-purple-600">${prod.price}</span>
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}

    </div>
  );
};

export default ProductDetail;
