"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import "./Navbar.css";
import Login from "@/components/Credentials/Login/Login";

// main agency navbar
const Navbar = () => {
	// console.log("rendering agency top navigation bar")
	const pathname = usePathname();
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

	const navLinks = [
		{ href: "/", label: "Home", exact: true, variant: "blue" },
		{ href: "/services", label: "Services", exact: false, variant: "blue" },
		{ href: "/software", label: "Software", exact: false, variant: "cyan" },
		{ href: "/portfolio", label: "Portfolio", exact: false, variant: "portfolio" },
		{ href: "/blogs", label: "Blogs", exact: false, variant: "blue" },
	];

	return (
		<div className="navbar-bg-gradient px-3 sm:px-4 md:px-8 py-3 border-b border-slate-800/80 text-white backdrop-blur-xl bg-slate-950/90 shadow-lg shadow-black/30 relative">
			<div className="flex justify-between items-center gap-2">
				<Link
					href="/"
					onClick={() => setIsMobileMenuOpen(false)}
					className="flex items-center gap-2 group shrink-0"
				>
					{/* devaioz logo commented out pending domain purchase */}
					{/* <img src="/img/devaioz_tlogo.png" alt="devaioz logo" className="h-8 w-auto object-contain" /> */}
					<div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-900/90 border border-cyan-500/30 group-hover:border-cyan-400 transition-all shadow-[0_0_15px_rgba(6,182,212,0.15)]">
						<span className="text-sm sm:text-lg font-black tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-teal-300 via-cyan-200 to-white">
							PROVASH
						</span>
						<span className="text-[10px] sm:text-[11px] font-extrabold px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/40">
							DEV
						</span>
					</div>
				</Link>

				{/* desktop navigation links */}
				<div className="hidden md:flex items-center gap-2 lg:gap-3">
					{navLinks.map((item) => {
						const isActive = item.exact
							? pathname === item.href
							: pathname.startsWith(item.href);

						if (item.variant === "portfolio") {
							return (
								<Link
									key={item.href}
									href={item.href}
									className="text-sm font-bold px-4 py-1.5 rounded-full text-cyan-300 hover:text-white transition-all bg-slate-900 hover:bg-cyan-600/40 border border-cyan-500/50 hover:border-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.25)]"
								>
									{item.label}
								</Link>
							);
						}

						const activeColors =
							item.variant === "cyan"
								? "text-white bg-cyan-600/30 border-cyan-500 shadow-[0_0_12px_rgba(6,182,212,0.35)]"
								: "text-white bg-blue-600/30 border-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.35)]";

						const idleColors =
							item.variant === "cyan"
								? "text-slate-300 hover:text-white bg-slate-950/70 hover:bg-cyan-600/30 border-slate-800 hover:border-cyan-500"
								: "text-slate-300 hover:text-white bg-slate-950/70 hover:bg-blue-600/30 border-slate-800 hover:border-blue-500";

						return (
							<Link
								key={item.href}
								href={item.href}
								className={`text-sm font-semibold px-4 py-1.5 rounded-full transition-all border ${
									isActive ? activeColors : idleColors
								}`}
							>
								{item.label}
							</Link>
						);
					})}
					{/* about and contact links commented out */}
				</div>

				{/* right actions and mobile menu toggle */}
				<div className="flex items-center gap-2">
					<Login />
					<button
						type="button"
						onClick={() => setIsMobileMenuOpen((prev) => !prev)}
						className="md:hidden p-2 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/50 text-slate-200 hover:text-cyan-300 transition-colors cursor-pointer"
						aria-label="toggle navigation menu"
						aria-expanded={isMobileMenuOpen}
					>
						{isMobileMenuOpen ? (
							<X className="w-5 h-5" />
						) : (
							<Menu className="w-5 h-5" />
						)}
					</button>
				</div>
			</div>

			{/* mobile navigation dropdown aligned to right with fit-content pills */}
			{isMobileMenuOpen && (
				<div className="md:hidden absolute right-3 sm:right-4 top-full mt-2 p-2.5 rounded-2xl bg-slate-950/95 border border-slate-800/90 shadow-2xl shadow-black/60 backdrop-blur-xl flex flex-col items-end gap-2 z-50">
					{navLinks.map((item) => {
						const isActive = item.exact
							? pathname === item.href
							: pathname.startsWith(item.href);

						return (
							<Link
								key={item.href}
								href={item.href}
								onClick={() => setIsMobileMenuOpen(false)}
								className={`w-fit px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all border whitespace-nowrap ${
									item.variant === "portfolio"
										? "text-cyan-300 bg-slate-900 border-cyan-500/40"
										: isActive
											? "text-white bg-blue-600/30 border-blue-500"
											: "text-slate-300 hover:text-white bg-slate-900/70 border-slate-800/80"
								}`}
							>
								{item.label}
							</Link>
						);
					})}
				</div>
			)}
		</div>
	);
};

export default Navbar;
