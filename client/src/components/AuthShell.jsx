export const inputCls =
  "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20";

export default function AuthShell({ title, subtitle, children }) {
  return (
    <div className="min-h-screen grid md:grid-cols-2">
      <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-navy-900 to-navy-800 text-white p-12">
        <div>
          <h1 className="text-4xl font-bold mt-24">ResQSync</h1>
          <p className="text-xl mt-3 text-blue-100">Together. Safer. Stronger.</p>
          <p className="mt-6 text-sm tracking-wide text-blue-200">
            Report &bull; Coordinate &bull; Rescue
          </p>
        </div>
        <p className="text-sm text-blue-200">Smart Disaster Response for a Safer Tomorrow</p>
      </div>

      <div className="flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-sm">
          <h2 className="text-2xl font-bold">{title}</h2>
          <p className="text-sm text-slate-500 mb-6">{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  );
}