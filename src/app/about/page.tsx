"use client";

import { View, Text, Card } from "reshaped";
import { useTranslation } from "@/i18n";

export default function AboutPage() {
    const { t } = useTranslation();

    return (
        <View padding={12} grow align="center" gap={12}>
            <View align="center" gap={3} maxWidth="800px">
                <Text variant="title-1" align="center">{t("about_page.title")}</Text>
                <Text variant="featured-3" color="neutral-faded" align="center">
                    {t("about_page.subtitle")}
                </Text>
            </View>

            <View maxWidth="800px">
                <Card padding={8}>
                    <Text variant="body-1" color="neutral">
                        {t("about_page.content")}
                    </Text>
                </Card>
            </View>
        </View>
    );
}
