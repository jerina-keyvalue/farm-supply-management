import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen farm-pattern flex items-center justify-center p-4">
      <div className="max-w-lg w-full bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-slate-200/50 p-12 text-center">
        <div className="mb-8">
          <div className="mx-auto w-24 h-24 bg-gradient-to-br from-red-100 to-red-200 rounded-full flex items-center justify-center mb-6">
            <svg className="h-12 w-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 21v-4a2 2 0 012-2h4a2 2 0 012 2v4" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v4" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5h8" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8l-4 4 4 4 4-4-4-4z" />
            </svg>
          </div>
        </div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent mb-4">
          Farm Not Found
        </h1>
        <p className="text-slate-600 text-lg mb-8 leading-relaxed">
          The farm you&apos;re looking for doesn&apos;t exist or may have been removed from our system.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-4 gradient-bg hover:opacity-90 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Farms
        </Link>
      </div>
    </div>
  );
}
