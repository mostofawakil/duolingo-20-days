# ২০ দিনের DET প্রস্তুতি

Duolingo English Test-এর জন্য বন্ধুদের সাথে একসাথে ২০ দিনের প্রস্তুতির ওয়েবসাইট। বাংলায়।

- প্রতিদিন ২ ঘণ্টার কাজের তালিকা; একটা দিন শেষ না করলে পরের দিন খোলে না
- প্রতিদিনের পাঠ, অর্থসহ শব্দ, উত্তরসহ অনুশীলন, শুনে লেখা (ব্রাউজারের ভয়েস), মডেল উত্তর
- লিডারবোর্ড: XP, স্ট্রিক, ব্যাজ, প্র্যাকটিস স্কোর ও উন্নতি
- Firebase ছাড়া চালালে প্রত্যেকের অগ্রগতি শুধু নিজের ব্রাউজারে থাকে

## চালু করা

### ১. GitHub Pages
Settings → Pages → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)` → Save।
কয়েক মিনিট পর সাইট খুলবে: `https://mostofawakil.github.io/duolingo-20-days/`

### ২. Firebase (গ্রুপ লিডারবোর্ডের জন্য)
1. https://console.firebase.google.com → **Add project** (ফ্রি Spark প্ল্যান যথেষ্ট)।
2. **Build → Authentication → Get started → Sign-in method → Google** চালু করুন।
3. **Authentication → Settings → Authorized domains**-এ `mostofawakil.github.io` যোগ করুন।
4. **Build → Firestore Database → Create database** (production mode)।
5. **Firestore → Rules** ট্যাবে `firestore.rules` ফাইলের লেখা পেস্ট করে নিজের ইমেইল বসান → Publish।
6. **Project settings → Your apps → Web (</>)** দিয়ে অ্যাপ যোগ করে config কপি করুন, `firebase-config.js`-এ বসান, `adminEmails`-এ নিজের ইমেইল দিন।

সাইট খুলে Google দিয়ে সাইন ইন করলেই বন্ধুরা লিডারবোর্ডে চলে আসবে। শুরুর তারিখ অ্যাডমিন সেট করবে।

> সতর্কতা: সাইট public, তাই লিংক পাওয়া যে কেউ Google দিয়ে সাইন ইন করে লিডারবোর্ডে যোগ দিতে পারবে। প্রত্যেকে শুধু নিজের অগ্রগতি বদলাতে পারে।

## ফাইল
| ফাইল | কাজ |
|---|---|
| `index.html` | পুরো সাইট |
| `lessons.js` | প্রতিদিনের পাঠ, শব্দ, অনুশীলন |
| `firebase.js` | Firebase সংযোগ |
| `firebase-config.js` | আপনার Firebase config |
| `firestore.rules` | ডাটাবেসের নিরাপত্তা নিয়ম |

প্র্যাকটিস টেস্ট: https://englishtest.duolingo.com (ফ্রি)। Duolingo-র সাথে এই প্রজেক্টের কোনো সম্পর্ক নেই।
