import { Bug, UserPlus, Upload, Trash2, User } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const notifications = [
  {
    icon: Bug,
    message: "You have a bug that needs...",
    time: "Just now",
    color: "text-destructive",
  },
  {
    icon: UserPlus,
    message: "New user registered",
    time: "59 minutes ago",
    color: "text-success",
  },
  {
    icon: Bug,
    message: "You have a bug that needs...",
    time: "12 hours ago",
    color: "text-destructive",
  },
  {
    icon: Upload,
    message: "Andi Lane subscribed to you",
    time: "Today, 11:59 AM",
    color: "text-info",
  },
];

const activities = [
  {
    user: "You have a bug that needs...",
    time: "Just now",
    avatar: "Y",
  },
  {
    user: "Released a new version",
    time: "59 minutes ago",
    avatar: "R",
  },
  {
    user: "Submitted a bug",
    time: "12 hours ago",
    avatar: "S",
  },
  {
    user: "Modified A data in Page X",
    time: "Today, 11:59 AM",
    avatar: "M",
  },
  {
    user: "Deleted a page in Project X",
    time: "Feb 2, 2023",
    avatar: "D",
  },
];

const contacts = [
  { name: "Natali Craig", avatar: "NC" },
  { name: "Drew Cano", avatar: "DC" },
  { name: "Orlando Diggs", avatar: "OD" },
  { name: "Andi Lane", avatar: "AL" },
  { name: "Kate Morrison", avatar: "KM" },
  { name: "Koray Okumus", avatar: "KO" },
];

export function NotificationsPanel() {
  return (
    <div className="w-80 bg-card border-l border-border h-full flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <h2 className="text-lg font-semibold">Notifications</h2>
      </div>

      {/* Notifications */}
      <div className="p-4 space-y-4 border-b border-border">
        {notifications.map((notification, index) => (
          <div key={index} className="flex items-start gap-3">
            <div className={`p-2 rounded-lg bg-muted ${notification.color}`}>
              <notification.icon className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground truncate">
                {notification.message}
              </p>
              <p className="text-xs text-muted-foreground">{notification.time}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Activities */}
      <div className="p-4 space-y-4 border-b border-border">
        <h3 className="text-sm font-medium">Activities</h3>
        {activities.map((activity, index) => (
          <div key={index} className="flex items-start gap-3">
            <Avatar className="w-8 h-8">
              <AvatarFallback className="text-xs bg-muted">
                {activity.avatar}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground truncate">
                {activity.user}
              </p>
              <p className="text-xs text-muted-foreground">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Contacts */}
      <div className="p-4 flex-1">
        <h3 className="text-sm font-medium mb-4">Contacts</h3>
        <div className="space-y-3">
          {contacts.map((contact, index) => (
            <div key={index} className="flex items-center gap-3">
              <Avatar className="w-8 h-8">
                <AvatarFallback className="text-xs bg-muted">
                  {contact.avatar}
                </AvatarFallback>
              </Avatar>
              <p className="text-sm text-foreground">{contact.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}