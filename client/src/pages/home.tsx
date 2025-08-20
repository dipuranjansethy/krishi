import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  BarChart3, 
  Cloud, 
  FlaskConical, 
  HelpCircle,
  TrendingUp,
  Users,
  MapPin,
  Award
} from "lucide-react";

export default function Home() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative hero-gradient text-white py-20 lg:py-32 overflow-hidden">
        {/* Agricultural background pattern */}
        <div className="absolute inset-0 opacity-10 bg-pattern"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
                Your Smart <span className="text-green-200">Farming</span> Assistant
              </h1>
              <p className="text-xl lg:text-2xl mb-8 text-green-100">
                Get real-time mandi prices, weather updates, soil analysis, and expert farming advice in your local language.
              </p>
              <p className="text-lg mb-8 text-green-200 font-medium">
                वास्तविक समय में मंडी भाव, मौसम की जानकारी और कृषि सलाह प्राप्त करें
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={() => scrollToSection('chatbot')}
                  className="btn-accent text-lg px-8 py-4"
                  data-testid="button-chat-assistant"
                >
                  Chat with AI Assistant
                </Button>
                <Link href="/mandi-prices">
                  <Button 
                    variant="outline" 
                    className="btn-secondary text-lg px-8 py-4 text-black"
                    data-testid="button-view-mandi-prices"
                  >
                    View Mandi Prices
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="hidden lg:block">
              <div className="glass-effect rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                      <BarChart3 className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-semibold">Live Prices</h3>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-400 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Cloud className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-semibold">Weather</h3>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-amber-400 rounded-full flex items-center justify-center mx-auto mb-4">
                      <FlaskConical className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-semibold">Soil Test</h3>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-purple-400 rounded-full flex items-center justify-center mx-auto mb-4">
                      <HelpCircle className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-semibold">AI Assistant</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-bg-light-green border-b border-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary" data-testid="text-active-farmers">10,000+</div>
              <p className="text-gray-600 mt-1">Active Farmers</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary" data-testid="text-mandis-covered">500+</div>
              <p className="text-gray-600 mt-1">Mandis Covered</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary" data-testid="text-soil-tests">25,000+</div>
              <p className="text-gray-600 mt-1">Soil Tests Done</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary" data-testid="text-languages">5</div>
              <p className="text-gray-600 mt-1">Languages Supported</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need for Smart Farming
            </h2>
            <p className="text-xl text-gray-600">
              Access all essential farming tools in one place
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Link href="/mandi-prices">
              <Card className="card-hover cursor-pointer" data-testid="card-mandi-prices">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <TrendingUp className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Live Mandi Prices</h3>
                  <p className="text-gray-600 mb-6">
                    Get real-time crop prices from 500+ mandis across India
                  </p>
                  <Button className="w-full" data-testid="button-explore-prices">
                    Explore Prices
                  </Button>
                </CardContent>
              </Card>
            </Link>

            <Link href="/weather">
              <Card className="card-hover cursor-pointer" data-testid="card-weather">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Cloud className="w-8 h-8 text-blue-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Weather Forecast</h3>
                  <p className="text-gray-600 mb-6">
                    7-day weather forecast with farming recommendations
                  </p>
                  <Button className="w-full" data-testid="button-check-weather">
                    Check Weather
                  </Button>
                </CardContent>
              </Card>
            </Link>

            <Link href="/soil-testing">
              <Card className="card-hover cursor-pointer" data-testid="card-soil-testing">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <FlaskConical className="w-8 h-8 text-amber-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Soil Analysis</h3>
                  <p className="text-gray-600 mb-6">
                    Professional soil testing with detailed recommendations
                  </p>
                  <Button className="w-full" data-testid="button-book-test">
                    Book Test - ₹299
                  </Button>
                </CardContent>
              </Card>
            </Link>

            <Link href="/insurance">
              <Card className="card-hover cursor-pointer" data-testid="card-insurance">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Award className="w-8 h-8 text-indigo-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Crop Insurance</h3>
                  <p className="text-gray-600 mb-6">
                    Protect your crops with comprehensive insurance coverage
                  </p>
                  <Button className="w-full" data-testid="button-get-insured">
                    Get Insured
                  </Button>
                </CardContent>
              </Card>
            </Link>

            <Card className="card-hover" data-testid="card-schemes">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Government Schemes</h3>
                <p className="text-gray-600 mb-6">
                  Access PM-KISAN, KCC, and other farmer welfare schemes
                </p>
                <Button className="w-full" data-testid="button-view-schemes">
                  View Schemes
                </Button>
              </CardContent>
            </Card>

            <Link href="/contact">
              <Card className="card-hover cursor-pointer" data-testid="card-support">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-purple-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <MapPin className="w-8 h-8 text-purple-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">24/7 Support</h3>
                  <p className="text-gray-600 mb-6">
                    Get expert support in your local language anytime
                  </p>
                  <Button className="w-full" data-testid="button-get-support">
                    Get Support
                  </Button>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Transform Your Farming?
          </h2>
          <p className="text-xl mb-8 text-green-100">
            Join thousands of farmers already benefiting from Krishi Mitra's smart farming solutions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/soil-testing">
              <Button 
                size="lg" 
                className="btn-accent text-lg px-8 py-4"
                data-testid="button-cta-book-test"
              >
                Book Soil Test Now
              </Button>
            </Link>
            <Link href="/contact">
              <Button 
                variant="outline" 
                size="lg" 
                className="btn-secondary text-lg px-8 py-4"
                data-testid="button-cta-contact"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
