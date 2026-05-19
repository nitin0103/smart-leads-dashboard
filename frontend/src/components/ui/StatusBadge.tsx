import { LeadStatus } from '../../types';

const statusStyles: Record<LeadStatus, string> = {
  New: 'bg-blue-100 text-blue-700',
  Contacted: 'bg-yellow-100 text-yellow-700',
  Qualified: 'bg-green-100 text-green-700',
  Lost: 'bg-red-100 text-red-700',
};

export const StatusBadge = ({ status }: { status: LeadStatus }) => (
  <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusStyles[status]}`}>
    {status}
  </span>
);