import { Product } from '@/app/(public)/products/page';
import Image from 'next/image';
import AddToCartBtn from './_components/AddToCartBtn';

type Props = {
  params: Promise<{ id: string }>;
};

const ProductDetailModal = async ({ params }: Props) => {
  const { id } = await params;

  const res = await fetch(`https://dummyjson.com/products/${id}`);
  const product: Product = await res.json();

  return (
    <div className="fixed top-0 left-0 w-screen h-screen bg-black/50 flex justify-center items-center">
      <div className="bg-white rounded-lg p-6">
        <Image
          src={product.thumbnail}
          width={250}
          height={250}
          alt={product.title}
        />
        <h1 className="font-bold text-xl">
          {product.title} - {product.price}
        </h1>
        <AddToCartBtn />{' '}
        <a href={`/products/${product.id}`} className="underline text-blue-500">
          View Product
        </a>{' '}
        <a href="/products" className="underline text-red-500">
          Close
        </a>
      </div>
    </div>
  );
};

export default ProductDetailModal;
