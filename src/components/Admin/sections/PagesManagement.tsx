// src/components/admin/sections/PagesManagement.tsx
import Card from "@/components/SuperAdmin/ui/Card";
import React from "react";

interface Page {
  id: string;
  name: string;
  status: string;
  aiEnabled: boolean;
  negativeDetection: boolean;
  lastSync: string;
  isConnected:boolean
}

interface PagesManagementProps {
  pages?: Page[];
  setPages?: React.Dispatch<React.SetStateAction<Page[]>>;
}

const PagesManagement: React.FC<PagesManagementProps> = ({
  pages,
  setPages,
}) => {
  const handleClickConnectPage = async (page) => {
    console.log("page-------------------------------------",page)
        const res = await fetch(
      "https://reply-mate-personal-backend.onrender.com/api/fb/subscribe",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
         body: JSON.stringify({
      pageId: page?.pageId,
    }),
      }
    );

    const data = await res.json();
    if (data.success) {
      console.log("page connected====", data);
 
    } else {
      alert("Failed to fetch pages.");
    }
  }
  return (
    <Card>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Pages Management
      </h2>
      <button
        onClick={() => alert("Simulating Facebook authorization flow...")} // Using alert for simulation as per instructions, but would be a modal in real app
        className="mb-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-200 ease-in-out"
      >
        Connect New Facebook Page
      </button>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
          <thead className="bg-gray-100 border-b border-gray-200">
            <tr>
              <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Page Name
              </th>
              <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Status
              </th>
              {/* <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                AI Auto-Replies
              </th> */}
              {/* <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Negative Detection
              </th> */}
              {/* <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Last Sync
              </th> */}
              <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {pages?.map((page) => (
              <tr
                key={page.id}
                className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50"
              >
                <td className="py-3 px-4 text-sm text-gray-800">{page.name}</td>
                <td className="py-3 px-4 text-sm text-gray-800">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      page.isConnected
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {page.isConnected}
                  </span>
                </td>
                {/* <td className="py-3 px-4">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={page.aiEnabled}
                      // onChange={() =>
                      //   setPages(
                      //     pages.map((p) =>
                      //       p.id === page.id
                      //         ? { ...p, aiEnabled: !p.aiEnabled }
                      //         : p
                      //     )
                      //   )
                      // }
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-gray-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </td> */}
                {/* <td className="py-3 px-4">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={page.negativeDetection}
                      // onChange={() =>
                      //   setPages(
                      //     pages.map((p) =>
                      //       p.id === page.id
                      //         ? {
                      //             ...p,
                      //             negativeDetection: !p.negativeDetection,
                      //           }
                      //         : p
                      //     )
                      //   )
                      // }
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-gray-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </td> */}
                {/* <td className="py-3 px-4 text-sm text-gray-800">
                  {page.lastSync}
                </td> */}
                <td className="py-3 px-4 text-sm">
                  {/* <button
                    onClick={() =>
                      alert(`Viewing activity log for ${page.name}`)
                    }
                    className="text-indigo-600 hover:text-indigo-900 mr-3"
                  >
                    Logs
                  </button> */}
                  {/* <button
                    onClick={() =>
                      alert(`Editing AI settings for ${page.name}`)
                    }
                    className="text-indigo-600 hover:text-indigo-900 mr-3"
                  >
                    Edit AI
                  </button> */}
                  <button
                    onClick={() => 
                     
                      handleClickConnectPage(page)}
                    className="text-green-800 hover:text-green-900"
                    disabled={page.isConnected}
                  >
                   {page.isConnected?"Connected":"Connect"} 
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default PagesManagement;
