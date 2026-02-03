# 🧪 Pharma Supply Chain dApp

A blockchain-based pharmaceutical supply chain system that tracks medicines from factory to pharmacy to prevent fake or expired drugs.
It uses role-based access control, immutable movement history, and a React frontend connected via ABI.

## 🚀 What This Project Does

-> Only authorized factories can create medicines

-> Trucks, warehouses, and pharmacies have separate roles

-> Every movement is recorded permanently on-chain

-> Full product history can be verified by anyone

-> Frontend updates live using blockchain events

### 🔐 Smart Contract Flow

-> Admin assigns roles (factory, truck, warehouse, pharmacy)

-> Factory creates product (drug name, expiry, manufacturer)

-> Truck moves product to warehouse

-> Warehouse confirms delivery

-> Pharmacy confirms final receipt

-> Anyone can verify product details and movement history

All actions are enforced by on-chain roles and timestamps.

#### 💻 Frontend Features

-> MetaMask wallet connection

-> Admin panel for role assignment

-> Factory panel to create products

-> Truck, warehouse, pharmacy panels for confirmations

-> Product viewer (expiry, manufacturer, verification)

-> Full movement history timeline

-> Live blockchain event feed

##### ⚙️ Setup & Run (Frontend)

```1️⃣ Create React App
npm create vite@latest pharma-frontend
cd pharma-frontend
npm install

2️⃣ Install Dependencies
npm install ethers

3️⃣ Add Contract ABI

Compile the smart contract (Remix / Hardhat)

Copy the ABI

Paste it into:

src/abi/Pharma.json

4️⃣ Add Contract Address

In App.js:

const CONTRACT_ADDRESS = "0xYOUR_DEPLOYED_CONTRACT_ADDRESS";

5️⃣ Run Frontend
npm run dev
```

###### 📦 Smart Contract Deployment

Deploy the Pharma contract using Remix or Hardhat

The deployer wallet becomes admin

Use the frontend admin panel to assign roles
