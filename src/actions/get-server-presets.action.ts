import { serversApiClient } from "../api/servers";

export const getServerPresetsAction = async () => {
  return await serversApiClient.getServerPresets();
};
