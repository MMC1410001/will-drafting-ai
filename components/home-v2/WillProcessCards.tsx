"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FileText, Users, CheckCircle, Shield, Heart, ChevronRight } from "lucide-react";

const steps = [
	{
		icon: FileText,
		title: "Catalog Your Assets",
		description:
			"Begin by listing everything you own like savings, property, gold, mutual funds, or even crypto. Every asset you’ve built counts, and this step sets the foundation for your legacy.",
		// emotional: "Everything you have built.",
	},
	{
		icon: Users,
		title: "Assign Key Roles",
		description:
			"Choose people you trust to act as executors, guardians, and beneficiaries in your Will. They’ll ensure your wishes are honoured and your plan stays on course, especially when it comes to caring for minors",
		// emotional: "Your family, your decision.",
	},
	{
		icon: CheckCircle,
		title: "Decide Your Beneficiaries",
		description:
			"Next, choose who receives what! Designate spouse, children, parents, or charities by your choice. Without a will, the law decides, potentially against your wishes, so make your intentions clear.",
		// emotional: "Trust in the right hands.",
	},
	{
		icon: Shield,
		title: "Secure and Review",
		description:
			"Download, print, and register your will (optional but recommended). Store it safely and review it regularly to adapt to life’s changes—peace of mind starts here.",
		// emotional: "Protected, always accessible.",
	},
	{
		icon: Heart,
		title: "Peace of Mind for Generations",
		description:
			"A Will protects your loved ones, prevents disputes, and preserves family harmony for years to come.",
		// emotional: "Love that lasts forever.",
	},
];

export default function WillProcessCards() {
	const sectionRef = useRef<HTMLDivElement>(null);
	const [scrollProgress, setScrollProgress] = useState(0);
	const [activeSteps, setActiveSteps] = useState<number[]>([]);
	const [isMobile, setIsMobile] = useState(false);
	const [maxActiveStep, setMaxActiveStep] = useState(-1);

	// Detect mobile device
	useEffect(() => {
		const checkMobile = () => {
			setIsMobile(window.innerWidth < 768);
		};

		checkMobile();
		window.addEventListener("resize", checkMobile);
		return () => window.removeEventListener("resize", checkMobile);
	}, []);

	// ✅ Smooth scroll progress logic (for line)
	useEffect(() => {
		const handleScroll = () => {
			if (!sectionRef.current) return;
			const rect = sectionRef.current.getBoundingClientRect();
			const windowHeight = window.innerHeight;
			const sectionTop = rect.top;
			const sectionHeight = rect.height;

			if (sectionTop < windowHeight && sectionTop + sectionHeight > 0) {
				const visibleHeight = Math.min(
					windowHeight - sectionTop,
					sectionHeight
				);
				const progress = Math.min(
					Math.max(visibleHeight / (sectionHeight * 0.6), 0),
					1
				);
				setScrollProgress(progress);
			}
		};

		window.addEventListener("scroll", handleScroll);
		handleScroll();
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	// ✅ Intersection Observer for consistent activation (mobile-optimized)
	useEffect(() => {
		const stepElements = sectionRef.current?.querySelectorAll(".step-item");
		if (!stepElements) return;

		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					const index = Number(entry.target.getAttribute("data-index"));
					if (entry.isIntersecting) {
						setActiveSteps((prev) => {
							// Add current step and keep all previous steps active
							const newActiveSteps = [...prev];
							for (let i = 0; i <= index; i++) {
								if (!newActiveSteps.includes(i)) {
									newActiveSteps.push(i);
								}
							}
							return newActiveSteps.sort((a, b) => a - b);
						});

						// Track the maximum step reached
						setMaxActiveStep((prev) => Math.max(prev, index));
					}
					// Don't remove steps when they go out of view - keep them active once triggered
				});
			},
			{
				root: null,
				threshold: isMobile ? 0.05 : 0.15, // Even lower threshold for better mobile experience
				rootMargin: isMobile ? "0px 0px 0px 0px" : "0px 0px -5% 0px", // No negative margin on mobile
			}
		);

		stepElements.forEach((el) => observer.observe(el));
		return () => observer.disconnect();
	}, [isMobile]);

	const handleReadinessClick = () => {
		document.getElementById("readiness")?.scrollIntoView({ behavior: "smooth" });
	};

	return (
		<section
			ref={sectionRef}
			id="will-process"
			className="w-full py-20 md:py-24 bg-white"
		>
			<div className="max-w-[1200px] mx-auto px-6">
				{/* Header */}
				<div className="text-center mb-16">
					<h2 className="text-h2 font-serif font-semibold mb-4 text-[#0E2A47]">
						Essentials for Drafting your Will.
					</h2>
				</div>

				{/* Desktop View */}
				<div className="hidden lg:block relative mb-10">
					{/* Minimal directional arrows between steps (no line) */}
					{[20, 40, 60, 80].map((leftPct, i) => (
						<motion.div
							key={i}
							className="absolute top-[80px] -translate-y-1/2 pointer-events-none"
							style={{ left: `${leftPct}%`, willChange: "transform, opacity" }}
							initial={{ opacity: 0, x: -6, scale: 0.9 }}
							animate={{
								opacity:
									scrollProgress >= (i + 1) / 5 || activeSteps.includes(i)
										? 0.9
										: 0.3,
								x:
									scrollProgress >= (i + 1) / 5 || activeSteps.includes(i)
										? 0
										: -4,
								scale:
									scrollProgress >= (i + 1) / 5 || activeSteps.includes(i)
										? 1
										: 0.95,
							}}
							transition={{ duration: 0.35, ease: "easeOut" }}
						>
							<ChevronRight size={18} className="text-[#2B4B70]" />
						</motion.div>
					))}

					{/* Steps */}
					<div className="grid grid-cols-5 gap-4 relative items-start">
						{steps.map((step, index) => {
							const Icon = step.icon;
							const isActive =
								scrollProgress >= (index + 1) / steps.length ||
								activeSteps.includes(index);

							return (
								<div key={index} className="relative flex flex-col items-center">
									{/* Number chip */}
									<motion.div
										className={`mb-3 px-3 py-1 rounded-full text-xs font-medium tracking-wide border ${
											isActive
												? "bg-[#0E2A47] text-white border-[#0E2A47] shadow-sm"
												: "bg-white text-[#0E2A47] border-gray-200"
										}`}
										initial={{ opacity: 0, y: 8 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ delay: index * 0.05 }}
									>
										Step {index + 1}
									</motion.div>
									<motion.div
										data-index={index}
										className="step-item flex flex-col items-center text-center"
										style={{ willChange: "transform, opacity" }}
										initial={{ opacity: 0.4, y: 40 }}
										animate={{
											opacity: isActive ? 1 : 0.5,
											y: isActive ? 0 : 40,
										}}
										transition={{
											duration: isMobile ? 0.3 : 0.5,
											delay: isMobile ? index * 0.05 : index * 0.1,
										}}
									>
										{/* Icon section */}
										<motion.div
											className={`relative w-[120px] h-[120px] rounded-full flex items-center justify-center mb-6 transition-all duration-500 ${
												isActive ? "scale-110" : "scale-100"
											}`}
											style={{ willChange: "transform" }}
											animate={{
												scale: isActive ? 1.15 : 1,
												rotate: isMobile ? 0 : isActive ? 360 : 0, // Disable rotation on mobile for performance
											}}
											transition={{
												type: isMobile ? "tween" : "spring",
												stiffness: isMobile ? undefined : 120,
												damping: isMobile ? undefined : 12,
												duration: isMobile ? 0.3 : undefined,
												ease: isMobile ? "easeOut" : undefined,
											}}
										>
											{/* Glow ring */}
											<div
												className={`absolute inset-0 rounded-full ${
													isActive
														? "bg-gradient-to-br from-[#0E2A47] via-[#2B4B70] to-[#5B86AE] opacity-100"
														: "bg-gray-200 opacity-70"
												}`}
											/>
											<div className="absolute inset-[6px] rounded-full bg-white shadow-[inset_0_1px_2px_rgba(0,0,0,0.06)]" />
											<Icon
												size={40}
												className={`${
													isActive ? "text-[#0E2A47]" : "text-[#5B6673]"
												} relative z-10`}
												strokeWidth={1.5}
											/>
										</motion.div>

										{/* Title - Fixed height */}
										<h3 className="text-h4 font-serif font-semibold mb-3 text-[#0E2A47] h-[60px] flex items-center justify-center">
											{step.title}
										</h3>
										
										{/* Description - Fixed position */}
										<p className="text-[#5B6673] text-sm leading-relaxed">
											{step.description}
										</p>
									</motion.div>
								</div>
							);
						})}
					</div>
				</div>

				{/* Mobile View (Vertical Timeline) */}
				<div className="block lg:hidden space-y-12 relative mb-16">
					{/* Vertical Line */}
					<div className="absolute left-6 top-0 bottom-0 w-[2px] bg-gray-200" />

					{steps.map((step, index) => {
						const Icon = step.icon;
						const isActive = activeSteps.includes(index) || index <= maxActiveStep;

						return (
							<motion.div
								key={index}
								data-index={index}
								className="step-item relative pl-14"
								style={{ willChange: "transform, opacity" }}
								initial={{ opacity: 0, y: 20 }}
								animate={{
									opacity: isActive ? 1 : 0.6,
									y: isActive ? 0 : 20,
								}}
								transition={{
									duration: 0.5,
									delay: index * 0.1,
									ease: "easeOut",
								}}
							>
								<div
									className={`mb-2 inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium border ${
										isActive
											? "bg-[#0E2A47] text-white border-[#0E2A47]"
											: "bg-white text-[#0E2A47] border-gray-200"
									}`}
								>
									Step {index + 1}
								</div>
								{/* Connector Dot with Icon */}
								<div
									className={`absolute left-[18px] top-1 w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
										isActive
											? "bg-[#0E2A47] border-[#0E2A47] scale-110"
											: "bg-white border-gray-300 scale-100"
									}`}
									style={{ willChange: "transform" }}
								>
									<Icon
										size={16}
										className={isActive ? "text-white" : "text-gray-400"}
									/>
								</div>

								{/* Step Text */}
								<h3 className="text-lg font-serif mb-2 text-[#0E2A47]">
									{step.title}
								</h3>
								<p className="text-[#5B6673] font-sans text-sm mb-2 leading-relaxed">
									{step.description}
								</p>
								{/* <p className="text-[#0E2A47] text-sm italic font-medium">
                  {step.emotional}
                </p> */}
							</motion.div>
						);
					})}
				</div>

				{/* CTA */}
				<div className="text-center">
					<p className="text-xl md:text-2xl text-[#0E2A47] font-serif mb-6">
						You're already halfway to creating your Will.
					</p>
					<Button
						size="lg"
						onClick={handleReadinessClick}
						className="bg-[#23323B] text-white hover:bg-[#2E3D46] text-base px-8 transition-all duration-200"
					>
						Speak to a legal expert
					</Button>
				</div>
			</div>
		</section>
	);
}
