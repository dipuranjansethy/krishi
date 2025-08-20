import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Sun, 
  Cloud, 
  CloudRain, 
  Wind, 
  Droplets, 
  Eye, 
  MapPin,
  RefreshCw,
  AlertTriangle
} from "lucide-react";
import type { WeatherData } from "@shared/schema";

export default function Weather() {
  const [location, setLocation] = useState("Ludhiana, Punjab");
  const [searchLocation, setSearchLocation] = useState("");

  const { data: weather, isLoading, refetch } = useQuery<WeatherData>({
    queryKey: ["/api/weather", location],
    queryFn: async ({ queryKey }) => {
      const [url, loc] = queryKey;
      const response = await fetch(`${url}/${encodeURIComponent(loc as string)}`);
      if (!response.ok) throw new Error("Failed to fetch weather data");
      return response.json();
    },
  });

  const { data: forecast } = useQuery<any[]>({
    queryKey: ["/api/weather", location, "forecast"],
    queryFn: async ({ queryKey }) => {
      const [url, loc] = queryKey;
      const response = await fetch(`${url}/${encodeURIComponent(loc as string)}/forecast`);
      if (!response.ok) throw new Error("Failed to fetch forecast");
      return response.json();
    },
  });

  const handleSearch = () => {
    if (searchLocation.trim()) {
      setLocation(searchLocation);
    }
  };

  const getWeatherIcon = (description: string) => {
    const desc = description.toLowerCase();
    if (desc.includes("rain")) return <CloudRain className="w-16 h-16 text-blue-500" />;
    if (desc.includes("cloud")) return <Cloud className="w-16 h-16 text-gray-500" />;
    return <Sun className="w-16 h-16 text-yellow-500" />;
  };

  const getUVIndexLevel = (uvIndex: number) => {
    if (uvIndex <= 2) return { level: "Low", color: "bg-green-100 text-green-800" };
    if (uvIndex <= 5) return { level: "Moderate", color: "bg-yellow-100 text-yellow-800" };
    if (uvIndex <= 7) return { level: "High", color: "bg-orange-100 text-orange-800" };
    if (uvIndex <= 10) return { level: "Very High", color: "bg-red-100 text-red-800" };
    return { level: "Extreme", color: "bg-purple-100 text-purple-800" };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Weather & Climate Analysis
          </h1>
          <p className="text-xl text-gray-600">
            Make informed farming decisions with accurate weather forecasts
          </p>
        </div>

        {/* Location Search */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Search Location
                </label>
                <Input
                  type="text"
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  placeholder="Enter city, district, or state"
                  onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                  data-testid="input-search-location"
                />
              </div>
              <div className="flex items-end space-x-2">
                <Button onClick={handleSearch} data-testid="button-search-weather">
                  <MapPin className="w-4 h-4 mr-2" />
                  Search
                </Button>
                <Button variant="outline" onClick={() => refetch()} data-testid="button-refresh-weather">
                  <RefreshCw className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Current Weather */}
          <div className="lg:col-span-2">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Current Weather</span>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <MapPin className="w-5 h-5" />
                    <span data-testid="text-current-location">
                      {weather?.location || location}
                    </span>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="text-center">
                      <Skeleton className="w-32 h-32 rounded-full mx-auto mb-4" />
                      <Skeleton className="w-20 h-8 mx-auto mb-2" />
                      <Skeleton className="w-16 h-4 mx-auto" />
                    </div>
                    <div className="space-y-4">
                      {Array.from({ length: 4 }).map((_, i) => (
                        <Skeleton key={i} className="w-full h-16 rounded-xl" />
                      ))}
                    </div>
                  </div>
                ) : weather ? (
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="text-center">
                      <div className="w-32 h-32 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        {getWeatherIcon(weather.description)}
                      </div>
                      <div className="text-5xl font-bold text-gray-900 mb-2" data-testid="text-temperature">
                        {Math.round(parseFloat(weather.temperature))}°C
                      </div>
                      <div className="text-xl text-gray-600 capitalize" data-testid="text-description">
                        {weather.description}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                        <div className="flex items-center space-x-3">
                          <Droplets className="w-6 h-6 text-blue-500" />
                          <span className="text-gray-700">Humidity</span>
                        </div>
                        <span className="font-semibold text-gray-900" data-testid="text-humidity">
                          {weather.humidity}%
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                        <div className="flex items-center space-x-3">
                          <Wind className="w-6 h-6 text-gray-500" />
                          <span className="text-gray-700">Wind Speed</span>
                        </div>
                        <span className="font-semibold text-gray-900" data-testid="text-wind-speed">
                          {Math.round(parseFloat(weather.windSpeed))} km/h
                        </span>
                      </div>
                      {weather.uvIndex && (
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                          <div className="flex items-center space-x-3">
                            <Eye className="w-6 h-6 text-indigo-500" />
                            <span className="text-gray-700">UV Index</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="font-semibold text-gray-900" data-testid="text-uv-index">
                              {weather.uvIndex}
                            </span>
                            <Badge className={getUVIndexLevel(weather.uvIndex).color}>
                              {getUVIndexLevel(weather.uvIndex).level}
                            </Badge>
                          </div>
                        </div>
                      )}
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                        <div className="flex items-center space-x-3">
                          <RefreshCw className="w-6 h-6 text-green-500" />
                          <span className="text-gray-700">Last Updated</span>
                        </div>
                        <span className="font-semibold text-gray-900" data-testid="text-last-updated">
                          {new Date(weather.lastUpdated).toLocaleTimeString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <AlertTriangle className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                    <p className="text-gray-600" data-testid="text-weather-error">
                      Unable to load weather data. Please try again.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Farming Recommendations */}
          <div className="space-y-6">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>Today's Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium text-gray-900">Good for irrigation</p>
                      <p className="text-sm text-gray-600">
                        {weather && parseFloat(weather.humidity.toString()) < 70 
                          ? "Low humidity, ideal for watering crops" 
                          : "Monitor soil moisture levels"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium text-gray-900">UV protection</p>
                      <p className="text-sm text-gray-600">
                        {weather?.uvIndex && weather.uvIndex > 6
                          ? "High UV index, protect sensitive crops"
                          : "UV levels are moderate"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium text-gray-900">Harvesting weather</p>
                      <p className="text-sm text-gray-600">
                        {weather?.description.toLowerCase().includes("clear") || weather?.description.toLowerCase().includes("sun")
                          ? "Clear skies, good for harvesting"
                          : "Monitor weather for harvesting"}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>Weekly Outlook</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {forecast?.slice(0, 5).map((day, index) => (
                    <div key={index} className="flex items-center justify-between" data-testid={`forecast-day-${index}`}>
                      <span className="text-sm text-gray-600">
                        {day.day || ["Today", "Tomorrow", "Day 3", "Day 4", "Day 5"][index]}
                      </span>
                      <div className="flex items-center space-x-2">
                        {getWeatherIcon(day.description || "clear")}
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-900">
                            {Math.round(day.temp_max || 28)}°
                          </div>
                          <div className="text-xs text-gray-600">
                            {Math.round(day.temp_min || 20)}°
                          </div>
                        </div>
                      </div>
                    </div>
                  )) || (
                    <div className="text-center py-4">
                      <p className="text-gray-500 text-sm">Forecast data loading...</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* 7-Day Forecast */}
        <Card className="mt-8 shadow-lg">
          <CardHeader>
            <CardTitle>7-Day Forecast</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 lg:grid-cols-7 gap-4">
              {forecast?.map((day, index) => (
                <div 
                  key={index} 
                  className="text-center p-4 rounded-xl hover:bg-gray-50 transition-colors"
                  data-testid={`detailed-forecast-${index}`}
                >
                  <div className="text-sm font-medium text-gray-600 mb-2">
                    {day.day || `Day ${index + 1}`}
                  </div>
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    {index === 0 ? (
                      <Sun className="w-6 h-6 text-yellow-500" />
                    ) : index % 2 === 0 ? (
                      <Sun className="w-6 h-6 text-yellow-500" />
                    ) : (
                      <Cloud className="w-6 h-6 text-gray-500" />
                    )}
                  </div>
                  <div className="text-lg font-bold text-gray-900">
                    {Math.round(day.temp_max || 28)}°
                  </div>
                  <div className="text-sm text-gray-600">
                    {Math.round(day.temp_min || 20)}°
                  </div>
                </div>
              )) || (
                Array.from({ length: 7 }).map((_, index) => (
                  <div key={index} className="text-center p-4">
                    <Skeleton className="w-12 h-4 mx-auto mb-2" />
                    <Skeleton className="w-12 h-12 rounded-full mx-auto mb-3" />
                    <Skeleton className="w-8 h-4 mx-auto mb-1" />
                    <Skeleton className="w-6 h-3 mx-auto" />
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
