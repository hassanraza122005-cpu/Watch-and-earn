/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Transaction {
  id: string;
  type: 'reward' | 'withdraw';
  amount: number; // in PKR
  amountUSD: number; // in USD equivalent
  method: 'Easypaisa' | 'JazzCash' | 'AdSense';
  accountNumber?: string;
  accountName?: string;
  timestamp: string;
  status: 'completed' | 'pending' | 'failed';
  adTitle?: string;
}

export interface AdConfig {
  id: string;
  title: string;
  duration: number; // in seconds
  rewardPKR: number;
  rewardUSD: number;
  ownerProfitUSD: number; // profit generated for the developer
  adSenseType: 'Video Ad' | 'Banner Ad' | 'Interstitial Ad';
  brand: string;
  videoUrl?: string;
  bannerColor?: string;
}

export interface PlatformStats {
  developerAdSenseRevenueUSD: number;
  userTotalEarningsPKR: number;
  userTotalEarningsUSD: number;
  totalImpressions: number;
  avgECPM: number; // Estimated Cost per 1000 impressions in USD
}
