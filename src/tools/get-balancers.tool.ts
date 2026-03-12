import { createToolResponse } from "../utils";
import { getBalancersAction } from "../actions/get-balancers.action";
import { ToolNames } from "../types/tool-names.enum";

const handler = async () => {
  try {
    const balancers = await getBalancersAction();
    if (!balancers?.length) return createToolResponse(`💡 Балансировщики не найдены. Создайте с помощью tool ${ToolNames.CREATE_BALANCER}`);
    return createToolResponse(`📋 Балансировщики:\n\n${JSON.stringify(balancers, null, 2)}`);
  } catch (error: any) {
    return createToolResponse(`❌ Ошибка: ${error.message}`);
  }
};

export const getBalancersTool = {
  name: ToolNames.GET_BALANCERS,
  title: "Получение списка балансировщиков",
  description: "Получает список балансировщиков",
  inputSchema: {},
  handler,
};
