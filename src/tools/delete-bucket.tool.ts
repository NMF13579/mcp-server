import { z } from "zod";
import { createToolResponse } from "../utils";
import { deleteBucketAction } from "../actions/delete-bucket.action";

const inputSchema = {
  bucket_id: z
    .string({
      description: "ID S3 бакета для удаления",
    })
    .min(1, "ID бакета не может быть пустым")
    .describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - ID S3 бакета"),
};

const handler = async (params: { bucket_id: string }) => {
  try {
    await deleteBucketAction(params.bucket_id);

    return createToolResponse(`✅ S3 бакет с ID "${
      params.bucket_id
    }" успешно удален!

⚠️  Убедитесь, что бакет пуст перед удалением.

🎉 S3 бакет удален!`);
  } catch (error) {
    if (error instanceof Error) {
      return createToolResponse(
        `❌ Ошибка удаления S3 бакета. Причина: ${error.message}`
      );
    }
    return createToolResponse(
      `❌ Неизвестная ошибка при удалении S3 бакета`
    );
  }
};

export const deleteBucketTool = {
  name: "delete_bucket",
  title: "Удаление S3 бакета",
  description: "Удаляет S3 бакет по его ID",
  inputSchema,
  handler,
};
