import React, { useEffect, useState } from 'react';
import { Users, Eye, Activity, User, ArrowUp, Clock } from 'lucide-react';
import { metricsService } from '../../services/metrics';
import type { MetricsResponse } from '../../types';
import { Card } from '../../components/shared/Card';
import { useAuth } from '../../hooks/useAuth';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [metrics, setMetrics] = useState<MetricsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchMetrics = async () => {
    try {
      const data = await metricsService.get();
      setMetrics(data);
    } catch (error) {
      console.error('Failed to fetch metrics', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMetrics();
    // Poll every 30 seconds to keep stats fresh without sockets
    const interval = setInterval(fetchMetrics, 30000);
    return () => clearInterval(interval);
  }, []);

  const StatCard = ({ title, value, icon: Icon, color, subtext }: any) => (
    <Card className="p-6 border-l-4 hover:shadow-lg transition-shadow duration-200" style={{ borderLeftColor: color }}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-gray-900">{value !== undefined ? value.toLocaleString() : '-'}</h3>
          {subtext && <p className="text-xs text-gray-400 mt-2">{subtext}</p>}
        </div>
        <div className={`p-3 rounded-xl bg-opacity-10`} style={{ backgroundColor: `${color}20` }}>
          <Icon className="w-6 h-6" style={{ color: color }} />
        </div>
      </div>
    </Card>
  );

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.username}!</h1>
          <p className="text-blue-100 max-w-2xl">
            Here's what's happening on your platform today. You have full access to community features and analytics.
          </p>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 opacity-10 transform translate-x-12">
          <Activity size={200} />
        </div>
      </div>

      {/* Metrics Grid */}
      <div>
        <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <Activity className="w-5 h-5 text-blue-600" />
          Live Platform Stats
        </h2>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-32 bg-gray-100 rounded-xl animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Total Visitors"
              value={metrics?.totalVisitors}
              icon={Eye}
              color="#3B82F6" // blue-500
              subtext="All time unique visitors"
            />
            <StatCard
              title="Active Now"
              value={metrics?.activeVisitors}
              icon={Activity}
              color="#10B981" // green-500
              subtext="Visitors in last 5 min"
            />
            <StatCard
              title="Registered Users"
              value={metrics?.totalUsers}
              icon={Users}
              color="#8B5CF6" // violet-500
              subtext="Total platform members"
            />
            <StatCard
              title="Online Members"
              value={metrics?.onlineUsers}
              icon={User}
              color="#F59E0B" // amber-500
              subtext="Logged in users currently active"
            />
          </div>
        )}
      </div>

      {/* Recent Activity Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="p-6 h-full">
            <h3 className="font-bold text-gray-800 mb-4">Recent Activity</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors border border-transparent hover:border-gray-100">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                  {user?.username?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm text-gray-800 font-medium">You logged in</p>
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <Clock size={12} /> Just now
                  </p>
                </div>
              </div>
              {/* More mock activity items could go here */}
            </div>
          </Card>
        </div>

        <div>
          <Card className="p-6 h-full bg-gradient-to-br from-indigo-50 to-white">
            <h3 className="font-bold text-indigo-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full py-2 px-4 bg-white border border-indigo-100 hover:border-indigo-300 rounded-lg text-indigo-600 text-sm font-medium transition-all shadow-sm hover:shadow text-left flex items-center justify-between group">
                Create New Post
                <ArrowUp className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full py-2 px-4 bg-white border border-indigo-100 hover:border-indigo-300 rounded-lg text-indigo-600 text-sm font-medium transition-all shadow-sm hover:shadow text-left flex items-center justify-between group">
                Browse Communities
                <ArrowUp className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
