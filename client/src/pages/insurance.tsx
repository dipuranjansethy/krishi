import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  Shield, 
  CheckCircle, 
  Cloud, 
  Heart,
  Calculator,
  ExternalLink,
  Phone,
  FileText,
  TrendingUp
} from "lucide-react";
import { z } from "zod";

const premiumCalculatorSchema = z.object({
  cropType: z.string().min(1, "Please select a crop type"),
  area: z.string().min(1, "Please enter the area"),
  sumInsured: z.string().min(1, "Please enter sum insured amount"),
  state: z.string().min(1, "Please select your state")
});

type PremiumFormData = z.infer<typeof premiumCalculatorSchema>;

interface PremiumResult {
  totalSumInsured: number;
  totalPremium: number;
  subsidyAmount: number;
  farmerPremium: number;
  subsidyPercentage: number;
}

export default function Insurance() {
  const { toast } = useToast();
  const [premiumResult, setPremiumResult] = useState<PremiumResult | null>(null);

  const form = useForm<PremiumFormData>({
    resolver: zodResolver(premiumCalculatorSchema),
    defaultValues: {
      cropType: "",
      area: "",
      sumInsured: "",
      state: ""
    }
  });

  const calculateMutation = useMutation({
    mutationFn: async (data: PremiumFormData) => {
      const response = await apiRequest("POST", "/api/insurance/calculate", data);
      return response.json();
    },
    onSuccess: (data: PremiumResult) => {
      setPremiumResult(data);
      toast({
        title: "Premium Calculated",
        description: "Your insurance premium has been calculated successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Calculation Failed",
        description: "Unable to calculate premium. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: PremiumFormData) => {
    calculateMutation.mutate(data);
  };

  const insuranceSchemes = [
    {
      id: "pmfby",
      title: "PM Fasal Bima Yojana",
      description: "Government-backed crop insurance with subsidized premiums covering natural disasters, pests, and diseases.",
      icon: <Shield className="w-8 h-8 text-indigo-600" />,
      features: [
        "Up to 90% subsidy on premium",
        "Covers all major crops",
        "Quick claim settlement",
        "Technology-enabled assessment"
      ],
      color: "indigo",
      buttonText: "Apply for PMFBY"
    },
    {
      id: "weather",
      title: "Weather-Based Insurance",
      description: "Protection against adverse weather conditions based on weather parameters like rainfall, temperature, and humidity.",
      icon: <Cloud className="w-8 h-8 text-blue-600" />,
      features: [
        "Automatic claim triggers",
        "No field visits required",
        "Fast payouts",
        "Satellite-based monitoring"
      ],
      color: "blue",
      buttonText: "Get Quote"
    },
    {
      id: "livestock",
      title: "Livestock Insurance",
      description: "Comprehensive coverage for cattle, buffalo, goats, and poultry against diseases, accidents, and natural disasters.",
      icon: <Heart className="w-8 h-8 text-green-600" />,
      features: [
        "Individual animal coverage",
        "Disease & accident cover",
        "Veterinary support",
        "Tag-based identification"
      ],
      color: "green",
      buttonText: "Learn More"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Crop Insurance & Protection
          </h1>
          <p className="text-xl text-gray-600">
            Protect your harvest with comprehensive insurance coverage
          </p>
        </div>

        {/* Insurance Schemes */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {insuranceSchemes.map((scheme) => (
            <Card 
              key={scheme.id} 
              className="shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
              data-testid={`card-${scheme.id}`}
            >
              <CardHeader>
                <div className={`w-16 h-16 bg-${scheme.color}-100 rounded-full flex items-center justify-center mb-6`}>
                  {scheme.icon}
                </div>
                <CardTitle className="text-xl text-gray-900">{scheme.title}</CardTitle>
                <p className="text-gray-600">{scheme.description}</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-8">
                  {scheme.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className={`w-full bg-${scheme.color}-600 hover:bg-${scheme.color}-700`}
                  data-testid={`button-${scheme.id}`}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  {scheme.buttonText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Premium Calculator */}
        <Card className="shadow-xl border border-gray-100 mb-12">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-gray-900 flex items-center justify-center">
              <Calculator className="w-8 h-8 mr-3 text-primary" />
              Insurance Premium Calculator
            </CardTitle>
            <p className="text-gray-600">
              Calculate your crop insurance premium and subsidy amount
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Calculator Form */}
              <div>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="cropType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Crop Type</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-crop-type">
                                  <SelectValue placeholder="Select Crop" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="wheat">Wheat</SelectItem>
                                <SelectItem value="rice">Rice</SelectItem>
                                <SelectItem value="cotton">Cotton</SelectItem>
                                <SelectItem value="sugarcane">Sugarcane</SelectItem>
                                <SelectItem value="maize">Maize</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="area"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Area (Acres)</FormLabel>
                            <FormControl>
                              <Input 
                                type="number" 
                                placeholder="e.g., 10" 
                                {...field} 
                                data-testid="input-area"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="sumInsured"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Sum Insured (₹ per acre)</FormLabel>
                            <FormControl>
                              <Input 
                                type="number" 
                                placeholder="e.g., 50000" 
                                {...field} 
                                data-testid="input-sum-insured"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="state"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>State</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-state">
                                  <SelectValue placeholder="Select State" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="punjab">Punjab</SelectItem>
                                <SelectItem value="haryana">Haryana</SelectItem>
                                <SelectItem value="uttar-pradesh">Uttar Pradesh</SelectItem>
                                <SelectItem value="maharashtra">Maharashtra</SelectItem>
                                <SelectItem value="karnataka">Karnataka</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-primary hover:bg-primary-dark text-white py-4 px-6 rounded-xl font-semibold text-lg transition-colors"
                      disabled={calculateMutation.isPending}
                      data-testid="button-calculate-premium"
                    >
                      {calculateMutation.isPending ? (
                        <>
                          <Calculator className="w-5 h-5 mr-2 animate-spin" />
                          Calculating...
                        </>
                      ) : (
                        <>
                          <Calculator className="w-5 h-5 mr-2" />
                          Calculate Premium
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </div>

              {/* Results */}
              <div>
                {premiumResult ? (
                  <Card className="bg-green-50 border-green-200">
                    <CardHeader>
                      <CardTitle className="text-green-800 flex items-center">
                        <TrendingUp className="w-6 h-6 mr-2" />
                        Premium Calculation Results
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex justify-between items-center p-4 bg-white rounded-lg">
                        <span className="text-gray-700">Total Sum Insured:</span>
                        <span className="font-bold text-gray-900" data-testid="text-total-sum-insured">
                          ₹{premiumResult.totalSumInsured.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-4 bg-white rounded-lg">
                        <span className="text-gray-700">Total Premium:</span>
                        <span className="font-bold text-gray-900" data-testid="text-total-premium">
                          ₹{premiumResult.totalPremium.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-4 bg-green-100 rounded-lg">
                        <span className="text-green-700">Government Subsidy ({premiumResult.subsidyPercentage}%):</span>
                        <span className="font-bold text-green-800" data-testid="text-subsidy-amount">
                          ₹{premiumResult.subsidyAmount.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-4 bg-blue-100 rounded-lg border-2 border-blue-300">
                        <span className="text-blue-700 font-semibold">Your Premium:</span>
                        <span className="font-bold text-blue-800 text-xl" data-testid="text-farmer-premium">
                          ₹{premiumResult.farmerPremium.toLocaleString()}
                        </span>
                      </div>
                      
                      <div className="mt-6 space-y-3">
                        <Button className="w-full" data-testid="button-apply-insurance">
                          <FileText className="w-4 h-4 mr-2" />
                          Apply for Insurance
                        </Button>
                        <Button variant="outline" className="w-full" data-testid="button-contact-agent">
                          <Phone className="w-4 h-4 mr-2" />
                          Contact Insurance Agent
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <Card className="bg-gray-50 border-gray-200">
                    <CardContent className="p-12 text-center">
                      <Calculator className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-700 mb-2">
                        Premium Calculator
                      </h3>
                      <p className="text-gray-600">
                        Fill out the form to calculate your insurance premium and see how much subsidy you can get.
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Insurance Benefits */}
        <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-4">Why Choose Crop Insurance?</h2>
              <p className="text-blue-100">Protect your livelihood and ensure financial security</p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-6 text-center">
              <div>
                <Shield className="w-12 h-12 mx-auto mb-4 text-blue-200" />
                <h3 className="font-semibold mb-2">Risk Protection</h3>
                <p className="text-sm text-blue-100">Coverage against natural disasters, pests, and diseases</p>
              </div>
              <div>
                <TrendingUp className="w-12 h-12 mx-auto mb-4 text-blue-200" />
                <h3 className="font-semibold mb-2">Financial Security</h3>
                <p className="text-sm text-blue-100">Guaranteed compensation for crop losses</p>
              </div>
              <div>
                <CheckCircle className="w-12 h-12 mx-auto mb-4 text-blue-200" />
                <h3 className="font-semibold mb-2">Easy Claims</h3>
                <p className="text-sm text-blue-100">Simple and fast claim settlement process</p>
              </div>
              <div>
                <Heart className="w-12 h-12 mx-auto mb-4 text-blue-200" />
                <h3 className="font-semibold mb-2">Peace of Mind</h3>
                <p className="text-sm text-blue-100">Farm with confidence knowing you're protected</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
