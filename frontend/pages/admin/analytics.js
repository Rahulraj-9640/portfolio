import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import {
  HiEye, HiCode, HiPencil, HiMail, HiTrendingUp,
  HiChartBar, HiGlobe, HiRefresh,
} from 'react-icons/hi';
import AdminLayout from '../../components/admin/AdminLayout';
import { adminGetStats } from '../../utils/api';

function StatCard({ icon: Icon, label, value, subtext, color, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-gray-700 transition-colors"
    >
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm text-gray-400 font-medium">{label}</p>
        <div className={`p-2 rounded-xl ${color}`}>
          <Icon className="w-4 h-4 text-white" />
        </div>
      </div>
      <p className="text-3xl font-black text-white">{value ?? '—'}</p>
      {subtext && <p className="text-xs text-gray-500 mt-1">{subtext}</p>}
    </motion.div>
  );
}

function BarChart({ data, title }) {
  if (!data?.length) return null;
  const max = Math.max(...data.map(d => d.visits || d.total || 0));

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
      <h3 className="text-base font-bold text-white mb-6">{title}</h3>
      <div className="flex items-end gap-2 h-40">
        {data.map((item, i) => {
          const val = item.visits || item.total || 0;
          const pct = max > 0 ? (val / max) * 100 : 0;
          const label = item._id?.length === 10
            ? new Date(item._id).toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric' })
            : item._id;
          return (
            <div key={item._id} className="flex-1 flex flex-col items-center gap-2 group">
              <div className="relative w-full flex flex-col items-center justify-end" style={{ height: '120px' }}>
                <div className="absolute -top-6 opacity-0 group-hover:opacity-100 transition-opacity text-xs text-white font-bold bg-gray-800 px-2 py-1 rounded-lg whitespace-nowrap">
                  {val} visits
                </div>
                <motion.div
                  className="w-full rounded-t-lg gradient-bg min-h-[4px]"
                  initial={{ height: 0 }}
                  animate={{ height: `${Math.max(pct, 3)}%` }}
                  transition={{ delay: i * 0.05, duration: 0.6 }}
                />
              </div>
              <p className="text-xs text-gray-500 text-center truncate w-full px-1">{label}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function AdminAnalytics() {
  const { data: stats, isLoading, refetch, isFetching } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: adminGetStats,
    refetchInterval: 60000,
  });

  const statCards = [
    { icon: HiEye,       label: 'Total Page Views',  value: stats?.totalVisits?.toLocaleString(), subtext: 'All time',              color: 'bg-blue-500',    delay: 0 },
    { icon: HiCode,      label: 'Total Projects',     value: stats?.projects,                      subtext: 'In database',           color: 'bg-primary-500', delay: 0.05 },
    { icon: HiPencil,    label: 'Published Posts',    value: stats?.blogs,                         subtext: 'Live blog posts',       color: 'bg-accent-500',  delay: 0.1 },
    { icon: HiMail,      label: 'Total Messages',     value: stats?.messages,                      subtext: 'Contact form entries',  color: 'bg-green-500',   delay: 0.15 },
    { icon: HiTrendingUp,label: 'Unread Messages',    value: stats?.unreadMessages,                subtext: 'Awaiting response',     color: 'bg-red-500',     delay: 0.2 },
    { icon: HiGlobe,     label: 'Top Page',           value: stats?.topPages?.[0]?._id || '—',    subtext: `${stats?.topPages?.[0]?.total || 0} visits`, color: 'bg-orange-500', delay: 0.25 },
  ];

  return (
    <AdminLayout title="Analytics">
      <div className="space-y-8">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black text-white">Site Analytics</h2>
            <p className="text-gray-400 text-sm mt-1">Track your portfolio performance and visitor data</p>
          </div>
          <button
            onClick={() => refetch()}
            disabled={isFetching}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-800 border border-gray-700 text-gray-300 hover:bg-gray-700 transition-colors text-sm disabled:opacity-50"
          >
            <HiRefresh className={`w-4 h-4 ${isFetching ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        {/* Stats */}
        {isLoading ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => <div key={i} className="skeleton h-28 rounded-2xl" />)}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {statCards.map(card => <StatCard key={card.label} {...card} />)}
          </div>
        )}

        {/* 7-day visits bar chart */}
        {!isLoading && stats?.recentVisits?.length > 0 && (
          <BarChart data={stats.recentVisits} title="Last 7 Days — Daily Visits" />
        )}

        {/* Top pages table */}
        {!isLoading && stats?.topPages?.length > 0 && (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-6">
              <HiChartBar className="w-5 h-5 text-primary-400" />
              <h3 className="text-base font-bold text-white">Top Pages by Visits</h3>
            </div>
            <div className="space-y-3">
              {stats.topPages.map((page, i) => {
                const pct = (page.total / stats.topPages[0].total) * 100;
                return (
                  <motion.div
                    key={page._id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className="flex items-center gap-4"
                  >
                    <span className="text-sm font-black text-gray-600 w-5 text-right">{i + 1}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-sm font-medium text-gray-200 font-mono">{page._id}</span>
                        <span className="text-sm font-bold text-primary-400">{page.total.toLocaleString()}</span>
                      </div>
                      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full gradient-bg"
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ delay: i * 0.07 + 0.3, duration: 0.6 }}
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* Empty state */}
        {!isLoading && !stats?.totalVisits && (
          <div className="text-center py-20 text-gray-500">
            <HiChartBar className="w-16 h-16 mx-auto mb-4 opacity-20" />
            <p className="text-lg font-semibold">No analytics data yet</p>
            <p className="text-sm mt-1">Data will appear as visitors browse your portfolio</p>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
