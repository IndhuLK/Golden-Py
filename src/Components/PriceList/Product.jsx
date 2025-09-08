import React, { useState } from "react";
import { Plus, Minus, ShoppingCart } from "lucide-react";
import { Button } from "/src/Components/ui/button";
import { useToast } from "/src/hooks/use-toast";
import FloatingCart from "./FloatingCart";
import CheckoutModal from "./CheckoutModal";


const Product = () => {
  const [quantities, setQuantities] = useState([0, 0, 0]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const { toast } = useToast();

  // Mock product data - replace with your actual data
  const products = [
    {
      code: 10,
      name: "90 Watts",
      per: "1 Box (3 Pcs)",
      mrp: 900,
      price: 90,
      img: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
    },
    {
      code: 11,
      name: "Pizza (Digital new)",
      per: "1 Box",
      mrp: 1200,
      price: 120,
      img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=400&fit=crop",
    },
    {
      code: 12,
      name: "Vandhe Bharath Train (New)",
      per: "1 Train",
      mrp: 3150,
      price: 315,
      img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=400&fit=crop",
    },
  ];

  const updateQty = (index, value) => {
    setQuantities((prev) => {
      const updated = [...prev];
      const newQuantity = Math.max(0, prev[index] + value);
      updated[index] = newQuantity;

      // Show cart when items are added
      if (newQuantity > 0 && prev[index] === 0) {
        setShowCart(true);
        toast({
          title: "Item added to cart!",
          description: `${products[index].name} has been added to your cart.`,
        });
      }

      // Auto-show cart when any item is in cart
      const hasItems = updated.some((qty) => qty > 0);
      if (hasItems) {
        setShowCart(true);
      }

      return updated;
    });
  };

  const getCartItems = () => {
    return products
      .map((product, index) => ({
        ...product,
        quantity: quantities[index],
      }))
      .filter((item) => item.quantity > 0);
  };

  const handleClearCart = () => {
    setQuantities([0, 0, 0]);
    setShowCart(false);
    toast({
      title: "Cart cleared",
      description: "All items have been removed from your cart.",
    });
  };

  const handleCheckout = () => {
    setShowCheckout(true);
  };

  const handleConfirmOrder = (customerDetails) => {
    const cartItems = getCartItems();
    const total = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    // Generate WhatsApp message
    const orderDetails = cartItems
      .map(
        (item) =>
          `• ${item.name} (Code: ${item.code}) - Qty: ${item.quantity} - ₹${(
            item.price * item.quantity
          ).toFixed(2)}`
      )
      .join("\n");

    const whatsappMessage = `🛒 *NEW ORDER DETAILS*

👤 *Customer Information:*
Name: ${customerDetails.name}
Phone: ${customerDetails.phone}
Email: ${customerDetails.email}

📦 *Order Items:*
${orderDetails}

🏠 *Shipping Address:*
${customerDetails.address}
Pincode: ${customerDetails.pincode}

💰 *Order Summary:*
Total Items: ${cartItems.length}
Grand Total: ₹${total.toFixed(2)}

📝 *Special Notes:*
${customerDetails.notes || "None"}

Thank you for your order! 🙏`;

    // Open WhatsApp with pre-filled message
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");

    toast({
      title: "Order sent to WhatsApp!",
      description: "WhatsApp has been opened with your order details.",
    });

    // Clear cart and close modals
    setQuantities([0, 0, 0]);
    setShowCart(false);
    setShowCheckout(false);
  };

  const totalCartItems = quantities.reduce((sum, qty) => sum + qty, 0);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-6">
        {/* Header with Cart Toggle */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-foreground">
            Festival Special
          </h1>
          {totalCartItems > 0 && (
            <Button
              onClick={() => setShowCart(!showCart)}
              className="relative"
              variant="outline"
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              Cart
              <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center animate-bounce-in">
                {totalCartItems}
              </span>
            </Button>
          )}
        </div>

        {/* Product Table */}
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
                        onClick={() => updateQty(index, -1)}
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
                        onClick={() => updateQty(index, 1)}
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

      {/* Floating Cart */}
      <FloatingCart
        cartItems={getCartItems()}
        isVisible={showCart}
        onClear={handleClearCart}
        onCheckout={handleCheckout}
        onClose={() => setShowCart(false)}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        cartItems={getCartItems()}
        isOpen={showCheckout}
        onClose={() => setShowCheckout(false)}
        onConfirmOrder={handleConfirmOrder}
      />
    </div>
  );
};

export default Product;
