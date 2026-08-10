"use client";

import React, { useState } from "react";
import styles from "../../styles/orders-registry.module.scss";

export default function OrdersRegistry() {
  const [orders, setOrders] = useState([
    { id: "ORD-9901", customer: "Sarah Jenkins", items: "3x Organic Milk, 1x Avocados", total: "$28.45", date: "2026-06-22 15:40", active: true },
    { id: "ORD-9902", customer: "Liam Neeson", items: "1x Ribeye Steak, 2x Soda", total: "$42.12", date: "2026-06-22 14:15", active: true },
    { id: "ORD-9903", customer: "Emily Blunt", items: "4x Greek Yogurt, 1x Honey", total: "$19.80", date: "2026-06-22 11:30", active: true },
    { id: "ORD-9904", customer: "Robert Downey", items: "2x Protein Powder", total: "$119.98", date: "2026-06-22 09:05", active: false },
  ]);

  const handleToggle = (id: string) => {
    setOrders(
      orders.map((o) => (o.id === id ? { ...o, active: !o.active } : o))
    );
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Orders Registry</h1>
        <div className={styles.actions}>
          <button className={styles.btn}>Export Registry</button>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <span className={styles.label}>Today's Total Orders</span>
          <span className={styles.value}>142 Orders</span>
          <span className={styles.change}>+18.2% from yesterday</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.label}>Pending Dispatch</span>
          <span className={styles.value}>12 Orders</span>
          <span className={styles.change}>Avg. wait 14 mins</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.label}>Today's Net Revenue</span>
          <span className={styles.value}>$5,840.50</span>
          <span className={styles.change}>+8.4% weekly growth</span>
        </div>
      </div>

      <div className={styles.contentCard}>
        <h2 className={styles.cardTitle}>Real-time Orders Log</h2>
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Purchased Items</th>
                <th>Total Value</th>
                <th>Transaction Date</th>
                <th>Availability Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td style={{ fontWeight: 700 }}>{order.customer}</td>
                  <td>{order.items}</td>
                  <td>{order.total}</td>
                  <td>{order.date}</td>
                  <td>
                    <label className={styles.toggleSwitch}>
                      <input
                        type="checkbox"
                        checked={order.active}
                        onChange={() => handleToggle(order.id)}
                      />
                      <span className={styles.slider} />
                    </label>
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

          <div style={{ fontSize: "0.8rem", color: "#747d8c" }}>
            Showing 1 to 4 of 4 entries
          </div>
        </div>
      </div>
    </div>
  );
}
