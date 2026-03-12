import { sshApiClient } from "../api/ssh";

export const deleteSshKeyAction = async (keyId: string): Promise<void> => {
  await sshApiClient.deleteKey(keyId);
};
