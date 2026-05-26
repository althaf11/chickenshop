// utils/validateCoupon.js
// Firestore-based coupon validation — production-ready, no side effects

import { db } from "../firebase";
import {
  collection,
  query,
  where,
  getDocs,
  doc,
  updateDoc,
  arrayUnion,
  increment,
} from "firebase/firestore";

/**
 * Validates a coupon code against Firestore rules.
 *
 * @param {string} code     - Coupon code entered by user (will be uppercased)
 * @param {string} userId   - UID of the logged-in user
 * @param {number} subtotal - Current cart subtotal (before discounts/delivery)
 * @returns {Promise<{ valid: boolean, message: string, coupon?: object }>}
 */
export async function validateCoupon(code, userId, subtotal) {
  if (!code || !userId) {
    return { valid: false, message: "Missing coupon code or user ID." };
  }

  const upperCode = code.trim().toUpperCase();

  try {
    // 1. Fetch coupon document
    const q = query(
      collection(db, "coupons"),
      where("code", "==", upperCode)
    );
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      return { valid: false, message: "Invalid coupon code." };
    }

    const couponDoc = snapshot.docs[0];
    const coupon = { id: couponDoc.id, ...couponDoc.data() };

    // 2. Check isActive
    if (!coupon.isActive) {
      return { valid: false, message: "This coupon is no longer active." };
    }

    // 3. Check expiry
    const now = new Date();
    const expiry = coupon.expiryDate?.toDate
      ? coupon.expiryDate.toDate()          // Firestore Timestamp
      : new Date(coupon.expiryDate);         // ISO string fallback

    if (expiry < now) {
      return { valid: false, message: "This coupon has expired." };
    }

    // 4. Check minimum order value
    if (subtotal < (coupon.minOrderValue ?? 0)) {
      return {
        valid: false,
        message: `Minimum order value of ₹${coupon.minOrderValue} required.`,
      };
    }

    // 5. Check global usage limit
    if (
      coupon.usageLimit != null &&
      (coupon.usedCount ?? 0) >= coupon.usageLimit
    ) {
      return { valid: false, message: "Coupon usage limit has been reached." };
    }

    // 6. Check per-user usage (one-time per user)
    const usedBy = Array.isArray(coupon.usedBy) ? coupon.usedBy : [];
    if (usedBy.includes(userId)) {
      return { valid: false, message: "You have already used this coupon." };
    }

    // ✅ All checks passed
    return { valid: true, message: "Coupon applied successfully!", coupon };
  } catch (err) {
    console.error("validateCoupon error:", err);
    return { valid: false, message: "Something went wrong. Please try again." };
  }
}

/**
 * Marks a coupon as used by a user.
 * Call this AFTER a successful order is saved.
 *
 * @param {string} couponId - Firestore document ID of the coupon
 * @param {string} userId   - UID of the user who used the coupon
 */
export async function markCouponUsed(couponId, userId) {
  try {
    const couponRef = doc(db, "coupons", couponId);
    await updateDoc(couponRef, {
      usedBy: arrayUnion(userId),
      usedCount: increment(1),
    });
  } catch (err) {
    console.error("markCouponUsed error:", err);
    // Non-blocking: log but don't throw — order is already placed
  }
}