import { useQuery } from '@tanstack/react-query';
import { Users, Calendar, FileText, TrendingUp } from 'lucide-react';
import api from '../services/api';

export default function Dashboard() {
  const { data: stats } = useQuery({
    queryKey: ['stats'],
    queryFn: async () => {
      const response = await api.get('/stats/dashboard');
      return response.data;
    },
  });

  const cards = [
    { title: 'Total Patients', value: stats?.total_patients || 0, icon: Users, color: 'bg-blue-500' },
    { title: 'Appointments', value: stats?.total_appointments || 0, icon: Calendar, color: 'bg-green-500' },
    { title: 'Today', value: stats?.today_appointments || 0, icon: TrendingUp, color: 'bg-purple-500' },
    { title: 'Records', value: 0, icon: FileText, color: 'bg-orange-500' },
  ];

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="bg-white rounded-lg shadow p-6">
              <div className={`${card.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                <Icon className="text-white" size={24} />
              </div>
              <h3 className="text-gray-500 text-sm mb-1">{card.title}</h3>
              <p className="text-3xl font-bold">{card.value}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
