"use client";

import React, { useState, useEffect, useRef } from "react";
import styles from "../styles/topbar.module.scss";
import logo from "../assets/logo.png";

import { getAuthUser, logout, AdminUser } from "../utils/auth";

interface TopbarProps {
  onNavigate?: (item: string) => void;
  onSignOut?: () => void;
}

export default function Topbar({ onNavigate, onSignOut }: TopbarProps) {
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isNotificationDropdownOpen, setIsNotificationDropdownOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(null);

  const profileDropdownRef = useRef<HTMLDivElement>(null);
  const notificationDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const user = getAuthUser();
    if (user) {
      setCurrentUser(user);
    }
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        profileDropdownRef.current &&
        !profileDropdownRef.current.contains(event.target as Node)
      ) {
        setIsProfileDropdownOpen(false);
      }
      if (
        notificationDropdownRef.current &&
        !notificationDropdownRef.current.contains(event.target as Node)
      ) {
        setIsNotificationDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle ESC key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setIsProfileDropdownOpen(false);
        setIsNotificationDropdownOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleProfileClick = () => {
    setIsProfileDropdownOpen(false);
    if (onNavigate) {
      onNavigate("Admin Users");
    }
  };

  const handleSignOutClick = () => {
    setIsProfileDropdownOpen(false);
    if (onSignOut) {
      onSignOut();
    } else {
      logout();
      window.location.href = "/login";
    }
  };

  const handleNotificationClick = () => {
    if (onNavigate) {
      onNavigate("Notification");
    } else {
      setIsNotificationDropdownOpen(!isNotificationDropdownOpen);
    }
  };

  return (
    <header className={styles.topbarContainer}>
      {/* Left Corner: logo.png */}
      <div className={styles.logoSection}>
        <img src={logo} alt="ShopNDrop Logo" className={styles.brandLogo} />
      </div>

      {/* Right Corner: Notification & Profile */}
      <div className={styles.rightSection}>
        {/* Notification Icon Button */}
        <div className={styles.notificationWrapper} ref={notificationDropdownRef}>
          <button
            type="button"
            className={styles.notificationBtn}
            onClick={handleNotificationClick}
            title="Notifications"
            aria-label="View notifications"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </button>

          {isNotificationDropdownOpen && (
            <div className={styles.notificationDropdown}>
              <div className={styles.dropdownHeader}>
                <span>Notifications</span>
              </div>
              <div className={styles.notificationList}>
                <div className={styles.notificationItem}>
                  <span className={styles.notifTitle}>New Order Received</span>
                  <span className={styles.notifTime}>5 minutes ago</span>
                </div>
                <div className={styles.notificationItem}>
                  <span className={styles.notifTitle}>Delivery Assigned</span>
                  <span className={styles.notifTime}>20 minutes ago</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Profile Section with Dropdown */}
        <div className={styles.profileWrapper} ref={profileDropdownRef}>
          <button
            type="button"
            className={`${styles.profileBtn} ${isProfileDropdownOpen ? styles.open : ""}`}
            onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
            aria-expanded={isProfileDropdownOpen}
          >
            <div className={styles.profileAvatar}>
              <img
                src={currentUser?.profileImage || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop"}
                alt="Admin profile"
              />
            </div>
            <div className={styles.profileInfo}>
              <span className={styles.profileName}>{currentUser?.name || "Admin"}</span>
              <span className={styles.profileRole}>Super Admin</span>
            </div>
            <div className={`${styles.dropdownArrow} ${isProfileDropdownOpen ? styles.arrowRotated : ""}`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
          </button>

          {/* Profile Dropdown Menu Popup (Profile & Sign Out) */}
          {isProfileDropdownOpen && (
            <div className={styles.profileDropdown}>
              <div className={styles.dropdownHeader}>
                <span className={styles.headerName}>{currentUser?.name || "Admin User"}</span>
                <span className={styles.headerEmail}>{currentUser?.email || "admin@shopndrop.com"}</span>
              </div>
              <div className={styles.dropdownMenu}>
                <button
                  type="button"
                  className={styles.dropdownItem}
                  onClick={handleProfileClick}
                >
                  <span className={styles.itemIcon}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </span>
                  <span>Profile</span>
                </button>
                <button
                  type="button"
                  className={`${styles.dropdownItem} ${styles.signOutItem}`}
                  onClick={handleSignOutClick}
                >
                  <span className={styles.itemIcon}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                      <polyline points="16 17 21 12 16 7" />
                      <line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                  </span>
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
