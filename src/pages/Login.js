import React, { useState, useEffect } from 'react';
import '../css/Login.css';

const Login = ({ onLoginSuccess }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [credentials, setCredentials] = useState({ userName: '', password: '' });
  const [token, setToken] = useState('');
  
  const [options, setOptions] = useState({ clients: [], roles: [], orgs: [], warehouses: [] });
  const [selection, setSelection] = useState({ 
    clientId: '', roleId: '', organizationId: '', warehouseId: '', language: 'en_US' 
  });

  const handleInputChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  // STEP 1: Auth & Get Initial Clients
  const handleStep1 = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/v1/auth/tokens', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
      });
      const data = await res.json();
      setToken(data.token);
      setOptions(prev => ({ ...prev, clients: data.clients }));
      if(data.clients.length > 0) setSelection(s => ({...s, clientId: data.clients[0].id}));
      setStep(2);
    } catch (err) {
      alert("Login Gagal: Periksa kredensial");
    } finally {
      setLoading(false);
    }
  };

  // LOGIKA BERJENJANG (useEffect)
  
  // 1. Jika Client dipilih -> Ambil Roles
  useEffect(() => {
    if (selection.clientId && token) {
      fetch(`/api/v1/auth/roles?client=${selection.clientId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      .then(res => res.json())
      .then(data => setOptions(prev => ({ ...prev, roles: data.roles || [] })));
    }
  }, [selection.clientId, token]);

  // 2. Jika Role dipilih -> Ambil Orgs
  useEffect(() => {
    if (selection.roleId && token) {
      fetch(`/api/v1/auth/organizations?client=${selection.clientId}&role=${selection.roleId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      .then(res => res.json())
      .then(data => setOptions(prev => ({ ...prev, orgs: data.organizations || [] })));
    }
  }, [selection.roleId, selection.clientId, token]);

  // 3. Jika Org dipilih -> Ambil Warehouses
  useEffect(() => {
    if (selection.organizationId && token) {
      fetch(`/api/v1/auth/warehouses?client=${selection.clientId}&role=${selection.roleId}&organization=${selection.organizationId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      .then(res => res.json())
      .then(data => setOptions(prev => ({ ...prev, warehouses: data.warehouses || [] })));
    }
  }, [selection.organizationId, selection.roleId, selection.clientId, token]);

  // Di Login.js
const handleFinalLogin = async (e) => {
  e.preventDefault();
  try {
    const res = await fetch('/api/v1/auth/tokens', {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}` // Ini token sementara dari Step 1
      },
      body: JSON.stringify({
        clientId: parseInt(selection.clientId),
        roleId: parseInt(selection.roleId),
        organizationId: parseInt(selection.organizationId),
        warehouseId: parseInt(selection.warehouseId),
        language: selection.language
      })
    });

    if (res.ok) {
      const data = await res.json();
      
      // PENTING: iDempiere biasanya mengirimkan token sesi baru di sini
      // Simpan data.token (token hasil PUT), bukan token lama
      const finalToken = data.token; 
      
      console.log("Token Sesi Baru:", finalToken);
      localStorage.setItem('token', finalToken); 
      
      onLoginSuccess(credentials.userName);
    } else {
      alert("Gagal finalisasi login. Cek role/org access.");
    }
  } catch (err) {
    console.error("Final login error:", err);
  }
};
  return (
    <div className="login-container">
      {step === 1 ? (
        <form onSubmit={handleStep1} className="login-form">
          <h2>iDempiere Login</h2>
          <input name="userName" placeholder="Username" onChange={handleInputChange} required />
          <input name="password" type="password" placeholder="Password" onChange={handleInputChange} required />
          <button type="submit" disabled={loading}>Next</button>
        </form>
      ) : (
        <form onSubmit={handleFinalLogin} className="login-form">
          <h3>Select Context</h3>
          
          <select value={selection.clientId} onChange={e => setSelection({...selection, clientId: e.target.value})}>
            {options.clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>

          <select value={selection.roleId} onChange={e => setSelection({...selection, roleId: e.target.value})} required>
            <option value="">-- Select Role --</option>
            {options.roles.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>

          <select value={selection.organizationId} onChange={e => setSelection({...selection, organizationId: e.target.value})} required>
            <option value="">-- Select Org --</option>
            {options.orgs.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
          </select>

          <select value={selection.warehouseId} onChange={e => setSelection({...selection, warehouseId: e.target.value})} required>
            <option value="">-- Select Warehouse --</option>
            {options.warehouses.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
          </select>

          <button type="submit">Login</button>
          <button type="button" onClick={() => setStep(1)} style={{backgroundColor: '#ccc'}}>Back</button>
        </form>
      )}
    </div>
  );
};

export default Login;