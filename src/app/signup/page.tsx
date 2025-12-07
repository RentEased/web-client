"use client";

import { Button, Divider, FormControl, Link, Text, TextField, View } from "reshaped";
import { useState } from "react";
import { Eye, EyeClosed } from "lucide-react";
import NextLink from "next/link";
import Image from "next/image";
import { useTranslation } from "@/i18n";

const OAuthIntegrations = [
    {
        name: "Facebook",
        icon: <Image src="/facebook.svg" alt="Facebook" width={20} height={20} />,
        loginUrl: "https://facebook.com/auth/authorize?client_id="
    },
    {
        name: "Google",
        icon: <Image src="/google.svg" alt="Google" width={20} height={20} />,
        loginUrl: "https://google.com/auth/authorize?client_id="
    }
];

function SignupForm() {
    const [showPassword, setShowPassword] = useState(false);
    const { t } = useTranslation();

    return (
        <View gap={8} padding={8} width="100%" className="grow-on-mobile max-w-[600px]">
            <View gap={3}>
                <Text variant="title-6">{t("signup.title")}</Text>
                <Text variant="body-3" color="neutral-faded">
                    {t("signup.subtitle")}
                </Text>
            </View>

            <View gap={2}>
                {OAuthIntegrations.map(({ name, icon, loginUrl }) => (
                    <Button key={name} href={loginUrl} icon={icon}>
                        {t("signup.oauth_prefix")} {name}
                    </Button>
                ))}
            </View>

            <Divider>
                <Text>{t("signup.or")}</Text>
            </Divider>

            <FormControl>
                <FormControl.Label>
                    <Text variant="body-2">{t("signup.name_label")}</Text>
                </FormControl.Label>
                <TextField size="large" name="name" />
            </FormControl>

            <FormControl>
                <FormControl.Label>
                    <Text variant="body-2">{t("signup.email_label")}</Text>
                </FormControl.Label>
                <TextField size="large" name="email" />
            </FormControl>

            <FormControl>
                <FormControl.Label>
                    <Text variant="body-2">{t("signup.password_label")}</Text>
                </FormControl.Label>
                <TextField
                    size="large"
                    name="password"
                    inputAttributes={{ type: showPassword ? "text" : "password" }}
                    endSlot={
                        <Button
                            variant="ghost"
                            onClick={() => setShowPassword(!showPassword)}
                            size="small"
                        >
                            {showPassword ? <EyeClosed color="gray" /> : <Eye color="gray" />}
                        </Button>
                    }
                />
            </FormControl>

            <Button size="large" variant="solid" color="primary">
                {t("signup.submit")}
            </Button>

            <Divider />

            <NextLink href="/login">
                <Link>{t("signup.have_account")}</Link>
            </NextLink>
        </View>
    );
}

export default function SignupPage() {
    return (
        <View className="full-width-on-mobile" direction="row" wrap={false} height="100%" grow>
            <SignupForm />
            <View className="hide-on-mobile" grow padding={6} height="100%">
                <View borderRadius="medium" grow backgroundColor="neutral" height="100%" />
            </View>
        </View>
    );
}
