summary-

This project is a **blockchain-based pharmaceutical supply chain system** designed to prevent fake or expired medicines. Each medicine is created on-chain by an approved factory and given a permanent digital identity that cannot be changed later.

The system uses **role-based access control** to separate responsibilities. An admin registers factories, trucks, warehouses, and pharmacies. Factories create products, trucks transport them, warehouses verify delivery locations, and pharmacies confirm final receipt before selling.

Each product stores important data such as **drug name, manufacturer address, manufacturing time, expiry date, warehouse location, and pharmacy location**. Blockchain time is used to ensure expired medicines cannot be moved or verified.

Security is enforced by allowing **only the correct role** to perform each action. This prevents one user from pretending to be a factory, truck, or pharmacy, and ensures that every step matches real-world supply chain behavior.
