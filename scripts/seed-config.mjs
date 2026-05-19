import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc } from "firebase/firestore";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const configData = {
  navLinks: [
    { path: "/", name: "About", isVisible: true },
    { path: "/projects", name: "Projects", isVisible: true },
    { path: "/experience", name: "Experience", isVisible: true },
    { path: "/blogs", name: "Blogs", isVisible: true },
  ],
  intros: [
    "Software Engineer",
    "Graphic Designer",
    "Web Developer",
    "Problem Solver",
    "Creative Thinker",
    "Coffee Addict",
    "Tech Geek",
  ],
  aboutMe: {
    title: "Taher Dodia",
    subtitle: "Flutter Dev | Backend in Progress",
    shortDescription:
      "I build production-ready mobile applications with a strong focus on clean UI/UX, performance, and real-world usability. I primarily work with Flutter and enjoy exploring backend systems and applied computer vision in products.",
    longDescription:
      "I’m a mobile application developer with 3+ years of experience building production-grade Android and iOS applications. My core expertise lies in Flutter, where I focus on clean architecture, scalable codebases, and intuitive user experiences.\n\nI’ve worked on real-world and enterprise applications across safety, SaaS, health, and consumer domains, shipping apps used in production environments. Alongside mobile development, I’m actively strengthening my backend fundamentals using Firebase, Node.js, and REST APIs to better understand end-to-end systems and product architecture."
  }
};

async function seedConfig() {
  if (!firebaseConfig.apiKey) {
    console.error("Firebase config is missing! Please check your .env.local file.");
    return;
  }

  try {
    const configDocRef = doc(db, "config", "main");
    await setDoc(configDocRef, configData);
    console.log("Configuration successfully seeded to Firebase (config/main)!");
  } catch (e) {
    console.error("Error adding configuration: ", e);
  }

  process.exit(0);
}

seedConfig();
