import { Link } from 'react-router-dom';
import { 
  Award, 
  Shield, 
  Clock, 
  Star, 
  ChevronRight,
  Users,
  Home as HomeIcon
} from 'lucide-react';

const LandingPage = () => {
  const testimonials = [
    {
      name: "Sarah Mitchell",
      location: "Bondi, NSW",
      rating: 5,
      text: "Exceptional roof restoration service! Professional team, quality Australian materials, and completed on time. Highly recommend Elite Roofing Solutions Australia.",
      service: "Roof Restoration"
    },
    {
      name: "David Thompson",
      location: "Toorak, VIC",
      rating: 5,
      text: "Quick emergency roof repair during the Melbourne storms. Available 24/7 and fixed our tile roof leak immediately. Outstanding customer service!",
      service: "Emergency Repair"
    },
    {
      name: "Lisa Chen",
      location: "Fortitude Valley, QLD",
      rating: 5,
      text: "Commercial roofing project for our Brisbane warehouse completed flawlessly. Licensed contractors, competitive pricing, and excellent workmanship. Great experience!",
      service: "Commercial Roofing"
    }
  ];

  const certifications = [
    "Licensed & Insured Australian Roofing Contractor",
    "Master Builders Association Member",
    "Colorbond® Accredited Installer",
    "WorkSafe Australia Certified",
    "15+ Years Experience"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/280221/pexels-photo-280221.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')"
          }}
          aria-hidden="true"
        ></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              Australia's Premier <span className="text-orange-400">Roofing</span> Specialists
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Expert roofing contractor with 15+ years experience across Australia in residential and commercial roofing services. 
              Fully licensed, insured, and committed to quality workmanship. ABN: 12 345 678 901
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/contact"
                className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg text-lg font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200 inline-flex items-center"
                onClick={() => {
                  if (window.gtag) {
                    window.gtag('event', 'cta_click', {
                      event_category: 'conversion',
                      event_label: 'hero_free_quote',
                    });
                  }
                }}
              >
                Get Free Quote
                <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
              <a
                href="tel:+61298765432"
                className="bg-transparent border-2 border-white hover:bg-white hover:text-blue-800 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-200 inline-flex items-center"
                onClick={() => {
                  if (window.gtag) {
                    window.gtag('event', 'phone_call', {
                      event_category: 'contact',
                      event_label: 'hero_call_now',
                    });
                  }
                }}
              >
                Call Now: (02) 9876 5432
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                About Elite Roofing Solutions Australia
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                With over 15 years of experience in the Australian roofing industry, Elite Roofing Solutions 
                has built a reputation as one of Australia's most trusted roofing contractors. We 
                specialise in residential and commercial roofing services across major cities, providing quality 
                workmanship and exceptional customer service.
              </p>
              <p className="text-lg text-gray-700 mb-8">
                Our team of licensed and insured professionals uses only the highest quality Australian-approved 
                materials and latest techniques to ensure your roof provides lasting protection 
                for your property. From emergency repairs to complete roof restorations and replacements, we 
                handle projects of all sizes across Australia with precision and care.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">15+</h3>
                  <p className="text-gray-600">Years Experience</p>
                </div>
                <div className="text-center">
                  <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-8 w-8 text-orange-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">500+</h3>
                  <p className="text-gray-600">Happy Customers</p>
                </div>
                <div className="text-center">
                  <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <HomeIcon className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">1000+</h3>
                  <p className="text-gray-600">Roofs Completed</p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/2111768/pexels-photo-2111768.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt="Professional roofer working on residential roof installation"
                className="w-full h-96 object-cover rounded-lg shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-orange-600 text-white p-6 rounded-lg shadow-xl">
                <div className="flex items-center space-x-2">
                  <Award className="h-8 w-8" />
                  <div>
                    <p className="font-bold">Licensed &</p>
                    <p className="font-bold">Insured</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Australian Certifications & Credentials
            </h2>
            <p className="text-lg text-gray-700">
              Fully licensed, insured, and certified Australian roofing professionals
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <Shield className="h-6 w-6 text-blue-600" />
                  </div>
                  <span className="text-gray-900 font-medium">{cert}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-lg text-gray-700">
              Don't just take our word for it - hear from our satisfied customers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                <div className="border-t pt-4">
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.location}</p>
                  <p className="text-sm text-orange-600 font-medium">{testimonial.service}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-800 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready for a Free Roofing Quote?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Get expert roofing services from licensed Australian professionals. Emergency repairs available 24/7 across major cities. 
            Contact us today for your free, no-obligation quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg text-lg font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200 inline-flex items-center justify-center"
              onClick={() => {
                if (window.gtag) {
                  window.gtag('event', 'cta_click', {
                    event_category: 'conversion',
                    event_label: 'bottom_free_quote',
                  });
                }
              }}
            >
              Get Your Free Quote
              <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/services"
              className="bg-transparent border-2 border-white hover:bg-white hover:text-blue-800 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-200 inline-flex items-center justify-center"
            >
              View Our Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;