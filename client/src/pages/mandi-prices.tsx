import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingUp, TrendingDown, Search, RefreshCw } from "lucide-react";
import type { MandiPrice } from "@shared/schema";

export default function MandiPrices() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedState, setSelectedState] = useState("all");
  const [selectedMandi, setSelectedMandi] = useState("all");

  const { data: prices, isLoading, refetch } = useQuery<MandiPrice[]>({
    queryKey: ["/api/mandi-prices", searchTerm, selectedState, selectedMandi],
    queryFn: async ({ queryKey }) => {
      const [url, crop, state, mandi] = queryKey;
      const params = new URLSearchParams();
      if (crop) params.append("cropName", crop as string);
      if (state && state !== "all") params.append("state", state as string);
      if (mandi && mandi !== "all") params.append("mandiName", mandi as string);
      
      const response = await fetch(`${url}?${params}`);
      if (!response.ok) throw new Error("Failed to fetch prices");
      return response.json();
    },
  });

  const getPriceChange = (current: string, previous: string | null) => {
    if (!previous) return null;
    const change = parseFloat(current) - parseFloat(previous);
    return {
      amount: Math.abs(change),
      direction: change >= 0 ? "up" : "down",
      percentage: ((change / parseFloat(previous)) * 100).toFixed(1),
    };
  };

  const getChangeColor = (direction: string) => {
    return direction === "up" ? "text-green-600" : "text-red-600";
  };

  const getCropIcon = (cropName: string) => {
    const crop = cropName.toLowerCase();
    if (crop.includes("wheat")) return "🌾";
    if (crop.includes("rice")) return "🌾";
    if (crop.includes("cotton")) return "🌿";
    if (crop.includes("sugarcane")) return "🎋";
    return "🌱";
  };

  const filteredPrices = prices?.filter(price => {
    const matchesSearch = !searchTerm || 
      price.cropName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      price.mandiName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesState = !selectedState || selectedState === "all" || price.state.toLowerCase() === selectedState.toLowerCase();
    const matchesMandi = !selectedMandi || selectedMandi === "all" || price.mandiName.toLowerCase() === selectedMandi.toLowerCase();
    
    return matchesSearch && matchesState && matchesMandi;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Live Mandi Prices
          </h1>
          <p className="text-xl text-gray-600">
            Real-time crop prices from major mandis across India
          </p>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Search Crop
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="e.g., Wheat, Rice, Cotton"
                    className="pl-10"
                    data-testid="input-search-crop"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  State
                </label>
                <Select value={selectedState} onValueChange={setSelectedState}>
                  <SelectTrigger data-testid="select-state">
                    <SelectValue placeholder="All States" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All States</SelectItem>
                    <SelectItem value="Punjab">Punjab</SelectItem>
                    <SelectItem value="Haryana">Haryana</SelectItem>
                    <SelectItem value="Uttar Pradesh">Uttar Pradesh</SelectItem>
                    <SelectItem value="Maharashtra">Maharashtra</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mandi
                </label>
                <Select value={selectedMandi} onValueChange={setSelectedMandi}>
                  <SelectTrigger data-testid="select-mandi">
                    <SelectValue placeholder="All Mandis" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Mandis</SelectItem>
                    <SelectItem value="Ludhiana">Ludhiana</SelectItem>
                    <SelectItem value="Karnal">Karnal</SelectItem>
                    <SelectItem value="Meerut">Meerut</SelectItem>
                    <SelectItem value="Sirsa">Sirsa</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-end">
                <Button 
                  onClick={() => refetch()}
                  className="w-full"
                  data-testid="button-refresh-prices"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Refresh
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Price Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span data-testid="text-price-results">
                {filteredPrices ? `${filteredPrices.length} Price Records` : "Loading..."}
              </span>
              <Badge variant="outline" data-testid="badge-last-updated">
                Last Updated: {new Date().toLocaleTimeString()}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-primary text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">Crop</th>
                    <th className="px-6 py-4 text-left font-semibold">Mandi</th>
                    <th className="px-6 py-4 text-left font-semibold">State</th>
                    <th className="px-6 py-4 text-right font-semibold">Price (₹/Quintal)</th>
                    <th className="px-6 py-4 text-right font-semibold">Change</th>
                    <th className="px-6 py-4 text-center font-semibold">Updated</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {isLoading ? (
                    Array.from({ length: 5 }).map((_, index) => (
                      <tr key={index}>
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-3">
                            <Skeleton className="w-10 h-10 rounded-full" />
                            <Skeleton className="w-20 h-4" />
                          </div>
                        </td>
                        <td className="px-6 py-4"><Skeleton className="w-16 h-4" /></td>
                        <td className="px-6 py-4"><Skeleton className="w-16 h-4" /></td>
                        <td className="px-6 py-4"><Skeleton className="w-16 h-4" /></td>
                        <td className="px-6 py-4"><Skeleton className="w-16 h-4" /></td>
                        <td className="px-6 py-4"><Skeleton className="w-16 h-4" /></td>
                      </tr>
                    ))
                  ) : filteredPrices?.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                        <div className="flex flex-col items-center space-y-2">
                          <Search className="w-12 h-12 text-gray-300" />
                          <p data-testid="text-no-results">No price data found for your search criteria</p>
                          <Button 
                            variant="outline" 
                            onClick={() => {
                              setSearchTerm("");
                              setSelectedState("");
                              setSelectedMandi("");
                            }}
                            data-testid="button-clear-filters"
                          >
                            Clear Filters
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredPrices?.map((price) => {
                      const change = getPriceChange(price.currentPrice, price.previousPrice);
                      
                      return (
                        <tr key={price.id} className="hover:bg-gray-50 transition-colors" data-testid={`price-row-${price.id}`}>
                          <td className="px-6 py-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                                <span className="text-lg" data-testid={`crop-icon-${price.id}`}>
                                  {getCropIcon(price.cropName)}
                                </span>
                              </div>
                              <span className="font-medium text-gray-900" data-testid={`crop-name-${price.id}`}>
                                {price.cropName}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-gray-700" data-testid={`mandi-name-${price.id}`}>
                            {price.mandiName}
                          </td>
                          <td className="px-6 py-4 text-gray-700" data-testid={`state-${price.id}`}>
                            {price.state}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <span className="text-lg font-bold text-gray-900" data-testid={`price-${price.id}`}>
                              ₹{parseFloat(price.currentPrice).toLocaleString()}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            {change ? (
                              <Badge 
                                variant={change.direction === "up" ? "default" : "destructive"}
                                className={`${change.direction === "up" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
                                data-testid={`change-${price.id}`}
                              >
                                {change.direction === "up" ? (
                                  <TrendingUp className="w-3 h-3 mr-1" />
                                ) : (
                                  <TrendingDown className="w-3 h-3 mr-1" />
                                )}
                                ₹{change.amount} ({change.percentage}%)
                              </Badge>
                            ) : (
                              <span className="text-gray-500 text-sm" data-testid={`no-change-${price.id}`}>
                                No change
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-4 text-center text-sm text-gray-600" data-testid={`updated-${price.id}`}>
                            {new Date(price.lastUpdated).toLocaleTimeString()}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Info Card */}
        <Card className="mt-8 bg-blue-50 border-blue-200">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">
              Price Information
            </h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Prices are updated every 15 minutes during market hours</li>
              <li>• All prices are in Indian Rupees per Quintal (100 kg)</li>
              <li>• Data sourced from official Agricultural Produce Market Committees (APMC)</li>
              <li>• Prices may vary based on quality, variety, and local market conditions</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
