import React from 'react';
import { AnalyticsData } from '@/types/dashboard';

interface AnalyticsCardProps {
  data: AnalyticsData;
  index: number;
}

export const AnalyticsCard: React.FC<AnalyticsCardProps> = ({ data, index }) => {
  return (
    <div
      className=" bg-white! text-black border border-gray-200 rounded-2xl p-6! animate-slide-in-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-12 h-12 border border-gray-200/60 mb-4!  rounded-lg flex items-center justify-center text-2xl"
          style={{
            // background: data.color,
            boxShadow: `0 0 20px ${data.color}40`,
          }}
        >
          {data.icon}
        </div>
        {data.change !== undefined && (
          <div
            className={`
              flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold
              ${data.changeType === 'increase' ? 'bg-success/20 text-success' : 'bg-error/20 text-error'}
            `}
          >
            <svg
              className="w-3 h-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={data.changeType === 'increase' ? 'M5 10l7-7m0 0l7 7m-7-7v18' : 'M19 14l-7 7m0 0l-7-7m7 7V3'}
              />
            </svg>
            {Math.abs(data.change)}%
          </div>
        )}
      </div>
      
        <h3 className="text-sm text-foreground-muted font-medium">{data.title}</h3>
      <div className="mb-2 py-2.5! flex flex-col gap-1">
        <p className="text-3xl font-bold mt-1">{data.value}</p>
      </div>
      
      {data.description && (
        <p className="text-xs text-foreground-muted">{data.description}</p>
      )}
    </div>
  );
};
