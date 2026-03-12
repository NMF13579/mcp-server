import { z } from "zod";
import { createToolResponse } from "../utils";
import { ToolNames } from "../types/tool-names.enum";
import { createDomainAction } from "../actions/create-domain.action";

const inputSchema = {
  fqdn: z
    .string({
      description: "Доменное имя (например: 'example.com')",
    })
    .min(4, "Название домена слишком короткое")
    .regex(
      /^[a-z0-9]([a-z0-9\-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9\-]{0,61}[a-z0-9])?)*$/i,
      "Некорректное доменное имя"
    )
    .describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - доменное имя (FQDN)"),
};

const handler = async (params: { fqdn: string }) => {
  try {
    const domain = await createDomainAction(params.fqdn);

    if (!domain) {
      return createToolResponse(
        `❌ Не удалось создать домен "${params.fqdn}"`
      );
    }

    return createToolResponse(`✅ Домен "${
      domain.fqdn
    }" успешно создан в Timeweb Cloud!

📋 Детали созданного домена:
• Доменное имя: ${domain.fqdn}
• ID: ${domain.id}
• Техподдержка: ${domain.is_techsupport ? "✅ Да" : "❌ Нет"}
• Премиум: ${domain.is_premium ? "✅ Да" : "❌ Нет"}
• Дата истечения: ${new Date(domain.expiration_date).toLocaleString("ru-RU")}

🎉 Домен готов к использованию! Настройте DNS записи с помощью tool ${ToolNames.ADD_DNS_RECORD}`);
  } catch (error) {
    if (error instanceof Error) {
      return createToolResponse(
        `❌ Ошибка создания домена. Причина: ${error.message}`
      );
    }
    return createToolResponse(`❌ Неизвестная ошибка при создании домена`);
  }
};

export const createDomainTool = {
  name: ToolNames.CREATE_DOMAIN,
  title: "Создание домена",
  description: "Создает новый домен в Timeweb Cloud",
  inputSchema,
  handler,
};
