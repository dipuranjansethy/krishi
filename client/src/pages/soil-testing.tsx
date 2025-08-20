import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertSoilTestBookingSchema } from "@shared/schema";
import { 
  CheckCircle, 
  FlaskConical, 
  Users, 
  Clock, 
  Phone,
  MapPin,
  Calendar,
  Sprout
} from "lucide-react";
import { z } from "zod";

const bookingFormSchema = insertSoilTestBookingSchema.extend({
  agreeTerms: z.boolean().refine(val => val === true, {
    message: "You must agree to the terms and conditions"
  })
});

type BookingFormData = z.infer<typeof bookingFormSchema>;

export default function SoilTesting() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      location: "",
      farmSize: "",
      currentCrop: "",
      collectionDate: "",
      additionalInfo: "",
      agreeTerms: false
    }
  });

  const bookingMutation = useMutation({
    mutationFn: async (data: BookingFormData) => {
      const { agreeTerms, ...bookingData } = data;
      const response = await apiRequest("POST", "/api/soil-test-booking", {
        ...bookingData,
        farmSize: data.farmSize ? parseFloat(data.farmSize) : undefined,
        collectionDate: data.collectionDate ? new Date(data.collectionDate).toISOString() : undefined
      });
      return response.json();
    },
    onSuccess: () => {
      setIsSubmitted(true);
      queryClient.invalidateQueries({ queryKey: ["/api/soil-test-bookings"] });
      toast({
        title: "Booking Confirmed!",
        description: "Your soil test has been booked successfully. We'll contact you soon.",
      });
    },
    onError: (error) => {
      toast({
        title: "Booking Failed",
        description: "Unable to book soil test. Please try again or contact support.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: BookingFormData) => {
    bookingMutation.mutate(data);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-green-50 rounded-2xl p-12 border border-green-200">
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
            <h1 className="text-3xl font-bold text-gray-900 mb-4" data-testid="text-booking-success">
              Soil Test Booked Successfully!
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Thank you for booking with Krishi Mitra. Our expert will visit your farm to collect soil samples.
            </p>
            <div className="bg-white rounded-xl p-6 mb-8 text-left max-w-md mx-auto">
              <h3 className="font-semibold text-gray-900 mb-4">What happens next:</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-green-500" />
                  <span>We'll call you within 24 hours</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-green-500" />
                  <span>Schedule convenient collection time</span>
                </li>
                <li className="flex items-center space-x-3">
                  <FlaskConical className="w-5 h-5 text-green-500" />
                  <span>Expert collects soil samples</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-green-500" />
                  <span>Results ready in 48 hours</span>
                </li>
              </ul>
            </div>
            <Button 
              onClick={() => setIsSubmitted(false)}
              className="mr-4"
              data-testid="button-book-another"
            >
              Book Another Test
            </Button>
            <Button 
              variant="outline"
              onClick={() => window.location.href = "/"}
              data-testid="button-home"
            >
              Go to Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Soil Analysis & Testing
          </h1>
          <p className="text-xl text-gray-600">
            Get detailed soil analysis to maximize your crop yield
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Soil Analysis Info */}
          <div className="space-y-8">
            <Card className="bg-gradient-to-br from-secondary/10 to-amber-50 border-amber-200">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900 flex items-center">
                  <FlaskConical className="w-8 h-8 text-secondary mr-3" />
                  Why Soil Testing Matters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Nutrient Analysis</h4>
                    <p className="text-gray-600">Determine N-P-K levels and micronutrients in your soil</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">pH Testing</h4>
                    <p className="text-gray-600">Check soil acidity/alkalinity for optimal crop growth</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Custom Recommendations</h4>
                    <p className="text-gray-600">Get personalized fertilizer and crop suggestions</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Expert Consultation</h4>
                    <p className="text-gray-600">Talk to soil experts about your test results</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-8 text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2" data-testid="text-price">₹299</div>
                <div className="text-lg text-blue-700 font-medium">Complete Soil Analysis</div>
                <div className="text-sm text-blue-600 mt-2">Results in 48 hours</div>
                <div className="mt-4 text-sm text-blue-700">
                  • Free technician visit included<br/>
                  • Detailed PDF report<br/>
                  • Expert recommendations<br/>
                  • Phone consultation included
                </div>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-6">
                <div className="flex items-center space-x-2 text-green-800 mb-3">
                  <Users className="w-5 h-5" />
                  <span className="font-medium">Trusted by 25,000+ farmers</span>
                </div>
                <p className="text-sm text-green-700">
                  Join thousands of farmers who have improved their crop yield by up to 30% using our soil analysis recommendations.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Soil Test Booking Form */}
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl text-gray-900">
                Book Your Soil Test
              </CardTitle>
              <p className="text-gray-600">
                Fill out the form below and our expert will visit your farm
              </p>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter your full name" 
                              {...field} 
                              data-testid="input-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="+91 XXXXX XXXXX" 
                              {...field} 
                              data-testid="input-phone"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Farm Location *</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Village, District, State" 
                            {...field} 
                            data-testid="input-location"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="farmSize"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Farm Size (Acres)</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              placeholder="e.g., 5" 
                              {...field} 
                              data-testid="input-farm-size"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="currentCrop"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Current Crop</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-crop">
                                <SelectValue placeholder="Select Current Crop" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="wheat">Wheat</SelectItem>
                              <SelectItem value="rice">Rice</SelectItem>
                              <SelectItem value="cotton">Cotton</SelectItem>
                              <SelectItem value="sugarcane">Sugarcane</SelectItem>
                              <SelectItem value="maize">Maize</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="collectionDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Preferred Collection Date</FormLabel>
                        <FormControl>
                          <Input 
                            type="date" 
                            {...field} 
                            data-testid="input-collection-date"
                            min={new Date().toISOString().split('T')[0]}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="additionalInfo"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Additional Information</FormLabel>
                        <FormControl>
                          <Textarea 
                            rows={3}
                            placeholder="Any specific concerns about your soil?" 
                            {...field} 
                            data-testid="textarea-additional-info"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="agreeTerms"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            data-testid="checkbox-agree-terms"
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="text-sm text-gray-700">
                            I agree to the{" "}
                            <a href="#" className="text-primary hover:underline">
                              Terms & Conditions
                            </a>{" "}
                            and understand that a technician will visit my farm to collect soil samples.
                          </FormLabel>
                          <FormMessage />
                        </div>
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    className="w-full bg-primary hover:bg-primary-dark text-white py-4 px-6 rounded-xl font-semibold text-lg transition-colors shadow-lg hover:shadow-xl transform hover:scale-105"
                    disabled={bookingMutation.isPending}
                    data-testid="button-book-soil-test"
                  >
                    {bookingMutation.isPending ? (
                      <>
                        <Clock className="w-5 h-5 mr-2 animate-spin" />
                        Booking...
                      </>
                    ) : (
                      <>
                        <FlaskConical className="w-5 h-5 mr-2" />
                        Book Soil Test - ₹299
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
