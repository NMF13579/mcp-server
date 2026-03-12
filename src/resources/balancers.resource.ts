import { ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import { ResourceNames } from "../types/resource-names.enum";
import { createResourceResponse } from "../utils";
import { getBalancersAction } from "../actions/get-balancers.action";
import { ToolNames } from "../types/tool-names.enum";

export const balancersResource = {
  name: ResourceNames.BALANCERS,
  uri: "balancers://all",
  template: new ResourceTemplate("balancers://all", { list: undefined }),
  title: "Список балансировщиков нагрузки",
  description: "Список балансировщиков пользователя",
  handler: async (uri: URL) => {
    try {
      const result = await getBalancersAction();
      if (!result?.length) return createResourceResponse(uri.href, `Нет балансировщиков. Создайте с помощью tool ${ToolNames.CREATE_BALANCER}`);
      return createResourceResponse(uri.href, JSON.stringify(result, null, 2));
    } catch (error: any) {
      return createResourceResponse(uri.href, `Ошибка: ${error.message}`);
    }
  },
};
