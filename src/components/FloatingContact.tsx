import { Phone, MessageCircle } from 'lucide-react';

const FloatingContact = () => {
  const handleCall = () => {
    window.location.href = 'tel:+61298765432';
    // Google Analytics event tracking
    if (window.gtag) {
      window.gtag('event', 'phone_call', {
        event_category: 'contact',
        event_label: 'floating_button',
      });
    }
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/61298765432?text=G%27day! I need roofing services in Australia. Can you help?', '_blank');
    // Google Analytics event tracking
    if (window.gtag) {
      window.gtag('event', 'whatsapp_click', {
        event_category: 'contact',
        event_label: 'floating_button',
      });
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-3">
      {/* WhatsApp Button */}
      <button
        onClick={handleWhatsApp}
        className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 group"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
        <span className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          WhatsApp Us
        </span>
      </button>

      {/* Call Button */}
      <button
        onClick={handleCall}
        className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 group animate-pulse"
        aria-label="Call us now"
      >
        <Phone className="h-6 w-6" />
        <span className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          Call Now
        </span>
      </button>
    </div>
  );
};

export default FloatingContact;