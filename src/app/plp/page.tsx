import { getProducts } from '../../lib/getProducts';
import Link from 'next/link';

export default async function PLP() {
  const products = await getProducts();

  return (
    <main className="p-4 md:p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl md:text-4xl font-extrabold text-blue-700 mb-8 text-center">Product Listing</h1>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {products.map((product: any) => (
          <li
            key={product.id}
            className="bg-white border rounded-xl p-4 shadow-sm hover:shadow-md transition duration-300"
          >
            <Link href={`/product/${product.id}`}>
              <div>
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="h-48 w-full object-cover mb-3 rounded-lg"
                />
                <h2 className="text-lg font-semibold text-gray-800 line-clamp-2">{product.title}</h2>
                <p className="text-blue-600 font-bold mt-1">${product.price}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
