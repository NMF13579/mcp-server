import { z } from "zod";
import { createToolResponse } from "../utils";
import { performServerActionAction } from "../actions/perform-server-action.action";
import { ServerActions } from "../types/server-action.enum";

const inputSchema = {
  server_id: z
    .string({
      description: "ID сервера",
    })
    .min(1, "ID сервера не может быть пустым")
    .describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - ID сервера"),

  action: z.nativeEnum(ServerActions)
    .describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - действие (start/stop/reboot/clone/force_reboot)"),
};

const handler = async (params: {
  server_id: string;
  action: ServerActions;
}) => {
  try {
    await performServerActionAction(params.server_id, params.action);

    const actionLabels: Record<ServerActions, string> = {
      [ServerActions.START]: "запущен",
      [ServerActions.STOP]: "остановлен",
      [ServerActions.REBOOT]: "перезагружен",
      [ServerActions.CLONE]: "клонирован",
      [ServerActions.FORCE_REBOOT]: "принудительно перезагружен",
    };

    return createToolResponse(`✅ Сервер успешно ${
      actionLabels[params.action]
    }!

📋 Детали действия:
• ID сервера: ${params.server_id}
• Действие: ${params.action}

🎉 Действие выполнено!`);
  } catch (error) {
    if (error instanceof Error) {
      return createToolResponse(
        `❌ Ошибка выполнения действия над сервером. Причина: ${error.message}`
      );
    }
    return createToolResponse(
      `❌ Неизвестная ошибка при выполнении действия над сервером`
    );
  }
};

export const performServerActionTool = {
  name: "perform_server_action",
  title: "Действие над сервером",
  description:
    "Выполняет действие над сервером (запуск, остановка, перезагрузка, клонирование)",
  inputSchema,
  handler,
};
