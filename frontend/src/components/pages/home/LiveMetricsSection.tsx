import React from 'react';
import type { MetricsResponse } from '../../../types';
import { Users, Wifi, Globe } from 'lucide-react';

type LiveMetricsSectionProps = {
  metrics: MetricsResponse | null;
  loading: boolean;
  error: string | null;
};

const MetricCard = ({ icon, title, value, gradient }) => (
  <div className={`rounded-2xl bg-gradient-to-br p-6 transition-transform hover:scale-105 ${gradient}`}>
    <div className="flex items-center justify-between">
      <div className="text-sm text-gray-600">{title}</div>
      {icon}
    </div>
    <div className="mt-2 text-3xl font-bold text-gray-900">{value}</div>
  </div>
);

export const LiveMetricsSection: React.FC<LiveMetricsSectionProps> = ({
  metrics,
  loading,
  error,
}) => {
  return (
    <section className="bg-white/80 backdrop-blur-sm border-b border-orange-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Canlı İstatistikler</h2>
          <p className="text-md text-gray-600">Gerçek zamanlı aktiflik görünümü</p>
          <div className="text-sm text-gray-700 mt-2">
            {loading && 'Yükleniyor...'}
            {!loading && error && `Hata: ${error}`}
            {!loading && !error && metrics && (
              <span className="font-semibold">Sen:</span>
            )}
            {' '}
            {metrics?.you.isLoggedIn ? (
              <span className="text-green-600">giriş yapılmış</span>
            ) : (
              <span className="text-blue-600">misafir</span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <MetricCard
            icon={<Users className="w-6 h-6 text-orange-700" />}
            title="Toplam Ziyaret"
            value={loading ? '...' : metrics?.totalVisits ?? '-'}
            gradient="from-orange-100 to-amber-100"
          />
          <MetricCard
            icon={<Wifi className="w-6 h-6 text-emerald-700" />}
            title="Online"
            value={loading ? '...' : metrics?.onlineUsers ?? '-'}
            gradient="from-emerald-100 to-green-100"
          />
          <MetricCard
            icon={<Globe className="w-6 h-6 text-sky-700" />}
            title="Ziyaretçi"
            value={loading ? '...' : metrics?.activeVisitors ?? '-'}
            gradient="from-sky-100 to-blue-100"
          />
        </div>
      </div>
    </section>
  );
};
