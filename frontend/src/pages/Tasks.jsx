import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Plus, CheckCircle, Circle, Trash2, Calendar } from 'lucide-react';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '', description: '', dueDate: '', status: 'Pending', customer: ''
  });

  useEffect(() => {
    fetchTasks();
    fetchCustomers();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await api.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCustomers = async () => {
    try {
      const res = await api.get('/customers');
      setCustomers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const openModal = () => {
    setFormData({ title: '', description: '', dueDate: '', status: 'Pending', customer: '' });
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/tasks', formData);
      closeModal();
      fetchTasks();
    } catch (err) {
      alert('Error creating task');
    }
  };

  const toggleTaskStatus = async (task) => {
    const newStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
    try {
      await api.put(`/tasks/${task._id}`, { status: newStatus });
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTask = async (id) => {
    if (window.confirm('Delete this task?')) {
      try {
        await api.delete(`/tasks/${id}`);
        fetchTasks();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="tasks-page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1>Tasks</h1>
        <button className="btn btn-primary" onClick={openModal} style={{ width: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Plus size={18} /> New Task
        </button>
      </div>

      <div style={{ backgroundColor: 'var(--bg-secondary)', borderRadius: '12px', border: '1px solid var(--border-color)', padding: '16px' }}>
        {loading ? (
          <div>Loading tasks...</div>
        ) : tasks.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>No pending tasks!</div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {tasks.map(task => (
              <div key={task._id} style={{ 
                display: 'flex', alignItems: 'center', padding: '16px', 
                border: '1px solid var(--border-color)', borderRadius: '8px',
                backgroundColor: task.status === 'Completed' ? 'var(--bg-primary)' : 'var(--bg-secondary)',
                opacity: task.status === 'Completed' ? 0.6 : 1
              }}>
                <button 
                  onClick={() => toggleTaskStatus(task)} 
                  style={{ background: 'none', border: 'none', cursor: 'pointer', marginRight: '16px', color: task.status === 'Completed' ? 'var(--brand-primary)' : 'var(--text-secondary)' }}
                >
                  {task.status === 'Completed' ? <CheckCircle size={24} /> : <Circle size={24} />}
                </button>
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: 0, fontSize: '1.05rem', textDecoration: task.status === 'Completed' ? 'line-through' : 'none', color: 'var(--text-primary)' }}>
                    {task.title}
                  </h3>
                  {task.description && <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: '4px 0 0' }}>{task.description}</p>}
                </div>
                <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                     <Calendar size={14} /> 
                     {new Date(task.dueDate).toLocaleDateString()}
                   </div>
                   {task.customer && (
                     <div style={{ fontSize: '0.8rem', background: 'var(--bg-primary)', padding: '2px 8px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                       {task.customer.name}
                     </div>
                   )}
                </div>
                <button 
                  onClick={() => deleteTask(task._id)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', marginLeft: '24px', color: 'var(--danger)' }}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

       {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '32px', borderRadius: '12px', width: '100%', maxWidth: '500px', border: '1px solid var(--border-color)' }}>
             <h2 style={{ marginBottom: '24px' }}>Add Task</h2>
             <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '8px' }}>Title</label>
                  <input type="text" className="form-control" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
                </div>
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '8px' }}>Due Date</label>
                  <input type="date" className="form-control" value={formData.dueDate} onChange={e => setFormData({...formData, dueDate: e.target.value})} required />
                </div>
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '8px' }}>Related Customer (Optional)</label>
                  <select className="form-control" value={formData.customer} onChange={e => setFormData({...formData, customer: e.target.value})}>
                    <option value="">None</option>
                    {customers.map(c => <option key={c._id} value={c._id}>{c.name} ({c.company})</option>)}
                  </select>
                </div>
                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '8px' }}>Description</label>
                  <textarea className="form-control" rows="3" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                  <button type="button" onClick={closeModal} style={{ padding: '10px 16px', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-primary)', cursor: 'pointer' }}>Cancel</button>
                  <button type="submit" className="btn btn-primary" style={{ width: 'auto' }}>Save Task</button>
                </div>
             </form>
          </div>
        </div>
       )}
    </div>
  );
};

export default Tasks;
