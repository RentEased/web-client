import {httpClient} from "./httpClient";

export const requestPhoneValidationCode = () =>
    httpClient.post("/auth/phone/send-code", undefined);

export const verifyPhoneValidationCode = (code: string) =>
    httpClient.post("/auth/phone/verify-code", { code });

export const checkUserStatus = async () => {
    return await httpClient.get("/auth/user/status")
}

export const updatePhoneNumber = (phone: string) =>
    httpClient.put("/auth/user/phone", { phone });
