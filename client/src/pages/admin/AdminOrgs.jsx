import { useState, useEffect } from 'react';
import { getAdminOrgs } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import { BuildingStorefrontIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

export default function AdminOrgs() {
  const [orgs, setOrgs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAdminOrgs({ limit: 50 })
      .then(data => setOrgs(data.organisations || []))
      .catch(() => toast.error('Failed to load organisations'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Organisations</h1>
          <p className="text-sm text-gray-500">View and manage organisations on the platform.</p>
        </div>
        <BuildingStorefrontIcon className="h-8 w-8 text-brand-600" />
      </div>

      {orgs.length === 0 ? (
        <div className="card py-12 text-center text-gray-500">No organisations found.</div>
      ) : (
        <div className="card overflow-hidden">
          <div className="grid grid-cols-4 gap-4 px-5 py-4 text-xs uppercase tracking-wide text-gray-500 border-b border-gray-100">
            <span>Name</span>
            <span>Type</span>
            <span>City</span>
            <span className="text-right">Status</span>
          </div>
          <div className="divide-y divide-gray-100">
            {orgs.map(org => (
              <div key={org.id} className="grid grid-cols-4 gap-4 px-5 py-4 items-center text-sm text-gray-700">
                <div className="font-medium text-gray-900">{org.name}</div>
                <div className="capitalize">{org.type}</div>
                <div className="text-gray-500">{org.city}</div>
                <div className="text-right">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${org.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {org.isActive ? 'Active' : 'Inactive'}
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
