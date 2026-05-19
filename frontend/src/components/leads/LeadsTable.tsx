import { Lead } from '../../types';
import { StatusBadge } from '../ui/StatusBadge';
import { useAuth } from '../../context/AuthContext';

interface LeadsTableProps {
  leads: Lead[];
  isLoading: boolean;
  onEdit: (lead: Lead) => void;
  onDelete: (id: string) => void;
}

export const LeadsTable = ({ leads, isLoading, onEdit, onDelete }: LeadsTableProps) => {
  const { user } = useAuth();

  if (isLoading) return (
    <div className="flex items-center justify-center h-48 text-gray-400">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  );

  if (leads.length === 0) return (
    <div className="flex flex-col items-center justify-center h-48 text-gray-400">
      <span className="text-4xl mb-2">📭</span>
      <p className="text-sm">No leads found. Try adjusting your filters.</p>
    </div>
  );

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-100 text-left text-gray-500 text-xs uppercase tracking-wider">
            <th className="pb-3 pl-4">Name</th>
            <th className="pb-3">Email</th>
            <th className="pb-3">Status</th>
            <th className="pb-3">Source</th>
            <th className="pb-3">Created</th>
            <th className="pb-3 pr-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {leads.map(lead => (
            <tr key={lead._id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
              <td className="py-3 pl-4 font-medium text-gray-800">{lead.name}</td>
              <td className="py-3 text-gray-500">{lead.email}</td>
              <td className="py-3"><StatusBadge status={lead.status} /></td>
              <td className="py-3 text-gray-500">{lead.source}</td>
              <td className="py-3 text-gray-400">{new Date(lead.createdAt).toLocaleDateString()}</td>
              <td className="py-3 pr-4">
                <div className="flex gap-2">
                  <button onClick={() => onEdit(lead)}
                    className="text-blue-500 hover:text-blue-700 text-xs font-medium">
                    Edit
                  </button>
                  {(user?.role === 'admin') && (
                    <button onClick={() => onDelete(lead._id)}
                      className="text-red-400 hover:text-red-600 text-xs font-medium">
                      Delete
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};