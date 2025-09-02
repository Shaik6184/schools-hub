import { useMemo, useState } from 'react';
import useSWR from 'swr';

const fetcher = (url) => fetch(url).then((r) => r.json());

export default function Blog() {
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);

  const query = useMemo(() => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (category) params.set('category', category);
    params.set('page', String(page));
    params.set('pageSize', '8');
    return `/api/blog?${params.toString()}`;
  }, [q, category, page]);

  const { data, error, isLoading } = useSWR(query, fetcher);
  const posts = data?.data || [];
  const total = data?.meta?.total || 0;
  const pageSize = data?.meta?.pageSize || 8;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const categories = data?.meta?.categories || [];

  const featuredSchools = [
    {
      id: 'sishya',
      name: 'Sishya School, Adyar',
      board: 'ICSE/ISC (CISCE)',
      established: '1972',
      fees: '₹3.18K–3.53K/mo',
      ratio: '20:1',
      image: '/schoolImages/1756714348606_ChatGPT_Image_Aug_3__2025__07_37_28_PM.png',
      blurb:
        'A prestigious ICSE institution offering Montessori to senior school, known for holistic growth across academics, sports, teamwork, and leadership.',
      credits: ['MomJunction', 'Ezyschooling']
    },
    {
      id: 'ryan',
      name: 'Ryan International School, Chennai',
      board: 'CBSE',
      established: '2013',
      fees: '—',
      ratio: '—',
      image: '/schoolImages/1756714351517_ChatGPT_Image_Aug_3__2025__07_37_28_PM.png',
      blurb:
        'A modern CBSE campus that nurtures values like respect, honesty, hard work, and self‑discipline in a supportive learning environment.',
      credits: ['Whats Hot']
    },
    {
      id: 'psbb',
      name: 'PSBB Millennium School (OMR), Chennai',
      board: 'CBSE',
      established: '1958 (PSBB group)',
      fees: '₹4.85K–5.38K/mo',
      ratio: '≈25:1',
      image: '/schoolImages/1756714351517_ChatGPT_Image_Aug_3__2025__07_37_28_PM.png',
      blurb:
        'Tech‑integrated teaching with strong infrastructure; blends indigenous ethos (Sanskrit, arts) with competitive sports and nationwide rankings.',
      credits: ['Wikipedia', 'Stanza Living']
    }
  ];

  // No image assets in spotlight cards as requested

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Your Admissions Partner</h1>
          <p className="mt-2 text-purple-100 max-w-2xl">Insights, guides, and curated lists to help you discover the best schools for your child.</p>
        </div>
      </section>

      {/* Toolbar */}
      <div className="max-w-6xl mx-auto px-4 -mt-8">
        <div className="rounded-lg border border-gray-200 bg-white shadow p-4 flex flex-col sm:flex-row gap-3 items-stretch">
          <input value={q} onChange={(e) => { setPage(1); setQ(e.target.value); }} placeholder="Search articles..." className="flex-1 rounded border border-gray-300 px-3 py-2" />
          <select value={category} onChange={(e) => { setPage(1); setCategory(e.target.value); }} className="rounded border border-gray-300 px-3 py-2">
            <option value="">All Categories</option>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {/* External Image Banner (user-supplied) */}
      <section className="max-w-6xl mx-auto px-4 py-6">
        <div className="rounded-lg overflow-hidden bg-gray-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="Featured school photo"
            src="https://images.openai.com/thumbnails/url/YO1MkXicu1mSUVJSUGylr5-al1xUWVCSmqJbkpRnoJdeXJJYkpmsl5yfq5-Zm5ieWmxfaAuUsXL0S7F0Tw7Oy6hMc7ZI8vTKKory83A0cfMrDzHLKHDKsXCL9_Q0SXFLyirMy4uwSE3zDPOqTHd1KrIIMcrwNjR2d1QrBgAYDClF"
            className="w-full h-64 sm:h-80 object-cover"
            onError={(e) => { e.currentTarget.src = '/window.svg'; }}
          />
        </div>
      </section>

      {/* Featured: Chennai Schools Spotlight */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Chennai Schools Spotlight: Sishya, Ryan & PSBB</h2>
        <p className="mt-2 text-gray-700">A quick, unique snapshot to enrich your blog — complete with copy‑ready images, key stats, and trends.</p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredSchools.map((s) => (
            <article key={s.id} className="rounded-lg border border-gray-200 bg-white shadow-sm overflow-hidden flex flex-col">
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="text-lg font-semibold">{s.name}</h3>
                <p className="mt-1 text-sm text-gray-600">{s.blurb}</p>
                <ul className="mt-3 text-sm text-gray-700 space-y-1">
                  <li><span className="font-medium">Board:</span> {s.board}</li>
                  <li><span className="font-medium">Established:</span> {s.established}</li>
                  <li><span className="font-medium">Fees:</span> {s.fees}</li>
                  <li><span className="font-medium">Student‑Teacher Ratio:</span> {s.ratio}</li>
                </ul>
                <div className="mt-3 text-xs text-gray-500">
                  <span className="font-medium">Sources:</span> {s.credits.join(', ')}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Quick Comparison */}
        <div className="mt-10 overflow-x-auto rounded-lg border border-gray-200 bg-white shadow">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-3 font-semibold">School</th>
                <th className="text-left p-3 font-semibold">Board</th>
                <th className="text-left p-3 font-semibold">Year Established</th>
                <th className="text-left p-3 font-semibold">Fees (approx./mo)</th>
                <th className="text-left p-3 font-semibold">Student‑Teacher Ratio</th>
                <th className="text-left p-3 font-semibold">Unique Strengths</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="p-3">Sishya School</td>
                <td className="p-3">ICSE/ISC</td>
                <td className="p-3">1972</td>
                <td className="p-3">₹3.18K–3.53K</td>
                <td className="p-3">20:1</td>
                <td className="p-3">Holistic development across academics and sports</td>
              </tr>
              <tr className="border-t">
                <td className="p-3">Ryan International</td>
                <td className="p-3">CBSE</td>
                <td className="p-3">2013</td>
                <td className="p-3">—</td>
                <td className="p-3">—</td>
                <td className="p-3">Value‑based learning, modern pedagogy</td>
              </tr>
              <tr className="border-t">
                <td className="p-3">PSBB (KK Nagar/Millennium)</td>
                <td className="p-3">CBSE</td>
                <td className="p-3">1958</td>
                <td className="p-3">₹4.85K–5.38K</td>
                <td className="p-3">25:1</td>
                <td className="p-3">Indian tradition, sports, high rankings</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Context & Trends */}
        <div className="mt-8 space-y-3 text-sm text-gray-800">
          <h3 className="text-lg font-semibold">Context & Broader Trends in Chennai</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li><span className="font-medium">Government School Growth:</span> 2025–26 saw ~3.7 lakh new enrollments driven by early admissions, upgraded infrastructure, smart classrooms, and breakfast schemes.</li>
            <li><span className="font-medium">Exam Performance:</span> TN Class X pass percentage climbed to 93.8%; girls outperformed boys by ~4 percentage points; Chennai corporation schools improved from 79% to 86.1%.</li>
            <li><span className="font-medium">Quality Gaps:</span> SLAS shows classes III, V, VIII performance below state average, prompting targeted action plans.</li>
          </ul>
          <p className="text-gray-600">Together, tradition, modern pedagogy, and inclusive initiatives position Chennai as a dynamic educational hub.</p>
        </div>
      </section>

      {/* List */}
      <section className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {isLoading ? (
            <div className="p-6">Loading...</div>
          ) : error ? (
            <div className="p-6 text-red-600">Failed to load</div>
          ) : posts.length === 0 ? (
            <div className="p-6">No posts found.</div>
          ) : (
            posts.map((p) => (
              <article key={p.id} className="rounded-lg border border-gray-200 bg-white shadow-sm overflow-hidden">
                <div className="grid grid-cols-1 sm:grid-cols-3">
                  <div className="sm:col-span-1 bg-gray-100 h-40">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img alt={p.title} src={p.image ? p.image : '/window.svg'} className="h-40 w-full object-cover" />
                  </div>
                  <div className="sm:col-span-2 p-4">
                    <p className="text-xs uppercase tracking-wide text-indigo-600">{p.category}</p>
                    <h2 className="mt-1 text-xl font-semibold">{p.title}</h2>
                    <p className="mt-2 text-sm text-gray-700 line-clamp-3">{p.excerpt}</p>
                    <div className="mt-3 text-xs text-gray-500">By {p.author} • {p.reading_time_minutes} min read</div>
                  </div>
                </div>
              </article>
            ))
          )}

          <div className="flex items-center justify-center gap-3">
            <button disabled={page <= 1} onClick={() => setPage((v) => Math.max(1, v - 1))} className="rounded border px-3 py-1 disabled:opacity-50">Prev</button>
            <span className="text-sm text-gray-600">Page {page} of {totalPages}</span>
            <button disabled={page >= totalPages} onClick={() => setPage((v) => Math.min(totalPages, v + 1))} className="rounded border px-3 py-1 disabled:opacity-50">Next</button>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-4">
          <div className="rounded-lg border border-gray-200 bg-white shadow p-4">
            <h3 className="font-semibold mb-3">Categories</h3>
            <ul className="space-y-2 text-sm">
              {categories.map((c) => (
                <li key={c}>
                  <button onClick={() => { setCategory(c); setPage(1); }} className={`hover:underline ${c === category ? 'font-semibold text-indigo-600' : ''}`}>{c}</button>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-gray-200 bg-white shadow p-4">
            <h3 className="font-semibold mb-2">Subscribe</h3>
            <p className="text-sm text-gray-600">Get updates on admissions, deadlines and articles.</p>
            <div className="mt-3 flex gap-2">
              <input placeholder="Email address" className="flex-1 rounded border border-gray-300 px-3 py-2" />
              <button className="rounded bg-green-600 text-white px-3 py-2">Join</button>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}


