export interface FirewallRule {
  id: string;
  group_id: string;
  protocol: string;
  direction: string;
  port_from?: number;
  port_to?: number;
  source_ip?: string;
  created_at: string;
}
