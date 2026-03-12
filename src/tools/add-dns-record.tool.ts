import { z } from "zod";
import { createToolResponse } from "../utils";
import { ToolNames } from "../types/tool-names.enum";
import { addDnsRecordAction } from "../actions/add-dns-record.action";

const inputSchema = {
  fqdn: z
    .string({
      description: "Доменное имя",
    })
    .regex(
      /^[a-z0-9]([a-z0-9\-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9\-]{0,61}[a-z0-9])?)*$/i,
      "Некорректное доменное имя"
    )
    .describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - доменное имя"),

  type: z
    .enum(["A", "AAAA", "CNAME", "MX", "TXT", "NS", "SRV", "CAA"])
    .describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - тип DNS записи"),

  name: z
    .string({
      description: "Имя записи (например: '@' для корневого домена или 'www')",
    })
    .min(1, "Имя записи не может быть пустым")
    .describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - имя DNS записи"),

  value: z
    .string({
      description:
        "Значение записи (IP адрес для A, имя хоста для CNAME и т.д.)",
    })
    .min(1, "Значение записи не может быть пустым")
    .describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - значение DNS записи"),

  priority: z
    .number({
      description: "Приоритет (для MX и SRV записей)",
    })
    .int()
    .min(0)
    .max(65535)
    .optional()
    .describe("НЕ ОБЯЗАТЕЛЬНОЕ ПОЛЕ - приоритет"),

  ttl: z
    .number({
      description: "Time To Live (время кеширования) в секундах",
    })
    .int()
    .min(60)
    .max(2592000)
    .optional()
    .describe("НЕ ОБЯЗАТЕЛЬНОЕ ПОЛЕ - TTL (по умолчанию: 3600)"),
};

const handler = async (params: {
  fqdn: string;
  type: string;
  name: string;
  value: string;
  priority?: number;
  ttl?: number;
}) => {
  try {
    const record = await addDnsRecordAction(
      params.fqdn,
      params.type,
      params.name,
      params.value,
      params.priority,
      params.ttl
    );

    if (!record) {
      return createToolResponse(
        `❌ Не удалось добавить DNS запись для домена "${params.fqdn}"`
      );
    }

    return createToolResponse(`✅ DNS запись для домена "${
      params.fqdn
    }" успешно добавлена!

📋 Детали созданной DNS записи:
• Доменное имя: ${params.fqdn}
• Тип: ${record.type}
• Имя: ${record.name}
• Значение: ${record.value}
${record.priority !== undefined ? `• Приоритет: ${record.priority}` : ""}
${record.ttl !== undefined ? `• TTL: ${record.ttl}` : ""}

🎉 DNS запись добавлена!`);
  } catch (error) {
    if (error instanceof Error) {
      return createToolResponse(
        `❌ Ошибка добавления DNS записи. Причина: ${error.message}`
      );
    }
    return createToolResponse(
      `❌ Неизвестная ошибка при добавлении DNS записи`
    );
  }
};

export const addDnsRecordTool = {
  name: ToolNames.ADD_DNS_RECORD,
  title: "Добавление DNS записи",
  description: "Добавляет DNS запись к домену",
  inputSchema,
  handler,
};
