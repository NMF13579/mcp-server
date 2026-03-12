import { createToolResponse } from "../utils";
import { getBucketsAction } from "../actions/get-buckets.action";
import { ToolNames } from "../types/tool-names.enum";

const handler = async () => {
  try {
    const buckets = await getBucketsAction();

    if (!buckets || buckets.length === 0) {
      return createToolResponse(
        `💡 S3 бакеты не найдены. Создайте первый бакет с помощью tool ${ToolNames.CREATE_BUCKET}`
      );
    }

    return createToolResponse(`📋 Список S3 бакетов:

${JSON.stringify(buckets, null, 2)}

💡 Всего бакетов: ${buckets.length}

🎉 Список S3 бакетов успешно получен!`);
  } catch (error) {
    if (error instanceof Error) {
      return createToolResponse(
        `❌ Ошибка при получении списка S3 бакетов. Причина: ${error.message}`
      );
    }

    return createToolResponse(
      `❌ Неизвестная ошибка при получении списка S3 бакетов.`
    );
  }
};

export const getBucketsTool = {
  name: ToolNames.GET_BUCKETS,
  title: "Получение списка S3 бакетов",
  description: "Получает список всех S3 бакетов пользователя",
  inputSchema: {},
  handler,
};
