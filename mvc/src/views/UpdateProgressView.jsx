import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const UpdateProgressView = ({ db, setDb }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [newDetail, setNewDetail] = useState('');
  
  const promise = db.promises.find(p => p.id === id);

  // Business Rule: ตรวจสอบอีกครั้งเผื่อเข้าผ่าน URL
  if (promise?.status === 'เงียบหาย') {
    return <h2>❌ คำสัญญานี้ถูกระงับการอัปเดต (สถานะ: เงียบหาย)</h2>;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // 1. เพิ่มข้อมูลการอัปเดตใหม่
    const newUpdate = {
      promiseId: id,
      date: new Date().toISOString().split('T')[0], // วันที่ปัจจุบัน
      detail: newDetail
    };

    // 2. อัปเดตข้อมูลใน "ฐานข้อมูลจำลอง"
    setDb({
      ...db,
      updates: [...db.updates, newUpdate]
    });

    // 3. กลับไปหน้ารายละเอียดตามโจทย์
    alert('อัปเดตสำเร็จ!');
    navigate(`/promise/${id}`);
  };

  return (
    <div>
      <h2>📝 เพิ่มความคืบหน้า: {promise?.detail}</h2>
      <form onSubmit={handleSubmit}>
        <textarea 
          rows="4" 
          style={{ width: '100%' }} 
          placeholder="รายละเอียดความคืบหน้า..."
          value={newDetail}
          onChange={(e) => setNewDetail(e.target.value)}
          required
        ></textarea>
        <br />
        <button type="submit">บันทึกข้อมูล</button>
        <button type="button" onClick={() => navigate(-1)}>ยกเลิก</button>
      </form>
    </div>
  );
};

export default UpdateProgressView;