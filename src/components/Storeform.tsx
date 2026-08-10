"use client";

import React, { useState } from "react";
import styles from "../styles/store-form.module.scss";

interface StoreFormProps {
  onCancel: () => void;
  onSave?: (storeData: any) => void;
}

interface DayTiming {
  day: string;
  enabled: boolean;
  openTime: string;
  closeTime: string;
}

export default function StoreForm({ onCancel, onSave }: StoreFormProps) {
  const [formData, setFormData] = useState({
    storeType: "Groceries",
    storeName: "",
    storeAddress: "",
    contactName: "",
    email: "",
    mobileNumber: "",
    latitude: "",
    longitude: "",
    minimumOrderValue: "",
    password: "",
    confirmPassword: "",
    maxDeliveryDistance: "",
    fssaiNumber: "",
    gstNumber: "",
    notesDescription: "",
    deliveryChargeType: "Flat",
    fixedPrice: "",
    bankName: "",
    accountHolderName: "",
    ifscCode: "",
    branchName: "",
    accountNumber: "",
  });

  const [timings, setTimings] = useState<DayTiming[]>([
    { day: "MON", enabled: true, openTime: "09:00", closeTime: "22:00" },
    { day: "TUE", enabled: true, openTime: "09:00", closeTime: "22:00" },
    { day: "WED", enabled: true, openTime: "09:00", closeTime: "22:00" },
    { day: "THU", enabled: true, openTime: "09:00", closeTime: "22:00" },
    { day: "FRI", enabled: true, openTime: "09:00", closeTime: "22:00" },
    { day: "SAT", enabled: true, openTime: "09:00", closeTime: "22:00" },
    { day: "SUN", enabled: true, openTime: "09:00", closeTime: "22:00" },
  ]);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleTimingChange = (index: number, field: keyof DayTiming, value: any) => {
    setTimings((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSave) {
      onSave({ ...formData, timings });
    } else {
      onCancel();
    }
  };

  return (
    <div className={styles.container}>
      {/* Top Header Bar */}
      <div className={styles.headerBar}>
        <div className={styles.leftSection}>
          <button
            type="button"
            className={styles.backBtn}
            onClick={onCancel}
            title="Back to Stores"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
          </button>
          <div className={styles.titleGroup}>
            <h1>Stores</h1>
            <span className={styles.subtitle}>Create a New Store</span>
          </div>
        </div>

        <div className={styles.actionGroup}>
          <button type="button" className={styles.cancelBtn} onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className={styles.saveBtn} onClick={handleSubmit}>
            Save Store
          </button>
        </div>
      </div>

      {/* Main Full-Width Form Layout */}
      <form onSubmit={handleSubmit} className={styles.formLayout}>
        {/* Top Section: General Info + Cover Image */}
        <div className={styles.topSection}>
          {/* Card 1: General Information */}
          <div className={styles.card}>
            <h2 className={styles.cardTitle}>General Information</h2>
            <p className={styles.cardSubtitle}>Fill the store details</p>

            <div className={styles.fieldsGrid}>
              {/* Row 1 */}
              <div className={styles.fieldGroup}>
                <span className={styles.fieldLabel}>Store Type</span>
                <select
                  name="storeType"
                  value={formData.storeType}
                  onChange={handleChange}
                >
                  <option value="Groceries">Groceries</option>
                  <option value="Restaurant">Restaurant</option>
                  <option value="Fruits & Vegetables">Fruits & Vegetables</option>
                  <option value="Furnitures">Furnitures</option>
                  <option value="Meat">Meat</option>
                  <option value="Bakery & Bread">Bakery & Bread</option>
                </select>
              </div>

              <div className={styles.fieldGroup}>
                <input
                  type="text"
                  name="storeName"
                  placeholder="Store Name"
                  value={formData.storeName}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.fieldGroup}>
                <input
                  type="text"
                  name="storeAddress"
                  placeholder="Store Address"
                  value={formData.storeAddress}
                  onChange={handleChange}
                />
              </div>

              {/* Row 2 */}
              <div className={styles.fieldGroup}>
                <input
                  type="text"
                  name="contactName"
                  placeholder="Contact Name"
                  value={formData.contactName}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.fieldGroup}>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.fieldGroup}>
                <input
                  type="text"
                  name="mobileNumber"
                  placeholder="Mobile Number"
                  value={formData.mobileNumber}
                  onChange={handleChange}
                />
              </div>

              {/* Row 3 */}
              <div className={styles.fieldGroup}>
                <input
                  type="text"
                  name="latitude"
                  placeholder="Latitude"
                  value={formData.latitude}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.fieldGroup}>
                <input
                  type="text"
                  name="longitude"
                  placeholder="Longitude"
                  value={formData.longitude}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.fieldGroup}>
                <span className={styles.fieldLabel}>Minimum Order Value</span>
                <input
                  type="text"
                  name="minimumOrderValue"
                  placeholder="Minimum Order Value"
                  value={formData.minimumOrderValue}
                  onChange={handleChange}
                />
              </div>

              {/* Row 4 */}
              <div className={styles.fieldGroup}>
                <span className={styles.fieldLabel}>Password</span>
                <div className={styles.inputWrapper}>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                  />
                  <button
                    type="button"
                    className={styles.eyeBtn}
                    onClick={() => setShowPassword(!showPassword)}
                    title={showPassword ? "Hide password" : "Show password"}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <div className={styles.inputWrapper}>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />
                  <button
                    type="button"
                    className={styles.eyeBtn}
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    title={showConfirmPassword ? "Hide password" : "Show password"}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <input
                  type="text"
                  name="maxDeliveryDistance"
                  placeholder="Max Delivery Distance (in Kms)"
                  value={formData.maxDeliveryDistance}
                  onChange={handleChange}
                />
              </div>

              {/* Row 5: FSSAI & GST */}
              <div className={styles.fieldGroup}>
                <div className={styles.inputWrapper}>
                  <input
                    type="text"
                    name="fssaiNumber"
                    placeholder="FSSAI Number"
                    value={formData.fssaiNumber}
                    onChange={handleChange}
                  />
                  <button type="button" className={styles.uploadInlineBtn}>
                    Upload
                  </button>
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <div className={styles.inputWrapper}>
                  <input
                    type="text"
                    name="gstNumber"
                    placeholder="GST Number"
                    value={formData.gstNumber}
                    onChange={handleChange}
                  />
                  <button type="button" className={styles.uploadInlineBtn}>
                    Upload
                  </button>
                </div>
              </div>

              {/* Notes / Description full width */}
              <div className={`${styles.fieldGroup} ${styles.fullWidthField}`}>
                <textarea
                  name="notesDescription"
                  placeholder="Notes / Description"
                  value={formData.notesDescription}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Right Column: Add Store Image / Logo Card */}
          <div className={`${styles.card} ${styles.uploadAreaCard}`}>
            <h2 className={styles.cardTitle}>Add Store Image / Logo</h2>

            <label className={styles.dropzone}>
              <input
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleImageUpload}
              />
              {previewImage ? (
                <img src={previewImage} alt="Store Preview" className={styles.previewImg} />
              ) : (
                <>
                  <div className={styles.uploadIcon}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                  </div>
                  <span className={styles.uploadText}>
                    Upload a cover image for the store
                  </span>
                </>
              )}
            </label>

            <label className={styles.uploadImageBtn}>
              <input
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleImageUpload}
              />
              Upload Image
            </label>
          </div>
        </div>

        {/* Card 2: Delivery Charges (Full Width) */}
        <div className={`${styles.card} ${styles.fullWidthCard}`}>
          <h2 className={styles.cardTitle}>Delivery Charges</h2>
          <div className={styles.radioSectionLabel}>Type</div>
          <div className={styles.radioGroup}>
            <label className={styles.radioOption}>
              <input
                type="radio"
                name="deliveryChargeType"
                value="Flat"
                checked={formData.deliveryChargeType === "Flat"}
                onChange={handleChange}
              />
              Flat
            </label>
            <label className={styles.radioOption}>
              <input
                type="radio"
                name="deliveryChargeType"
                value="Distance-based"
                checked={formData.deliveryChargeType === "Distance-based"}
                onChange={handleChange}
              />
              Distance-based
            </label>
            <label className={styles.radioOption}>
              <input
                type="radio"
                name="deliveryChargeType"
                value="Free Delivery"
                checked={formData.deliveryChargeType === "Free Delivery"}
                onChange={handleChange}
              />
              Free Delivery
            </label>
          </div>

          {formData.deliveryChargeType === "Flat" && (
            <div className={`${styles.fieldGroup} ${styles.fixedPriceWrapper}`}>
              <span className={styles.fieldLabel}>Fixed Price</span>
              <input
                type="text"
                name="fixedPrice"
                placeholder="Fixed Price"
                value={formData.fixedPrice}
                onChange={handleChange}
              />
            </div>
          )}
        </div>

        {/* Card 3: Store Timings (Full Width 7-Day Grid) */}
        <div className={`${styles.card} ${styles.fullWidthCard}`}>
          <h2 className={styles.cardTitle}>Store Timings</h2>
          <div className={styles.timingsGrid}>
            {timings.map((item, index) => (
              <div key={item.day} className={styles.dayCard}>
                <div className={styles.dayHeader}>
                  <input
                    type="checkbox"
                    className={styles.dayCheckbox}
                    checked={item.enabled}
                    onChange={(e) =>
                      handleTimingChange(index, "enabled", e.target.checked)
                    }
                  />
                  <span className={styles.dayName}>{item.day}</span>
                </div>

                <div className={styles.timeInputsRow}>
                  <div className={styles.timeField}>
                    <span className={styles.timeLabel}>Open Timing</span>
                    <div className={styles.timeInputWrapper}>
                      <input
                        type="text"
                        value={item.openTime}
                        onChange={(e) =>
                          handleTimingChange(index, "openTime", e.target.value)
                        }
                      />
                      <span className={styles.clockIcon}>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10" />
                          <polyline points="12 6 12 12 16 14" />
                        </svg>
                      </span>
                    </div>
                  </div>

                  <div className={styles.timeField}>
                    <span className={styles.timeLabel}>Close Timing</span>
                    <div className={styles.timeInputWrapper}>
                      <input
                        type="text"
                        value={item.closeTime}
                        onChange={(e) =>
                          handleTimingChange(index, "closeTime", e.target.value)
                        }
                      />
                      <span className={styles.clockIcon}>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10" />
                          <polyline points="12 6 12 12 16 14" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Card 4: Bank Details (Full Width) */}
        <div className={`${styles.card} ${styles.fullWidthCard}`}>
          <h2 className={styles.cardTitle}>Bank Details</h2>
          <div className={styles.bankGrid}>
            <div className={styles.fieldGroup}>
              <input
                type="text"
                name="bankName"
                placeholder="Bank Name"
                value={formData.bankName}
                onChange={handleChange}
              />
            </div>

            <div className={styles.fieldGroup}>
              <input
                type="text"
                name="accountHolderName"
                placeholder="Account Holder Name"
                value={formData.accountHolderName}
                onChange={handleChange}
              />
            </div>

            <div className={styles.fieldGroup}>
              <input
                type="text"
                name="ifscCode"
                placeholder="IFSC Code"
                value={formData.ifscCode}
                onChange={handleChange}
              />
            </div>

            <div className={styles.fieldGroup}>
              <input
                type="text"
                name="branchName"
                placeholder="Branch Name"
                value={formData.branchName}
                onChange={handleChange}
              />
            </div>

            <div className={`${styles.fieldGroup} ${styles.fullWidth}`}>
              <input
                type="text"
                name="accountNumber"
                placeholder="Account Number"
                value={formData.accountNumber}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
