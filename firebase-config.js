// 社用車管理アプリ Firebase 設定（プロジェクト: sharyo-shiden-suiryoku　四電エンジニアリング様 水力課）
// Firebase JS SDK v12.19.0（CDN / script type="module" で読み込む）
export const firebaseConfig = {
  apiKey: "AIzaSyBOvUZGSJzgiXTFSq9sqYjf-XF5jWaRgUI",
  authDomain: "sharyo-shiden-suiryoku.firebaseapp.com",
  projectId: "sharyo-shiden-suiryoku",
  storageBucket: "sharyo-shiden-suiryoku.firebasestorage.app",
  messagingSenderId: "1047678633224",
  appId: "1:1047678633224:web:ad60343467eef403e3d8bd"
};
export const FIREBASE_SDK_VERSION = "12.19.0";
// プッシュ通知の公開鍵（Firebase コンソール → プロジェクトの設定 → Cloud Messaging → ウェブプッシュ証明書 の「鍵ペア」）
// 空のあいだは通知の機能を出さない（四電様 水力課は通知は未定。使うときは Firebase で鍵を作ってここに入れる）
export const VAPID_KEY = "";
