/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Volume2, VolumeX, AlertTriangle, CheckCircle, ExternalLink, Sparkles, X } from 'lucide-react';
import { AdConfig } from '../types';

interface AdSimulatorProps {
  onAdComplete: (rewardPKR: number, rewardUSD: number, ownerProfitUSD: number, adTitle: string) => void;
  onClose: () => void;
}

const AVAILABLE_ADS: AdConfig[] = [
  {
    id: 'ad_jazz_01',
    title: 'Jazz Super 4G - Internet of Pakistan',
    brand: 'Jazz Mobile',
    duration: 8,
    rewardPKR: 45,
    rewardUSD: 0.16,
    ownerProfitUSD: 0.40,
    adSenseType: 'Video Ad',
    bannerColor: 'from-[#FF3D00] to-[#FFD600]',
  },
  {
    id: 'ad_coke_02',
    title: 'Coke Studio Pakistan - Blockbuster Season',
    brand: 'Coca-Cola',
    duration: 10,
    rewardPKR: 60,
    rewardUSD: 0.21,
    ownerProfitUSD: 0.55,
    adSenseType: 'Video Ad',
    bannerColor: 'from-[#D32F2F] to-[#B71C1C]',
  },
  {
    id: 'ad_foodpanda_03',
    title: 'Foodpanda - Free Delivery Across Lahore & Karachi',
    brand: 'Foodpanda',
    duration: 7,
    rewardPKR: 35,
    rewardUSD: 0.12,
    ownerProfitUSD: 0.30,
    adSenseType: 'Video Ad',
    bannerColor: 'from-[#EC407A] to-[#D81B60]',
  },
  {
    id: 'ad_telenor_04',
    title: 'Telenor EasyCard - Connect with Pakistan',
    brand: 'Telenor Wallet',
    duration: 6,
    rewardPKR: 30,
    rewardUSD: 0.11,
    ownerProfitUSD: 0.28,
    adSenseType: 'Banner Ad',
    bannerColor: 'from-[#0288D1] to-[#01579B]',
  },
  {
    id: 'ad_knorr_05',
    title: 'Knorr Soupy Noodles - Simmer & Taste',
    brand: 'Knorr',
    duration: 9,
    rewardPKR: 50,
    rewardUSD: 0.18,
    ownerProfitUSD: 0.45,
    adSenseType: 'Interstitial Ad',
    bannerColor: 'from-[#4CAF50] to-[#2E7D32]',
  }
];

export default function AdSimulator({ onAdComplete, onClose }: AdSimulatorProps) {
  const [selectedAd, setSelectedAd] = useState<AdConfig>(
    AVAILABLE_ADS[Math.floor(Math.random() * AVAILABLE_ADS.length)]
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(selectedAd.duration);
  const [isMuted, setIsMuted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [adClickProfitSimulated, setAdClickProfitSimulated] = useState(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const startAd = () => {
    setIsPlaying(true);
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          setIsFinished(true);
          setIsPlaying(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleClaimReward = () => {
    // Determine simulated developer extra profit if user clicked the ad (clicking the banner boosts owner profit by +$0.50)
    const extraProfit = adClickProfitSimulated ? 0.35 : 0;
    onAdComplete(
      selectedAd.rewardPKR,
      selectedAd.rewardUSD,
      selectedAd.ownerProfitUSD + extraProfit,
      selectedAd.title
    );
  };

  const simulateAdClick = () => {
    if (!adClickProfitSimulated && isPlaying) {
      setAdClickProfitSimulated(true);
      // Open mock advertiser page in a new window or show custom banner click confirmation
      // We will show a funny message in the player or boost payout
    }
  };

  return (
    <div id="ad-simulator-overlay" className="fixed inset-0 bg-[#020202]/95 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div 
        id="ad-simulator-container" 
        className="w-full max-w-xl bg-[#0F0F0F] brutal-border flex flex-col overflow-hidden relative"
      >
        {/* Banner header resembling authentic adsense element */}
        <div className="bg-[#1C1C1E] border-b-2 border-[#2C2C2E] px-4 py-2 flex justify-between items-center text-[10px] uppercase font-bold tracking-widest text-zinc-400">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
            <span>Google AdSense Partner Network</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-[#2C2C2E] px-2 py-0.5 rounded text-zinc-300">ID: ca-pub-9482103</span>
            <button 
              id="close-ad-simulator-btn"
              onClick={onClose} 
              className="text-zinc-500 hover:text-white transition-colors cursor-pointer"
              disabled={isPlaying && timeLeft > 0}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Ad Video Terminal Screen */}
        <div className="relative aspect-video bg-black flex flex-col justify-between p-6 overflow-hidden border-b-4 border-[#1A1A1A]">
          {/* Decorative scanner line */}
          <div className="absolute inset-x-0 h-px bg-white/5 top-0 pointer-events-none animate-bounce" />

          {/* Ad Background Gradient Visualizer */}
          <div className={`absolute inset-0 bg-gradient-to-br ${selectedAd.bannerColor} opacity-20 pointer-events-none`} />

          {/* Active Sim State */}
          {!isPlaying && !isFinished ? (
            <div className="flex-1 flex flex-col justify-center items-center text-center gap-4 z-10">
              <div className="w-16 h-16 rounded-full bg-white/10 hover:bg-white/15 border-2 border-dashed border-zinc-700 flex items-center justify-center cursor-pointer transition-all active:scale-95" onClick={startAd}>
                <Play className="w-8 h-8 text-white fill-white ml-1" />
              </div>
              <div className="max-w-sm">
                <span className="micro-label block text-amber-500 mb-1">{selectedAd.adSenseType} Ready</span>
                <h3 className="text-xl font-bold tracking-tight uppercase leading-none mb-2">{selectedAd.title}</h3>
                <p className="text-xs text-zinc-500 font-mono">ESTIMATED REWARD: <span className="text-white font-bold">PKR {selectedAd.rewardPKR}</span> (~${selectedAd.rewardUSD.toFixed(2)})</p>
              </div>
            </div>
          ) : isPlaying ? (
            <div className="flex-1 flex flex-col justify-between z-10">
              {/* Top Row: Brand & Countdown */}
              <div className="flex justify-between items-start">
                <div className="bg-black/80 px-3 py-1.5 border border-zinc-800 rounded">
                  <span className="text-[10px] font-mono text-zinc-400 block uppercase">Sponsor</span>
                  <span className="text-sm font-bold tracking-tight text-white">{selectedAd.brand}</span>
                </div>
                <div className="bg-[#FF3D00] text-black px-4 py-2 border-2 border-black font-black text-sm tracking-tighter">
                  {timeLeft} SECONDS REMAINING
                </div>
              </div>

              {/* Dynamic Soundwaves to show "playing" */}
              <div className="flex justify-center my-4">
                <div className="flex items-end gap-1 h-12">
                  {[...Array(12)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-1.5 bg-white rounded-t"
                      animate={{ height: isMuted ? 4 : [6, Math.random() * 40 + 8, 6] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.05 }}
                    />
                  ))}
                </div>
              </div>

              {/* Action row at bottom of player */}
              <div className="flex justify-between items-end">
                <button 
                  id="mute-ad-btn"
                  onClick={() => setIsMuted(!isMuted)} 
                  className="p-2 bg-black/60 border border-zinc-800 rounded hover:bg-black/90 transition-colors text-white cursor-pointer"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>

                {/* Simulated Hover AdSense Banner Click */}
                <button 
                  id="simulate-ad-click-btn"
                  onClick={simulateAdClick}
                  className={`px-4 py-2 font-black text-xs uppercase tracking-wider brutal-border-accent transition-all animate-pulse text-black ${
                    adClickProfitSimulated 
                      ? 'bg-zinc-700 text-zinc-400 shadow-none pointer-events-none border-zinc-900' 
                      : 'bg-[#FFD600] border-black hover:bg-yellow-400'
                  }`}
                >
                  {adClickProfitSimulated ? '✓ Click Registered (+AdSense Bonus)' : 'Click to Visit Web & Double Profit'}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-center items-center text-center gap-3 z-10">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center">
                <CheckCircle className="w-10 h-10 text-emerald-400" />
              </div>
              <div>
                <span className="micro-label text-emerald-400">Ad Completed successfully</span>
                <h4 className="text-lg font-bold uppercase tracking-tight text-white mb-2">Simulated Profit Generated</h4>
                <div className="bg-[#1C1C1E] p-3 rounded max-w-xs mx-auto border border-zinc-800 font-mono text-xs">
                  <div className="flex justify-between text-zinc-400 mb-1">
                    <span>Developer Gain:</span>
                    <span className="text-amber-400 font-bold">+${(selectedAd.ownerProfitUSD + (adClickProfitSimulated ? 0.35 : 0)).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-zinc-400 text-left">
                    <span>Your Pay (Share):</span>
                    <span className="text-white font-bold">PKR {selectedAd.rewardPKR}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Ad Info Details & Complete Reward CTA */}
        <div className="p-6 flex flex-col gap-4 bg-[#0A0A0A]">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-zinc-900 border border-zinc-800 text-amber-500 flex-shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-bold text-white text-sm uppercase tracking-wide">Developer's AdSense Profit Pool</h5>
              <p className="text-xs text-zinc-400 leading-normal">
                By running Adsense units, developers receive payouts based on absolute view count (eCPM). We share a direct portion with you, paid directly to your mobile wallet.
              </p>
            </div>
          </div>

          <div className="pt-2 border-t border-zinc-900 flex gap-3">
            {isFinished ? (
              <button
                id="claim-reward-btn"
                onClick={handleClaimReward}
                className="w-full py-4 text-center bg-emerald-500 hover:bg-emerald-400 text-black font-black text-sm uppercase tracking-wider border-2 border-black shadow-[4px_4px_0_0_#0D5330] cursor-pointer"
              >
                Claim PKR {selectedAd.rewardPKR} & Put in Wallet
              </button>
            ) : (
              <button
                id="waiting-for-ad-complete"
                className="w-full py-4 text-center bg-zinc-800 text-zinc-500 font-bold text-sm uppercase tracking-wider cursor-not-allowed"
                disabled
              >
                {isPlaying ? `Watching: ${timeLeft}s remaining` : 'Hit Play to Start Sponsored Ad'}
              </button>
            )}
            <button
              id="cancel-ad-btn"
              onClick={onClose}
              className="px-4 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white font-bold text-sm border border-zinc-800 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
