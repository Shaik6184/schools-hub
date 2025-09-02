import Link from "next/link";

export default function Home() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-blue-500">
        <div className="absolute inset-0 opacity-20 bg-[url('/window.svg')] bg-cover bg-center" />
        <div className="relative max-w-6xl mx-auto px-4 py-20 sm:py-28">
          <h1 className="text-white text-4xl sm:text-5xl font-extrabold tracking-tight">Welcome to SchoolHub</h1>
          <p className="mt-4 text-blue-50 max-w-2xl">Your comprehensive platform for school management and discovery. Add schools to our directory and explore educational institutions in your area.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link href="/addSchool" className="inline-flex items-center gap-2 rounded-md bg-white text-blue-700 px-4 py-2 font-medium shadow hover:bg-blue-50">
              <span>+ Add New School</span>
            </Link>
            <Link href="/showSchools" className="inline-flex items-center gap-2 rounded-md border border-white/70 text-white px-4 py-2 font-medium hover:bg-white/10">
              View Schools
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl sm:text-3xl font-semibold text-center">Why Choose SchoolHub?</h2>
        <p className="text-gray-600 text-center mt-3 max-w-2xl mx-auto">Discover the power of organized education management with our comprehensive platform</p>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="rounded-lg border border-gray-100 p-6 text-center shadow-sm">
            <div className="mx-auto w-12 h-12 mb-3 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">🏫</div>
            <h3 className="font-medium">Easy School Registration</h3>
            <p className="text-sm text-gray-600 mt-1">Simple and intuitive form to add schools with comprehensive details and validation</p>
          </div>
          <div className="rounded-lg border border-gray-100 p-6 text-center shadow-sm">
            <div className="mx-auto w-12 h-12 mb-3 rounded-full bg-green-50 flex items-center justify-center text-green-600">🧭</div>
            <h3 className="font-medium">School Directory</h3>
            <p className="text-sm text-gray-600 mt-1">Browse and discover schools in a beautiful, organized directory layout</p>
          </div>
          <div className="rounded-lg border border-gray-100 p-6 text-center shadow-sm">
            <div className="mx-auto w-12 h-12 mb-3 rounded-full bg-yellow-50 flex items-center justify-center text-yellow-600">⭐</div>
            <h3 className="font-medium">Quality Assured</h3>
            <p className="text-sm text-gray-600 mt-1">Validated information with proper form validation and data integrity checks</p>
          </div>
        </div>
      </section>

      <section className="bg-green-600">
        <div className="max-w-6xl mx-auto px-4 py-14 text-center text-white">
          <h3 className="text-2xl font-semibold">Ready to Get Started?</h3>
          <p className="mt-2 text-green-50">Join our growing community of schools and help build a comprehensive educational directory</p>
          <Link href="/addSchool" className="inline-flex mt-6 items-center rounded-md bg-white text-green-700 px-4 py-2 font-medium hover:bg-green-50">Start Adding Schools</Link>
        </div>
      </section>
    </div>
  );
}
