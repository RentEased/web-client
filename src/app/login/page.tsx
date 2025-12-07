"use client"

import { Button, Divider, FormControl, Link, Text, TextField, View } from "reshaped";
import { useState } from "react";
import { Eye, EyeClosed } from "lucide-react";
import NextLink from "next/link";
import Image from "next/image";
import { useTranslation } from "@/i18n";
import "./login.css";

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
]

export function LoginForm() {
    // Password Hidden or Shown
    const [showPassword, setShowPassword] = useState(false);
    const { t } = useTranslation();

    return <View gap={8} padding={8} width={"100%"} className={"grow-on-mobile max-w-[600px]"}>
        <View gap={3}>
            <Text variant={"title-6"}>{t("login.welcome")}</Text>
            <Text variant={"body-3"}>
                {t("login.subtitle")}
            </Text>
        </View>
        <View gap={2}>
            {OAuthIntegrations.map(({ name, icon, loginUrl }) => (
                <Button key={name} href={loginUrl} icon={icon}>
                    {t("login.oauth_prefix")} {name}
                </Button>
            ))}
        </View>
        <Divider><Text>{t("login.or")}</Text></Divider>
        <FormControl>
            <FormControl.Label><Text variant={"body-2"}>{t("login.email_label")}</Text></FormControl.Label>
            <TextField size={"large"} name={"emailOrPhone"} />
        </FormControl>
        <FormControl>
            <FormControl.Label><Text variant={"body-2"}>{t("login.password_label")}</Text></FormControl.Label>
            <TextField size={"large"} name={"password"} inputAttributes={{ type: showPassword ? "text" : "password" }} endSlot={
                <Button variant={"ghost"} onClick={() =>
                    showPassword ? setShowPassword(false) : setShowPassword(true)
                } size={"small"}>
                    {showPassword ? <EyeClosed color={"gray"} /> : <Eye color={"gray"} />}
                </Button>
            } />
        </FormControl>
        <NextLink href={"/forgot"}>
            <Link>{t("login.forgot_password")}</Link>
        </NextLink>
        <Button size={"large"} variant={"solid"} color={"primary"}>{t("login.submit")}</Button>
        <Divider />
        <NextLink href={"/signup"}>
            <Link>{t("login.no_account")}</Link>
        </NextLink>
    </View>
}

export default function LoginPage() {
    return (
        <View className={"full-width-on-mobile"} direction={"row"} wrap={false} height={"100%"} grow={true}>
            <LoginForm />
            <View className={"hide-on-mobile"} grow={true} padding={6} height={"100%"}>
                <View borderRadius={"medium"} grow={true} backgroundColor={"neutral"} height={"100%"} />
            </View>
        </View>
    );
}