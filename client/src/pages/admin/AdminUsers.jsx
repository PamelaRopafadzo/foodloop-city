import { useState, useEffect } from 'react';
import { getAdminUsers } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import { UserGroupIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAdminUsers({ limit: 50 })
      .then(data => setUsers(data.users || []))
      .catch(() => toast.error('Failed to load users'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Users</h1>
          <p className="text-sm text-gray-500">Browse and review platform users.</p>
        </div>
        <UserGroupIcon className="h-8 w-8 text-brand-600" />
      </div>

      {users.length === 0 ? (
        <div className="card py-12 text-center text-gray-500">No users found.</div>
      ) : (
        <div className="card overflow-hidden">
          <div className="grid grid-cols-5 gap-4 px-5 py-4 text-xs uppercase tracking-wide text-gray-500 border-b border-gray-100">
            <span>Name</span>
            <span>Email</span>
            <span>Role</span>
            <span>Organisation</span>
            <span className="text-right">Status</span>
          </div>
          <div className="divide-y divide-gray-100">
            {users.map(user => (
              <div key={user.id} className="grid grid-cols-5 gap-4 px-5 py-4 items-center text-sm text-gray-700">
                <div className="font-medium text-gray-900">{user.firstName} {user.lastName}</div>
                <div className="truncate text-gray-500">{user.email}</div>
                <div className="capitalize">{user.role?.replace('_', ' ')}</div>
                <div className="truncate text-gray-500">{user.organisation?.name || 'N/A'}</div>
                <div className="text-right">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${user.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {user.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
