import React from 'react';

type TimelineItemProps = {
  time: string;
  title: string;
  description: string;
};

const TimelineItem: React.FC<TimelineItemProps> = ({ time, title, description }) => (
  <li>
    <div className="relative pb-8">
      <span className="absolute top-1 left-1 -ml-px h-full w-0.5 bg-gray-200" aria-hidden="true"></span>
      <div className="relative flex items-start space-x-3">
        <div className="min-w-0 flex-1">
          <div>
            <div className="text-sm">
              <a href="#" className="font-medium text-gray-900">{title}</a>
            </div>
            <p className="mt-0.5 text-sm text-gray-500">
              {description}
            </p>
          </div>
        </div>
        <div className="flex-shrink-0">
          <span className="font-medium text-gray-900">{time}</span>
        </div>
      </div>
    </div>
  </li>
);

export const Timeline: React.FC<{ items: TimelineItemProps[] }> = ({ items }) => (
  <ul className="space-y-4">
    {items.map((item, index) => (
      <TimelineItem key={index} {...item} />
    ))}
  </ul>
);

export default Timeline;