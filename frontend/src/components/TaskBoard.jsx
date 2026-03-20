import React, { useState, useEffect } from 'react';
import { getTasks, createTask, updateTaskStatus, generateTasks, deleteTask } from '../api';
import { Plus, Sparkles, CheckCircle2, Circle, Clock, Trash2 } from 'lucide-react';

export default function TaskBoard({ project }) {
  const [tasks, setTasks] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskAssignee, setNewTaskAssignee] = useState("");
  const [newTaskDueDate, setNewTaskDueDate] = useState("");

  useEffect(() => {
    if (project) {
      loadTasks();
    }
  }, [project]);

  const loadTasks = () => {
    getTasks(project.id).then(data => setTasks(data || [])).catch(console.error);
  };

  const handleGenerateAI = async () => {
    if (!project.description) {
      alert("Project needs a description for AI to generate tasks!");
      return;
    }
    setIsGenerating(true);
    try {
      const res = await generateTasks(project.id, project.description);
      if (res.tasks) {
        setTasks(prev => [...prev, ...res.tasks]);
      }
    } catch (e) {
      console.error(e);
      alert("Error generating tasks.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    try {
      const task = await createTask({ 
        project_id: project.id, 
        title: newTaskTitle, 
        status: 'todo',
        assignee: newTaskAssignee || null,
        due_date: newTaskDueDate || null
      });
      setTasks([...tasks, task]);
      setNewTaskTitle("");
      setNewTaskAssignee("");
      setNewTaskDueDate("");
    } catch (e) {
      console.error(e);
      alert("Failed to create task! \n\nReason: " + (e.response?.data?.detail || e.message) + "\n\n(Did you forget to run the SQL code to add the Assignee and Due Date columns in your Supabase database?)");
    }
  };

  const handleStatusChange = async (taskId, currentStatus) => {
    const nextStatus = currentStatus === 'todo' ? 'in_progress' : currentStatus === 'in_progress' ? 'done' : 'todo';
    try {
      const updated = await updateTaskStatus(taskId, nextStatus);
      setTasks(tasks.map(t => t.id === taskId ? updated : t));
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await deleteTask(taskId);
      setTasks(tasks.filter(t => t.id !== taskId));
    } catch(err) {
      console.error(err);
      alert("Error deleting task.");
    }
  };

  const getStatusIcon = (status) => {
    if (status === 'done') return <CheckCircle2 size={16} className="text-gray" />;
    if (status === 'in_progress') return <Clock size={16} color="var(--accent-color)" />;
    return <Circle size={16} className="text-gray" />;
  };

  return (
    <div className="flex flex-col" style={{ height: '100%' }}>
      <div className="flex justify-between items-center mb-4 pb-4" style={{ borderBottom: '1px solid var(--border-color)' }}>
        <div>
          <h2 className="font-semibold text-lg">{project.title}</h2>
          <p className="text-sm text-gray">{project.description}</p>
        </div>
        <button className="secondary" onClick={handleGenerateAI} disabled={isGenerating}>
          <Sparkles size={16} color={isGenerating ? "var(--text-secondary)" : "#bd93f9"} />
          {isGenerating ? "Generating..." : "AI Auto-Tasks"}
        </button>
      </div>

      <div className="flex gap-4" style={{ flex: 1, overflowX: 'auto', paddingBottom: '12px', alignItems: 'flex-start' }}>
        {tasks.map(task => (
           <div key={task.id} className="flex flex-col justify-between" style={{
             minWidth: '280px', maxWidth: '280px', minHeight: '140px', padding: '16px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', borderRadius: '8px'
           }}>
             <div className="flex items-start gap-3">
               <div style={{ cursor: 'pointer', marginTop: '2px' }} onClick={() => handleStatusChange(task.id, task.status)}>
                 {getStatusIcon(task.status)}
               </div>
               <div style={{ flex: 1 }}>
                 <div className="font-semibold text-sm" style={{ textDecoration: task.status === 'done' ? 'line-through' : 'none', color: task.status === 'done' ? 'var(--text-secondary)' : 'var(--text-primary)', wordBreak: 'break-word' }}>
                   {task.title}
                 </div>
                 {task.description && <div className="text-xs text-gray mt-2" style={{ wordBreak: 'break-word' }}>{task.description}</div>}
               </div>
             </div>

             <div className="flex flex-col mt-auto pt-4 gap-3" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
               {(task.assignee || task.due_date) && (
                 <div className="flex justify-between items-center text-xs" style={{ color: 'var(--text-secondary)' }}>
                   {task.assignee && <span className="flex items-center gap-1 font-medium" style={{ color: 'var(--accent-color)' }}>👤 {task.assignee}</span>}
                   {task.due_date && <span className="flex items-center gap-1">📅 <span style={{ color: task.due_date < new Date().toISOString().split('T')[0] ? '#ff7b72' : 'inherit' }}>{task.due_date}</span></span>}
                 </div>
               )}
               <div className="flex items-center justify-between">
                 <span className={`badge ${task.status}`}>
                   {task.status.replace('_', ' ')}
                 </span>
                 <button className="secondary" style={{ padding: '4px', border: 'none', background: 'transparent', cursor: 'pointer' }} onClick={() => handleDeleteTask(task.id)}>
                   <Trash2 size={16} color="#8b949e" />
                 </button>
               </div>
             </div>
           </div>
        ))}
        {tasks.length === 0 && <div className="text-sm text-gray mt-4 text-center" style={{ width: '100%' }}>No tasks yet.</div>}
      </div>

      <form onSubmit={handleCreateTask} className="mt-4 flex flex-col gap-2 p-4" style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
        <input 
          placeholder="New task title..." 
          value={newTaskTitle} 
          onChange={e => setNewTaskTitle(e.target.value)}
        />
        <div className="flex gap-2">
          <input 
            type="text"
            placeholder="Assign member..." 
            value={newTaskAssignee} 
            onChange={e => setNewTaskAssignee(e.target.value)}
            style={{ flex: 1 }}
          />
          <input 
            type="date"
            title="Set Deadline"
            value={newTaskDueDate} 
            onChange={e => setNewTaskDueDate(e.target.value)}
            style={{ width: '140px' }}
          />
          <button type="submit" style={{ whiteSpace: 'nowrap' }}><Plus size={16} /> Add Task</button>
        </div>
      </form>
    </div>
  );
}
