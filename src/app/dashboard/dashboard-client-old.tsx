"use client";

import { DashboardNavbar } from "@/components/DashboardNavbar";

export default function DashboardClient() {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <DashboardNavbar />
      
      {/* Main content area - placeholder for now */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm p-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Dashboard content will be implemented here in the future.
          </p>
        </div>
      </main>
    </div>
  );
}