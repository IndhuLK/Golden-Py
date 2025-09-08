import React from "react";
import { ShoppingCart, X, CreditCard, Trash2 } from "lucide-react";
import { Button } from "/src/Components/ui/button";

const FloatingCart = ({ cartItems, isVisible, onClear, onCheckout, onClose }) => {
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (!isVisible || totalItems === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 pointer-events-none">
      <div className="bg-primary text-primary-foreground rounded-lg shadow-cart max-w-sm w-full animate-slide-up pointer-events-auto">
        {/* Simplified Header */}
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              <span className="font-semibold">Orders: {totalItems}</span>
            </div>
            <div className="font-bold text-lg">
              ₹{totalAmount.toFixed(2)}
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="text-primary-foreground hover:bg-primary-light h-8 w-8 p-0"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Action Buttons */}
        <div className="px-4 pb-4 flex gap-2">
          <Button
            variant="default"
            className="bg-success hover:bg-success/90 text-success-foreground font-semibold flex-1"
            onClick={onCheckout}
          >
            <CreditCard className="h-4 w-4 mr-2" />
            Checkout
          </Button>
          <Button
            variant="default"
            className="bg-warning hover:bg-warning/90 text-warning-foreground font-semibold px-4"
            onClick={onClear}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FloatingCart;
