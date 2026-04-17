import type { ServiceAccount } from 'firebase-admin';

import admin from 'firebase-admin';

import serviceAccount from './service_account_key.json' with { type: 'json' };

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount as ServiceAccount),
});

const firestore = admin.firestore();
export const usersRef = firestore.collection('users');
export const productsRef = firestore.collection('products');
