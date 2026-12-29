import cfg from './firebase-config.js';
const V = '10.12.2', B = `https://www.gstatic.com/firebasejs/${V}/`;
const Cloud = { ready: false, user: null, adminUid: cfg && cfg.adminUid };
window.Cloud = Cloud;
const OK = cfg && cfg.apiKey && !String(cfg.apiKey).startsWith('PASTE');

if (OK) {
  try {
    const [{ initializeApp }, A, F] = await Promise.all([
      import(B + 'firebase-app.js'), import(B + 'firebase-auth.js'), import(B + 'firebase-firestore.js')]);
    const app = initializeApp(cfg), auth = A.getAuth(app), db = F.getFirestore(app);
    const U = /^[a-z0-9_.]{3,20}$/;
    const pairId = (a, b) => (a < b ? a + '_' + b : b + '_' + a);
    const uid = () => auth.currentUser && auth.currentUser.uid;
    let authReady; const firstAuth = new Promise(r => (authReady = r));
    A.onAuthStateChanged(auth, u => { Cloud.user = u; authReady(); });
    Cloud.ready = true;
    Cloud.whenAuth = () => firstAuth;

    Cloud.usernameFree = async n => !(await F.getDoc(F.doc(db, 'usernames', n.toLowerCase()))).exists();
    async function claim(u, p) {
      const n = (p.user || '').toLowerCase();
      if (!U.test(n)) throw { code: 'bad-username' };
      await F.runTransaction(db, async t => {
        const r = F.doc(db, 'usernames', n);
        if ((await t.get(r)).exists()) throw { code: 'username-taken' };
        t.set(r, { uid: u.uid, username: n, name: p.name || n });
        t.set(F.doc(db, 'users', u.uid), { name: p.name || n, username: n, age: +p.age || 18, points: 0, streak: 0, trainDays: 0, showStreak: true, showDays: true, showBoard: true, allowStrangers: false, updatedAt: Date.now() });
      });
    }
    Cloud.signUp = async (email, pass, p) => {
      const n = (p.user || '').toLowerCase();
      if (!U.test(n)) throw { code: 'bad-username' };
      if (!(await Cloud.usernameFree(n))) throw { code: 'username-taken' };
      const c = await A.createUserWithEmailAndPassword(auth, email, pass); Cloud.user = c.user;
      try { await claim(c.user, p); } catch (e) { await A.deleteUser(c.user).catch(() => {}); throw e; }
    };
    Cloud.signIn = async (e, p) => { Cloud.user = (await A.signInWithEmailAndPassword(auth, e, p)).user; };
    Cloud.google = async () => { Cloud.user = (await A.signInWithPopup(auth, new A.GoogleAuthProvider())).user; };
    Cloud.reset = e => A.sendPasswordResetEmail(auth, e);
    Cloud.signOut = () => A.signOut(auth);
    Cloud.profile = async () => { const s = await F.getDoc(F.doc(db, 'users', uid())); return s.exists() ? s.data() : null; };
    Cloud.claimProfile = p => claim(auth.currentUser, p);

    /* مزامنة بيانات المستخدم: العام في users، والخاص في users/{uid}/private/data */
    let timer;
    Cloud.push = S => {
      if (!uid()) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        const k = Object.keys(S.logs || {});
        F.setDoc(F.doc(db, 'users', uid()), { name: S.name || S.user, username: S.user, age: +S.age || 18, points: S.points || 0, streak: S.streakNow || 0, trainDays: k.length, showStreak: !!S.priv.streak, showDays: !!S.priv.days, showBoard: !!S.priv.board, allowStrangers: +S.age >= 18 && !!S.priv.strangers, updatedAt: Date.now() }).catch(() => {});
        F.setDoc(F.doc(db, 'users', uid(), 'private', 'data'), { json: JSON.stringify({ weight: S.weight, height: S.height, goal: S.goal, days: S.days, level: S.level, logs: S.logs, frozen: S.frozen, pr: S.pr, w: S.w, meas: S.meas, swaps: S.swaps, hidden: S.hidden, rest: S.rest, fat: S.fat, smm: S.smm, hist: S.hist, clean1: S.clean1, rlog: S.rlog, unit: S.unit, custom: S.custom, csex: S.csex, cact: S.cact }) }).catch(() => {});
      }, 3000);
    };
    Cloud.pull = async () => {
      const s = await F.getDoc(F.doc(db, 'users', uid(), 'private', 'data'));
      return s.exists() ? JSON.parse(s.data().json) : null;
    };

    /* الأصدقاء */
    Cloud.search = async q => {
      q = q.toLowerCase();
      const s = await F.getDocs(F.query(F.collection(db, 'usernames'), F.where(F.documentId(), '>=', q), F.where(F.documentId(), '<=', q + '\uf8ff'), F.limit(6)));
      return s.docs.map(d => d.data()).filter(d => d.uid !== uid());
    };
    Cloud.addFriend = other => F.setDoc(F.doc(db, 'friendships', pairId(uid(), other)), { members: [uid(), other].sort(), requester: uid(), status: 'pending', since: Date.now() });
    Cloud.acceptFriend = other => F.updateDoc(F.doc(db, 'friendships', pairId(uid(), other)), { status: 'accepted' });
    Cloud.removeFriend = other => F.deleteDoc(F.doc(db, 'friendships', pairId(uid(), other)));
    Cloud.friendships = cb => F.onSnapshot(F.query(F.collection(db, 'friendships'), F.where('members', 'array-contains', uid())), s => cb(s.docs.map(d => d.data())));
    Cloud.userDoc = async id => { const s = await F.getDoc(F.doc(db, 'users', id)); return s.exists() ? { id, ...s.data() } : null; };

    /* المحادثات */
    Cloud.openDM = async other => {
      const id = pairId(uid(), other), r = F.doc(db, 'chats', id);
      try { if ((await F.getDoc(r)).exists()) return id; } catch (e) { /* غير موجودة بعد */ }
      await F.setDoc(r, { type: 'dm', members: [uid(), other].sort(), name: '', admin: '', mods: [], last: '', updatedAt: Date.now() });
      return id;
    };
    Cloud.createGroup = async (name, members) => {
      const r = F.doc(F.collection(db, 'chats'));
      await F.setDoc(r, { type: 'group', name, members: [uid(), ...members].slice(0, 20), admin: uid(), mods: [], last: '', updatedAt: Date.now() });
      return r.id;
    };
    Cloud.openSupport = async adminUid => {
      const id = 'support_' + uid(), r = F.doc(db, 'chats', id);
      try { if ((await F.getDoc(r)).exists()) return id; } catch (e) { /* غير موجودة بعد */ }
      await F.setDoc(r, { type: 'support', members: [uid(), adminUid], name: 'X Support', admin: adminUid, mods: [], last: '', updatedAt: Date.now() });
      return id;
    };
    Cloud.updateChat = (id, patch) => F.updateDoc(F.doc(db, 'chats', id), { ...patch, updatedAt: Date.now() });
    Cloud.deleteChat = id => F.deleteDoc(F.doc(db, 'chats', id));
    Cloud.chats = cb => F.onSnapshot(F.query(F.collection(db, 'chats'), F.where('members', 'array-contains', uid())), s => cb(s.docs.map(d => ({ id: d.id, ...d.data() }))));
    Cloud.messages = (id, cb) => F.onSnapshot(F.query(F.collection(db, 'chats', id, 'messages'), F.orderBy('at'), F.limitToLast(100)), s => cb(s.docs.map(d => ({ id: d.id, ...d.data() }))));
    Cloud.send = async (id, text) => {
      await F.addDoc(F.collection(db, 'chats', id, 'messages'), { from: uid(), text, at: Date.now() });
      F.updateDoc(F.doc(db, 'chats', id), { last: text.slice(0, 40), updatedAt: Date.now() }).catch(() => {});
    };
    Cloud.deleteMessage = (id, m) => F.deleteDoc(F.doc(db, 'chats', id, 'messages', m));
    Cloud.report = (chatId, messageId, reason) => F.addDoc(F.collection(db, 'reports'), { by: uid(), chatId, messageId: messageId || '', reason: reason || '', at: Date.now() });

    /* حذف الحساب نهائيًا: يحتاج تأكيد الهوية ثم يحذف كل بياناتك */
    Cloud.provider = () => { const u = auth.currentUser; return u && u.providerData[0] ? u.providerData[0].providerId : ''; };
    Cloud.deleteAccount = async pass => {
      const u = auth.currentUser; if (!u) throw { code: 'auth/no-user' };
      if (Cloud.provider() === 'password') await A.reauthenticateWithCredential(u, A.EmailAuthProvider.credential(u.email, pass));
      else await A.reauthenticateWithPopup(u, new A.GoogleAuthProvider());
      const id = u.uid, safe = p => p.catch(() => {});
      const me = await F.getDoc(F.doc(db, 'users', id)).catch(() => null);
      const name = me && me.exists() ? me.data().username : '';
      const ch = await F.getDocs(F.query(F.collection(db, 'chats'), F.where('members', 'array-contains', id))).catch(() => ({ docs: [] }));
      for (const c of ch.docs) {
        const ms = await F.getDocs(F.query(F.collection(db, 'chats', c.id, 'messages'), F.where('from', '==', id))).catch(() => ({ docs: [] }));
        for (const m of ms.docs) await safe(F.deleteDoc(m.ref));
        const d = c.data();
        if (d.type === 'group' && d.admin !== id) await safe(F.updateDoc(c.ref, { members: d.members.filter(x => x !== id), updatedAt: Date.now() }));
        else if (d.type === 'group' || d.type === 'dm') await safe(F.deleteDoc(c.ref));
      }
      const fr = await F.getDocs(F.query(F.collection(db, 'friendships'), F.where('members', 'array-contains', id))).catch(() => ({ docs: [] }));
      for (const f of fr.docs) await safe(F.deleteDoc(f.ref));
      await safe(F.deleteDoc(F.doc(db, 'users', id, 'private', 'data')));
      await safe(F.deleteDoc(F.doc(db, 'users', id)));
      if (name) await safe(F.deleteDoc(F.doc(db, 'usernames', name)));
      await A.deleteUser(u);
    };

    /* لوحة الأدمن: البلاغات */
    Cloud.isAdmin = () => !!uid() && uid() === cfg.adminUid;
    Cloud.reports = async () => {
      const s = await F.getDocs(F.query(F.collection(db, 'reports'), F.orderBy('at', 'desc'), F.limit(40)));
      return s.docs.map(d => ({ id: d.id, ...d.data() }));
    };
    Cloud.reportMessage = async r => {
      if (!r.messageId || String(r.chatId).startsWith('user:')) return null;
      const s = await F.getDoc(F.doc(db, 'chats', r.chatId, 'messages', r.messageId));
      return s.exists() ? s.data() : null;
    };
    Cloud.adminDeleteMessage = (chatId, mid) => F.deleteDoc(F.doc(db, 'chats', chatId, 'messages', mid));
    Cloud.ban = id => F.setDoc(F.doc(db, 'banned', id), { at: Date.now() });
    Cloud.dismissReport = id => F.deleteDoc(F.doc(db, 'reports', id));

    /* الترتيب: أعلى 10 فقط، وترتيبي بعدّ المتقدمين عليّ */
    Cloud.top10 = async () => {
      const s = await F.getDocs(F.query(F.collection(db, 'users'), F.where('showBoard', '==', true), F.orderBy('points', 'desc'), F.limit(10)));
      return s.docs.map(d => ({ id: d.id, ...d.data() }));
    };
    Cloud.myRank = async pts => {
      const c = await F.getCountFromServer(F.query(F.collection(db, 'users'), F.where('showBoard', '==', true), F.where('points', '>', pts)));
      return c.data().count + 1;
    };
  } catch (e) { console.warn('Firebase unavailable', e); Cloud.ready = false; }
}
window.cloudDone = true;
document.dispatchEvent(new Event('cloud-ready'));
