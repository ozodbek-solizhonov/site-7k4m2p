import React from 'react';
import { Award, Mail, MapPin, Phone } from 'lucide-react';

interface CustomersPageProps {
  searchQuery?: string;
}

const CUSTOMERS = [
  {
    id: 1,
    name: 'Ali Valiyev',
    email: 'ali.valiyev@mail.uz',
    phone: '+998 90 123 45 67',
    location: 'Tashkent, Yunusabad',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
    orders: 14,
    totalSpent: 342.5,
    tier: 'VIP'
  },
  {
    id: 2,
    name: 'Malika Karimova',
    email: 'malika.k@mail.uz',
    phone: '+998 91 234 56 78',
    location: 'Tashkent, Mirzo Ulugbek',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
    orders: 9,
    totalSpent: 215.0,
    tier: 'Regular'
  },
  {
    id: 3,
    name: 'Jasur Toshmatov',
    email: 'jasur.t@mail.uz',
    phone: '+998 93 345 67 89',
    location: 'Tashkent, Chilonzor',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80',
    orders: 21,
    totalSpent: 518.75,
    tier: 'VIP'
  },
  {
    id: 4,
    name: 'Dilnoza Saidova',
    email: 'dilnoza.s@mail.uz',
    phone: '+998 94 456 78 90',
    location: 'Tashkent, Yakkasaray',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80',
    orders: 4,
    totalSpent: 86.0,
    tier: 'New'
  },
  {
    id: 5,
    name: 'Sardorbek Alimov',
    email: 'sardor.a@mail.uz',
    phone: '+998 90 567 89 01',
    location: 'Tashkent, Shaykhontohur',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80',
    orders: 11,
    totalSpent: 274.2,
    tier: 'Regular'
  },
  {
    id: 6,
    name: 'Nigora Rustamova',
    email: 'nigora.r@mail.uz',
    phone: '+998 97 678 90 12',
    location: 'Tashkent, Sergeli',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80',
    orders: 16,
    totalSpent: 398.0,
    tier: 'VIP'
  },
  {
    id: 7,
    name: 'Bekzod Tursunov',
    email: 'bekzod.t@mail.uz',
    phone: '+998 99 789 01 23',
    location: 'Tashkent, Almazar',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&q=80',
    orders: 7,
    totalSpent: 164.5,
    tier: 'Regular'
  },
  {
    id: 8,
    name: 'Kamola Azizova',
    email: 'kamola.a@mail.uz',
    phone: '+998 93 890 12 34',
    location: 'Tashkent, Mirabad',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80',
    orders: 19,
    totalSpent: 462.1,
    tier: 'VIP'
  },
  {
    id: 9,
    name: 'Otabek Mirzayev',
    email: 'otabek.m@mail.uz',
    phone: '+998 90 901 23 45',
    location: 'Tashkent, Yashnobod',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&q=80',
    orders: 3,
    totalSpent: 62.0,
    tier: 'New'
  },
  {
    id: 10,
    name: 'Zarina Umarova',
    email: 'zarina.u@mail.uz',
    phone: '+998 91 012 34 56',
    location: 'Tashkent, Bektemir',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&q=80',
    orders: 12,
    totalSpent: 289.4,
    tier: 'Regular'
  }
];

export const CustomersPage: React.FC<CustomersPageProps> = ({ searchQuery = '' }) => {
  const filtered = CUSTOMERS.filter((c) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return c.name.toLowerCase().includes(q) || c.location.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h2 className="text-2xl font-bold text-sedap-dark">Customers</h2>
        <p className="text-sm text-slate-500">Active restaurant guests ({filtered.length} customers)</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((c) => (
          <div
            key={c.id}
            className="bg-white/75 backdrop-blur-md rounded-2xl p-6 border border-white/50 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <img
                  src={c.avatar}
                  alt={c.name}
                  className="w-12 h-12 rounded-full object-cover border border-slate-200 shrink-0"
                />
                <div>
                  <h3 className="font-bold text-sedap-dark">{c.name}</h3>
                  <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                    <Mail className="w-3 h-3" /> {c.email}
                  </p>
                </div>
              </div>
              <span
                className={`px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${
                  c.tier === 'VIP'
                    ? 'bg-amber-50 text-amber-600'
                    : c.tier === 'Regular'
                    ? 'bg-sedap-greenLight text-sedap-green'
                    : 'bg-blue-50 text-blue-600'
                }`}
              >
                <Award className="w-3 h-3" />
                {c.tier}
              </span>
            </div>

            <div className="space-y-1.5 mb-4 text-xs text-slate-500">
              <p className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                {c.phone}
              </p>
              <p className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                {c.location}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100">
              <div>
                <p className="text-xs text-slate-400">Total Orders</p>
                <p className="text-lg font-extrabold text-sedap-dark">{c.orders}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Total Spent</p>
                <p className="text-lg font-extrabold text-sedap-green">${c.totalSpent.toFixed(2)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
