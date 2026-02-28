import Header from "@/components/layout/Header";
import StatsCard from "@/components/dashboard/StatsCard";
import RecentActivity from "@/components/dashboard/RecentActivity";

const stats = [
  { title: "Gesamtbenutzer", value: "2.483", change: "+12% diesen Monat", trend: "up" as const, icon: "👥" },
  { title: "Umsatz", value: "€ 48.295", change: "+8% diesen Monat", trend: "up" as const, icon: "💰" },
  { title: "Offene Tickets", value: "34", change: "-5 seit gestern", trend: "down" as const, icon: "🎫" },
  { title: "Aktive Sitzungen", value: "127", change: "Gerade jetzt", trend: "neutral" as const, icon: "📡" },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col">
      <Header title="Dashboard" />
      <div className="flex-1 p-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatsCard key={stat.title} {...stat} />
          ))}
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <RecentActivity />
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-gray-800">Schnellzugriff</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Neuer Benutzer", icon: "➕" },
                { label: "Bericht erstellen", icon: "📄" },
                { label: "Export", icon: "📤" },
                { label: "Einstellungen", icon: "⚙️" },
              ].map((action) => (
                <button
                  key={action.label}
                  className="flex items-center gap-2 rounded-lg border p-3 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <span>{action.icon}</span>
                  {action.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
