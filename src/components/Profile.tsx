import { Bell, Download, Shield, FileText, Star, LogOut, ChevronRight, Crown, LayoutDashboard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const navigate = useNavigate();

  return (
    <div className="p-4 pt-8 pb-24">
      <div className="flex flex-col items-center mb-8">
        <div className="relative">
          <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="w-24 h-24 rounded-full border-2 border-red-600 object-cover" />
          <button className="absolute bottom-0 right-0 bg-red-600 w-8 h-8 rounded-full flex items-center justify-center border-2 border-neutral-950 hover:bg-red-700 transition">
            <span className="text-white text-lg leading-none mb-1">+</span>
          </button>
        </div>
        <h2 className="text-2xl font-bold mt-4">Anderson Cooper</h2>
        <p className="text-neutral-500 text-sm mt-1">anderson@example.com</p>
      </div>

      <div className="bg-gradient-to-r from-red-900/40 to-red-600/20 border border-red-900/50 rounded-2xl p-5 mb-8 flex items-center justify-between cursor-pointer hover:from-red-900/50 hover:to-red-600/30 transition group">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-red-600/20 rounded-full flex items-center justify-center text-red-500 group-hover:scale-110 transition-transform">
            <Crown size={24} />
          </div>
          <div>
            <h3 className="font-semibold text-red-500 text-lg">Become a PRO</h3>
            <p className="text-sm text-neutral-400">Unlock all premium features</p>
          </div>
        </div>
        <ChevronRight size={24} className="text-red-500" />
      </div>

      <div className="space-y-2">
        {/* Admin Panel Link for Testing */}
        <ProfileMenuItem 
          icon={LayoutDashboard} 
          label="Admin Panel (Test)" 
          textClass="text-blue-400"
          onClick={() => navigate('/admin')}
        />
        
        <ProfileMenuItem icon={Bell} label="Notifications" />
        <ProfileMenuItem icon={Download} label="Downloads" />
        <ProfileMenuItem icon={Shield} label="Privacy Policy" />
        <ProfileMenuItem icon={FileText} label="Terms & Conditions" />
        <ProfileMenuItem icon={Star} label="Rate this app" />
        <ProfileMenuItem icon={LogOut} label="Log out" textClass="text-red-500" />
      </div>
    </div>
  );
}

function ProfileMenuItem({ icon: Icon, label, textClass = "text-neutral-200", onClick }: { icon: any, label: string, textClass?: string, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="w-full flex items-center justify-between p-4 bg-neutral-900/30 hover:bg-neutral-900/80 rounded-xl transition border border-transparent hover:border-neutral-800"
    >
      <div className="flex items-center space-x-4">
        <Icon size={22} className={textClass === 'text-red-500' ? 'text-red-500' : textClass === 'text-blue-400' ? 'text-blue-400' : 'text-neutral-400'} />
        <span className={`font-medium ${textClass}`}>{label}</span>
      </div>
      <ChevronRight size={20} className="text-neutral-600" />
    </button>
  );
}
