import { formatDate } from "@/lib/utils";
import type { ActivityItem } from "@/types";

const mockActivity: ActivityItem[] = [
  { id: "1", user: "Max Mustermann", action: "hat sich angemeldet", timestamp: new Date().toISOString() },
  { id: "2", user: "Anna Schmidt", action: "hat einen Bericht erstellt", timestamp: new Date(Date.now() - 3600000).toISOString() },
  { id: "3", user: "Klaus Weber", action: "hat Einstellungen geändert", timestamp: new Date(Date.now() - 7200000).toISOString() },
  { id: "4", user: "Lisa Müller", action: "hat sich abgemeldet", timestamp: new Date(Date.now() - 10800000).toISOString() },
];

export default function RecentActivity() {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-gray-800">Letzte Aktivitäten</h2>
      <ul className="space-y-3">
        {mockActivity.map((item) => (
          <li key={item.id} className="flex items-start gap-3 border-b pb-3 last:border-0 last:pb-0">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-600">
              {item.user[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-900">
                <span className="font-medium">{item.user}</span> {item.action}
              </p>
              <p className="text-xs text-gray-400">{formatDate(item.timestamp)}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
