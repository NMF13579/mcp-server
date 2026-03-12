import { z } from "zod";
import { createToolResponse } from "../utils";
import { ToolNames } from "../types/tool-names.enum";
import { createBalancerRuleAction } from "../actions/create-balancer-rule.action";

const inputSchema = {
  balancer_id: z.string().describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - ID балансировщика"),
  protocol: z.string().describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - протокол"),
  port: z.number().int().positive().describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - порт"),
  backend_port: z.number().int().positive().describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - порт backend"),
};

const handler = async (params: any) => {
  try {
    const rule = await createBalancerRuleAction(params.balancer_id, params.protocol, params.port, params.backend_port);
    return createToolResponse(`✅ Правило создано!\n• Протокол: ${rule.protocol}\n• Порт: ${rule.port}`);
  } catch (error: any) {
    return createToolResponse(`❌ Ошибка: ${error.message}`);
  }
};

export const createBalancerRuleTool = {
  name: ToolNames.CREATE_BALANCER_RULE,
  title: "Создание правила балансировщика",
  description: "Добавляет правило балансировщика",
  inputSchema,
  handler,
};
