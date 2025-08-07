import React from 'react';

interface TimelineEvent {
  title: string;
  description: string;
  timestamp: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

const Timeline: React.FC<TimelineProps> = ({ events }) => {
  return (
    <div className="relative">
      <div className="border-l-2 border-gray-200">
        {events.map((event, idx) => (
          <div key={idx} className="mb-10 ml-4">
            <div className="absolute w-3 h-3 bg-gray-400 rounded-full mt-1.5 -left-1.5 border border-white" />
            <div className="flex flex-col">
              <time className="mb-1 text-sm font-normal leading-none text-gray-400">
                {event.timestamp}
              </time>
              <h3 className="text-lg font-semibold text-gray-900">{event.title}</h3>
              <p className="text-base font-normal text-gray-500">{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;