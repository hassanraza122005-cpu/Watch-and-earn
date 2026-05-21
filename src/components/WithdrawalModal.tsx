/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Smartphone, User, Landmark, HelpCircle, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { Transaction } from '../types';

interface WithdrawalModalProps {
  method: 'Easypaisa' | 'JazzCash';
  currentBalancePKR: number;
  onWithdrawSubmit: (amountPKR: number, accountNumber: string, accountName: string) => void;
  onClose: () => void;
}

export default function WithdrawalModal({ 
  method, 
  currentBalancePKR, 
  onWithdrawSubmit, 
  onClose 
}: WithdrawalModalProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [accountName, setAccountName] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState<string>('500');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loadingState, setLoadingState] = useState<'idle' | 'verifying' | 'gateway_connect' | 'ledger_sync' | 'success'>('idle');
  const [progressMsg, setProgressMsg] = useState('');

  // Validate form
  const handleValidateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    // Validate Pakistani Phone Number prefix e.g. 03xx-xxxxxxx or 03001234567
    const phoneRegex = /^(03|923|\+923)[0-9]{9}$/;
    const cleanPhone = phoneNumber.replace(/[-\s]/g, '');
    
    if (!phoneNumber) {
      newErrors.phoneNumber = 'Mobile number is required.';
    } else if (!phoneRegex.test(cleanPhone)) {
      newErrors.phoneNumber = 'Enter a valid Pakistani mobile number (e.g. 03001234567).';
    }

    if (!accountName.trim()) {
      newErrors.accountName = 'Account holder name is required.';
    } else if (accountName.trim().length < 3) {
      newErrors.accountName = 'Holder name must be at least 3 letters.';
    }

    const amt = parseFloat(withdrawAmount);
    if (isNaN(amt)) {
      newErrors.withdrawAmount = 'Please enter a valid amount.';
    } else if (amt < 500) {
      newErrors.withdrawAmount = 'Minimum withdrawal threshold is PKR 500.';
    } else if (amt > currentBalancePKR) {
      newErrors.withdrawAmount = `Insufficient balance. Maximum withdrawable: PKR ${currentBalancePKR.toFixed(2)}`;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Clear and execute simulated payout pipeline!
    setErrors({});
    startSimulatedPayout(amt);
  };

  const startSimulatedPayout = (amount: number) => {
    // Stage 1: Verification
    setLoadingState('verifying');
    setProgressMsg('Initiating State Bank of Pakistan micropayment handshake...');
    
    setTimeout(() => {
      // Stage 2: Gateway connect
      setLoadingState('gateway_connect');
      setProgressMsg(`Connecting to ${method} secure mobile wallet endpoint...`);
      
      setTimeout(() => {
        // Stage 3: Syncing AdSense reserve
        setLoadingState('ledger_sync');
        setProgressMsg('Verifying AdSense developer payout reserves & executing ledger sync...');
        
        setTimeout(() => {
          // Stage 4: Completed
          setLoadingState('success');
          // Dispatch final hook completion
          onWithdrawSubmit(amount, phoneNumber, accountName);
        }, 1500);
      }, 1500);
    }, 1200);
  };

  const isEasypaisa = method === 'Easypaisa';
  const brandBg = isEasypaisa ? 'bg-emerald-600' : 'bg-[#D32F2F]';
  const brandAccentDot = isEasypaisa ? 'bg-green-400' : 'bg-yellow-400';

  return (
    <div id="withdrawal-modal-overlay" className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div 
        id="withdrawal-modal-container" 
        className="w-full max-w-md bg-[#0F0F0F] brutal-border flex flex-col overflow-hidden relative"
      >
        {/* Modal Header */}
        <div className={`p-4 ${brandBg} text-black border-b-4 border-black flex justify-between items-center`}>
          <div className="flex items-center gap-2">
            <span className={`w-3 h-3 rounded-full ${brandAccentDot} border border-black animate-ping`}></span>
            <span className="font-black uppercase text-sm tracking-widest text-white">
              {method} Quick Drawer
            </span>
          </div>
          <button 
            id="close-withdraw-modal-btn"
            onClick={onClose} 
            className="p-1 text-white hover:bg-black/20 rounded cursor-pointer transition-colors"
            disabled={loadingState !== 'idle' && loadingState !== 'success'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content body */}
        <div className="p-6">
          {loadingState === 'idle' ? (
            <form onSubmit={handleValidateAndSubmit} className="flex flex-col gap-5">
              {/* Wallet Info Display */}
              <div className="bg-[#1C1C1E] p-4 border-2 border-zinc-900 flex justify-between items-center rounded">
                <div>
                  <span className="micro-label block mb-0.5">Withdrawable Ledger</span>
                  <span className="font-mono text-zinc-400 text-xs text-left block">
                    Ad Reward Pool Payouts
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xl font-black text-emerald-400 font-mono">
                    PKR {currentBalancePKR.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              {/* Loader warning */}
              <p className="text-xs text-zinc-500 leading-normal mb-1">
                Withdrawals are simulated and synced against your active balance in local storage. Standard threshold: <strong className="text-white">PKR 500</strong>.
              </p>

              {/* Account Holder Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-zinc-500" /> Account Holder Name
                </label>
                <input
                  id="withdraw-account-name-input"
                  type="text"
                  placeholder="e.g. Muhammad Hassan"
                  value={accountName}
                  onChange={(e) => setAccountName(e.target.value)}
                  className="w-full bg-black border-2 border-zinc-800 p-3 text-white placeholder-zinc-600 focus:border-white focus:outline-none font-bold text-sm"
                />
                {errors.accountName && (
                  <span className="text-xs text-rose-500 font-medium">{errors.accountName}</span>
                )}
              </div>

              {/* Mobile Phone Number */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-zinc-500" /> {method} Mobile Account Number
                </label>
                <div className="relative">
                  <input
                    id="withdraw-account-number-input"
                    type="text"
                    placeholder="e.g. 03001234567"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full bg-black border-2 border-zinc-800 p-3 text-white placeholder-zinc-600 focus:border-white focus:outline-none font-bold font-mono text-sm"
                  />
                  <span className="absolute right-3 top-3.5 text-[9px] font-mono font-bold uppercase text-zinc-600 tracking-wider">
                    PK Mobile Gateway
                  </span>
                </div>
                {errors.phoneNumber && (
                  <span className="text-xs text-rose-500 font-medium">{errors.phoneNumber}</span>
                )}
              </div>

              {/* Withdrawal Amount */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase flex items-center gap-1.5">
                  <Landmark className="w-3.5 h-3.5 text-zinc-500" /> Amount to Withdraw (PKR)
                </label>
                <div className="grid grid-cols-4 gap-2 mb-1.5">
                  {[500, 1000, 2500, 5000].map((quickAmt) => (
                    <button
                      key={quickAmt}
                      type="button"
                      id={`quick-withdraw-${quickAmt}-btn`}
                      onClick={() => setWithdrawAmount(quickAmt.toString())}
                      className={`py-1.5 text-xs font-mono font-bold border cursor-pointer transition-colors ${
                        withdrawAmount === quickAmt.toString()
                          ? 'border-white bg-zinc-900 text-white'
                          : 'border-zinc-800 bg-black text-zinc-400 hover:border-zinc-700'
                      }`}
                    >
                      {quickAmt}
                    </button>
                  ))}
                </div>
                <input
                  id="withdraw-amount-input"
                  type="number"
                  min="500"
                  step="10"
                  placeholder="Minimum 500 PKR"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  className="w-full bg-black border-2 border-zinc-800 p-3 text-white focus:border-white focus:outline-none font-mono font-bold text-sm"
                />
                {errors.withdrawAmount && (
                  <span className="text-xs text-rose-500 font-medium">{errors.withdrawAmount}</span>
                )}
              </div>

              {/* Submit CTA */}
              <button
                id="submit-withdraw-btn"
                type="submit"
                className={`w-full py-4 font-black uppercase text-sm tracking-wider border-2 border-black shadow-[4px_4px_0_0_#000] cursor-pointer transition-all active:translate-x-0.5 active:translate-y-0.5 mt-2 ${
                  isEasypaisa 
                    ? 'bg-emerald-500 text-black hover:bg-emerald-400' 
                    : 'bg-[#FFD600] text-black hover:bg-yellow-400'
                }`}
              >
                Send Request to {method}
              </button>
            </form>
          ) : loadingState !== 'success' ? (
            <div className="py-12 flex flex-col items-center text-center gap-6 justify-center">
              {/* Spinner wrapper resembling retro ledger tracker */}
              <div className="relative w-16 h-16 border-4 border-dashed border-zinc-800 rounded-full flex items-center justify-center animate-spin">
                <div className={`w-8 h-8 rounded-full ${brandBg} opacity-85`}></div>
              </div>

              <div className="max-w-xs">
                <span className="text-[10px] bg-zinc-900 text-zinc-500 border border-zinc-800 px-3 py-1 rounded font-mono uppercase tracking-widest block mb-4">
                  Ledger Transaction Outflow
                </span>
                <h4 className="text-sm font-black tracking-wider text-white uppercase mb-2">Executing Secure API Routing</h4>
                <p className="text-xs text-zinc-400 min-h-[40px] font-mono leading-relaxed px-2 animate-pulse">
                  {progressMsg}
                </p>
              </div>
            </div>
          ) : (
            <div className="py-8 flex flex-col items-center text-center gap-5 justify-center">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="micro-label text-emerald-400">Transaction Dispatched</span>
                <h4 className="text-xl font-bold uppercase tracking-tight text-white mb-2">Withdrawal Successful</h4>
                <p className="text-xs text-zinc-500 leading-normal max-w-xs mx-auto mb-4">
                  Your payout of <strong className="text-white">PKR {parseFloat(withdrawAmount).toLocaleString()}</strong> was successfully routed to account holder <span className="text-white font-bold">{accountName}</span> ({phoneNumber}).
                </p>

                <div className="bg-[#1C1C1E] p-3 text-left border border-zinc-800 font-mono text-[10px] text-zinc-400 rounded-lg max-w-xs mx-auto">
                  <div className="flex justify-between py-1 border-b border-zinc-900">
                    <span>Gateway Network:</span>
                    <span className="text-white font-bold">{method} Pay</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-zinc-900">
                    <span>Terminal Ref:</span>
                    <span className="text-white font-bold">TXN_{Math.floor(Math.random() * 89999 + 10000)}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span>Status Code:</span>
                    <span className="text-emerald-400 font-bold font-mono">200 OK SUCCESS</span>
                  </div>
                </div>
              </div>

              <button
                id="done-withdraw-success-btn"
                onClick={onClose}
                className="mt-2 w-full py-3 bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs uppercase tracking-wider brutal-border/50 cursor-pointer"
              >
                Close Wallet Portal
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
