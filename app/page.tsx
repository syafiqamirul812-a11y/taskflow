import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f5f4f0] flex">

      {/* Left Side — Branding */}
      <div className="w-1/2 bg-[#1a1a1a] text-white flex flex-col justify-between p-12 min-h-screen">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#f5c842] rounded-lg flex items-center justify-center text-black font-black text-sm">
            T
          </div>
          <span className="font-black text-lg tracking-tight">TaskFlow</span>
        </div>

        {/* Main Text */}
        <div>
          <h1 className="text-5xl font-black leading-tight mb-6">
            Get things<br />
            <span className="text-[#f5c842]">done.</span>
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed max-w-sm">
            A simple, powerful task manager that helps you stay focused and organized every day.
          </p>

          {/* Features */}
          <div className="flex flex-col gap-3 mt-10">
            {[
              '✓ Create and manage tasks easily',
              '✓ Track your progress in real time',
              '✓ Your data saved securely in the cloud',
            ].map((f) => (
              <div key={f} className="flex items-center gap-3 text-sm text-gray-400">
                <span className="text-[#f5c842]">{f.split(' ')[0]}</span>
                <span>{f.slice(2)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <p className="text-gray-600 text-xs">© 2026 TaskFlow. Built with Next.js</p>
      </div>

      {/* Right Side — CTA */}
      <div className="w-1/2 flex flex-col items-center justify-center px-12">
        <div className="w-full max-w-sm">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-2">Welcome!</h2>
          <p className="text-gray-500 mb-10">Sign in or create an account to get started.</p>

          <div className="flex flex-col gap-3">
            <Link
              href="/signup"
              className="w-full py-4 bg-[#1a1a1a] hover:bg-black text-white rounded-2xl font-bold text-center transition shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Create Free Account →
            </Link>
            <Link
              href="/login"
              className="w-full py-4 bg-white border-2 border-black/10 hover:border-black/20 text-[#1a1a1a] rounded-2xl font-bold text-center transition"
            >
              Log In
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-12">
            {[
              { value: '100%', label: 'Free' },
              { value: '∞', label: 'Tasks' },
              { value: '24/7', label: 'Access' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-2xl font-black text-[#1a1a1a]">{s.value}</p>
                <p className="text-xs text-gray-400 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}