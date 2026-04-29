# SendCrypto

Send ETH on the **Sepolia** testnet. Built with React, Tailwind, and Solidity.

This dApp follows the [Build Your First Web3 Project](https://www.youtube.com/watch?v=Wn_Kb3MR_cU&t=10192s) tutorial from *JavaScript Mastery* (originally Ropsten; this repo uses Sepolia).

## Run locally

**1. Contract (deploy to Sepolia)**

- In `smart_contract`, copy `.env.example` to `.env` and set `SEPOLIA_RPC_URL` and `PRIVATE_KEY` (wallet funded with Sepolia ETH from a faucet).
- `npm install` → `npm run compile` → `npm run deploy:sepolia`
- Copy the printed `VITE_CONTRACT_ADDRESS=0x...` line.

**2. Client**

- In `client`, create `.env` (see `client/.env.example`) and set `VITE_CONTRACT_ADDRESS` to the address from step 1.
- `npm install` → `npm run dev` and open the app URL (e.g. [http://localhost:3000](http://localhost:3000)).
- In MetaMask, use the **Sepolia** network, then use **Connect** and **Send**.

---

### [Live site](http://sendcrypto.greysonnn.com/) (may point at an older network)

![sc1](https://user-images.githubusercontent.com/25331809/156279503-71907a23-ee55-4f37-88f5-53d0f9810d05.PNG)

<img src="https://user-images.githubusercontent.com/25331809/151646686-d589f3b9-ca04-4466-a258-a61c9552759d.PNG" alt="screen-shot-1" title="screen-shot-1"/>
