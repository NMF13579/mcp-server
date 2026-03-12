import { createToolResponse } from "../utils";
import { getFirewallGroupsAction } from "../actions/get-firewall-groups.action";
import { ToolNames } from "../types/tool-names.enum";

const handler = async () => {
  try {
    const groups = await getFirewallGroupsAction();
    if (!groups?.length) return createToolResponse(`💡 Группы файрвола не найдены. Создайте с помощью tool ${ToolNames.CREATE_FIREWALL_GROUP}`);
    return createToolResponse(`📋 Группы файрвола:\n\n${JSON.stringify(groups, null, 2)}`);
  } catch (error: any) {
    return createToolResponse(`❌ Ошибка: ${error.message}`);
  }
};

export const getFirewallGroupsTool = {
  name: ToolNames.GET_FIREWALL_GROUPS,
  title: "Получение групп файрвола",
  description: "Получает список групп файрвола",
  inputSchema: {},
  handler,
};
