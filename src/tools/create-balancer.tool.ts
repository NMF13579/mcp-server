import { z } from "zod";
import { createToolResponse } from "../utils";
import { ToolNames } from "../types/tool-names.enum";
import { createBalancerAction } from "../actions/create-balancer.action";

const inputSchema = {
  name: z.string().min(1).describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - название балансировщика"),
  protocol: z.string().describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - протокол (HTTP, HTTPS, TCP)"),
  port: z.number().int().positive().describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - порт"),
};

const handler = async (params: any) => {
  try {
    const balancer = await createBalancerAction(params.name, params.protocol, params.port);
    return createToolResponse(`✅ Балансировщик "${balancer.name}" создан!

📋 ID: ${balancer.id}
• Протокол: ${balancer.protocol}
• Порт: ${balancer.port}
• IP: ${balancer.ip_address}`);
  } catch (error: any) {
    return createToolResponse(`❌ Ошибка: ${error.message}`);
  }
};

export const createBalancerTool = {
  name: ToolNames.CREATE_BALANCER,
  title: "Создание балансировщика нагрузки",
  description: "Создает балансировщик нагрузки",
  inputSchema,
  handler,
};
