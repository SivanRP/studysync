export default function DashboardPage() {
  return (
    <div>
      <h2 className="text-2xl font-semibold">Dashboard</h2>
      <p className="text-sm text-gray-500">Protected area (content will load after auth).</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <div className="border rounded p-4">Study hours (weekly)</div>
        <div className="border rounded p-4">Top contributors</div>
        <div className="border rounded p-4">Tasks completed</div>
      </div>
    </div>
  );
}


