import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { Card } from "@/components/ui/card";

const data = [
  { name: "Direct", value: 300.56, color: "hsl(var(--foreground))" },
  { name: "Affiliate", value: 135.18, color: "hsl(var(--info))" },
  { name: "Sponsored", value: 154.02, color: "hsl(var(--success))" },
  { name: "E-mail", value: 48.96, color: "hsl(var(--warning))" },
];

const totalSales = data.reduce((sum, item) => sum + item.value, 0);

export function TotalSalesChart() {
  return (
    <Card className="p-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Total Sales</h3>
        <div className="flex items-center justify-between">
          <div className="h-32 w-32">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={30}
                  outerRadius={60}
                  startAngle={90}
                  endAngle={450}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="relative -mt-16 flex items-center justify-center">
              <div className="text-center">
                <div className="text-lg font-bold">38.6%</div>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            {data.map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                ></div>
                <div className="flex items-center justify-between flex-1 min-w-0">
                  <span className="text-sm text-muted-foreground truncate">
                    {item.name}
                  </span>
                  <span className="text-sm font-medium ml-2">
                    ${item.value.toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}