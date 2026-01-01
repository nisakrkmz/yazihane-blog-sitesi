import React from 'react';
import { TrendingUp, Users, MessageSquare } from 'lucide-react';

export const StatsSection: React.FC = () => {
  return (
    <div className="bg-white/80 backdrop-blur-sm shadow-lg border-b border-orange-200 transform -skew-y-1 origin-top-left">
      <div className="transform skew-y-1">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-12">
            <div className="text-center group cursor-pointer">
              <div className="flex items-center justify-center w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-orange-400 to-red-500 rounded-3xl mx-auto mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                <Users className="w-7 h-7 lg:w-9 lg:h-9 text-white" />
              </div>
              <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-1 group-hover:text-orange-600 transition-colors">25.4K</h3>
              <p className="text-gray-600 font-medium">Aktif Yazar</p>
              <div className="w-12 h-1 bg-gradient-to-r from-orange-400 to-red-500 rounded-full mx-auto mt-2 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </div>
            
            <div className="text-center group cursor-pointer">
              <div className="flex items-center justify-center w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-3xl mx-auto mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                <MessageSquare className="w-7 h-7 lg:w-9 lg:h-9 text-white" />
              </div>
              <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-1 group-hover:text-green-600 transition-colors">142K</h3>
              <p className="text-gray-600 font-medium">Paylaşılan Yazı</p>
              <div className="w-12 h-1 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full mx-auto mt-2 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </div>
            
            <div className="text-center group cursor-pointer">
              <div className="flex items-center justify-center w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-purple-400 to-pink-500 rounded-3xl mx-auto mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                <TrendingUp className="w-7 h-7 lg:w-9 lg:h-9 text-white" />
              </div>
              <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-1 group-hover:text-purple-600 transition-colors">1.2K</h3>
              <p className="text-gray-600 font-medium">Topluluk</p>
              <div className="w-12 h-1 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full mx-auto mt-2 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
