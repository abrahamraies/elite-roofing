import { Link } from 'react-router-dom';
import { 
  Home, 
  Building, 
  AlertTriangle, 
  Search, 
  Wrench, 
  Shield,
  CheckCircle,
  ChevronRight
} from 'lucide-react';

const WhatWeDo = () => {
  const services = [
    {
      icon: Home,
      title: "Residential Roofing",
      description: "Complete residential roofing solutions including new installations, roof restorations, and repairs for all Australian home types.",
      features: ["New Roof Installation", "Roof Restoration", "Colorbond® Steel Roofing", "Tile Roof Repairs", "Guttering & Downpipes"],
      image: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      price: "Starting at $12,000 AUD"
    },
    {
      icon: Building,
      title: "Commercial Roofing",
      description: "Professional commercial roofing services for Australian businesses, warehouses, and industrial buildings with quality materials.",
      features: ["Metal Deck Roofing", "Membrane Roofing", "Industrial Guttering", "Roof Safety Systems", "Preventive Maintenance"],
      image: "https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      price: "Custom Quote"
    },
    {
      icon: AlertTriangle,
      title: "Emergency Roof Repair",
      description: "24/7 emergency roof repair services across Australia for storm damage, leaks, and urgent roofing problems. Fast response guaranteed.",
      features: ["Storm Damage Repair", "Leak Detection & Repair", "24/7 Emergency Service", "Temporary Roof Protection", "Insurance Claims Assistance"],
      image: "https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      price: "From $750 AUD"
    },
    {
      icon: Search,
      title: "Roof Inspection",
      description: "Comprehensive roof inspections across Australia to assess condition, identify problems, and provide detailed reports for maintenance planning.",
      features: ["Complete Roof Assessment", "Detailed Inspection Report", "Photo Documentation", "Maintenance Recommendations", "Pre-Purchase Inspections"],
      image: "https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      price: "From $350 AUD"
    },
    {
      icon: Wrench,
      title: "Roof Maintenance",
      description: "Preventive roof maintenance services across Australia to extend roof life, prevent costly repairs, and maintain optimal performance.",
      features: ["Gutter Cleaning", "Tile Replacement", "Roof Cleaning", "Ventilation Maintenance", "Annual Maintenance Plans"],
      image: "https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      price: "From $450 AUD"
    },
    {
      icon: Shield,
      title: "Roof Restoration",
      description: "Professional roof restoration services to restore aging Australian roofs to like-new condition with advanced materials and techniques.",
      features: ["High-Pressure Cleaning", "Protective Coatings", "Tile Restoration", "Gutter Restoration", "10-Year Warranty"],
      image: "https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      price: "From $4,500 AUD"
    }
  ];

  const beforeAfterImages = [
    {
      before: "https://images.pexels.com/photos/280232/pexels-photo-280232.jpeg?auto=compress&cs=tinysrgb&w=600",
      after: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=600",
      title: "Complete Roof Restoration",
      description: "Old terracotta tiles restored with Colorbond® steel roofing"
    },
    {
      before: "https://images.pexels.com/photos/280232/pexels-photo-280232.jpeg?auto=compress&cs=tinysrgb&w=600",
      after: "https://images.pexels.com/photos/2111768/pexels-photo-2111768.jpeg?auto=compress&cs=tinysrgb&w=600",
      title: "Storm Damage Repair",
      description: "Emergency repair after severe Brisbane storm damage"
    },
    {
      before: "https://images.pexels.com/photos/280232/pexels-photo-280232.jpeg?auto=compress&cs=tinysrgb&w=600",
      after: "https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=600",
      title: "Commercial Roof Upgrade",
      description: "Complete upgrade of Sydney warehouse metal roof system"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 to-blue-700 text-white py-20">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/2111768/pexels-photo-2111768.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')"
          }}
          aria-hidden="true"
        ></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Professional Roofing <span className="text-orange-400">Services</span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
            Comprehensive roofing solutions for residential and commercial properties. 
            Quality workmanship, reliable service, and competitive pricing.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Roofing Services
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              From emergency repairs to complete roof replacements, we provide comprehensive 
              roofing services with quality materials and expert craftsmanship.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                <div className="relative h-48">
                  <img
                    src={service.image}
                    alt={`${service.title} - Professional roofing service`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-blue-600 text-white p-3 rounded-full">
                    <service.icon className="h-6 w-6" />
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-gray-900">{service.title}</h3>
                    <span className="text-orange-600 font-semibold text-sm">{service.price}</span>
                  </div>
                  
                  <p className="text-gray-700 mb-4">{service.description}</p>
                  
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <Link
                    to="/contact"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 inline-flex items-center justify-center"
                    onClick={() => {
                      if (window.gtag) {
                        window.gtag('event', 'service_inquiry', {
                          event_category: 'conversion',
                          event_label: service.title.toLowerCase().replace(/\s+/g, '_'),
                        });
                      }
                    }}
                  >
                    Get Free Quote
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before & After Gallery */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Before & After Gallery
            </h2>
            <p className="text-lg text-gray-700">
              See the dramatic transformation our professional roofing services provide
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {beforeAfterImages.map((project, index) => (
              <div key={index} className="bg-gray-50 rounded-xl overflow-hidden shadow-lg">
                <div className="grid grid-cols-2">
                  <div className="relative">
                    <img
                      src={project.before}
                      alt={`Before ${project.title} - damaged roof condition`}
                      className="w-full h-32 object-cover"
                    />
                    <div className="absolute bottom-2 left-2 bg-red-600 text-white px-2 py-1 rounded text-xs font-medium">
                      BEFORE
                    </div>
                  </div>
                  <div className="relative">
                    <img
                      src={project.after}
                      alt={`After ${project.title} - completed roofing work`}
                      className="w-full h-32 object-cover"
                    />
                    <div className="absolute bottom-2 right-2 bg-green-600 text-white px-2 py-1 rounded text-xs font-medium">
                      AFTER
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-gray-700 text-sm">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose Elite Roofing Solutions?
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Quality roofing services you can trust with professional installation, 
              competitive pricing, and exceptional customer service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-orange-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Licensed & Insured</h3>
              <p className="text-blue-100">Fully licensed roofing contractor with comprehensive insurance coverage</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Quality Materials</h3>
              <p className="text-blue-100">Premium roofing materials from trusted manufacturers with warranties</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">24/7 Emergency</h3>
              <p className="text-blue-100">Emergency roofing services available around the clock</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Home className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">15+ Years Experience</h3>
              <p className="text-blue-100">Extensive experience in residential and commercial roofing</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Contact our expert roofing team today for a free consultation and quote. 
            Professional service, competitive pricing, and quality workmanship guaranteed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 inline-flex items-center justify-center"
              onClick={() => {
                if (window.gtag) {
                  window.gtag('event', 'cta_click', {
                    event_category: 'conversion',
                    event_label: 'services_get_quote',
                  });
                }
              }}
            >
              Get Your Free Quote
              <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
            <a
              href="tel:+61298765432"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-200 inline-flex items-center justify-center"
              onClick={() => {
                if (window.gtag) {
                  window.gtag('event', 'phone_call', {
                    event_category: 'contact',
                    event_label: 'services_call_now',
                  });
                }
              }}
            >
              Call Now: (02) 9876 5432
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhatWeDo;