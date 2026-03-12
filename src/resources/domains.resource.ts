import { ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import { ResourceNames } from "../types/resource-names.enum";
import { createResourceResponse } from "../utils";
import { getDomainsAction } from "../actions/get-domains.action";
import { ToolNames } from "../types/tool-names.enum";

export const domainsResource = {
  name: ResourceNames.DOMAINS,
  uri: "domains://all",
  template: new ResourceTemplate("domains://all", { list: undefined }),
  title: "Список доменов пользователя",
  description: "Список всех доменов пользователя в Timeweb Cloud",
  handler: async (uri: URL) => {
    try {
      const result = await getDomainsAction();

      if (!result || result.length === 0) {
        return createResourceResponse(
          uri.href,
          `Нет доступных доменов. Создайте первый домен с помощью tool ${ToolNames.CREATE_DOMAIN}`
        );
      }

      return createResourceResponse(uri.href, JSON.stringify(result, null, 2));
    } catch (error: unknown) {
      if (error instanceof Error) {
        return createResourceResponse(
          uri.href,
          `Не удалось получить список доменов. Причина: ${error.message}`
        );
      }

      return createResourceResponse(
        uri.href,
        `Не удалось получить список доменов`
      );
    }
  },
};
