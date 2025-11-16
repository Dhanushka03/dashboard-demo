import SalesReport from "@/components/SalesReport";
import AnalyticsReport from "@/components/AnalyticsReport";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Reports Application</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SalesReport />
          <AnalyticsReport />
        </div>
      </div>
    </div>
  );
}
