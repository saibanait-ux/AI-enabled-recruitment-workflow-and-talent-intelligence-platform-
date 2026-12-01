'use client';

import { useEffect, useState } from 'react';
import { api } from '../lib/api';

type Application = {
  id: string;
  roleTitle: string;
  stage: string;
  company: { name: string };
};

export default function Home() {
  const [token, setToken] = useState('');
  const [apps, setApps] = useState<Application[]>([]);
  const [summary, setSummary] = useState<any>(null);
  const [message, setMessage] = useState('');

  const [role, setRole] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');

  async function loadData(currentToken = token) {
    try {
      const [applications, reports] = await Promise.all([
        api('/applications', currentToken),
        api('/reports/summary', currentToken)
      ]);
      setApps(applications);
      setSummary(reports);
      setMessage('');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to load data');
    }
  }

  useEffect(() => {
    const saved = localStorage.getItem('recruitment_token');
    if (saved) {
      setToken(saved);
      loadData(saved);
    }
  }, []);

  async function addApplication(e: React.FormEvent) {
    e.preventDefault();
    try {
      await api('/applications', token, {
        method: 'POST',
        body: JSON.stringify({
          roleTitle: role,
          companyName: company,
          location,
          stage: 'SAVED'
        })
      });
      setRole('');
      setCompany('');
      setLocation('');
      setMessage('Application added successfully');
      await loadData();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to add application');
    }
  }

  async function saveToken(e: React.FormEvent) {
    e.preventDefault();
    localStorage.setItem('recruitment_token', token);
    await loadData(token);
  }

  async function changeStage(id: string, stage: string) {
    try {
      await api(`/applications/${id}/stage`, token, {
        method: 'PATCH',
        body: JSON.stringify({ stage })
      });
      await loadData();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to update stage');
    }
  }

  return (
    <main className="container">
      <h1>Talent Intelligence Platform</h1>
      <p>Recruitment workflow and application analytics</p>

      <form onSubmit={saveToken} className="token">
        <input
          type="password"
          placeholder="Paste your login access token"
          value={token}
          onChange={e => setToken(e.target.value)}
          required
        />
        <button>Connect</button>
      </form>

      {message && <p className="message">{message}</p>}

      {summary && (
        <section className="stats">
          <div><strong>{summary.totalApplications}</strong><span>Applications</span></div>
          <div><strong>{summary.responseRate}%</strong><span>Progression rate</span></div>
          <div><strong>{summary.offerRate}%</strong><span>Offer rate</span></div>
          <div><strong>{summary.averageResponseDays}</strong><span>Avg. days to progress</span></div>
        </section>
      )}

      <section className="panel">
        <h2>Add an application</h2>
        <form onSubmit={addApplication} className="application-form">
          <input placeholder="Job role" value={role} onChange={e => setRole(e.target.value)} required />
          <input placeholder="Company name" value={company} onChange={e => setCompany(e.target.value)} required />
          <input placeholder="Location" value={location} onChange={e => setLocation(e.target.value)} />
          <button disabled={!token}>Add application</button>
        </form>
      </section>

      <section className="panel">
        <h2>Application tracker</h2>
        {apps.map(item => (
          <div className="application" key={item.id}>
            <div>
              <strong>{item.roleTitle}</strong>
              <p>{item.company?.name}</p>
            </div>
            <select
              value={item.stage}
              onChange={e => changeStage(item.id, e.target.value)}
            >
              {['SAVED','APPLIED','OA','SCREEN','TECH','HM','OFFER','REJECT','WITHDRAWN','ACCEPTED'].map(stage =>
                <option key={stage}>{stage}</option>
              )}
            </select>
          </div>
        ))}
        {apps.length === 0 && <p>No applications loaded yet.</p>}
      </section>

      {summary && (
        <section className="panel">
          <h2>Recruitment stage funnel</h2>
          {summary.stageFunnel.map((item: any) => (
            <p key={item.stage}>{item.stage}: <strong>{item.count}</strong></p>
          ))}
        </section>
      )}
    </main>
  );
}
