import type { Metadata } from "next";
import DefaultersClient from "./DefaultersClient";

export const metadata: Metadata = { title: "Defaulters", robots: { index: false } };

export default function Page() {
  return <DefaultersClient />;
}
