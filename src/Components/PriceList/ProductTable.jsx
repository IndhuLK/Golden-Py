import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import card1 from '../../assets/card1.jpg'
import card2 from '../../assets/card2.jpg'
import card3 from '../../assets/card3.jpg'
import card4 from '../../assets/card4.jpg'
import card5 from '../../assets/card5.jpg'

const ProductTable = () => {
  const [quantities, setQuantities] = useState([0, 0, 0]);

  const products = [
    {
      code: 10,
      name: "90 Watts",
      per: "1 Box (3 Pcs)",
      mrp: 900,
      price: 90,
      img: card1,
    },
    {
      code: 11,
      name: "Pizza (Digital new)",
      per: "1 Box",
      mrp: 1200,
      price: 120,
      img: card2,
    },
    {
      code: 12,
      name: "Vandhe Bharath Train (New)",
      per: "1 Train",
      mrp: 3150,
      price: 315,
      img: card3,
    },
  ];

  const updateQty = (index, value) => {
    setQuantities((prev) => {
      const updated = [...prev];
      updated[index] = Math.max(0, prev[index] + value); // prevent negative
      return updated;
    });
  };

  return (
    <div className="overflow-x-auto p-6 font-family md:px-20 px-4">
      <h2 className="text-3xl font-bold mb-4 text-gray-800">
        Festival Special
      </h2>
      <table className="min-w-full border border-gray-300">
        <thead>
          <tr className="bg-blue-900 text-white text-sm">
            <th className="p-3 text-left">Preview</th>
            <th className="p-3 text-left">Code</th>
            <th className="p-3 text-left">Product Name</th>
            <th className="p-3 text-left">Per</th>
            <th className="p-3 text-left">M.R.P ₹</th>
            <th className="p-3 text-left">Discount %</th>
            <th className="p-3 text-left">Our Price ₹</th>
            <th className="p-3 text-center">Qty</th>
            <th className="p-3 text-left">Total ₹</th>
          </tr>
        </thead>
        <tbody>
          {products.map((item, index) => (
            <tr
              key={item.code}
              className="border-t text-sm hover:bg-gray-50 transition"
            >
              <td className="p-3">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-24 h-24 object-contain rounded"
                />
              </td>
              <td className="p-3">{item.code}</td>
              <td className="p-3 font-medium">{item.name}</td>
              <td className="p-3">{item.per}</td>
              <td className="p-3 text-red-600 line-through">{item.mrp}</td>
              <td className="p-3 text-green-600 font-semibold">90%</td>
              <td className="p-3 text-green-600 font-bold">{item.price}</td>
              <td className="p-3 text-center">
                <div className="flex items-center justify-center gap-2">
                  <button
                    onClick={() => updateQty(index, -1)}
                    className="p-1 rounded bg-gray-200 hover:bg-gray-300"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="px-3">{quantities[index]}</span>
                  <button
                    onClick={() => updateQty(index, 1)}
                    className="p-1 rounded bg-gray-200 hover:bg-gray-300"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </td>
              <td className="p-3 font-semibold">
                {quantities[index] * item.price}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;
