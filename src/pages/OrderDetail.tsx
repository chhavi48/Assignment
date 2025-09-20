import { useParams, useNavigate } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowLeft, Edit, Trash2 } from "lucide-react";

const mockOrderDetails = {
  "CMR801": {
    id: "CMR801",
    user: { name: "Nichol Craig", avatar: "/placeholder.svg", initials: "NC", email: "nichol.craig@example.com" },
    project: "Landing Page",
    address: "Meadow Lane Oakland, CA 94612",
    date: "Just now",
    status: "In Progress",
    description: "Modern landing page design with responsive layout and interactive elements.",
    totalAmount: "$2,450.00",
    items: [
      { name: "UI Design", quantity: 1, price: "$1,200.00" },
      { name: "Development", quantity: 1, price: "$1,000.00" },
      { name: "Testing", quantity: 1, price: "$250.00" },
    ],
  },
};

const statusColors = {
  "In Progress": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  "Complete": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300", 
  "Pending": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
  "Approved": "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
  "Rejected": "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
};

export function OrderDetail() {
  return (
    <MainLayout>
      <OrderDetailContent />
    </MainLayout>
  );
}

function OrderDetailContent() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const order = id ? mockOrderDetails[id as keyof typeof mockOrderDetails] : null;
  
  if (!order) {
    return (
      <div className="space-y-6">
        <Button 
          variant="ghost" 
          onClick={() => navigate("/orders")}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Orders
        </Button>
        
        <Card className="p-8 text-center">
          <h2 className="text-2xl font-bold mb-2">Order Not Found</h2>
          <p className="text-muted-foreground">The order you're looking for doesn't exist.</p>
        </Card>
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button 
          variant="ghost" 
          onClick={() => navigate("/orders")}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Orders
        </Button>
        
        <div className="flex gap-2">
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Edit Order
          </Button>
          <Button variant="outline">
            <Trash2 className="h-4 w-4 mr-2" />
            Delete Order
          </Button>
        </div>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Order Details</h2>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Order ID</label>
              <div className="text-lg font-mono">#{order.id}</div>
            </div>
            
            <div>
              <label className="text-sm font-medium text-muted-foreground">Status</label>
              <div className="mt-1">
                <Badge variant="secondary" className={statusColors[order.status as keyof typeof statusColors]}>
                  {order.status}
                </Badge>
              </div>
            </div>
            
            <div>
              <label className="text-sm font-medium text-muted-foreground">Project</label>
              <div className="text-lg">{order.project}</div>
            </div>
            
            <div>
              <label className="text-sm font-medium text-muted-foreground">Description</label>
              <div className="text-muted-foreground">{order.description}</div>
            </div>
            
            <div>
              <label className="text-sm font-medium text-muted-foreground">Date</label>
              <div>{order.date}</div>
            </div>
            
            <div>
              <label className="text-sm font-medium text-muted-foreground">Total Amount</label>
              <div className="text-2xl font-bold text-green-600">{order.totalAmount}</div>
            </div>
          </div>
        </Card>
        
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Customer Information</h2>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={order.user.avatar} />
                <AvatarFallback className="text-lg">{order.user.initials}</AvatarFallback>
              </Avatar>
              <div>
                <div className="text-lg font-semibold">{order.user.name}</div>
                <div className="text-muted-foreground">{order.user.email}</div>
              </div>
            </div>
            
            <div>
              <label className="text-sm font-medium text-muted-foreground">Address</label>
              <div>{order.address}</div>
            </div>
          </div>
        </Card>
      </div>
      
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Order Items</h2>
        
        <div className="space-y-3">
          {order.items.map((item, index) => (
            <div key={index} className="flex justify-between items-center py-2 border-b last:border-0">
              <div>
                <div className="font-medium">{item.name}</div>
                <div className="text-sm text-muted-foreground">Quantity: {item.quantity}</div>
              </div>
              <div className="font-semibold">{item.price}</div>
            </div>
          ))}
          
          <div className="flex justify-between items-center pt-4 border-t font-semibold text-lg">
            <span>Total:</span>
            <span>{order.totalAmount}</span>
          </div>
        </div>
      </Card>
    </div>
  );
}