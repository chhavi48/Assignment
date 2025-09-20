import React, { useState } from "react";
import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import { NotificationsPanel } from "@/components/notifications-panel";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";

interface MainLayoutProps {
  children: React.ReactNode;
  showNotifications?: boolean;
}

export function MainLayout({ children, showNotifications = true }: MainLayoutProps) {
  const [sidebarWidth, setSidebarWidth] = useState(280);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  React.useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) {
        setIsSidebarOpen(false);
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleSidebarResize = (width: number) => {
    setSidebarWidth(width);
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Mobile Overlay */}
      {isMobile && isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
          onClick={toggleSidebar}
        />
      )}
      
      {/* Sidebar */}
      <div 
        className={cn(
          "transition-transform duration-300 z-50",
          isMobile ? "fixed left-0 top-0 h-full" : "relative",
          isMobile && !isSidebarOpen && "-translate-x-full"
        )}
      >
        <Sidebar
          isCollapsed={false}
          onToggle={toggleSidebar}
          width={isMobile ? 280 : sidebarWidth}
          onResize={!isMobile ? handleSidebarResize : undefined}
        />
      </div>
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header with Mobile Menu Button */}
        <div className="flex items-center bg-card border-b border-border">
          {isMobile && (
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleSidebar}
              className="ml-4"
            >
              <Menu className="h-4 w-4" />
            </Button>
          )}
          <div className="flex-1">
            <Header />
          </div>
        </div>
        
        {/* Main Content Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Page Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-4 md:p-6">
              {children}
            </div>
          </div>
          
          {/* Notifications Panel */}
          {showNotifications && (
            <div className="hidden lg:block">
              <NotificationsPanel />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}