/* Firebase adapter: gives the page the same `claude.use("db")` / `claude.use("user")`
   interface it uses on Claude, backed by Firebase Auth (Google) + Firestore.
   If firebase-config.js is not filled in, the page runs in solo mode (this browser only). */
(function () {
  var cfg = window.FIREBASE_CONFIG || {};
  var configured = cfg.apiKey && cfg.apiKey.indexOf("PASTE") !== 0;
  var ready = null;

  function authSlot(html) {
    var el = document.getElementById("auth");
    if (!el) return;
    el.style.display = html ? "flex" : "none";
    el.innerHTML = html || "";
  }

  function start() {
    if (ready) return ready;
    if (!configured || !window.firebase) { ready = Promise.resolve(null); return ready; }
    firebase.initializeApp(cfg);
    var auth = firebase.auth(), fs = firebase.firestore();
    ready = new Promise(function (resolve) {
      var off = auth.onAuthStateChanged(function (u) {
        off();
        if (!u) {
          authSlot('<button class="btn" id="gsign">Google দিয়ে সাইন ইন</button><span>সাইন ইন করলে বন্ধুদের সাথে লিডারবোর্ডে যোগ দিতে পারবেন।</span>');
          document.getElementById("gsign").onclick = function () {
            auth.signInWithPopup(new firebase.auth.GoogleAuthProvider())
              .then(function () { location.reload(); })
              .catch(function (e) { alert("সাইন ইন হয়নি: " + e.message); });
          };
          resolve(null);
          return;
        }
        authSlot('<span>' + (u.displayName || u.email || "") .replace(/[&<>"']/g, "") + '</span><button class="btn ghost" id="gout">সাইন আউট</button>');
        document.getElementById("gout").onclick = function () { auth.signOut().then(function () { location.reload(); }); };
        // public display name so friends see who is who
        fs.doc("profiles/" + u.uid).set({ name: u.displayName || (u.email || "").split("@")[0] || "বন্ধু" }, { merge: true }).catch(function () {});
        var admins = (cfg.adminEmails || []).map(function (e) { return String(e).toLowerCase(); });
        var isAdmin = admins.indexOf(String(u.email || "").toLowerCase()) >= 0;
        var cache = {};
        resolve({
          db: {
            doc: function (p) { return fs.doc(p); },
            collection: function (p) { return fs.collection(p); }
          },
          user: {
            id: function () { return Promise.resolve(u.uid); },
            canEdit: function () { return Promise.resolve(isAdmin); },
            isOwner: function () { return Promise.resolve(isAdmin); },
            profiles: function (ids) {
              return Promise.all(ids.map(function (id) {
                if (cache[id]) return cache[id];
                cache[id] = fs.doc("profiles/" + id).get()
                  .then(function (s) { return s.exists ? (s.data().name || "") : ""; })
                  .catch(function () { delete cache[id]; return ""; });
                return cache[id];
              })).then(function (names) {
                var out = {}; ids.forEach(function (id, i) { out[id] = { name: names[i] }; }); return out;
              });
            }
          }
        });
      });
    });
    return ready;
  }

  window.claude = {
    use: function (name) {
      return start().then(function (api) { return api ? (api[name] || null) : null; });
    }
  };
})();
