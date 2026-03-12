import { AvailabilityZones } from "./availability-zones.enum";

export interface Server {
  id: string;
  name: string;
  status: string;
  cpu: number;
  ram: number;
  disk: number;
  os?: string;
  ip_address: string;
  is_public: boolean;
  availability_zone: AvailabilityZones;
  created_at: string;
  updated_at: string;
}
