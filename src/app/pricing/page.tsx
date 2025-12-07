"use client";

import { View, Text, Card, Button } from "reshaped";
import { useTranslation } from "@/i18n";

export default function PricingPage() {
    const { t } = useTranslation();
    const plans = ["free", "pro", "enterprise"];

    return (
        <View padding={12} grow align="center" gap={12}>
            <View align="center" gap={3} maxWidth="600px">
                <Text variant="title-1" align="center">{t("pricing_page.title")}</Text>
                <Text variant="featured-3" color="neutral-faded" align="center">
                    {t("pricing_page.subtitle")}
                </Text>
            </View>

            <View direction="row" gap={6} wrap justify="center">
                {plans.map((id) => (
                    <View key={id} width={{ s: "100%", m: "300px" }}>
                        <Card padding={6}>
                            <View gap={4} align="center">
                                <Text variant="title-5" color={id === "pro" ? "primary" : "neutral"}>
                                    {t(`pricing_page.${id}.title`)}
                                </Text>
                                <Text variant="title-1">
                                    {t(`pricing_page.${id}.price`)}
                                </Text>
                                <Text color="neutral-faded" align="center">
                                    {t(`pricing_page.${id}.desc`)}
                                </Text>
                                <Button
                                    variant={id === "pro" ? "solid" : "outline"}
                                    color={id === "pro" ? "primary" : "neutral"}
                                    fullWidth
                                >
                                    {t("pricing_page.select")}
                                </Button>
                            </View>
                        </Card>
                    </View>
                ))}
            </View>
        </View>
    );
}
