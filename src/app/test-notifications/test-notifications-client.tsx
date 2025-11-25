"use client";

import { useState } from "react";
import { useNotifications } from "@/contexts/NotificationContext";
import { DashboardNavbar } from "@/components/DashboardNavbar";

export default function TestNotificationsClient() {
  const { addNotification, notifications, clearNotifications, requestPermission } = useNotifications();
  const [title, setTitle] = useState("Test Notification");
  const [message, setMessage] = useState("This is a test notification message");

  const handleAddNotification = () => {
    addNotification({
      title,
      message,
      type: "system"
    });
  };

  const handleRequestPermission = async () => {
    const granted = await requestPermission();
    alert(granted ? "Permission granted!" : "Permission denied!");
  };

  return (
    <div>
      <DashboardNavbar />
      <div className="max-w-4xl mx-auto p-8">
        <h1 className="text-3xl font-bold mb-8">Notification System Test</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Create Notification</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800"
                  rows={3}
                />
              </div>
              <button
                onClick={handleAddNotification}
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
              >
                Add Notification
              </button>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Current Notifications</h2>
              <button
                onClick={clearNotifications}
                className="px-3 py-1 bg-red-500 text-white rounded-md text-sm hover:bg-red-600"
              >
                Clear All
              </button>
            </div>
            
            <div className="space-y-2">
              {notifications.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400">No notifications</p>
              ) : (
                notifications.map((notification) => (
                  <div 
                    key={notification.id} 
                    className="p-3 bg-gray-100 dark:bg-gray-800 rounded-md"
                  >
                    <h3 className="font-medium">{notification.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{notification.message}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {new Date(notification.timestamp).toLocaleString()}
                    </p>
                  </div>
                ))
              )}
            </div>
            
            <div className="mt-6">
              <h2 className="text-xl font-semibold mb-4">Browser Permissions</h2>
              <button
                onClick={handleRequestPermission}
                className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
              >
                Request Notification Permission
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}