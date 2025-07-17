// src/components/sections/GlobalSettings.tsx
"use client";
import React from "react";
import Card from "../ui/Card";
// import Card from '../../ui/Card';

interface GlobalSettingsType {
  maintenanceMode: boolean;
  newRegistrations: boolean;
  defaultLanguage: string;
  maxUsersPerTenant: number;
  apiRateLimit: string;
}

interface GlobalSettingsProps {
  globalSettings?: GlobalSettingsType;
  setGlobalSettings?: React.Dispatch<React.SetStateAction<GlobalSettingsType>>;
}

const GlobalSettings: React.FC<GlobalSettingsProps> = ({
  globalSettings,
  setGlobalSettings,
}) => {
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type, checked } = e.target;
    setGlobalSettings((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSaveSettings = () => {
    alert("Mock: Settings Saved! (Check console for current settings)");
    // console.log('Current Global Settings:', globalSettings);
  };

  return (
    <Card>
      <div className="p-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Global Settings
        </h2>
        <div className="space-y-6">
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <label
              htmlFor="maintenanceMode"
              className="text-gray-700 font-medium">
              Maintenance Mode:
            </label>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                id="maintenanceMode"
                className="sr-only peer"
                //  checked={globalSettings.maintenanceMode}
                //  onChange={e => setGlobalSettings({...globalSettings, maintenanceMode: e.target.checked})}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-gray-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <label
              htmlFor="newRegistrations"
              className="text-gray-700 font-medium">
              Allow New Registrations:
            </label>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                id="newRegistrations"
                className="sr-only peer"
                // checked={globalSettings.newRegistrations}
                // onChange={e => setGlobalSettings({...globalSettings, newRegistrations: e.target.checked})}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-gray-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          <div className="p-4 border rounded-lg">
            <label
              htmlFor="defaultLanguage"
              className="block text-gray-700 font-medium mb-1">
              Default Language:
            </label>
            <select
              id="defaultLanguage"
              // value={globalSettings.defaultLanguage}
              // onChange={e => setGlobalSettings({...globalSettings, defaultLanguage: e.target.value})}
              className="w-full p-2 border border-gray-300 rounded-md shadow-sm">
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
            </select>
          </div>
          <div className="p-4 border rounded-lg">
            <label
              htmlFor="apiRateLimit"
              className="block text-gray-700 font-medium mb-1">
              API Rate Limit (per minute):
            </label>
            <input
              type="text"
              id="apiRateLimit"
              // value={globalSettings.apiRateLimit}
              //  onChange={e => setGlobalSettings({...globalSettings, apiRateLimit: e.target.value})}
              className="w-full p-2 border border-gray-300 rounded-md shadow-sm"
            />
          </div>
          <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md">
            Save Settings
          </button>
        </div>
      </div>
    </Card>
  );
};

export default GlobalSettings;
