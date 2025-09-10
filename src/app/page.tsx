'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation'; // <-- Add this
import { getProducts } from '@/lib/getProducts';

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [cart, setCart] = useState<any[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const images = ['/images/banner1.jpg', '/images/banner2.jpg', '/images/banner3.jpg'];
  const router = useRouter(); // <-- Initialize router

  useEffect(() => {
    async function fetchData() {
      try {
        const fetched = await getProducts();
        setProducts(fetched);
      } catch (err) {
        console.error('Failed to load products', err);
      }
    }
    fetchData();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  const handleAddToCart = (product: any) => {
    setCart(prev => [...prev, product]);
    router.push('/cart'); // <-- Navigate to cart page
  };


  return (
    <div className="bg-gray-50">
      <div className="relative w-full h-[500px] mb-10 overflow-hidden">
        {images.map((src, idx) => (
          <img
            key={idx}
            src={src}
            alt={`Banner ${idx}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${currentSlide === idx ? 'opacity-100' : 'opacity-0'
              }`}
          />
        ))}
        <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-3 h-3 rounded-full transition-colors ${currentSlide === idx ? 'bg-white' : 'bg-gray-400'}`}
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto px-12 pb-12">
        <h2 className="text-3xl font-extrabold text-gray-800 mb-6 text-center">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {products.map((product) => {
            // Mock properties if not present
            const rating = product.rating ?? 4.5;
            const isNew = product.isNew ?? true;
            const isFeatured = product.isFeatured ?? true;
            const offerPercent = 5;
            const offerPrice = (product.price * (1 - offerPercent / 100)).toFixed(2);

            return (
              <Link href={`/product/${product.id}`} key={product.id} className="relative group">
                <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-4 cursor-pointer flex flex-col h-full">
                  {/* Flags */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
                    {isNew && (
                      <span className="bg-yellow-400 text-xs font-bold text-white px-2 py-0.5 rounded">New</span>
                    )}
                    {isFeatured && (
                      <span className="bg-purple-600 text-xs font-bold text-white px-2 py-0.5 rounded">Featured</span>
                    )}
                  </div>
                  {/* Favorite Icon */}
                  <button
                    className="absolute top-3 right-3 z-10 text-gray-400 hover:text-red-500 transition-colors"
                    onClick={e => {
                      e.preventDefault();
                      // handle favorite logic here
                    }}
                    aria-label="Add to favorites"
                    type="button"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      className="w-6 h-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5.318 6.318a4.5 4.5 0 016.364 0l.318.318.318-.318a4.5 4.5 0 116.364 6.364L12 20.364l-6.682-7.682a4.5 4.5 0 010-6.364z"
                      />
                    </svg>
                  </button>
                  <img src={product.thumbnail} alt={product.title} className="h-48 w-full object-cover rounded mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900">{product.title}</h3>
                  {/* Rating */}
                  <div className="flex items-center mt-1 mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg
                        key={star}
                        className={`w-4 h-4 ${rating >= star ? 'text-yellow-400' : 'text-gray-300'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.921-.755 1.688-1.54 1.118l-3.38-2.455a1 1 0 00-1.175 0l-3.38 2.455c-.784.57-1.838-.197-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z" />
                      </svg>
                    ))}
                    <span className="ml-2 text-xs text-gray-500">{rating}</span>
                  </div>
                  {/* Offer Price */}
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg font-bold text-green-600">${offerPrice}</span>
                    <span className="text-sm line-through text-gray-400">${product.price}</span>
                  </div>
                  {/* Offer Tagline */}
                  <div className="mb-2">
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">5% OFF</span>
                  </div>
                  <div className="flex-grow" />
                  {/* Add to Cart & Buy Now Buttons */}
                  <div className="flex space-x-2 mt-4">
                    <button
                      className="w-1/2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition-colors"
                      onClick={e => {
                        e.preventDefault();
                        handleAddToCart(product);
                      }}
                      type="button"
                    >
                      Add to Cart
                    </button>
                    <button
                      className="w-1/2 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded transition-colors"
                      onClick={e => {
                        e.preventDefault();
                        // handle buy now logic here
                        alert(`Proceed to buy ${product.title}`);
                      }}
                      type="button"
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
