import { ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import { ResourceNames } from "../types/resource-names.enum";
import { createResourceResponse } from "../utils";
import { getProjectsAction } from "../actions/get-projects.action";
import { ToolNames } from "../types/tool-names.enum";

export const projectsResource = {
  name: ResourceNames.PROJECTS,
  uri: "projects://all",
  template: new ResourceTemplate("projects://all", { list: undefined }),
  title: "Список проектов пользователя",
  description: "Список всех проектов пользователя в Timeweb Cloud",
  handler: async (uri: URL) => {
    try {
      const result = await getProjectsAction();

      if (!result || result.length === 0) {
        return createResourceResponse(
          uri.href,
          `Нет доступных проектов. Создайте первый проект с помощью tool ${ToolNames.CREATE_PROJECT}`
        );
      }

      return createResourceResponse(uri.href, JSON.stringify(result, null, 2));
    } catch (error: unknown) {
      if (error instanceof Error) {
        return createResourceResponse(
          uri.href,
          `Не удалось получить список проектов. Причина: ${error.message}`
        );
      }

      return createResourceResponse(
        uri.href,
        `Не удалось получить список проектов`
      );
    }
  },
};
