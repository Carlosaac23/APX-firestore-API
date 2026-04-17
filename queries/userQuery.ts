import type {
  DocumentReference,
  QuerySnapshot,
  QueryDocumentSnapshot,
} from 'firebase-admin/firestore';

import type { User, CreateUser } from '../types.js';

import { usersRef } from '../firebase/config.js';

export async function addUserToDB(data: CreateUser) {
  const user = (await usersRef.add(data)) as DocumentReference;
  return user.id;
}

export async function getUsersFromDB() {
  const snapshot = (await usersRef.get()) as QuerySnapshot;
  const users = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as User[];
  return users;
}

export async function getUserFromDB(docId: string) {
  const snapshot = (await usersRef.doc(docId).get()) as QueryDocumentSnapshot;
  const user = snapshot.data();
  return user;
}

export async function updateUserToDB(docId: string, data: CreateUser) {
  await usersRef.doc(docId).update(data);
}

export async function deleteUserFromDB(docId: string) {
  await usersRef.doc(docId).delete();
}
