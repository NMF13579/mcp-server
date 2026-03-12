import { serversApiClient } from "../api/servers";
import { Server } from "../types/server.type";
import { AvailabilityZones } from "../types/availability-zones.enum";

export const createServerAction = async (
  name: string,
  presetId: number,
  availabilityZone: AvailabilityZones,
  sshKeyId?: string,
  os?: string,
  comment?: string
): Promise<Server> => {
  return await serversApiClient.createServer({
    name,
    preset_id: presetId,
    availability_zone: availabilityZone,
    ssh_key_id: sshKeyId,
    os,
    comment,
  });
};
