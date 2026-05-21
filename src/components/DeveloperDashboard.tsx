/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { DollarSign, ShieldAlert, Sparkles, TrendingUp, Users, Presentation, Layers, Percent } from 'lucide-react';
import { PlatformStats } from '../types';

interface DeveloperDashboardProps {
  stats: PlatformStats;
  currentBalanceUSD: number;
}

export default function DeveloperDashboard({ stats, currentBalanceUSD }: DeveloperDashboardProps) {
  // Input factors for real-time calculator
  const [eCPM, setECPM] = useState<number>(4.5); // Advertisers' Cost per 1000 Views
  const [revSharePercent, setRevSharePercent] = useState<number>(40); // % of profit shared with users
  const [dailyImpressions, setDailyImpressions] = useState<number>(15000); // Daily video views

  // Calculate simulated projections
  const dailyRevAdSense = (dailyImpressions / 1000) * eCPM;
  const dailyUserPayoutUSD = dailyRevAdSense * (revSharePercent / 100);
  const dailyNetDevProfitUSD = dailyRevAdSense - dailyUserPayoutUSD;

  // Monthly projections
  const monthlyRevAdSense = dailyRevAdSense * 30;
  const monthlyUserPayoutPKR = dailyUserPayoutUSD * 30 * 280; // Assuming 280 PKR/USD
  const monthlyNetDevProfitUSD = dailyNetDevProfitUSD * 30;

  return (
    <div id="developer-dashboard-section" className="flex flex-col gap-8">
      {/* Top Banner Explainer */}
      <div className="border-4 border-black bg-zinc-900 p-8 rounded-lg shadow-[6px_6px_0px_0px_#1A1A1A] relative overflow-hidden">
        <div className="absolute right-4 top-4 text-zinc-800 pointer-events-none">
          <Presentation className="w-32 h-32 stroke-[1.5]" />
        </div>

        <div className="relative z-10 max-w-2xl">
          <span className="micro-label text-amber-500 mb-2 block">Developer Economics</span>
          <h2 className="text-3xl font-black uppercase tracking-tight mb-4 leading-none">
            How AdSense Generates Profit For You (The Owner)
          </h2>
          <p className="text-sm text-zinc-400 leading-relaxed mb-6">
            When users click <strong className="text-white">Watch Video Ad</strong> in your app, they view ad slots synchronized with your <strong className="text-white">Google AdSense</strong> publisher account. 
            AdSense pays you based on <strong className="text-zinc-200">eCPM (earnings per 1,000 views)</strong> and ad clicks. By keeping a smart rev-share ratio (e.g. sharing 40% of the revenue with users to keep them active), you secure a highly profitable, self-sustaining loop!
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
            <div className="bg-black/40 p-4 border border-zinc-800 rounded">
              <span className="text-zinc-500 block mb-1">1. User Motivation</span>
              <span className="text-white font-bold">Earn Easy Mobile Cash</span>
            </div>
            <div className="bg-black/40 p-4 border border-zinc-800 rounded">
              <span className="text-zinc-500 block mb-1">2. Traffic Builder</span>
              <span className="text-white font-bold font-sans">High Engagement Loop</span>
            </div>
            <div className="bg-black/40 p-4 border border-zinc-800 rounded">
              <span className="text-zinc-500 block mb-1">3. Passive Income</span>
              <span className="text-amber-400 font-bold font-sans">Net AdSense Surplus</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Simulator Knobs vs Final Metrics Projections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Knobs Form Container */}
        <div className="bg-[#0D0D0D] border-4 border-[#1A1A1A] p-6 flex flex-col gap-6">
          <div className="border-b border-zinc-800 pb-3">
            <span className="micro-label">Interactive Knobs</span>
            <h3 className="text-xl font-bold uppercase tracking-tight text-white m-0">AdSense Parameters</h3>
          </div>

          {/* eCPM Slider */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5 text-zinc-500" /> AdSense eCPM (RPM) Rating
              </span>
              <span className="font-mono font-bold text-amber-400">${eCPM.toFixed(2)} USD</span>
            </div>
            <input
              id="ecpm-adjust-slider"
              type="range"
              min="1.0"
              max="15.0"
              step="0.10"
              value={eCPM}
              onChange={(e) => setECPM(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-white"
            />
            <p className="text-[10px] text-zinc-500 font-mono">
              The amount Google AdSense pays you per 1,000 completed video rollouts. Higher in tier-1 locations.
            </p>
          </div>

          {/* Platform RevShare % */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-1">
                <Percent className="w-3.5 h-3.5 text-zinc-500" /> Platform Payout Share
              </span>
              <span className="font-mono font-bold text-emerald-400">{revSharePercent}% to Users</span>
            </div>
            <input
              id="revshare-adjust-slider"
              type="range"
              min="10"
              max="90"
              step="1"
              value={revSharePercent}
              onChange={(e) => setRevSharePercent(parseInt(e.target.value))}
              className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-white"
            />
            <p className="text-[10px] text-zinc-500 font-mono">
              The chunk of earnings shared with the app user wallet. Keeping it at 35% - 50% guarantees high profit.
            </p>
          </div>

          {/* Daily impressions Slider */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-zinc-500" /> Daily Video Ad Impressions
              </span>
              <span className="font-mono font-bold text-zinc-200">{dailyImpressions.toLocaleString()} views</span>
            </div>
            <input
              id="impressions-adjust-slider"
              type="range"
              min="500"
              max="100000"
              step="500"
              value={dailyImpressions}
              onChange={(e) => setDailyImpressions(parseInt(e.target.value))}
              className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-white"
            />
            <p className="text-[10px] text-zinc-500 font-mono">
              Count of ads watched by your user base per day. Scaled easily via WhatsApp features or referral incentives!
            </p>
          </div>
        </div>

        {/* Projection results Container */}
        <div id="payout-projections-card" className="bg-[#121212] brutal-border p-6 flex flex-col justify-between">
          <div>
            <div className="border-b border-zinc-800 pb-3 mb-6">
              <span className="micro-label text-emerald-400">Monthly Projections</span>
              <h3 className="text-xl font-bold uppercase tracking-tight text-white m-0">Owner Net Profit Calculator</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-black/50 p-4 border border-zinc-800">
                <span className="micro-label block text-zinc-500">Gross AdSense Collection</span>
                <span className="text-2xl font-black text-amber-500 font-sans block mt-1">
                  ${monthlyRevAdSense.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                </span>
                <span className="text-[10px] font-mono text-zinc-500">USD per Month</span>
              </div>

              <div className="bg-black/50 p-4 border border-zinc-800">
                <span className="micro-label block text-zinc-500">Shared To User Wallets</span>
                <span className="text-2xl font-black text-white font-sans block mt-1">
                  PKR {monthlyUserPayoutPKR.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </span>
                <span className="text-[10px] font-mono text-zinc-500">~ ${(monthlyRevAdSense * (revSharePercent / 100)).toFixed(2)} USD</span>
              </div>
            </div>

            {/* Giant final net income */}
            <div className="bg-emerald-500/10 border border-emerald-500/30 p-5 rounded">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs uppercase tracking-wider font-bold text-emerald-400 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4" /> NET PASSIVE PROFIT TO YOU
                </span>
                <span className="bg-emerald-500 text-black font-mono font-black text-[10px] px-2 py-0.5 rounded">
                  {100 - revSharePercent}% Keep Margin
                </span>
              </div>
              <span className="text-3xl sm:text-4xl font-black text-emerald-400 font-sans block">
                ${monthlyNetDevProfitUSD.toLocaleString(undefined, { maximumFractionDigits: 2 })} <span className="text-sm font-bold text-zinc-400 uppercase tracking-widest block sm:inline">USD/Month</span>
              </span>
              <p className="text-[10px] text-zinc-400 font-mono mt-1 whitespace-pre-line leading-relaxed">
                Equal to <strong className="text-white">PKR {(monthlyNetDevProfitUSD * 280).toLocaleString(undefined, { maximumFractionDigits: 0 })}/Month</strong> in pure Pakistani bank profit, auto-paid via wire transfer every 21st by Google AdSense!
              </p>
            </div>
          </div>

          <div className="text-[10px] text-zinc-600 font-mono flex items-center gap-1.5 border-t border-zinc-900 pt-4 mt-6">
            <ShieldAlert className="w-3.5 h-3.5 text-zinc-500" /> Note: Calculations assume standard Pakistani ad filling factor and USD to PKR rate of 280.
          </div>
        </div>
      </div>

      {/* Developer Live Wallet Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-[#0A0A0A] border-2 border-zinc-800 p-4 rounded text-center">
          <span className="micro-label block mb-1">Current App Volume</span>
          <span className="text-xl font-bold font-mono text-white">
            {stats.totalImpressions + 114}
          </span>
          <span className="text-[9px] text-zinc-500 block uppercase font-mono mt-0.5">Mock Views Sim</span>
        </div>

        <div className="bg-[#0A0A0A] border-2 border-zinc-800 p-4 rounded text-center">
          <span className="micro-label block mb-1">Overall Core eCPM</span>
          <span className="text-xl font-bold font-mono text-amber-500">
            ${stats.avgECPM.toFixed(2)}
          </span>
          <span className="text-[9px] text-zinc-500 block uppercase font-mono mt-0.5">Average Value</span>
        </div>

        <div className="bg-[#0A0A0A] border-2 border-zinc-800 p-4 rounded text-center">
          <span className="micro-label block mb-1">Accumulated AdSense Profit</span>
          <span className="text-xl font-bold font-mono text-emerald-400">
            ${stats.developerAdSenseRevenueUSD.toFixed(3)}
          </span>
          <span className="text-[9px] text-zinc-500 block uppercase font-mono mt-0.5">Owner Total (USD)</span>
        </div>

        <div className="bg-[#0A0A0A] border-2 border-zinc-800 p-4 rounded text-center">
          <span className="micro-label block mb-1">Released Wallet Flow</span>
          <span className="text-xl font-bold font-mono text-white">
            PKR {stats.userTotalEarningsPKR.toLocaleString(undefined, { maximumFractionDigits: 1 })}
          </span>
          <span className="text-[9px] text-zinc-500 block uppercase font-mono mt-0.5">Paid to Users (PKR)</span>
        </div>
      </div>
    </div>
  );
}
