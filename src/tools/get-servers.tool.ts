import { createToolResponse } from "../utils";
import { getServersAction } from "../actions/get-servers.action";
import { ToolNames } from "../types/tool-names.enum";

const handler = async () => {
  try {
    const servers = await getServersAction();

    if (!servers || servers.length === 0) {
      return createToolResponse(
        `💡 Серверы не найдены. Создайте первый сервер с помощью tool ${ToolNames.CREATE_SERVER}`
      );
    }

    return createToolResponse(`📋 Список облачных серверов:

${JSON.stringify(servers, null, 2)}

💡 Всего серверов: ${servers.length}

🎉 Список серверов успешно получен!`);
  } catch (error) {
    if (error instanceof Error) {
      return createToolResponse(
        `❌ Ошибка при получении списка серверов. Причина: ${error.message}`
      );
    }

    return createToolResponse(
      `❌ Неизвестная ошибка при получении списка серверов.`
    );
  }
};

export const getServersTool = {
  name: ToolNames.GET_SERVERS,
  title: "Получение списка серверов",
  description: "Получает список всех облачных серверов пользователя",
  inputSchema: {},
  handler,
};
