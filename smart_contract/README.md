# SendCrypto – smart contract (Hardhat)

## Deploy to Sepolia (testnet)

1. Install deps: `npm install`
2. Copy env: copy `.env.example` to `.env` and set:
   - `SEPOLIA_RPC_URL` — e.g. Alchemy / Infura Sepolia URL, or `https://rpc.sepolia.org`
   - `PRIVATE_KEY` — deployer wallet (with Sepolia ETH from a [faucet](https://sepoliafaucet.com/))
3. `npm run compile`
4. `npm run deploy:sepolia`
5. Copy the printed `VITE_CONTRACT_ADDRESS=0x...` into `../client/.env` and restart the Vite app.

### `insufficient funds` / `have 0 want …`

That is **not** a Solidity bug. The address derived from `PRIVATE_KEY` has **0 Sepolia ETH** on the network. You must use a faucet to send **test ETH to that same address** (the one that matches your key), then run `npm run deploy:sepolia` again. The deploy script will fail early with a short message if the balance is still too low.

### Local deploy (no ETH required)

`npm run deploy:local` deploys to the in-memory **Hardhat** network only (good for a quick compile/deploy sanity check; **not** what MetaMask or your production Vite app uses).

## Other commands

```shell
npx hardhat accounts
npx hardhat compile
npx hardhat test
npx hardhat node
npx hardhat help
```
