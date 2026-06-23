"use client";

import React, { useState } from "react";
import styles from "../../styles/customer-management.module.scss";

interface CustomerItem {
  id: number;
  mobile: string;
  name: string;
  ordersCount: number;
  registeredDate: string;
  lastOrdered: string;
  status: boolean;
}

export default function CustomerManagement() {
  const [activeTab, setActiveTab] = useState<"Active" | "Blocked" | "Not Verified">("Active");
  const [customers, setCustomers] = useState<CustomerItem[]>([
    {
      id: 1,
      mobile: "918508416331",
      name: "Kumar",
      ordersCount: 0,
      registeredDate: "2026-06-20",
      lastOrdered: "N/A",
      status: true,
    },
    {
      id: 2,
      mobile: "918220652671",
      name: "Seenivasan",
      ordersCount: 0,
      registeredDate: "2026-06-17",
      lastOrdered: "N/A",
      status: true,
    },
    {
      id: 3,
      mobile: "918056951446",
      name: "Shrinivas",
      ordersCount: 0,
      registeredDate: "2026-06-17",
      lastOrdered: "N/A",
      status: true,
    },
    {
      id: 4,
      mobile: "919444638938",
      name: "Dinesh surya",
      ordersCount: 0,
      registeredDate: "2026-06-14",
      lastOrdered: "N/A",
      status: true,
    },
    {
      id: 5,
      mobile: "919150515672",
      name: "Moorthy",
      ordersCount: 0,
      registeredDate: "2026-06-14",
      lastOrdered: "N/A",
      status: true,
    },
  ]);

  const handleToggle = (id: number) => {
    setCustomers((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: !item.status } : item
      )
    );
  };

  return (
    <div className={styles.container}>
      {/* Header Row */}
      <div className={styles.headerRow}>
        <h1 className={styles.title}>Customers</h1>

        <div className={styles.actionControls}>
          <div className={styles.searchWrapper}>
            <span className={styles.searchIcon}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </span>
            <input type="text" placeholder="Search by name or mobile" className={styles.searchInput} />
          </div>

          <button className={styles.filterBtn}>
            Filter by date
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: 6 }}>
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </button>
        </div>
      </div>

      {/* Tabs Row */}
      <div className={styles.tabsRow}>
        <button
          className={`${styles.tab} ${activeTab === "Active" ? styles.activeTab : ""}`}
          onClick={() => setActiveTab("Active")}
        >
          Active <span className={styles.tabCount}>19</span>
        </button>
        <button
          className={`${styles.tab} ${activeTab === "Blocked" ? styles.activeTab : ""}`}
          onClick={() => setActiveTab("Blocked")}
        >
          Blocked <span className={styles.tabCount}>0</span>
        </button>
        <button
          className={`${styles.tab} ${activeTab === "Not Verified" ? styles.activeTab : ""}`}
          onClick={() => setActiveTab("Not Verified")}
        >
          Not Verified <span className={styles.tabCount}>0</span>
        </button>
      </div>

      {/* Customers Table Card */}
      <div className={styles.tableCard}>
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th style={{ width: "80px" }}>S No</th>
                <th>Mobile</th>
                <th>Name</th>
                <th>No of Orders</th>
                <th>Registered</th>
                <th>Last Ordered</th>
                <th>Customer Status</th>
                <th style={{ width: "80px", textAlign: "right" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((item, index) => (
                <tr key={item.id}>
                  <td className={styles.sNo}>{index + 1}</td>
                  <td className={styles.mobileCell}>{item.mobile}</td>
                  <td className={styles.customerName}>{item.name}</td>
                  <td>{item.ordersCount}</td>
                  <td>{item.registeredDate}</td>
                  <td>{item.lastOrdered}</td>
                  <td>
                    <label className={styles.toggleSwitch}>
                      <input
                        type="checkbox"
                        checked={item.status}
                        onChange={() => handleToggle(item.id)}
                      />
                      <span className={styles.slider} />
                    </label>
                  </td>
                  <td className={styles.actionCell}>
                    <button className={styles.moreBtn}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="1" /><circle cx="12" cy="5" r="1" /><circle cx="12" cy="19" r="1" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer Row */}
        <div className={styles.footerRow}>
          <div className={styles.info}>
            Showing 1 to 10 of 19 entries
          </div>

          <div className={styles.footerRight}>
            <div className={styles.showEntries}>
              <span>Show</span>
              <select className={styles.select} defaultValue="10">
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="50">50</option>
              </select>
              <span>entries</span>
            </div>

            <div className={styles.pagination}>
              <button className={`${styles.pageBtn} ${styles.disabled}`}>Prev</button>
              <button className={`${styles.pageBtn} ${styles.active}`}>1</button>
              <button className={styles.pageBtn}>2</button>
              <button className={styles.pageBtn}>Next</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
