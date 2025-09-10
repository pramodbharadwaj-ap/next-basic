'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useCart } from '@/context/cart-context';
import { getProductById } from '@/lib/getProducts';

export default function ProductDetail() {
  const [product, setProduct] = useState<any>(null);
  const [related, setRelated] = useState<any[]>([]);
  const { id } = useParams();
  const { addToCart } = useCart();
  const router = useRouter();

  useEffect(() => {
    async function fetchData() {
      if (!id) return;
      const prod = await getProductById(id as string);
      setProduct(prod);

      const res = await fetch(`https://dummyjson.com/products/category/${prod.category}?limit=6`);
      const data = await res.json();
      setRelated(data.products.filter((p: any) => p.id !== prod.id)); // Exclude current product
    }

    fetchData();
  }, [id]);

  if (!product) return <div className="text-center py-10 text-gray-500">Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="bg-white rounded-xl shadow-md p-6 md:flex gap-8">
        <div className="md:w-1/2 space-y-4">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-96 object-cover rounded-xl"
          />
          <div className="grid grid-cols-4 gap-2">
            {product.images.slice(0, 4).map((img: string, idx: number) => (
              <img
                key={idx}
                src={img}
                alt={`Gallery ${idx}`}
                className="w-full h-20 object-cover rounded-lg border"
              />
            ))}
          </div>
        </div>

        <div className="md:w-1/2">
          <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
          <p className="text-sm text-gray-500 mb-4">
            Brand: <span className="font-medium">{product.brand}</span> | Category: <span className="capitalize">{product.category}</span>
          </p>
          <p className="text-gray-700 mb-4">{product.description}</p>
          <div className="mb-4 space-y-1">
            <p className="text-blue-600 text-2xl font-semibold">${product.price}</p>
            <p className="text-green-600 text-sm">Discount: {product.discountPercentage}%</p>
            <p className="text-yellow-600 text-sm">Rating: {product.rating} / 5</p>
            <p className="text-gray-600 text-sm">Stock: {product.stock} units</p>
          </div>
          <button
            onClick={() => {
              addToCart(product);
              router.push('/cart');
            }}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl transition shadow"
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-6">Related Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {related.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow hover:shadow-lg p-4 transition cursor-pointer"
              onClick={() => router.push(`/product/${item.id}`)}
            >
              <img src={item.thumbnail} alt={item.title} className="w-full h-40 object-cover rounded mb-3" />
              <h3 className="text-md font-semibold text-gray-900">{item.title}</h3>
              <p className="text-blue-600 font-medium">${item.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
