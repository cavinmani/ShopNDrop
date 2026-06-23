"use client";

import React, { useState } from "react";
import styles from "../../styles/product-catalog.module.scss";

interface Product {
  sNo: number;
  image: string;
  productName: string;
  category: string;
  storeType: string;
  storeName: string;
  commissionPct: string;
  gstPct: string;
  mrpPrice: string;
  offerPrice: string;
  stockAvailable: number;
  available: boolean;
}

const mockProducts: Product[] = [
  {
    sNo: 1,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=80&h=80&fit=crop",
    productName: "Sample",
    category: "Fv Test",
    storeType: "Fruits & ...",
    storeName: "MathanTest",
    commissionPct: "0%",
    gstPct: "0%",
    mrpPrice: "₹20",
    offerPrice: "₹10",
    stockAvailable: 1,
    available: true,
  },
  {
    sNo: 2,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=80&h=80&fit=crop",
    productName: "Test",
    category: "Fv Test",
    storeType: "Fruits & ...",
    storeName: "MathanTest",
    commissionPct: "2%",
    gstPct: "0%",
    mrpPrice: "₹20",
    offerPrice: "₹10",
    stockAvailable: 0,
    available: false,
  },
  {
    sNo: 3,
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=80&h=80&fit=crop",
    productName: "Organic Juice",
    category: "Beverages",
    storeType: "Grocery",
    storeName: "FreshMart",
    commissionPct: "5%",
    gstPct: "12%",
    mrpPrice: "₹80",
    offerPrice: "₹65",
    stockAvailable: 14,
    available: true,
  },
  {
    sNo: 4,
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=80&h=80&fit=crop",
    productName: "Fresh Salad",
    category: "Produce",
    storeType: "Fruits & ...",
    storeName: "GreenLeaf",
    commissionPct: "3%",
    gstPct: "5%",
    mrpPrice: "₹45",
    offerPrice: "₹38",
    stockAvailable: 0,
    available: false,
  },
];

export default function ProductCatalog() {
  const [activeTab, setActiveTab] = useState<"Active" | "Pending" | "Rejected">("Active");
  const [showEntries, setShowEntries] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [refreshCount, setRefreshCount] = useState(58);

  const activeProd = products.filter((p) => p.available);
  const pendingProd: Product[] = [];
  const rejectedProd: Product[] = [];

  const displayProducts =
    activeTab === "Active" ? activeProd : activeTab === "Pending" ? pendingProd : rejectedProd;

  const totalPages = Math.max(1, Math.ceil(displayProducts.length / showEntries));
  const paginated = displayProducts.slice((currentPage - 1) * showEntries, currentPage * showEntries);

  const toggleSelect = (sNo: number) => {
    setSelectedIds((prev) =>
      prev.includes(sNo) ? prev.filter((id) => id !== sNo) : [...prev, sNo]
    );
  };

  const toggleAvailability = (sNo: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.sNo === sNo ? { ...p, available: !p.available } : p))
    );
  };

  return (
    <div className={styles.container}>
      {/* Header Row */}
      <div className={styles.headerRow}>
        <div className={styles.titleSection}>
          <div>
            <h1>Products</h1>
            <p className={styles.subtitle}>List of products in the store</p>
          </div>
          <div className={styles.refreshBadge}>
            <span className={styles.greenDot}></span>
            Auto-refresh in: {refreshCount}s
          </div>
        </div>

        <div className={styles.actionControls}>
          <button className={styles.addNewBtn}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
            </svg>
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

      {/* Tabs + Update Buttons */}
      <div className={styles.tabsControlRow}>
        <div className={styles.tabsRow}>
          {(["Active", "Pending", "Rejected"] as const).map((tab) => {
            const count = tab === "Active" ? activeProd.length : tab === "Pending" ? pendingProd.length : rejectedProd.length;
            return (
              <button
                key={tab}
                className={`${styles.tab} ${activeTab === tab ? styles.activeTab : ""}`}
                onClick={() => { setActiveTab(tab); setCurrentPage(1); }}
              >
                {tab}
                <span className={styles.countPill}>{count}</span>
              </button>
            );
          })}
        </div>

        <div className={styles.updateBtns}>
          <button className={styles.updateBtn}>Update Stock</button>
          <button className={styles.updateBtn}>Update Price</button>
        </div>
      </div>

      {/* Table */}
      <div className={styles.tableCard}>
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>
                  <input type="checkbox" onChange={() => {}} />
                </th>
                <th>S No</th>
                <th>Image</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Store Type</th>
                <th>Store Name</th>
                <th>Commission %</th>
                <th>GST %</th>
                <th>MRP Price</th>
                <th>Offer Price</th>
                <th>Stock Available</th>
                <th>Availability Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={14} className={styles.emptyRow}>No products found.</td>
                </tr>
              ) : (
                paginated.map((product) => (
                  <tr key={product.sNo} className={selectedIds.includes(product.sNo) ? styles.selectedRow : ""}>
                    <td>
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(product.sNo)}
                        onChange={() => toggleSelect(product.sNo)}
                      />
                    </td>
                    <td className={styles.sNo}>{product.sNo}</td>
                    <td>
                      <div className={styles.productImg}>
                        <img src={product.image} alt={product.productName} />
                      </div>
                    </td>
                    <td className={styles.productName}>{product.productName}</td>
                    <td>{product.category}</td>
                    <td>{product.storeType}</td>
                    <td className={styles.storeName}>{product.storeName}</td>
                    <td className={styles.commission}>{product.commissionPct}</td>
                    <td className={styles.gst}>{product.gstPct}</td>
                    <td>{product.mrpPrice}</td>
                    <td className={styles.offerPrice}>{product.offerPrice}</td>
                    <td className={product.stockAvailable === 0 ? styles.stockZero : styles.stockPositive}>
                      {product.stockAvailable}
                    </td>
                    <td>
                      <label className={styles.toggleSwitch}>
                        <input
                          type="checkbox"
                          checked={product.available}
                          onChange={() => toggleAvailability(product.sNo)}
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
          Showing {displayProducts.length === 0 ? 0 : (currentPage - 1) * showEntries + 1} to{" "}
          {Math.min(currentPage * showEntries, displayProducts.length)} of {displayProducts.length} entries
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
