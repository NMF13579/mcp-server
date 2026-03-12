import { BaseApiClient } from "./client";
import { Server } from "../types/server.type";
import { ServerPreset } from "../types/server-preset.type";
import { ServerActions } from "../types/server-action.enum";
import { CreateServerRequestDto } from "../types/dto/create-server-request.dto";
import { CreateServerResponseDto } from "../types/dto/create-server-response.dto";
import { GetServersResponseDto } from "../types/dto/get-servers-response.dto";
import { GetServerResponseDto } from "../types/dto/get-server-response.dto";
import { GetServerPresetsResponseDto } from "../types/dto/get-server-presets-response.dto";

/**
 * API клиент для работы с облачными серверами Timeweb Cloud
 */
export class ServersApiClient extends BaseApiClient {
  /**
   * Получить список серверов пользователя
   */
  async getServers(): Promise<Server[]> {
    const response = await this.get<GetServersResponseDto>("/api/v1/servers");
    return response.servers;
  }

  /**
   * Получить информацию о сервере по ID
   */
  async getServer(serverId: string): Promise<Server> {
    const response = await this.get<GetServerResponseDto>(
      `/api/v1/servers/${serverId}`
    );
    return response.server;
  }

  /**
   * Создать новый сервер
   */
  async createServer(params: CreateServerRequestDto): Promise<Server> {
    const response = await this.post<CreateServerResponseDto>(
      "/api/v1/servers",
      params
    );
    return response.server;
  }

  /**
   * Удалить сервер по ID
   */
  async deleteServer(serverId: string): Promise<void> {
    await this.delete<void>(`/api/v1/servers/${serverId}`);
  }

  /**
   * Выполнить действие над сервером
   */
  async performAction(serverId: string, action: ServerActions): Promise<void> {
    await this.post<void>(`/api/v1/servers/${serverId}/action`, { action });
  }

  /**
   * Получить доступные пресеты серверов
   */
  async getServerPresets(): Promise<ServerPreset[]> {
    const response = await this.get<GetServerPresetsResponseDto>(
      "/api/v1/presets/servers"
    );
    return response.presets;
  }
}

export const serversApiClient: ServersApiClient = new ServersApiClient();
