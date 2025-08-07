import { useState, useEffect } from 'react';

interface Geolocation {
  latitude: number;
  longitude: number;
  error?: string;
}

export function useGeolocation() {
  const [location, setLocation] = useState<Geolocation | null>(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocation({ latitude: 0, longitude: 0, error: 'Geolocation not supported' });
      return;
    }

    const onSuccess = ({ coords }: GeolocationPosition) => {
      setLocation({ latitude: coords.latitude, longitude: coords.longitude });
    };

    const onError = (error: GeolocationPositionError) => {
      setLocation({ latitude: 0, longitude: 0, error: error.message });
    };

    navigator.geolocation.getCurrentPosition(onSuccess, onError);
  }, []);

  return location;
}