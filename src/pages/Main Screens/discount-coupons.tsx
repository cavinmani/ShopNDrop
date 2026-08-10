"use client";

import React, { useState } from "react";
import styles from "../../styles/discount-coupons.module.scss";
import filterIcon from "../../assets/icons/fliter.png";

interface DiscountItem {
  id: number;
  for: string;
  name: string;
  type: string;
  date: string;
  createdBy: string;
  status: boolean;
}

export default function DiscountCoupons() {
  const [discounts, setDiscounts] = useState<DiscountItem[]>([
    {
      id: 1,
      for: "Stores",
      name: "Buy 1 Get 1",
      type: "Free Item",
      date: "17-06-2026 - 18-06-2026",
      createdBy: "ADMIN",
      status: true,
    },
    {
      id: 2,
      for: "Stores",
      name: "BUY 1 GET 1 BURGER",
      type: "Free Item",
      date: "17-06-2026 - 30-06-2026",
      createdBy: "ADMIN",
      status: true,
    },
  ]);

  const handleToggle = (id: number) => {
    setDiscounts((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: !item.status } : item
      )
    );
  };

  return (
    <div className={styles.container}>
      {/* Header Row */}
      <div className={styles.headerRow}>
        <div className={styles.titleSection}>
          <h1>Discount Offers</h1>
          <p className={styles.subtitle}>Offers Section</p>
        </div>

        <div className={styles.actionControls}>
          <button className={styles.createBtn}>
            <span className={styles.plus}>+</span> Add New
          </button>

          <div className={styles.searchWrapper}>
            <span className={styles.searchIcon}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </span>
            <input type="text" placeholder="Search discount" className={styles.searchInput} />
          </div>

          <button className={styles.filterBtn}>
            <img src={filterIcon.src} alt="Filter" width="16" height="16" />
            Filter
          </button>
        </div>
      </div>

      {/* Discount Table Card */}
      <div className={styles.tableCard}>
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th style={{ width: "80px" }}>S No</th>
                <th>For</th>
                <th>Discount Name</th>
                <th>Type</th>
                <th>Date</th>
                <th>Created By</th>
                <th>Availability Status</th>
                <th style={{ width: "100px", textAlign: "right" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {discounts.map((item, index) => (
                <tr key={item.id}>
                  <td className={styles.sNo}>{index + 1}</td>
                  <td>{item.for}</td>
                  <td className={styles.discountName}>{item.name}</td>
                  <td>
                    <span className={styles.typeBadge}>{item.type}</span>
                  </td>
                  <td className={styles.dateCell}>{item.date}</td>
                  <td>
                    <span className={styles.adminBadge}>{item.createdBy}</span>
                  </td>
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
                    <button className={styles.moreBtn}>•••</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer Row */}
        <div className={styles.footerRow}>
          <div className={styles.showEntries}>
            <span>Show</span>
            <select className={styles.select} defaultValue="10">
              {["5", "10", "25", "50", "75", "100"].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
            <span>entries</span>
          </div>

          <div className={styles.info}>
            Showing 1 to 2 of 2 entries
          </div>

          <div className={styles.pagination}>
            <button className={`${styles.pageBtn} ${styles.disabled}`}>&lt;</button>
            <button className={`${styles.pageBtn} ${styles.active}`}>1</button>
            <button className={`${styles.pageBtn} ${styles.disabled}`}>&gt;</button>
          </div>
        </div>
      </div>
    </div>
  );
}
