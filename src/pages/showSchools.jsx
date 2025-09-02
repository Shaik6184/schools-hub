import { useMemo, useState } from 'react';
import useSWR from 'swr';

const fetcher = (url) => fetch(url).then((r) => r.json());

export default function ShowSchools() {
  const defaultCities = [
    'Lucknow', 'Noida', 'New Delhi', 'Gurgaon', 'Faridabad', 'Hyderabad',
    'Greater Noida', 'Pune', 'Mumbai', 'Bengaluru', 'Chennai', 'Kolkata',
    'Jaipur', 'Ahmedabad', 'Surat', 'Indore', 'Bhopal', 'Patna', 'Nagpur', 'Kanpur'
  ];
  const [q, setQ] = useState('');
  const [city, setCity] = useState('');
  const [page, setPage] = useState(1);
  const [board, setBoard] = useState('');
  const [type, setType] = useState('');
  const [hostel, setHostel] = useState('');
  const [openCity, setOpenCity] = useState(false);
  const [openBoard, setOpenBoard] = useState(false);
  const [openType, setOpenType] = useState(false);
  const [openHostel, setOpenHostel] = useState(false);

  const boardOptions = ['CBSE', 'ICSE', 'IB'];
  const typeOptions = ['Public', 'Private', 'International'];
  const hostelOptions = ['Yes', 'No'];

  const query = useMemo(() => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (city) params.set('city', city);
    params.set('page', String(page));
    params.set('pageSize', '12');
    return `/api/schools?${params.toString()}`;
  }, [q, city, page]);

  const { data, error, isLoading } = useSWR(query, fetcher);

  const schools = data?.data || [];
  const total = data?.meta?.total || 0;
  const pageSize = data?.meta?.pageSize || 12;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const apiCities = data?.meta?.cities || [];
  const cities = useMemo(() => {
    const merged = Array.from(new Set([...(apiCities || []), ...defaultCities]));
    return merged.sort((a, b) => a.localeCompare(b));
  }, [apiCities]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Header like the reference */}
      <div className="text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">School Search</h1>
        <p className="text-gray-600 mt-2 text-base">Find the right school for your child.</p>
        <div className="mt-4 mx-auto h-px w-24 bg-gray-200" />
      </div>

      {/* Search row */}
      <div className="mb-4">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-center">
          <div className="relative w-full sm:max-w-2xl">
            <span className="pointer-events-none absolute left-3 top-2.5 text-gray-400">🔎</span>
            <input
              value={q}
              onChange={(e) => { setPage(1); setQ(e.target.value); }}
              placeholder="School Name..."
              className="w-full rounded-md border border-gray-300 pl-9 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            onClick={() => setPage(1)}
            className="rounded-md bg-green-600 text-white px-5 py-2 font-medium shadow hover:bg-green-700"
          >
            Search
          </button>
        </div>
      </div>

      {/* Filter buttons row (styled like green buttons) */}
      <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto">
        <div className="relative" onBlur={() => setTimeout(() => setOpenCity(false), 100)} tabIndex={0}>
          <button
            type="button"
            onClick={() => setOpenCity((v) => !v)}
            className="w-full rounded-md bg-green-600 text-white px-4 py-2 shadow hover:bg-green-700 focus:outline-none flex items-center justify-between"
          >
            <span>{city || 'Choose City'}</span>
            <span className="ml-2">▾</span>
          </button>
          {openCity && (
            <div className="absolute z-10 mt-2 w-56 rounded-md border border-gray-200 bg-white shadow">
              <button
                className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100"
                onClick={() => { setPage(1); setCity(''); setOpenCity(false); }}
              >
                All Cities
              </button>
              <div className="max-h-64 overflow-auto py-1">
                {cities.map((c) => (
                  <button
                    key={c}
                    className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100"
                    onClick={() => { setPage(1); setCity(c); setOpenCity(false); }}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="relative" onBlur={() => setTimeout(() => setOpenBoard(false), 100)} tabIndex={0}>
          <button
            type="button"
            onClick={() => setOpenBoard((v) => !v)}
            className="w-full rounded-md bg-green-600 text-white px-4 py-2 shadow hover:bg-green-700 focus:outline-none flex items-center justify-between"
          >
            <span>{board || 'Choose Board'}</span>
            <span className="ml-2">▾</span>
          </button>
          {openBoard && (
            <div className="absolute z-10 mt-2 w-56 rounded-md border border-gray-200 bg-white shadow">
              <button
                className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100"
                onClick={() => { setBoard(''); setOpenBoard(false); }}
              >
                All Boards
              </button>
              <div className="max-h-64 overflow-auto py-1">
                {boardOptions.map((b) => (
                  <button
                    key={b}
                    className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100"
                    onClick={() => { setBoard(b); setOpenBoard(false); }}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="relative" onBlur={() => setTimeout(() => setOpenType(false), 100)} tabIndex={0}>
          <button
            type="button"
            onClick={() => setOpenType((v) => !v)}
            className="w-full rounded-md bg-green-600 text-white px-4 py-2 shadow hover:bg-green-700 focus:outline-none flex items-center justify-between"
          >
            <span>{type || 'Choose Type'}</span>
            <span className="ml-2">▾</span>
          </button>
          {openType && (
            <div className="absolute z-10 mt-2 w-56 rounded-md border border-gray-200 bg-white shadow">
              <button
                className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100"
                onClick={() => { setType(''); setOpenType(false); }}
              >
                All Types
              </button>
              <div className="max-h-64 overflow-auto py-1">
                {typeOptions.map((t) => (
                  <button
                    key={t}
                    className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100"
                    onClick={() => { setType(t); setOpenType(false); }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="relative" onBlur={() => setTimeout(() => setOpenHostel(false), 100)} tabIndex={0}>
          <button
            type="button"
            onClick={() => setOpenHostel((v) => !v)}
            className="w-full rounded-md bg-green-600 text-white px-4 py-2 shadow hover:bg-green-700 focus:outline-none flex items-center justify-between"
          >
            <span>{hostel || 'Hostel Facility'}</span>
            <span className="ml-2">▾</span>
          </button>
          {openHostel && (
            <div className="absolute z-10 mt-2 w-56 rounded-md border border-gray-200 bg-white shadow">
              <button
                className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100"
                onClick={() => { setHostel(''); setOpenHostel(false); }}
              >
                Any
              </button>
              <div className="max-h-64 overflow-auto py-1">
                {hostelOptions.map((h) => (
                  <button
                    key={h}
                    className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100"
                    onClick={() => { setHostel(h); setOpenHostel(false); }}
                  >
                    {h}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {isLoading ? (
        <div className="p-6">Loading...</div>
      ) : error ? (
        <div className="p-6 text-red-600">Failed to load</div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {schools.map((school) => (
              <div key={school.id} className="rounded-lg border border-gray-200 overflow-hidden shadow-sm bg-white transition-shadow hover:shadow-md">
                <div className="h-48 w-full bg-gray-100">
                  <img src={`/schoolImages/${school.image}`} alt={school.name} className="h-48 w-full object-cover" />
                </div>
                <div className="p-4">
                  <h2 className="text-lg font-medium mb-1">{school.name}</h2>
                  <p className="text-sm text-gray-700">{school.address}</p>
                  <p className="text-sm text-gray-500 mt-1">{school.city}</p>
                  <button className="mt-3 inline-flex items-center rounded-md bg-green-600 text-white px-3 py-1.5 text-sm font-medium hover:bg-green-700">Apply Now</button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded border px-3 py-1 disabled:opacity-50"
            >
              Prev
            </button>
            <span className="text-sm text-gray-600">Page {page} of {totalPages}</span>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="rounded border px-3 py-1 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}


