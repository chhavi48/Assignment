import { Card } from "@/components/ui/card";

const locations = [
  { name: "New York", value: "72K", top: "35%", left: "25%" },
  { name: "San Francisco", value: "39K", top: "45%", left: "15%" },
  { name: "Sydney", value: "25K", top: "75%", left: "85%" },
  { name: "Singapore", value: "61K", top: "60%", left: "75%" },
];

export function WorldMap() {
  return (
    <Card className="p-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Revenue by Location</h3>
        <div className="relative h-64 bg-muted/30 rounded-lg overflow-hidden">
          {/* Simplified world map background */}
          <svg
            viewBox="0 0 800 400"
            className="w-full h-full opacity-20"
            fill="currentColor"
          >
            {/* Simplified continent shapes */}
            <path d="M150 100 L300 80 L350 150 L200 180 Z" />
            <path d="M400 120 L550 100 L580 200 L420 220 Z" />
            <path d="M100 220 L250 200 L280 300 L120 320 Z" />
            <path d="M500 250 L650 230 L680 330 L520 350 Z" />
          </svg>
          
          {/* Location markers */}
          {locations.map((location) => (
            <div
              key={location.name}
              className="absolute transform -translate-x-1/2 -translate-y-1/2"
              style={{ top: location.top, left: location.left }}
            >
              <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
              <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-card border border-border rounded px-2 py-1 text-xs whitespace-nowrap">
                <div className="font-medium">{location.name}</div>
                <div className="text-muted-foreground">{location.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}