// src/components/admin/sections/PagesManagement.tsx
import PostListComponent from "@/components/Dashboard/PageComponents/PostListComponent";
import Card from "@/components/SuperAdmin/ui/Card";
import React, { useState } from "react";

interface Page {
  id: string;
  name: string;
  status: string;
  aiEnabled: boolean;
  negativeDetection: boolean;
  lastSync: string;
  isConnected: boolean;
}

// interface PagesManagementProps {
//   pages?: Page[];
//   setPages?: React.Dispatch<React.SetStateAction<Page[]>>;
// }

// const PagesManagement: React.FC<PagesManagementProps> = ({
//   pages,
//   setPages,
// }) => {

const PagesManagement: React.FC = () => {
  const [selectedPage, setSelectedPage] = useState(null);
  // Mock data for demonstration purposes
  const [pages, setPages] = useState([
    { id: 'page1', name: 'My Brand - Official', status: 'Active', aiEnabled: true, negativeDetection: true, lastSync: 'Just now' },
    { id: 'page2', name: 'Product Showcase', status: 'Active', aiEnabled: false, negativeDetection: true, lastSync: '1 hour ago' },
  ]);

  const [posts, setPosts] = useState([
    { id: 'post1', pageId: 'page1', content: 'Exciting news! Our new summer collection just dropped. Check it out! ☀️ This collection features vibrant colors and lightweight fabrics perfect for the season. Available online and in stores now!', likes: 120, comments: 45, aiEnabled: true },
    { id: 'post2', pageId: 'page1', content: 'Thank you for being amazing customers. We are offering a 20% discount this weekend. #customerlove Use code SUMMER20 at checkout.', likes: 350, comments: 88, aiEnabled: true },
    { id: 'post3', pageId: 'page2', content: 'Our product is designed for durability and style. Learn more on our website. It comes with a 5-year warranty.', likes: 50, comments: 12, aiEnabled: false },
    { id: 'post4', pageId: 'page1', content: 'A behind-the-scenes look at how our products are made. We believe in quality and ethical sourcing. #craftsmanship', likes: 215, comments: 63, aiEnabled: false },
    
  ]);
    const [comments, setComments] = useState([
    { id: 'c1', postId: 'post1', author: 'Jane Doe', text: 'Love this!', timestamp: '2025-06-16T10:10:00Z' },
    { id: 'c2', postId: 'post1', author: 'John Smith', text: 'When will the blue one be back in stock?', timestamp: '2025-06-16T10:12:00Z', aiSuggestedReply: 'The blue variant should be back in stock next week! We\'ll keep you updated.' },
    { id: 'c3', postId: 'post2', author: 'Peter Jones', text: 'Great deal!', timestamp: '2025-06-16T09:00:00Z' },
    { id: 'c4', postId: 'post1', text: 'This product is terrible and a rip-off!', author: 'Negative Nancy', timestamp: '2025-06-16T04:00:00Z', isFlagged: true },
    { id: 'c5', postId: 'post2', author: 'Happy Customer', text: 'Just used my discount code, thanks!', timestamp: '2025-06-16T08:00:00Z'},
  ]);

  const handleClickConnectPage = async (page) => {
    console.log("page-------------------------------------", page);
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
  };
   if (selectedPage) {
      return <PostListComponent page={selectedPage} onBack={() => setSelectedPage(null)} posts={posts} setPosts={setPosts} comments={comments} />;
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
                <td className="py-3 px-4 text-sm text-gray-800"> <button onClick={() => setSelectedPage(page)} className="text-indigo-600 hover:underline font-semibold text-left">
               {page.name} 
                    </button></td>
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
                    onClick={() => handleClickConnectPage(page)}
                    className="text-green-800 hover:text-green-900"
                    disabled={page.isConnected}
                  >
                    {page.isConnected ? "Connected" : "Connect"}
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
