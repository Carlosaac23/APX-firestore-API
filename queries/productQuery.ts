import type {
  DocumentReference,
  QueryDocumentSnapshot,
  QuerySnapshot,
} from 'firebase-admin/firestore';

import type { CreateProduct, Product } from '../types.js';

import { productsRef } from '../firebase/config.js';

export async function addProductToDB(data: CreateProduct) {
  const product = (await productsRef.add(data)) as DocumentReference;
  return product.id;
}

export async function getProductsFromDB() {
  const snapshot = (await productsRef.get()) as QuerySnapshot;
  const products = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Product[];
  return products;
}

export async function getProductFromDB(docId: string) {
  const snapshot = (await productsRef.doc(docId).get()) as QueryDocumentSnapshot;
  const product = snapshot.data();
  return product;
}

export async function updateProductToDB(docId: string, data: CreateProduct) {
  await productsRef.doc(docId).update(data);
}

export async function deleteProductFromDB(docId: string) {
  await productsRef.doc(docId).delete();
}
