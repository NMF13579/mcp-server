import { serversApiClient } from "../api/servers";

export const deleteServerAction = async (serverId: string): Promise<void> => {
  await serversApiClient.deleteServer(serverId);
};
