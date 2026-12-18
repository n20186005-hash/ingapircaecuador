import type { Metadata } from "next";
import CookiesClient from "./CookiesClient";

export const metadata: Metadata = {
  title: "Cookie settings | Ingapirca",
  description: "管理您的 Cookie 偏好设置",
};

export default function CookiesPage() {
  return <CookiesClient />;
}
