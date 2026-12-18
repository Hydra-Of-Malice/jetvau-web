import { notFound } from "next/navigation";
import { ACCOUNTS_ENABLED } from "@/lib/constants";

// Student accounts are switched off for now (see ACCOUNTS_ENABLED in lib/constants.ts).
export default function Layout({ children }: { children: React.ReactNode }) {
    if (!ACCOUNTS_ENABLED) notFound();
    return <>{children}</>;
}
