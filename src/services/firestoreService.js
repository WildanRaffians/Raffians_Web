import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../config/firebase";

// --- PROFILE (Disimpan di 1 dokumen khusus: profile/main) ---
export const getProfile = async () => {
  const docRef = doc(db, "profile", "main");
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? docSnap.data() : null;
};

export const updateProfileData = async (data) => {
  const docRef = doc(db, "profile", "main");
  await setDoc(docRef, { ...data, updatedAt: serverTimestamp() }, { merge: true });
};

// --- GENERIC CRUD UNTUK COLLECTIONS (projects, experiences, skills) ---
export const getCollectionData = async (collectionName, orderField = "order") => {
  try {
    const q = query(collection(db, collectionName), orderBy(orderField, "asc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    // Fallback jika field 'order' belum ada di dokumen lama
    const snapshot = await getDocs(collection(db, collectionName));
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  }
};

export const addCollectionItem = async (collectionName, data) => {
  const docRef = await addDoc(collection(db, collectionName), {
    ...data,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
};

export const updateCollectionItem = async (collectionName, id, data) => {
  const docRef = doc(db, collectionName, id);
  await updateDoc(docRef, {
    ...data,
    updatedAt: serverTimestamp(),
  });
};

export const deleteCollectionItem = async (collectionName, id) => {
  const docRef = doc(db, collectionName, id);
  await deleteDoc(docRef);
};