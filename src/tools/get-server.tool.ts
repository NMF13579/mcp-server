import { z } from "zod";
import { createToolResponse } from "../utils";
import { getServerAction } from "../actions/get-server.action";

const inputSchema = {
  server_id: z
    .string({
      description: "ID сервера",
    })
    .min(1, "ID сервера не может быть пустым")
    .describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - ID сервера"),
};

const handler = async (params: { server_id: string }) => {
  try {
    const server = await getServerAction(params.server_id);

    if (!server) {
      return createToolResponse(
        `❌ Сервер с ID "${params.server_id}" не найден`
      );
    }

    return createToolResponse(`📋 Информация о сервере:

${JSON.stringify(server, null, 2)}

🎉 Информация успешно получена!`);
  } catch (error) {
    if (error instanceof Error) {
      return createToolResponse(
        `❌ Ошибка при получении информации о сервере. Причина: ${error.message}`
      );
    }

    return createToolResponse(
      `❌ Неизвестная ошибка при получении информации о сервере.`
    );
  }
};

export const getServerTool = {
  name: "get_server",
  title: "Получение информации о сервере",
  description: "Получает подробную информацию о конкретном сервере по его ID",
  inputSchema,
  handler,
};
