import { z } from "zod";
import { createToolResponse } from "../utils";
import { ToolNames } from "../types/tool-names.enum";
import { createFirewallGroupAction } from "../actions/create-firewall-group.action";

const inputSchema = {
  name: z.string().min(1).describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - название группы"),
  description: z.string().optional().describe("НЕ ОБЯЗАТЕЛЬНОЕ ПОЛЕ - описание"),
};

const handler = async (params: any) => {
  try {
    const group = await createFirewallGroupAction(params.name, params.description);
    return createToolResponse(`✅ Группа файрвола "${group.name}" создана!\n• ID: ${group.id}`);
  } catch (error: any) {
    return createToolResponse(`❌ Ошибка: ${error.message}`);
  }
};

export const createFirewallGroupTool = {
  name: ToolNames.CREATE_FIREWALL_GROUP,
  title: "Создание группы файрвола",
  description: "Создает группу правил файрвола",
  inputSchema,
  handler,
};
