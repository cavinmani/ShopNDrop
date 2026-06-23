"use client";

import React, { useState } from "react";
import styles from "../../styles/admin-users-settings.module.scss";

interface AdminUser {
  id: number;
  name: string;
  email: string;
  mobile: string;
  status: boolean;
}

export default function AdminUsersSettings() {
  const [admins, setAdmins] = useState<AdminUser[]>([
    { id: 1, name: "soundar", email: "soundirapandian786@gmail.com", mobile: "8489970333", status: true },
    { id: 2, name: "mathankumar", email: "mathanvgm8@gmail.com", mobile: "8056898457", status: true },
    { id: 3, name: "snekha", email: "sne@gmail.com", mobile: "9080962676", status: true },
    { id: 4, name: "Sabarish", email: "sabarish22@gmail.com", mobile: "7010744328", status: true },
    { id: 5, name: "Sathish", email: "sathiskkumar@gmail1.com", mobile: "7010588623", status: true },
  ]);

  const handleToggle = (id: number) => {
    setAdmins((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: !item.status } : item
      )
    );
  };

  // Avatar background colors helper based on first letter
  const getAvatarBg = (name: string) => {
    const firstLetter = name.charAt(0).toUpperCase();
    if (firstLetter === "S") return "#5e50a1"; // deep purple matching mockup
    if (firstLetter === "M") return "#5e50a1"; // deep purple matching mockup
    return "#5e50a1"; // fallback purple
  };

  return (
    <div className={styles.container}>
      {/* Header Row */}
      <div className={styles.headerRow}>
        <div className={styles.titleSection}>
          <h1>Admin Users</h1>
          <p className={styles.subtitle}>Master Admin Users</p>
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
            <input type="text" placeholder="Search" className={styles.searchInput} />
          </div>

          <button className={styles.filterBtn}>
            Filter
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: 6 }}>
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
            </svg>
          </button>
        </div>
      </div>

      {/* Admin Table Card */}
      <div className={styles.tableCard}>
        <h2 className={styles.tableTitle}>Admin Users</h2>

        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th style={{ width: "80px" }}>S No</th>
                <th style={{ width: "120px" }}>Profile Image</th>
                <th>Name</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Availability Status</th>
                <th style={{ width: "100px", textAlign: "right" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {admins.map((item, index) => (
                <tr key={item.id}>
                  <td className={styles.sNo}>{index + 1}</td>
                  <td>
                    <div
                      className={styles.avatar}
                      style={{ backgroundColor: getAvatarBg(item.name) }}
                    >
                      {item.name.charAt(0).toUpperCase()}
                    </div>
                  </td>
                  <td className={styles.adminName}>{item.name}</td>
                  <td className={styles.emailCell}>{item.email}</td>
                  <td className={styles.mobileCell}>{item.mobile}</td>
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
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="20">20</option>
              <option value="50">50</option>
            </select>
            <span>entries</span>
          </div>

          <div className={styles.info}>
            Showing 1 to 5 of 12 entries
          </div>

          <div className={styles.pagination}>
            <button className={`${styles.pageBtn} ${styles.disabled}`}>&lt;</button>
            <button className={`${styles.pageBtn} ${styles.active}`}>1</button>
            <button className={styles.pageBtn}>2</button>
            <button className={styles.pageBtn}>&gt;</button>
          </div>
        </div>
      </div>
    </div>
  );
}
