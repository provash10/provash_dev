"use client";

import { GoogleLogin } from "@react-oauth/google";
import { useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { API_BASE_URL } from "@/lib/api";

// shared google sign in button component
export default function GoogleLoginButton({ onError }) {
	const router = useRouter();
	const containerRef = useRef(null);
	const [isAuthenticating, setIsAuthenticating] = useState(false);
	const [buttonWidth, setButtonWidth] = useState(320);
	const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";

	// adapt google button width dynamically for narrow mobile viewports
	useEffect(() => {
		const updateWidth = () => {
			if (containerRef.current) {
				const available = Math.floor(containerRef.current.clientWidth);
				if (available > 0) {
					setButtonWidth(Math.max(220, Math.min(360, available)));
				}
			}
		};

		updateWidth();
		window.addEventListener("resize", updateWidth);
		return () => window.removeEventListener("resize", updateWidth);
	}, []);

	if (!clientId) {
		return null;
	}

	// handle google credential response
	const handleGoogleSuccess = async (credentialResponse) => {
		const idToken = credentialResponse?.credential;
		if (!idToken) {
			if (onError) {
				onError("Google authentication failed. Please try again.");
			}
			return;
		}

		setIsAuthenticating(true);
		if (onError) {
			onError("");
		}

		try {
			const res = await fetch(`${API_BASE_URL}/auth/google-login`, {
				method: "POST",
				credentials: "include",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ idToken }),
			});

			const data = await res.json();

			if (!res.ok || !data.success) {
				if (onError) {
					onError(data.message || "Google sign in failed.");
				}
				setIsAuthenticating(false);
				return;
			}

			if (data.data) {
				localStorage.setItem("provash_agency_token", data.data.accessToken);
				localStorage.setItem(
					"provash_agency_user",
					JSON.stringify(data.data.user),
				);
			}

			const role = data.data?.user?.role;
			if (role === "SUPER_ADMIN") {
				router.push("/dashboard/super-admin");
			} else if (role === "ADMIN") {
				router.push("/dashboard/admin");
			} else if (role === "PROJECT_MANAGER") {
				router.push("/dashboard/project-manager");
			} else {
				router.push("/dashboard/user");
			}
			router.refresh();
		} catch (_err) {
			// console.log("google login connection error", _err)
			if (onError) {
				onError(
					"Failed to connect to authentication server. Please check backend.",
				);
			}
			setIsAuthenticating(false);
		}
	};

	const handleGoogleError = () => {
		if (onError) {
			onError("Google sign in was cancelled or failed. Please try again.");
		}
	};

	return (
		<div ref={containerRef} className="w-full flex flex-col items-center">
			<div
				className={`w-full flex justify-center overflow-hidden transition-opacity ${isAuthenticating ? "opacity-60 pointer-events-none" : ""}`}
			>
				<GoogleLogin
					theme="filled_black"
					shape="pill"
					size="large"
					text="continue_with"
					width={String(buttonWidth)}
					onSuccess={handleGoogleSuccess}
					onError={handleGoogleError}
				/>
			</div>
			{isAuthenticating && (
				<p className="text-[11px] text-cyan-300 mt-2">
					Signing in with Google...
				</p>
			)}
		</div>
	);
}
