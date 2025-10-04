import type { FC } from "react";
import { Paper, Typography, Box } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { useTranslation } from "react-i18next";

export type ChartData = { name: string; temp: number };

export interface MonthlyChartCardProps {
  chartData: ChartData[];
}

const MonthlyChartCard: FC<MonthlyChartCardProps> = ({ chartData }) => {
  const theme = useTheme();
  const { t } = useTranslation();

  const backgroundColor = theme.palette.mode === "dark" ? "#292F45" : "#E1E9EE";

  return (
    <Paper
      sx={{
        p: 3,
        borderRadius: "24px",
        boxShadow: "0px 4px 10px 0px #00000026",
        backgroundColor,
        height: 234,
        width: "95%",
      }}
    >
      <Typography
        variant="subtitle1"
        fontWeight={700}
        mb={2}
        color="text.primary"
      >
        {t("avrage monthly temperature")}
      </Typography>
      <Box sx={{ width: "100%", height: 150 }}>
        <ResponsiveContainer>
          <LineChart
            data={chartData}
            margin={{ top: 0, right: 12, left: -10, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={
                theme.palette.mode === "dark"
                  ? "rgba(255,255,255,0.1)"
                  : "rgba(0,0,0,0.1)"
              }
              horizontal
              vertical={false}
            />
            <XAxis
              dataKey="name"
              tickLine={false}
              axisLine={false}
              fontSize={12}
              tick={{
                fill: theme.palette.mode === "dark" ? "#ffffff" : "#000000",
              }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              width={30}
              fontSize={12}
              domain={[10, "dataMax"]}
              tick={{
                fill: theme.palette.mode === "dark" ? "#ffffff" : "#000000",
              }}
            />
            <Tooltip />
            <defs>
              <linearGradient
                id="temperatureGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="-0.58%" stopColor="#4CDFE8" />
                <stop offset="101.51%" stopColor="#7947F7" />
              </linearGradient>
            </defs>
            <Line
              type="monotone"
              dataKey="temp"
              stroke="url(#temperatureGradient)"
              strokeWidth={3}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </Paper>
  );
};

export default MonthlyChartCard;
