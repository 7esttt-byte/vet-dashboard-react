import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Home, Users, Calendar } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-blue-600">Vet Dashboard</h1>
        </div>
        <nav className="mt-6">
          <Link to="/" className="flex items-center px-6 py-3 text-gray-700 hover:bg-blue-50">
            <Home size={20} className="mr-3" />
            Dashboard
          </Link>
          <Link to="/patients" className="flex items-center px-6 py-3 text-gray-700 hover:bg-blue-50">
            <Users size={20} className="mr-3" />
            Patients
          </Link>
          <Link to="/appointments" className="flex items-center px-6 py-3 text-gray-700 hover:bg-blue-50">
            <Calendar size={20} className="mr-3" />
            Appointments
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
