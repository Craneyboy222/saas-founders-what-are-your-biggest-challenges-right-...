import React from 'react';
import { ResponsivePie } from '@nivo/pie';
import { useQuery } from 'react-query';
import { fetchAnalyticsData } from '../../api/analytics';
import Loader from '../Loader';
import Error from '../Error';

interface PieChartProps {
  userId: string;
  campaignId: string;
}

const PieChart: React.FC<PieChartProps> = ({ userId, campaignId }) => {
  const { data, error, isLoading } = useQuery(['analytics', userId, campaignId], () => fetchAnalyticsData(userId, campaignId));

  if (isLoading) return <Loader />;
  if (error) return <Error message="Failed to load data." />;

  const pieData = data?.map((item: any) => ({
    id: item.metric,
    label: item.metric,
    value: item.value
  }));

  return (
    <div className="h-64">
      <ResponsivePie
        data={pieData}
        margin={{ top: 40, right: 80, bottom: 80, left: 80 }}
        innerRadius={0.5}
        padAngle={0.7}
        cornerRadius={3}
        activeOuterRadiusOffset={8}
        borderWidth={1}
        borderColor={{ from: 'color', modifiers: [['darker', 0.2]] }}
        arcLinkLabelsSkipAngle={10}
        arcLinkLabelsTextColor="#333333"
        arcLinkLabelsThickness={2}
        arcLinkLabelsColor={{ from: 'color' }}
        arcLabelsSkipAngle={10}
        arcLabelsTextColor={{ from: 'color', modifiers: [['darker', 2]] }}
        ariaLabel="Pie chart showing campaign metrics"
        role="img"
      />
    </div>
  );
};

export default PieChart;
