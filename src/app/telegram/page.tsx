"use client";
import React, { useEffect, useState, Suspense } from "react";
import { Metadata } from "next";
import ReciveDataFromDiscord from "@/components/Discord/ReciveDataFromDiscord";
import Telegram from "@/components/Telegram/Telegram";

const Page: React.FC = () => {
	return (
		<>
			<Suspense fallback={<div>Loading contact form...</div>}>
				<Telegram />
			</Suspense>
		</>
	);
};

export default Page;
