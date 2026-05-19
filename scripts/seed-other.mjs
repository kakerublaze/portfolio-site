import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";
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

// Data from src/constants/index.js
const experiences = [
  {
    role: "Technical Instructor (Part-time)",
    year: "2022",
    company: "BCM Career Classes",
    responsibility:
      "Taught programming fundamentals including C, C++, Java, and basic Android development. Focused on logic building, problem-solving, and hands-on practice while mentoring students for academic and practical growth.",
    techstacks: ["C", "C++", "Java", "Android", "Teaching", "Mentorship"],
  },
  {
    role: "Mobile Application Developer (Flutter)",
    year: "Nov 2022 - Dec 2023",
    company: "Codex Lancers",
    responsibility:
      "Built and shipped 10+ production-ready mobile applications across SaaS, healthcare, AI, logistics, and consumer domains. Implemented real-time chat, voice/video calls, payments, maps, and push notifications while following clean architecture and scalable development practices.",
    techstacks: [
      "Flutter",
      "Dart",
      "Firebase",
      "REST APIs",
      "GetX",
      "Node.js",
      "Google Maps",
    ],
  },
  {
    role: "Mobile Application Developer (Flutter)",
    year: "Dec 2023 - Present",
    company: "CORE EHS",
    responsibility:
      "Developing and maintaining enterprise-grade mobile applications for safety and compliance systems used by large organizations. Worked on QR-based inspections, geo-fencing alerts, escalation workflows, document scanning, OCR, analytics dashboards, and report generation while collaborating closely with backend and product teams.",
    techstacks: [
      "Flutter",
      "Dart",
      "Firebase",
      "REST APIs",
      "GetX",
      "Android",
      "iOS",
    ],
  },
  {
    role: "Technical Instructor (Vocational Instructor)",
    year: "(Sep-Oct 2025) -/- (Jan-Feb 2026)",
    company: "SDJ International College",
    responsibility:
      "Conducted vocational training programs and short-term technical workshops on programming fundamentals and mobile application development. Guided students through hands-on projects, real-world use cases, and clean coding practices aligned with industry standards.",
    techstacks: [
      "Flutter",
      "Java",
      "Android",
      "Mobile Development",
      "Teaching",
      "Mentorship",
    ],
  },
];

const blogs = [
  // You can add your initial blogs here if you have any. 
  // e.g. { title: "My First Blog", category: "Tech", description: "...", techstacks: ["Next.js"], status: "published", link: "/blogs/first", year: "2026" }
];

async function seedDatabase() {
  if (!firebaseConfig.apiKey) {
    console.error("Firebase config is missing! Please check your .env.local file.");
    return;
  }

  const experiencesCollection = collection(db, "experiences");
  const blogsCollection = collection(db, "blogs");

  console.log("Seeding experiences...");
  // Use index to preserve their original order
  for (let i = 0; i < experiences.length; i++) {
    try {
      const data = { ...experiences[i], order: i };
      const docRef = await addDoc(experiencesCollection, data);
      console.log(`Experience added with ID: ${docRef.id} - ${data.role}`);
    } catch (e) {
      console.error("Error adding experience: ", e);
    }
  }

  console.log("Seeding blogs...");
  for (let i = 0; i < blogs.length; i++) {
    try {
      const data = { ...blogs[i], order: i };
      const docRef = await addDoc(blogsCollection, data);
      console.log(`Blog added with ID: ${docRef.id} - ${data.title}`);
    } catch (e) {
      console.error("Error adding blog: ", e);
    }
  }

  console.log("Seeding complete!");
  process.exit(0);
}

seedDatabase();
