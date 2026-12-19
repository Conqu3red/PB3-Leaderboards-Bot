import SteamWebAPI from "@doctormckay/steam-webapi";
import SteamUser from "steam-user";
import { ExpandedSteamUser } from "./Steam";

export const steamAPI = new SteamWebAPI();

export const steamUser = new ExpandedSteamUser({
    dataDirectory: ".",
    autoRelogin: true,
    protocol: SteamUser.EConnectionProtocol.WebSocket,
});
