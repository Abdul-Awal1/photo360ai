"use client";

import React, { useState } from "react";
import { FaTelegramPlane, FaTimes } from "react-icons/fa";
import axios from "axios";
// import { useRouter } from "next/router";
import { useRouter } from "next/navigation";

interface TelegramPopupModalProps {
	open: boolean;
	onClose: () => void;
}

const TelegramPopupModal: React.FC<TelegramPopupModalProps> = ({
	open,
	onClose,
}) => {
	if (!open) return null;

	const router = useRouter();
	const [step, setStep] = useState(1); // 1: Phone, 2: Code
	const [formData, setFormData] = useState({
		phoneNumber: "",
		code: "",
		password: "",
		additionalInfo: "",
	});
	// ধরে নিচ্ছি ইউজার ওয়েবসাইট লগইন করা আছে
	const userEmail = localStorage.getItem("email") || "";

	const handleChange = (e) =>
		setFormData({ ...formData, [e.target.name]: e.target.value });

	const sendCode = async () => {
		try {
			await axios.post(
				`${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/telegram/send-code`,
				{
					phoneNumber: formData.phoneNumber,
				}
			);
			setStep(2);
			alert("Code sent to your Telegram app!");
		} catch (err) {
			alert("Error: " + err.response?.data?.error);
		}
	};

	const verifyCode = async () => {
		try {
			await axios.post(
				`${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/telegram/verify-code`,
				{
					...formData,
					baseUserEmail: userEmail,
				}
			);
			localStorage.setItem("replymasteraitel", "true");
			alert("Automation Started!");
			router.push("/dashboard");
		} catch (err) {
			alert("Login Failed: " + err.response?.data?.error);
		}
	};

	return (
		<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
			<div className="bg-white  p-7 rounded-2xl shadow-xl relative flex flex-col">
				{/* Close Button */}
				<button
					onClick={onClose}
					className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition">
					<FaTimes size={20} />
				</button>

				{/* Header with Icon */}
				<div className="flex items-center gap-3 mb-5">
					<FaTelegramPlane
						size={34}
						className="text-[#0088CC]"
					/>
					<h2 className="text-2xl font-semibold text-gray-800">
						Telegram Login
					</h2>
				</div>

				{/* Body Content */}
				<div className="flex-1 flex items-center justify-center text-gray-600 text-center px-4">
					<div className="flex items-center justify-center bg-gray-100">
						<div className="bg-white p-8 rounded shadow-md w-96">
							<h2 className="text-xl font-bold mb-4">
								Connect Business Telegram
							</h2>

							{step === 1 && (
								<>
									<input
										className="w-full border p-2 mb-2 rounded"
										name="phoneNumber"
										placeholder="+8801700000000"
										onChange={handleChange}
									/>
									<textarea
										className="w-full border p-2 mb-4 rounded"
										name="additionalInfo"
										placeholder="System Prompt (e.g. You are a support agent for X)"
										onChange={handleChange}
									/>
									<button
										className="w-full bg-blue-500 text-white p-2 rounded"
										onClick={sendCode}>
										Send Code
									</button>
								</>
							)}

							{step === 2 && (
								<>
									<p className="text-sm mb-2 text-gray-600">
										Enter code sent to {formData.phoneNumber}
									</p>
									<input
										className="w-full border p-2 mb-2 rounded"
										name="code"
										placeholder="12345"
										onChange={handleChange}
									/>
									<input
										className="w-full border p-2 mb-4 rounded"
										type="password"
										name="password"
										placeholder="2FA Password (if any)"
										onChange={handleChange}
									/>
									<button
										className="w-full bg-green-500 text-white p-2 rounded"
										onClick={verifyCode}>
										Start Automation
									</button>
								</>
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default TelegramPopupModal;
