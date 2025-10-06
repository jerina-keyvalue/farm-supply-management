export interface Crop {
  id: string;
  crop_name: string;
  season: string;
  area_planted: number; // acres
  expected_yield: number; // kg
  actual_yield: number; // kg
  price_per_kg: number; // GBP
  status: 'harvested' | 'in progress';
}

export interface Farm {
  id: string;
  farm_name: string;
  location: string;
  owner: string;
  total_acreage: number;
  established_date: string;
  certifications: string[];
  active_crops: string[];
  annual_yield: number; // kg
  crops: Crop[];
}

export const mockFarms: Farm[] = [
  {
    id: '1',
    farm_name: 'Mango Meadows Agricultural Park',
    location: 'Kaduthuruthy, Kottayam, Kerala',
    owner: 'N. K. Kurian',
    total_acreage: 30,
    established_date: '2008-03-15',
    certifications: ['Organic', 'GI Tagged'],
    active_crops: ['Mangoes', 'Medicinal Plants', 'Coconut'],
    annual_yield: 500000, // 500 tons in kg
    crops: [
      {
        id: '1-1',
        crop_name: 'Mangoes (Alphonso)',
        season: 'Summer',
        area_planted: 15,
        expected_yield: 300000,
        actual_yield: 320000,
        price_per_kg: 80,
        status: 'harvested'
      },
      {
        id: '1-2',
        crop_name: 'Medicinal Plants',
        season: 'Year Round',
        area_planted: 10,
        expected_yield: 150000,
        actual_yield: 140000,
        price_per_kg: 120,
        status: 'harvested'
      },
      {
        id: '1-3',
        crop_name: 'Coconut',
        season: 'Year Round',
        area_planted: 5,
        expected_yield: 50000,
        actual_yield: 40000,
        price_per_kg: 25,
        status: 'in progress'
      }
    ]
  },
  {
    id: '2',
    farm_name: 'Pizhala Pokkali Rice Fields',
    location: 'Pizhala Island, Ernakulam, Kerala',
    owner: 'Pizhala Farmers Cooperative',
    total_acreage: 200,
    established_date: '1950-06-10',
    certifications: ['GI Tagged', 'Traditional'],
    active_crops: ['Pokkali Rice', 'Prawns', 'Fish'],
    annual_yield: 300000, // 300 tons in kg
    crops: [
      {
        id: '2-1',
        crop_name: 'Pokkali Rice',
        season: 'Monsoon',
        area_planted: 150,
        expected_yield: 250000,
        actual_yield: 280000,
        price_per_kg: 45,
        status: 'harvested'
      },
      {
        id: '2-2',
        crop_name: 'Prawns',
        season: 'Post-Monsoon',
        area_planted: 30,
        expected_yield: 40000,
        actual_yield: 35000,
        price_per_kg: 200,
        status: 'harvested'
      },
      {
        id: '2-3',
        crop_name: 'Fish (Pearl Spot)',
        season: 'Year Round',
        area_planted: 20,
        expected_yield: 10000,
        actual_yield: 15000,
        price_per_kg: 300,
        status: 'in progress'
      }
    ]
  },
  {
    id: '3',
    farm_name: 'Kollam Cashew Plantations',
    location: 'Kollam, Kerala',
    owner: 'Kerala Cashew Development Corporation',
    total_acreage: 150,
    established_date: '1970-08-22',
    certifications: ['Export Quality', 'FSSAI'],
    active_crops: ['Cashew Nuts', 'Cashew Apple', 'Pepper'],
    annual_yield: 400000, // 400 tons in kg
    crops: [
      {
        id: '3-1',
        crop_name: 'Cashew Nuts (W-320)',
        season: 'Summer',
        area_planted: 100,
        expected_yield: 300000,
        actual_yield: 320000,
        price_per_kg: 180,
        status: 'harvested'
      },
      {
        id: '3-2',
        crop_name: 'Cashew Apple',
        season: 'Summer',
        area_planted: 30,
        expected_yield: 60000,
        actual_yield: 55000,
        price_per_kg: 25,
        status: 'harvested'
      },
      {
        id: '3-3',
        crop_name: 'Black Pepper',
        season: 'Year Round',
        area_planted: 20,
        expected_yield: 40000,
        actual_yield: 25000,
        price_per_kg: 450,
        status: 'in progress'
      }
    ]
  },
  {
    id: '4',
    farm_name: 'Oushadhi Medicinal Plantations',
    location: 'Kuttanellur, Thrissur, Kerala',
    owner: 'Government of Kerala',
    total_acreage: 100,
    established_date: '1941-11-15',
    certifications: ['GMP', 'ISO 9001', 'Ayurvedic'],
    active_crops: ['Medicinal Herbs', 'Spices', 'Aromatic Plants'],
    annual_yield: 250000, // 250 tons in kg
    crops: [
      {
        id: '4-1',
        crop_name: 'Ashwagandha',
        season: 'Year Round',
        area_planted: 25,
        expected_yield: 100000,
        actual_yield: 110000,
        price_per_kg: 350,
        status: 'harvested'
      },
      {
        id: '4-2',
        crop_name: 'Turmeric (Alleppey)',
        season: 'Monsoon',
        area_planted: 30,
        expected_yield: 80000,
        actual_yield: 75000,
        price_per_kg: 120,
        status: 'harvested'
      },
      {
        id: '4-3',
        crop_name: 'Cardamom (Green)',
        season: 'Year Round',
        area_planted: 20,
        expected_yield: 70000,
        actual_yield: 65000,
        price_per_kg: 800,
        status: 'in progress'
      }
    ]
  },
  {
    id: '5',
    farm_name: 'Wayanad Coffee Plantations',
    location: 'Wayanad, Kerala',
    owner: 'Wayanad Coffee Growers Association',
    total_acreage: 180,
    established_date: '1985-04-20',
    certifications: ['Fair Trade', 'Organic', 'Rainforest Alliance'],
    active_crops: ['Arabica Coffee', 'Robusta Coffee', 'Vanilla'],
    annual_yield: 180000, // 180 tons in kg
    crops: [
      {
        id: '5-1',
        crop_name: 'Arabica Coffee',
        season: 'Winter',
        area_planted: 80,
        expected_yield: 100000,
        actual_yield: 95000,
        price_per_kg: 180,
        status: 'harvested'
      },
      {
        id: '5-2',
        crop_name: 'Robusta Coffee',
        season: 'Winter',
        area_planted: 70,
        expected_yield: 60000,
        actual_yield: 65000,
        price_per_kg: 120,
        status: 'harvested'
      },
      {
        id: '5-3',
        crop_name: 'Vanilla',
        season: 'Year Round',
        area_planted: 30,
        expected_yield: 20000,
        actual_yield: 20000,
        price_per_kg: 1200,
        status: 'in progress'
      }
    ]
  }
];

export function getFarmById(id: string): Farm | undefined {
  return mockFarms.find(farm => farm.id === id);
}

export function getAllFarms(): Farm[] {
  return mockFarms;
}

export function getFarmMetrics() {
  const farms = getAllFarms();
  const totalFarms = farms.length;
  const totalAcreage = farms.reduce((sum, farm) => sum + farm.total_acreage, 0);
  const totalAnnualYield = farms.reduce((sum, farm) => sum + farm.annual_yield, 0);
  const averageYieldPerAcre = totalAcreage > 0 ? totalAnnualYield / totalAcreage : 0;

  return {
    totalFarms,
    totalAcreage,
    totalAnnualYield,
    averageYieldPerAcre
  };
}
