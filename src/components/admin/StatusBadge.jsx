// src/components/admin/StatusBadge.jsx

const StatusBadge = ({ status }) => {
  const variants = {
    // User statuses
    active: { color: 'bg-emerald-100 text-emerald-700', label: 'Active' },
    inactive: { color: 'bg-red-100 text-red-700', label: 'Inactive' },
    pending: { color: 'bg-yellow-100 text-yellow-700', label: 'Pending' },
    verified: { color: 'bg-blue-100 text-blue-700', label: 'Verified' },
    unverified: { color: 'bg-slate-100 text-slate-700', label: 'Unverified' },
    
    // Order statuses
    completed: { color: 'bg-emerald-100 text-emerald-700', label: 'Completed' },
    processing: { color: 'bg-blue-100 text-blue-700', label: 'Processing' },
    cancelled: { color: 'bg-red-100 text-red-700', label: 'Cancelled' },
    failed: { color: 'bg-red-100 text-red-700', label: 'Failed' },
    
    // Payment statuses
    paid: { color: 'bg-emerald-100 text-emerald-700', label: 'Paid' },
    refunded: { color: 'bg-amber-100 text-amber-700', label: 'Refunded' },
    partially_refunded: { color: 'bg-orange-100 text-orange-700', label: 'Partially Refunded' },
  };

  const variant = variants[status] || { color: 'bg-slate-100 text-slate-700', label: status };

  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${variant.color}`}>
      {variant.label}
    </span>
  );
};

export default StatusBadge;