# ApeOut Platform - Production Deployment Guide

## Overview

This guide explains how to deploy the ApeOut Platform to Solana Mainnet for production use.

## Important Notice

**The platform is now configured for Solana Mainnet by default.**

All configuration files have been updated to use mainnet-beta as the default network. However, you must complete the following steps before deploying to ensure proper functionality.

## Pre-Deployment Checklist

### 1. Token Mint Configuration

**CRITICAL:** Update the APEOUT token mint address in `.env.production`:

```bash
VITE_APEOUT_TOKEN_MINT=YOUR_ACTUAL_MAINNET_TOKEN_MINT_ADDRESS
```

Replace `YOUR_MAINNET_APEOUT_TOKEN_MINT_HERE` with your actual mainnet token mint address.

### 2. RPC Endpoint Configuration

For production, it's highly recommended to use a premium RPC provider for better performance and reliability:

**Recommended Providers:**
- [Helius](https://helius.dev)
- [QuickNode](https://quicknode.com)
- [Alchemy](https://alchemy.com)
- [Triton](https://triton.one)

Update `.env.production`:

```bash
VITE_RPC_ENDPOINT=https://your-premium-rpc-endpoint.com
VITE_WEBSOCKET_URL=wss://your-premium-ws-endpoint.com
```

### 3. API Backend Configuration

Update the API base URL in `.env.production`:

```bash
VITE_API_BASE_URL=https://api.your-domain.com
```

### 4. Program Verification

Verify that all program IDs in `.env.production` are correctly deployed to mainnet:

```bash
# Verify each program exists on mainnet
solana program show <PROGRAM_ID> --url mainnet-beta
```

The following programs should be verified:
- Fee Rewards: `5jeZr9rczv1NrQdsrNrHAnZAzZht6KRDTCvEWoWhuLna`
- Holder Distribution: `3GuaNdYEfhBBd69ejiow6Xo6HeBoFXtzD4txED5bMTxX`
- LP Custody: `423GhdzXo7gogEHQz5Np2FfmF28P3B3acHufnU8WcHey`
- Status Tracker: `AKmu1fAHBfL25EdruRLrNxRARwk66ixzHXyfEQAKieqV`
- Daily Game Vault: `5DhpMM7Qbi7HK8H2LJJjvBqLCmasQVwqirexo61UpikF`
- Category Tracker: `FWVc9huqjX9XbPJ8BZ1KFmz572pyqXRtsF5gFRVTEx97`
- ApeOut Swap: `GeTSVKTigSuwtBtVDPKhcxGX4TXizJQxtjwQeCYPaJ9z`
- Token Launcher: `Aqtnv6qAEE5PzbfPBL3bS4JyjkPFuiZb1YTW8pLZRRdw`

## Building for Production

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.production` and update all placeholder values:

```bash
cp .env.production .env.production.local
# Edit .env.production.local with your actual values
```

### 3. Build the Application

```bash
npm run build:production
```

This will:
- Run TypeScript type checking
- Build the application with production optimizations
- Output to the `dist/` directory

### 4. Preview Production Build (Optional)

Test the production build locally:

```bash
npm run preview:production
```

## Deployment Options

### Option 1: Static Hosting (Vercel, Netlify, etc.)

1. **Vercel**
   ```bash
   # Install Vercel CLI
   npm i -g vercel

   # Deploy
   vercel --prod
   ```

2. **Netlify**
   ```bash
   # Install Netlify CLI
   npm i -g netlify-cli

   # Deploy
   netlify deploy --prod --dir=dist
   ```

3. **Configure Environment Variables**
   - Add all variables from `.env.production` to your hosting provider's environment variable settings
   - Make sure to use the "Production" or "Environment Variables" section

### Option 2: Traditional Web Hosting

1. Build the application:
   ```bash
   npm run build:production
   ```

2. Upload the contents of `dist/` folder to your web server

3. Configure your web server to:
   - Serve `index.html` for all routes (SPA configuration)
   - Enable HTTPS
   - Set proper caching headers

### Option 3: IPFS/Decentralized Hosting

1. Build the application:
   ```bash
   npm run build:production
   ```

2. Upload to IPFS:
   ```bash
   # Using ipfs-deploy
   npx ipfs-deploy dist/
   ```

## Anchor Program Deployment

If you need to deploy or update programs on mainnet:

### 1. Set Up Mainnet Wallet

```bash
# Ensure you have a funded mainnet wallet
solana config set --url mainnet-beta
solana balance
```

### 2. Build Programs

```bash
npm run anchor:build
```

### 3. Deploy to Mainnet

**WARNING:** This will cost SOL and cannot be undone. Make sure you've thoroughly tested on devnet first.

```bash
npm run anchor:deploy:mainnet
```

## Post-Deployment Verification

### 1. Verify Network Connection

Open the deployed application and check:
- Browser console shows connection to mainnet
- Wallet connects successfully
- Network indicator shows "Mainnet Beta"

### 2. Test Basic Functionality

- Connect wallet
- Check token balances
- Verify program interactions work
- Test transactions (with small amounts first)

### 3. Monitor for Errors

- Check browser console for errors
- Monitor Solana RPC for transaction failures
- Set up error tracking (e.g., Sentry)

## Security Considerations

### Environment Variables
- Never commit `.env.production.local` to version control
- Use environment variables in CI/CD for automated deployments
- Rotate API keys regularly

### Wallet Security
- Never store private keys in the application
- Always use hardware wallets for deployment operations
- Implement proper transaction approval flows

### Smart Contract Security
- Audit all programs before mainnet deployment
- Use upgrade authorities carefully
- Implement emergency pause mechanisms

## Monitoring & Maintenance

### Application Monitoring
- Set up uptime monitoring (e.g., UptimeRobot, Pingdom)
- Monitor RPC endpoint performance
- Track error rates and user issues

### Solana Program Monitoring
- Monitor program account changes
- Track transaction success rates
- Set up alerts for unusual activity

### Updates & Upgrades
- Test all updates thoroughly on devnet first
- Use semantic versioning
- Maintain changelog
- Communicate changes to users

## Rollback Procedure

If you need to rollback:

1. **Frontend Rollback**
   - Redeploy previous version from git
   - Or use hosting provider's rollback feature

2. **Program Rollback**
   - If programs are upgradeable, deploy previous version
   - Otherwise, deploy fixed version

## Support & Resources

- **Solana Documentation:** https://docs.solana.com
- **Anchor Documentation:** https://anchor-lang.com
- **Wallet Adapter:** https://github.com/solana-labs/wallet-adapter

## Troubleshooting

### Build Errors
```bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build:production
```

### Connection Issues
- Verify RPC endpoint is accessible
- Check CORS configuration
- Ensure wallet is on mainnet

### Transaction Failures
- Check SOL balance for fees
- Verify program accounts exist
- Check program logs: `solana logs <SIGNATURE>`

## Configuration Summary

**Default Network:** Solana Mainnet Beta

**Configuration Files:**
- `Anchor.toml` - Anchor configuration (cluster: mainnet)
- `src/utils/constants.ts` - Frontend constants (defaults to mainnet)
- `src/main.tsx` - Wallet adapter setup (defaults to mainnet)
- `.env.production` - Production environment variables

**Build Commands:**
- `npm run build:production` - Build for production
- `npm run build:devnet` - Build for devnet (testing)
- `npm run preview:production` - Preview production build

## Next Steps

1. Complete the Pre-Deployment Checklist
2. Update all environment variables
3. Run a production build
4. Deploy to your chosen hosting platform
5. Verify functionality on mainnet
6. Monitor for issues

---

**Remember:** Always test thoroughly on devnet before deploying to mainnet. Mainnet transactions are irreversible and cost real SOL.
