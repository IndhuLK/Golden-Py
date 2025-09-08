import React, { useState } from "react";
import { X, Package, User, ShoppingBag, MessageCircle } from "lucide-react";
import { Button } from "/src/Components/ui/button";
import { Input } from "/src/Components/ui/input";
import { Label } from "/src/Components/ui/label";
import { Textarea } from "/src/Components/ui/textarea";

const CheckoutModal = ({ cartItems, isOpen, onClose, onConfirmOrder }) => {
  const [customerDetails, setCustomerDetails] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    pincode: "",
    notes: "",
  });

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleInputChange = (field, value) => {
    setCustomerDetails((prev) => ({ ...prev, [field]: value }));
  };

  const generateWhatsAppMessage = () => {
    const orderDetails = cartItems
      .map(
        (item) =>
          `• ${item.name} (Code: ${item.code}) - Qty: ${item.quantity} - ₹${(
            item.price * item.quantity
          ).toFixed(2)}`
      )
      .join("\n");

    return `🛒 *NEW ORDER DETAILS*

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
Total Items: ${totalItems}
Grand Total: ₹${totalAmount.toFixed(2)}

📝 *Special Notes:*
${customerDetails.notes || "None"}

Thank you for your order! 🙏`;
  };

  const handleConfirmOrder = () => {
    if (
      !customerDetails.name ||
      !customerDetails.phone ||
      !customerDetails.address ||
      !customerDetails.pincode
    ) {
      alert("Please fill in all required fields (marked with *)");
      return;
    }

    onConfirmOrder(customerDetails);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-black/50 flex items-center justify-center p-2 sm:p-4">
      <div className="bg-background rounded-lg shadow-cart w-full max-w-7xl max-h-[95vh] sm:max-h-[90vh] overflow-hidden animate-scale-in">
        {/* Header */}
        <div className="bg-primary text-primary-foreground p-3 sm:p-4 flex items-center justify-between">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-6">
            <div className="flex items-center gap-2">
              <Package className="h-4 w-4 sm:h-5 sm:w-5" />
              <span className="font-semibold text-sm sm:text-base">
                Products: {totalItems}
              </span>
            </div>
            <div className="font-bold text-base sm:text-lg">
              Total: ₹{totalAmount.toFixed(2)}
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

        <div className="flex flex-col lg:flex-row overflow-hidden max-h-[calc(95vh-80px)] sm:max-h-[calc(90vh-120px)]">
          {/* Order Details */}
          <div className="flex-1 p-3 sm:p-6 overflow-y-auto">
            <h3 className="text-lg sm:text-xl font-bold mb-4 flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 sm:h-5 sm:w-5" />
              Order Details
            </h3>

            {/* Mobile Card Layout */}
            <div className="block lg:hidden space-y-3">
              {cartItems.map((item) => (
                <div
                  key={item.code}
                  className="bg-card rounded-lg p-4 border border-border"
                >
                  <div className="flex gap-3">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-md border flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm truncate">
                        {item.name}
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        Code: {item.code}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-warning line-through">
                          ₹{item.mrp}
                        </span>
                        <span className="text-sm font-bold text-success">
                          ₹{item.price}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="bg-primary/10 text-primary px-2 py-1 rounded-full text-xs font-semibold">
                          Qty: {item.quantity}
                        </span>
                        <span className="font-bold text-primary">
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table Layout */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full border border-border rounded-lg">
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
                  {cartItems.map((item) => (
                    <tr
                      key={item.code}
                      className="border-t border-border text-sm hover:bg-muted/50 transition-colors"
                    >
                      <td className="p-3">
                        <img
                          src={item.img}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-md border"
                        />
                      </td>
                      <td className="p-3 font-medium">{item.code}</td>
                      <td className="p-3 font-medium">{item.name}</td>
                      <td className="p-3 text-muted-foreground">{item.per}</td>
                      <td className="p-3 text-warning line-through">
                        ₹{item.mrp}
                      </td>
                      <td className="p-3 text-success font-semibold">90%</td>
                      <td className="p-3 text-success font-bold">
                        ₹{item.price}
                      </td>
                      <td className="p-3 text-center">
                        <span className="bg-primary/10 text-primary px-3 py-1 rounded-full font-semibold">
                          {item.quantity}
                        </span>
                      </td>
                      <td className="p-3 font-bold text-primary">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Order Summary */}
            <div className="mt-6 bg-muted/30 rounded-lg p-4">
              <div className="flex justify-between items-center text-base sm:text-lg">
                <span className="font-semibold">Grand Total:</span>
                <span className="font-bold text-primary text-lg sm:text-xl">
                  ₹{totalAmount.toFixed(2)}
                </span>
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground mt-1">
                {totalItems} item{totalItems !== 1 ? "s" : ""} • Free shipping
                on orders above ₹500
              </div>
            </div>
          </div>

          {/* Customer Details */}
          <div className="w-full lg:w-96 bg-muted/20 p-3 sm:p-6 border-t lg:border-t-0 lg:border-l border-border overflow-y-auto">
            <h3 className="text-lg sm:text-xl font-bold mb-4 flex items-center gap-2">
              <User className="h-4 w-4 sm:h-5 sm:w-5" />
              Customer Details
            </h3>

            <div className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-sm">
                  Full Name *
                </Label>
                <Input
                  id="name"
                  placeholder="Enter your full name"
                  value={customerDetails.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="phone" className="text-sm">
                  Phone Number *
                </Label>
                <Input
                  id="phone"
                  placeholder="Enter phone number"
                  value={customerDetails.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-sm">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter email address"
                  value={customerDetails.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="address" className="text-sm">
                  Shipping Address *
                </Label>
                <Textarea
                  id="address"
                  placeholder="Enter complete shipping address"
                  rows={3}
                  value={customerDetails.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="pincode" className="text-sm">
                  Pincode *
                </Label>
                <Input
                  id="pincode"
                  placeholder="Enter pincode"
                  value={customerDetails.pincode}
                  onChange={(e) => handleInputChange("pincode", e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="notes" className="text-sm">
                  Order Notes (Optional)
                </Label>
                <Textarea
                  id="notes"
                  placeholder="Special instructions for delivery"
                  rows={2}
                  value={customerDetails.notes}
                  onChange={(e) => handleInputChange("notes", e.target.value)}
                  className="mt-1"
                />
              </div>
            </div>

            {/* Payment Summary */}
            <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
              <h4 className="font-semibold mb-2 text-sm sm:text-base">
                Payment Summary
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>₹{totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping:</span>
                  <span className="text-success">Free</span>
                </div>
                <div className="flex justify-between border-t pt-2 font-bold">
                  <span>Total:</span>
                  <span className="text-primary">
                    ₹{totalAmount.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 space-y-3">
              <Button
                onClick={handleConfirmOrder}
                className="w-full bg-success hover:bg-success/90 text-success-foreground font-semibold text-sm sm:text-base"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Send Order via WhatsApp
              </Button>
              <Button
                onClick={onClose}
                variant="outline"
                className="w-full text-sm sm:text-base"
              >
                Continue Shopping
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;
