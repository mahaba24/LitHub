import type { GeoPoint } from '@/types/geo';

export type UserProfile = {
  uid: string;
  // No email: users docs are public to signed-in users. Use the Firebase Auth
  // user's own `email` for the signed-in account.
  displayName: string;
  location: GeoPoint | null;
  createdAt: number;
  // Maintained server-side only, by the recalculateTrustScore Cloud
  // Function — never written directly by the client.
  trustScore: number;
  completedReturns: number;
  reviewCount: number;
  averageRating: number;
};
