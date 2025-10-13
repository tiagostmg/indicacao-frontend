export interface CreateUserDto {
  name: string;
  email: string;
  password: string;
  referral_code_used?: string | null;
}
