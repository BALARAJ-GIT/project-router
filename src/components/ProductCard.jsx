import React from 'react';

const ProductCard = ({ product }) => {

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-2xl transition duration-300 overflow-hidden p-4">

      {/* Product Image */}
      <div className="h-52 flex items-center justify-center bg-gray-50 rounded-lg p-4">

        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain hover:scale-110 transition duration-300"
        />

      </div>

      {/* Product Details */}
      <div className="mt-4">

        <p className="text-xs text-blue-600 font-bold uppercase mb-2">
          {product.category}
        </p>

        <h2 className="text-gray-800 font-semibold text-base line-clamp-2 h-12">
          {product.title}
        </h2>

        {/* Rating */}
        <div className="flex items-center gap-2 mt-3">

          <span className="text-yellow-500">
            ★★★★★
          </span>

          <span className="text-sm text-gray-500">
            {product.rating.rate} ({product.rating.count})
          </span>

        </div>

        {/* Price and Button */}
        <div className="flex items-center justify-between mt-5">

          <h3 className="text-xl font-bold text-gray-900">
            ${product.price}
          </h3>

          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition">
            Add to Cart
          </button>

        </div>

      </div>

    </div>
  );
};

export default ProductCard;