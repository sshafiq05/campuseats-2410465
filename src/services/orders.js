import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
  serverTimestamp,
  writeBatch,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

import { db } from "../firebase.js";

// Week 7: Order statuses
export const STATUSES = ["Received", "Preparing", "Ready", "Collected"];

// Place orders: one order per vendor
export async function placeOrders(user, cart, details) {
  const byVendor = new Map();

  for (const line of cart) {
    const vendorId = line.item.vendorId;
    const lines = byVendor.get(vendorId) ?? [];

    byVendor.set(vendorId, [...lines, line]);
  }

  const batch = writeBatch(db);

  for (const [vendorId, lines] of byVendor) {
    const ref = doc(collection(db, "orders"));

    batch.set(ref, {
      studentUid: user.uid,
      studentName: details.name,
      mahallah: details.mahallah,
      pickupTime: details.pickupTime,

      vendorId,
      vendorName: lines[0].item.vendorName,

      // Week 7: Identify the vendor owner
      vendorOwnerUid: lines[0].item.vendorOwnerUid ?? null,

      items: lines.map(({ item, qty }) => ({
        itemId: item.id,
        name: item.name,
        price: item.price,
        qty,
      })),

      total: lines.reduce((sum, { item, qty }) => sum + item.price * qty, 0),

      status: "Received",
      createdAt: serverTimestamp(),
    });
  }

  await batch.commit();
}

// Listen to current student's orders
export function subscribeToMyOrders(uid, onData, onError) {
  const q = query(collection(db, "orders"), where("studentUid", "==", uid));

  return onSnapshot(
    q,
    (snapshot) => {
      const orders = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));

      orders.sort(
        (a, b) =>
          (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0),
      );

      onData(orders);
    },
    onError,
  );
}

// Week 7: Listen to vendor's incoming orders
export function subscribeToVendorOrders(ownerUid, onData, onError) {
  const q = query(
    collection(db, "orders"),
    where("vendorOwnerUid", "==", ownerUid),
  );

  return onSnapshot(
    q,
    (snapshot) =>
      onData(
        snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        })),
      ),
    onError,
  );
}

// Week 7: Update order status
export const updateOrderStatus = (orderId, status) =>
  updateDoc(doc(db, "orders", orderId), { status });

// Update pickup time
export function changePickupTime(orderId, pickupTime) {
  return updateDoc(doc(db, "orders", orderId), { pickupTime });
}

// Cancel order
export function cancelOrder(orderId) {
  return deleteDoc(doc(db, "orders", orderId));
}
