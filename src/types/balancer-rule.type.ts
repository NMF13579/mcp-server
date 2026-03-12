export interface BalancerRule {
  id: string;
  balancer_id: string;
  protocol: string;
  port: number;
  backend_port: number;
  created_at: string;
}
