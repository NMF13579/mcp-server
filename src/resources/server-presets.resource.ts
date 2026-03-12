import { ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import { ResourceNames } from "../types/resource-names.enum";
import { createResourceResponse } from "../utils";
import { getServerPresetsAction } from "../actions/get-server-presets.action";

export const serverPresetsResource = {
  name: ResourceNames.SERVER_PRESETS,
  uri: "servers://presets",
  template: new ResourceTemplate("servers://presets", { list: undefined }),
  title: "Доступные пресеты серверов",
  description:
    "Список доступных пресетов (конфигураций) для создания облачных серверов",
  handler: async (uri: URL) => {
    try {
      const result = await getServerPresetsAction();

      if (!result || result.length === 0) {
        return createResourceResponse(
          uri.href,
          `Нет доступных пресетов серверов`
        );
      }

      return createResourceResponse(uri.href, JSON.stringify(result, null, 2));
    } catch (error: unknown) {
      if (error instanceof Error) {
        return createResourceResponse(
          uri.href,
          `Не удалось получить список пресетов. Причина: ${error.message}`
        );
      }

      return createResourceResponse(
        uri.href,
        `Не удалось получить список пресетов`
      );
    }
  },
};
