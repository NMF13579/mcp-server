import { createToolResponse } from "../utils";
import { getProjectsAction } from "../actions/get-projects.action";
import { ToolNames } from "../types/tool-names.enum";

const handler = async () => {
  try {
    const projects = await getProjectsAction();

    if (!projects || projects.length === 0) {
      return createToolResponse(
        `💡 Проекты не найдены. Создайте первый проект с помощью tool ${ToolNames.CREATE_PROJECT}`
      );
    }

    return createToolResponse(`📋 Список проектов:

${JSON.stringify(projects, null, 2)}

💡 Всего проектов: ${projects.length}

🎉 Список проектов успешно получен!`);
  } catch (error) {
    if (error instanceof Error) {
      return createToolResponse(
        `❌ Ошибка при получении списка проектов. Причина: ${error.message}`
      );
    }

    return createToolResponse(
      `❌ Неизвестная ошибка при получении списка проектов.`
    );
  }
};

export const getProjectsTool = {
  name: ToolNames.GET_PROJECTS,
  title: "Получение списка проектов",
  description: "Получает список всех проектов пользователя",
  inputSchema: {},
  handler,
};
