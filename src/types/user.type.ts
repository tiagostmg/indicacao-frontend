export interface User {
  id: number;
  name: string;
  email: string;
  referral_code: string;
  points: number;
  referred_by: string | null;
}
