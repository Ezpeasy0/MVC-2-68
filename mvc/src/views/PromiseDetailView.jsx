import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { AppController } from '../controllers/appController';

const PromiseDetailView = ({ db, user }) => {
  const { id } = useParams();
  
  // เรียกใช้ Controller ตัวใหม่ที่ดึงข้อมูล Campaign มาด้วย
  const details = AppController.getPromiseFullDetails(id, db);

  if (!details) return <h2>❌ ไม่พบข้อมูล</h2>;

  const { promise, politician, campaign } = details;
  const history = db.updates.filter(u => u.promiseId === id);
  const isEligibleToUpdate = AppController.canUpdate(promise, user);

  return (
    <div style={{ padding: '20px' }}>
      <h2>🔍 รายละเอียดคำสัญญา</h2>
      
      {/* ส่วนแสดงผล Campaign */}
      <div style={{ backgroundColor: '#040505', padding: '15px', borderRadius: '8px', borderLeft: '5px solid #007bff', marginBottom: '20px' }}>
        <h4 style={{ margin: '0 0 10px 0', color: '#0056b3' }}>🚩 ข้อมูลการหาเสียง</h4>
        <p><strong>โครงการ:</strong> {campaign?.title || 'ไม่ระบุ'}</p>
        <p><strong>ปีการเลือกตั้ง:</strong> พ.ศ. {campaign?.year || 'ไม่ระบุ'}</p>
        <p><strong>เขตเลือกตั้ง:</strong> {campaign?.area || 'ไม่ระบุ'}</p>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <p><strong>โดย:</strong> {politician?.name} ({politician?.party})</p>
        <p><strong>รายละเอียดสัญญา:</strong> {promise.detail}</p>
        <p><strong>วันที่ประกาศ:</strong> {promise.date}</p>
        <p><strong>สถานะ:</strong> <strong style={{ color: promise.status === 'เงียบหาย' ? 'red' : 'green' }}>{promise.status}</strong></p>
      </div>

      {isEligibleToUpdate && (
        <Link to={`/update/${promise.id}`}>
          <button style={{ padding: '8px 16px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            อัปเดตความคืบหน้า
          </button>
        </Link>
      )}

      <h3 style={{ marginTop: '30px' }}>📜 ประวัติการอัปเดต</h3>
      {history.length > 0 ? (
        <div style={{ border: '1px solid #ddd', borderRadius: '5px' }}>
          {history.map((h, i) => (
            <div key={i} style={{ padding: '10px', borderBottom: i === history.length - 1 ? 'none' : '1px solid #eee' }}>
              <small style={{ color: '#666' }}>{h.date}</small> : {h.detail}
            </div>
          ))}
        </div>
      ) : (
        <p style={{ color: '#999' }}>ยังไม่มีข้อมูลการอัปเดต</p>
      )}

      <div style={{ marginTop: '20px' }}>
        <Link to="/">กลับหน้าหลัก</Link>
      </div>
    </div>
  );
};

export default PromiseDetailView;