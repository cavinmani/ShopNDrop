"use client";

import React, { useState } from "react";
import styles from "../../styles/rating-review.module.scss";

export default function RatingReview() {
  const [reviews, setReviews] = useState([
    { id: "R-701", customer: "Alice Cooper", item: "Premium Olive Oil", score: "★★★★★", review: "Incredibly fresh and flavorful! Will buy again.", active: true },
    { id: "R-702", customer: "Bruce Wayne", item: "Organic Coconut Water", score: "★★★★☆", review: "Taste is solid, but the price is slightly steep.", active: true },
    { id: "R-703", customer: "Clark Kent", item: "Fresh Hass Avocados", score: "★★★☆☆", review: "Some of them were a bit overripe. Delivery was quick though.", active: true },
    { id: "R-704", customer: "Tony Stark", item: "Whole Grain Sourdough", score: "★☆☆☆☆", review: "Stale bread. Completely unedible. Refund requested.", active: false },
  ]);

  const handleToggle = (id: string) => {
    setReviews(
      reviews.map((r) => (r.id === id ? { ...r, active: !r.active } : r))
    );
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Rating / Review System</h1>
        <div className={styles.actions}>
          <button className={styles.btn}>Moderate Reviews</button>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <span className={styles.label}>Average Shop Rating</span>
          <span className={styles.value}>4.68 Stars</span>
          <span className={styles.change}>Based on 4,890 feedback logs</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.label}>Pending Moderation</span>
          <span className={styles.value}>14 Reviews</span>
          <span className={styles.change} style={{ color: "#f59e0b" }}>Requires review today</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.label}>Positive Feedback Ratio</span>
          <span className={styles.value}>94.2%</span>
          <span className={styles.change} style={{ color: "#10b981" }}>+1.1% customer happiness</span>
        </div>
      </div>

      <div className={styles.contentCard}>
        <h2 className={styles.cardTitle}>Recent Customer Reviews</h2>
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Review ID</th>
                <th>Customer</th>
                <th>Product Item</th>
                <th>Score</th>
                <th>Comment</th>
                <th>Availability Status</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((rev) => (
                <tr key={rev.id}>
                  <td>{rev.id}</td>
                  <td style={{ fontWeight: 700 }}>{rev.customer}</td>
                  <td>{rev.item}</td>
                  <td style={{ color: "#f1c40f", fontSize: "1rem" }}>{rev.score}</td>
                  <td>"{rev.review}"</td>
                  <td>
                    <label className={styles.toggleSwitch}>
                      <input
                        type="checkbox"
                        checked={rev.active}
                        onChange={() => handleToggle(rev.id)}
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
