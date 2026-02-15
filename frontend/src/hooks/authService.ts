import axiosClient from "../utils/axiosClient";

export interface SyncUserPayload {
  clerkId: string;
  email?: string;
  firstName?: string | null;
  lastName?: string | null;
  imageUrl?: string | null;
  phoneNumber?: string | null;
  provider?: string | null;
}

export const syncUserWithBackend = (data: SyncUserPayload) => {
  return axiosClient.post("/auth/sync", data);
};
