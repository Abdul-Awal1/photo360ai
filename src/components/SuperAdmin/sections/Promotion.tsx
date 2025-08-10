"use client";
import ContactTableSkeleton from "@/components/Dashboard/Loader/ContactTableSkeleton";
import React, { useEffect, useState } from "react";

interface ContactMessage {
  id: string;
  email: string;
}

// const initialContacts: ContactMessage[] = [
//   { id: "1", email: "johndoe@example.com" },
//   { id: "2", email: "janedoe@example.com" },
// ];

const Promotion: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [contacts, setContacts] = useState<ContactMessage[]>([]);
  useEffect(() => {
    // const fb_user_email = localStorage.getItem("fb_user_email") || "";
    // const fb_user_email = "das014803@gmail.com";

    // if (fb_user_email) {
    //   getDashboardData(fb_user_email);
    // }
    getSuperAdminPromotionalEmail();
  }, []);
  const getSuperAdminPromotionalEmail = async () => {
    // console.log("reload1", "test1");
    fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/promotion/get-all-promotional-emails`,
      {
        method: "POST",
        credentials: "include", // correct placement
        headers: {
          "Content-Type": "application/json",
        },
        // body: JSON.stringify({ email: email }), // body must be a JSON string
      }
    )
      .then((response) => {
        console.log("reload", response);
        return response.json();
      })
      .then((data) => {
        if (data.status === 410) {
          localStorage.clear();
          window.location.replace("auth/superadmin/signin");
        } else {
          setIsLoading(false);
          console.log("reload", data.data);
          setContacts(data.data);
        }
      })
      .catch((error) => {
        setIsLoading(false);
        // console.error("Error:", error);
      });
  };
  return (
    <main className="flex justify-center items-start">
      <div className="w-full max-w-8xl bg-white rounded-lg shadow-2xl p-8 border border-gray-100 animate-fadeIn">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-black tracking-tight">
            Promotional Email List
          </h1>
          <p className="text-gray-500 mt-2 text-sm">
            View the list of emails collected for our latest promotions.
          </p>
        </header>

        <div className="overflow-hidden rounded-lg border border-gray-200 shadow-sm">
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-3 text-left text-sm ffont-medium text-gray-600 uppercase tracking-wider">
                  Email Address
                </th>
              </tr>
            </thead>
            {isLoading ? (
              <>
                <ContactTableSkeleton />
              </>
            ) : (
              <>
                {" "}
                <tbody className="bg-white divide-y divide-gray-100">
                  {contacts.map((contact) => (
                    <tr
                      key={contact._id}
                      className="hover:bg-blue-50 transition-all duration-200"
                    >
                      <td className="px-4 py-3 text-sm text-gray-700 font-medium">
                        {contact.email}
                      </td>
                    </tr>
                  ))}
                  {contacts.length === 0 && (
                    <tr>
                      <td className="px-6 py-4 text-sm text-gray-400 italic">
                        No emails available.
                      </td>
                    </tr>
                  )}
                </tbody>
              </>
            )}
          </table>
        </div>

        <footer className="mt-6 text-center">
          <p className="text-xs text-gray-400">
            This data is used for promotional communication only.
          </p>
        </footer>
      </div>
    </main>
  );
};

export default Promotion;
