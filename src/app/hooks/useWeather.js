import { useState, useEffect } from 'react';

// Giả lập gọi API thời tiết. 
// Sau này bạn có thể thay thế bằng fetch() gọi tới OpenWeather API
export function useWeather(location = 'Ha Long') {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        // Mô phỏng delay mạng 1 giây
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Dữ liệu mock (Giả lập response từ API)
        const mockResponse = {
          location: 'Vịnh Hạ Long',
          temp: 28,
          condition: 'Nắng nhẹ, gió Nam',
          humidity: 75,
          windSpeed: '12 km/h',
          recommendation: 'Lý tưởng để ra khơi',
          icon: 'cloud-sun' // Có thể map với icon của lucide-react
        };

        setWeatherData(mockResponse);
        setError(null);
      } catch (err) {
        setError('Không thể lấy dữ liệu thời tiết lúc này.');
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [location]);

  return { weatherData, loading, error };
}