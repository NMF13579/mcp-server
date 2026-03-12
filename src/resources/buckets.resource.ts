import { ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import { ResourceNames } from "../types/resource-names.enum";
import { createResourceResponse } from "../utils";
import { getBucketsAction } from "../actions/get-buckets.action";
import { ToolNames } from "../types/tool-names.enum";

export const bucketsResource = {
  name: ResourceNames.BUCKETS,
  uri: "s3://buckets",
  template: new ResourceTemplate("s3://buckets", { list: undefined }),
  title: "Список S3 бакетов пользователя",
  description: "Список всех S3 бакетов пользователя в Timeweb Cloud",
  handler: async (uri: URL) => {
    try {
      const result = await getBucketsAction();

      if (!result || result.length === 0) {
        return createResourceResponse(
          uri.href,
          `Нет доступных S3 бакетов. Создайте первый бакет с помощью tool ${ToolNames.CREATE_BUCKET}`
        );
      }

      return createResourceResponse(uri.href, JSON.stringify(result, null, 2));
    } catch (error: unknown) {
      if (error instanceof Error) {
        return createResourceResponse(
          uri.href,
          `Не удалось получить список S3 бакетов. Причина: ${error.message}`
        );
      }

      return createResourceResponse(
        uri.href,
        `Не удалось получить список S3 бакетов`
      );
    }
  },
};
