"use client"

import type React from "react"

import { Share2, Music, Users, Globe, TrendingUp, MapPin, Zap } from "lucide-react"

interface WrappedCard {
  id: number
  title: string
  gradient: string
  icon: React.ReactNode
  content: React.ReactNode
}

function IPhoneFrame({ card }: { card: WrappedCard }) {
  return (
    <div className="flex-shrink-0 w-96 h-full">
      {/* iPhone Bezel */}
      <div className="bg-gray-900 rounded-3xl p-2 h-full shadow-2xl border-8 border-gray-900">
        {/* Screen */}
        <div className="relative w-full h-full rounded-3xl overflow-hidden bg-black">
          {/* Status Bar */}
          <div className="absolute top-0 left-0 right-0 h-6 bg-black flex items-center justify-between px-6 text-white text-xs z-20">
            <span>9:41</span>
            <div className="flex gap-1">
              <span>📶</span>
              <span>📡</span>
              <span>🔋</span>
            </div>
          </div>

          {/* Main Content */}
          <div className={`w-full h-full pt-8 pb-20 px-6 flex flex-col justify-between ${card.gradient}`}>
            {/* Spotify Logo */}
            <div className="text-white text-2xl font-bold">Spotify</div>

            {/* Card Content */}
            <div className="flex-1 flex flex-col items-center justify-center text-white text-center space-y-4">
              {card.content}
            </div>

            {/* Share Button */}
            <div className="flex justify-center pb-4">
              <button className="bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all hover:scale-105 rounded-full p-3 border border-white/20">
                <Share2 className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          {/* Bottom Navigation */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black to-black/50 flex items-center justify-around text-gray-400 text-xs">
            <div className="flex flex-col items-center">🏠</div>
            <div className="flex flex-col items-center">🔍</div>
            <div className="flex flex-col items-center">📊</div>
            <div className="flex flex-col items-center">👤</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function WrappedWorlds() {
  const cards: WrappedCard[] = [
    {
      id: 1,
      title: "Your Listening Story",
      gradient: "bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500",
      icon: <Music className="w-12 h-12" />,
      content: (
        <>
          <div>
            <h1 className="text-5xl font-bold mb-2">Your Listening</h1>
            <h2 className="text-5xl font-bold">Story</h2>
          </div>
          <div className="w-full mt-8 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span>Top Song</span>
              <span>1,200 plays</span>
            </div>
            <div className="h-1 bg-white/20 rounded-full" style={{ width: "85%" }} />
            <div className="flex items-center justify-between text-sm">
              <span>Genres</span>
              <span>8 unique</span>
            </div>
            <div className="h-1 bg-white/20 rounded-full" style={{ width: "70%" }} />
          </div>
        </>
      ),
    },
    {
      id: 2,
      title: "Genre Journey",
      gradient: "bg-gradient-to-br from-orange-500 via-pink-500 to-purple-600",
      icon: <TrendingUp className="w-12 h-12" />,
      content: (
        <>
          <h1 className="text-4xl font-bold mb-6">Genre Journey</h1>
          <div className="w-full space-y-2">
            {["Pop", "Hip-Hop", "Rock", "Electronic", "Indie"].map((genre, i) => (
              <div key={genre} className="flex items-center gap-3">
                <div className="h-10 bg-white/30 rounded" style={{ width: `${(i + 1) * 20}%` }} />
                <span className="text-sm">{genre}</span>
              </div>
            ))}
          </div>
          <div className="text-xs text-white/70 mt-4">Based on listening trends</div>
        </>
      ),
    },
    {
      id: 3,
      title: "Artist Connections",
      gradient: "bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600",
      icon: <Users className="w-12 h-12" />,
      content: (
        <>
          <h1 className="text-4xl font-bold mb-6">Artist Connections</h1>
          <div className="w-24 h-24 mx-auto relative">
            {/* Circular network visualization */}
            <div className="absolute inset-0 rounded-full border-2 border-white/40" />
            <div className="absolute inset-2 rounded-full border-2 border-white/30" />
            <div className="absolute inset-4 rounded-full border-2 border-white/20" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full" />
            </div>
          </div>
          <div className="text-sm mt-4">Connected via shared genres</div>
          <div className="text-2xl font-bold">6.75</div>
        </>
      ),
    },
    {
      id: 4,
      title: "Where Your Music Travelled",
      gradient: "bg-gradient-to-br from-green-400 via-teal-500 to-blue-600",
      icon: <Globe className="w-12 h-12" />,
      content: (
        <>
          <h1 className="text-4xl font-bold mb-4">Where Your Music</h1>
          <h2 className="text-4xl font-bold mb-6">Travelled</h2>
          <div className="w-full h-20 bg-white/10 rounded-lg mb-4 flex items-center justify-center border border-white/20">
            <span className="text-lg">🌍 142 Countries</span>
          </div>
          <div className="text-sm">Total distance traveled</div>
          <div className="text-3xl font-bold">3,400 km</div>
        </>
      ),
    },
    {
      id: 5,
      title: "Why You Heard This",
      gradient: "bg-gradient-to-br from-red-500 via-orange-500 to-yellow-500",
      icon: <Zap className="w-12 h-12" />,
      content: (
        <>
          <h1 className="text-4xl font-bold mb-6">Why You Heard This</h1>
          <div className="w-32 h-32 mx-auto relative">
            {/* Pie chart visualization */}
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <circle cx="50" cy="50" r="40" fill="#ef4444" />
              <circle cx="50" cy="50" r="30" fill="#f97316" />
              <circle cx="50" cy="50" r="20" fill="#eab308" />
            </svg>
          </div>
          <div className="text-xs mt-4 space-y-1">
            <div>🎵 Recommendations: 40%</div>
            <div>👥 Friends: 30%</div>
          </div>
        </>
      ),
    },
    {
      id: 6,
      title: "Regional Highlights",
      gradient: "bg-gradient-to-br from-purple-600 via-pink-500 to-red-500",
      icon: <MapPin className="w-12 h-12" />,
      content: (
        <>
          <h1 className="text-4xl font-bold mb-6">Regional Highlights</h1>
          <div className="w-32 h-32 mx-auto relative flex items-center justify-center">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="none" stroke="white" strokeWidth="2" opacity="0.3" />
              <circle cx="50" cy="50" r="35" fill="none" stroke="white" strokeWidth="3" opacity="0.7" />
            </svg>
            <div className="absolute text-3xl font-bold">3.98</div>
          </div>
          <div className="text-sm mt-4">Manchester Grime</div>
          <div className="text-lg">45% of listening</div>
        </>
      ),
    },
    {
      id: 7,
      title: "Rising Independent Artists",
      gradient: "bg-gradient-to-br from-purple-500 via-pink-500 to-purple-700",
      icon: <TrendingUp className="w-12 h-12" />,
      content: (
        <>
          <h1 className="text-3xl font-bold mb-6">Rising Independent Artists</h1>
          <div className="w-full h-24 relative">
            <svg viewBox="0 0 200 100" className="w-full h-full" preserveAspectRatio="none">
              <polyline points="0,80 40,60 80,40 120,30 160,20 200,10" fill="none" stroke="white" strokeWidth="2" />
              {[0, 40, 80, 120, 160, 200].map((x) => (
                <circle key={x} cx={x} cy={100 - (x / 200) * 80} r="3" fill="white" />
              ))}
            </svg>
          </div>
          <div className="text-sm mt-2">↑ +5.15 streams this month</div>
        </>
      ),
    },
    {
      id: 8,
      title: "Your Listening Community",
      gradient: "bg-gradient-to-br from-blue-500 via-cyan-500 to-green-500",
      icon: <Users className="w-12 h-12" />,
      content: (
        <>
          <h1 className="text-4xl font-bold mb-6">Your Listening Community</h1>
          <div className="flex justify-center gap-2 mb-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="w-10 h-10 rounded-full bg-white/30 border-2 border-white flex items-center justify-center text-xs font-bold"
              >
                👤
              </div>
            ))}
          </div>
          <div className="text-sm">Shared with 50 locals</div>
          <div className="text-lg font-semibold">127 friends listening</div>
        </>
      ),
    },
  ]

  return (
    <main className="min-h-screen bg-white dark:bg-gray-950 overflow-hidden">
      {/* Title Section */}
      <div className="w-full py-12 px-6 text-center border-b border-gray-200 dark:border-gray-800">
        <h1 className="text-4xl md:text-5xl font-bold mb-2 text-gray-900 dark:text-white">Wrapped Worlds</h1>
        <p className="text-gray-600 dark:text-gray-400">Your Sound, Shared</p>
      </div>

      {/* iPhone Frames Container */}
      <div className="w-full overflow-x-auto py-8 px-4">
        <div className="flex gap-8 mx-auto w-max">
          {cards.map((card) => (
            <div key={card.id}>
              <IPhoneFrame card={card} />
              <p className="text-center mt-4 text-sm font-semibold text-gray-700 dark:text-gray-300 text-balance">
                {card.title}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Stack View */}
      <div className="md:hidden w-full px-4 pb-12 space-y-8">
        <div className="text-center text-sm text-gray-500 dark:text-gray-400">
          Scroll the frames above on desktop • Stack view below on mobile
        </div>
      </div>
    </main>
  )
}
