export interface CreateBalancerRuleRequestDto {
  protocol: string;
  port: number;
  backend_port: number;
}
