import { s3ApiClient } from "../api/s3";

export const getBucketsAction = async () => {
  return await s3ApiClient.getBuckets();
};
