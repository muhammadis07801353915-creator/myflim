import { useState, useEffect } from 'react';
import { ChevronDown, CheckCircle2, ArrowLeft, Search, X } from 'lucide-react';
import { liveCategories, banners } from '../data/mockData';
import { supabase } from '../lib/supabase';

export default function LiveTV() {
  const [channels, setChannels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [viewAllCategory, setViewAllCategory] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchChannels = async () => {
      const { data, error } = await supabase
        .from('channels')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (data) {
        setChannels(data);
      }
      setLoading(false);
    };

    fetchChannels();
  }, []);

  // Group channels by category
  const channelsByCategory = channels.reduce((acc, channel) => {
    if (!acc[channel.category]) {
      acc[channel.category] = [];
    }
    acc[channel.category].push(channel);
    return acc;
  }, {} as Record<string, any[]>);

  const categoriesToRender = selectedCategory === 'All' 
    ? Object.keys(channelsByCategory) 
    : [selectedCategory];

  const searchResults = searchQuery.trim()
    ? channels.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  if (loading) {
    return (
      <div className="bg-[#1A1D24] min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
      </div>
    );
  }

  if (viewAllCategory) {
    const categoryChannels = channelsByCategory[viewAllCategory] || [];
    return (
      <div className="bg-[#1A1D24] min-h-screen text-white pb-24 font-sans">
        {/* Header for View All */}
        <div className="flex items-center px-4 py-4 bg-[#22252D] sticky top-0 z-40 shadow-md">
          <button 
            onClick={() => setViewAllCategory(null)}
            className="mr-4 hover:text-red-400 transition"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-bold">{viewAllCategory} Channels</h1>
        </div>
        
        {/* Grid of all channels in category */}
        <div className="p-4">
          <div className="grid grid-cols-3 gap-3">
            {categoryChannels.map(channel => (
              <div 
                key={channel.id} 
                className="bg-[#2A2D34] border border-neutral-700/50 rounded-xl aspect-[4/3] flex items-center justify-center p-3 cursor-pointer hover:bg-[#333740] hover:border-neutral-500 transition group"
              >
                {channel.image ? (
                  <img 
                    src={channel.image} 
                    alt={channel.name} 
                    className="max-w-full max-h-full object-contain opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all"
                  />
                ) : (
                  <span className="text-xs text-center text-neutral-400 font-medium">{channel.name}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#1A1D24] min-h-screen text-white pb-24 font-sans">
      {/* Header */}
      {isSearchOpen ? (
        <div className="flex items-center w-full px-4 py-3 bg-[#22252D] sticky top-0 z-40 shadow-md space-x-3">
          <Search size={20} className="text-neutral-400" />
          <input 
            type="text" 
            autoFocus
            placeholder="Search channels..." 
            className="flex-1 bg-transparent text-white outline-none"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button onClick={() => { setIsSearchOpen(false); setSearchQuery(''); }}>
            <X size={20} className="text-neutral-400 hover:text-white" />
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between px-4 py-3 bg-[#22252D] sticky top-0 z-40 shadow-md">
          <div className="flex-1 flex justify-start">
            <button 
              onClick={() => setIsCategoryModalOpen(true)}
              className="flex items-center space-x-1 text-sm font-medium hover:text-red-400 transition"
            >
              <ChevronDown size={16} />
              <span>Category</span>
            </button>
          </div>
          
          <div className="flex shrink-0 justify-center items-center">
            <img 
              src="https://i.ibb.co/bMPPbYR2/with-text-wight-1.png" 
              alt="Logo" 
              className="h-6 object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
                (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
              }}
            />
            <div className="hidden text-2xl font-bold italic tracking-tighter">
              <span className="text-red-500">my</span>TV+
            </div>
          </div>

          <div className="flex-1 flex justify-end">
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center space-x-1 text-sm font-medium hover:text-red-400 transition"
            >
              <Search size={20} />
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      {searchQuery.trim() ? (
        <div className="p-4">
          <h2 className="text-lg font-bold mb-4">Search Results</h2>
          {searchResults.length > 0 ? (
            <div className="grid grid-cols-3 gap-3">
              {searchResults.map(channel => (
                <div 
                  key={channel.id} 
                  className="bg-[#2A2D34] border border-neutral-700/50 rounded-xl aspect-[4/3] flex items-center justify-center p-3 cursor-pointer hover:bg-[#333740] hover:border-neutral-500 transition group"
                >
                  {channel.image ? (
                    <img 
                      src={channel.image} 
                      alt={channel.name} 
                      className="max-w-full max-h-full object-contain opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all"
                    />
                  ) : (
                    <span className="text-xs text-center text-neutral-400 font-medium">{channel.name}</span>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-neutral-500 py-10">
              No channels found for "{searchQuery}"
            </div>
          )}
        </div>
      ) : (
        <>
          {/* Main Banner */}
          <div className="w-full bg-white">
            <img 
              src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=800&h=400" 
              alt="Main Banner" 
              className="w-full h-48 object-cover"
            />
          </div>

          <div className="p-4 space-y-6">
        {categoriesToRender.length === 0 ? (
          <div className="text-center text-neutral-500 py-10">
            No channels available
          </div>
        ) : categoriesToRender.map((category, index) => {
          const categoryChannels = channelsByCategory[category] || [];
          if (categoryChannels.length === 0) return null;

          return (
            <div key={category} className="space-y-3">
              {/* Category Header */}
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-bold">{category}</h2>
                <button 
                  onClick={() => setViewAllCategory(category)}
                  className="text-red-500 text-sm hover:text-red-400 transition"
                >
                  + View all
                </button>
              </div>

              {/* Channel Grid */}
              <div className="grid grid-cols-3 gap-3">
                {categoryChannels.map(channel => (
                  <div 
                    key={channel.id} 
                    className="bg-[#2A2D34] border border-neutral-700/50 rounded-xl aspect-[4/3] flex items-center justify-center p-3 cursor-pointer hover:bg-[#333740] hover:border-neutral-500 transition group"
                  >
                    {channel.image ? (
                      <img 
                        src={channel.image} 
                        alt={channel.name} 
                        className="max-w-full max-h-full object-contain opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all"
                      />
                    ) : (
                      <span className="text-xs text-center text-neutral-400 font-medium">{channel.name}</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Interspersed Banners */}
              {index < categoriesToRender.length - 1 && banners[index % banners.length] && (
                <div className="pt-4 pb-2">
                  <img 
                    src={banners[index % banners.length].image} 
                    alt="Promo Banner" 
                    className="w-full h-20 object-cover rounded-lg"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
        </>
      )}

      {/* Category Modal */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-[#22252D] w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
            <div className="p-4 border-b border-neutral-800">
              <h3 className="text-lg font-semibold">Category</h3>
            </div>
            <div className="overflow-y-auto p-2">
              {liveCategories.map(category => (
                <button
                  key={category}
                  onClick={() => {
                    setSelectedCategory(category);
                    setIsCategoryModalOpen(false);
                  }}
                  className="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-[#2A2D34] transition text-left"
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedCategory === category ? 'border-red-500' : 'border-neutral-500'}`}>
                    {selectedCategory === category && <div className="w-2.5 h-2.5 bg-red-500 rounded-full" />}
                  </div>
                  <span className={selectedCategory === category ? 'text-white font-medium' : 'text-neutral-400'}>
                    {category}
                  </span>
                </button>
              ))}
            </div>
            <div className="p-4 border-t border-neutral-800">
              <button 
                onClick={() => setIsCategoryModalOpen(false)}
                className="w-full py-3 bg-neutral-800 hover:bg-neutral-700 rounded-xl font-medium transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
