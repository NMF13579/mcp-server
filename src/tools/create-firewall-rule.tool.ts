import { z } from "zod";
import { createToolResponse } from "../utils";
import { ToolNames } from "../types/tool-names.enum";
import { createFirewallRuleAction } from "../actions/create-firewall-rule.action";

const inputSchema = {
  group_id: z.string().describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - ID группы"),
  protocol: z.string().describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - протокол (tcp/udp/icmp)"),
  direction: z.string().describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - направление (inbound/outbound)"),
  port_from: z.number().int().optional().describe("НЕ ОБЯЗАТЕЛЬНОЕ ПОЛЕ - начальный порт"),
  port_to: z.number().int().optional().describe("НЕ ОБЯЗАТЕЛЬНОЕ ПОЛЕ - конечный порт"),
  source_ip: z.string().optional().describe("НЕ ОБЯЗАТЕЛЬНОЕ ПОЛЕ - IP источника"),
};

const handler = async (params: any) => {
  try {
    const rule = await createFirewallRuleAction(params.group_id, params.protocol, params.direction, params.port_from, params.port_to, params.source_ip);
    return createToolResponse(`✅ Правило файрвола создано!\n• ID: ${rule.id}\n• Протокол: ${rule.protocol}`);
  } catch (error: any) {
    return createToolResponse(`❌ Ошибка: ${error.message}`);
  }
};

export const createFirewallRuleTool = {
  name: ToolNames.CREATE_FIREWALL_RULE,
  title: "Создание правила файрвола",
  description: "Добавляет правило в группу файрвола",
  inputSchema,
  handler,
};
