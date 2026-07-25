'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

export default function AdminQuotesPage() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'quotes'],
    queryFn: () => fetch('/api/admin/quotes').then(r => r.json()),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      fetch('/api/admin/quotes', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, status }) }).then(r => r.json()),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['admin', 'quotes'] }); toast.success('Quote updated'); },
  });

  const quotes = data?.quotes || [];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Quote Requests</h1>
      <div className="bg-white rounded-xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-gray-500">
                <th className="p-3 font-medium">Name</th>
                <th className="p-3 font-medium">Contact</th>
                <th className="p-3 font-medium">File</th>
                <th className="p-3 font-medium">Notes</th>
                <th className="p-3 font-medium">Status</th>
                <th className="p-3 font-medium">Date</th>
                <th className="p-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {quotes.map((q: any) => (
                <tr key={q.id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="p-3 font-medium">{q.name}</td>
                  <td className="p-3">
                    {q.email && <p className="text-xs">{q.email}</p>}
                    {q.phone && <p className="text-xs">{q.phone}</p>}
                  </td>
                  <td className="p-3">
                    <a href={q.fileUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-xs">View file</a>
                  </td>
                  <td className="p-3 text-xs text-gray-500 max-w-[200px] truncate">{q.notes || '-'}</td>
                  <td className="p-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      q.status === 'approved' ? 'bg-orange-100 text-orange-700' :
                      q.status === 'rejected' ? 'bg-red-100 text-red-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>{q.status}</span>
                  </td>
                  <td className="p-3 text-xs text-gray-500">{new Date(q.createdAt).toLocaleDateString()}</td>
                  <td className="p-3">
                    <select
                      value={q.status}
                      onChange={e => updateMutation.mutate({ id: q.id, status: e.target.value })}
                      className="text-xs border rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-primary/20"
                    >
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </td>
                </tr>
              ))}
              {!isLoading && quotes.length === 0 && (
                <tr><td colSpan={7} className="p-8 text-center text-gray-500">No quote requests</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
