import { redirect } from "next/navigation";

// redirect duplicate top level route to canonical dashboard path
export default function TopLevelSuperAdminPage() {
	redirect("/dashboard/super-admin");
}
