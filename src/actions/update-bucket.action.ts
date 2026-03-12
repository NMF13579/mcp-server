import { s3ApiClient } from "../api/s3";
import { Bucket } from "../types/bucket.type";

export const updateBucketAction = async (
  bucketId: string,
  isPublic?: boolean
): Promise<Bucket> => {
  return await s3ApiClient.updateBucket(bucketId, {
    is_public: isPublic,
  });
};
