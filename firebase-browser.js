// Use the same compat app registry as the auth and Firestore adapters.
import firebase from '@firebase/app-compat';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';
import { persistentLocalCache, persistentMultipleTabManager } from 'firebase/firestore';

window.catalogoFirebase = {
  firebase,
  configureFirestore(db) {
    db.settings({
      merge: true,
      cacheSizeBytes: undefined,
      experimentalAutoDetectLongPolling: true,
      localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
    });
  },
};
