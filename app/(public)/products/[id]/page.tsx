import Image from 'next/image';

import { Product } from '../page';

type Props = {
  params: Promise<{ id: string }>;
};

const ProductDetail = async ({ params }: Props) => {
  const { id } = await params;

  const res = await fetch(`https://dummyjson.com/products/${id}`);
  const product: Product = await res.json();

  return (
    <div>
      <h1>
        {product.id} - {product.title}
      </h1>
      <Image
        src={product.images[0]}
        width={400}
        height={400}
        alt={product.title}
      />
      <p>{product.description}</p>
    </div>
  );
};

export default ProductDetail;
