import { z } from "zod";
import { createToolResponse } from "../utils";
import { deleteBalancerAction } from "../actions/delete-balancer.action";
import { ToolNames } from "../types/tool-names.enum";

const inputSchema = { balancer_id: z.string().describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - ID балансировщика") };

const handler = async (params: any) => {
  try {
    await deleteBalancerAction(params.balancer_id);
    return createToolResponse(`✅ Балансировщик удален!`);
  } catch (error: any) {
    return createToolResponse(`❌ Ошибка: ${error.message}`);
  }
};

export const deleteBalancerTool = {
  name: ToolNames.DELETE_BALANCER,
  title: "Удаление балансировщика",
  description: "Удаляет балансировщик нагрузки",
  inputSchema,
  handler,
};
