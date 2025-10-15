"use client";

import React, { useEffect, useState } from "react";
import WhatsAppAccountList from "./WhatsAppAccountList";
import WhatsAppChatView from "./WhatsAppChatView";
import { toast } from "react-toastify";
import WhatsAppAccountSkeleton from "../Dashboard/Loader/WhatsAppAccountSkeleton";

const WhatsappAutomation: React.FC = () => {
  const [selectedAccountId, setSelectedAccountId] = useState<string | null>(
    null
  );
  const [loadingNumbers, setLoadingNumbers] = useState(false);
  const [whatsAppNumbers, setWhatsAppNumbers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // const whatsappAccounts = [
  // 	{ id: "wa1", number: "+1 (555) 123-4567", status: "Connected" },

  // 	{ id: "wa2", number: "+44 20 7946 0958", status: "Not Connected" },
  // ];

  const selectedAccount = whatsAppNumbers.find(
    (a) => a?._id === selectedAccountId
  );

  useEffect(() => {
    const email = localStorage.getItem("email") || "";
    if (!email) return; // owner email
    fetchWhatsAppNumbers(email);
  }, []);

  const fetchWhatsAppNumbers = async (userEmail: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(
        process.env.NEXT_PUBLIC_BACKEND_SERVER +
          `/api/v1/whatsapp/numbers?owner=${userEmail}`,
        {
          method: "GET",
          credentials: "include",
        }
      );
      const data = await res.json();
      if (res.ok) {
        setWhatsAppNumbers(data.numbers || []);
        setIsLoading(false);
      } else {
        toast.error(data.message || "Failed to load WhatsApp numbers.");
      }
    } catch (err) {
      toast.error("Error fetching WhatsApp numbers.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {isLoading ? (
        <>
          <WhatsAppAccountSkeleton />
        </>
      ) : (
        <>
          {" "}
          <div>
            {!selectedAccountId ? (
              <WhatsAppAccountList
                accounts={whatsAppNumbers}
                onSelect={(id) => setSelectedAccountId(id)}
              />
            ) : (
              <WhatsAppChatView
                account={selectedAccount}
                onBack={() => setSelectedAccountId(null)}
              />
            )}
          </div>
        </>
      )}
    </>
  );
};

export default WhatsappAutomation;
