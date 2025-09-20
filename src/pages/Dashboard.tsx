import { KPICard } from "@/components/dashboard/kpi-card";
import { ProjectionsChart } from "@/components/dashboard/projections-chart";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { WorldMap } from "@/components/dashboard/world-map";
import { ProductsTable } from "@/components/dashboard/products-table";
import { TotalSalesChart } from "@/components/dashboard/total-sales-chart";

export function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold">eCommerce Dashboard</h1>
      </div>
      
      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Customers"
          value="3,781"
          change="+11.01%"
          isPositive={true}
          className="bg-primary/5"
        />
        <KPICard
          title="Orders"
          value="1,219"
          change="-0.03%"
          isPositive={false}
        />
        <KPICard
          title="Revenue"
          value="$695"
          change="+15.03%"
          isPositive={true}
        />
        <KPICard
          title="Growth"
          value="30.1%"
          change="+6.08%"
          isPositive={true}
        />
      </div>
      
      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ProjectionsChart />
        <WorldMap />
      </div>
      
      {/* Revenue Chart */}
      <RevenueChart />
      
      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ProductsTable />
        <TotalSalesChart />
      </div>
    </div>
  );
}