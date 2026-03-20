import React, { useState, useEffect } from 'react';
import { getProjects, createProject, deleteProject } from '../api';
import ProjectList from './ProjectList';
import TaskBoard from './TaskBoard';
import { LayoutDashboard, Plus } from 'lucide-react';

export default function Dashboard({ user }) {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");

  useEffect(() => {
    if (user) loadProjects();
  }, [user]);

  const loadProjects = () => {
    getProjects(user?.id).then(data => setProjects(data || [])).catch(console.error);
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    try {
      const proj = await createProject({ title: newTitle, description: newDesc, user_id: user?.id });
      setProjects([...projects, proj]);
      setNewTitle("");
      setNewDesc("");
      setIsCreating(false);
    } catch (err) {
      console.error(err);
      alert("Error saving project: " + (err.response?.data?.detail || err.message) + "\n\n(Tip: Double check that your Supabase URL and Key are exactly right in your backend/.env file!)");
    }
  };

  const handleDeleteProject = async (projectId) => {
    if (!window.confirm("Are you sure you want to delete this project? All tasks inside will be lost forever.")) return;
    try {
      await deleteProject(projectId);
      setProjects(projects.filter(p => p.id !== projectId));
      if (selectedProject?.id === projectId) setSelectedProject(null);
    } catch(err) {
      console.error(err);
      alert("Error deleting project.");
    }
  };

  return (
    <>
      <section className="sidebar glass-panel">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold flex items-center gap-2">
            <LayoutDashboard size={20} /> Projects
          </h2>
          <button className="secondary" style={{ padding: '6px' }} onClick={() => setIsCreating(!isCreating)}>
            <Plus size={16} />
          </button>
        </div>

        {isCreating && (
          <form onSubmit={handleCreateProject} className="mb-4 flex flex-col gap-2">
            <input
              placeholder="Project Title"
              value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
              autoFocus
            />
            <textarea
              placeholder="Description"
              value={newDesc}
              onChange={e => setNewDesc(e.target.value)}
              rows={2}
            />
            <button type="submit" className="text-sm">Save</button>
          </form>
        )}

        <ProjectList
          projects={projects}
          selectedProject={selectedProject}
          onSelect={setSelectedProject}
          onDelete={handleDeleteProject}
        />
      </section>

      <section className="main-content glass-panel" style={{ flex: 2 }}>
        {selectedProject ? (
          <TaskBoard project={selectedProject} />
        ) : (
          <div className="flex" style={{ height: '100%', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
            Select a project from the sidebar to view tasks
          </div>
        )}
      </section>
    </>
  );
}
