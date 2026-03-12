import { SshKey } from "../ssh-key.type";

export interface GetSshKeysResponseDto {
  ssh_keys: SshKey[];
}
