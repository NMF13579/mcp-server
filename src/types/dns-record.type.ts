export interface DnsRecord {
  id: string;
  type: string;
  name: string;
  value: string;
  priority?: number;
  ttl?: number;
  created_at: string;
}
