import { ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import { ResourceNames } from "../types/resource-names.enum";
import { createResourceResponse } from "../utils";
import { getBalancerPresetsAction } from "../actions/get-balancer-presets.action";

export const balancerPresetsResource = {
  name: ResourceNames.BALANCER_PRESETS,
  uri: "balancers://presets",
  template: new ResourceTemplate("balancers://presets", { list: undefined }),
  title: "Доступные пресеты балансировщиков",
  description: "Список доступных конфигураций балансировщиков",
  handler: async (uri: URL) => {
    try {
      const result = await getBalancerPresetsAction();
      if (!result?.length) return createResourceResponse(uri.href, `Нет доступных пресетов`);
      return createResourceResponse(uri.href, JSON.stringify(result, null, 2));
    } catch (error: any) {
      return createResourceResponse(uri.href, `Ошибка: ${error.message}`);
    }
  },
};
