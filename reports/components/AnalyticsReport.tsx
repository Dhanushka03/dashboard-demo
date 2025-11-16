export default function AnalyticsReport() {
  return (
    <div className="p-6 bg-green-50 rounded-lg border border-green-200">
      <h2 className="text-2xl font-bold text-green-900 mb-4">Analytics Report</h2>
      <div className="space-y-2">
        <p className="text-green-700">Page Views: 45,230</p>
        <p className="text-green-700">Unique Visitors: 12,450</p>
        <p className="text-green-700">Bounce Rate: 32%</p>
      </div>
    </div>
  );
}
