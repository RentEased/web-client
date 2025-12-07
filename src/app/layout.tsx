"use client";
import "./globals.css";
import App from "@/app/app";
import Providers from "@/app/Providers";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" data-rs-theme="slate" data-rs-color-mode="dark" style={{ height: "100%" }}>
            <body
                className={`antialiased`} style={{ height: "100%" }}
            >
                <Providers>
                    <App>{children}</App>
                </Providers>
            </body>
        </html>
    );
}
