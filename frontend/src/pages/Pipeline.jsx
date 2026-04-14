import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Plus } from 'lucide-react';

const STAGES = ['Lead', 'Qualified', 'Proposal', 'Negotiation', 'Closed-Won', 'Closed-Lost'];

const Pipeline = () => {
  const [deals, setDeals] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '', value: '', expectedCloseDate: '', stage: 'Lead', customer: ''
  });

  useEffect(() => {
    fetchDeals();
    fetchCustomers();
  }, []);

  const fetchDeals = async () => {
    try {
      const res = await api.get('/deals');
      setDeals(res.data);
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
    setFormData({ title: '', value: '', expectedCloseDate: '', stage: 'Lead', customer: '' });
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/deals', formData);
      closeModal();
      fetchDeals();
    } catch (err) {
      alert('Error creating deal');
    }
  };

  const updateDealStage = async (id, stage) => {
    try {
      await api.put(`/deals/${id}`, { stage });
      fetchDeals();
    } catch (err) {
      console.error(err);
    }
  };

  // Drag and drop setup can be complex from scratch, doing rudimentary click to move to next phase here
  // or a dropdown per card.
  
  return (
    <div className="pipeline-page" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexShrink: 0 }}>
        <h1>Sales Pipeline</h1>
        <button className="btn btn-primary" onClick={openModal} style={{ width: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Plus size={18} /> New Deal
        </button>
      </div>

      <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', paddingBottom: '16px', flex: 1 }}>
        {STAGES.map(stage => {
          const stageDeals = deals.filter(d => d.stage === stage);
          const stageTotal = stageDeals.reduce((sum, d) => sum + d.value, 0);

          return (
            <div key={stage} style={{ minWidth: '300px', backgroundColor: 'var(--bg-secondary)', borderRadius: '12px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ padding: '16px', borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', borderRadius: '12px 12px 0 0' }}>
                <h3 style={{ margin: 0, fontSize: '1rem', display: 'flex', justifyContent: 'space-between' }}>
                  {stage} <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{stageDeals.length}</span>
                </h3>
                <div style={{ marginTop: '4px', fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--brand-primary)' }}>
                  ${stageTotal.toLocaleString()}
                </div>
              </div>
              
              <div style={{ padding: '16px', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {stageDeals.map(deal => (
                  <div key={deal._id} style={{ padding: '16px', backgroundColor: 'var(--bg-primary)', borderRadius: '8px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
                    <div style={{ fontWeight: '600', marginBottom: '4px' }}>{deal.title}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                      {deal.customer?.name} ({deal.customer?.company || 'No Company'})
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ fontWeight: 'bold', color: 'var(--brand-primary)' }}>${deal.value.toLocaleString()}</div>
                      <select 
                        value={deal.stage}
                        onChange={(e) => updateDealStage(deal._id, e.target.value)}
                        style={{ fontSize: '0.8rem', padding: '4px', borderRadius: '4px', border: '1px solid var(--border-color)', backgroundColor: 'var(--input-bg)', color: 'var(--text-primary)' }}
                      >
                        {STAGES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

       {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '32px', borderRadius: '12px', width: '100%', maxWidth: '500px', border: '1px solid var(--border-color)' }}>
             <h2 style={{ marginBottom: '24px' }}>Add Deal</h2>
             <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '8px' }}>Deal Title</label>
                  <input type="text" className="form-control" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '8px' }}>Value ($)</label>
                    <input type="number" className="form-control" value={formData.value} onChange={e => setFormData({...formData, value: e.target.value})} required />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '8px' }}>Expected Close Date</label>
                    <input type="date" className="form-control" value={formData.expectedCloseDate} onChange={e => setFormData({...formData, expectedCloseDate: e.target.value})} required />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '8px' }}>Customer</label>
                    <select className="form-control" value={formData.customer} onChange={e => setFormData({...formData, customer: e.target.value})} required>
                      <option value="">Select a Customer</option>
                      {customers.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '8px' }}>Initial Stage</label>
                    <select className="form-control" value={formData.stage} onChange={e => setFormData({...formData, stage: e.target.value})}>
                      {STAGES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                  <button type="button" onClick={closeModal} style={{ padding: '10px 16px', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-primary)', cursor: 'pointer' }}>Cancel</button>
                  <button type="submit" className="btn btn-primary" style={{ width: 'auto' }}>Save Deal</button>
                </div>
             </form>
          </div>
        </div>
       )}
    </div>
  );
};

export default Pipeline;
