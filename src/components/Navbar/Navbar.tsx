"use client";

import {Button, Text, View} from "reshaped";
import {Menu, X} from "lucide-react";
import {useState, useEffect} from "react";
import Image from "next/image";
import NextLink from "next/link";
import {useTranslation} from "@/i18n";

type ButtonVariant = "solid" | "outline" | "ghost" | "faded";
type ButtonColor = "primary" | "critical" | "positive" | "neutral" | "media" | "inherit";

type LinkItem = {
    path: string;
    variant: ButtonVariant;
    color?: ButtonColor;
    alwaysShow?: boolean;
    label: string;
};

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const {t} = useTranslation();

    const Links: Record<string, LinkItem> = {
        "Features": {
            path: "/features",
            variant: "ghost",
            label: t("nav.features")
        },
        "Pricing": {
            path: "/pricing",
            variant: "ghost",
            label: t("nav.pricing")
        },
        "About Us": {
            path: "/about",
            variant: "ghost",
            label: t("nav.about")
        },
        "Log In": {
            path: "/login",
            variant: "faded",
            color: "primary",
            label: t("nav.login")
        },
        "Sign Up": {
            path: "/signup",
            variant: "solid",
            color: "primary",
            alwaysShow: true,
            label: t("nav.signup")
        }
    };

    // Close the mobile menu when switching to small-and-up breakpoint
    useEffect(() => {
        // Align with our CSS media: --rs-viewport-s = max-width: 659px, so desktop starts at 660px
        const mq = window.matchMedia("(min-width: 660px)");
        const handler = () => setOpen(false);
        mq.addEventListener("change", handler);
        return () => mq.removeEventListener("change", handler);
    }, []);

    return (
        <nav>
            {/* Top bar */}
            <View
                direction="row"
                align="center"
                justify="space-between"
                gap={6}
                borderColor={"neutral"}
                borderBottom={true}
                padding={3}
            >
                <NextLink href={"/"}>
                    <View direction={"row"} align={"center"}>
                        <Image src={"mascot.svg"} alt={"Mascot"} width={34} height={20}/>
                        <Text className={"hide-on-mobile"} variant={"title-6"} color={"neutral"} attributes={{
                            style: {
                                "alignSelf": "end"
                            }
                        }}>{t("app.title")}</Text>
                    </View>
                </NextLink>

                {/* Desktop Nav */}
                <View direction="row" align="center" justify="end" gap={6} className="hide-on-mobile">
                    {Object.entries(Links).map(([key, item]) => (

                        <NextLink key={key} href={item.path}>
                            <Button
                                variant={item.variant}
                                color={item.color}
                            >
                                {item.label}
                            </Button>
                        </NextLink>
                    ))}
                </View>

                {/* Mobile Toggle */}
                <View direction="row" align="center" gap={2} className="show-on-mobile">
                    <Button
                        aria-label={open ? "Close menu" : "Open menu"}
                        aria-expanded={open}
                        aria-controls="navbar-mobile-menu"
                        variant="ghost"
                        size="large"
                        onClick={() => setOpen((v) => !v)}
                        icon={open ? <X size={20}/> : <Menu size={20}/>}
                    />
                </View>
            </View>

            {/* Mobile Menu */}
            {open && (
                <View
                    direction="column"
                    gap={2}
                    padding={3}
                    borderColor={"neutral"}
                    borderBottom={true}
                    className="show-on-mobile"
                    attributes={{id: "navbar-mobile-menu"}}
                    backgroundColor="page"
                >
                    {Object.entries(Links).map(([key, item]) => (
                        <Button
                            key={key}
                            href={item.path}
                            variant={item.variant}
                            color={item.color}
                            onClick={() => setOpen(false)}
                            attributes={{style: {width: "100%"}}}
                        >
                            {item.label}
                        </Button>
                    ))}
                </View>
            )}
        </nav>
    );
}