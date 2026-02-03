import { useEffect, useState } from "react";
import { ethers } from "ethers";
import ABI from "./abi/Pharma.json";
import "./App.css";

const CONTRACT_ADDRESS = "0xcD18DFE3e1b6a58294C97B9Db0EF691f7bEfC54B";

function App() {
  const [account, setAccount] = useState("");
  const [contract, setContract] = useState(null);

  const [addr, setAddr] = useState("");
  const [drugName, setDrugName] = useState("");
  const [expiryDays, setExpiryDays] = useState("");

  const [productId, setProductId] = useState("");
  const [place, setPlace] = useState("");

  const [product, setProduct] = useState(null);
  const [history, setHistory] = useState([]);
  const [logs, setLogs] = useState([]);

  async function connectWallet() {
    if (!window.ethereum) {
      alert("Install MetaMask");
      return;
    }

    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const accounts = await provider.send("eth_requestAccounts", []);

    const pharmaContract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);

    setAccount(accounts[0]);
    setContract(pharmaContract);
  }

  const addFactory = async () => (await contract.addFactory(addr)).wait();
  const addTruck = async () => (await contract.addTruck(addr)).wait();
  const addWarehouse = async () => await contract.addWarehouse(addr);
  const addPharmacy = async () => (await contract.addPharmacy(addr)).wait();

  async function createProduct() {
    const tx = await contract.createProduct(drugName, expiryDays);
    await tx.wait();
  }
  async function dropAtWarehouse() {
    const tx = await contract.dropAtWarehouse(productId, place);
    await tx.wait();
  }
  async function confirmWarehouse() {
    const tx = await contract.confirmWarehouse(productId, place);
    await tx.wait();
  }

  async function confirmPharmacy() {
    const tx = await contract.confirmPharmacy(productId, place);
    await tx.wait();
  }

  async function loadProduct() {
    const p = await contract.getProduct(productId);
    setProduct({
      drugName: p[0],
      company: p[1],
      manufactured: new Date(Number(p[2]) * 1000).toLocaleString(),
      expiry: new Date(Number(p[3]) * 1000).toLocaleString(),
      warehouseBy: p[4],
      pharmacyBy: p[5],
    });
  }

  async function loadHistory() {
    const h = await contract.getMovementHistory(productId);

    setHistory(
      h.map((m) => ({
        place: m.place,
        by: m.confirmBy,
        role: m.role,
        time: new Date(Number(m.time) * 1000).toLocaleString(),
      })),
    );
  }

  useEffect(() => {
    if (!contract) return;

    contract.on("ProductCreated", (id, factory) => {
      setLogs((perv) => [...perv, `Product ${id} created by ${factory}`]);
    });

    contract.on("ProductMoved", (id, place, by, role) => {
      setLogs((prev) => [
        ...prev,
        `Product ${id} moved to ${place} by ${role}`,
      ]);
    });

    contract.on("ProductVerified", (id, verifier, role) => {
      setLogs((prev) => [...prev, `Product ${id} verified by ${role}`]);
    });

    return () => {
      contract.removeAllListeners();
    };
  }, [contract]);

  return (
    <div className="app">
      <h2>Pharma Supply Chain dApp</h2>

      <button className="primary" onClick={connectWallet}>
        {account ? "Wallet Connected" : "Connect Wallet"}
      </button>

      <p>
        <b>Account:</b>
        {account}
      </p>
      <hr />
      <h3>Admin-Assign Roles</h3>
      <input placeholder="Address" onChange={(e) => setAddr(e.target.value)} />
      <button className="secondary" onClick={addFactory}>Add Factory</button>
      <button className="secondary" onClick={addTruck}>Add Truck</button>
      <button className="secondary" onClick={addWarehouse}>Add Warehouse</button>
      <button className="secondary" onClick={addPharmacy}>Add Pharmacy</button>

      <hr />

      <h3>Factory - Create Product</h3>
      <input
        placeholder="Drug Name"
        onChange={(e) => setDrugName(e.target.value)}
      />
      <input
        placeholder="Expiry Days"
        onChange={(e) => setExpiryDays(e.target.value)}
      />
      <button className="primary" onClick={createProduct}>Create</button>

      <hr />

      <h3>Truck – Drop at Warehouse</h3>
      <input
        placeholder="Product ID"
        onChange={(e) => setProductId(e.target.value)}
      />
      <input
        placeholder="Warehouse Place"
        onChange={(e) => setPlace(e.target.value)}
      />
      <button className="primary" onClick={dropAtWarehouse}>Drop</button>

      <hr />

      <h3>Warehouse – Confirm</h3>
      <button className="primary" onClick={confirmWarehouse}>Confirm Warehouse</button>

      <hr />

      <h3>Pharmacy – Confirm</h3>
      <input
        placeholder="Pharmacy Place"
        onChange={(e) => setPlace(e.target.value)}
      />
      <button className="primary" onClick={confirmPharmacy}>Confirm Pharmacy</button>

      <hr />
      <h3>View Product</h3>
      <button className="primary" onClick={loadProduct}>Load Product</button>
      {product && <pre>{JSON.stringify(product, null, 2)}</pre>}
      <h3>Movement History</h3>
      <button className="primary" onClick={loadHistory}>Load History</button>
      <ul>
        {history.map((h, i) => (
          <li key={i}>
            <b>{h.role}</b> → {h.place} <br />
            By: {h.by} <br />
            Time: {h.time}
          </li>
        ))}
      </ul>

      <hr />

      <h3>Live Events</h3>
      <ul>
        {logs.map((l, i) => (
          <li key={i}>{l}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
