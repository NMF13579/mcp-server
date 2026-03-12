import { sshApiClient } from "../api/ssh";

export const getSshKeysAction = async () => {
  return await sshApiClient.getKeys();
};
