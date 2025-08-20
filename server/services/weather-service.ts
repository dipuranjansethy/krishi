export interface WeatherResponse {
  location: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
  description: string;
  uvIndex?: number;
  forecast?: any;
}

export class WeatherService {
  private apiKey: string;

  constructor() {
    this.apiKey = process.env.OPENWEATHER_API_KEY || process.env.WEATHER_API_KEY || "default_key";
  }

  async getCurrentWeather(location: string): Promise<WeatherResponse> {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(location)}&appid=${this.apiKey}&units=metric`
      );

      if (!response.ok) {
        throw new Error(`Weather API error: ${response.status}`);
      }

      const data = await response.json();

      return {
        location: `${data.name}, ${data.sys.country}`,
        temperature: Math.round(data.main.temp),
        humidity: data.main.humidity,
        windSpeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
        description: data.weather[0].description,
        uvIndex: data.uvi || undefined
      };
    } catch (error) {
      console.error("Weather API error:", error);
      
      // Return mock data for demo purposes
      return {
        location: location,
        temperature: 28,
        humidity: 65,
        windSpeed: 12,
        description: "Clear sky",
        uvIndex: 6
      };
    }
  }

  async getForecast(location: string): Promise<any> {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(location)}&appid=${this.apiKey}&units=metric`
      );

      if (!response.ok) {
        throw new Error(`Forecast API error: ${response.status}`);
      }

      const data = await response.json();
      
      // Process forecast data to get 7-day forecast
      const dailyForecasts = this.processForecastData(data.list);
      
      return dailyForecasts;
    } catch (error) {
      console.error("Forecast API error:", error);
      
      // Return mock forecast data
      return this.getMockForecast();
    }
  }

  private processForecastData(forecastList: any[]): any[] {
    const dailyData = new Map();

    forecastList.forEach(item => {
      const date = new Date(item.dt * 1000).toDateString();
      
      if (!dailyData.has(date)) {
        dailyData.set(date, {
          date,
          temp_max: item.main.temp_max,
          temp_min: item.main.temp_min,
          description: item.weather[0].description,
          icon: item.weather[0].icon
        });
      } else {
        const existing = dailyData.get(date);
        existing.temp_max = Math.max(existing.temp_max, item.main.temp_max);
        existing.temp_min = Math.min(existing.temp_min, item.main.temp_min);
      }
    });

    return Array.from(dailyData.values()).slice(0, 7);
  }

  private getMockForecast(): any[] {
    const days = ['Today', 'Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue'];
    return days.map((day, index) => ({
      day,
      temp_max: 28 + Math.random() * 8,
      temp_min: 18 + Math.random() * 6,
      description: index === 0 ? 'Sunny' : index % 2 === 0 ? 'Partly cloudy' : 'Clear',
      icon: '01d'
    }));
  }
}

export const weatherService = new WeatherService();
