import React from 'react';
import { Link } from 'react-router-dom';
import { AppController } from '../controllers/appController';

const AllPromisesView = ({ promises, politicians }) => {
  const sortedPromises = AppController.getAllSortedPromises(promises);

  return (
    <div>
      <h1>📜 คำสัญญาทั้งหมด</h1>
      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead style={{ backgroundColor: '#110c0c' }}>
          <tr>
            <th>วันที่</th>
            <th>นักการเมือง</th>
            <th>รายละเอียด</th>
            <th>สถานะ</th>
            <th>จัดการ</th>
          </tr>
        </thead>
        <tbody>
          {sortedPromises.map(p => {
            const pol = politicians.find(person => person.id === p.polId);
            return (
              <tr key={p.id}>
                <td>{p.date}</td>
                <td>{pol?.name}</td>
                <td>{p.detail}</td>
                <td>{p.status}</td>
                <td><Link to={`/promise/${p.id}`}>ดูรายละเอียด</Link></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default AllPromisesView;