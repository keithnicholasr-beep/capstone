import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { traffic } from "../../data/mock";
export default function TrafficChart({ reduced }) {
  return (
    <div
      className="chart"
      role="img"
      aria-label="Synthetic traffic volume by ten-minute UTC interval. Exact values are available below."
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={traffic}
          margin={{ top: 20, right: 16, left: 0, bottom: 8 }}
        >
          <CartesianGrid
            vertical={false}
            stroke="var(--border)"
            strokeDasharray="2 6"
          />
          <XAxis
            dataKey="time"
            tick={{ fill: "var(--muted)", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={(value) => `${value / 1000}k`}
            tick={{ fill: "var(--muted)", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              color: "var(--text)",
            }}
            formatter={(value) => [`${value.toLocaleString()} bytes`, "Volume"]}
          />
          <Area
            type="linear"
            dataKey="bytes"
            stroke="var(--accent)"
            strokeWidth={2}
            fill="var(--accent)"
            fillOpacity={0.07}
            isAnimationActive={!reduced}
            animationDuration={600}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
