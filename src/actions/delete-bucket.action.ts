import { s3ApiClient } from "../api/s3";

export const deleteBucketAction = async (bucketId: string): Promise<void> => {
  await s3ApiClient.deleteBucket(bucketId);
};
