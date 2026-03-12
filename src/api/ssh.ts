import { BaseApiClient } from "./client";
import { SshKey } from "../types/ssh-key.type";
import { CreateSshKeyRequestDto } from "../types/dto/create-ssh-key-request.dto";
import { CreateSshKeyResponseDto } from "../types/dto/create-ssh-key-response.dto";
import { GetSshKeysResponseDto } from "../types/dto/get-ssh-keys-response.dto";

/**
 * API клиент для работы с SSH ключами Timeweb Cloud
 */
export class SshApiClient extends BaseApiClient {
  /**
   * Получить список SSH ключей пользователя
   */
  async getKeys(): Promise<SshKey[]> {
    const response = await this.get<GetSshKeysResponseDto>("/api/v1/ssh-keys");
    return response.ssh_keys;
  }

  /**
   * Создать новый SSH ключ
   */
  async createKey(params: CreateSshKeyRequestDto): Promise<SshKey> {
    const response = await this.post<CreateSshKeyResponseDto>(
      "/api/v1/ssh-keys",
      params
    );
    return response.ssh_key;
  }

  /**
   * Удалить SSH ключ по ID
   */
  async deleteKey(keyId: string): Promise<void> {
    await this.delete<void>(`/api/v1/ssh-keys/${keyId}`);
  }
}

export const sshApiClient: SshApiClient = new SshApiClient();
