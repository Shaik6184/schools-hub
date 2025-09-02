import { useMemo, useState } from 'react';
import useSWR from 'swr';

const fetcher = (url) => fetch(url).then((r) => r.json());

export default function CommonAdmissions() {
  const [q, setQ] = useState('');
  const [city, setCity] = useState('Hyderabad');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState([]);
  const [showCompare, setShowCompare] = useState(false);
  const cities = ['Hyderabad', 'Bengaluru', 'Chennai', 'Mumbai'];

  const query = useMemo(() => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (city) params.set('city', city);
    params.set('page', String(page));
    params.set('pageSize', '8');
    return `/api/schools?${params.toString()}`;
  }, [q, city, page]);

  const { data, error, isLoading } = useSWR(query, fetcher);
  const schools = data?.data || [];
  const total = data?.meta?.total || 0;
  const pageSize = data?.meta?.pageSize || 8;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const toggleSelect = (id) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Apply to the Best Schools for Your Child</h1>
          <div className="mt-6 max-w-2xl mx-auto flex bg-white/95 rounded shadow overflow-hidden">
            <input value={q} onChange={(e) => { setPage(1); setQ(e.target.value); }} placeholder="Start your school search" className="flex-1 px-4 py-3 text-gray-800 outline-none" />
            <button onClick={() => setPage(1)} className="px-5 bg-green-500 hover:bg-green-600">Search</button>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="text-2xl font-bold text-center">Why Common Admissions?</h2>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Search schools at one place', desc: 'Find the best schools based on your preferences, all at one place.' },
            { title: 'Compare Schools', desc: 'Use our smart comparison to shortlist the right schools before you apply.' },
            { title: 'Apply To Schools', desc: 'Apply to multiple schools from home through a simple common form.' },
            { title: 'Track Admissions', desc: 'Receive updates and reminders so you never miss important steps.' },
          ].map((f) => (
            <div key={f.title} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="h-24 bg-indigo-50 rounded mb-3" />
              <h3 className="font-semibold">{f.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Cities row (sticky) */}
      <section className="sticky top-16 z-20 bg-white/90 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <h3 className="text-xl font-semibold text-center">Looking for the right schools?</h3>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 overflow-x-auto">
          {cities.map((c) => (
            <button key={c} onClick={() => { setCity(c); setPage(1); }} className={`rounded-lg border bg-white p-5 text-center shadow-sm ${city === c ? 'border-indigo-500 ring-1 ring-indigo-500' : ''}`}>
              <div className="mx-auto h-14 w-14 rounded-full bg-purple-100" />
              <div className="mt-3 font-medium">{c}</div>
              <div className="mt-1 text-xs text-gray-500">CBSE • ICSE • IB • Boarding</div>
            </button>
          ))}
          </div>
        </div>
      </section>

      {/* Dynamic Schools Grid */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <h3 className="text-2xl font-bold text-center">Find Schools in {city}</h3>
        {isLoading ? (
          <div className="mt-8 text-center">Loading...</div>
        ) : error ? (
          <div className="mt-8 text-center text-red-600">Failed to load schools</div>
        ) : schools.length === 0 ? (
          <div className="mt-8 text-center text-gray-600">No schools found.</div>
        ) : (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {schools.map((s) => (
              <div key={s.id} className="rounded-lg border border-gray-200 bg-white shadow-sm overflow-hidden relative">
                <div className="absolute top-2 right-2">
                  <label className="inline-flex items-center gap-1 text-xs bg-white/90 border rounded px-2 py-1 shadow-sm">
                    <input type="checkbox" checked={selected.includes(s.id)} onChange={() => toggleSelect(s.id)} />
                    <span>Compare</span>
                  </label>
                </div>
                <div className="h-28 bg-gray-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/schoolImages/${s.image}`} alt={s.name} className="h-28 w-full object-cover" />
                </div>
                <div className="p-4">
                  <div className="font-medium line-clamp-1">{s.name}</div>
                  <div className="text-xs text-gray-500 mt-0.5 line-clamp-1">{s.city}, {s.state}</div>
                  <button className="mt-3 inline-flex items-center rounded-md bg-green-600 text-white px-3 py-1.5 text-sm hover:bg-green-700">Apply Now</button>
                </div>
              </div>
            ))}
          </div>
        )}
        <div className="mt-6 flex items-center justify-center gap-3">
          <button disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))} className="rounded border px-3 py-1 disabled:opacity-50">Prev</button>
          <span className="text-sm text-gray-600">Page {page} of {totalPages}</span>
          <button disabled={page >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))} className="rounded border px-3 py-1 disabled:opacity-50">Next</button>
        </div>
      </section>

      {/* Sticky compare bar */}
      {selected.length > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30">
          <div className="rounded-full bg-gray-900 text-white shadow-lg px-4 py-2 flex items-center gap-3">
            <span className="text-sm">{selected.length} selected</span>
            <button onClick={() => setShowCompare(true)} className="rounded bg-green-600 hover:bg-green-700 px-3 py-1 text-sm">Compare</button>
            <button onClick={() => setSelected([])} className="rounded bg-white/10 hover:bg-white/20 px-3 py-1 text-sm">Clear</button>
          </div>
        </div>
      )}

      {/* Compare modal */}
      {showCompare && (
        <div className="fixed inset-0 z-40 bg-black/50 flex items-center justify-center p-4" onClick={() => setShowCompare(false)}>
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b px-4 py-3">
              <h4 className="font-semibold">Compare Schools</h4>
              <button onClick={() => setShowCompare(false)} className="text-sm">Close</button>
            </div>
            <div className="p-4 overflow-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {schools.filter((s) => selected.includes(s.id)).map((s) => (
                  <div key={s.id} className="rounded border p-3 text-sm">
                    <div className="font-medium">{s.name}</div>
                    <div className="text-gray-600">{s.city}, {s.state}</div>
                    <div className="mt-2 text-xs text-gray-500">Contact: {s.contact}</div>
                    <div className="mt-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/schoolImages/${s.image}`} alt={s.name} className="h-24 w-full object-cover rounded" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-indigo-900 text-indigo-100">
        <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm">
          <div>
            <div className="font-semibold">Apply for Admission</div>
            <ul className="mt-2 space-y-1">
              <li>Best Schools in Hyderabad</li>
              <li>Best Schools in Bengaluru</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold">For Schools</div>
            <ul className="mt-2 space-y-1">
              <li>List your school</li>
              <li>Claim your school</li>
              <li>Advertise with us</li>
              <li>Partner with us</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold">Resources</div>
            <ul className="mt-2 space-y-1">
              <li>Privacy Policy</li>
              <li>Terms and Conditions</li>
              <li>About Us</li>
              <li>Contact Us</li>
              <li>Refund Policy</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold">Stay Connected</div>
            <div className="mt-2 flex gap-2">
              <div className="h-8 w-8 rounded bg-white/10" />
              <div className="h-8 w-8 rounded bg-white/10" />
              <div className="h-8 w-8 rounded bg-white/10" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}



