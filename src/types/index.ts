export interface NavItem {
  label: string;
  href: string;
  icon?: string;
}

export interface StatsCardProps {
  title: string;
  value: string | number;
  change?: string;
  trend?: "up" | "down" | "neutral";
  icon?: React.ReactNode;
}

export interface ActivityItem {
  id: string;
  user: string;
  action: string;
  timestamp: string;
  avatar?: string;
}
