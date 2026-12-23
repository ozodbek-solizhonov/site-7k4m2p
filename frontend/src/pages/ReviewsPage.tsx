import React from 'react';
import { Star } from 'lucide-react';

const REVIEWS = [
  {
    id: 1,
    customer: 'Ali Valiyev',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80',
    dish: 'Spicy Mozzarella Pizza',
    dishImage: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=150&q=80',
    rating: 5,
    comment: 'Super crispy crust and fast delivery! Best pizza in town.',
    date: '2 hours ago'
  },
  {
    id: 2,
    customer: 'Malika Karimova',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&q=80',
    dish: 'Truffle Pasta Alfredo',
    dishImage: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=150&q=80',
    rating: 5,
    comment: 'Creamy, rich flavor and still hot when it arrived.',
    date: '5 hours ago'
  },
  {
    id: 3,
    customer: 'Jasur Toshmatov',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80',
    dish: 'Grilled Salmon Bowl',
    dishImage: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=150&q=80',
    rating: 4,
    comment: 'Very fresh salmon and balanced dressing. Will order again!',
    date: 'Yesterday'
  },
  {
    id: 4,
    customer: 'Dilnoza Saidova',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=80',
    dish: 'Classic Beef Burger',
    dishImage: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=150&q=80',
    rating: 4,
    comment: 'Juicy patty and soft bun. Fries could be a bit warmer.',
    date: '2 days ago'
  },
  {
    id: 5,
    customer: 'Sardorbek Alimov',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&q=80',
    dish: 'Ribeye Steak & Fries',
    dishImage: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=150&q=80',
    rating: 5,
    comment: 'Cooked to perfection! Medium rare just as requested.',
    date: '2 days ago'
  },
  {
    id: 6,
    customer: 'Nigora Rustamova',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&q=80',
    dish: 'Caesar Salad',
    dishImage: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=150&q=80',
    rating: 5,
    comment: 'Crisp romaine, generous parmesan, and delicious homemade dressing.',
    date: '3 days ago'
  },
  {
    id: 7,
    customer: 'Bekzod Tursunov',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&q=80',
    dish: 'Pepperoni Supreme',
    dishImage: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=150&q=80',
    rating: 5,
    comment: 'Loaded with pepperoni and melted cheese. My weekend favorite!',
    date: '4 days ago'
  },
  {
    id: 8,
    customer: 'Kamola Azizova',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&q=80',
    dish: 'Iced Caramel Latte',
    dishImage: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=150&q=80',
    rating: 5,
    comment: 'Perfect balance of espresso and sweet caramel.',
    date: '5 days ago'
  },
  {
    id: 9,
    customer: 'Otabek Mirzayev',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&q=80',
    dish: 'Crispy Chicken Burger',
    dishImage: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=150&q=80',
    rating: 4,
    comment: 'Very crunchy chicken fillet and fresh lettuce.',
    date: '6 days ago'
  },
  {
    id: 10,
    customer: 'Zarina Umarova',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&q=80',
    dish: 'Berry Smoothie',
    dishImage: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=150&q=80',
    rating: 5,
    comment: 'Refreshing and natural taste, not overly sweet!',
    date: '1 week ago'
  }
];

export const ReviewsPage: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h2 className="text-2xl font-bold text-sedap-dark">Customer Reviews</h2>
        <p className="text-sm text-slate-500">Latest feedback and dish ratings ({REVIEWS.length} reviews)</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {REVIEWS.map((rev) => (
          <div
            key={rev.id}
            className="bg-white/75 backdrop-blur-md rounded-2xl p-6 border border-white/50 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <img
                  src={rev.avatar}
                  alt={rev.customer}
                  className="w-10 h-10 rounded-full object-cover border border-slate-200"
                />
                <div>
                  <h3 className="font-bold text-sedap-dark text-sm">{rev.customer}</h3>
                  <p className="text-xs text-slate-400">{rev.date}</p>
                </div>
              </div>

              <div className="flex items-center gap-1 bg-amber-50 px-2.5 py-1 rounded-full">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span className="text-xs font-bold text-amber-600">{rev.rating}.0</span>
              </div>
            </div>

            <p className="text-sm text-slate-600 mb-4">“{rev.comment}”</p>
            <div className="flex items-center gap-2.5 pt-3 border-t border-slate-100">
              <img
                src={rev.dishImage}
                alt={rev.dish}
                className="w-8 h-8 rounded-lg object-cover"
              />
              <span className="text-xs font-semibold text-slate-500">{rev.dish}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
