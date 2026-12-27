import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    signInWithRedirect,
    getRedirectResult,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import {
    getFirestore,
    doc,
    setDoc,
    getDoc,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const firebaseConfig = {
    projectId: "minha-lista-ujoao",
    appId: "1:718125199911:web:1a9dc6f1bd8bb2b6405402",
    storageBucket: "minha-lista-ujoao.firebasestorage.app",
    apiKey: "AIzaSyBvZu8adA5pq3ZSgKjvhhtCQL-onPVUgjU",
    authDomain: "minha-lista-ujoao.firebaseapp.com",
    messagingSenderId: "718125199911"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

let currentUser = null;
let unsubscribeDoc = null;
let authListener = null;
let remoteDataListener = null;
let syncStatusListener = null;

function userStateRef(uid) {
    return doc(db, "users", uid, "appData", "state");
}

function sanitizePayload(payload) {
    const clean = JSON.parse(JSON.stringify(payload || {}));
    return {
        version: Number.isInteger(clean.version) ? clean.version : 2,
        updatedAt: typeof clean.updatedAt === "string" && clean.updatedAt.length >= 10
            ? clean.updatedAt
            : new Date().toISOString(),
        theme: clean.theme === "dark" ? "dark" : "light",
        tasks: Array.isArray(clean.tasks) ? clean.tasks : [],
        transactions: Array.isArray(clean.transactions) ? clean.transactions : [],
        budgets: clean.budgets && typeof clean.budgets === "object" && !Array.isArray(clean.budgets) ? clean.budgets : {},
        schedule: clean.schedule && typeof clean.schedule === "object" && !Array.isArray(clean.schedule) ? clean.schedule : {},
        weeklyHistory: Array.isArray(clean.weeklyHistory) ? clean.weeklyHistory : []
    };
}

function stopRealtimeListener() {
    if (unsubscribeDoc) {
        unsubscribeDoc();
        unsubscribeDoc = null;
    }
}

function startRealtimeListener(user) {
    stopRealtimeListener();
    const ref = userStateRef(user.uid);
    let initialHandled = false;

    unsubscribeDoc = onSnapshot(
        ref,
        (snapshot) => {
            if (!initialHandled) {
                initialHandled = true;
                if (snapshot.exists()) {
                    remoteDataListener?.(snapshot.data(), { isInitial: true, fromCache: snapshot.metadata.fromCache });
                } else {
                    remoteDataListener?.(null, { isInitial: true, fromCache: snapshot.metadata.fromCache });
                }
                return;
            }
            if (snapshot.metadata.hasPendingWrites) return;
            if (snapshot.exists()) {
                remoteDataListener?.(snapshot.data(), { isInitial: false, fromCache: snapshot.metadata.fromCache });
            }
        },
        (error) => {
            syncStatusListener?.("error", error?.message || "Erro ao sincronizar com o Google.");
        }
    );
}

getRedirectResult(auth).catch(() => {});

onAuthStateChanged(auth, (user) => {
    currentUser = user || null;
    if (currentUser) {
        startRealtimeListener(currentUser);
    } else {
        stopRealtimeListener();
    }
    authListener?.(currentUser);
});

window.FirebaseCloud = {
    isAvailable: true,
    hostingUrl: "https://minha-lista-ujoao.web.app",
    getCurrentUser() {
        return currentUser;
    },
    subscribe({ onAuth, onRemoteData, onStatus }) {
        authListener = onAuth;
        remoteDataListener = onRemoteData;
        syncStatusListener = onStatus;
        if (currentUser !== null) {
            authListener?.(currentUser);
        }
    },
    async signInWithGoogle() {
        try {
            const result = await signInWithPopup(auth, googleProvider);
            return result.user;
        } catch (error) {
            if (error?.code === "auth/popup-blocked" || error?.code === "auth/operation-not-supported-in-this-environment") {
                await signInWithRedirect(auth, googleProvider);
                return null;
            }
            throw error;
        }
    },
    async signOutGoogle() {
        stopRealtimeListener();
        await signOut(auth);
    },
    async fetchNow() {
        if (!currentUser) return null;
        const snap = await getDoc(userStateRef(currentUser.uid));
        return snap.exists() ? snap.data() : null;
    },
    async saveState(payload) {
        if (!currentUser) return false;
        const clean = sanitizePayload(payload);
        syncStatusListener?.("syncing");
        await setDoc(userStateRef(currentUser.uid), clean);
        syncStatusListener?.("connected", new Date().toISOString());
        return true;
    }
};

window.dispatchEvent(new CustomEvent("firebase-cloud-ready"));
