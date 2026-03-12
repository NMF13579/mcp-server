import { z } from "zod";
import { createToolResponse } from "../utils";
import { ToolNames } from "../types/tool-names.enum";
import { createBucketAction } from "../actions/create-bucket.action";

const inputSchema = {
  name: z
    .string({
      description: "Название бакета (только латиница, цифры и дефисы)",
    })
    .min(3, "Название должно содержать минимум 3 символа")
    .max(63, "Название слишком длинное (максимум 63 символа)")
    .regex(
      /^[a-z0-9\-]+$/,
      "Название может содержать только латиницу (нижний регистр), цифры и дефисы"
    )
    .describe("ОБЯЗАТЕЛЬНОЕ ПОЛЕ - название S3 бакета"),

  region: z
    .string({
      description: "Регион бакета (например: 'ru-1', 'nl-1')",
    })
    .optional()
    .describe("НЕ ОБЯЗАТЕЛЬНОЕ ПОЛЕ - регион бакета"),

  is_public: z
    .boolean({
      description: "Делать ли бакет публичным",
    })
    .default(false)
    .describe("НЕ ОБЯЗАТЕЛЬНОЕ ПОЛЕ - публичный доступ (по умолчанию: false)"),
};

const handler = async (params: {
  name: string;
  region?: string;
  is_public?: boolean;
}) => {
  try {
    const bucket = await createBucketAction(
      params.name,
      params.region,
      params.is_public
    );

    if (!bucket) {
      return createToolResponse(
        `❌ Не удалось создать S3 бакет "${params.name}"`
      );
    }

    return createToolResponse(`✅ S3 бакет "${
      bucket.name
    }" успешно создан!

📋 Детали созданного бакета:
• Название: ${bucket.name}
• ID: ${bucket.id}
• Регион: ${bucket.region}
• Публичный доступ: ${bucket.is_public ? "✅ Да" : "❌ Нет"}
• Создан: ${new Date(bucket.created_at).toLocaleString("ru-RU")}

🎉 S3 бакет готов к использованию!`);
  } catch (error) {
    if (error instanceof Error) {
      return createToolResponse(
        `❌ Ошибка создания S3 бакета. Причина: ${error.message}`
      );
    }
    return createToolResponse(`❌ Неизвестная ошибка при создании S3 бакета`);
  }
};

export const createBucketTool = {
  name: ToolNames.CREATE_BUCKET,
  title: "Создание S3 бакета",
  description: "Создает новый S3 бакет в Timeweb Cloud",
  inputSchema,
  handler,
};
