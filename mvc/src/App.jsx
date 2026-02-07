import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { dataStore as initialData } from './models/dataStore';
import { AppController } from './controllers/appController'; // นำเข้า Controller ที่คุณสร้าง

// Views
import AllPromisesView from './views/AllPromisesView';
import PromiseDetailView from './views/PromiseDetailView';
import UpdateProgressView from './views/UpdateProgressView';
import PoliticianView from './views/PoliticianView';

function App() {
  // Model: แหล่งเก็บข้อมูลหลัก
  const [db, setDb] = useState(initialData);
  
  // Auth State: เก็บสถานะผู้ใช้
  const [user, setUser] = useState({ role: 'guest', name: 'ผู้ใช้งานทั่วไป' });

  // ฟังก์ชันสำหรับ Login/Logout (เรียกใช้ Logic จาก Controller ได้)
  const toggleAuth = () => {
    if (user.role === 'guest') {
      setUser({ role: 'admin', name: 'ผู้ดูแลระบบ' });
    } else {
      setUser({ role: 'guest', name: 'ผู้ใช้งานทั่วไป' });
    }
  };

  return (
    <Router>
      <div className="app-container" style={{ padding: '20px', fontFamily: 'Arial', maxWidth: '1000px', margin: '0 auto' }}>
        
        {/* Navigation Bar (View ส่วนหัว) */}
        <nav style={{ 
          marginBottom: '20px', 
          padding: '15px', 
          backgroundColor: '#f8f9fa', 
          borderRadius: '8px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <Link to="/" style={{ marginRight: '15px', textDecoration: 'none', fontWeight: 'bold' }}>🏠 หน้าแรก</Link>
            <Link to="/politicians" style={{ textDecoration: 'none', fontWeight: 'bold' }}>👤 นักการเมือง</Link>
          </div>
          
          <div>
            <span style={{ marginRight: '10px' }}>
              สถานะ: <strong style={{ color: user.role === 'admin' ? 'red' : 'green' }}>{user.name}</strong>
            </span>
            <button onClick={toggleAuth} style={{ cursor: 'pointer' }}>
              {user.role === 'guest' ? 'Login as Admin' : 'Logout'}
            </button>
          </div>
        </nav>

        {/* ส่วนแสดงผลหลัก (Routes) */}
        <Routes>
          {/* หน้ารวมคำสัญญา: ส่งข้อมูลไปให้ Controller ใน View จัดการเรียงวันที่ */}
          <Route path="/" element={
            <AllPromisesView promises={db.promises} politicians={db.politicians} />
          } />
          
          {/* หน้ารายละเอียด: ส่ง db และ user ไปให้ Controller ภายในเช็คสิทธิ์ */}
          <Route path="/promise/:id" element={
            <PromiseDetailView db={db} user={user} />
          } />

          {/* หน้าอัปเดต: ใช้ AppController เช็คสิทธิ์ Admin ก่อนเข้าถึง */}
          <Route path="/update/:id" element={
            AppController.isAdmin(user) ? (
              <UpdateProgressView db={db} setDb={setDb} />
            ) : (
              <Navigate to="/" replace /> 
            )
          } />

          {/* หน้านักการเมือง: แสดงคำสัญญาแยกตามคน */}
          <Route path="/politician/:id" element={
            <PoliticianView promises={db.promises} politicians={db.politicians} />
          } />
          
          {/* หน้ารายชื่อนักการเมืองทั้งหมด */}
          <Route path="/politicians" element={
            <div>
              <h2>รายชื่อนักการเมืองทั้งหมด</h2>
              <div style={{ display: 'grid', gap: '10px' }}>
                {db.politicians.map(p => (
                  <div key={p.id} style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}>
                    <Link to={`/politician/${p.id}`} style={{ textDecoration: 'none', fontSize: '1.1rem' }}>
                      {p.name} — <small>{p.party}</small>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;