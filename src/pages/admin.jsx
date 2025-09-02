import { useEffect, useState } from 'react';

export default function Admin() {
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/schools?pageSize=100');
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.error || 'Failed to load');
      setSchools(json.data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const onDelete = async (id) => {
    if (!confirm('Delete this school?')) return;
    const res = await fetch(`/api/schools/${id}`, { method: 'DELETE' });
    if (res.ok) load();
  };

  const onChangeImage = async (id) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = async () => {
      if (!input.files || !input.files[0]) return;
      const form = new FormData();
      form.append('image', input.files[0]);
      const res = await fetch(`/api/schools/${id}/image`, { method: 'POST', body: form });
      if (res.ok) load();
    };
    input.click();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-4">Admin • Schools</h1>
      {loading ? <div>Loading...</div> : error ? <div className="text-red-600">{error}</div> : (
        <div className="overflow-x-auto rounded border">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-2 text-left">ID</th>
                <th className="p-2 text-left">Name</th>
                <th className="p-2 text-left">City</th>
                <th className="p-2 text-left">Contact</th>
                <th className="p-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {schools.map((s) => (
                <tr key={s.id} className="border-t">
                  <td className="p-2">{s.id}</td>
                  <td className="p-2">{s.name}</td>
                  <td className="p-2">{s.city}</td>
                  <td className="p-2">{s.contact}</td>
                  <td className="p-2 flex gap-2">
                    <button onClick={() => onChangeImage(s.id)} className="rounded border px-2 py-1 text-xs">Change Image</button>
                    <button onClick={() => onDelete(s.id)} className="rounded border px-2 py-1 text-xs">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}



