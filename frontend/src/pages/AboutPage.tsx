import React from 'react';
import { Card } from '../components/shared/Card';
import { Button } from '../components/shared/Button';
import { Link } from 'react-router-dom';
import {
  Users,
  Target,
  Heart,
  Award,
  ArrowRight,
  BookOpen,
  MessageSquare,
  Globe,
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const features = [
    {
      icon: BookOpen,
      title: 'İçerik Paylaşımı',
      description: 'Düşüncelerinizi, deneyimlerinizi ve bilgilerinizi paylaşın.',
    },
    {
      icon: Users,
      title: 'Topluluklar',
      description: 'İlgi alanlarınıza göre topluluklara katılın ve yeni insanlarla tanışın.',
    },
    {
      icon: MessageSquare,
      title: 'Etkileşim',
      description: 'Yazılara yorum yapın, beğenin ve tartışmalara katılın.',
    },
    {
      icon: Award,
      title: 'Kaliteli İçerik',
      description: 'Editörlerimiz tarafından denetlenen kaliteli içerikler.',
    },
  ];

  const stats = [
    { label: 'Aktif Kullanıcı', value: '1,234+' },
    { label: 'Paylaşılan Yazı', value: '5,678+' },
    { label: 'Topluluk', value: '50+' },
    { label: 'Günlük Ziyaretçi', value: '890+' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Hakkımızda
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Topluluk odaklı bir platform olarak, bilgi paylaşımını ve etkileşimi teşvik ediyoruz.
          </p>
        </div>

        {/* Mission Section */}
        <Card className="p-8 md:p-12 mb-12 bg-white dark:bg-gray-800 shadow-lg">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 dark:bg-orange-900/30 rounded-full mb-4">
                <Target className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                <span className="text-sm font-semibold text-orange-600 dark:text-orange-400">
                  Misyonumuz
                </span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Bilgiyi Paylaşmak, Topluluğu Güçlendirmek
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                Platformumuz, kullanıcıların bilgi paylaşabileceği, fikirlerini ifade edebileceği
                ve birbirleriyle etkileşimde bulunabileceği güvenli bir ortam sunmayı amaçlar.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Herkesin katkıda bulunabileceği, öğrenebileceği ve büyüyebileceği bir topluluk
                oluşturmak için çalışıyoruz.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="p-6 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-gray-700 dark:to-gray-800 rounded-lg text-center"
                >
                  <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Features Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
            Özelliklerimiz
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="p-6 hover:shadow-xl transition-shadow duration-300 hover:-translate-y-1"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Values Section */}
        <Card className="p-8 md:p-12 bg-white dark:bg-gray-800 shadow-lg mb-12">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 dark:bg-orange-900/30 rounded-full mb-4">
              <Heart className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              <span className="text-sm font-semibold text-orange-600 dark:text-orange-400">
                Değerlerimiz
              </span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Neye İnanıyoruz?
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Topluluk
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Herkesin katkıda bulunabileceği açık ve kapsayıcı bir topluluk.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Öğrenme
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Sürekli öğrenme ve bilgi paylaşımı kültürünü destekliyoruz.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Kalite
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Yüksek kaliteli içerik ve kullanıcı deneyimi için çalışıyoruz.
              </p>
            </div>
          </div>
        </Card>

        {/* CTA Section */}
        <Card className="p-8 md:p-12 bg-gradient-to-r from-orange-500 to-red-500 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Bize Katılın</h2>
          <p className="text-xl mb-6 opacity-90">
            Topluluğumuzun bir parçası olun ve bilgi paylaşımına katkıda bulunun.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <Button className="bg-white text-orange-600 hover:bg-gray-100">
                Hemen Kayıt Ol
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" className="border-white text-white hover:bg-white/10">
                İletişime Geç
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};

