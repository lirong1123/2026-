import { initializeApp } from "firebase/app";
// ① 到 Firebase 主控台 > 專案設定 > 你的應用程式（網頁 </>），把「firebaseConfig」的內容貼到下面
window.FB_CONFIG = {
  apiKey: "AIzaSyBEcVOi4CG7y7AlcbFb3LSk3et1OTdSPfQ",
  authDomain: "project-3109487577078846034.firebaseapp.com",
  projectId: "project-3109487577078846034",
  storageBucket: "project-3109487577078846034.firebasestorage.app",
  messagingSenderId: "941916909013",
  appId: "1:941916909013:web:48dc1df1f90735c225e15c"
};
// ② 工作人員帳號的 Email（要和 Firebase Authentication 建立的使用者一致，也要和 firestore.rules 裡的一致）
window.STAFF_EMAIL = "staff@example.com";

const app = initializeApp(firebaseConfig);