import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gift Petals - Admin Panel",
};

export default function VendorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
    </>
  );
}
