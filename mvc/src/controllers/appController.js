export const AppController = {
  // --- Authentication Logic ---
  login: (username, password) => {
    if (username === 'admin' && password === '1234') {
      return { role: 'admin', name: 'ผู้ดูแลระบบ' };
    }
    return { role: 'guest', name: 'ผู้ใช้งานทั่วไป' };
  },

  isAdmin: (user) => user && user.role === 'admin',

  // --- Data Logic ---
  getAllSortedPromises: (promises) => {
    return [...promises].sort((a, b) => new Date(b.date) - new Date(a.date));
  },

  getPromiseWithPolitician: (promiseId, promises, politicians) => {
    const promise = promises.find(p => p.id === promiseId);
    const politician = politicians.find(pol => pol.id === promise?.polId);
    return { promise, politician };
  },

  // ฟังก์ชันที่เพิ่มใหม่เพื่อรองรับ Campaign
  getPromiseFullDetails: (promiseId, db) => {
    const promise = db.promises.find(p => p.id === promiseId);
    if (!promise) return null;
    const politician = db.politicians.find(pol => pol.id === promise.polId);
    const campaign = db.campaigns.find(c => c.id === promise.campaignId);
    return { promise, politician, campaign };
  },

  // Business Rule: สถานะ "เงียบหาย" ห้ามอัปเดต
  canUpdate: (promise, user) => {
    if (!promise || user.role !== 'admin') return false;
    return promise.status !== 'เงียบหาย';
  },

  getPromisesByPolitician: (polId, promises) => {
    return promises.filter(p => p.polId === polId);
  }
};