import { z } from "zod";
import { createToolResponse } from "../utils";
import { ToolNames } from "../types/tool-names.enum";
import { createSshKeyAction } from "../actions/create-ssh-key.action";

const inputSchema = {
  name: z
    .string({
      description: "Название SSH ключа (например: 'my-server-key')",
    })
    .min(1, "Название не может быть пустым")
    .max(255, "Название слишком длинное (максимум 255 символов)")
    .describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - название SSH ключа"),

  public_key: z
    .string({
      description:
        "Содержимое публичного SSH ключа (формат: ssh-rsa AAAA... или ssh-ed25519 AAAA...)",
    })
    .min(10, "SSH ключ слишком короткий")
    .describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - содержимое публичного SSH ключа"),
};

const handler = async (params: { name: string; public_key: string }) => {
  try {
    const key = await createSshKeyAction(params.name, params.public_key);

    if (!key) {
      return createToolResponse(
        `❌ Не удалось создать SSH ключ "${params.name}" в Timeweb Cloud`
      );
    }

    return createToolResponse(`✅ SSH ключ "${
      key.name
    }" успешно создан в Timeweb Cloud!

📋 Детали созданного ключа:
• Название: ${key.name}
• ID: ${key.id}
• Fingerprint: ${key.fingerprint}
• Дата создания: ${new Date(key.created_at).toLocaleString("ru-RU")}

🎉 SSH ключ готов к использованию!`);
  } catch (error) {
    if (error instanceof Error) {
      return createToolResponse(
        `❌ Ошибка создания SSH ключа. Причина: ${error.message}`
      );
    }
    return createToolResponse(`❌ Неизвестная ошибка при создании SSH ключа`);
  }
};

export const createSshKeyTool = {
  name: ToolNames.CREATE_SSH_KEY,
  title: "Создание SSH ключа",
  description: "Создает новый SSH ключ в Timeweb Cloud",
  inputSchema,
  handler,
};
