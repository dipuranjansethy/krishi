import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingUp, TrendingDown, RefreshCw } from "lucide-react";
import type { MandiPrice } from "@shared/schema";

interface MandiPriceTableProps {
  searchTerm?: string;
  selectedState?: string;
  selectedMandi?: string;
  limit?: number;
  showHeader?: boolean;
}

export default function MandiPriceTable({ 
  searchTerm = "", 
  selectedState = "", 
  selectedMandi = "",
  limit,
  showHeader = true 
}: MandiPriceTableProps) {
  const { data: prices, isLoading, refetch } = useQuery<MandiPrice[]>({
    queryKey: ["/api/mandi-prices", searchTerm, selectedState, selectedMandi],
    queryFn: async ({ queryKey }) => {
      const [url, crop, state, mandi] = queryKey;
      const params = new URLSearchParams();
      if (crop) params.append("cropName", crop as string);
      if (state) params.append("state", state as string);
      if (mandi) params.append("mandiName", mandi as string);
      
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

  const getCropIcon = (cropName: string) => {
    const crop = cropName.toLowerCase();
    if (crop.includes("wheat")) return "🌾";
    if (crop.includes("rice")) return "🌾";
    if (crop.includes("cotton")) return "🌿";
    if (crop.includes("sugarcane")) return "🎋";
    return "🌱";
  };

  const displayPrices = limit ? prices?.slice(0, limit) : prices;

  if (isLoading) {
    return (
      <div className="overflow-x-auto">
        <table className="w-full">
          {showHeader && (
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
          )}
          <tbody className="divide-y divide-gray-100">
            {Array.from({ length: limit || 5 }).map((_, index) => (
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
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (!displayPrices || displayPrices.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500" data-testid="text-no-price-data">
          No mandi price data available
        </p>
        <Button 
          variant="outline" 
          onClick={() => refetch()}
          className="mt-4"
          data-testid="button-retry-prices"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full" data-testid="table-mandi-prices">
        {showHeader && (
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
        )}
        <tbody className="divide-y divide-gray-100">
          {displayPrices.map((price) => {
            const change = getPriceChange(price.currentPrice, price.previousPrice);
            
            return (
              <tr 
                key={price.id} 
                className="hover:bg-gray-50 transition-colors" 
                data-testid={`price-row-${price.id}`}
              >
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
                  <span className="text-lg font-bold text-gray-900" data-testid={`current-price-${price.id}`}>
                    ₹{parseFloat(price.currentPrice).toLocaleString()}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  {change ? (
                    <Badge 
                      variant={change.direction === "up" ? "default" : "destructive"}
                      className={`${change.direction === "up" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
                      data-testid={`price-change-${price.id}`}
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
                <td className="px-6 py-4 text-center text-sm text-gray-600" data-testid={`last-updated-${price.id}`}>
                  {new Date(price.lastUpdated).toLocaleTimeString()}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
