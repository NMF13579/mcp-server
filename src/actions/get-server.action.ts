import { serversApiClient } from "../api/servers";

export const getServerAction = async (serverId: string) => {
  return await serversApiClient.getServer(serverId);
};
