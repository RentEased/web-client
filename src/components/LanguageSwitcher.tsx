"use client";

import { HTMLAttributes, useCallback, useMemo } from "react";
import { supportedLanguages, useTranslation } from "@/i18n";
import { Button, DropdownMenu } from "reshaped";

export default function LanguageSwitcher(props: HTMLAttributes<HTMLDivElement>) {
    const { i18n } = useTranslation();
    const current = i18n.language || "en";

    const currentLabel = useMemo(
        () => supportedLanguages.find((l) => current.startsWith(l.code))?.label ?? "English",
        [current]
    );

    const onChange = useCallback(
        async (code: string) => {
            await i18n.changeLanguage(code);
            try {
                localStorage.setItem("RentEased.lang", code);
            } catch {
            }
        },
        [i18n]
    );

    return (
        <DropdownMenu>
            <DropdownMenu.Trigger>
                {(attributes) => <Button attributes={attributes} className={props.className} variant="ghost" size="medium">{currentLabel}</Button>}
            </DropdownMenu.Trigger>
            <DropdownMenu.Content>
                {supportedLanguages.map((lng) => (
                    <DropdownMenu.Item key={lng.code} onClick={() => onChange(lng.code)} selected={current.startsWith(lng.code)}>
                        {lng.label}
                    </DropdownMenu.Item>
                )
                )}
            </DropdownMenu.Content>
        </DropdownMenu>
    );
}
