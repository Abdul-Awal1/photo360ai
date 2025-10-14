"use client";

import React from "react";

interface WhatsAppAccountListProps {
	accounts: any[];
	onSelect: (id: string) => void;
}

const WhatsAppAccountList: React.FC<WhatsAppAccountListProps> = ({
	accounts,
	onSelect,
}) => {
	return (
		<div className="p-6 bg-white rounded-lg shadow-md">
			<h2 className="text-2xl font-bold text-gray-800 mb-6">
				WhatsApp Automation: Select an Account
			</h2>

			<div className="space-y-4">
				{accounts.length > 0 &&
					accounts.map((acc) => (
						<div
							key={acc._id}
							onClick={() => onSelect(acc?._id)}
							className="bg-gray-50 p-5 rounded-lg shadow-md border border-gray-200 cursor-pointer hover:shadow-lg hover:border-green-500 transition-all flex items-center justify-between">
							<h4 className="text-lg font-bold text-gray-800">
								{acc?.displayPhoneNumber}
								{acc?.verifiedName ? ` (${acc?.verifiedName})` : ""}
								{acc?.pageName ? ` - ${acc?.pageName}` : ""}
							</h4>

							<p
								className={`font-semibold ${
									acc.status === "connected" ? "text-green-600" : "text-red-600"
								}`}>
								{acc?.status === "connected" ? "Connected" : "Not Connected"}
							</p>
						</div>
					))}
			</div>
		</div>
	);
};

export default WhatsAppAccountList;
