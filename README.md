# Kerala Farm Supply Management Web App

A comprehensive Next.js 15 application for managing farm produce supply and tracking agricultural metrics for well-known farms in Kerala, India.

## Features

### Farm Dashboard
- **Farm List**: Display all farms with key information (name, location, owner, acreage, crops, yield)
- **Metrics Overview**: Summary cards showing:
  - Total Farms
  - Total Acreage
  - Total Annual Yield
  - Average Yield per Acre
- **Clickable Navigation**: Farm names link to detailed farm views

### Farm Detail Page
- **Farm Profile**: Complete farm information including certifications and establishment date
- **Farm Metrics**: Status cards showing:
  - Annual Yield (kg)
  - Top Crop (highest yielding crop)
  - Total Revenue (GBP)
  - Average Yield per Acre
- **Crops Table**: Detailed crop information with:
  - Crop name, season, area planted
  - Expected vs actual yield
  - Price per kg and status

### Technical Features
- **Next.js 15**: Built with App Router and Server Components
- **ISR Caching**: Dashboard revalidates every 30 seconds
- **Cache Invalidation**: Manual refresh functionality
- **Mock Data**: Simulated API with realistic farm and crop data
- **Responsive Design**: Mobile-friendly Tailwind CSS styling

## Data Formatting

- **Currency**: INR with comma separators (₹12,345)
- **Numbers**: en-IN format with commas (1,234)
- **Dates**: DD MMM YYYY format
- **Percentages**: 0 decimal places

## Kerala Farms Featured

1. **Mango Meadows Agricultural Park** (Kaduthuruthy, Kottayam)
   - Specializes in Alphonso mangoes, medicinal plants, and coconut
   - Organic and GI Tagged certifications

2. **Pizhala Pokkali Rice Fields** (Pizhala Island, Ernakulam)
   - Traditional Pokkali rice cultivation with integrated fish farming
   - GI Tagged and Traditional certifications

3. **Kollam Cashew Plantations** (Kollam)
   - Premium cashew nuts, cashew apple, and black pepper
   - Export Quality and FSSAI certifications

4. **Oushadhi Medicinal Plantations** (Kuttanellur, Thrissur)
   - Government-run medicinal herb cultivation
   - GMP, ISO 9001, and Ayurvedic certifications

5. **Wayanad Coffee Plantations** (Wayanad)
   - Arabica and Robusta coffee with vanilla cultivation
   - Fair Trade, Organic, and Rainforest Alliance certifications

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── farms/
│   │       ├── route.ts          # API endpoint for all farms
│   │       └── [id]/route.ts     # API endpoint for individual farm
│   ├── farms/
│   │   └── [id]/
│   │       ├── page.tsx          # Farm detail page
│   │       └── not-found.tsx     # 404 page for farms
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Dashboard page
├── data/
│   └── mockData.ts               # Mock farm and crop data
└── utils/
    └── formatters.ts             # Number, currency, and date formatters
```

## API Endpoints

- `GET /api/farms` - Returns all farms and aggregated metrics
- `GET /api/farms/[id]` - Returns specific farm details

## Caching Strategy

- **Dashboard**: ISR with 30-second revalidation
- **Farm Details**: Segment-level caching per farm ID
- **Manual Refresh**: Server actions with `revalidatePath()`

## Technologies Used

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Server Components
- Server Actions
- ISR (Incremental Static Regeneration)