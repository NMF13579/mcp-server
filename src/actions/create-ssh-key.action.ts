import { sshApiClient } from "../api/ssh";
import { SshKey } from "../types/ssh-key.type";

export const createSshKeyAction = async (
  name: string,
  publicKey: string
): Promise<SshKey> => {
  return await sshApiClient.createKey({
    name,
    public_key: publicKey,
  });
};
