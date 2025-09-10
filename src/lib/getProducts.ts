export async function getProducts() {
  const res = await fetch('https://dummyjson.com/products?limit=18', {
    cache: 'no-store',
  });

  if (!res.ok) throw new Error('Failed to fetch products');

  const data = await res.json();
  return data.products;
}

export async function getProductById(id: string | number) {
  const res = await fetch(`https://dummyjson.com/products/${id}`);
  if (!res.ok) throw new Error('Failed to fetch product');
  return res.json();
}
