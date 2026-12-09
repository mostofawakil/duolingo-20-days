// Firebase Console → Project settings → Your apps → Web app → SDK setup → Config
// এখানে নিজের প্রজেক্টের মানগুলো বসান। এগুলো গোপন নয়; নিরাপত্তা আসে firestore.rules থেকে।
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyCNtPSLthqos0g9ZG624f8pD3Gs9Agn72c",
  authDomain: "duolingo-20-days.firebaseapp.com",
  projectId: "duolingo-20-days",
  storageBucket: "duolingo-20-days.firebasestorage.app",
  messagingSenderId: "975525001028",
  appId: "1:975525001028:web:9604a5f7aaa25622cc8911",
  // যারা গ্রুপের শুরুর তারিখ বদলাতে পারবে (firestore.rules-এও একই ইমেইল দিন)
  adminEmails: ["mostofawakil99@gmail.com"]
};
