import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const weeklyData = [
  { day: "Mon", tasks: 5 },
  { day: "Tue", tasks: 8 },
  { day: "Wed", tasks: 4 },
  { day: "Thu", tasks: 10 },
  { day: "Fri", tasks: 7 },
  { day: "Sat", tasks: 3 },
  { day: "Sun", tasks: 6 },
];

function WeeklyActivityChart() {
  return (
    <section className="panel chart-panel">
      <div className="panel-heading">
        <div>
          <h2>Weekly Productivity</h2>
          <p>Tasks completed during this week.</p>
        </div>
        <span className="chart-label">This week</span>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={weeklyData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#eeeeF3"
            />

            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#9293a5", fontSize: 12 }}
            />

            <YAxis
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#9293a5", fontSize: 12 }}
            />

            <Tooltip
              cursor={{ fill: "#f5f3ff" }}
              contentStyle={{
                borderRadius: "10px",
                border: "1px solid #eeeeF3",
                fontSize: "12px",
              }}
            />

            <Bar
              dataKey="tasks"
              name="Completed tasks"
              fill="#7168e8"
              radius={[7, 7, 0, 0]}
              barSize={35}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default WeeklyActivityChart;
