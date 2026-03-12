import { serversApiClient } from "../api/servers";
import { ServerActions } from "../types/server-action.enum";

export const performServerActionAction = async (
  serverId: string,
  action: ServerActions
): Promise<void> => {
  await serversApiClient.performAction(serverId, action);
};
