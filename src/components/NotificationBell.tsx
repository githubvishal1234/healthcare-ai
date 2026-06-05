import { Bell } from "lucide-react";

const NotificationBell = () => {
  return (
    <div className="relative">
      <Bell size={24} />

      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
        3
      </span>
    </div>
  );
};

export default NotificationBell;