import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { HiCode, HiPencil, HiMail, HiEye, HiTrendingUp } from 'react-icons/hi';
import { FaLayerGroup } from 'react-icons/fa';
import AdminLayout from '../../components/admin/AdminLayout';
import { adminGetStats } from '../../utils/api';

function StatCard({ icon: Icon, label, value, color, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-gray-700 transition-colors"
    >
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-medium text-gray-400">{label}</p>
        <div className={`p-2 rounded-xl ${color}`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>
      <p className="text-3xl font-black text-white">{value ?? '—'}</p>
    </motion.div>
  );
}

export default function Dashboard() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: adminGetStats,
    refetchInterval: 60000,
  });

  const statCards = [
    { icon: HiEye,      label: 'Total Visits',     value: stats?.totalVisits?.toLocaleString(), color: 'bg-blue-500',    delay: 0 },
    { icon: HiCode,     label: 'Projects',          value: stats?.projects,                      color: 'bg-primary-500', delay: 0.05 },
    { icon: HiPencil,   label: 'Blog Posts',        value: stats?.blogs,                         color: 'bg-accent-500',  delay: 0.1 },
    { icon: HiMail,     label: 'Messages',          value: stats?.messages,                      color: 'bg-green-500',   delay: 0.15 },
    { icon: FaLayerGroup,label:'Unread Messages',   value: stats?.unreadMessages,                color: 'bg-red-500',     delay: 0.2 },
    { icon: HiTrendingUp,label:'Top Page',          value: stats?.topPages?.[0]?._id || '—',    color: 'bg-orange-500',  delay: 0.25 },
  ];

  return (
    <AdminLayout title="Dashboard">
      <div className="space-y-8">
        {/* Welcome */}
        <div>
          <h2 className="text-2xl font-black text-white mb-1">Welcome back 👋</h2>
          <p className="text-gray-400 text-sm">Here's what's happening with your portfolio today.</p>
        </div>

        {/* Stats grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="skeleton h-32 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {statCards.map(card => <StatCard key={card.label} {...card} />)}
          </div>
        )}

        {/* Recent visits chart */}
        {stats?.recentVisits?.length > 0 && (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-6">Last 7 Days — Visits</h3>
            <div className="flex items-end gap-2 h-32">
              {stats.recentVisits.map((day, i) => {
                const max = Math.max(...stats.recentVisits.map(d => d.visits));
                const pct = max > 0 ? (day.visits / max) * 100 : 0;
                return (
                  <div key={day._id} className="flex-1 flex flex-col items-center gap-2 group">
                    <p className="text-xs text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity">
                      {day.visits}
                    </p>
                    <motion.div
                      className="w-full rounded-t-lg gradient-bg min-h-[4px]"
                      initial={{ height: 0 }}
                      animate={{ height: `${pct}%` }}
                      transition={{ delay: i * 0.07, duration: 0.5 }}
                      title={`${day._id}: ${day.visits} visits`}
                    />
                    <p className="text-xs text-gray-500">
                      {new Date(day._id).toLocaleDateString('en', { weekday: 'short' })}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Top pages */}
        {stats?.topPages?.length > 0 && (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4">Top Pages</h3>
            <div className="space-y-3">
              {stats.topPages.map((page, i) => (
                <div key={page._id} className="flex items-center gap-4">
                  <span className="text-sm font-bold text-gray-500 w-4">{i + 1}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-300">{page._id}</span>
                      <span className="text-sm font-bold text-primary-400">{page.total}</span>
                    </div>
                    <div className="h-1.5 bg-gray-800 rounded-full">
                      <div
                        className="h-full rounded-full gradient-bg"
                        style={{ width: `${(page.total / stats.topPages[0].total) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
