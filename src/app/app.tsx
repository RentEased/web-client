"use client";

import type { ReactNode } from "react";
import "reshaped/bundle.css";
import "reshaped/themes/slate/theme.css";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";

const App = ({ children }: { children: ReactNode }) => {
    return (<div
        style={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
        }}
    >
        <Navbar />
        {children}
        <Footer />
    </div>)
};

export default App