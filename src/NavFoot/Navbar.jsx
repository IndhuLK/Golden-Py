import React, { useState, useEffect } from "react";
import { Menu, X, Phone, Mail } from "lucide-react";
import logo from "/src/assets/logo.jpg"; // your logo path

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activePath, setActivePath] = useState("");

  useEffect(() => {
    setActivePath(window.location.pathname);
  }, []);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Safety Tips", path: "/safety" },
    { name: "Price List", path: "/price" },
    { name: "Contact Us", path: "/contact" },
    { name: "Order Tracking", path: "/order-tracking" },
  ];

  return (
    <header className="w-full font-family bg-background">
      {/* Top bar */}
      <div className="bg-[#111A3A] h-4"></div>

      {/* Main nav */}
      <div className="bg-white shadow">
        <div className="container mx-auto px-4 py-3 flex  justify-between items-center  bg-gradient-fireworks">
          {/* Logo */}
          <div className="flex items-center">
            <img src={logo} alt="Logo" className="h-12 w-auto" />
          </div>

          {/* Nav items (Desktop) */}
          <nav className="hidden md:flex md:gap-10 font-medium text-gray-800 justify-center flex-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.path}
                className={`relative py-2 transition-colors duration-300 ${
                  activePath === item.path
                    ? "text-orange-500 font-semibold"
                    : "hover:text-orange-500"
                }`}
                onClick={() => setActivePath(item.path)}
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Mobile menu toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {isOpen && (
          <div className="md:hidden bg-white border-t text-center">
            <nav className="flex flex-col gap-4 p-4 font-medium text-gray-700">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.path}
                  className={`py-1 transition-colors duration-300 ${
                    activePath === item.path
                      ? "text-orange-500 font-semibold"
                      : "hover:text-orange-500"
                  }`}
                  onClick={() => {
                    setActivePath(item.path);
                    setIsOpen(false);
                  }}
                >
                  {item.name}
                </a>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
