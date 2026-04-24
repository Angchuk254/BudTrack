

export interface RegistrationRequest {
  id: string;
  tenant: string;
  email: string;
  first_name: string;
  last_name: string;
  phone: string;
  company_name: string;
  message: string;
  status: 'pending' | 'approved' | 'rejected';
  email_verified: boolean;
  reviewed_by: string | null;
  reviewed_at: string | null;
  rejection_reason: string | null;
  created_at: string;
}