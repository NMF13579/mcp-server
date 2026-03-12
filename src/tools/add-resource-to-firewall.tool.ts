import { z } from "zod";
import { createToolResponse } from "../utils";
import { ToolNames } from "../types/tool-names.enum";
import { addResourceToFirewallAction } from "../actions/add-resource-to-firewall.action";

const inputSchema = {
  group_id: z.string().describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - ID группы файрвола"),
  resource_id: z.string().describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - ID ресурса"),
  resource_type: z.string().describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - тип ресурса (server, floating_ip и т.д.)"),
};

const handler = async (params: any) => {
  try {
    await addResourceToFirewallAction(params.group_id, params.resource_id, params.resource_type);
    return createToolResponse(`✅ Ресурс добавлен в группу файрвола!\n• Тип: ${params.resource_type}\n• ID: ${params.resource_id}`);
  } catch (error: any) {
    return createToolResponse(`❌ Ошибка: ${error.message}`);
  }
};

export const addResourceToFirewallTool = {
  name: ToolNames.ADD_RESOURCE_TO_FIREWALL,
  title: "Добавление ресурса в файрвол",
  description: "Привязывает ресурс к группе файрвола",
  inputSchema,
  handler,
};
