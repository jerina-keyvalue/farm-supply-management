import { getFarmById } from '@/data/mockData';
import { formatNumber, formatCurrency, formatDate } from '@/utils/formatters';
import { notFound } from 'next/navigation';
import Layout from '@/components/Layout';
import { refreshFarmData } from '../../actions';

// ISR with 60 second revalidation for farm detail pages
export const revalidate = 60;

interface FarmDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function FarmDetailPage({ params }: FarmDetailPageProps) {
  const { id } = await params;
  const farm = getFarmById(id);

  if (!farm) {
    notFound();
  }

  // Calculate farm-specific metrics
  const totalRevenue = farm.crops.reduce((sum, crop) => {
    return sum + (crop.actual_yield * crop.price_per_kg);
  }, 0);

  const topCrop = farm.crops.reduce((top, crop) => {
    return crop.actual_yield > top.actual_yield ? crop : top;
  }, farm.crops[0]);

  const averageYieldPerAcre = farm.total_acreage > 0 ? farm.annual_yield / farm.total_acreage : 0;


  return (
    <Layout
      title={farm.farm_name}
      showBackButton={true}
      backHref="/"
    >
      <div className="max-w-7xl mx-auto overflow-y-auto max-h-[calc(100vh-100px)]">
        {/* Refresh Button */}
        <div className="flex justify-end mb-6">
          <form action={refreshFarmData.bind(null, id)}>
            <button
              type="submit"
              className="gradient-bg hover:opacity-90 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Refresh Farm Data
            </button>
          </form>
        </div>

        {/* Farm Profile */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200/50 mb-12 overflow-hidden">
          <div className="px-8 py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-600 uppercase tracking-wide">Farm</label>
                <p className="text-xl font-bold text-slate-900">{farm.farm_name}</p>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-600 uppercase tracking-wide">Location</label>
                <p className="text-xl font-bold text-slate-900">{farm.location}</p>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-600 uppercase tracking-wide">Owner</label>
                <p className="text-xl font-bold text-slate-900">{farm.owner}</p>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-600 uppercase tracking-wide">Established Date</label>
                <p className="text-xl font-bold text-slate-900">{formatDate(farm.established_date)}</p>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-600 uppercase tracking-wide">Total Acreage</label>
                <p className="text-xl font-bold text-slate-900">{formatNumber(farm.total_acreage)} acres</p>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-600 uppercase tracking-wide">Certifications</label>
                <div className="flex flex-wrap gap-2">
                  {farm.certifications.map((cert, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Farm Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-slate-200/50 p-6 card-hover">
            <div className="flex items-center">
              <div className="p-2.5 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl shadow-md">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2" />
                </svg>
              </div>
              <div className="ml-4 flex-1">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Annual Yield</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{formatNumber(farm.annual_yield)} kg</p>
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-slate-200/50 p-6 card-hover">
            <div className="flex items-center">
              <div className="p-2.5 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl shadow-md">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h8" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v8" />
                </svg>
              </div>
              <div className="ml-4 flex-1">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Top Crop</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{topCrop.crop_name}</p>
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-slate-200/50 p-6 card-hover">
            <div className="flex items-center">
              <div className="p-2.5 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div className="ml-4 flex-1">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Total Revenue</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{formatCurrency(totalRevenue)}</p>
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
                <p className="text-2xl font-bold text-slate-900 mt-1">{formatNumber(Math.round(averageYieldPerAcre))} kg</p>
              </div>
            </div>
          </div>
        </div>

        {/* Crops Table */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200/50 overflow-hidden">
          <div className="px-8 py-6 border-b border-slate-200/50 bg-gradient-to-r from-slate-50 to-white">
            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
              <span className="p-2 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </span>
              Crops Grown
            </h2>
            <p className="text-slate-600 mt-1">Detailed information about all crops grown on this farm</p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200/50">
              <thead className="bg-slate-50/50">
                <tr>
                  <th className="px-8 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Crop Name
                  </th>
                  <th className="px-8 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Season
                  </th>
                  <th className="px-8 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Area Planted
                  </th>
                  <th className="px-8 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Expected Yield
                  </th>
                  <th className="px-8 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Actual Yield
                  </th>
                  <th className="px-8 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Price per kg
                  </th>
                  <th className="px-8 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white/50 divide-y divide-slate-200/50">
                {farm.crops.map((crop) => (
                  <tr key={crop.id} className="hover:bg-slate-50/80 transition-colors duration-200">
                    <td className="px-8 py-5 whitespace-nowrap text-sm font-bold text-slate-900">
                      {crop.crop_name}
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap text-sm text-slate-700 font-medium">
                      {crop.season}
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap text-sm text-slate-700 font-semibold">
                      {formatNumber(crop.area_planted)} acres
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap text-sm text-slate-700 font-semibold">
                      {formatNumber(crop.expected_yield)} kg
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap text-sm text-slate-700 font-semibold">
                      {formatNumber(crop.actual_yield)} kg
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap text-sm text-slate-700 font-semibold">
                      {formatCurrency(crop.price_per_kg)}
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap">
                      <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold ${
                        crop.status === 'harvested' 
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
                          : 'bg-amber-100 text-amber-800 border border-amber-200'
                      }`}>
                        {crop.status === 'harvested' ? 'Harvested' : 'In Progress'}
                      </span>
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