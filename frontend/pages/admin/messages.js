import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { HiTrash, HiMail, HiMailOpen } from 'react-icons/hi';
import AdminLayout from '../../components/admin/AdminLayout';
import { adminGetContacts, adminMarkRead, adminDeleteContact } from '../../utils/api';

export default function AdminMessages() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['admin-contacts'], queryFn: adminGetContacts });
  const contacts = data?.data || [];

  const readMut = useMutation({
    mutationFn: adminMarkRead,
    onSuccess: () => qc.invalidateQueries(['admin-contacts']),
  });
  const deleteMut = useMutation({
    mutationFn: adminDeleteContact,
    onSuccess: () => { qc.invalidateQueries(['admin-contacts']); toast.success('Message deleted'); },
  });

  return (
    <AdminLayout title="Messages">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <p className="text-gray-400 text-sm">{contacts.length} messages</p>
            {data?.unread > 0 && (
              <span className="px-2 py-0.5 text-xs bg-red-500 text-white rounded-full font-bold">
                {data.unread} unread
              </span>
            )}
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="skeleton h-24 rounded-xl" />)}</div>
        ) : contacts.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            <HiMail className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>No messages yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {contacts.map(msg => (
              <div key={msg._id}
                className={`border rounded-xl p-5 transition-colors ${
                  !msg.read
                    ? 'bg-primary-900/10 border-primary-800/40'
                    : 'bg-gray-900 border-gray-800'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {!msg.read && <span className="w-2 h-2 rounded-full bg-primary-500 flex-shrink-0" />}
                      <h3 className="font-semibold text-white text-sm">{msg.name}</h3>
                      <span className="text-xs text-gray-500">·</span>
                      <a href={`mailto:${msg.email}`} className="text-xs text-primary-400 hover:underline">{msg.email}</a>
                      <span className="text-xs text-gray-500 ml-auto">
                        {new Date(msg.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-gray-300 mb-2">{msg.subject}</p>
                    <p className="text-sm text-gray-400 line-clamp-2 leading-relaxed">{msg.message}</p>
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    {!msg.read && (
                      <button onClick={() => readMut.mutate(msg._id)}
                        className="p-2 text-gray-400 hover:text-primary-400 transition-colors" title="Mark as read">
                        <HiMailOpen className="w-4 h-4" />
                      </button>
                    )}
                    <button onClick={() => { if (confirm('Delete?')) deleteMut.mutate(msg._id); }}
                      className="p-2 text-gray-400 hover:text-red-400 transition-colors">
                      <HiTrash className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-800/50">
                  <a href={`mailto:${msg.email}?subject=Re: ${msg.subject}`}
                    className="text-xs text-primary-400 hover:underline font-medium">
                    Reply via email →
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
