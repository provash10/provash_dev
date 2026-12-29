"use client";

import { GoogleOAuthProvider } from "@react-oauth/google";
import type React from "react";

// google oauth client provider wrapper
export default function GoogleAuthProvider({
	children,
}: {
	children: React.ReactNode;
}) {
	const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";

	if (!clientId) {
		return <>{children}</>;
	}

	return (
		<GoogleOAuthProvider clientId={clientId}>{children}</GoogleOAuthProvider>
	);
}
