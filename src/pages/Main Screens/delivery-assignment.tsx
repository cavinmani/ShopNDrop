"use client";

import React, { useState } from "react";
import styles from "../../styles/delivery-assignment.module.scss";

interface DeliveryPerson {
  sNo: number;
  name: string;
  email: string;
  mobile: string;
  orders: number;
  available: boolean;
}

const mockDelivery: DeliveryPerson[] = [
  { sNo: 1, name: "SandhieepVid", email: "sandhieep@gmail.com", mobile: "8248638983", orders: 0, available: true },
  { sNo: 2, name: "Mathan",       email: "mathavgm8@gmail.com",  mobile: "8056898468", orders: 0, available: true },
  { sNo: 3, name: "Cavin",        email: "cavinvgm@gmail.com",   mobile: "9677723108", orders: 0, available: true },
];

function getInitial(name: string) {
  return name.charAt(0).toUpperCase();
}

const avatarColors = ["#8b5cf6", "#ec4899", "#f59e0b", "#10b981", "#3b82f6", "#ef4444"];

function getAvatarColor(name: string) {
  const idx = name.charCodeAt(0) % avatarColors.length;
  return avatarColors[idx];
}

export default function DeliveryAssignment() {
  const [riders, setRiders] = useState<DeliveryPerson[]>(mockDelivery);
  const [showEntries, setShowEntries] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(riders.length / showEntries));
  const paginated = riders.slice((currentPage - 1) * showEntries, currentPage * showEntries);

  const toggleAvailability = (sNo: number) => {
    setRiders((prev) =>
      prev.map((r) => (r.sNo === sNo ? { ...r, available: !r.available } : r))
    );
  };

  return (
    <div className={styles.container}>
      {/* Header Row */}
      <div className={styles.headerRow}>
        <div className={styles.titleSection}>
          <h1>Delivery</h1>
          <p className={styles.subtitle}>Delivery Operators</p>
        </div>

        <div className={styles.actionControls}>
          <button className={styles.addNewBtn}>
            + Add New
          </button>

          <div className={styles.searchWrapper}>
            <span className={styles.searchIcon}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
              </svg>
            </span>
            <input className={styles.searchInput} type="text" placeholder="Search" />
          </div>

          <button className={styles.filterBtn}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
            </svg>
            Filter
          </button>
        </div>
      </div>

      {/* Table */}
      <div className={styles.tableCard}>
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>S No</th>
                <th>Profile Image</th>
                <th>Name</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Orders</th>
                <th>Availability Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={8} className={styles.emptyRow}>No delivery persons found.</td>
                </tr>
              ) : (
                paginated.map((rider) => (
                  <tr key={rider.sNo}>
                    <td className={styles.sNo}>{rider.sNo}</td>
                    <td>
                      <div
                        className={styles.avatar}
                        style={{ backgroundColor: getAvatarColor(rider.name) }}
                      >
                        {getInitial(rider.name)}
                      </div>
                    </td>
                    <td className={styles.riderName}>{rider.name}</td>
                    <td className={styles.email}>{rider.email}</td>
                    <td className={styles.mobile}>{rider.mobile}</td>
                    <td className={styles.orders}>{rider.orders}</td>
                    <td>
                      <label className={styles.toggleSwitch}>
                        <input
                          type="checkbox"
                          checked={rider.available}
                          onChange={() => toggleAvailability(rider.sNo)}
                        />
                        <span className={styles.slider}></span>
                      </label>
                    </td>
                    <td>
                      <button className={styles.actionDotBtn}>···</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer Row */}
      <div className={styles.footerRow}>
        <div className={styles.showEntries}>
          Show
          <select
            className={styles.selectDropdown}
            value={showEntries}
            onChange={(e) => { setShowEntries(Number(e.target.value)); setCurrentPage(1); }}
          >
            {[5, 10, 25, 50].map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
          entries
        </div>

        <span className={styles.showingText}>
          Showing {riders.length === 0 ? 0 : (currentPage - 1) * showEntries + 1} to{" "}
          {Math.min(currentPage * showEntries, riders.length)} of {riders.length} entries
        </span>

        <div className={styles.pagination}>
          <button
            className={styles.pageBtn}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            &lt;
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              className={`${styles.pageBtn} ${currentPage === page ? styles.activePage : ""}`}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>
          ))}
          <button
            className={styles.pageBtn}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
          >
            &gt;
          </button>
        </div>
      </div>
    </div>
  );
}
