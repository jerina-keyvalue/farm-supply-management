import { getAllFarms, getFarmMetrics } from '@/data/mockData';
import { formatNumber } from '@/utils/formatters';
import Link from 'next/link';
import Layout from '@/components/Layout';
import { refreshDashboard } from './actions';

// ISR with 30 second revalidation
export const revalidate = 30;

export default async function Dashboard() {
  const farms = getAllFarms();
  const metrics = getFarmMetrics();

  return (
    <Layout
      title="Farm Overview"
      subtitle="Comprehensive overview of all farms and their agricultural produce"
      showBackButton={false}
      backHref="/"
    >
      <div className="max-w-7xl mx-auto">
        {/* Refresh Button */}
        <div className="flex justify-end mb-6">
          <form action={refreshDashboard}>
            <button
              type="submit"
              className="gradient-bg hover:opacity-90 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Refresh Data
            </button>
          </form>
        </div>

        {/* Metrics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-slate-200/50 p-6 card-hover">
            <div className="flex items-center">
              <div className="p-2.5 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 21v-4a2 2 0 012-2h4a2 2 0 012 2v4" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v4" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5h8" />
                </svg>
              </div>
              <div className="ml-4 flex-1">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Total Farms</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{formatNumber(metrics.totalFarms)}</p>
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-slate-200/50 p-6 card-hover">
            <div className="flex items-center">
              <div className="p-2.5 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl shadow-md">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4a2 2 0 012-2h12a2 2 0 012 2v4" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16v10a2 2 0 01-2 2H6a2 2 0 01-2-2V8z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h8" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16h4" />
                </svg>
              </div>
              <div className="ml-4 flex-1">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Total Acreage</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{formatNumber(metrics.totalAcreage)} acres</p>
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-slate-200/50 p-6 card-hover">
            <div className="flex items-center">
              <div className="p-2.5 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl shadow-md">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2" />
                </svg>
              </div>
              <div className="ml-4 flex-1">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Total Annual Yield</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{formatNumber(metrics.totalAnnualYield)} kg</p>
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-slate-200/50 p-6 card-hover">
            <div className="flex items-center">
              <div className="p-2.5 bg-gradient-to-br from-violet-500 to-violet-600 rounded-xl shadow-md">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div className="ml-4 flex-1">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Avg Yield per Acre</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{formatNumber(Math.round(metrics.averageYieldPerAcre))} kg</p>
              </div>
            </div>
          </div>
        </div>

        {/* Farms List */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200/50 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200/50">
              <thead className="bg-slate-50/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Farm
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Location
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Owner
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Total Acreage
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Active Crops
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Annual Yield
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white/50 divide-y divide-slate-200/50">
                {farms.map((farm) => (
                  <tr key={farm.id} className="hover:bg-slate-50/80 transition-colors duration-200">
                    <td className="px-6 py-3 whitespace-nowrap">
                      <Link 
                        href={`/farms/${farm.id}`}
                        className="text-emerald-600 hover:text-emerald-700 font-semibold transition-colors duration-200 flex items-center gap-2"
                      >
                        <span className="p-0.5 bg-emerald-100 rounded-md">
                          <svg className="w-3.5 h-3.5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
                          </svg>
                        </span>
                        {farm.farm_name}
                      </Link>
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap text-sm text-slate-700 font-medium">
                      {farm.location}
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap text-sm text-slate-700">
                      {farm.owner}
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap text-sm text-slate-700 font-semibold">
                      {formatNumber(farm.total_acreage)} acres
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap text-sm text-slate-700">
                      <div className="flex flex-wrap gap-1">
                        {farm.active_crops.map((crop, index) => (
                          <span key={index} className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {crop}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap text-sm text-slate-700 font-semibold">
                      {formatNumber(farm.annual_yield)} kg
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
}