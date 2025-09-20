import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from "recharts";
import { Card } from "@/components/ui/card";

const data = [
  { name: "Jan", current: 10, previous: 8 },
  { name: "Feb", current: 15, previous: 12 },
  { name: "Mar", current: 18, previous: 16 },
  { name: "Apr", current: 12, previous: 20 },
  { name: "May", current: 20, previous: 18 },
  { name: "Jun", current: 22, previous: 24 },
];

export function RevenueChart() {
  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold">Revenue</h3>
          <div className="flex items-center gap-6 mt-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-foreground"></div>
              <span className="text-sm">Current Week</span>
              <span className="text-sm font-medium">$58,211</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 border-2 border-foreground rounded-full bg-transparent"></div>
              <span className="text-sm">Previous Week</span>
              <span className="text-sm font-medium">$68,768</span>
            </div>
          </div>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <XAxis 
                dataKey="name" 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                domain={[0, 30]}
                ticks={[0, 10, 20, 30]}
                tickFormatter={(value) => `${value}M`}
              />
              <Line 
                type="monotone" 
                dataKey="current" 
                stroke="hsl(var(--foreground))" 
                strokeWidth={2}
                dot={false}
              />
              <Line 
                type="monotone" 
                dataKey="previous" 
                stroke="hsl(var(--muted-foreground))" 
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Card>
  );
}