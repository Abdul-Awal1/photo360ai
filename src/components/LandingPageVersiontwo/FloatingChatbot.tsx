"use client";
import axios from "axios";
import React, { useState, useEffect, useRef } from "react";
import { AiOutlineClose } from "react-icons/ai";
import { LuSend } from "react-icons/lu";

const FloatingChatbot = () => {
	const [isOpen, setIsOpen] = useState(false);
	const [showBubble, setShowBubble] = useState(false);
	const [showWelcome, setShowWelcome] = useState(true);
	const [sessionId, setSessionId] = useState(null);
	const [messages, setMessages] = useState([
		{
			sender: "bot",
			text: "Hi there! Have any questions about automating your replies? I can help!",
		},
	]);
	const [input, setInput] = useState("");
	const [sending, setSending] = useState(false); // for icon color animation

	const chatEndRef = useRef(null);

	// Create session when component loads
	useEffect(() => {
		const createSession = async () => {
			const res = await axios.get(
				`${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/landing-page-chatbot/new-session`
			);
			setSessionId(res.data.sessionId);
		};
		createSession();
	}, []);

	// show bubble after delay
	useEffect(() => {
		const timer = setTimeout(() => setShowBubble(true), 2000);
		return () => clearTimeout(timer);
	}, []);

	// auto-scroll to bottom when messages update
	useEffect(() => {
		if (chatEndRef.current) {
			chatEndRef.current.scrollIntoView({ behavior: "smooth" });
		}
	}, [messages]);

	const handleSend = (e) => {
		e.preventDefault();
		if (!input.trim()) return;

		// Start animation
		setSending(true);
		setTimeout(() => setSending(false), 400);

		// Add user's message
		const userMessage = { sender: "user", text: input.trim() };
		setMessages((prev) => [...prev, userMessage]);
		setInput("");

		// Add dummy bot reply after delay
		setTimeout(async () => {
			// const botReply = {
			// 	sender: "bot",
			// 	text: "That's an interesting question! Our AI is still learning 😊",
			// };
			// setMessages((prev) => [...prev, botReply]);
			try {
				const res = await axios.post(
					`${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/landing-page-chatbot/send-message/${sessionId}`,
					{
						messageText: input,
					}
				);
				const botReply = { sender: "bot", text: res.data.reply };
				setMessages((prev) => [...prev, botReply]);
			} catch (error) {
				console.error(error);
			}
		}, 1000);
	};

	return (
		<div className="fixed bottom-5 right-5 w-fit h-fit z-[9999] flex items-end gap-1 animate-float">
			{/* Welcome Bubble */}
			{showBubble && showWelcome && (
				<div className="bg-white shadow-lg px-4 py-2 rounded-lg border flex items-center space-x-2 text-gray-700 animate-fadeIn mb-10">
					<button
						onClick={() => setShowWelcome(false)}
						className="hover:text-black text-gray-600">
						<AiOutlineClose size={18} />
					</button>
					<p className="text-sm">
						Welcome to <strong>Reply Master AI</strong> Ask your query here.{" "}
						<span
							role="img"
							aria-label="wave">
							👋
						</span>
					</p>
				</div>
			)}

			{/* Floating Logo */}
			<button
				onClick={() => setIsOpen(!isOpen)}
				className="relative w-16 h-16 flex items-center justify-center text-white text-3xl shadow-none transition-all duration-300 bg-transparent">
				<img
					src="/favicon.svg"
					alt="Logo"
					className="w-16 h-16 object-contain hover:scale-110 transition-transform"
				/>
			</button>

			{/* Chat Window */}
			<div
				className={`absolute bottom-20 right-0 w-80 sm:w-96 h-[500px] flex flex-col bg-white rounded-xl shadow-2xl border transition-all duration-300 ${
					isOpen
						? "opacity-100 translate-y-0 pointer-events-auto"
						: "opacity-0 translate-y-5 pointer-events-none"
				}`}>
				{/* Header */}
				<div className="p-4 bg-gradient-to-r from-violet-600 to-pink-500 rounded-t-xl text-white flex justify-between items-center">
					<h3 className="font-bold text-lg">Reply Master AI</h3>
					<button
						onClick={() => setIsOpen(false)}
						className="text-white">
						<AiOutlineClose size={22} />
					</button>
				</div>

				{/* Chat Body */}
				<div className="flex-grow p-4 overflow-y-auto space-y-4">
					{messages.map((msg, index) => (
						<div
							key={index}
							className={`whitespace-pre-wrap rounded-2xl p-3 max-w-[80%] ${
								msg.sender === "user"
									? "bg-violet-100 text-gray-900 self-end ml-auto"
									: "bg-gray-200 text-gray-800"
							}`}>
							<pre className="whitespace-pre-wrap leading-relaxed">
								{msg.text}
							</pre>
						</div>
					))}
					<div ref={chatEndRef} /> {/* Auto-scroll target */}
				</div>

				{/* Input Section */}
				<div className="p-4 border-t">
					<form
						onSubmit={handleSend}
						className="flex items-center space-x-2">
						<input
							type="text"
							value={input}
							onChange={(e) => setInput(e.target.value)}
							className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 outline-none"
							placeholder="Type your message..."
						/>
						<button
							type="submit"
							className={`p-3 rounded-lg bg-gradient-to-r from-violet-600 to-pink-500 text-white transition-all transform hover:scale-110 ${
								sending ? "opacity-70 scale-90" : "hover:opacity-90"
							}`}>
							<LuSend
								size={22}
								className={`transition-colors duration-300 ${
									sending ? "text-pink-200" : "text-white hover:text-gray-100"
								}`}
							/>
						</button>
					</form>
				</div>
			</div>
		</div>
	);
};

export default FloatingChatbot;
