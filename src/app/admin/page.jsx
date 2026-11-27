"use client";
import { useRouter } from "next/navigation";

import { useState, useEffect } from "react";
import { db, getAdminAuth } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, updateDoc, collection, addDoc, getDocs, deleteDoc } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Trash2, Edit2, Plus, ExternalLink, X, ChevronLeft, ChevronRight, Search } from "lucide-react";

const POPULAR_TECHS = [
  "Flutter", "Dart", "Firebase", "Next.js", "Node.js", "React", "TypeScript", "JavaScript",
  "MongoDB", "PostgreSQL", "Tailwind", "GCP", "Docker", "Android", "iOS", "OpenCV",
  "Python", "Django", "Flask", "FastAPI", "Java", "Spring Boot", "Go", "Rust", "Ruby",
  "Rails", "PHP", "Laravel", "C++", "C#", "Swift", "Kotlin", "HTML5", "CSS3", "Sass",
  "Bootstrap", "Material UI", "Chakra UI", "AWS", "Azure", "Kubernetes", "Terraform",
  "Vercel", "Netlify", "Heroku", "Supabase", "Prisma", "GraphQL", "MySQL", "SQLite",
  "Redis", "Git", "GitHub", "GitLab", "Figma", "WordPress", "Shopify", "Vite", "Redux"
];

export default function AdminDashboard() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("config");
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Config State
  const [config, setConfig] = useState(null);

  // List States
  const [projects, setProjects] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [editingItem, setEditingItem] = useState(null); // { type, data }
  const [techSearch, setTechSearch] = useState("");

  // New Item States
  const [newProject, setNewProject] = useState({ title: "", category: "", description: "", techstacks: "", status: "active", playstore: "", appstore: "", link: "", showOnHome: false });
  const [newExperience, setNewExperience] = useState({ role: "", year: "", company: "", responsibility: "", techstacks: "", order: 0 });
  const [newBlog, setNewBlog] = useState({ title: "", category: "", description: "", techstacks: "", status: "draft", link: "", year: "", order: 0 });

  useEffect(() => {
    return onAuthStateChanged(getAdminAuth(), (user) => {
      if (!user) return router.push("/admin/login");
      fetchConfig();
      fetchListData();
    });
  }, [router]);

  const fetchConfig = async () => {
    try {
      const docRef = doc(db, "config", "main");
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        setConfig({
          ...data,
          techStack: data.techStack || [],
          socials: data.socials || { github: "", linkedin: "", instagram: "", mail: "", discord: "" }
        });
      }
    } catch (e) {
      console.error(e);
      toast({ title: "Error", description: "Failed to load configuration", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const fetchListData = async () => {
    try {
      const projSnap = await getDocs(collection(db, "projects"));
      setProjects(projSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));

      const expSnap = await getDocs(collection(db, "experiences"));
      setExperiences(expSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })).sort((a, b) => (a.order || 0) - (b.order || 0)));

      const blogSnap = await getDocs(collection(db, "blogs"));
      setBlogs(blogSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })).sort((a, b) => (a.order || 0) - (b.order || 0)));
    } catch (e) {
      console.error(e);
    }
  };

  const saveConfig = async () => {
    try {
      await updateDoc(doc(db, "config", "main"), config);
      toast({ title: "Success", description: "Configuration updated successfully!" });
    } catch (e) {
      toast({ title: "Error", description: "Failed to update configuration", variant: "destructive" });
    }
  };

  const deleteItem = async (collectionName, id) => {
    if (!confirm("Are you sure you want to delete this item?")) return;
    try {
      await deleteDoc(doc(db, collectionName, id));
      toast({ title: "Success", description: "Item deleted successfully!" });
      fetchListData();
    } catch (e) {
      console.error(e);
      toast({ title: "Error", description: "Failed to delete", variant: "destructive" });
    }
  };

  const addProject = async (e) => {
    e.preventDefault();
    try {
      const formattedProject = {
        ...newProject,
        techstacks: Array.isArray(newProject.techstacks) ? newProject.techstacks : newProject.techstacks.split(",").map(t => t.trim()).filter(Boolean),
        showOnHome: Boolean(newProject.showOnHome)
      };
      await addDoc(collection(db, "projects"), formattedProject);
      toast({ title: "Success", description: "Project added successfully!" });
      setNewProject({ title: "", category: "", description: "", techstacks: "", status: "active", playstore: "", appstore: "", link: "", showOnHome: false });
      fetchListData();
    } catch (e) {
      toast({ title: "Error", description: "Failed to add project", variant: "destructive" });
    }
  };

  const updateItem = async (e) => {
    e.preventDefault();
    try {
      const { type, data } = editingItem;
      const docRef = doc(db, type, data.id);
      const formattedData = { ...data };
      delete formattedData.id;
      
      if (typeof formattedData.techstacks === 'string') {
        formattedData.techstacks = formattedData.techstacks.split(",").map(t => t.trim()).filter(Boolean);
      }

      await updateDoc(docRef, formattedData);
      toast({ title: "Success", description: "Updated successfully!" });
      setEditingItem(null);
      fetchListData();
    } catch (e) {
      toast({ title: "Error", description: "Failed to update", variant: "destructive" });
    }
  };

  const addExperience = async (e) => {
    e.preventDefault();
    try {
      const formattedExp = {
        ...newExperience,
        techstacks: newExperience.techstacks.split(",").map(t => t.trim()).filter(Boolean),
        order: Number(newExperience.order)
      };
      await addDoc(collection(db, "experiences"), formattedExp);
      toast({ title: "Success", description: "Experience added successfully!" });
      setNewExperience({ role: "", year: "", company: "", responsibility: "", techstacks: "", order: 0 });
      fetchListData();
    } catch (e) {
      toast({ title: "Error", description: "Failed to add experience", variant: "destructive" });
    }
  };

  const addBlog = async (e) => {
    e.preventDefault();
    try {
      const formattedBlog = {
        ...newBlog,
        techstacks: newBlog.techstacks.split(",").map(t => t.trim()).filter(Boolean),
        order: Number(newBlog.order)
      };
      await addDoc(collection(db, "blogs"), formattedBlog);
      toast({ title: "Success", description: "Blog added successfully!" });
      setNewBlog({ title: "", category: "", description: "", techstacks: "", status: "draft", link: "", year: "", order: 0 });
      fetchListData();
    } catch (e) {
      toast({ title: "Error", description: "Failed to add blog", variant: "destructive" });
    }
  };

  if (loading) return <div className="p-10 text-center">Loading dashboard...</div>;

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-64 space-y-2">
          <Button variant={activeTab === "config" ? "default" : "ghost"} className="w-full justify-start" onClick={() => setActiveTab("config")}>Configuration</Button>
          <Button variant={activeTab === "projects" ? "default" : "ghost"} className="w-full justify-start" onClick={() => setActiveTab("projects")}>Add Project</Button>
          <Button variant={activeTab === "experiences" ? "default" : "ghost"} className="w-full justify-start" onClick={() => setActiveTab("experiences")}>Add Experience</Button>
          <Button variant={activeTab === "blogs" ? "default" : "ghost"} className="w-full justify-start" onClick={() => setActiveTab("blogs")}>Add Blog</Button>
        </div>

        {/* Content Area */}
        <div className="flex-1">
          {activeTab === "config" && config && (
            <div className="space-y-6">
              <Card>
                <CardHeader><CardTitle>About Me Settings</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Title</Label>
                    <Input value={config.aboutMe?.title || ""} onChange={(e) => setConfig({...config, aboutMe: {...config.aboutMe, title: e.target.value}})} />
                  </div>
                  <div>
                    <Label>Subtitle</Label>
                    <Input value={config.aboutMe?.subtitle || ""} onChange={(e) => setConfig({...config, aboutMe: {...config.aboutMe, subtitle: e.target.value}})} />
                  </div>
                  <div>
                    <Label>Short Description (Hero section)</Label>
                    <Textarea rows={3} value={config.aboutMe?.shortDescription || ""} onChange={(e) => setConfig({...config, aboutMe: {...config.aboutMe, shortDescription: e.target.value}})} />
                  </div>
                  <div>
                    <Label>Long Description (About Me section)</Label>
                    <Textarea rows={5} value={config.aboutMe?.longDescription || ""} onChange={(e) => setConfig({...config, aboutMe: {...config.aboutMe, longDescription: e.target.value}})} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle>Social Links</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  {Object.keys(config.socials).map((platform) => (
                    <div key={platform}>
                      <Label className="capitalize">{platform}</Label>
                      <Input 
                        value={config.socials[platform] || ""} 
                        onChange={(e) => setConfig({
                          ...config, 
                          socials: { ...config.socials, [platform]: e.target.value }
                        })} 
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Tech Stack</CardTitle>
                  <CardDescription>Manage and order the technologies displayed in your profile</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Tech Stack Visual Badges */}
                  <div>
                    <Label className="block mb-2">Active Technologies (Click arrows to reorder, X to remove)</Label>
                    <div className="flex flex-wrap gap-2.5 p-4 border-2 border-black dark:border-white rounded-xl bg-zinc-50 dark:bg-zinc-900/50 min-h-[68px]">
                      {config.techStack && config.techStack.length > 0 ? (
                        config.techStack.map((tech, index) => (
                          <div 
                            key={`${tech}-${index}`} 
                            className="group flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 border-black dark:border-zinc-700 bg-white dark:bg-zinc-800 text-sm font-semibold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all"
                          >
                            <span>{tech}</span>
                            
                            {/* Reordering Controls */}
                            <div className="flex items-center ml-1 border-l border-zinc-200 dark:border-zinc-700 pl-1.5 gap-0.5 opacity-60 group-hover:opacity-100 transition-opacity">
                              <button
                                type="button"
                                disabled={index === 0}
                                onClick={() => {
                                  const newTechs = [...config.techStack];
                                  const temp = newTechs[index];
                                  newTechs[index] = newTechs[index - 1];
                                  newTechs[index - 1] = temp;
                                  setConfig({ ...config, techStack: newTechs });
                                }}
                                className="p-0.5 rounded hover:bg-zinc-100 dark:hover:bg-zinc-700 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                                title="Move left"
                              >
                                <ChevronLeft size={14} />
                              </button>
                              <button
                                type="button"
                                disabled={index === config.techStack.length - 1}
                                onClick={() => {
                                  const newTechs = [...config.techStack];
                                  const temp = newTechs[index];
                                  newTechs[index] = newTechs[index + 1];
                                  newTechs[index + 1] = temp;
                                  setConfig({ ...config, techStack: newTechs });
                                }}
                                className="p-0.5 rounded hover:bg-zinc-100 dark:hover:bg-zinc-700 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                                title="Move right"
                              >
                                <ChevronRight size={14} />
                              </button>
                            </div>

                            {/* Remove Button */}
                            <button
                              type="button"
                              onClick={() => {
                                const newTechs = config.techStack.filter((_, i) => i !== index);
                                setConfig({ ...config, techStack: newTechs });
                              }}
                              className="ml-1 p-0.5 rounded-full hover:bg-red-100 dark:hover:bg-red-900/40 text-zinc-500 hover:text-red-600 dark:text-zinc-400 dark:hover:text-red-400 transition-colors"
                              title="Remove"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        ))
                      ) : (
                        <div className="text-zinc-500 text-sm italic m-auto">No technologies added yet. Use the selector below to start adding.</div>
                      )}
                    </div>
                  </div>

                  {/* Search and Suggestion Inputs */}
                  <div className="relative space-y-2">
                    <Label>Add New Technology</Label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Input
                          placeholder="Search popular technologies (e.g., Python, React) or type a custom one..."
                          value={techSearch}
                          onChange={(e) => setTechSearch(e.target.value)}
                          className="pl-9 border-2 border-black dark:border-zinc-700"
                        />
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={16} />
                        {techSearch && (
                          <button
                            type="button"
                            onClick={() => setTechSearch("")}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
                          >
                            <X size={16} />
                          </button>
                        )}
                      </div>
                      
                      {techSearch.trim() && !(config.techStack || []).some(t => t.toLowerCase() === techSearch.trim().toLowerCase()) && (
                        <Button
                          type="button"
                          onClick={() => {
                            const trimmed = techSearch.trim();
                            const matchingPopular = POPULAR_TECHS.find(t => t.toLowerCase() === trimmed.toLowerCase());
                            const newTech = matchingPopular || trimmed;
                            
                            const newTechs = [...(config.techStack || []), newTech];
                            setConfig({ ...config, techStack: newTechs });
                            setTechSearch("");
                            toast({ title: "Added", description: `Added "${newTech}" to your Tech Stack.` });
                          }}
                          className="border-2 border-black bg-white text-black hover:bg-zinc-100 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all dark:border-white dark:bg-zinc-900 dark:text-white"
                        >
                          Add &quot;{techSearch.trim()}&quot;
                        </Button>
                      )}
                    </div>

                    {/* Auto-suggest dropdown of popular options */}
                    {techSearch.trim() && (
                      <div className="absolute z-10 w-full mt-1 max-h-48 overflow-y-auto rounded-md border-2 border-black bg-white p-1 shadow-lg dark:border-zinc-700 dark:bg-zinc-950">
                        {(() => {
                          const query = techSearch.toLowerCase().trim();
                          const filtered = POPULAR_TECHS.filter(
                            tech => tech.toLowerCase().includes(query) && 
                            !(config.techStack || []).some(existing => existing.toLowerCase() === tech.toLowerCase())
                          );

                          if (filtered.length === 0) {
                            return (
                              <div className="p-2 text-sm text-zinc-500 text-center">
                                No matching standard technologies. Type above to add as a custom skill!
                              </div>
                            );
                          }

                          return filtered.map((tech) => (
                            <button
                              key={tech}
                              type="button"
                              onClick={() => {
                                const newTechs = [...(config.techStack || []), tech];
                                setConfig({ ...config, techStack: newTechs });
                                setTechSearch("");
                                toast({ title: "Added", description: `Added "${tech}" to your Tech Stack.` });
                              }}
                              className="flex w-full items-center px-3 py-2 text-sm text-left rounded-sm hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                            >
                              <Plus size={14} className="mr-2 text-zinc-400" />
                              {tech}
                            </button>
                          ));
                        })()}
                      </div>
                    )}
                  </div>

                  {/* Pre-defined popular categories container so they can click one directly */}
                  <div className="mt-4">
                    <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider block mb-2">Quick Add Popular Technologies:</span>
                    <div className="flex flex-wrap gap-1.5 p-2.5 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl bg-zinc-50/50 dark:bg-zinc-900/30">
                      {POPULAR_TECHS.filter(
                        tech => !(config.techStack || []).some(existing => existing.toLowerCase() === tech.toLowerCase())
                      ).slice(0, 18).map((tech) => (
                        <button
                          key={tech}
                          type="button"
                          onClick={() => {
                            const newTechs = [...(config.techStack || []), tech];
                            setConfig({ ...config, techStack: newTechs });
                            toast({ title: "Added", description: `Added "${tech}" to your Tech Stack.` });
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border-2 border-black dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all cursor-pointer shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[0.5px] hover:translate-x-[0.5px] hover:shadow-none"
                        >
                          <Plus size={10} />
                          {tech}
                        </button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle>Navigation Visibility</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  {config.navLinks?.map((link, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span>{link.name} Tab</span>
                      <Button variant="outline" onClick={() => {
                        const newLinks = [...config.navLinks];
                        newLinks[index].isVisible = !newLinks[index].isVisible;
                        setConfig({...config, navLinks: newLinks});
                      }}>
                        {link.isVisible ? "Visible" : "Hidden"}
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle>Intros (Floating Bubble)</CardTitle><CardDescription>Comma separated list</CardDescription></CardHeader>
                <CardContent>
                  <Textarea rows={3} value={config.intros?.join(", ") || ""} onChange={(e) => setConfig({...config, intros: e.target.value.split(",").map(i => i.trim()).filter(Boolean)})} />
                </CardContent>
              </Card>

              <Button onClick={saveConfig} className="w-full">Save All Configurations</Button>
            </div>
          )}

          {activeTab === "projects" && (
            <div className="space-y-8">
              <Card>
                <CardHeader><CardTitle>Add New Project</CardTitle></CardHeader>
                <CardContent>
                  <form onSubmit={addProject} className="space-y-4">
                    <div><Label>Title</Label><Input required value={newProject.title} onChange={e => setNewProject({...newProject, title: e.target.value})} /></div>
                    <div><Label>Category</Label><Input required value={newProject.category} onChange={e => setNewProject({...newProject, category: e.target.value})} /></div>
                    <div><Label>Description</Label><Textarea required value={newProject.description} onChange={e => setNewProject({...newProject, description: e.target.value})} /></div>
                    <div><Label>Tech Stacks (comma separated)</Label><Input required value={newProject.techstacks} onChange={e => setNewProject({...newProject, techstacks: e.target.value})} /></div>
                    <div className="grid grid-cols-2 gap-4">
                      <div><Label>PlayStore Link</Label><Input value={newProject.playstore} onChange={e => setNewProject({...newProject, playstore: e.target.value})} /></div>
                      <div><Label>AppStore Link</Label><Input value={newProject.appstore} onChange={e => setNewProject({...newProject, appstore: e.target.value})} /></div>
                      <div><Label>Web Link</Label><Input value={newProject.link} onChange={e => setNewProject({...newProject, link: e.target.value})} /></div>
                      <div><Label>Status</Label><Input value={newProject.status} onChange={e => setNewProject({...newProject, status: e.target.value})} /></div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input 
                        type="checkbox" 
                        id="showOnHome" 
                        checked={newProject.showOnHome} 
                        onChange={e => setNewProject({...newProject, showOnHome: e.target.checked})} 
                      />
                      <Label htmlFor="showOnHome">Show on Home Page</Label>
                    </div>
                    <Button type="submit">Add Project</Button>
                  </form>
                </CardContent>
              </Card>

              <div className="space-y-4">
                <h3 className="text-xl font-bold">Existing Projects</h3>
                <div className="grid gap-4">
                  {projects.map((project) => (
                    <Card key={project.id}>
                      <CardHeader className="p-4 flex flex-row items-center justify-between">
                        <div>
                          <CardTitle className="text-lg">{project.title}</CardTitle>
                          <CardDescription>{project.category}</CardDescription>
                        </div>
                        <div className="flex gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="icon" onClick={() => setEditingItem({ type: "projects", data: { ...project, techstacks: project.techstacks.join(", ") } })}>
                                <Edit2 size={16} />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[425px]">
                              <DialogHeader><DialogTitle>Edit Project</DialogTitle></DialogHeader>
                              {editingItem && editingItem.type === "projects" && (
                                <form onSubmit={updateItem} className="space-y-4 py-4">
                                  <div><Label>Title</Label><Input required value={editingItem.data.title} onChange={e => setEditingItem({...editingItem, data: {...editingItem.data, title: e.target.value}})} /></div>
                                  <div><Label>Description</Label><Textarea required value={editingItem.data.description} onChange={e => setEditingItem({...editingItem, data: {...editingItem.data, description: e.target.value}})} /></div>
                                  <div><Label>Tech Stacks</Label><Input required value={editingItem.data.techstacks} onChange={e => setEditingItem({...editingItem, data: {...editingItem.data, techstacks: e.target.value}})} /></div>
                                  <div className="flex items-center space-x-2">
                                    <input type="checkbox" id="editShowOnHome" checked={editingItem.data.showOnHome} onChange={e => setEditingItem({...editingItem, data: {...editingItem.data, showOnHome: e.target.checked}})} />
                                    <Label htmlFor="editShowOnHome">Show on Home Page</Label>
                                  </div>
                                  <DialogFooter><Button type="submit">Save Changes</Button></DialogFooter>
                                </form>
                              )}
                            </DialogContent>
                          </Dialog>
                          <Button variant="destructive" size="icon" onClick={() => deleteItem("projects", project.id)}>
                            <Trash2 size={16} />
                          </Button>
                        </div>
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "experiences" && (
            <div className="space-y-8">
              <Card>
                <CardHeader><CardTitle>Add New Experience</CardTitle></CardHeader>
                <CardContent>
                  <form onSubmit={addExperience} className="space-y-4">
                    <div><Label>Role</Label><Input required value={newExperience.role} onChange={e => setNewExperience({...newExperience, role: e.target.value})} /></div>
                    <div><Label>Company</Label><Input required value={newExperience.company} onChange={e => setNewExperience({...newExperience, company: e.target.value})} /></div>
                    <div><Label>Year (e.g. 2022 - 2023)</Label><Input required value={newExperience.year} onChange={e => setNewExperience({...newExperience, year: e.target.value})} /></div>
                    <div><Label>Responsibility</Label><Textarea required value={newExperience.responsibility} onChange={e => setNewExperience({...newExperience, responsibility: e.target.value})} /></div>
                    <div><Label>Tech Stacks (comma separated)</Label><Input required value={newExperience.techstacks} onChange={e => setNewExperience({...newExperience, techstacks: e.target.value})} /></div>
                    <div><Label>Sort Order</Label><Input type="number" required value={newExperience.order} onChange={e => setNewExperience({...newExperience, order: e.target.value})} /></div>
                    <Button type="submit">Add Experience</Button>
                  </form>
                </CardContent>
              </Card>

              <div className="space-y-4">
                <h3 className="text-xl font-bold">Existing Experiences</h3>
                <div className="grid gap-4">
                  {experiences.map((exp) => (
                    <Card key={exp.id}>
                      <CardHeader className="p-4 flex flex-row items-center justify-between">
                        <div>
                          <CardTitle className="text-lg">{exp.role}</CardTitle>
                          <CardDescription>{exp.company} | {exp.year}</CardDescription>
                        </div>
                        <div className="flex gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="icon" onClick={() => setEditingItem({ type: "experiences", data: { ...exp, techstacks: exp.techstacks.join(", ") } })}>
                                <Edit2 size={16} />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[425px]">
                              <DialogHeader><DialogTitle>Edit Experience</DialogTitle></DialogHeader>
                              {editingItem && editingItem.type === "experiences" && (
                                <form onSubmit={updateItem} className="space-y-4 py-4">
                                  <div><Label>Role</Label><Input required value={editingItem.data.role} onChange={e => setEditingItem({...editingItem, data: {...editingItem.data, role: e.target.value}})} /></div>
                                  <div><Label>Company</Label><Input required value={editingItem.data.company} onChange={e => setEditingItem({...editingItem, data: {...editingItem.data, company: e.target.value}})} /></div>
                                  <div><Label>Responsibility</Label><Textarea required value={editingItem.data.responsibility} onChange={e => setEditingItem({...editingItem, data: {...editingItem.data, responsibility: e.target.value}})} /></div>
                                  <div><Label>Order</Label><Input type="number" required value={editingItem.data.order} onChange={e => setEditingItem({...editingItem, data: {...editingItem.data, order: Number(e.target.value)}})} /></div>
                                  <DialogFooter><Button type="submit">Save Changes</Button></DialogFooter>
                                </form>
                              )}
                            </DialogContent>
                          </Dialog>
                          <Button variant="destructive" size="icon" onClick={() => deleteItem("experiences", exp.id)}>
                            <Trash2 size={16} />
                          </Button>
                        </div>
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "blogs" && (
            <div className="space-y-8">
              <Card>
                <CardHeader><CardTitle>Add New Blog</CardTitle></CardHeader>
                <CardContent>
                  <form onSubmit={addBlog} className="space-y-4">
                    <div><Label>Title</Label><Input required value={newBlog.title} onChange={e => setNewBlog({...newBlog, title: e.target.value})} /></div>
                    <div><Label>Category</Label><Input required value={newBlog.category} onChange={e => setNewBlog({...newBlog, category: e.target.value})} /></div>
                    <div><Label>Description</Label><Textarea required value={newBlog.description} onChange={e => setNewBlog({...newBlog, description: e.target.value})} /></div>
                    <div><Label>Tech Stacks (comma separated)</Label><Input required value={newBlog.techstacks} onChange={e => setNewBlog({...newBlog, techstacks: e.target.value})} /></div>
                    <div className="grid grid-cols-2 gap-4">
                      <div><Label>Link</Label><Input required value={newBlog.link} onChange={e => setNewBlog({...newBlog, link: e.target.value})} /></div>
                      <div><Label>Year</Label><Input value={newBlog.year} onChange={e => setNewBlog({...newBlog, year: e.target.value})} /></div>
                      <div><Label>Status</Label><Input value={newBlog.status} onChange={e => setNewBlog({...newBlog, status: e.target.value})} /></div>
                      <div><Label>Sort Order</Label><Input type="number" required value={newBlog.order} onChange={e => setNewBlog({...newBlog, order: e.target.value})} /></div>
                    </div>
                    <Button type="submit">Add Blog</Button>
                  </form>
                </CardContent>
              </Card>

              <div className="space-y-4">
                <h3 className="text-xl font-bold">Existing Blogs</h3>
                <div className="grid gap-4">
                  {blogs.map((blog) => (
                    <Card key={blog.id}>
                      <CardHeader className="p-4 flex flex-row items-center justify-between">
                        <div>
                          <CardTitle className="text-lg">{blog.title}</CardTitle>
                          <CardDescription>{blog.category} | {blog.year}</CardDescription>
                        </div>
                        <div className="flex gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="icon" onClick={() => setEditingItem({ type: "blogs", data: { ...blog, techstacks: blog.techstacks.join(", ") } })}>
                                <Edit2 size={16} />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[425px]">
                              <DialogHeader><DialogTitle>Edit Blog</DialogTitle></DialogHeader>
                              {editingItem && editingItem.type === "blogs" && (
                                <form onSubmit={updateItem} className="space-y-4 py-4">
                                  <div><Label>Title</Label><Input required value={editingItem.data.title} onChange={e => setEditingItem({...editingItem, data: {...editingItem.data, title: e.target.value}})} /></div>
                                  <div><Label>Description</Label><Textarea required value={editingItem.data.description} onChange={e => setEditingItem({...editingItem, data: {...editingItem.data, description: e.target.value}})} /></div>
                                  <div><Label>Order</Label><Input type="number" required value={editingItem.data.order} onChange={e => setEditingItem({...editingItem, data: {...editingItem.data, order: Number(e.target.value)}})} /></div>
                                  <DialogFooter><Button type="submit">Save Changes</Button></DialogFooter>
                                </form>
                              )}
                            </DialogContent>
                          </Dialog>
                          <Button variant="destructive" size="icon" onClick={() => deleteItem("blogs", blog.id)}>
                            <Trash2 size={16} />
                          </Button>
                        </div>
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
