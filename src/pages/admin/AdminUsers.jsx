/* ================================================================
   JS Start — AdminUsers.jsx
   ================================================================ */

import { useState, useEffect } from 'react';
import * as userService from '../../services/userService.js';
import { formatDate } from '../../utils/helpers.js';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);

  const [error, setError] = useState('');
  useEffect(() => {
    userService.getAll().then(result => {
      if (result.success) setUsers(result.users);
      else setError(result.error);
    });
  }, []);

  return (
    <div>
      {error && <p role="alert">{error}</p>}
      <div className="admin-page-header">
        <h1 className="admin-page-title">Foydalanuvchilar</h1>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Ism</th>
              <th>Email</th>
              <th>Rol</th>
              <th>Ro'yxatdan o'tgan</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center text-muted">Hech qanday foydalanuvchi topilmadi.</td>
              </tr>
            ) : (
              users.map(user => (
                <tr key={user.id}>
                  <td style={{ fontWeight: '500' }}>{user.name}</td>
                  <td className="text-muted">{user.email}</td>
                  <td>
                    <span className={`badge-pill ${user.role === 'admin' ? 'advanced' : 'beginner'}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="text-muted">{formatDate(user.createdAt)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
