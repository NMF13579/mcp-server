import { z } from "zod";
import { createToolResponse } from "../utils";
import { deleteDomainAction } from "../actions/delete-domain.action";

const inputSchema = {
  fqdn: z
    .string({
      description: "Доменное имя для удаления",
    })
    .regex(
      /^[a-z0-9]([a-z0-9\-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9\-]{0,61}[a-z0-9])?)*$/i,
      "Некорректное доменное имя"
    )
    .describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - доменное имя (FQDN)"),
};

const handler = async (params: { fqdn: string }) => {
  try {
    await deleteDomainAction(params.fqdn);

    return createToolResponse(`✅ Домен "${
      params.fqdn
    }" успешно удален!

⚠️  Домен больше недоступен.

🎉 Домен удален!`);
  } catch (error) {
    if (error instanceof Error) {
      return createToolResponse(
        `❌ Ошибка удаления домена. Причина: ${error.message}`
      );
    }
    return createToolResponse(`❌ Неизвестная ошибка при удалении домена`);
  }
};

export const deleteDomainTool = {
  name: "delete_domain",
  title: "Удаление домена",
  description: "Удаляет домен из Timeweb Cloud",
  inputSchema,
  handler,
};
