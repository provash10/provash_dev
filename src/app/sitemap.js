// sitemap configuration for core public pages
export default function sitemap() {
	const baseUrl = "https://provash-dev.vercel.app";
	const routes = [
		"",
		"/about",
		"/services",
		"/software",
		"/portfolio",
		"/blogs",
		"/contact",
		"/showcase/allprojects",
		"/showcase/featured-work",
		"/showcase/services",
	];

	return routes.map((route) => ({
		url: `${baseUrl}${route}`,
		lastModified: new Date(),
		changeFrequency: route === "" ? "weekly" : "monthly",
		priority: route === "" ? 1 : 0.8,
	}));
}
