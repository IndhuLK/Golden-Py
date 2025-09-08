import React, { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { Button } from "/src/Components/ui/button";
import { useToast } from "/src/hooks/use-toast";
import CategoryTable from "./CategoryTable";
import FloatingCart from "./FloatingCart";
import CheckoutModal from "./CheckoutModal";

const MultiCategoryStore = () => {
  const { toast } = useToast();

  // Define categories with products
  const categories = [
    {
      name: "Festival Special",
      products: [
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
      ],
    },
    {
      name: "Electronics",
      products: [
        {
          code: 20,
          name: "Smart Watch Pro",
          per: "1 Piece",
          mrp: 2500,
          price: 250,
          img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
        },
        {
          code: 21,
          name: "Wireless Headphones",
          per: "1 Pair",
          mrp: 1800,
          price: 180,
          img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
        },
        {
          code: 22,
          name: "Bluetooth Speaker",
          per: "1 Unit",
          mrp: 3000,
          price: 300,
          img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
        },
      ],
    },
    {
      name: "Home & Kitchen",
      products: [
        {
          code: 30,
          name: "Non-Stick Pan Set",
          per: "1 Set (3 Pcs)",
          mrp: 2200,
          price: 220,
          img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop",
        },
        {
          code: 31,
          name: "Electric Kettle",
          per: "1 Piece",
          mrp: 1500,
          price: 150,
          img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=400&fit=crop",
        },
        {
          code: 32,
          name: "Mixer Grinder",
          per: "1 Unit",
          mrp: 4500,
          price: 450,
          img: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
        },
      ],
    },
  ];

  // Calculate total products across all categories
  const totalProducts = categories.reduce(
    (sum, category) => sum + category.products.length,
    0
  );

  // Initialize quantities
  const [quantities, setQuantities] = useState(
    new Array(totalProducts).fill(0)
  );
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);

  // Flatten products
  const allProducts = categories.flatMap((category) => category.products);

  const updateQty = (categoryIndex, productIndex, change) => {
    let globalIndex = 0;
    for (let i = 0; i < categoryIndex; i++) {
      globalIndex += categories[i].products.length;
    }
    globalIndex += productIndex;

    setQuantities((prev) => {
      const updated = [...prev];
      const newQuantity = Math.max(0, prev[globalIndex] + change);
      updated[globalIndex] = newQuantity;

      if (newQuantity > 0 && prev[globalIndex] === 0) {
        setShowCart(true);
        toast({
          title: "Item added to cart!",
          description: `${allProducts[globalIndex].name} has been added to your cart.`,
        });
      }

      const hasItems = updated.some((qty) => qty > 0);
      if (hasItems) {
        setShowCart(true);
      }

      return updated;
    });
  };

  const getCartItems = () => {
    return allProducts
      .map((product, index) => ({
        ...product,
        quantity: quantities[index],
      }))
      .filter((item) => item.quantity > 0);
  };

  const getQuantitiesForCategory = (categoryIndex) => {
    let startIndex = 0;
    for (let i = 0; i < categoryIndex; i++) {
      startIndex += categories[i].products.length;
    }
    const endIndex = startIndex + categories[categoryIndex].products.length;
    return quantities.slice(startIndex, endIndex);
  };

  const handleClearCart = () => {
    setQuantities(new Array(totalProducts).fill(0));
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
Total Items: ${cartItems.reduce((sum, item) => sum + item.quantity, 0)}
Grand Total: ₹${total.toFixed(2)}

📝 *Special Notes:*
${customerDetails.notes || "None"}

Thank you for your order! 🙏`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");

    toast({
      title: "Order sent to WhatsApp!",
      description: "WhatsApp has been opened with your order details.",
    });

    setQuantities(new Array(totalProducts).fill(0));
    setShowCart(false);
    setShowCheckout(false);
  };

  const totalCartItems = quantities.reduce((sum, qty) => sum + qty, 0);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-6">
        {/* Header with Cart Toggle */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-4xl font-bold text-foreground">Our Store</h1>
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

        {/* Category Tables */}
        {categories.map((category, categoryIndex) => (
          <CategoryTable
            key={category.name}
            categoryName={category.name}
            products={category.products}
            quantities={getQuantitiesForCategory(categoryIndex)}
            onUpdateQuantity={(productIndex, change) =>
              updateQty(categoryIndex, productIndex, change)
            }
          />
        ))}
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

export default MultiCategoryStore;
