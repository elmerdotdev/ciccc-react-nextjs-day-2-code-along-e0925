'use client';

import { toast } from 'react-hot-toast';

const AddToCartBtn = () => {
  const handleClick = () => {
    toast.success('Added to cart!');
  };

  return (
    <button
      onClick={handleClick}
      className="border p-1 bg-yellow-500 font-semibold cursor-pointer"
    >
      Add to Cart
    </button>
  );
};

export default AddToCartBtn;
