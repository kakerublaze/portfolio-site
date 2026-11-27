import { db } from "@/lib/firebase";
import { collection, doc, getDoc, getDocs } from "firebase/firestore";
import * as local from "@/data/portfolio.mjs";

const NAV = [
  { path: "/", name: "Home", isVisible: true },
  { path: "/projects", name: "Projects", isVisible: true },
  { path: "/experience", name: "Experience", isVisible: true },
  { path: "/blogs", name: "Blogs", isVisible: true },
];

const byOrder = (a, b) => (a.order ?? 999) - (b.order ?? 999);

async function list(name, fallback) {
  try {
    const snap = await getDocs(collection(db, name));
    const rows = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    return rows.length ? rows.sort(byOrder) : fallback;
  } catch (e) {
    console.error(`Firestore ${name}:`, e.message);
    return fallback;
  }
}

export async function getConfig() {
  let remote = {};
  try {
    const snap = await getDoc(doc(db, "config", "main"));
    if (snap.exists()) remote = snap.data();
  } catch (e) {
    console.error("Firestore config:", e.message);
  }
  // Remote wins per-field, local fills gaps.
  const merged = { navLinks: NAV, ...local.config };
  for (const [k, v] of Object.entries(remote)) {
    if (v && (!Array.isArray(v) || v.length)) merged[k] = v;
  }
  return merged;
}

export const getProjects = () =>
  list("projects", local.projects.map((p, i) => ({ id: p.slug, order: i, ...p })));

export const getExperiences = () =>
  list("experiences", local.experiences.map((e, i) => ({ id: e.slug, order: i, ...e })));

export const getBlogs = () => list("blogs", []);
