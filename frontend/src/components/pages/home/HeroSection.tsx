import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../shared/Button';
import { Edit3, Users, Zap } from 'lucide-react';
import { useAuth } from '../../../hooks/useAuth';
import type { MetricsResponse } from '../../../types';

interface HeroSectionProps {
  metrics: MetricsResponse | null;
  realtimeMetrics?: { activeVisitors: number; onlineUsers: number } | null;
  loading?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ metrics, realtimeMetrics, loading }) => {
  // Force rebuild for style update
  const { user } = useAuth();

  return (
    <div className="bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500 text-white relative overflow-hidden min-h-[85vh] flex items-center">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-white/10 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-yellow-400/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-md rounded-full px-4 py-2 text-sm font-medium border border-white/20 mb-8 shadow-lg">
              <span className="w-2.5 h-2.5 bg-green-400 rounded-full mr-3 animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.5)]"></span>
              Canlı Topluluk
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 tracking-tight leading-[1.1]">
              Hikayenizi
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-white mt-1 drop-shadow-sm">
                Paylaşın
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-orange-50/90 mb-10 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed">
              Binlerce yazar ve okuyucuyla birlikte fikirlerinizi, deneyimlerinizi ve yaratıcılığınızı keşfedin.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              {user ? (
                <Link to="/create">
                  <Button className="bg-orange-600 text-white hover:bg-orange-700 font-bold px-8 py-4 text-lg rounded-xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
                    <Edit3 className="w-5 h-5 mr-2 inline-block" />
                    İlk Yazınızı Oluşturun
                  </Button>
                </Link>
              ) : (
                <>
                  <Link to="/register">
                    <Button className="bg-orange-600 text-white hover:bg-orange-700 font-bold px-8 py-4 text-lg rounded-xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
                      Hemen Katılın
                    </Button>
                  </Link>
                  <Link to="/login">
                    <Button variant="outline" className="border-2 border-white/60 text-white hover:bg-white/10 font-bold px-8 py-4 text-lg rounded-xl backdrop-blur-sm transition-all duration-300">
                      Giriş Yapın
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Stats / Visual Content */}
          <div className="flex-1 w-full max-w-lg lg:max-w-none relative">
            {/* Stats Card */}
            <div className="absolute top-10 right-10 z-20 hidden lg:block animate-float-slow">
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-2xl skew-y-3 transform hover:skew-y-0 transition-all duration-500 hover:scale-105 cursor-default">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 flex items-center justify-center shadow-lg text-white">
                    <Users size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-orange-100 font-medium">Toplam Ziyaret</p>
                    <p className="text-3xl font-bold">{metrics?.totalVisits || 0}</p>
                  </div>
                </div>
                <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-yellow-400 w-3/4 rounded-full"></div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-20 left-0 z-20 hidden lg:block animate-float-delayer">
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-2xl -skew-y-3 transform hover:skew-y-0 transition-all duration-500 hover:scale-105 cursor-default">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-green-400 to-emerald-600 flex items-center justify-center shadow-lg text-white">
                    <Zap size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-orange-100 font-medium">Online Aktif</p>
                    <p className="text-3xl font-bold">{realtimeMetrics ? realtimeMetrics.onlineUsers : (metrics?.onlineUsers || 0)}</p>
                  </div>
                </div>
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-white/20 border-2 border-white/10"></div>
                  <div className="w-8 h-8 rounded-full bg-white/20 border-2 border-white/10"></div>
                  <div className="w-8 h-8 rounded-full bg-white/20 border-2 border-white/10 flex items-center justify-center text-xs font-bold">+</div>
                </div>
              </div>
            </div>

            {/* Main Visual */}
            <div className="relative z-10">
              <div className="relative w-full aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-tr from-orange-400 to-pink-500 rounded-full blur-[80px] opacity-60 animate-pulse"></div>
                <img
                  src="https://images.unsplash.com/photo-1542435503-956c469947f6?auto=format&fit=crop&q=80&w=1000"
                  alt="Community"
                  className="relative rounded-[2rem] shadow-2xl shadow-orange-900/40 transform rotate-3 hover:rotate-0 transition-all duration-700 object-cover w-full h-full border-4 border-white/20"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

