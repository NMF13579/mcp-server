import { createToolResponse } from "../utils";
import { getSshKeysAction } from "../actions/get-ssh-keys.action";
import { ToolNames } from "../types/tool-names.enum";

const handler = async () => {
  try {
    const keys = await getSshKeysAction();

    if (!keys || keys.length === 0) {
      return createToolResponse(
        `💡 SSH ключи не найдены. Создайте первый ключ с помощью tool ${ToolNames.CREATE_SSH_KEY}`
      );
    }

    return createToolResponse(`📋 Список SSH ключей:

${JSON.stringify(keys, null, 2)}

💡 Всего ключей: ${keys.length}

🎉 Список SSH ключей успешно получен!`);
  } catch (error) {
    if (error instanceof Error) {
      return createToolResponse(
        `❌ Ошибка при получении списка SSH ключей. Причина: ${error.message}`
      );
    }

    return createToolResponse(
      `❌ Неизвестная ошибка при получении списка SSH ключей.`
    );
  }
};

export const getSshKeysTool = {
  name: ToolNames.GET_SSH_KEYS,
  title: "Получение списка SSH ключей",
  description: "Получает список всех SSH ключей пользователя",
  inputSchema: {},
  handler,
};
