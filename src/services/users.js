import {
  doc,
  getDoc,
  runTransaction,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase.js";

// Create or update a user's Firestore profile.
export async function ensureUserProfile(user, name) {
  const ref = doc(db, "users", user.uid);

  const userName = name?.trim() || user.displayName?.trim() || "";

  await runTransaction(db, async (transaction) => {
    const snap = await transaction.get(ref);

    if (!snap.exists()) {
      transaction.set(ref, {
        name: userName,
        email: user.email,
        role: "student",
        createdAt: serverTimestamp(),
      });
    } else {
      const existingData = snap.data();

      // Update name only when the existing name is empty.
      if (userName && !existingData.name) {
        transaction.update(ref, {
          name: userName,
        });
      }
    }
  });
}

// Listen for real-time profile changes.
export function subscribeToProfile(uid, onData, onError) {
  return onSnapshot(
    doc(db, "users", uid),
    (snap) => {
      onData(snap.exists() ? snap.data() : null);
    },
    onError,
  );
}
