import { z } from "zod";
import { createToolResponse } from "../utils";
import { ToolNames } from "../types/tool-names.enum";
import { createServerAction } from "../actions/create-server.action";
import { AvailabilityZones } from "../types/availability-zones.enum";
import { getServerPresetsAction } from "../actions/get-server-presets.action";
import { ResourceNames } from "../types/resource-names.enum";

const inputSchema = {
  name: z
    .string({
      description: "Название сервера",
    })
    .min(1, "Название не может быть пустым")
    .max(255, "Название слишком длинное")
    .describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - название сервера"),

  preset_id: z
    .number({
      description: `ID пресета сервера. АВТОМАТИЧЕСКИ запросить с помощью ресурса ${ResourceNames.SERVER_PRESETS} доступные пресеты.`,
    })
    .int("ID пресета должен быть целым числом")
    .positive("ID пресета должен быть положительным числом")
    .describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - ID пресета сервера"),

  availability_zone: z.nativeEnum(AvailabilityZones)
    .describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - зона доступности (spb-3, msk-1, amz-1, fra-1)"),

  ssh_key_id: z
    .string({
      description: `ID SSH ключа для подключения. Запросить с помощью ресурса ${ResourceNames.SSH_KEYS} или tool ${ToolNames.GET_SSH_KEYS}`,
    })
    .uuid("ID ключа должен быть валидным UUID")
    .optional()
    .describe("НЕ ОБЯЗАТЕЛЬНОЕ ПОЛЕ - ID SSH ключа"),

  os: z
    .string({
      description:
        "Операционная система (например: 'ubuntu', 'debian', 'centos')",
    })
    .optional()
    .describe("НЕ ОБЯЗАТЕЛЬНОЕ ПОЛЕ - операционная система"),

  comment: z
    .string({
      description: "Комментарий о сервере",
    })
    .max(200, "Комментарий слишком длинный")
    .optional()
    .describe("НЕ ОБЯЗАТЕЛЬНОЕ ПОЛЕ - комментарий"),
};

const handler = async (params: {
  name: string;
  preset_id: number;
  availability_zone: AvailabilityZones;
  ssh_key_id?: string;
  os?: string;
  comment?: string;
}) => {
  try {
    const server = await createServerAction(
      params.name,
      params.preset_id,
      params.availability_zone,
      params.ssh_key_id,
      params.os,
      params.comment
    );

    if (!server) {
      return createToolResponse(
        `❌ Не удалось создать сервер "${params.name}"`
      );
    }

    return createToolResponse(`✅ Сервер "${
      server.name
    }" успешно создан в Timeweb Cloud!

📋 Детали созданного сервера:
• Название: ${server.name}
• ID: ${server.id}
• Статус: ${server.status}
• IP адрес: ${server.ip_address}
• CPU: ${server.cpu} cores
• RAM: ${server.ram} GB
• Disk: ${server.disk} GB
• Зона доступности: ${server.availability_zone}
• Создан: ${new Date(server.created_at).toLocaleString("ru-RU")}

🎉 Сервер готов к использованию!`);
  } catch (error) {
    if (error instanceof Error) {
      return createToolResponse(
        `❌ Ошибка создания сервера. Причина: ${error.message}`
      );
    }
    return createToolResponse(`❌ Неизвестная ошибка при создании сервера`);
  }
};

export const createServerTool = {
  name: ToolNames.CREATE_SERVER,
  title: "Создание облачного сервера",
  description: "Создает новый облачный сервер в Timeweb Cloud",
  inputSchema,
  handler,
};
