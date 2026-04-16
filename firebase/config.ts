import admin from 'firebase-admin';
import type { ServiceAccount } from 'firebase-admin';

import serviceAccount from './service_account_key.json' with { type: 'json' };

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount as ServiceAccount),
});

export const firestore = admin.firestore();
export const usersRef = firestore.collection('users');
