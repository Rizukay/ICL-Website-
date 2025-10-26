import { useState } from 'react';
import { X, Phone, User, Envelope, ChatText } from 'phosphor-react';

export const FloatingContactButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will contact you soon.');
    setFormData({
      firstName: '',
      lastName: '',
      phoneNumber: '',
      email: '',
      message: ''
    });
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating Contact Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-16 h-16 bg-university-gold text-university-navy rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-3xl ${
            isOpen ? 'rotate-45' : 'rotate-0'
          }`}
        >
          {isOpen ? (
            <X size={24} weight="bold" />
          ) : (
            <Phone size={24} weight="bold" />
          )}
        </button>
      </div>

      {/* Contact Form Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 flex items-end justify-end">
          {/* Form Panel */}
          <div className={`bg-white rounded-t-3xl shadow-2xl w-full max-w-md transform transition-transform duration-300 ${
            isOpen ? 'translate-y-0' : 'translate-y-full'
          }`}>
            {/* Form Header */}
            <div className="bg-university-gold text-university-navy p-6 rounded-t-3xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-university-navy rounded-full flex items-center justify-center">
                    <Envelope size={20} weight="bold" className="text-university-gold" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Contact Us</h3>
                    <p className="text-sm opacity-80">Get in touch with us</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 bg-university-navy text-university-gold rounded-full flex items-center justify-center hover:bg-university-navy/80 transition-colors"
                >
                  <X size={16} weight="bold" />
                </button>
              </div>
            </div>

            {/* Form Content */}
            <div className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* First Name */}
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-university-navy mb-2">
                    First Name *
                  </label>
                  <div className="relative">
                    <User size={20} weight="light" className="absolute left-3 top-1/2 transform -translate-y-1/2 text-university-gray" />
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-university-gold focus:border-transparent transition-all duration-200"
                      placeholder="Enter your first name"
                    />
                  </div>
                </div>

                {/* Last Name */}
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-university-navy mb-2">
                    Last Name *
                  </label>
                  <div className="relative">
                    <User size={20} weight="light" className="absolute left-3 top-1/2 transform -translate-y-1/2 text-university-gray" />
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-university-gold focus:border-transparent transition-all duration-200"
                      placeholder="Enter your last name"
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div>
                  <label htmlFor="phoneNumber" className="block text-sm font-medium text-university-navy mb-2">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone size={20} weight="light" className="absolute left-3 top-1/2 transform -translate-y-1/2 text-university-gray" />
                    <input
                      type="tel"
                      id="phoneNumber"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-university-gold focus:border-transparent transition-all duration-200"
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-university-navy mb-2">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Envelope size={20} weight="light" className="absolute left-3 top-1/2 transform -translate-y-1/2 text-university-gray" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-university-gold focus:border-transparent transition-all duration-200"
                      placeholder="Enter your email address"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-university-navy mb-2">
                    Your Message *
                  </label>
                  <div className="relative">
                    <ChatText size={20} weight="light" className="absolute left-3 top-4 text-university-gray" />
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={4}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-university-gold focus:border-transparent transition-all duration-200 resize-none"
                      placeholder="Write your message here..."
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-university-gold text-university-navy font-bold py-3 px-6 rounded-lg hover:bg-university-gold/90 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Send Message
                </button>
              </form>

              {/* Contact Info */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-university-gray text-center">
                  Or reach us directly at{' '}
                  <a href="tel:+923214433377" className="text-university-gold font-medium hover:underline">
                    +92 321 44 333 77
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
