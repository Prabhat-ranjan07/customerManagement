import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import api from '../services/api';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { Users, DollarSign, CheckCircle, TrendingUp } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/analytics/dashboard');
        setStats(res.data);
      } catch (err) {
        console.error("Error fetching stats:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return <div style={{ padding: '24px', textAlign: 'center' }}>Loading Dashboard Elements...</div>;
  }

  if (!stats) {
    return <div style={{ padding: '24px', textAlign: 'center', color: 'var(--danger)' }}>Failed to load analytics dashboard. Please try again later.</div>;
  }

  const { summary, pipelineData, winLossData } = stats;

  const barChartData = {
    labels: pipelineData.map(d => d.name),
    datasets: [
      {
        label: 'Pipeline Value ($)',
        data: pipelineData.map(d => d.value),
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderRadius: 4,
      }
    ]
  };

  const doughnutData = {
    labels: ['Won', 'Lost'],
    datasets: [
      {
        data: [winLossData.won, winLossData.lost],
        backgroundColor: ['rgba(34, 197, 94, 0.8)', 'rgba(239, 68, 68, 0.8)'],
        borderWidth: 0
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: 'var(--text-primary)',
          font: { family: 'var(--font-family)' }
        }
      }
    },
    scales: {
      x: {
        ticks: { color: 'var(--text-secondary)' },
        grid: { color: 'var(--border-color)' }
      },
      y: {
        ticks: { color: 'var(--text-secondary)' },
        grid: { color: 'var(--border-color)' }
      }
    }
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
         position: 'bottom',
         labels: { color: 'var(--text-primary)', font: { family: 'var(--font-family)' } }
      }
    }
  };

  return (
    <div>
      <h1 style={{ marginBottom: '24px' }}>Welcome back, {user?.name}!</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '32px' }}>
        <StatCard title="Total Customers" value={summary.totalCustomers} icon={<Users size={24} color="var(--brand-primary)" />} />
        <StatCard title="Active Deals" value={`$${summary.activeDealsValue.toLocaleString()}`} icon={<DollarSign size={24} color="#10b981" />} />
        <StatCard title="Pending Tasks" value={summary.pendingTasks} icon={<CheckCircle size={24} color="#f59e0b" />} />
        <StatCard title="Win Rate" value={`${summary.winRate}%`} icon={<TrendingUp size={24} color="#8b5cf6" />} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '24px' }}>
        <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '24px', borderRadius: '12px', border: '1px solid var(--border-color)', height: '400px' }}>
          <h2 style={{ marginBottom: '16px', fontSize: '1.1rem' }}>Sales Pipeline Value</h2>
          <div style={{ height: '300px' }}>
            <Bar data={barChartData} options={chartOptions} />
          </div>
        </div>

        <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '24px', borderRadius: '12px', border: '1px solid var(--border-color)', height: '400px' }}>
          <h2 style={{ marginBottom: '16px', fontSize: '1.1rem', textAlign: 'center' }}>Win/Loss Ratio</h2>
          <div style={{ height: '280px' }}>
            {winLossData.won === 0 && winLossData.lost === 0 ? (
               <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-secondary)' }}>
                 No closed deals yet
               </div>
            ) : (
               <Doughnut data={doughnutData} options={doughnutOptions} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon }) => (
  <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '24px', borderRadius: '12px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
    <div>
      <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '8px', fontWeight: '500' }}>{title}</div>
      <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{value}</div>
    </div>
    <div style={{ padding: '12px', borderRadius: '50%', backgroundColor: 'var(--bg-primary)' }}>
      {icon}
    </div>
  </div>
);

export default Dashboard;
