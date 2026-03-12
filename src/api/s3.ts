import { BaseApiClient } from "./client";
import { Bucket } from "../types/bucket.type";
import { CreateBucketRequestDto } from "../types/dto/create-bucket-request.dto";
import { CreateBucketResponseDto } from "../types/dto/create-bucket-response.dto";
import { GetBucketsResponseDto } from "../types/dto/get-buckets-response.dto";
import { UpdateBucketRequestDto } from "../types/dto/update-bucket-request.dto";

/**
 * API клиент для работы с S3 хранилищем Timeweb Cloud
 */
export class S3ApiClient extends BaseApiClient {
  /**
   * Получить список S3 бакетов
   */
  async getBuckets(): Promise<Bucket[]> {
    const response = await this.get<GetBucketsResponseDto>(
      "/api/v1/storages/buckets"
    );
    return response.buckets;
  }

  /**
   * Создать новый S3 бакет
   */
  async createBucket(params: CreateBucketRequestDto): Promise<Bucket> {
    const response = await this.post<CreateBucketResponseDto>(
      "/api/v1/storages/buckets",
      params
    );
    return response.bucket;
  }

  /**
   * Удалить S3 бакет по ID
   */
  async deleteBucket(bucketId: string): Promise<void> {
    await this.delete<void>(`/api/v1/storages/buckets/${bucketId}`);
  }

  /**
   * Обновить настройки S3 бакета
   */
  async updateBucket(
    bucketId: string,
    params: UpdateBucketRequestDto
  ): Promise<Bucket> {
    return await this.patch<Bucket>(
      `/api/v1/storages/buckets/${bucketId}`,
      params
    );
  }
}

export const s3ApiClient: S3ApiClient = new S3ApiClient();
