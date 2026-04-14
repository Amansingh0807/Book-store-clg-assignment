import { initializeApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env["VITE_API_KEY"],
  authDomain: import.meta.env["VITE_Auth_Domain"],
  projectId: import.meta.env["VITE_PROJECT_ID"],
  storageBucket: import.meta.env["VITE_STORAGE_BUCKET"],
  messagingSenderId: import.meta.env["VITE_MESSAGING_SENDERID"],
  appId: import.meta.env["VITE_APPID"],
};

const requiredKeys = [
  "VITE_API_KEY",
  "VITE_Auth_Domain",
  "VITE_PROJECT_ID",
  "VITE_STORAGE_BUCKET",
  "VITE_MESSAGING_SENDERID",
  "VITE_APPID",
] as const;

export const missingFirebaseEnvVars = requiredKeys.filter(
  (key) => !import.meta.env[key]
);

export const canInitFirebase = missingFirebaseEnvVars.length === 0;

let auth: Auth | null = null;

if (canInitFirebase) {
  const app = initializeApp(firebaseConfig);
  auth = getAuth(app);
} else {
  console.warn(
    "Firebase env vars are missing. Auth features are disabled until .env is configured.",
    missingFirebaseEnvVars
  );
}

export { auth };
