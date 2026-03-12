import { z } from "zod";
import { createToolResponse } from "../utils";
import { ToolNames } from "../types/tool-names.enum";
import { addResourceToProjectAction } from "../actions/add-resource-to-project.action";

const inputSchema = {
  project_id: z
    .string({
      description: "ID проекта",
    })
    .uuid("ID проекта должен быть валидным UUID")
    .describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - ID проекта"),

  resource_id: z
    .string({
      description:
        "ID ресурса (сервер, база данных, приложение и т.д.)",
    })
    .min(1, "ID ресурса не может быть пустым")
    .describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - ID ресурса"),

  resource_type: z
    .string({
      description:
        "Тип ресурса (например: 'server', 'database', 'app', 'floating_ip', 'vpc' и т.д.)",
    })
    .min(1, "Тип ресурса не может быть пустым")
    .describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - тип ресурса"),
};

const handler = async (params: {
  project_id: string;
  resource_id: string;
  resource_type: string;
}) => {
  try {
    await addResourceToProjectAction(
      params.project_id,
      params.resource_id,
      params.resource_type
    );

    return createToolResponse(`✅ Ресурс успешно добавлен в проект!

📋 Детали:
• ID проекта: ${params.project_id}
• ID ресурса: ${params.resource_id}
• Тип ресурса: ${params.resource_type}

🎉 Ресурс теперь связан с проектом!`);
  } catch (error) {
    if (error instanceof Error) {
      return createToolResponse(
        `❌ Ошибка добавления ресурса в проект. Причина: ${error.message}`
      );
    }
    return createToolResponse(
      `❌ Неизвестная ошибка при добавлении ресурса в проект`
    );
  }
};

export const addResourceToProjectTool = {
  name: ToolNames.ADD_RESOURCE_TO_PROJECT,
  title: "Добавление ресурса в проект",
  description: "Добавляет ресурс (сервер, БД и т.д.) в проект",
  inputSchema,
  handler,
};
