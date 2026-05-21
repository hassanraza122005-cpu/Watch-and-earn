/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  DollarSign, 
  Wallet, 
  Tv, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownLeft, 
  HelpCircle, 
  RefreshCw, 
  Download, 
  Lock, 
  AlertCircle,
  Smartphone,
  Layers,
  Sparkles,
  Info,
  CheckCircle,
  User,
  LogOut,
  Sliders,
  DollarSign as DollarIcon
} from 'lucide-react';

import { Transaction, PlatformStats } from './types';
import AdSimulator from './components/AdSimulator';
import WithdrawalModal from './components/WithdrawalModal';
import DeveloperDashboard from './components/DeveloperDashboard';

// Exchange rate constants
const USD_TO_PKR_RATE = 280;

const DEFAULT_TRANSACTIONS: Transaction[] = [
  {
    id: 'TXN_091',
    type: 'reward',
    amount: 60,
    amountUSD: 60 / USD_TO_PKR_RATE,
    method: 'AdSense',
    adTitle: 'Coke Studio Pakistan - Blockbuster Season',
    timestamp: 'May 21, 2026 10:14',
    status: 'completed',
  },
  {
    id: 'TXN_090',
    type: 'withdraw',
    amount: 1500,
    amountUSD: 1500 / USD_TO_PKR_RATE,
    method: 'JazzCash',
    accountNumber: '03042948121',
    accountName: 'Hassan Raza',
    timestamp: 'May 20, 2026 18:45',
    status: 'completed',
  },
  {
    id: 'TXN_089',
    type: 'reward',
    amount: 45,
    amountUSD: 45 / USD_TO_PKR_RATE,
    method: 'AdSense',
    adTitle: 'Jazz Super 4G - Internet of Pakistan',
    timestamp: 'May 20, 2026 15:32',
    status: 'completed',
  },
  {
    id: 'TXN_088',
    type: 'reward',
    amount: 35,
    amountUSD: 35 / USD_TO_PKR_RATE,
    method: 'AdSense',
    adTitle: 'Foodpanda - Free Delivery Across Lahore',
    timestamp: 'May 19, 2026 21:05',
    status: 'completed',
  },
  {
    id: 'TXN_087',
    type: 'withdraw',
    amount: 1000,
    amountUSD: 1000 / USD_TO_PKR_RATE,
    method: 'Easypaisa',
    accountNumber: '03451294821',
    accountName: 'Hassan Raza',
    timestamp: 'May 19, 2026 14:10',
    status: 'completed',
  },
  {
    id: 'TXN_086',
    type: 'reward',
    amount: 50,
    amountUSD: 50 / USD_TO_PKR_RATE,
    method: 'AdSense',
    adTitle: 'Knorr Soupy Noodles - Simmer & Taste',
    timestamp: 'May 18, 2026 11:15',
    status: 'completed',
  }
];

export default function App() {
  // State hook for app-wide data
  const [activeTab, setActiveTab] = useState<'user' | 'developer'>('user');
  const [balancePKR, setBalancePKR] = useState<number>(1284.50);
  const [stats, setStats] = useState<PlatformStats>({
    developerAdSenseRevenueUSD: 18.52,
    userTotalEarningsPKR: 1515,
    userTotalEarningsUSD: 1515 / USD_TO_PKR_RATE,
    totalImpressions: 42,
    avgECPM: 4.5
  });

  const [transactions, setTransactions] = useState<Transaction[]>(DEFAULT_TRANSACTIONS);
  const [selectedCurrency, setSelectedCurrency] = useState<'PKR' | 'USD'>('PKR');

  // Modals UI States
  const [showAdSimulator, setShowAdSimulator] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState<false | 'Easypaisa' | 'JazzCash'>(false);
  const [aboutModalVisible, setAboutModalVisible] = useState(false);

  // Success alert states
  const [successToast, setSuccessToast] = useState<{ message: string; visible: boolean }>({
    message: '',
    visible: false,
  });

  // Load state from localStorage on init
  useEffect(() => {
    try {
      const cachedBalance = localStorage.getItem('ad_rewards_balance_pkr');
      const cachedStats = localStorage.getItem('ad_rewards_stats');
      const cachedTxns = localStorage.getItem('ad_rewards_transactions');

      if (cachedBalance) setBalancePKR(parseFloat(cachedBalance));
      if (cachedStats) setStats(JSON.parse(cachedStats));
      if (cachedTxns) setTransactions(JSON.parse(cachedTxns));
    } catch (e) {
      console.warn("Could not load cache from LocalStorage", e);
    }
  }, []);

  // Save changes to localStorage on local state update
  const saveToStorage = (newBalance: number, newStats: PlatformStats, newTxns: Transaction[]) => {
    try {
      localStorage.setItem('ad_rewards_balance_pkr', newBalance.toString());
      localStorage.setItem('ad_rewards_stats', JSON.stringify(newStats));
      localStorage.setItem('ad_rewards_transactions', JSON.stringify(newTxns));
    } catch (e) {
      console.warn("Could not save to LocalStorage", e);
    }
  };

  // Callback: User completes watching an ad
  const handleAdComplete = (rewardPKR: number, rewardUSD: number, ownerProfitUSD: number, adTitle: string) => {
    const freshBalance = balancePKR + rewardPKR;
    setBalancePKR(freshBalance);

    // Update Platform stats
    const freshStats: PlatformStats = {
      developerAdSenseRevenueUSD: stats.developerAdSenseRevenueUSD + ownerProfitUSD,
      userTotalEarningsPKR: stats.userTotalEarningsPKR + rewardPKR,
      userTotalEarningsUSD: stats.userTotalEarningsUSD + rewardUSD,
      totalImpressions: stats.totalImpressions + 1,
      avgECPM: stats.avgECPM
    };
    setStats(freshStats);

    // Insert new transaction row
    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + 
                          ' ' + 
                          now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    
    const newTxn: Transaction = {
      id: `TXN_${Math.floor(Math.random() * 89999 + 10000)}`,
      type: 'reward',
      amount: rewardPKR,
      amountUSD: rewardUSD,
      method: 'AdSense',
      adTitle,
      timestamp: formattedDate,
      status: 'completed'
    };

    const freshTxns = [newTxn, ...transactions];
    setTransactions(freshTxns);
    
    saveToStorage(freshBalance, freshStats, freshTxns);
    setShowAdSimulator(false);

    // Show beautiful toast
    triggerToast(`Rewarded +PKR ${rewardPKR}! AdSense developer fee added to pool!`);
  };

  // Callback: User requests mobile withdrawal
  const handleWithdrawalRequest = (amountPKR: number, accountNumber: string, accountName: string) => {
    const isEasypaisa = showWithdrawModal === 'Easypaisa';
    const freshBalance = balancePKR - amountPKR;
    setBalancePKR(freshBalance);

    // Add withdrawal to ledger
    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + 
                          ' ' + 
                          now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });

    const newTxn: Transaction = {
      id: `TXN_WITHDRAW_${Math.floor(Math.random() * 899 + 100)}`,
      type: 'withdraw',
      amount: amountPKR,
      amountUSD: amountPKR / USD_TO_PKR_RATE,
      method: isEasypaisa ? 'Easypaisa' : 'JazzCash',
      accountNumber,
      accountName,
      timestamp: formattedDate,
      status: 'completed'
    };

    const freshTxns = [newTxn, ...transactions];
    setTransactions(freshTxns);

    // Deduct user earnings, keeping owner revenues separate
    const freshStats = {
      ...stats,
      userTotalEarningsPKR: Math.max(0, stats.userTotalEarningsPKR - amountPKR),
      userTotalEarningsUSD: Math.max(0, stats.userTotalEarningsUSD - (amountPKR / USD_TO_PKR_RATE))
    };
    setStats(freshStats);

    saveToStorage(freshBalance, freshStats, freshTxns);
    triggerToast(`Withdrew PKR ${amountPKR.toLocaleString()} via ${newTxn.method}!`);
  };

  // Helper helper to trigger toast notification
  const triggerToast = (msg: string) => {
    setSuccessToast({ message: msg, visible: true });
    setTimeout(() => {
      setSuccessToast((prev) => ({ ...prev, visible: false }));
    }, 4500);
  };

  // Quick action: CSV export simulation
  const exportToCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Transaction ID,Type,Method,Amount (PKR),Amount (USD),Account Info,Timestamp,Status\r\n";
    
    transactions.forEach((txn) => {
      const accDetails = txn.type === 'withdraw' ? `${txn.accountName} (${txn.accountNumber})` : (txn.adTitle || 'Rewarded Video');
      const row = `${txn.id},${txn.type.toUpperCase()},${txn.method},PKR ${txn.amount},USD $${txn.amountUSD.toFixed(2)},"${accDetails}",${txn.timestamp},${txn.status.toUpperCase()}`;
      csvContent += row + "\r\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `AdEarn_Transactions_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    triggerToast("Transaction Ledger CSV Download Staged!");
  };

  // Clear simulated context back to default starting values
  const handleClearSandbox = () => {
    if (window.confirm("Do you want to reset the simulator balance and history to defaults?")) {
      setBalancePKR(1284.50);
      setStats({
        developerAdSenseRevenueUSD: 18.52,
        userTotalEarningsPKR: 1515,
        userTotalEarningsUSD: 1515 / USD_TO_PKR_RATE,
        totalImpressions: 42,
        avgECPM: 4.5
      });
      setTransactions(DEFAULT_TRANSACTIONS);
      localStorage.clear();
      triggerToast("Sandbox reset successfully!");
    }
  };

  return (
    <div id="main-application-view" className="min-h-screen bg-[#050505] text-white flex flex-col antialiased">
      {/* Decorative Top Ticker or Accent Bar */}
      <div className="bg-[#FF3D00] text-black text-[11px] font-black uppercase tracking-widest py-1.5 px-4 flex justify-between items-center select-none border-b border-black">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-black animate-ping" />
          <span>Pakistan AdSense Syndication Node Active</span>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-xs">
          <span>Exchange Rate: 1 USD = 280.00 PKR</span>
          <span>●</span>
          <span>Google AdSense Status: Live Verified</span>
        </div>
      </div>

      {/* Main Top Navigation / Header */}
      <header className="border-b-4 border-[#1A1A1A] bg-black sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-5 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            {/* Red bold logo badge representing high impact typography */}
            <div className="bg-[#FF3D00] text-black font-black text-2xl px-4 py-2 uppercase tracking-tighter border-2 border-black rotate-[-2deg] transition-transform hover:rotate-0">
              AD_EARN_PK
            </div>
            <div>
              <span className="block text-[10px] text-zinc-500 font-mono uppercase tracking-widest">
                Publisher Network Integration
              </span>
              <span className="text-sm text-zinc-300 font-medium">Easypaisa & JazzCash Instant Handshake</span>
            </div>
          </div>

          {/* User information display & platform tabs */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            {/* Beautiful Tab buttons */}
            <div className="bg-[#1A1A1A] p-1 flex rounded border border-zinc-800 w-full sm:w-auto">
              <button
                id="tab-user-wallet-btn"
                onClick={() => setActiveTab('user')}
                className={`flex-1 sm:flex-initial px-4 py-2 text-xs font-black uppercase tracking-wider rounded transition-all cursor-pointer ${
                  activeTab === 'user' 
                    ? 'bg-white text-black font-bold' 
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <span className="flex items-center justify-center gap-1.5">
                  <Wallet className="w-3.5 h-3.5" /> User Wallet
                </span>
              </button>
              <button
                id="tab-developer-desk-btn"
                onClick={() => setActiveTab('developer')}
                className={`flex-1 sm:flex-initial px-4 py-2 text-xs font-black uppercase tracking-wider rounded transition-all cursor-pointer ${
                  activeTab === 'developer' 
                    ? 'bg-amber-500 text-black font-bold' 
                    : 'text-zinc-400 hover:text-white-200 hover:bg-zinc-900'
                }`}
              >
                <span className="flex items-center justify-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5" /> Developer Profit Desk
                </span>
              </button>
            </div>

            {/* Simulated Live User Card */}
            <div className="hidden lg:flex items-center gap-3 bg-[#0F0F0F] border border-zinc-800 rounded px-3 py-1.5 font-mono text-xs">
              <div className="w-6 h-6 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
                <User className="w-3 h-3 text-amber-500" />
              </div>
              <div className="text-left">
                <span className="block text-zinc-400 font-black truncate max-w-[140px]" title="hassanraza122005@gmail.com">
                  hassanraza...
                </span>
                <span className="block text-[8px] text-zinc-600 font-bold uppercase tracking-widest">Active Partner</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8">
        <AnimatePresence mode="wait">
          {activeTab === 'user' ? (
            <motion.div
              key="user-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col gap-8"
            >
              {/* Balance & Profile summary grid row (Bold Typography centerpiece) */}
              <div className="border-4 border-[#1A1A1A] bg-black p-6 md:p-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 shadow-[8px_8px_0px_0px_#0A0A0A]">
                <div className="flex flex-col">
                  <span className="micro-label mb-3 text-zinc-500">Available Wallet Balance</span>
                  <div className="flex items-baseline gap-3">
                    <h1 id="user-balance-header" className="giant-counter text-white select-all">
                      {selectedCurrency === 'PKR' 
                        ? `PKR ${balancePKR.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                        : `$${(balancePKR / USD_TO_PKR_RATE).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                      }
                    </h1>
                    
                    {/* Fast switcher of currency display and stats */}
                    <button 
                      id="currency-switch-btn"
                      onClick={() => setSelectedCurrency(selectedCurrency === 'PKR' ? 'USD' : 'PKR')}
                      className="bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white px-2.5 py-1 text-[10px] font-mono font-bold tracking-widest uppercase cursor-pointer transition-colors"
                      title="Toggle Currency Display"
                    >
                      Show {selectedCurrency === 'PKR' ? 'USD' : 'PKR'}
                    </button>
                  </div>
                  <p className="text-xs text-zinc-500 font-mono mt-3 flex items-center gap-1">
                    <Info className="w-3.5 h-3.5 inline text-zinc-600 flex-shrink-0" />
                    Exchange rate calculated at 1 USD = 280 PKR. No actual deposits required — watch ads to earn real simulator cash.
                  </p>
                </div>

                {/* Session telemetry block */}
                <div className="text-left md:text-right flex flex-col gap-1 shrink-0 bg-zinc-950 p-4 border border-zinc-900 rounded select-none w-full md:w-auto">
                  <span className="micro-label text-zinc-500">Publisher Partner Profile</span>
                  <span className="text-lg font-black tracking-tighter uppercase text-zinc-300">
                    hassanraza122005
                  </span>
                  <span className="text-[10px] text-emerald-400 font-mono tracking-widest uppercase mt-1 flex items-center gap-1.5 justify-start md:justify-end">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    Verification Status: Ready
                  </span>
                </div>
              </div>

              {/* Core interactive action columns */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Simulated Revenue Core */}
                <div className="border-4 border-[#1A1A1A] bg-black p-6 md:p-8 flex flex-col justify-between">
                  <div className="flex flex-col gap-6">
                    <div>
                      <span className="micro-label block mb-4">AdSense Revenue Pipeline</span>
                      
                      {/* Active video card mimicking Adsense element */}
                      <button 
                        id="watch-video-ad-btn"
                        onClick={() => setShowAdSimulator(true)}
                        className="w-full text-left ad-card p-8 sm:p-10 flex flex-col justify-end border-4 border-black shadow-[8px_8px_0px_0px_rgba(255,61,0,0.3)] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(255,61,0,0.5)] active:translate-x-2 active:translate-y-2 active:shadow-none bg-[#FF3D00] text-black cursor-pointer group"
                      >
                        <span className="micro-label text-black/50 block mb-2 font-black group-hover:text-black transition-colors">
                          AD UNIT SIMULATOR
                        </span>
                        <span className="text-3xl sm:text-4xl font-black leading-none mb-2 block tracking-tighter uppercase font-sans">
                          WATCH SPONSORED AD
                        </span>
                        <div className="flex justify-between items-center w-full mt-2 pt-4 border-t border-black/10">
                          <span className="text-sm font-black">EARN PKR 30 - 65 PER PLAY</span>
                          <ArrowUpRight className="w-5 h-5 stroke-[3] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </div>
                      </button>
                    </div>
                    
                    <p className="text-[#888888] text-xs leading-normal font-mono">
                      Boost simulated publisher earnings by viewing high-impact campaigns. Revenue is divided dynamically: <span className="text-white">AdSense developer cut</span> is captured sequentially, and user rewards are dispatched immediately into your wallet layout.
                    </p>
                  </div>

                  {/* Draw payments section */}
                  <div className="flex flex-col gap-4 mt-8 pt-6 border-t border-zinc-905">
                    <span className="micro-label text-zinc-500">Quick Withdrawal Channels</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Easypaisa button */}
                      <button
                        id="open-easypaisa-btn"
                        onClick={() => setShowWithdrawModal('Easypaisa')}
                        className="py-5 bg-white text-black hover:bg-zinc-200 hover:scale-[1.01] transition-all border-2 border-black font-black text-sm uppercase tracking-wider flex items-center justify-center gap-3 shadow-[4px_4px_0px_0px_#71717a] cursor-pointer"
                      >
                        <span className="w-3.5 h-3.5 bg-emerald-500 rounded-full border border-black flex-shrink-0" />
                        Easypaisa Account
                      </button>

                      {/* JazzCash button */}
                      <button
                        id="open-jazzcash-btn"
                        onClick={() => setShowWithdrawModal('JazzCash')}
                        className="py-5 bg-[#D32F2F] text-white hover:bg-[#b71c1c] hover:scale-[1.01] transition-all border-2 border-black font-black text-sm uppercase tracking-wider flex items-center justify-center gap-3 shadow-[4px_4px_0px_0px_#111] cursor-pointer"
                      >
                        <span className="w-3.5 h-3.5 bg-yellow-400 rounded-full border border-black flex-shrink-0" />
                        JazzCash Account
                      </button>
                    </div>
                  </div>
                </div>

                {/* Ledger & transaction logs list */}
                <div className="border-4 border-[#1A1A1A] bg-black p-6 md:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <span className="micro-label">Wallet Transactions history</span>
                      <button 
                        id="export-csv-btn"
                        onClick={exportToCSV}
                        className="text-xs text-zinc-400 hover:text-white underline uppercase font-mono font-bold cursor-pointer transition-colors"
                      >
                        Export CSV Ledger
                      </button>
                    </div>

                    {/* Scrollable list container */}
                    <div id="transactions-ledger-list" className="flex flex-col gap-1 max-h-[360px] overflow-y-auto pr-1">
                      {transactions.length === 0 ? (
                        <div className="py-12 text-center border-2 border-dashed border-zinc-900 rounded p-6">
                          <AlertCircle className="w-8 h-8 text-zinc-600 mx-auto mb-2" />
                          <p className="text-xs text-zinc-500">No transactions recorded inside simulation sandbox.</p>
                        </div>
                      ) : (
                        transactions.map((txn, index) => {
                          const isReward = txn.type === 'reward';
                          const isWithdrawFee = txn.type === 'withdraw';
                          
                          return (
                            <div 
                              key={txn.id} 
                              className={`flex justify-between items-center py-3 border-b border-[#1A1A1A] ${
                                index >= 4 ? (index >= 5 ? 'opacity-30' : 'opacity-60') : ''
                              }`}
                            >
                              <div className="flex flex-col text-left">
                                <span className="font-bold text-sm text-zinc-200 tracking-tight uppercase">
                                  {isReward ? (txn.adTitle ? `AD_REWARD_SIM` : 'AD_REWARD') : `WITHDRAW_${txn.method.toUpperCase()}`}
                                </span>
                                <span className="text-[10px] text-zinc-500 font-mono uppercase">
                                  {txn.timestamp} • {isReward ? 'Campaign payout' : `${txn.accountName}`}
                                </span>
                              </div>
                              <div className="text-right flex flex-col items-end">
                                <span className={`font-mono font-bold text-sm ${isReward ? 'text-emerald-400' : 'text-zinc-300'}`}>
                                  {isReward ? '+' : '-'}{selectedCurrency === 'PKR' 
                                    ? `PKR ${txn.amount.toFixed(0)}` 
                                    : `$${txn.amountUSD.toFixed(2)}`
                                  }
                                </span>
                                <span className="text-[8px] bg-zinc-900 border border-zinc-800 text-zinc-400 font-mono uppercase px-1.5 rounded mt-0.5 scale-90 origin-right">
                                  {txn.status}
                                </span>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>

                  {/* Sandbox Operations */}
                  <div className="mt-6 pt-4 border-t border-zinc-900 flex justify-between items-center">
                    <span className="text-[10px] font-mono text-zinc-600">Simulate Ledger Sandbox</span>
                    <button 
                      id="reset-sandbox-btn"
                      onClick={handleClearSandbox}
                      className="text-[10px] bg-red-950/40 hover:bg-rose-950/80 text-rose-500 border border-rose-900 px-3 py-1.5 font-bold uppercase tracking-wider cursor-pointer transition-colors"
                    >
                      Reset Sim state
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="developer-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <DeveloperDashboard stats={stats} currentBalanceUSD={balancePKR / USD_TO_PKR_RATE} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Information / Knowledge Section */}
      <section className="bg-black border-t-4 border-[#1A1A1A] py-12 px-4 md:px-8 mt-12 select-none">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col gap-2">
            <span className="micro-label text-amber-500">Fast Setup Instructions</span>
            <h4 className="text-lg font-bold uppercase tracking-tight text-white">How to Earn Profit</h4>
            <p className="text-zinc-500 text-xs leading-relaxed font-mono">
              1. Tap "WATCH SPONSORED AD" as many times as you like.<br />
              2. Let the simulation video countdown complete till reward releases.<br />
              3. View your balance accrue in real-time in the header.<br />
              4. Complete payout orders to Pakistani mobile numbers.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <span className="micro-label text-zinc-500">Gateway Architectures</span>
            <h4 className="text-lg font-bold uppercase tracking-tight text-white">Mobile Wallets Support</h4>
            <p className="text-zinc-500 text-xs leading-relaxed font-mono">
              Pakistan has a premium mobile ledger system. Easypaisa (originally Telenor Microfinance) and JazzCash (Mobilink/VEON) permit instant APIs to disperse ad-funded earnings. This simulator correctly visualizes the routing protocols.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <span className="micro-label text-emerald-400">AdSense Publisher Core</span>
            <h4 className="text-lg font-bold uppercase tracking-tight text-white">AdSense Integration Guidelines</h4>
            <p className="text-zinc-500 text-xs leading-relaxed font-mono">
              In production, you integrate scripts like standard AdSense Reward block tags or Google Mobile Ads SDK (AdMob) inside your code. Every 1,000 completed ads pay the developer, allowing full payouts with high profit!
            </p>
          </div>
        </div>
      </section>

      {/* Main Footer conforming to the Bold Typography design theme */}
      <footer className="border-t border-[#1A1A1A] p-6 bg-zinc-950/60 select-none">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-wrap gap-6 items-center justify-center md:justify-start">
            <div className="flex items-center gap-2">
              {/* Pulsing online status indicator dot */}
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 border border-black animate-pulse" />
              <span className="text-[10px] uppercase tracking-widest font-black text-zinc-400">Platform Online</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-500">
                Ads Available: 142 • Active Sandbox
              </span>
            </div>
          </div>

          {/* Quick FAQ modal trigger button */}
          <div className="flex gap-6">
            <button 
              id="open-terms-modal-btn"
              onClick={() => setAboutModalVisible(true)}
              className="micro-label text-zinc-400 hover:text-white cursor-pointer transition-colors border-none bg-transparent"
            >
              Simulator Rules & FAQs
            </button>
            <span className="micro-label text-zinc-700">Copyright @ 2026</span>
          </div>
        </div>
      </footer>

      {/* --- FLOATING TOASTS AND OVERLAYS --- */}
      
      {/* Dynamic Success trigger Toast */}
      <AnimatePresence>
        {successToast.visible && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed bottom-6 right-6 bg-[#1A1A1A] border-4 border-emerald-500 text-white px-5 py-4 z-50 rounded-lg shadow-2xl max-w-sm flex items-center gap-3 brutal-border-accent"
          >
            <div className="p-1.5 bg-emerald-500/20 border border-emerald-500 text-emerald-400 rounded">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-emerald-400 uppercase tracking-widest font-black block mb-0.5">Notification</span>
              <p className="text-xs font-bold font-mono leading-snug">{successToast.message}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modals Mounting */}
      {showAdSimulator && (
        <AdSimulator 
          onAdComplete={handleAdComplete} 
          onClose={() => setShowAdSimulator(false)} 
        />
      )}

      {showWithdrawModal && (
        <WithdrawalModal 
          method={showWithdrawModal}
          currentBalancePKR={balancePKR}
          onWithdrawSubmit={handleWithdrawalRequest}
          onClose={() => setShowWithdrawModal(false)}
        />
      )}

      {/* About & FAQ Modal */}
      {aboutModalVisible && (
        <div id="faq-modal-overlay" className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#0F0F0F] brutal-border p-6 flex flex-col gap-4">
            <div className="border-b border-zinc-800 pb-3 flex justify-between items-center">
              <h3 className="text-xl font-bold uppercase tracking-tight text-white m-0 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-amber-500" /> Simulator FAQs
              </h3>
              <button 
                id="close-faq-modal-btn"
                onClick={() => setAboutModalVisible(false)} 
                className="text-zinc-500 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-4 text-xs text-zinc-300 leading-relaxed font-mono max-h-[300px] overflow-y-auto pr-1">
              <div>
                <strong className="text-amber-400 block uppercase mb-1">Q: Are these real Google AdSense ads?</strong>
                <p>This is a high-fidelity interactive simulation. It represents exactly how AdSense and reward players coordinate in real Android/React apps, displaying exact owner profitability structures.</p>
              </div>
              <hr className="border-zinc-900" />
              <div>
                <strong className="text-emerald-400 block uppercase mb-1">Q: Does this disperse actual currency?</strong>
                <p>No, this application is a simulated workflow client designed for sandbox evaluation of rewards portals. It demonstrates payment validations, transaction databases, and monetization mathematics without incurring monetary transactions.</p>
              </div>
              <hr className="border-zinc-900" />
              <div>
                <strong className="text-white block uppercase mb-1">Q: How do mobile wallets verify transactions?</strong>
                <p>They hook up with mobile service API gateways. In Pakistan, Telenor Bank and Jazz VEON endpoints require authentication certificates and client-side transaction ledgers to verify payouts safely.</p>
              </div>
            </div>

            <button
              id="confirm-faq-closed-btn"
              onClick={() => setAboutModalVisible(false)}
              className="mt-2 w-full py-3 bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs uppercase tracking-wider cursor-pointer"
            >
              I Understand the Rules
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// Simple X Icon helper in case of modal closure
function X(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}
