// src/components/admin/sections/PagesManagement.tsx
import SkeletonTable from "@/components/Dashboard/Loader/SkeletonTable";
import PostListComponent from "@/components/Dashboard/PageComponents/PostListComponent";
import Card from "@/components/SuperAdmin/ui/Card";
import React, { useEffect, useState, Dispatch, SetStateAction } from "react";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface Page {
  id: string;
  name: string;
  status: string;
  aiEnabled: boolean;
  negativeDetection: boolean;
  lastSync: string;
  isConnected: boolean;
}

interface PagesManagementProps {
  pages?: Page[];
  setIsPageSubscribed: Dispatch<SetStateAction<boolean>>;
  isLoading: boolean;
}

const PagesManagement: React.FC<PagesManagementProps> = ({
  pages,
  setIsPageSubscribed,
  isLoading,
}) => {
  const [selectedPage, setSelectedPage] = useState(null);
  const [pageIsConnect, setPageIsConnect] = useState(false);
  const [connectingPageId, setConnectingPageId] = useState(null);

  const handleClickConnectPage = async (page) => {
    setPageIsConnect(true);
    setConnectingPageId(page?.pageId);
    const fb_user_email = localStorage.getItem("fb_user_email");
    // console.log("page-------------------------------------", page);
    try {
      const res = await fetch(
        process.env.NEXT_PUBLIC_BACKEND_SERVER + "/api/fb/subscribe",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            pageId: page?.pageId,
            email: fb_user_email,
          }),
        }
      );

      const data = await res.json();
      if (data.success) {
        // console.log("page connected====", data);
        toast.success(`${page.name} connected successfully!`);
        setIsPageSubscribed(true);
        setPageIsConnect(false);
      } else {
        toast.error(data.message || `Failed to connect ${page.name}`);
      }
    } catch (error) {
      toast.error(`An error occurred while connecting ${page.name}`);
    } finally {
      setConnectingPageId(null);
    }
  };
  if (selectedPage) {
    return (
      <PostListComponent
        page={selectedPage}
        onBack={() => setSelectedPage(null)}
      />
    );
  }

  // useEffect(() => {
  //   if (pages) {
  //     setIsLoading(false);
  //   }
  // }, [pages]);

  return (
    <Card>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Pages Management
      </h2>
      {/* <button
        onClick={() => alert("Simulating Facebook authorization flow...")} // Using alert for simulation as per instructions, but would be a modal in real app
        className="mb-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-200 ease-in-out">
        Connect New Facebook Page
      </button> */}

      <div className="overflow-x-auto">
        {isLoading ? (
          <>
            <SkeletonTable />
          </>
        ) : (
          <>
            {pages?.length > 0 ? (
              <>
                {" "}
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
                        <td className="py-3 px-4 text-sm text-gray-800">
                          {page.isConnected ? (
                            <button
                              onClick={() => setSelectedPage(page)}
                              className="text-indigo-600 hover:underline font-semibold text-left"
                            >
                              {page.name}
                            </button>
                          ) : (
                            <div className="relative group cursor-not-allowed inline-block">
                              <span className="text-gray-500 font-semibold">
                                {page.name}
                              </span>
                              <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 hidden group-hover:block bg-slate-700 text-white text-xs rounded px-2 py-1 shadow-lg z-10 whitespace-nowrap">
                                Not Connected
                              </div>
                            </div>
                          )}
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-800">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              page.isConnected
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {page.isConnected ? "Activate" : "Not Activate"}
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
                            onClick={() => handleClickConnectPage(page)}
                            className="text-green-800 hover:text-green-900 flex "
                            disabled={
                              page.isConnected ||
                              connectingPageId === page.pageId
                            }
                          >
                            {connectingPageId === page.pageId ? (
                              <>
                                <svg
                                  className="animate-spin -ml-1 mr-2 h-5 w-5 text-green-800"
                                  xmlns="http://www.w3.org/2000/svg"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                >
                                  <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                  ></circle>
                                  <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                  ></path>
                                </svg>
                              </>
                            ) : (
                              <></>
                            )}
                            {page.isConnected
                              ? "Connected"
                              : connectingPageId === page.pageId
                              ? "Connecting... "
                              : "Connect"}{" "}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            ) : (
              <>
                <p className="text-gray-500 text-center pb-8 justify-center w-full">
                  No page found.
                </p>
              </>
            )}
          </>
        )}
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={true}
          closeOnClick
          pauseOnHover
          draggable
        />
      </div>
    </Card>
  );
};

export default PagesManagement;
