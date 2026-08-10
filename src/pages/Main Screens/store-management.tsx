"use client";

import React, { useState } from "react";
import styles from "../../styles/store-management.module.scss";
import StoreForm from "../../components/Storeform";
import filterIcon from "../../assets/icons/fliter.png";

interface StoreEntry {
  sNo: number;
  id: string;
  type: string;
  name: string;
  contact: string;
  email: string;
  mobile: string;
  available: boolean;
}

export default function StoreManagement() {
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>("Active");
  const [searchVal, setSearchVal] = useState<string>("");
  const [entriesLimit, setEntriesLimit] = useState<number>(5);

  // Initial stores list matching the user's mockup image
  const [stores, setStores] = useState<StoreEntry[]>([
    {
      sNo: 1,
      id: "STR28",
      type: "Restaurant",
      name: "A2B",
      contact: "Cavin",
      email: "cavin@gmail.com",
      mobile: "9677723108",
      available: true,
    },
    {
      sNo: 2,
      id: "STR52",
      type: "Fruits & Vegetables",
      name: "MathanTest",
      contact: "mathan",
      email: "mathanvgm8@gmail.com",
      mobile: "8056898453",
      available: true,
    },
    {
      sNo: 3,
      id: "STR23",
      type: "Restaurant",
      name: "konar mess",
      contact: "kumar",
      email: "konar@gmail.com",
      mobile: "8046898458",
      available: true,
    },
    {
      sNo: 4,
      id: "STR20",
      type: "Furnitures",
      name: "ROYALOAK",
      contact: "madhan",
      email: "royoak@gmail.com",
      mobile: "9790982342",
      available: true,
    },
    {
      sNo: 5,
      id: "STR19",
      type: "Meat",
      name: "FreshtoHome",
      contact: "Tharun",
      email: "freshtohome@gmail.com",
      mobile: "6459781230",
      available: true,
    },
  ]);

  // Handle availability toggle change
  const handleToggle = (id: string) => {
    setStores(
      stores.map((store) =>
        store.id === id ? { ...store, available: !store.available } : store
      )
    );
  };

  const handleSaveStore = (storeData: any) => {
    if (storeData.storeName) {
      const newStore: StoreEntry = {
        sNo: stores.length + 1,
        id: `STR${Math.floor(10 + Math.random() * 89)}`,
        type: storeData.storeType || "Groceries",
        name: storeData.storeName,
        contact: storeData.contactName || "Admin",
        email: storeData.email || "store@gmail.com",
        mobile: storeData.mobileNumber || "9876543210",
        available: true,
      };
      setStores([newStore, ...stores]);
    }
    setShowAddForm(false);
  };

  if (showAddForm) {
    return (
      <StoreForm
        onCancel={() => setShowAddForm(false)}
        onSave={handleSaveStore}
      />
    );
  }

  return (
    <div className={styles.container}>
      {/* Top Header Section */}
      <div className={styles.headerRow}>
        <div className={styles.titleSection}>
          <h1>Store Management</h1>
        </div>

        <div className={styles.actionControls}>
          <button className={styles.addNewBtn} onClick={() => setShowAddForm(true)}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14"/><path d="M12 5v14"/>
            </svg>
            Add New
          </button>

          <div className={styles.searchWrapper}>
            <span className={styles.searchIcon}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
              </svg>
            </span>
            <input
              type="text"
              placeholder="Search"
              className={styles.searchInput}
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
            />
          </div>

          <button className={styles.filterBtn}>
            <img src={filterIcon.src} alt="Filter" width="16" height="16" />
            Filter
          </button>
        </div>
      </div>

      {/* Tabs Row */}
      <div className={styles.tabsRow}>
        <button
          className={`${styles.tab} ${activeTab === "Active" ? styles.activeTab : ""}`}
          onClick={() => setActiveTab("Active")}
        >
          Active
          <span className={styles.countPill}>16</span>
        </button>
        <button
          className={`${styles.tab} ${activeTab === "Inactive" ? styles.activeTab : ""}`}
          onClick={() => setActiveTab("Inactive")}
        >
          Inactive
          <span className={styles.countPill}>2</span>
        </button>
        <button
          className={`${styles.tab} ${activeTab === "Blocked" ? styles.activeTab : ""}`}
          onClick={() => setActiveTab("Blocked")}
        >
          Blocked
          <span className={styles.countPill}>0</span>
        </button>
      </div>

      {/* Stores Table */}
      <div className={styles.tableCard}>
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th style={{ width: "60px" }}>S No</th>
                <th>Store ID</th>
                <th>Store type</th>
                <th>Store name</th>
                <th>Contact person</th>
                <th>Email</th>
                <th>Mobile number</th>
                <th style={{ width: "160px" }}>Availability status</th>
                <th style={{ width: "80px" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {stores
                .filter(
                  (store) =>
                    store.name.toLowerCase().includes(searchVal.toLowerCase()) ||
                    store.id.toLowerCase().includes(searchVal.toLowerCase()) ||
                    store.contact.toLowerCase().includes(searchVal.toLowerCase())
                )
                .map((store) => (
                  <tr key={store.id}>
                    <td className={styles.sNo}>{store.sNo}</td>
                    <td className={styles.storeId}>{store.id}</td>
                    <td className={styles.storeType}>{store.type}</td>
                    <td className={styles.storeName}>{store.name}</td>
                    <td className={styles.contactPerson}>{store.contact}</td>
                    <td className={styles.email}>{store.email}</td>
                    <td className={styles.mobileNumber}>{store.mobile}</td>
                    <td>
                      <label className={styles.toggleSwitch}>
                        <input
                          type="checkbox"
                          checked={store.available}
                          onChange={() => handleToggle(store.id)}
                        />
                        <span className={styles.slider}></span>
                      </label>
                    </td>
                    <td>
                      <button className={styles.actionDotBtn} title="More Actions">
                        ...
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination Footer */}
      <div className={styles.footerRow}>
        <div className={styles.showEntries}>
          Show
          <select
            className={styles.selectDropdown}
            value={entriesLimit}
            onChange={(e) => setEntriesLimit(Number(e.target.value))}
          >
            {[5, 10, 25, 50, 75, 100].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
          entries
        </div>

        <div className={styles.showingText}>
          Showing 1 to 5 of 16 entries
        </div>

        <div className={styles.pagination}>
          <button className={styles.pageBtn} aria-label="Previous" disabled>
            &lt;
          </button>
          <button className={`${styles.pageBtn} ${styles.activePage}`}>1</button>
          <button className={styles.pageBtn}>2</button>
          <span className={styles.ellipsis}>...</span>
          <button className={styles.pageBtn}>4</button>
          <button className={styles.pageBtn} aria-label="Next">
            &gt;
          </button>
        </div>
      </div>
    </div>
  );
}
