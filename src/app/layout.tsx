import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";


export const metadata: Metadata = {
  title: "Tasks App",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className="">
      <body className="">
        <header className="fixed top-0 right-0 left-0 py-2 border-b text-center shadow-xl">
          <Link href="/">Tasks App</Link>
        </header>

        <main className="mt-24 mb-14 flex justify-center">{children}</main>

        <footer className="text-center">
          <p className="text-sm">Projeto desenvolvido por Luis Martins</p>
          <p className="text-xs">(2026)</p>
        </footer>
      </body>
    </html>
  );
}
