import { z } from "zod";
import { createToolResponse } from "../utils";
import { deleteServerAction } from "../actions/delete-server.action";

const inputSchema = {
  server_id: z
    .string({
      description: "ID сервера для удаления",
    })
    .min(1, "ID сервера не может быть пустым")
    .describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - ID сервера"),
};

const handler = async (params: { server_id: string }) => {
  try {
    await deleteServerAction(params.server_id);

    return createToolResponse(`✅ Сервер с ID "${
      params.server_id
    }" успешно удален!

⚠️  Все данные на сервере будут удалены.

🎉 Сервер удален!`);
  } catch (error) {
    if (error instanceof Error) {
      return createToolResponse(
        `❌ Ошибка удаления сервера. Причина: ${error.message}`
      );
    }
    return createToolResponse(`❌ Неизвестная ошибка при удалении сервера`);
  }
};

export const deleteServerTool = {
  name: "delete_server",
  title: "Удаление сервера",
  description: "Удаляет облачный сервер по его ID",
  inputSchema,
  handler,
};
