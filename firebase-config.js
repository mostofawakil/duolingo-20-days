// Firebase Console → Project settings → Your apps → Web app → SDK setup → Config
// এখানে নিজের প্রজেক্টের মানগুলো বসান। এগুলো গোপন নয়; নিরাপত্তা আসে firestore.rules থেকে।
window.FIREBASE_CONFIG = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE_PROJECT_ID.appspot.com",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID",
  // যারা গ্রুপের শুরুর তারিখ বদলাতে পারবে (firestore.rules-এও একই ইমেইল দিন)
  adminEmails: ["you@example.com"]
};
