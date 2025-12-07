import {httpClient} from "./httpClient";
import {storeAccessToken} from "@/utils/tokenStorage";

const persistAccessToken = (response: { accessToken: string | undefined, access: string | undefined }) => {
    if (!response) {
        return response;
    }

    const accessToken = response.accessToken ?? response.access;

    if (accessToken) {
        storeAccessToken(accessToken);
    }

    return response;
};

export const registerUser = async (email: string, password: string, name: string, phone: string,) => {
    persistAccessToken(await httpClient.post("/auth/register", {
        email,
        password,
        name,
        phone
    }))
}

export const loginUser = async (emailOrPhone: string,
                                password: string,) => {
    return persistAccessToken(await httpClient.post("/auth/login", {
        emailOrPhone,
        password
    }))
}

export const requestPasswordReset = async (email: string) => httpClient.post("/auth/forgot-password", {email});
