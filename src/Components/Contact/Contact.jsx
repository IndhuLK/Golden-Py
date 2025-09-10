import React from "react";
import bgImage from "/src/assets/contact.jpg";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

const Contact = () => {
  return (
    <div className="font-family">
      {/* Background */}
      <div className="relative h-64 md:h-100 flex items-center justify-center overflow-hidden">
        <img
          src={bgImage}
          alt="About Us Background"
          className="absolute inset-0 w-full h-full object-cover -z-10"
        />
        <div className="absolute inset-0 bg-black/50 -z-10"></div>

        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-semibold text-white drop-shadow-lg">
          Contact Us
        </h1>
      </div>

      {/*Find Us */}
      <div className="text-center py-10 px-2">
        <h1 className="text-2xl md:text-3xl font-bold">Find Us Here</h1>
        <p className="max-w-6xl mx-auto leading-loose py-4 text-gray-700">
          Himalaya Crackers is a trusted cracker shop in Sivakasi, specializing
          in the supply of crackers, fancy pyrotechnics, and gift boxes across
          Tamil Nadu and other states throughout the year for festivals,
          functions, and celebrations. With a well-established infrastructure,
          an easily accessible showroom, and a customer-focused approach, we
          ensure a delightful shopping experience for everyone.
        </p>
      </div>

      {/* contact */}
      <div className="w-full bg-white px-6 md:px-16 py-10">
        <div className="grid md:grid-cols-2 gap-10">
          {/* Left Section - Contact Info */}
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              {/* Phone */}
              <div
                className="border-2 border-yellow-400 rounded-lg shadow-sm p-6 text-center
             hover:shadow-md transition bg-red-50"
              >
                <Phone className="mx-auto text-yellow-500 w-8 h-8 mb-2" />
                <h4 className="font-semibold">Phone</h4>
                <p className="text-sm text-gray-600">+91 9788233556</p>
                <p className="text-sm text-gray-600">+91 9845317714</p>
              </div>

              {/* WhatsApp */}
              <div
                className="border-2 border-yellow-400 rounded-lg shadow-sm p-6 text-center 
            hover:shadow-md transition bg-red-50"
              >
                <MessageCircle className="mx-auto text-yellow-500 w-8 h-8 mb-2" />
                <h4 className="font-semibold">Whatsapp</h4>
                <p className="text-sm text-gray-600">+91 9788233556</p>
                <p className="text-sm text-gray-600">+91 9845317714</p>
              </div>

              {/* Email */}
              <div
                className="border-2 border-yellow-400 rounded-lg shadow-sm p-6 text-center 
            hover:shadow-md transition bg-red-50"
              >
                <Mail className="mx-auto text-yellow-500 w-8 h-8 mb-2 " />
                <h4 className="font-semibold">Email</h4>
                <p className="text-sm text-gray-600">abcd@gmail.com</p>
              </div>

              {/* Shop Address */}
              <div
                className="border-2 border-yellow-400 rounded-lg shadow-sm p-6 text-center 
            hover:shadow-md transition bg-red-50"
              >
                <MapPin className="mx-auto text-yellow-500 w-8 h-8 mb-2" />
                <h4 className="font-semibold">Our Shop</h4>
                <p className="text-sm text-gray-600">
                  3/179-1, Sivakasi to Virudhunagar Main Road, Gurumoorthy
                  nayakanpatti, Amathur - 626005
                </p>
              </div>
            </div>

            {/* Map */}
            <div>
              <iframe
                title="map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.648064777255!2d77.8021!3d9.3721!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b06eeb71f!2sVirudhunagar!5e0!3m2!1sen!2sin!4v1638799823881!5m2!1sen!2sin"
                width="100%"
                height="250"
                allowFullScreen=""
                loading="lazy"
                className="rounded-lg shadow-md"
              ></iframe>
            </div>
          </div>

          {/* Right Section - Contact Form */}
          <div>
            <h2 className="text-2xl font-bold mb-2">Reach Out</h2>
            <p className="text-gray-600 mb-6">Reach us anytime for support.</p>

            <form className="space-y-4">
              <div className="py-2">
                <label className="font-bold">Name</label>
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2
               focus:ring-yellow-400 mt-2"
                />
              </div>
              <div className="py-2">
                <label className="font-bold">Email</label>
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2
               focus:ring-yellow-400 mt-2"
                />
              </div>
              <div className="py-2">
                <label className="font-bold">Subject</label>
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2
               focus:ring-yellow-400 mt-2"
                />
              </div>
              <div className="py-2">
                <label className="font-bold">Message</label>
                <textarea
                  rows="4"
                  placeholder="Message"
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2
               focus:ring-yellow-400 mt-2"
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-yellow-400 text-black font-semibold px-6 py-2 rounded-lg
               hover:bg-yellow-500 transition w-full md:w-auto cursor-pointer"
              >
                Send Now
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
