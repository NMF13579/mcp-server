export interface CreateFirewallRuleRequestDto {
  protocol: string;
  direction: string;
  port_from?: number;
  port_to?: number;
  source_ip?: string;
}
