import dynamic from "next/dynamic";

const SalesReport = dynamic(() => import("reports/SalesReport"), {
  ssr: true,
  loading: () => (
    <div className="p-6 bg-gray-100 rounded-lg">Loading Sales Report...</div>
  ),
});

const AnalyticsReport = dynamic(() => import("reports/AnalyticsReport"), {
  ssr: true,
  loading: () => (
    <div className="p-6 bg-gray-100 rounded-lg">
      Loading Analytics Report...
    </div>
  ),
});

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-5xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-lg text-gray-600">
            Integrated reports from remote application
          </p>
        </div>

        <div className="mb-6 p-4 bg-white rounded-lg shadow-sm border border-purple-200">
          <h3 className="text-sm font-semibold text-purple-700 mb-1">
            Module Federation Demo
          </h3>
          <p className="text-sm text-gray-600">
            The reports below are loaded from the{" "}
            <span className="font-mono text-purple-600">reports</span> app
            running on port 3001 using Module Federation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SalesReport />
          <AnalyticsReport />
        </div>
      </div>
    </div>
  );
}
