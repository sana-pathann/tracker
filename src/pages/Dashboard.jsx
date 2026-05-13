import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { taskService } from '../services/api';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await taskService.getDashboardStats();
      setStats(response.data.stats);
    } catch (err) {
      setError('Failed to fetch stats');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>Loading...</div>;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f3f4f6', padding: '2rem' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 'bold', marginBottom: '2rem' }}>Welcome, {user?.name}!</h1>

        {error && (
          <div style={{ backgroundColor: '#fee2e2', border: '1px solid #fca5a5', color: '#b91c1c', padding: '0.75rem 1rem', borderRadius: '0.375rem', marginBottom: '1rem' }}>
            {error}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          <div style={{ backgroundColor: 'white', borderRadius: '0.5rem', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', padding: '1.5rem' }}>
            <div style={{ color: '#6b7280', fontSize: '0.875rem' }}>Total Tasks</div>
            <div style={{ fontSize: '1.875rem', fontWeight: 'bold' }}>{stats?.totalTasks || 0}</div>
          </div>
          <div style={{ backgroundColor: 'white', borderRadius: '0.5rem', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', padding: '1.5rem' }}>
            <div style={{ color: '#6b7280', fontSize: '0.875rem' }}>Completed</div>
            <div style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#16a34a' }}>{stats?.completedTasks || 0}</div>
          </div>
          <div style={{ backgroundColor: 'white', borderRadius: '0.5rem', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', padding: '1.5rem' }}>
            <div style={{ color: '#6b7280', fontSize: '0.875rem' }}>Pending</div>
            <div style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#ca8a04' }}>{stats?.pendingTasks || 0}</div>
          </div>
          <div style={{ backgroundColor: 'white', borderRadius: '0.5rem', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', padding: '1.5rem' }}>
            <div style={{ color: '#6b7280', fontSize: '0.875rem' }}>Overdue</div>
            <div style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#dc2626' }}>{stats?.overdueTasks || 0}</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link
            to="/projects"
            style={{ backgroundColor: '#3b82f6', color: 'white', padding: '0.5rem 1.5rem', borderRadius: '0.375rem', textDecoration: 'none' }}
          >
            View Projects
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
