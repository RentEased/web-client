import {httpClient} from "./httpClient";

export const fetchGeneralInfo = () => httpClient.get("/profile/general/info");
