import { AvailabilityZones } from "../availability-zones.enum";

export interface CreateServerRequestDto {
  name: string;
  preset_id: number;
  availability_zone: AvailabilityZones;
  ssh_key_id?: string;
  os?: string;
  comment?: string;
}
