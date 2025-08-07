import React from 'react';
import { ResponsiveAreaBump } from '@nivo/bump';
import { useQuery } from 'react-query';
import { fetchCampaignAnalytics } from '../../api/analytics';
import Loader from '../Loader';
import Error from '../Error';

interface AreaChartProps {
  userId: string;
  campaignId: string;
}

const AreaChart: React.FC<AreaChartProps> = ({ userId, campaignId }) => {
  const { data, error, isLoading } = useQuery(['campaignMetrics', userId, campaignId], () => fetchCampaignAnalytics(userId, campaignId));

  if (isLoading) return <Loader />;
  if (error) return <Error message="Failed to load data." />;

  const areaData = data?.map((item: any) => ({
    id: item.metric,
    data: item.values.map((value: any) => ({
      x: value.timestamp,
      y: value.value
    }))
  }));

  return (
    <div className="h-64">
      <ResponsiveAreaBump
        data={areaData}
        margin={{ top: 40, right: 80, bottom: 80, left: 80 }}
        spacing={8}
        colors={{ scheme: 'nivo' }}
        blendMode="multiply"
        borderColor={{ from: 'color', modifiers: [['darker', 0.2]] }}
        startLabel="id"
        endLabel="id"
        role="img"
        ariaLabel="Area chart showing campaign performance over time"
      />
    </div>
  );
};

export default AreaChart;
