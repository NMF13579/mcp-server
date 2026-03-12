export interface CreateBucketRequestDto {
  name: string;
  region?: string;
  is_public?: boolean;
}
