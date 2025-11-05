// Utility helper functions for formatting and calculations

/**
 * Format a number with thousands separators
 */
export const formatNumber = (num: number, decimals: number = 2): string => {
  return num.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
};

/**
 * Format token amount (6 decimals typically)
 */
export const formatTokenAmount = (amount: number, decimals: number = 6): string => {
  return formatNumber(amount / Math.pow(10, decimals), 2);
};

/**
 * Format SOL amount (9 decimals)
 */
export const formatSolAmount = (lamports: number): string => {
  return formatNumber(lamports / 1e9, 4);
};

/**
 * Format price with currency symbol
 */
export const formatPrice = (price: number, currency: string = '$'): string => {
  return `${currency}${formatNumber(price, 4)}`;
};

/**
 * Format percentage
 */
export const formatPercentage = (value: number, decimals: number = 2): string => {
  return `${formatNumber(value, decimals)}%`;
};

/**
 * Format date to locale string
 */
export const formatDate = (timestamp: number): string => {
  return new Date(timestamp * 1000).toLocaleString();
};

/**
 * Format time ago (e.g., "2 hours ago")
 */
export const formatTimeAgo = (timestamp: number): string => {
  const seconds = Math.floor(Date.now() / 1000 - timestamp);

  if (seconds < 60) return `${seconds}s ago`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
};

/**
 * Truncate Solana address for display
 */
export const truncateAddress = (address: string, chars: number = 4): string => {
  if (!address) return '';
  if (address.length <= chars * 2 + 3) return address;
  return `${address.slice(0, chars)}...${address.slice(-chars)}`;
};

/**
 * Calculate staking tier based on staked amount
 */
export const calculateStakingTier = (stakedAmount: number): {
  tier: 'bronze' | 'silver' | 'gold' | 'diamond';
  multiplier: number;
} => {
  if (stakedAmount >= 100000) {
    return { tier: 'diamond', multiplier: 2.0 };
  } else if (stakedAmount >= 50000) {
    return { tier: 'gold', multiplier: 1.5 };
  } else if (stakedAmount >= 25000) {
    return { tier: 'silver', multiplier: 1.1 };
  } else {
    return { tier: 'bronze', multiplier: 1.0 };
  }
};

/**
 * Get information about the next staking tier
 */
export const getNextTierInfo = (stakedAmount: number): {
  nextTier: string;
  amountNeeded: number;
  nextMultiplier: number;
} | null => {
  if (stakedAmount >= 100000) {
    return null; // Already at max tier
  } else if (stakedAmount >= 50000) {
    return {
      nextTier: 'diamond',
      amountNeeded: 100000 - stakedAmount,
      nextMultiplier: 2.0,
    };
  } else if (stakedAmount >= 25000) {
    return {
      nextTier: 'gold',
      amountNeeded: 50000 - stakedAmount,
      nextMultiplier: 1.5,
    };
  } else {
    return {
      nextTier: 'silver',
      amountNeeded: 25000 - stakedAmount,
      nextMultiplier: 1.1,
    };
  }
};

/**
 * Calculate daily rewards based on staked amount and multiplier
 */
export const calculateDailyRewards = (
  stakedAmount: number,
  baseAPY: number = 10
): number => {
  const { multiplier } = calculateStakingTier(stakedAmount);
  const effectiveAPY = baseAPY * multiplier;
  return (stakedAmount * effectiveAPY) / 100 / 365;
};

/**
 * Validate stake amount
 */
export const validateStakeAmount = (
  amount: number,
  balance: number
): { valid: boolean; error?: string } => {
  if (amount <= 0) {
    return { valid: false, error: 'Amount must be greater than 0' };
  }
  if (amount > balance) {
    return { valid: false, error: 'Insufficient balance' };
  }
  return { valid: true };
};

/**
 * Debounce function - delays execution until after wait time has passed
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout | null = null;

  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

/**
 * Throttle function - limits execution to once per wait time
 */
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle = false;

  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), wait);
    }
  };
};

/**
 * Retry a function with exponential backoff
 */
export const retryWithBackoff = async <T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  delay: number = 1000
): Promise<T> => {
  try {
    return await fn();
  } catch (error) {
    if (maxRetries <= 0) {
      throw error;
    }

    await new Promise(resolve => setTimeout(resolve, delay));
    return retryWithBackoff(fn, maxRetries - 1, delay * 2);
  }
};

/**
 * Copy text to clipboard
 */
export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    return false;
  }
};
