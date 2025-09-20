import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts";
import { Card } from "@/components/ui/card";

const data = [
  { name: "Jan", projections: 15, actuals: 20 },
  { name: "Feb", projections: 18, actuals: 16 },
  { name: "Mar", projections: 22, actuals: 25 },
  { name: "Apr", projections: 20, actuals: 28 },
  { name: "May", projections: 25, actuals: 22 },
  { name: "Jun", projections: 28, actuals: 30 },
];

export function ProjectionsChart() {
  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold">Projections vs Actuals</h3>
          <div className="flex items-center gap-4 mt-2">
            <div className="text-sm text-muted-foreground">30M</div>
          </div>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} barCategoryGap="20%">
              <XAxis 
                dataKey="name" 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
              />
              <YAxis hide />
              <Bar 
                dataKey="actuals" 
                fill="hsl(var(--primary))" 
                radius={[4, 4, 0, 0]}
                opacity={0.8}
              />
              <Bar 
                dataKey="projections" 
                fill="hsl(var(--primary))" 
                radius={[4, 4, 0, 0]}
                opacity={0.4}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Card>
  );
}