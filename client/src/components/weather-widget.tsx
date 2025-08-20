import { useQuery } from "@tanstack/react-query";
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
  AlertTriangle,
  Thermometer
} from "lucide-react";
import type { WeatherData } from "@shared/schema";

interface WeatherWidgetProps {
  location?: string;
  showForecast?: boolean;
  compact?: boolean;
}

export default function WeatherWidget({ 
  location = "Ludhiana, Punjab", 
  showForecast = false,
  compact = false 
}: WeatherWidgetProps) {
  const { data: weather, isLoading, error } = useQuery<WeatherData>({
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
    enabled: showForecast,
  });

  const getWeatherIcon = (description: string) => {
    const desc = description.toLowerCase();
    if (desc.includes("rain")) return <CloudRain className="w-8 h-8 text-blue-500" />;
    if (desc.includes("cloud")) return <Cloud className="w-8 h-8 text-gray-500" />;
    return <Sun className="w-8 h-8 text-yellow-500" />;
  };

  const getUVIndexLevel = (uvIndex: number) => {
    if (uvIndex <= 2) return { level: "Low", color: "bg-green-100 text-green-800" };
    if (uvIndex <= 5) return { level: "Moderate", color: "bg-yellow-100 text-yellow-800" };
    if (uvIndex <= 7) return { level: "High", color: "bg-orange-100 text-orange-800" };
    if (uvIndex <= 10) return { level: "Very High", color: "bg-red-100 text-red-800" };
    return { level: "Extreme", color: "bg-purple-100 text-purple-800" };
  };

  if (isLoading) {
    return (
      <Card className="w-full" data-testid="weather-widget-loading">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Skeleton className="w-6 h-6 rounded-full" />
            <Skeleton className="w-32 h-5" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          {compact ? (
            <div className="flex items-center space-x-4">
              <Skeleton className="w-16 h-16 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="w-20 h-8" />
                <Skeleton className="w-24 h-4" />
              </div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-center">
                <Skeleton className="w-32 h-32 rounded-full mx-auto mb-4" />
                <Skeleton className="w-20 h-8 mx-auto mb-2" />
                <Skeleton className="w-16 h-4 mx-auto" />
              </div>
              <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Skeleton key={i} className="w-full h-12 rounded-xl" />
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    );
  }

  if (error || !weather) {
    return (
      <Card className="w-full" data-testid="weather-widget-error">
        <CardContent className="p-8 text-center">
          <AlertTriangle className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
          <p className="text-gray-600">Unable to load weather data</p>
        </CardContent>
      </Card>
    );
  }

  if (compact) {
    return (
      <Card className="w-full" data-testid="weather-widget-compact">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                {getWeatherIcon(weather.description)}
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900" data-testid="compact-temperature">
                  {Math.round(parseFloat(weather.temperature))}°C
                </div>
                <div className="text-sm text-gray-600 capitalize" data-testid="compact-description">
                  {weather.description}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center text-sm text-gray-600 mb-1">
                <MapPin className="w-4 h-4 mr-1" />
                <span data-testid="compact-location">{weather.location}</span>
              </div>
              <div className="text-xs text-gray-500" data-testid="compact-last-updated">
                Updated: {new Date(weather.lastUpdated).toLocaleTimeString()}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full" data-testid="weather-widget-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Current Weather</span>
          <div className="flex items-center space-x-2 text-gray-600">
            <MapPin className="w-5 h-5" />
            <span data-testid="full-location">{weather.location}</span>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="text-center">
            <div className="w-32 h-32 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="scale-150">
                {getWeatherIcon(weather.description)}
              </div>
            </div>
            <div className="text-5xl font-bold text-gray-900 mb-2" data-testid="full-temperature">
              {Math.round(parseFloat(weather.temperature))}°C
            </div>
            <div className="text-xl text-gray-600 capitalize" data-testid="full-description">
              {weather.description}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center space-x-3">
                <Droplets className="w-6 h-6 text-blue-500" />
                <span className="text-gray-700">Humidity</span>
              </div>
              <span className="font-semibold text-gray-900" data-testid="full-humidity">
                {weather.humidity}%
              </span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center space-x-3">
                <Wind className="w-6 h-6 text-gray-500" />
                <span className="text-gray-700">Wind Speed</span>
              </div>
              <span className="font-semibold text-gray-900" data-testid="full-wind-speed">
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
                  <span className="font-semibold text-gray-900" data-testid="full-uv-index">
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
                <Thermometer className="w-6 h-6 text-green-500" />
                <span className="text-gray-700">Last Updated</span>
              </div>
              <span className="font-semibold text-gray-900" data-testid="full-last-updated">
                {new Date(weather.lastUpdated).toLocaleTimeString()}
              </span>
            </div>
          </div>
        </div>

        {showForecast && forecast && (
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">5-Day Forecast</h3>
            <div className="grid grid-cols-5 gap-4">
              {forecast.slice(0, 5).map((day, index) => (
                <div 
                  key={index} 
                  className="text-center p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  data-testid={`forecast-day-${index}`}
                >
                  <div className="text-sm font-medium text-gray-600 mb-2">
                    {day.day || ["Today", "Tomorrow", "Day 3", "Day 4", "Day 5"][index]}
                  </div>
                  <div className="w-8 h-8 mx-auto mb-2">
                    {getWeatherIcon(day.description || "clear")}
                  </div>
                  <div className="text-sm font-bold text-gray-900">
                    {Math.round(day.temp_max || 28)}°
                  </div>
                  <div className="text-xs text-gray-600">
                    {Math.round(day.temp_min || 20)}°
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
