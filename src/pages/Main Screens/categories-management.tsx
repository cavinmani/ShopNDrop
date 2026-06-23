"use client";

import React from "react";
import styles from "../../styles/categories-management.module.scss";

export default function CategoriesManagement() {
  const categories = [
    { code: "CAT-01", name: "Fresh Produce", count: "1,240 items", priority: "Priority 1", status: "Visible" },
    { code: "CAT-02", name: "Bakery & Bread", count: "482 items", priority: "Priority 2", status: "Visible" },
    { code: "CAT-03", name: "Dairy & Eggs", count: "904 items", priority: "Priority 3", status: "Visible" },
    { code: "CAT-04", name: "Pantry Staples", count: "1,450 items", priority: "Priority 4", status: "Visible" },
    { code: "CAT-05", name: "Seasonal / Promo", count: "30 items", priority: "Priority 5", status: "Hidden" },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Categories Management</h1>
        <div className={styles.actions}>
          <button className={styles.btn}>+ Add Category</button>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <span className={styles.label}>Total Departments</span>
          <span className={styles.value}>16 Categories</span>
          <span className={styles.change}>15 visible in client app</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.label}>Catalog Coverage</span>
          <span className={styles.value}>100% Mapped</span>
          <span className={styles.change} style={{ color: "#10b981" }}>No uncategorized items</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.label}>Avg. Items per Cat.</span>
          <span className={styles.value}>256 Items</span>
          <span className={styles.change} style={{ color: "#10b981" }}>Healthy density</span>
        </div>
      </div>

      <div className={styles.contentCard}>
        <h2 className={styles.cardTitle}>Store Categories Roster</h2>
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Category Code</th>
                <th>Category Name</th>
                <th>Mapped Items</th>
                <th>Display Priority</th>
                <th>Client App Visibility</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat) => (
                <tr key={cat.code}>
                  <td>{cat.code}</td>
                  <td style={{ fontWeight: 700 }}>{cat.name}</td>
                  <td>{cat.count}</td>
                  <td>{cat.priority}</td>
                  <td>
                    <span className={`${styles.badge} ${styles[cat.status.toLowerCase()]}`}>
                      {cat.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
