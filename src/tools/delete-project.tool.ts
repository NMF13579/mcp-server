import { z } from "zod";
import { createToolResponse } from "../utils";
import { deleteProjectAction } from "../actions/delete-project.action";

const inputSchema = {
  project_id: z
    .string({
      description: "ID проекта для удаления",
    })
    .uuid("ID проекта должен быть валидным UUID")
    .describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - ID проекта"),
};

const handler = async (params: { project_id: string }) => {
  try {
    await deleteProjectAction(params.project_id);

    return createToolResponse(`✅ Проект с ID "${
      params.project_id
    }" успешно удален!

⚠️  Все ресурсы в этом проекте также удалены.

🎉 Проект удален!`);
  } catch (error) {
    if (error instanceof Error) {
      return createToolResponse(
        `❌ Ошибка удаления проекта. Причина: ${error.message}`
      );
    }
    return createToolResponse(`❌ Неизвестная ошибка при удалении проекта`);
  }
};

export const deleteProjectTool = {
  name: "delete_project",
  title: "Удаление проекта",
  description: "Удаляет проект по его ID",
  inputSchema,
  handler,
};
