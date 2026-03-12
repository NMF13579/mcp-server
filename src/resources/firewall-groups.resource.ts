import { ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import { ResourceNames } from "../types/resource-names.enum";
import { createResourceResponse } from "../utils";
import { getFirewallGroupsAction } from "../actions/get-firewall-groups.action";
import { ToolNames } from "../types/tool-names.enum";

export const firewallGroupsResource = {
  name: ResourceNames.FIREWALL_GROUPS,
  uri: "firewall://groups",
  template: new ResourceTemplate("firewall://groups", { list: undefined }),
  title: "Список групп файрвола",
  description: "Список групп правил файрвола пользователя",
  handler: async (uri: URL) => {
    try {
      const result = await getFirewallGroupsAction();
      if (!result?.length) return createResourceResponse(uri.href, `Нет групп файрвола. Создайте с помощью tool ${ToolNames.CREATE_FIREWALL_GROUP}`);
      return createResourceResponse(uri.href, JSON.stringify(result, null, 2));
    } catch (error: any) {
      return createResourceResponse(uri.href, `Ошибка: ${error.message}`);
    }
  },
};
