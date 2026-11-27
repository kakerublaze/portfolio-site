// Push src/data/portfolio.mjs to Firestore.
//   node scripts/seed.mjs
// Replaces ALL docs in `projects` and `experiences` (blogs untouched) and
// merges aboutMe / intros / stats / socials / techStack into config/main.
import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { getFirestore, collection, doc, getDocs, setDoc, writeBatch } from "firebase/firestore";
import dotenv from "dotenv";
import { config, projects, experiences } from "../src/data/portfolio.mjs";

dotenv.config({ path: ".env.local" });

const env = (k) => process.env[`NEXT_PUBLIC_FIREBASE_${k}`];
if (!env("API_KEY")) {
  console.error("Missing Firebase config in .env.local");
  process.exit(1);
}

const app = initializeApp({
    apiKey: env("API_KEY"),
    authDomain: env("AUTH_DOMAIN"),
    projectId: env("PROJECT_ID"),
    storageBucket: env("STORAGE_BUCKET"),
    messagingSenderId: env("MESSAGING_SENDER_ID"),
    appId: env("APP_ID"),
});
const db = getFirestore(app);

// Writes are owner-only (firestore.rules), so sign in as the admin first.
if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) {
  console.error("Set ADMIN_EMAIL and ADMIN_PASSWORD in .env.local");
  process.exit(1);
}
await signInWithEmailAndPassword(getAuth(app), process.env.ADMIN_EMAIL, process.env.ADMIN_PASSWORD);

async function replace(name, rows) {
  const batch = writeBatch(db);
  const old = await getDocs(collection(db, name));
  old.forEach((d) => batch.delete(d.ref));
  rows.forEach(({ slug, ...data }, order) =>
    batch.set(doc(db, name, slug), { ...data, order }),
  );
  await batch.commit();
  console.log(`${name}: removed ${old.size}, wrote ${rows.length}`);
}

await replace("projects", projects);
await replace("experiences", experiences);
await setDoc(doc(db, "config", "main"), config, { merge: true });
console.log("config/main: merged");
process.exit(0);
