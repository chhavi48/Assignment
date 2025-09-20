import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  BarChart3,
  ShoppingCart,
  Users,
  Package,
  FileText,
  Settings,
  HelpCircle,
  Gift,
  Folder,
  User,
  Bell,
  Menu,
  X,
  LayoutDashboard,
  GraduationCap,
  Building,
} from "lucide-react";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: ShoppingCart, label: "eCommerce", path: "/orders" },
  { icon: Users, label: "Customers", path: "/customers" },
  { icon: Package, label: "Product", path: "/products" },
  { icon: FileText, label: "Order List", path: "/orders" },
  { icon: Settings, label: "Settings", path: "/settings" },
  { icon: HelpCircle, label: "Help & Support", path: "/support" },
];

const projectItems = [
  { icon: Gift, label: "Christmas Gift", notifications: 2, path: "/projects/christmas" },
  { icon: Folder, label: "Birthday Party", path: "/projects/birthday" },
  { icon: Gift, label: "New Year Gift", path: "/projects/newyear" },
];

const accountItems = [
  { icon: User, label: "User Profile", path: "/profile" },
  { icon: LayoutDashboard, label: "Overview", path: "/overview" },
  { icon: Folder, label: "Projects", path: "/projects" },
  { icon: Gift, label: "Campaigns", path: "/campaigns" },
  { icon: FileText, label: "Documents", path: "/documents" },
  { icon: Users, label: "Followers", path: "/followers" },
];

interface SidebarProps {
  isCollapsed?: boolean;
  onToggle?: () => void;
  width?: number;
  onResize?: (width: number) => void;
}

export function Sidebar({ isCollapsed = false, onToggle, width = 280, onResize }: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isResizing, setIsResizing] = useState(false);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isResizing) return;
    const newWidth = e.clientX;
    if (newWidth >= 200 && newWidth <= 400 && onResize) {
      onResize(newWidth);
    }
  };

  const handleMouseUp = () => {
    setIsResizing(false);
  };

  React.useEffect(() => {
    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isResizing]);

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  if (isCollapsed) {
    return (
      <Card className="h-full bg-card border-0 rounded-none w-16">
        <div className="p-4 flex flex-col items-center space-y-4">
          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            className="md:hidden"
          >
            <Menu className="h-4 w-4" />
          </Button>
          
          {/* Logo */}
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <BarChart3 className="w-4 h-4 text-primary-foreground" />
          </div>

          {/* Collapsed Menu Items */}
          <div className="space-y-2">
            {menuItems.map((item) => (
              <Button
                key={item.label}
                variant="ghost"
                size="icon"
                onClick={() => handleNavigation(item.path)}
                className={cn(
                  "w-8 h-8",
                  location.pathname === item.path && "bg-primary text-primary-foreground"
                )}
                title={item.label}
              >
                <item.icon className="w-4 h-4" />
              </Button>
            ))}
          </div>
        </div>
      </Card>
    );
  }

  return (
    <div className="relative flex h-full">
      <Card 
        className="h-full bg-card border-0 rounded-none flex-1 overflow-hidden"
        style={{ width: width }}
      >
        <div className="p-6 space-y-6 overflow-y-auto h-full">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <BarChart3 className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-semibold text-lg text-foreground">
                ByeWind
              </span>
            </div>
            
            {/* Mobile Close Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggle}
              className="md:hidden"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Favorites */}
          <div>
            <h3 className="text-xs font-medium text-muted-foreground mb-3 uppercase tracking-wider">
              Favorites
            </h3>
            <div className="space-y-1">
              <Button
                variant="ghost"
                onClick={() => handleNavigation("/")}
                className={cn(
                  "w-full justify-start gap-3 text-sm h-auto py-2",
                  location.pathname === "/" ? "text-foreground bg-accent" : "text-muted-foreground"
                )}
              >
                <BarChart3 className="w-4 h-4" />
                Overview
              </Button>
              <Button
                variant="ghost"
                onClick={() => handleNavigation("/projects")}
                className="w-full justify-start gap-3 text-sm h-auto py-2 text-muted-foreground hover:text-foreground hover:bg-accent"
              >
                <Folder className="w-4 h-4" />
                Projects
              </Button>
            </div>
          </div>

          {/* Recently */}
          <div>
            <h3 className="text-xs font-medium text-muted-foreground mb-3 uppercase tracking-wider">
              Recently
            </h3>
            <div className="space-y-1">
              {[
                { icon: BarChart3, label: "Overview", path: "/" },
                { icon: Folder, label: "Projects", path: "/projects" },
                { icon: Gift, label: "Online Courses", path: "/courses" },
              ].map((item) => (
                <Button
                  key={item.label}
                  variant="ghost"
                  onClick={() => handleNavigation(item.path)}
                  className="w-full justify-start gap-3 text-sm h-auto py-2 text-muted-foreground hover:text-foreground hover:bg-accent"
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Main Menu */}
          <div>
            <div className="space-y-1">
              {menuItems.map((item) => (
                <Button
                  key={item.label}
                  variant="ghost"
                  onClick={() => handleNavigation(item.path)}
                  className={cn(
                    "w-full justify-start gap-3 px-3 py-2 text-sm h-auto transition-colors",
                    location.pathname === item.path
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  )}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <h3 className="text-xs font-medium text-muted-foreground mb-3 uppercase tracking-wider">
              Projects
            </h3>
            <div className="space-y-1">
              {projectItems.map((item) => (
                <Button
                  key={item.label}
                  variant="ghost"
                  onClick={() => handleNavigation(item.path)}
                  className="w-full justify-between px-3 py-2 text-sm h-auto text-muted-foreground hover:text-foreground hover:bg-accent"
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </div>
                  {item.notifications && (
                    <Badge variant="secondary" className="text-xs">
                      {item.notifications}
                    </Badge>
                  )}
                </Button>
              ))}
            </div>
          </div>

          {/* Account */}
          <div>
            <h3 className="text-xs font-medium text-muted-foreground mb-3 uppercase tracking-wider">
              Account
            </h3>
            <div className="space-y-1">
              {accountItems.map((item) => (
                <Button
                  key={item.label}
                  variant="ghost"
                  onClick={() => handleNavigation(item.path)}
                  className="w-full justify-start gap-3 px-3 py-2 text-sm h-auto text-muted-foreground hover:text-foreground hover:bg-accent"
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </Card>
      
      {/* Resize Handle */}
      <div
        className="w-1 cursor-col-resize hover:bg-primary/20 transition-colors hidden md:block"
        onMouseDown={handleMouseDown}
      />
    </div>
  );
}