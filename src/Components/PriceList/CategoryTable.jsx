import React from "react";
import { Plus, Minus } from "lucide-react";
import { Button } from "/src/Components/ui/button";

const CategoryTable = ({ categoryName, products, quantities, onUpdateQuantity }) => {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold mb-4 text-foreground">
        {categoryName}
      </h2>
      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="min-w-full">
          <thead>
            <tr className="bg-primary text-primary-foreground text-sm">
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
                className="border-t border-border text-sm hover:bg-muted/50 transition-colors"
              >
                <td className="p-3">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg border"
                  />
                </td>
                <td className="p-3 font-medium">{item.code}</td>
                <td className="p-3 font-medium">{item.name}</td>
                <td className="p-3 text-muted-foreground">{item.per}</td>
                <td className="p-3 text-warning line-through">₹{item.mrp}</td>
                <td className="p-3 text-success font-semibold">90%</td>
                <td className="p-3 text-success font-bold">₹{item.price}</td>
                <td className="p-3 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onUpdateQuantity(index, -1)}
                      className="h-8 w-8 p-0 hover:bg-warning/10"
                      disabled={quantities[index] === 0}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded font-semibold min-w-[40px] text-center">
                      {quantities[index]}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onUpdateQuantity(index, 1)}
                      className="h-8 w-8 p-0 hover:bg-success/10"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
                <td className="p-3 font-bold text-primary">
                  ₹{(quantities[index] * item.price).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CategoryTable;
