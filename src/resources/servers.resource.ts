import { ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import { ResourceNames } from "../types/resource-names.enum";
import { createResourceResponse } from "../utils";
import { getServersAction } from "../actions/get-servers.action";
import { ToolNames } from "../types/tool-names.enum";

export const serversResource = {
  name: ResourceNames.SERVERS,
  uri: "servers://all",
  template: new ResourceTemplate("servers://all", { list: undefined }),
  title: "Список облачных серверов пользователя",
  description: "Список всех облачных серверов пользователя в Timeweb Cloud",
  handler: async (uri: URL) => {
    try {
      const result = await getServersAction();

      if (!result || result.length === 0) {
        return createResourceResponse(
          uri.href,
          `Нет доступных серверов. Создайте первый сервер с помощью tool ${ToolNames.CREATE_SERVER}`
        );
      }

      return createResourceResponse(uri.href, JSON.stringify(result, null, 2));
    } catch (error: unknown) {
      if (error instanceof Error) {
        return createResourceResponse(
          uri.href,
          `Не удалось получить список серверов. Причина: ${error.message}`
        );
      }

      return createResourceResponse(
        uri.href,
        `Не удалось получить список серверов`
      );
    }
  },
};
