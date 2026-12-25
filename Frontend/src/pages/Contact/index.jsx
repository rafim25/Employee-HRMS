import React, { useState } from 'react';
import { FiMapPin, FiPhone, FiMail, FiUser, FiMessageSquare } from 'react-icons/fi';
import PublicLayout from '../../components/layouts/PublicLayout';
import { api } from '../../services/api';
import { motion } from 'framer-motion';

const OFFICE_ADDRESS =
  'Anugraha, No.313/313A, Siddhaiah Puranik Rd,\nEast Jayanagar, 3rd Stage 4th Block,\nBasaveshwar Nagar,\nBengaluru, Karnataka 560079';

const MAPS_LINK = 'https://share.google/Qvkj25yEaXgJfZki9';
const MAPS_EMBED =
  'https://maps.google.com/maps?q=Seven+Wings+Technologies,+Basaveshwar+Nagar,+Bengaluru,+Karnataka+560079&z=16&output=embed';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [submitStatus, setSubmitStatus] = useState({
    loading: false,
    success: false,
    error: null,
  });

  const handleWhatsAppClick = () => {
    const phoneNumber = '919964009363';
    const message = 'Hi, I would like to know more about Seven Wings Technologies.';
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus({ loading: true, success: false, error: null });

    try {
      const response = await api.post('/api/email/contact', formData);

      if (response.data.success) {
        setSubmitStatus({
          loading: false,
          success: true,
          error: null,
        });
        setFormData({ name: '', email: '', phone: '', message: '' });

        setTimeout(() => {
          setSubmitStatus((prev) => ({ ...prev, success: false }));
        }, 5000);
      }
    } catch (error) {
      setSubmitStatus({
        loading: false,
        success: false,
        error: error.response?.data?.message || 'Failed to send message. Please try again.',
      });

      setTimeout(() => {
        setSubmitStatus((prev) => ({ ...prev, error: null }));
      }, 5000);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <PublicLayout>
      <div className="min-h-screen bg-white dark:bg-boxdark">
        <div className="container mx-auto px-4 py-8 lg:py-12">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl lg:text-5xl font-bold text-black dark:text-white mb-4">
                Contact Us
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Get in touch with Seven Wings Technologies for recruitment and staffing support
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white dark:bg-boxdark rounded-xl 
                  shadow-xl hover:shadow-2xl p-8
                  border-2 border-stroke dark:border-strokedark 
                  transition-all duration-300"
              >
                <h2 className="text-2xl font-bold text-black dark:text-white mb-6">
                  Send us a Message
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">
                      Your Name
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 
                        focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-boxdark-2
                        text-gray-900 dark:text-gray-100"
                        placeholder="John Doe"
                      />
                      <FiUser className="absolute right-3 top-3.5 text-gray-400" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">
                      Email Address <span className="text-gray-500 text-xs">(Optional)</span>
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 
                        focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-boxdark-2
                        text-gray-900 dark:text-gray-100"
                        placeholder="john@example.com (Optional)"
                      />
                      <FiMail className="absolute right-3 top-3.5 text-gray-400" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">
                      Phone Number
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 
                        focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-boxdark-2
                        text-gray-900 dark:text-gray-100"
                        placeholder="+91 99640 09363"
                      />
                      <FiPhone className="absolute right-3 top-3.5 text-gray-400" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">
                      Message
                    </label>
                    <div className="relative">
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows="4"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 
                        focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-boxdark-2
                        text-gray-900 dark:text-gray-100"
                        placeholder="Your message here..."
                      ></textarea>
                      <FiMessageSquare className="absolute right-3 top-3.5 text-gray-400" />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitStatus.loading}
                    className="w-full bg-primary text-white py-3 px-6 rounded-lg font-medium
                    hover:bg-blue-600 transition-colors duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {submitStatus.loading ? (
                      <>
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <FiMail className="text-lg" />
                        Send Message
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppClick}
                    className="w-full bg-[#25D366] text-white py-3 px-6 rounded-lg font-medium
                    hover:bg-[#20BA56] transition-colors duration-300"
                  >
                    Chat on WhatsApp
                  </button>

                  {submitStatus.success && (
                    <div className="mt-4 bg-success/10 text-success px-4 py-3 rounded-lg flex items-center gap-2">
                      <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <div>
                        <p className="font-medium">Message Sent Successfully!</p>
                        <p className="text-sm">
                          Thank you for contacting Seven Wings. We&apos;ll get back to you shortly.
                        </p>
                      </div>
                    </div>
                  )}

                  {submitStatus.error && (
                    <div className="mt-4 bg-danger/10 text-danger px-4 py-3 rounded-lg flex items-center gap-2">
                      <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <div>
                        <p className="font-medium">Error Sending Message</p>
                        <p className="text-sm">{submitStatus.error}</p>
                      </div>
                    </div>
                  )}
                </form>
              </motion.div>

              <div className="space-y-6">
                {[
                  {
                    icon: <FiMapPin />,
                    title: 'Office Address',
                    content: `SEVEN WINGS TECHNOLOGIES\n${OFFICE_ADDRESS}`,
                    onClick: () => window.open(MAPS_LINK, '_blank'),
                  },
                  {
                    icon: <FiPhone />,
                    title: 'Contact Numbers',
                    content: `Primary: +91 99640 09363\nSecondary: +91 90364 13385`,
                  },
                  {
                    icon: <FiMail />,
                    title: 'Email Address',
                    content: 'contact@sevenwingstech.com',
                  },
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`bg-white dark:bg-boxdark rounded-xl 
                      shadow-lg hover:shadow-xl p-6
                      transform hover:scale-105 transition-all duration-300
                      border-2 border-stroke dark:border-strokedark
                      group ${item.onClick ? 'cursor-pointer' : ''}`}
                    onClick={item.onClick}
                  >
                    <div className="flex items-start space-x-4">
                      <div
                        className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center
                        transform group-hover:scale-110 transition-transform duration-300"
                      >
                        <div className="text-white text-xl">{item.icon}</div>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-black dark:text-white mb-2 flex items-center gap-2">
                          {item.title}
                          {item.onClick && <FiMapPin className="text-primary animate-bounce" />}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 whitespace-pre-line">
                          {item.content}
                        </p>
                        {item.onClick && (
                          <p className="text-primary mt-2 text-sm">Click to open in Google Maps</p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 mb-12">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white dark:bg-boxdark rounded-xl shadow-xl p-4
                  border-2 border-stroke dark:border-strokedark"
              >
                <iframe
                  title="Seven Wings Technologies location"
                  src={MAPS_EMBED}
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-lg"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
};

export default Contact;
