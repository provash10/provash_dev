"use client";

import React from "react";
import {
	Code2,
	Cpu,
	Database,
	Layers,
	Server,
	ShieldCheck,
	Sparkles,
	Zap,
	Terminal,
	Activity,
} from "lucide-react";

// tech architecture hub visual component replacing hero image
export default function TechArchitectureHub() {
	// console.log("rendering tech architecture hub visual")

	return (
		<div className="relative w-full max-w-[330px] sm:max-w-[440px] lg:max-w-[500px] min-h-[340px] sm:min-h-[440px] aspect-square flex items-center justify-center select-none overflow-hidden sm:overflow-visible">
			{/* background ambient neon glow */}
			<div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/25 via-blue-600/20 to-purple-500/15 rounded-full blur-[90px] scale-95 pointer-events-none" />

			{/* outer rotating orbital ring shifted slightly up */}
			<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -mt-4 sm:-mt-5 w-[260px] sm:w-[370px] lg:w-[410px] h-[260px] sm:h-[370px] lg:h-[410px] rounded-full border border-cyan-500/20 border-dashed animate-[spin_60s_linear_infinite] pointer-events-none" />

			{/* middle secondary glowing orbit touching box corners shifted up */}
			<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -mt-4 sm:-mt-5 w-[210px] sm:w-[290px] lg:w-[320px] h-[210px] sm:h-[290px] lg:h-[320px] rounded-full border border-blue-500/35 shadow-[0_0_20px_rgba(6,182,212,0.2)] pointer-events-none" />

			{/* central platform pedestal shifted up */}
			<div className="relative z-10 -top-4 sm:-top-6 w-40 h-40 sm:w-52 sm:h-52 lg:w-60 lg:h-60 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0c214d]/90 via-[#071530]/95 to-[#040a17] border border-cyan-400/40 shadow-[0_0_50px_rgba(6,182,212,0.35)] p-3 sm:p-5 flex flex-col items-center justify-center text-center space-y-2 sm:space-y-3 backdrop-blur-2xl">
				{/* glowing core icon */}
				<div className="relative w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-[0_0_25px_rgba(6,182,212,0.8)]">
					<Cpu className="w-5 h-5 sm:w-7 sm:h-7 text-white animate-pulse" />
					<div className="absolute -inset-1 rounded-2xl bg-cyan-400/30 blur-sm pointer-events-none" />
				</div>

				<div>
					<span className="text-[9px] sm:text-[10px] font-extrabold text-cyan-400 uppercase tracking-widest block">
						Core Architecture
					</span>
					<h3 className="text-xs sm:text-base font-black text-white tracking-wide">
						Full-Stack Web Engine
					</h3>
					<p className="text-[9px] sm:text-[10px] text-slate-400 mt-0.5">
						Next.js • React • Node • SQL
					</p>
				</div>

				{/* live status pill */}
				<div className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-[9px] sm:text-[10px] font-bold text-cyan-300 shadow-inner">
					<span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
					<span>Production Verified</span>
				</div>
			</div>

			{/* top left orbital badge touching box: nextjs */}
			<div className="absolute top-10 sm:top-16 lg:top-[72px] left-0 sm:left-2 lg:left-4 z-20 w-[142px] sm:w-[205px] lg:w-[225px] py-1 sm:py-1.5 px-2 sm:px-3 rounded-xl sm:rounded-2xl bg-slate-900/95 border border-cyan-400/40 text-cyan-300 text-[10px] sm:text-xs font-bold shadow-[0_0_20px_rgba(6,182,212,0.3)] backdrop-blur-md flex items-center justify-center gap-1.5 sm:gap-2 hover:scale-105 transition-transform">
				<Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-cyan-400 shrink-0" />
				<span className="truncate">Next.js 16 (App Router)</span>
			</div>

			{/* top right orbital badge touching box: react */}
			<div className="absolute top-10 sm:top-16 lg:top-[72px] right-0 sm:right-2 lg:right-4 z-20 w-[142px] sm:w-[205px] lg:w-[225px] py-1 sm:py-1.5 px-2 sm:px-3 rounded-xl sm:rounded-2xl bg-slate-900/95 border border-blue-500/40 text-blue-300 text-[10px] sm:text-xs font-bold shadow-[0_0_20px_rgba(59,130,246,0.25)] backdrop-blur-md flex items-center justify-center gap-1.5 sm:gap-2 hover:scale-105 transition-transform">
				<Code2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-blue-400 shrink-0" />
				<span className="truncate">React 19 Server Components</span>
			</div>

			{/* left middle orbital badge touching box: typescript */}
			<div className="absolute bottom-20 sm:bottom-28 lg:bottom-[120px] left-0 sm:left-2 lg:left-4 z-20 w-[142px] sm:w-[205px] lg:w-[225px] py-1 sm:py-1.5 px-2 sm:px-3 rounded-xl sm:rounded-2xl bg-slate-900/95 border border-blue-400/40 text-blue-200 text-[10px] sm:text-xs font-bold shadow-[0_0_15px_rgba(56,189,248,0.25)] backdrop-blur-md flex items-center justify-center gap-1.5 sm:gap-2 hover:scale-105 transition-transform">
				<Terminal className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-blue-400 shrink-0" />
				<span className="truncate">TypeScript 5 Strict</span>
			</div>

			{/* right middle orbital badge touching box: postgresql & prisma */}
			<div className="absolute bottom-20 sm:bottom-28 lg:bottom-[120px] right-0 sm:right-2 lg:right-4 z-20 w-[142px] sm:w-[205px] lg:w-[225px] py-1 sm:py-1.5 px-2 sm:px-3 rounded-xl sm:rounded-2xl bg-slate-900/95 border border-indigo-400/40 text-indigo-200 text-[10px] sm:text-xs font-bold shadow-[0_0_15px_rgba(129,140,248,0.25)] backdrop-blur-md flex items-center justify-center gap-1.5 sm:gap-2 hover:scale-105 transition-transform">
				<Database className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-indigo-400 shrink-0" />
				<span className="truncate">PostgreSQL & Prisma ORM</span>
			</div>

			{/* bottom center live metrics glass card aligned in middle of cta row */}
			<div className="absolute bottom-6 sm:bottom-14 md:bottom-16 z-20 px-3 sm:px-4 py-1.5 sm:py-2 rounded-2xl bg-[#071329]/95 border border-cyan-500/30 text-white text-[10px] sm:text-[11px] font-semibold shadow-[0_4px_25px_rgba(6,182,212,0.25)] backdrop-blur-xl flex flex-wrap items-center justify-center gap-2 sm:gap-4 max-w-[95%]">
				<div className="flex items-center gap-1 sm:gap-1.5 text-emerald-400">
					<Activity className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
					<span>99.9% Sla</span>
				</div>
				<span className="text-slate-600 hidden xs:inline">•</span>
				<div className="flex items-center gap-1 sm:gap-1.5 text-cyan-300">
					<Server className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
					<span>Sub-100ms Api</span>
				</div>
				<span className="text-slate-600 hidden xs:inline">•</span>
				<div className="flex items-center gap-1 sm:gap-1.5 text-blue-300">
					<ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-cyan-400" />
					<span>Jwt Auth</span>
				</div>
			</div>
		</div>
	);
}
