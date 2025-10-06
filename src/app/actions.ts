'use server';

import { revalidatePath, revalidateTag } from 'next/cache';

/**
 * Server action to refresh dashboard data
 * Revalidates the entire dashboard page
 */
export async function refreshDashboard(_formData: FormData) {
  try {
    // Revalidate the dashboard page
    revalidatePath('/');
    
    // Also revalidate any tags if we were using them
    revalidateTag('farms');
    revalidateTag('metrics');
    
    console.log('Dashboard cache invalidated successfully');
  } catch (error) {
    console.error('Error refreshing dashboard:', error);
  }
}

/**
 * Server action to refresh specific farm data
 * Revalidates the farm detail page and dashboard
 */
export async function refreshFarmData(farmId: string, _formData: FormData) {
  try {
    // Revalidate the specific farm page
    revalidatePath(`/farms/${farmId}`);
    
    // Also revalidate the dashboard since it shows farm metrics
    revalidatePath('/');
    
    // Revalidate farm-specific tags
    revalidateTag(`farm-${farmId}`);
    revalidateTag('farms');
    
    console.log(`Farm ${farmId} cache invalidated successfully`);
  } catch (error) {
    console.error(`Error refreshing farm ${farmId}:`, error);
  }
}

/**
 * Server action to refresh all farm data
 * Revalidates all farm pages and dashboard
 */
export async function refreshAllFarms(_formData: FormData) {
  try {
    // Revalidate dashboard
    revalidatePath('/');
    
    // Revalidate all farm detail pages
    revalidatePath('/farms', 'page');
    
    // Revalidate all farm-specific tags
    revalidateTag('farms');
    revalidateTag('metrics');
    
    console.log('All farms cache invalidated successfully');
  } catch (error) {
    console.error('Error refreshing all farms:', error);
  }
}
