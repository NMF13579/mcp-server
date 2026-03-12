import { createToolResponse } from "../utils";
import { getDomainsAction } from "../actions/get-domains.action";
import { ToolNames } from "../types/tool-names.enum";

const handler = async () => {
  try {
    const domains = await getDomainsAction();

    if (!domains || domains.length === 0) {
      return createToolResponse(
        `💡 Домены не найдены. Создайте первый домен с помощью tool ${ToolNames.CREATE_DOMAIN}`
      );
    }

    return createToolResponse(`📋 Список доменов:

${JSON.stringify(domains, null, 2)}

💡 Всего доменов: ${domains.length}

🎉 Список доменов успешно получен!`);
  } catch (error) {
    if (error instanceof Error) {
      return createToolResponse(
        `❌ Ошибка при получении списка доменов. Причина: ${error.message}`
      );
    }

    return createToolResponse(
      `❌ Неизвестная ошибка при получении списка доменов.`
    );
  }
};

export const getDomainsTool = {
  name: ToolNames.GET_DOMAINS,
  title: "Получение списка доменов",
  description: "Получает список всех доменов пользователя",
  inputSchema: {},
  handler,
};
