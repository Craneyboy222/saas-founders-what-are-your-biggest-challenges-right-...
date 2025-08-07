import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { fetchHomeData } from '../store/homeSlice';
import { Header, FeaturesOverview, RegistrationLoginForm } from '../components';

const HomePage: React.FC = () => {
  const dispatch = useDispatch();
  const { loading, error, data } = useSelector((state: RootState) => state.home);

  React.useEffect(() => {
    dispatch(fetchHomeData());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <Header />
      <RegistrationLoginForm />
      <FeaturesOverview features={data.features} />
    </div>
  );
};

export default HomePage;
