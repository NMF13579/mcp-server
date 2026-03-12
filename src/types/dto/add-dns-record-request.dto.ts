export interface AddDnsRecordRequestDto {
  type: string;
  name: string;
  value: string;
  priority?: number;
  ttl?: number;
}
