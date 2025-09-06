import React from "react";
import { Mail, Clock, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#0c1b47] text-white py-10 px-6 md:px-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 text-sm">
        {/* About Us */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-400 mb-4">About Us</h3>
          <p className="mb-4 leading-relaxed">
            Goldenpyro Crackers shop for wholesale and retail sales in Sivakasi
            has a strong base in supplying, crackers, fancy / pyrotech items and
            gift boxes for whole Tamilnadu and other states throughout the year
            for all festivals, functions and celebrations
          </p>
          <div className="space-y-2 text-gray-300">
            <p className="flex items-center gap-2">
              <Mail size={16} className="text-yellow-400" /> abc@gmail.com
            </p>
            <p className="flex items-center gap-2">
              <Clock size={16} className="text-yellow-400" /> Mon - Sat 7:00 am
              to 9:00 pm
            </p>
            <p className="flex items-center gap-2">
              <Phone size={16} className="text-yellow-400" /> +91 987654321
            </p>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-400 mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2 text-gray-300">
            <li><a href="#">Home</a></li>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Safety Tips</a></li>
            <li><a href="#">Price List</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>

        {/* Our Policies */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-400 mb-4">
            Our Policies
          </h3>
          <ul className="space-y-2 text-gray-300">
            <li><a href="#">Cancellation & Refund</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Our Updates</a></li>
          </ul>
        </div>

        {/* Other Links */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-400 mb-4">
            Other Links
          </h3>
          <ul className="space-y-2 text-gray-300">
            <li><a href="#">Store Location</a></li>
            <li><a href="#">My Account</a></li>
            <li><a href="#">Order Tracking</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
