import { ArrowLeft, Share2, BookmarkPlus, Play, Star, Download, MonitorPlay } from 'lucide-react';

export default function Detail({ item, onBack }: { item: any, onBack: () => void }) {
  return (
    <div className="bg-neutral-950 min-h-screen text-white pb-24">
      {/* Header / Backdrop */}
      <div className="relative h-80 w-full">
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent z-10" />
        <img src={item.backdrop} alt={item.title} className="w-full h-full object-cover opacity-70" />
        
        <div className="absolute top-0 left-0 w-full p-4 pt-6 z-20 flex justify-between items-center">
          <button onClick={onBack} className="w-10 h-10 bg-black/40 hover:bg-black/60 rounded-full flex items-center justify-center backdrop-blur-md transition">
            <ArrowLeft size={20} />
          </button>
          <div className="flex space-x-3">
            <button className="w-10 h-10 bg-black/40 hover:bg-black/60 rounded-full flex items-center justify-center backdrop-blur-md transition">
              <BookmarkPlus size={20} />
            </button>
            <button className="w-10 h-10 bg-black/40 hover:bg-black/60 rounded-full flex items-center justify-center backdrop-blur-md transition">
              <Share2 size={20} />
            </button>
          </div>
        </div>

        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <button className="w-16 h-16 bg-red-600/90 hover:bg-red-600 rounded-full flex items-center justify-center pl-1 backdrop-blur-sm shadow-[0_0_30px_rgba(220,38,38,0.5)] transition hover:scale-105">
            <Play size={28} className="fill-white" />
          </button>
        </div>
      </div>

      {/* Content Info */}
      <div className="px-5 -mt-8 relative z-30">
        <h1 className="text-3xl font-bold mb-3">{item.title}</h1>
        <div className="flex items-center space-x-4 text-sm text-neutral-400 mb-6">
          <span className="flex items-center text-yellow-500 font-medium"><Star size={16} className="mr-1 fill-current" /> {item.rating}</span>
          <span>{item.year}</span>
          <span>{item.genre}</span>
        </div>

        <button className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl flex items-center justify-center font-semibold transition mb-8 shadow-lg shadow-red-600/20">
          <Play size={20} className="mr-2 fill-current" /> Watch Now
        </button>

        <div className="flex justify-around border-y border-neutral-800/60 py-5 mb-8">
          <button className="flex flex-col items-center text-neutral-400 hover:text-white transition group">
            <div className="w-12 h-12 rounded-full bg-neutral-900 group-hover:bg-neutral-800 flex items-center justify-center mb-2 transition">
              <Download size={20} />
            </div>
            <span className="text-xs font-medium">Download</span>
          </button>
          <button className="flex flex-col items-center text-neutral-400 hover:text-white transition group">
            <div className="w-12 h-12 rounded-full bg-neutral-900 group-hover:bg-neutral-800 flex items-center justify-center mb-2 transition">
              <MonitorPlay size={20} />
            </div>
            <span className="text-xs font-medium">Trailer</span>
          </button>
          <button className="flex flex-col items-center text-neutral-400 hover:text-white transition group">
            <div className="w-12 h-12 rounded-full bg-neutral-900 group-hover:bg-neutral-800 flex items-center justify-center mb-2 transition">
              <Share2 size={20} />
            </div>
            <span className="text-xs font-medium">Share</span>
          </button>
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-3">Story Line</h3>
          <p className="text-neutral-400 text-sm leading-relaxed">
            {item.description}
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">Star cast</h3>
          <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide -mx-5 px-5">
            {[1,2,3,4].map(i => (
              <div key={i} className="flex items-center space-x-3 bg-neutral-900/50 pr-5 p-2 rounded-full border border-neutral-800/50 flex-none">
                <img src={`https://i.pravatar.cc/150?img=${i+10}`} alt="Actor" className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-medium">Actor Name</p>
                  <p className="text-xs text-neutral-500">Character</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
