import { ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import { ResourceNames } from "../types/resource-names.enum";
import { createResourceResponse } from "../utils";
import { getSshKeysAction } from "../actions/get-ssh-keys.action";
import { ToolNames } from "../types/tool-names.enum";

export const sshKeysResource = {
  name: ResourceNames.SSH_KEYS,
  uri: "ssh://keys",
  template: new ResourceTemplate("ssh://keys", { list: undefined }),
  title: "Список SSH ключей пользователя",
  description: "Список всех SSH ключей пользователя в Timeweb Cloud",
  handler: async (uri: URL) => {
    try {
      const result = await getSshKeysAction();

      if (!result || result.length === 0) {
        return createResourceResponse(
          uri.href,
          `Нет доступных SSH ключей. Создайте первый ключ с помощью tool ${ToolNames.CREATE_SSH_KEY}`
        );
      }

      return createResourceResponse(uri.href, JSON.stringify(result, null, 2));
    } catch (error: unknown) {
      if (error instanceof Error) {
        return createResourceResponse(
          uri.href,
          `Не удалось получить список SSH ключей. Причина: ${error.message}`
        );
      }

      return createResourceResponse(
        uri.href,
        `Не удалось получить список SSH ключей`
      );
    }
  },
};
