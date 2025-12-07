"use client";

import { View, Text, Card } from "reshaped";
import { useTranslation } from "@/i18n";

export default function FeaturesPage() {
    const { t } = useTranslation();
    const features = [
        { id: "1", icon: "🏠" },
        { id: "2", icon: "🔒" },
        { id: "3", icon: "✅" }
    ];

    return (
        <View padding={12} grow align="center" gap={12}>
            <View align="center" gap={3} maxWidth="600px">
                <Text variant="title-1" align="center">{t("features_page.title")}</Text>
                <Text variant="featured-3" color="neutral-faded" align="center">
                    {t("features_page.subtitle")}
                </Text>
            </View>

            <View direction="row" gap={6} wrap justify="center">
                {features.map((f) => (
                    <View key={f.id} width={{ s: "100%", m: "300px" }}>
                        <Card padding={6}>
                            <View gap={3}>
                                <Text variant="title-2">{f.icon}</Text>
                                <Text variant="title-5">{t(`features_page.list.${f.id}.title`)}</Text>
                                <Text color="neutral-faded">
                                    {t(`features_page.list.${f.id}.desc`)}
                                </Text>
                            </View>
                        </Card>
                    </View>
                ))}
            </View>
        </View>
    );
}
