import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import type { LungFunctionPoint } from '../../data/pulmonologyRecordsData';

interface LungFunctionAnalysisProps {
  data: LungFunctionPoint[];
  onViewDetails: () => void;
}

export const LungFunctionAnalysis: React.FC<LungFunctionAnalysisProps> = ({
  data,
  onViewDetails,
}) => {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 flex flex-col justify-between">
      <div className="flex items-center justify-between pb-2 border-b border-slate-100">
        <div>
          <h3 className="text-sm font-bold text-slate-800">
            Lung Function Analysis
          </h3>
          <span className="text-[10px] text-slate-400">
            FEV1 &amp; FVC % Predicted (Demo Data)
          </span>
        </div>
        <button
          onClick={onViewDetails}
          className="text-[11px] font-semibold text-cyan-600 hover:underline cursor-pointer"
        >
          View Details
        </button>
      </div>

      <div className="mt-2 h-36 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 10, fill: '#64748b' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              domain={[40, 100]}
              tick={{ fontSize: 10, fill: '#64748b' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
                fontSize: '11px',
              }}
            />
            <Line
              type="monotone"
              dataKey="fev1"
              name="FEV1 (%)"
              stroke="#0284c7"
              strokeWidth={2.5}
              dot={{ r: 3.5, fill: '#0284c7' }}
            />
            <Line
              type="monotone"
              dataKey="fvc"
              name="FVC (%)"
              stroke="#0d9488"
              strokeWidth={2.5}
              dot={{ r: 3.5, fill: '#0d9488' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
