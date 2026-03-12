import { serversApiClient } from "../api/servers";

export const getServersAction = async () => {
  return await serversApiClient.getServers();
};
