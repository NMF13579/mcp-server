import { z } from "zod";
import { createToolResponse } from "../utils";
import { ToolNames } from "../types/tool-names.enum";
import { createProjectAction } from "../actions/create-project.action";

const inputSchema = {
  name: z
    .string({
      description: "Название проекта (например: 'My Web App')",
    })
    .min(1, "Название не может быть пустым")
    .max(255, "Название слишком длинное (максимум 255 символов)")
    .describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - название проекта"),

  description: z
    .string({
      description: "Описание проекта",
    })
    .max(500, "Описание слишком длинное (максимум 500 символов)")
    .optional()
    .describe("НЕ ОБЯЗАТЕЛЬНОЕ ПОЛЕ - описание проекта"),
};

const handler = async (params: { name: string; description?: string }) => {
  try {
    const project = await createProjectAction(params.name, params.description);

    if (!project) {
      return createToolResponse(
        `❌ Не удалось создать проект "${params.name}" в Timeweb Cloud`
      );
    }

    return createToolResponse(`✅ Проект "${
      project.name
    }" успешно создан в Timeweb Cloud!

📋 Детали созданного проекта:
• Название: ${project.name}
• ID: ${project.id}
${project.description ? `• Описание: ${project.description}` : ""}
• Создан: ${new Date(project.created_at).toLocaleString("ru-RU")}

🎉 Проект готов к использованию!`);
  } catch (error) {
    if (error instanceof Error) {
      return createToolResponse(
        `❌ Ошибка создания проекта. Причина: ${error.message}`
      );
    }
    return createToolResponse(`❌ Неизвестная ошибка при создании проекта`);
  }
};

export const createProjectTool = {
  name: ToolNames.CREATE_PROJECT,
  title: "Создание проекта",
  description: "Создает новый проект в Timeweb Cloud",
  inputSchema,
  handler,
};
