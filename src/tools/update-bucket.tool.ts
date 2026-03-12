import { z } from "zod";
import { createToolResponse } from "../utils";
import { updateBucketAction } from "../actions/update-bucket.action";

const inputSchema = {
  bucket_id: z
    .string({
      description: "ID S3 бакета для обновления",
    })
    .min(1, "ID бакета не может быть пустым")
    .describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - ID S3 бакета"),

  is_public: z
    .boolean({
      description: "Делать ли бакет публичным",
    })
    .describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - статус публичного доступа"),
};

const handler = async (params: { bucket_id: string; is_public: boolean }) => {
  try {
    const bucket = await updateBucketAction(params.bucket_id, params.is_public);

    if (!bucket) {
      return createToolResponse(
        `❌ Не удалось обновить S3 бакет с ID "${params.bucket_id}"`
      );
    }

    return createToolResponse(`✅ S3 бакет "${
      bucket.name
    }" успешно обновлен!

📋 Обновленные параметры:
• Название: ${bucket.name}
• ID: ${bucket.id}
• Публичный доступ: ${bucket.is_public ? "✅ Да" : "❌ Нет"}

🎉 S3 бакет обновлен!`);
  } catch (error) {
    if (error instanceof Error) {
      return createToolResponse(
        `❌ Ошибка обновления S3 бакета. Причина: ${error.message}`
      );
    }
    return createToolResponse(
      `❌ Неизвестная ошибка при обновлении S3 бакета`
    );
  }
};

export const updateBucketTool = {
  name: "update_bucket",
  title: "Обновление S3 бакета",
  description: "Обновляет параметры S3 бакета",
  inputSchema,
  handler,
};
