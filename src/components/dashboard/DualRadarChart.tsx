"use client";

import { useMemo } from "react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend,
} from "recharts";
import type { RadarDataPoint } from "@/types";

interface DualRadarChartProps {
  data: RadarDataPoint[];
}

export function DualRadarChart({ data }: DualRadarChartProps) {
  const chartData = useMemo(
    () =>
      data.map((d) => ({
        ...d,
        fullMark: 3,
      })),
    [data]
  );

  if (chartData.length === 0) {
    return (
      <div className="glass-card p-6 sm:p-8 flex items-center justify-center min-h-[320px]">
        <p className="text-[#60607A] text-sm">No skill data available</p>
      </div>
    );
  }

  return (
    <div className="glass-card p-6 sm:p-8">
      <p className="section-label mb-1">
        🎯 Skills vs Requirements
      </p>
      <p className="text-xs text-[#60607A] mb-4">
        Your current skills overlaid against role requirements
      </p>

      <ResponsiveContainer width="100%" height={320}>
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
          <PolarGrid stroke="#1E1E3A" strokeOpacity={0.6} />
          <PolarAngleAxis
            dataKey="skill"
            tick={{ fill: "#A0A0C0", fontSize: 11 }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 3]}
            tick={{ fill: "#60607A", fontSize: 10 }}
            tickCount={4}
          />
          <Radar
            name="Required"
            dataKey="required"
            stroke="#7C3AED"
            fill="#7C3AED"
            fillOpacity={0.12}
            strokeWidth={2}
            strokeDasharray="4 2"
          />
          <Radar
            name="You"
            dataKey="you"
            stroke="#06B6D4"
            fill="#06B6D4"
            fillOpacity={0.25}
            strokeWidth={2.5}
          />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: 12, color: "#A0A0C0", paddingTop: 8 }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
