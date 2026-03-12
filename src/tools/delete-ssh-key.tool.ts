import { z } from "zod";
import { createToolResponse } from "../utils";
import { deleteSshKeyAction } from "../actions/delete-ssh-key.action";

const inputSchema = {
  key_id: z
    .string({
      description: "ID SSH ключа для удаления",
    })
    .uuid("ID ключа должен быть валидным UUID")
    .describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - ID SSH ключа"),
};

const handler = async (params: { key_id: string }) => {
  try {
    await deleteSshKeyAction(params.key_id);

    return createToolResponse(`✅ SSH ключ с ID "${
      params.key_id
    }" успешно удален!

⚠️  Убедитесь, что этот ключ больше не используется на серверах.

🎉 SSH ключ удален!`);
  } catch (error) {
    if (error instanceof Error) {
      return createToolResponse(
        `❌ Ошибка удаления SSH ключа. Причина: ${error.message}`
      );
    }
    return createToolResponse(`❌ Неизвестная ошибка при удалении SSH ключа`);
  }
};

export const deleteSshKeyTool = {
  name: "delete_ssh_key",
  title: "Удаление SSH ключа",
  description: "Удаляет SSH ключ по его ID",
  inputSchema,
  handler,
};
