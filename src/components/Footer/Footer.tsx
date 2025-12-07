"use client";

import { useTheme, View, Text, Button, Tooltip } from "reshaped";
import { Moon, Sun } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useTranslation } from "@/i18n";

export default function Footer() {
    const { invertColorMode, colorMode } = useTheme();
    const { t } = useTranslation();

    return (
        <View
            as="footer"
            gap={6}
            padding={2}
            borderColor="neutral-faded"
            borderTop
        >
            <View
                direction="row"
                align="center"
                justify="space-between"
                className="container mx-auto"
                gap={4}
            >
                <View direction="row" align="center" gap={4}>
                    <Text variant="body-3" color="neutral-faded">
                        © {new Date().getFullYear()} {t("app.title")}
                    </Text>
                </View>
                <View direction="row" align="center" gap={4}>
                    <LanguageSwitcher />

                    <Tooltip text={t("nav.switch_mode")}>
                        {(attributes) => (
                            <Button
                                rounded
                                attributes={attributes}
                                onClick={invertColorMode}
                                variant="ghost"
                                size="small"
                                aria-label={t("nav.toggle_mode")}
                            >
                                {colorMode === "light" ? <Moon size={18} /> : <Sun size={18} />}
                            </Button>
                        )}
                    </Tooltip>
                </View>
            </View>
        </View>
    );
}
