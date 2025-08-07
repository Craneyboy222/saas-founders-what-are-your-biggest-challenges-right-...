import { useState, useCallback } from 'react';
import axios, { AxiosRequestConfig } from 'axios';

export function useApi<T>(endpoint: string, config?: AxiosRequestConfig) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get<T>(endpoint, config);
      setData(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'API request failed');
    } finally {
      setLoading(false);
    }
  }, [endpoint, config]);

  return { data, loading, error, fetchData };
}