import Image from 'next/image';
import Link from 'next/link';

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  images: string[];
}

const Products = async () => {
  const res = await fetch('https://dummyjson.com/products');
  const data = await res.json();
  const products: Product[] = data.products;

  return (
    <div>
      <h1>Products</h1>
      <ul className="grid grid-cols-3 gap-4">
        {products.map((product) => (
          <li key={product.id}>
            <Image
              src={product.thumbnail}
              width={100}
              height={100}
              alt={product.title}
            />
            <Link
              href={`/products/${product.id}`}
              className="font-bold hover:underline hover:text-blue-500"
            >
              {product.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Products;
