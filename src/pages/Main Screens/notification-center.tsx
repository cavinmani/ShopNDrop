"use client";

import React, { useState } from "react";
import styles from "../../styles/notification-center.module.scss";
import filterIcon from "../../assets/icons/fliter.png";

interface NotificationItem {
  id: number;
  bannerType: "green" | "placeholder" | "nature";
  dateSent: string;
  title: string;
  audience: string;
  lastResent: string;
  status: boolean;
}

export default function NotificationCenter() {
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 1,
      bannerType: "green",
      dateSent: "08-06-2026 01:46PM",
      title: "Testing",
      audience: "Customers",
      lastResent: "08-06-2026 03:52PM",
      status: true,
    },
    {
      id: 2,
      bannerType: "placeholder",
      dateSent: "05-06-2026 10:32AM",
      title: "adas",
      audience: "Customers",
      lastResent: "—",
      status: true,
    },
    {
      id: 3,
      bannerType: "nature",
      dateSent: "05-06-2026 10:31AM",
      title: "as",
      audience: "Customers",
      lastResent: "05-06-2026 10:32AM",
      status: false,
    },
  ]);

  const handleToggle = (id: number) => {
    setNotifications(
      notifications.map((item) =>
        item.id === id ? { ...item, status: !item.status } : item
      )
    );
  };

  return (
    <div className={styles.container}>
      {/* Header Row */}
      <div className={styles.headerRow}>
        <div className={styles.titleSection}>
          <h1>Notifications</h1>
          <p className={styles.subtitle}>Manage Notifications</p>
        </div>

        <div className={styles.actionControls}>
          <button className={styles.createBtn}>
            <span className={styles.plus}>+</span> Create New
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
            <img src={filterIcon.src} alt="Filter" width="16" height="16" />
            Filter
          </button>
        </div>
      </div>

      {/* Notifications Table Card */}
      <div className={styles.tableCard}>
        <h2 className={styles.tableTitle}>Notifications List Sent</h2>

        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th style={{ width: "80px" }}>S No</th>
                <th style={{ width: "120px" }}>Banner</th>
                <th>Date Sent</th>
                <th>Title</th>
                <th>Audience</th>
                <th>Last Resent</th>
                <th>Availability Status</th>
                <th style={{ width: "100px", textAlign: "right" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {notifications.map((item, index) => (
                <tr key={item.id}>
                  <td className={styles.sNo}>{index + 1}</td>
                  <td>
                    <div className={styles.bannerContainer}>
                      {item.bannerType === "green" ? (
                        <div className={`${styles.banner} ${styles.greenBanner}`} />
                      ) : item.bannerType === "nature" ? (
                        <div className={`${styles.banner} ${styles.natureBanner}`} />
                      ) : (
                        <div className={`${styles.banner} ${styles.placeholderBanner}`}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={styles.placeholderIcon}>
                            <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                            <circle cx="9" cy="9" r="2" />
                            <path d="m21 15-3.08-3.08a2 2 0 0 0-2.83 0L9 18" />
                          </svg>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className={styles.dateCell}>{item.dateSent}</td>
                  <td className={styles.titleCell}>{item.title}</td>
                  <td>{item.audience}</td>
                  <td className={styles.dateCell}>{item.lastResent}</td>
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
            Showing 1 to 3 of 3 entries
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
