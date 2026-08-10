"use client";

import React, { useState } from "react";
import styles from "../styles/nav.module.scss";

// Import navbar icon assets from assets/navbar folder
import dashboardIcon from "../assets/navbar/dashboard.png";
import storeIcon from "../assets/navbar/store.png";
import productsIcon from "../assets/navbar/products.png";
import ordersIcon from "../assets/navbar/orders.png";
import notificationIcon from "../assets/navbar/notification.png";
import discountIcon from "../assets/navbar/discount.png";
import adminIcon from "../assets/navbar/admin.png";
import deliveryIcon from "../assets/navbar/delivery.png";
import chatIcon from "../assets/navbar/chat.png";
import customersIcon from "../assets/navbar/customers.png";
import ratingIcon from "../assets/navbar/rating.png";
import categoriesIcon from "../assets/navbar/categories.png";

interface NavItemSpec {
  id: string;
  name: string;
  target: string;
  icon: string;
  hasNotificationDot?: boolean;
}

interface NavbarProps {
  activeItem: string;
  onNavigate: (item: string) => void;
  onSignOut?: () => void;
}

export default function Navbar({ activeItem, onNavigate }: NavbarProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const navItems: NavItemSpec[] = [
    { id: "dashboard", name: "Dashboard", target: "Dashboard", icon: dashboardIcon.src },
    { id: "store", name: "Store", target: "Store", icon: storeIcon.src },
    { id: "products", name: "Products", target: "Product", icon: productsIcon.src },
    { id: "orders", name: "Orders", target: "Orders", icon: ordersIcon.src },
    { id: "notification", name: "Notification", target: "Notification", icon: notificationIcon.src },
    { id: "discount", name: "Discount", target: "Discount", icon: discountIcon.src },
    { id: "categories", name: "Categories", target: "Categories", icon: categoriesIcon.src },
    { id: "rating", name: "Rating / Review", target: "Rating / Review", icon: ratingIcon.src },
    { id: "customer", name: "Customer", target: "Customer", icon: customersIcon.src },
    { id: "adminUsers", name: "Admin Users", target: "Admin Users", icon: adminIcon.src },
  ];

  const renderIcon = (iconUrl: string) => {
    return (
      <span className={styles.iconWrapper}>
        <img src={iconUrl} alt="Nav icon" className={styles.iconImg} />
      </span>
    );
  };

  return (
    <aside className={`${styles.sidebarContainer} ${isExpanded ? styles.expanded : styles.collapsed}`}>
      {/* Sidebar Header / 3 lines toggle */}
      <div className={styles.sidebarHeader}>
        <button
          type="button"
          className={`${styles.toggleBtn} ${!isExpanded ? styles.collapsedToggle : ""}`}
          onClick={() => setIsExpanded(!isExpanded)}
          title={isExpanded ? "Collapse Menu" : "Expand Menu"}
          aria-label="Toggle Navigation Sidebar"
        >
          <span className={styles.hamburgerIcon}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </span>
          {isExpanded && <span className={styles.menuLabel}>Menu</span>}
        </button>
      </div>

      {/* Navigation items list */}
      <nav className={styles.navList}>
        {navItems.map((item) => {
          const isActive =
            activeItem === item.target ||
            activeItem === item.name ||
            (item.target === "Product" && activeItem === "Products");

          return (
            <button
              key={item.id}
              type="button"
              className={`${styles.navItem} ${isActive ? styles.active : ""}`}
              onClick={() => onNavigate(item.target)}
              title={item.name}
            >
              {isActive && <div className={styles.activeIndicatorBar} />}
              {renderIcon(item.icon)}
              {isExpanded && <span className={styles.navLabel}>{item.name}</span>}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
