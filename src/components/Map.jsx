import React, { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";

const Map = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Create mailto link with form data
    const subject = encodeURIComponent(`Message from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message}`
    );
    
    window.location.href = `mailto:Ayanshariff42@gmail.com?subject=${subject}&body=${body}`;
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: ''
    });
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:+917795394322';
  };

  const handleEmailClick = () => {
    window.location.href = 'mailto:Ayanshariff42@gmail.com';
  };

  const handleAddressClick = () => {
    window.open('https://www.google.com/maps?q=TAJ+LOBAN+WORKS,+29/1-1,+4th+Cross+Rd,+Old+Guddadahalli,+Guddadahalli,+Bengaluru,+Karnataka+560026', '_blank');
  };

  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-br from-rose-50 via-pink-50 to-rose-100"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-rose-400 to-pink-500 mx-auto rounded-full shadow-lg shadow-pink-300/50"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl shadow-pink-200/50 p-8 transform hover:scale-105 transition-all duration-500 border border-pink-100">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              Send Us a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                className="w-full px-6 py-4 border-2 border-pink-200 rounded-2xl focus:border-pink-500 focus:outline-none transition-all duration-300"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                required
                className="w-full px-6 py-4 border-2 border-pink-200 rounded-2xl focus:border-pink-500 focus:outline-none transition-all duration-300"
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="w-full px-6 py-4 border-2 border-pink-200 rounded-2xl focus:border-pink-500 focus:outline-none transition-all duration-300"
              />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                rows="4"
                required
                className="w-full px-6 py-4 border-2 border-pink-200 rounded-2xl focus:border-pink-500 focus:outline-none transition-all duration-300"
              ></textarea>
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-pink-300/50 transform hover:scale-105 transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Map + Contact Info */}
          <div className="space-y-6">
            {/* GOOGLE MAP */}
            <div className="bg-white rounded-3xl shadow-2xl shadow-pink-400/50 overflow-hidden h-80 border border-pink-200 cursor-pointer" onClick={handleAddressClick}>
              <iframe
                title="Taj Loban Works Location"
                src="https://www.google.com/maps?q=TAJ+LOBAN+WORKS,+29/1-1,+4th+Cross+Rd,+Old+Guddadahalli,+Guddadahalli,+Bengaluru,+Karnataka+560026&output=embed"
                className="w-full h-full border-0 pointer-events-none"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            {/* Contact Details */}
            <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl shadow-pink-200/50 p-8 border border-pink-100">
              <div className="space-y-6">
                <div 
                  className="flex items-center space-x-4 cursor-pointer hover:bg-pink-50 p-4 rounded-2xl transition-all duration-300"
                  onClick={handleAddressClick}
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-rose-400 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg shadow-pink-300/50">
                    <MapPin className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Address</h4>
                    <p className="text-gray-600">
                      29/1-1, 4th Cross Rd, Old Guddadahalli,
                      Bengaluru, Karnataka 560026
                    </p>
                  </div>
                </div>

                <div 
                  className="flex items-center space-x-4 cursor-pointer hover:bg-pink-50 p-4 rounded-2xl transition-all duration-300"
                  onClick={handlePhoneClick}
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-rose-400 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg shadow-pink-300/50">
                    <Phone className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Phone</h4>
                    <p className="text-gray-600">+91 77953 94322</p>
                  </div>
                </div>

                <div 
                  className="flex items-center space-x-4 cursor-pointer hover:bg-pink-50 p-4 rounded-2xl transition-all duration-300"
                  onClick={handleEmailClick}
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-rose-400 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg shadow-pink-300/50">
                    <Mail className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Email</h4>
                    <p className="text-gray-600">Ayanshariff42@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Map;