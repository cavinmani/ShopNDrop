"use client";

import React, { useState, useEffect } from "react";
import styles from "../../styles/home.module.scss";

// Components
import Navbar from "../../components/Navbar";
import Topbar from "../../components/Topbar";
import StoreManagement from "./store-management";
import ProductCatalog from "./product-catalog";
import OrdersRegistry from "./orders-registry";
import NotificationCenter from "./notification-center";
import DiscountCoupons from "./discount-coupons";
import RatingReview from "./rating-review";
import AdminUsersSettings from "./admin-users-settings";
import DeliveryAssignment from "./delivery-assignment";
import CustomerManagement from "./customer-management";
import ChatSupport from "./chat-support";

// Types
interface TaskCard {
  id: string;
  title: string;
  avatarUrl?: string;
  isPlusAvatar?: boolean;
  hasCheckmarks?: boolean;
  hasCalendar?: boolean;
  hasDots?: boolean;
  isDark?: boolean;
  isOutline?: boolean;
}

interface SuggestedKnowledgeItem {
  id: string;
  subject: string;
  status: "Executed" | "Scheduled";
  startDate: string;
  endDate: string;
  assignedUser: {
    name: string;
    avatarUrl: string;
  };
}

import { isAuthenticated, logout } from "../../utils/auth";

export default function Home() {
  const [activeNav, setActiveNav] = useState<string>("Dashboard");
  const [activeTab, setActiveTab] = useState<string>("Cases");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Load active navigation tab from URL or localStorage on mount & verify auth
  useEffect(() => {
    if (typeof window !== "undefined") {
      if (!isAuthenticated()) {
        window.location.href = "/login";
        return;
      }

      const urlParams = new URLSearchParams(window.location.search);
      const tabFromUrl = urlParams.get("tab");
      const savedNav = localStorage.getItem("admin_active_nav");
      if (tabFromUrl) {
        setActiveNav(tabFromUrl);
      } else if (savedNav) {
        setActiveNav(savedNav);
      }
    }
  }, []);

  // Handler to navigate and persist tab state
  const handleNavigate = (item: string) => {
    setActiveNav(item);
    if (typeof window !== "undefined") {
      localStorage.setItem("admin_active_nav", item);
      const url = new URL(window.location.href);
      url.searchParams.set("tab", item);
      window.history.replaceState({}, "", url.toString());
    }
  };

  const handleSignOut = () => {
    logout();
    window.location.href = "/login";
  };

  // Mock data for the columns
  const caseAllocationCards: TaskCard[] = [
    {
      id: "ca-1",
      title: "Allocate Case to User!",
      avatarUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop",
      hasCheckmarks: true,
      hasCalendar: true,
    },
    {
      id: "ca-2",
      title: "Acknowledge Case receipt to customer!",
      avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      hasCheckmarks: true,
      hasCalendar: true,
    },
  ];

  const issueIdCards: TaskCard[] = [
    {
      id: "ii-1",
      title: "Identify Issue Category",
      avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      hasCheckmarks: true,
      hasCalendar: true,
    },
    {
      id: "ii-2",
      title: "Identify Issue Severity",
      avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      hasCheckmarks: true,
      hasCalendar: true,
    },
    {
      id: "ii-3",
      title: "Identify Issue Impact",
      avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
      hasCheckmarks: true,
      hasCalendar: true,
    },
    {
      id: "ii-4",
      title: "Allocate to Resolution Team",
      avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
      hasDots: true,
    },
    {
      id: "ii-5",
      title: "Advise Customer of Resolution estimate",
      avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
      hasDots: true,
    },
  ];

  const techResolutionCards: TaskCard[] = [
    {
      id: "tr-1",
      title: "Identify Issue Dependencies",
      isPlusAvatar: true,
      hasCalendar: true,
    },
    {
      id: "tr-2",
      title: "Identify Issue Resolution",
      isPlusAvatar: true,
      hasCalendar: true,
    },
    {
      id: "tr-3",
      title: "Estimate Resolution Time",
      avatarUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop",
      hasDots: true,
    },
    {
      id: "tr-4",
      title: "Advise Customer of Resolution Estimate",
      avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      hasDots: true,
    },
    {
      id: "tr-5",
      title: "Advise Customer Issue Resolved",
      isPlusAvatar: true,
      hasCalendar: true,
    },
  ];

  const newTasksCards: TaskCard[] = [
    {
      id: "nt-1",
      title: "Request Processing",
      isDark: true,
    },
    {
      id: "nt-2",
      title: "Problem Resolution",
      isOutline: true,
    },
    {
      id: "nt-3",
      title: "Testing and Verification",
      isOutline: true,
    },
    {
      id: "nt-4",
      title: "Customer Communication",
      isOutline: true,
    },
    {
      id: "nt-5",
      title: "Customer Notification",
      isOutline: true,
    },
    {
      id: "nt-6",
      title: "Customer Satisfaction",
      isOutline: true,
    },
  ];

  const knowledgeItems: SuggestedKnowledgeItem[] = [
    {
      id: "k-1",
      subject: "Design Sprint",
      status: "Executed",
      startDate: "2023-09-30 01:12",
      endDate: "2023-10-09 18:30",
      assignedUser: {
        name: "Cavin Jones",
        avatarUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop",
      },
    },
    {
      id: "k-2",
      subject: "Meeting Leads",
      status: "Scheduled",
      startDate: "2023-10-01 10:00",
      endDate: "2023-10-05 12:00",
      assignedUser: {
        name: "Sophia Chen",
        avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      },
    },
    {
      id: "k-3",
      subject: "Sprint Retrospective",
      status: "Executed",
      startDate: "2023-10-08 15:00",
      endDate: "2023-10-10 16:30",
      assignedUser: {
        name: "David Miller",
        avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      },
    },
  ];

  // Render content based on active navigation item
  const renderContent = () => {
    switch (activeNav) {
      case "Dashboard":
        return (
          <>
            {/* Title row */}
            <section className={styles.titleRow}>
              <h1>Overview</h1>
              <div className={styles.facepileContainer}>
                <div style={{ fontSize: "0.8rem", fontWeight: "700", color: "#6C38CC" }}>
                  Live System Metrics
                </div>
              </div>
            </section>

            {/* Dashboard Metric Grid */}
            <div className={styles.dashboardGrid}>
              {/* Card 1: Today's Sales */}
              <div className={styles.statCard}>
                <div className={styles.iconWrapper}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="1" x2="12" y2="23"></line>
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                  </svg>
                </div>
                <div className={styles.statInfo}>
                  <span className={styles.statLabel}>Today's Revenue</span>
                  <span className={styles.statValue}>$4,250.00</span>
                  <span className={styles.statDetail}><span>+12.4%</span> from yesterday</span>
                </div>
              </div>

              {/* Card 2: Today's Orders */}
              <div className={styles.statCard}>
                <div className={styles.iconWrapper}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                  </svg>
                </div>
                <div className={styles.statInfo}>
                  <span className={styles.statLabel}>Today's Orders</span>
                  <span className={styles.statValue}>45 Orders</span>
                  <span className={styles.statDetail}>8 pending, 37 completed</span>
                </div>
              </div>

              {/* Card 3: Active Stores */}
              <div className={styles.statCard} style={{ cursor: "pointer" }} onClick={() => handleNavigate("Store")}>
                <div className={styles.iconWrapper}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m2 9 10-7 10 7v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" />
                    <path d="M9 22V12h6v10" />
                  </svg>
                </div>
                <div className={styles.statInfo}>
                  <span className={styles.statLabel}>Registered Stores</span>
                  <span className={styles.statValue}>30 Stores</span>
                  <span className={styles.statDetail}>28 active, 2 pending approval</span>
                </div>
              </div>

              {/* Card 4: Catalog Products */}
              <div className={styles.statCard} style={{ cursor: "pointer" }} onClick={() => handleNavigate("Product")}>
                <div className={styles.iconWrapper}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                    <line x1="12" y1="22.08" x2="12" y2="12" />
                  </svg>
                </div>
                <div className={styles.statInfo}>
                  <span className={styles.statLabel}>Catalog Products</span>
                  <span className={styles.statValue}>148 Products</span>
                  <span className={styles.statDetail}>12 categories, 5 out-of-stock</span>
                </div>
              </div>

              {/* Card 5: Registered Customers */}
              <div className={styles.statCard} style={{ cursor: "pointer" }} onClick={() => handleNavigate("Customer")}>
                <div className={styles.iconWrapper}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <div className={styles.statInfo}>
                  <span className={styles.statLabel}>Registered Customers</span>
                  <span className={styles.statValue}>1,280 Customers</span>
                  <span className={styles.statDetail}><span>+45 new</span> this week</span>
                </div>
              </div>

              {/* Card 6: Delivery Personnel */}
              <div className={styles.statCard} style={{ cursor: "pointer" }} onClick={() => handleNavigate("Delivery Person")}>
                <div className={styles.iconWrapper}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="1" y="3" width="15" height="13" rx="2" ry="2"></rect>
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                    <circle cx="5.5" cy="18.5" r="2.5"></circle>
                    <circle cx="18.5" cy="18.5" r="2.5"></circle>
                  </svg>
                </div>
                <div className={styles.statInfo}>
                  <span className={styles.statLabel}>Delivery Fleet</span>
                  <span className={styles.statValue}>16 Delivery Persons</span>
                  <span className={styles.statDetail}>12 active, 4 idle/offline</span>
                </div>
              </div>
            </div>

            {/* Two-Column Layout */}
            <div className={styles.dashboardLayout}>
              {/* Recent Orders Overview */}
              <div className={styles.overviewSection}>
                <div className={styles.sectionHeader}>
                  <h3>Recent Orders</h3>
                  <span className={styles.headerLink} onClick={() => handleNavigate("Orders")}>View All</span>
                </div>
                <table className={styles.overviewTable}>
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Store</th>
                      <th>Amount</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { id: "ORD9812", customer: "John Doe", store: "A2B Restaurant", amount: "$45.50", status: "delivered" },
                      { id: "ORD9811", customer: "Sarah Smith", store: "MathanTest", amount: "$12.80", status: "processing" },
                      { id: "ORD9810", customer: "David Miller", store: "konar mess", amount: "$32.00", status: "pending" },
                      { id: "ORD9809", customer: "Emily Davis", store: "ROYALOAK Furnitures", amount: "$150.00", status: "delivered" },
                      { id: "ORD9808", customer: "Michael Brown", store: "A2B Restaurant", amount: "$18.90", status: "delivered" },
                    ].map((order, idx) => (
                      <tr key={idx}>
                        <td style={{ fontWeight: "700", color: "#6C38CC" }}>{order.id}</td>
                        <td>{order.customer}</td>
                        <td>{order.store}</td>
                        <td>{order.amount}</td>
                        <td>
                          <span className={`${styles.statusBadge} ${styles[order.status]}`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pending Approvals / Tasks */}
              <div className={styles.overviewSection}>
                <div className={styles.sectionHeader}>
                  <h3>Pending Actions</h3>
                </div>
                <div className={styles.actionList}>
                  <div className={styles.actionItem}>
                    <div className={styles.actionLabel}>
                      <span>New Store Registration</span>
                      <span>"Sri Balaji Sweets" has requested setup</span>
                    </div>
                    <button className={styles.actionButton} onClick={() => handleNavigate("Store")}>Approve</button>
                  </div>
                  <div className={styles.actionItem}>
                    <div className={styles.actionLabel}>
                      <span>Assign Delivery Agent</span>
                      <span>Order #ORD9810 needs a driver</span>
                    </div>
                    <button className={styles.actionButton} onClick={() => handleNavigate("Delivery Person")}>Assign</button>
                  </div>
                  <div className={styles.actionItem}>
                    <div className={styles.actionLabel}>
                      <span>Open Customer Support Chat</span>
                      <span>User Cavin initiated a chat</span>
                    </div>
                    <button className={styles.actionButton} onClick={() => handleNavigate("Chat / Support")}>Reply</button>
                  </div>
                </div>
              </div>
            </div>
          </>
        );
      case "Store":
        return <StoreManagement />;
      case "Product":
        return <ProductCatalog />;
      case "Orders":
        return <OrdersRegistry />;
      case "Notification":
        return <NotificationCenter />;
      case "Discount":
        return <DiscountCoupons />;
      case "Rating / Review":
        return <RatingReview />;
      case "Admin Users":
        return <AdminUsersSettings />;
      case "Delivery Person":
        return <DeliveryAssignment />;
      case "Customer":
        return <CustomerManagement />;
      case "Chat / Support":
        return <ChatSupport />;
      default:
        return <div>Sub-page Content Coming Soon...</div>;
    }
  };

  return (
    <div className={styles.dashboardContainer}>
      {/* Dynamic Navbar */}
      <Navbar
        activeItem={activeNav}
        onNavigate={handleNavigate}
      />

      {/* Right Content Area (Topbar + Main Panel) */}
      <div className={styles.contentArea}>
        <Topbar onNavigate={handleNavigate} onSignOut={handleSignOut} />

        {/* Overview Container Main Shell */}
        <main className={styles.mainWrapper}>
          {/* Render Page Content based on selection */}
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
