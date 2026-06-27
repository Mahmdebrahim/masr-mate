import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  Legend,
  AreaChart,
  Area,
} from "recharts";
import {
  Users,
  MapPin,
  Sparkles,
  UserCheck,
  BookOpen,
  Compass,
  LayoutDashboardIcon,
} from "lucide-react";
import {
  useStats,
  useAICategories,
  useBookings,
  useCities,
} from "../hooks/useDashboard";

const BLUE = "#003366";
const GREEN = "#1D9E75";
const PURPLE = "#7F77DD";
const AMBER = "#EF9F27";
const CORAL = "#D85A30";

function Skeleton({ className = "" }) {
  return (
    <div className={`animate-pulse bg-gray-100 rounded-xl ${className}`} />
  );
}

function StatCard({ icon: Icon, label, value, sub, color = "#378ADD" }) {
  return (
    <div className="bg-gray-50 rounded-2xl p-4 flex flex-col gap-2">
      <div className="flex items-center gap-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: color + "18" }}
        >
          <Icon size={20} style={{ color }} />
        </div>
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
          {label}
        </span>
      </div>
      <p className="text-3xl font-bold text-[#003366]">{value ?? "—"}</p>
      {sub && <p className="text-xs text-gray-400">{sub}</p>}
    </div>
  );
}

function Card({ title, children }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
      <p className="text-sm font-semibold text-[#003366] mb-4">{title}</p>
      {children}
    </div>
  );
}

function HorizBars({ data, nameKey, valueKey, color }) {
  if (!data?.length) return <p className="text-xs text-gray-400">No data</p>;
  const max = Math.max(...data.map((d) => d[valueKey]));
  return (
    <div className="space-y-3">
      {data.map((item) => (
        <div key={item[nameKey]} className="flex items-center gap-3 text-xs">
          <span
            className="text-gray-500 w-28 shrink-0 truncate"
            title={item[nameKey]}
          >
            {item[nameKey]}
          </span>
          <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${Math.round((item[valueKey] / max) * 100)}%`,
                background: color,
              }}
            />
          </div>
          <span className="font-semibold text-[#003366] w-6 text-right">
            {item[valueKey]}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function AdminDashboard() {
  const { data: statsRes, isLoading: loadingStats } = useStats();
  const { data: bookings, isLoading: loadingBook } = useBookings();
  const { data: cities, isLoading: loadingCities } = useCities();
  const { data: aiCats, isLoading: loadingAI } = useAICategories();

  const stats = statsRes?.data;

  const rolesData = stats
    ? [
        { name: "Tourists", value: stats.totalTourists, color: GREEN },
        { name: "Companions", value: stats.totalCompanions, color: BLUE },
        { name: "Tour Guides", value: stats.totalTourGuides, color: PURPLE },
      ]
    : [];

  return (
    <div className="min-h-screen bg-gray-50 space-y-6">
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#003366]/10 flex items-center justify-center">
          <LayoutDashboardIcon size={20} className="text-[#003366]" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-[#003366]">Dashboard</h1>
          <p className="text-sm text-gray-400 mt-0.5">Platform overview</p>
        </div>
      </div>

      {/* Stats */}
      {loadingStats ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {Array(6)
            .fill(0)
            .map((_, i) => (
              <Skeleton key={i} className="h-28" />
            ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <StatCard
            icon={Users}
            label="Total users"
            value={stats?.totalUsers}
            color={BLUE}
          />
          <StatCard
            icon={Compass}
            label="Tourists"
            value={stats?.totalTourists}
            sub={`${Math.round((stats?.totalTourists / stats?.totalUsers) * 100)}% of users`}
            color={GREEN}
          />
          <StatCard
            icon={UserCheck}
            label="Companions"
            value={stats?.totalCompanions}
            sub={`${Math.round((stats?.totalCompanions / stats?.totalUsers) * 100)}% of users`}
            color={BLUE}
          />
          <StatCard
            icon={MapPin}
            label="Tour guides"
            value={stats?.totalTourGuides}
            sub={`${Math.round((stats?.totalTourGuides / stats?.totalUsers) * 100)}% of users`}
            color={PURPLE}
          />
          <StatCard
            icon={BookOpen}
            label="Bookings"
            value={stats?.totalBookings}
            color={AMBER}
          />
          <StatCard
            icon={Sparkles}
            label="AI requests"
            value={stats?.totalAiRequests}
            color={CORAL}
          />
        </div>
      )}

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Monthly bookings">
          {loadingBook ? (
            <Skeleton className="h-52" />
          ) : (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={bookings} barSize={32}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#f0f0f0"
                  vertical={false}
                />
                <XAxis
                  dataKey="monthName"
                  tick={{ fontSize: 11, fill: "#94a3b8" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "#94a3b8" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "#f8fafc" }}
                  contentStyle={{
                    borderRadius: 12,
                    border: "0.5px solid #e2e8f0",
                    fontSize: 12,
                  }}
                  formatter={(v) => [v, "Bookings"]}
                />
                <Bar dataKey="bookingCount" radius={[6, 6, 0, 0]}>
                  {bookings?.map((_, i) => (
                    <Cell key={i} fill={i === 1 ? BLUE : BLUE + "99"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </Card>

        <Card title="Users by role">
          {loadingStats ? (
            <Skeleton className="h-52" />
          ) : (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={rolesData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {rolesData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: "0.5px solid #e2e8f0",
                    fontSize: 12,
                  }}
                />
                <Legend
                  iconType="square"
                  iconSize={10}
                  formatter={(v) => (
                    <span style={{ fontSize: 12, color: "#64748b" }}>{v}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </Card>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Top cities">
          {loadingCities ? (
            <Skeleton className="h-56" />
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart
                data={cities}
                layout="vertical"
                margin={{ top: 0, right: 24, left: 0, bottom: 0 }}
                barSize={10}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#f0f0f0"
                  horizontal={false}
                />
                <XAxis
                  type="number"
                  tick={{ fontSize: 11, fill: "#94a3b8" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="cityName"
                  width={90}
                  tick={{ fontSize: 11, fill: "#64748b" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "#f8fafc" }}
                  contentStyle={{
                    borderRadius: 12,
                    border: "0.5px solid #e2e8f0",
                    fontSize: 12,
                  }}
                  formatter={(v) => [v, "Users"]}
                />
                <Bar dataKey="userCount" radius={[0, 6, 6, 0]}>
                  {cities?.map((_, i) => (
                    <Cell key={i} fill={i === 0 ? BLUE : BLUE + "70"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </Card>

        <Card title="AI categories — request volume">
          {loadingAI ? (
            <Skeleton className="h-52" />
          ) : (
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart
                data={aiCats}
                margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="aiGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={BLUE} stopOpacity={0.18} />
                    <stop offset="95%" stopColor={BLUE} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#f0f0f0"
                  vertical={false}
                />
                <XAxis
                  dataKey="categoryName"
                  tick={{ fontSize: 11, fill: "#94a3b8" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => v.charAt(0).toUpperCase() + v.slice(1)}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "#94a3b8" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: "0.5px solid #e2e8f0",
                    fontSize: 12,
                  }}
                  formatter={(v) => [v, "Requests"]}
                />
                <Area
                  type="monotone"
                  dataKey="requestCount"
                  stroke={BLUE}
                  strokeWidth={2.5}
                  fill="url(#aiGrad)"
                  dot={{ r: 4, fill: BLUE, strokeWidth: 0 }}
                  activeDot={{ r: 6, fill: BLUE }}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </Card>
      </div>
    </div>
  );
}
