import React from 'react';
import { Sprout, Target, Vibrate as Strategy, Phone, Mail, MapPin, Wheat, Users, Leaf, TrendingUp, Globe, Zap } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-800 to-green-600 text-white py-4 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Sprout className="h-8 w-8" />
              <h1 className="text-2xl font-bold">TradeIssaFarm</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#vision" className="hover:text-green-200 transition-colors">Vision</a>
              <a href="#goals" className="hover:text-green-200 transition-colors">Goals</a>
              <a href="#strategy" className="hover:text-green-200 transition-colors">Strategy</a>
              <a href="#contact" className="hover:text-green-200 transition-colors">Contact</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-emerald-50 py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-green-600 p-4 rounded-full">
                <Wheat className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              TradeIssaFarm
            </h1>
            <div className="mb-6">
              <p className="text-lg text-gray-600 mb-2">Founded by</p>
              <p className="text-2xl font-bold text-green-800">AYUBA ISSAKU</p>
              <p className="text-lg text-gray-600">Founder & CEO</p>
            </div>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Sustainable Agricultural Excellence • Premium Quality • Global Standards
            </p>
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-green-100">
              <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center justify-center">
                <Target className="h-6 w-6 mr-3" />
                Our Vision
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                To be a sustainable and innovative agricultural enterprise that delivers high-quality maize and livestock products to markets at home and abroad, while creating meaningful employment opportunities that empower communities and promote environmental stewardship.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Goals Section */}
      <section id="goals" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Goals</h2>
              <p className="text-xl text-gray-600">Driving excellence across every aspect of our agricultural operations</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl shadow-lg border border-green-100 hover:shadow-xl transition-shadow">
                <div className="bg-green-600 p-3 rounded-full w-fit mb-6">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Premium Quality Products</h3>
                <p className="text-gray-700">Produce premium maize and animal products that meet or exceed domestic and international market standards.</p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-sky-50 p-8 rounded-2xl shadow-lg border border-blue-100 hover:shadow-xl transition-shadow">
                <div className="bg-blue-600 p-3 rounded-full w-fit mb-6">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Community Empowerment</h3>
                <p className="text-gray-700">Provide sustainable employment and capacity-building for local workers and farming communities.</p>
              </div>

              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-8 rounded-2xl shadow-lg border border-emerald-100 hover:shadow-xl transition-shadow">
                <div className="bg-emerald-600 p-3 rounded-full w-fit mb-6">
                  <Leaf className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Environmental Stewardship</h3>
                <p className="text-gray-700">Promote sustainable farming practices that protect soil, water, and biodiversity.</p>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-8 rounded-2xl shadow-lg border border-orange-100 hover:shadow-xl transition-shadow">
                <div className="bg-orange-600 p-3 rounded-full w-fit mb-6">
                  <Strategy className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Reliable Supply Chains</h3>
                <p className="text-gray-700">Build reliable and transparent supply chains ensuring product quality, traceability, and timely delivery.</p>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-8 rounded-2xl shadow-lg border border-purple-100 hover:shadow-xl transition-shadow">
                <div className="bg-purple-600 p-3 rounded-full w-fit mb-6">
                  <Globe className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Global Market Access</h3>
                <p className="text-gray-700">Expand market access both locally and globally through certifications, partnerships, and marketing.</p>
              </div>

              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-8 rounded-2xl shadow-lg border border-cyan-100 hover:shadow-xl transition-shadow">
                <div className="bg-cyan-600 p-3 rounded-full w-fit mb-6">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Innovation & Technology</h3>
                <p className="text-gray-700">Foster innovation through technology adoption in all farm operations to improve efficiency and sustainability.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strategy Section */}
      <section id="strategy" className="py-20 bg-gradient-to-br from-gray-50 to-green-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Strategy</h2>
              <p className="text-xl text-gray-600">Comprehensive approach to sustainable agricultural excellence</p>
            </div>

            <div className="space-y-8">
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
                <div className="flex items-start space-x-6">
                  <div className="bg-green-600 p-3 rounded-full flex-shrink-0">
                    <Strategy className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Integrated Farming Approach</h3>
                    <p className="text-gray-700">Integrate crop and livestock farming techniques to optimize resource use and increase productivity.</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
                <div className="flex items-start space-x-6">
                  <div className="bg-blue-600 p-3 rounded-full flex-shrink-0">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Workforce Development</h3>
                    <p className="text-gray-700">Invest in workforce development, training, and fair labor practices to enhance employee skills and well-being.</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
                <div className="flex items-start space-x-6">
                  <div className="bg-emerald-600 p-3 rounded-full flex-shrink-0">
                    <Wheat className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Advanced Agricultural Techniques</h3>
                    <p className="text-gray-700">Utilize high-yield, climate-resilient maize varieties and advanced animal breeding and health management.</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
                <div className="flex items-start space-x-6">
                  <div className="bg-teal-600 p-3 rounded-full flex-shrink-0">
                    <Leaf className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Environmental Management</h3>
                    <p className="text-gray-700">Implement environmental management practices such as crop rotation, organic fertilizers, and waste recycling.</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
                <div className="flex items-start space-x-6">
                  <div className="bg-orange-600 p-3 rounded-full flex-shrink-0">
                    <TrendingUp className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Infrastructure Development</h3>
                    <p className="text-gray-700">Develop cold storage, transport logistics, and packaging infrastructure to meet export requirements.</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
                <div className="flex items-start space-x-6">
                  <div className="bg-purple-600 p-3 rounded-full flex-shrink-0">
                    <Globe className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Stakeholder Engagement</h3>
                    <p className="text-gray-700">Engage with industry stakeholders, government bodies, and international partners to stay aligned with market trends and regulations.</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
                <div className="flex items-start space-x-6">
                  <div className="bg-cyan-600 p-3 rounded-full flex-shrink-0">
                    <Target className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Transparency & Trust</h3>
                    <p className="text-gray-700">Promote transparency about farming and employment practices to build trust with consumers and partners.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-r from-green-800 to-green-600">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-8">Get In Touch</h2>
            <p className="text-xl text-green-100 mb-12">Ready to partner with us or learn more about our sustainable farming practices?</p>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
                <div className="flex items-center justify-center mb-4">
                  <div className="bg-white/20 p-3 rounded-full">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-4">Phone Numbers</h3>
                <div className="space-y-2">
                  <a href="tel:+233246019929" className="block text-green-100 hover:text-white transition-colors text-lg">
                    +233 24 601 9929
                  </a>
                  <a href="tel:+233554355763" className="block text-green-100 hover:text-white transition-colors text-lg">
                    +233 55 435 5763
                  </a>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
                <div className="flex items-center justify-center mb-4">
                  <div className="bg-white/20 p-3 rounded-full">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-4">Location</h3>
                <p className="text-green-100 text-lg">
                  Afram Plains South (Tease)<br />
                  Eastern Region, Ghana
                </p>
                <p className="text-green-200 text-sm mt-2">
                  Serving local and international markets
                </p>
              </div>
            </div>

            <div className="mt-12 p-8 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-green-100 mb-2">Leadership</h3>
                <p className="text-2xl font-bold text-white">AYUBA ISSAKU</p>
                <p className="text-green-200">Founder & CEO</p>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Commitment</h3>
              <p className="text-green-100 text-lg leading-relaxed">
                At TradeIssaFarm, we're committed to sustainable agriculture, community empowerment, and delivering premium quality products to markets worldwide. Contact us to explore partnership opportunities and learn more about our innovative farming practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center space-x-3">
            <Sprout className="h-6 w-6" />
            <p className="text-gray-400">© 2025 TradeIssaFarm. Sustainable Agriculture • Premium Quality • Global Standards</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;