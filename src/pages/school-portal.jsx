export default function SchoolPortal() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white">
        <div className="max-w-6xl mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">SchoolHub</h1>
          <p className="mt-4 text-indigo-100 max-w-3xl mx-auto">Simplify and grow your admissions with a modern, digital-first portal tailored for schools.</p>
          <div className="mt-8 flex gap-3 justify-center">
            <a href="#signup" className="rounded-md bg-green-500 hover:bg-green-600 px-5 py-2 font-semibold">Sign Up</a>
            <a href="#contact" className="rounded-md border border-white/80 hover:bg-white/10 px-5 py-2 font-semibold">Give Us a Call</a>
          </div>
        </div>
      </section>

      {/* What we offer */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center">What We Offer?</h2>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Higher Visibility', desc: 'Reach thousands of parents with a discoverable profile.', icon: '📈' },
            { title: 'Online Application Form', desc: 'Accept and process applications end-to-end.', icon: '📝' },
            { title: 'Digital Communication', desc: 'Notify parents via email and messages in real time.', icon: '💬' },
            { title: 'Interview Scheduling', desc: 'Schedule interviews and tests with a single click.', icon: '🗓️' },
            { title: 'Paperless Records', desc: 'Securely store and access application data.', icon: '📂' },
            { title: '24x7 Assistance', desc: 'Get support from our team throughout the cycle.', icon: '📞' },
          ].map((f) => (
            <div key={f.title} className="rounded-lg border border-gray-200 bg-white p-6 text-center shadow-sm">
              <div className="mx-auto mb-3 h-12 w-12 flex items-center justify-center rounded-full bg-indigo-50 text-indigo-600 text-xl">{f.icon}</div>
              <h3 className="font-semibold">{f.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Showcase / CTA */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white" id="signup">
        <div className="max-w-6xl mx-auto px-4 py-16 text-center">
          <h3 className="text-2xl font-semibold">Digitize your Admission Process today</h3>
          <p className="mt-2 text-indigo-100">Let us handle the operations so you can focus on selecting the best students.</p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <a className="rounded-md bg-white text-indigo-700 hover:bg-indigo-50 px-5 py-2 font-semibold">Sign Up Now</a>
            <a href="#contact" className="rounded-md border border-white/80 hover:bg-white/10 px-5 py-2 font-semibold">Give Us a Call</a>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h3 className="text-2xl font-semibold text-center">Our Partner Schools</h3>
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 opacity-70">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="h-12 bg-gray-100 rounded" />
          ))}
        </div>
      </section>
    </div>
  );
}


