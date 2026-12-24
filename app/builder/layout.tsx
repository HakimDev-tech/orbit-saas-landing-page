import type { Metadata } from "next";
export const metadata: Metadata = { title: "Workflow builder", description: "An interactive, local-only workflow builder demonstration. No external automation is executed.", alternates: { canonical: "/builder" }, robots: { index: false, follow: true } };
export default function BuilderLayout({ children }: Readonly<{ children: React.ReactNode }>) { return children; }
