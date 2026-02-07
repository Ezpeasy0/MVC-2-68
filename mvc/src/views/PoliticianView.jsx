import React from 'react';
import { useParams, Link } from 'react-router-dom';

const PoliticianView = ({ promises, politicians }) => {
  const { id } = useParams();
  const pol = politicians.find(p => p.id === id);
  const polPromises = promises.filter(p => p.polId === id);

  if (!pol) return <h2>ไม่พบรายชื่อนักการเมือง</h2>;

  return (
    <div>
      <h2>👤 ข้อมูลนักการเมือง</h2>
      <div style={{ backgroundColor: '#092c4e', padding: '15px' }}>
        <h3>{pol.name}</h3>
        <p>พรรค: {pol.party}</p>
        <p>รหัสประจำตัว: {pol.id}</p>
      </div>

      <h4>📢 คำสัญญาหาเสียงทั้งหมด ({polPromises.length})</h4>
      <ul>
        {polPromises.map(p => (
          <li key={p.id} style={{ marginBottom: '10px' }}>
            <strong>[{p.status}]</strong> {p.detail} - 
            <Link to={`/promise/${p.id}`}> ดูประวัติ</Link>
          </li>
        ))}
      </ul>
      <Link to="/politicians">กลับไปรายชื่อทั้งหมด</Link>
    </div>
  );
};

export default PoliticianView;