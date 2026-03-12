import { s3ApiClient } from "../api/s3";
import { Bucket } from "../types/bucket.type";

export const createBucketAction = async (
  name: string,
  region?: string,
  isPublic?: boolean
): Promise<Bucket> => {
  return await s3ApiClient.createBucket({
    name,
    region,
    is_public: isPublic,
  });
};
