// robots metadata configuration for search engine crawling
export default function robots() {
	return {
		rules: {
			userAgent: "*",
			allow: "/",
			disallow: ["/dashboard", "/dashboard/", "/super-admin", "/payment/"],
		},
		sitemap: "https://provash-dev.vercel.app/sitemap.xml",
	};
}
