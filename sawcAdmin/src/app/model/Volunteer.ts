export interface Volunteer {
  id: number;

  title?: string;
  firstName?: string;
  lastName?: string;
  role?: string;

  email?: string;
  phone?: string;
  availability?: string;
  linkedGroup?: number;

  address?: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;

  skills?: string;
  workAreas?: string;

  website?: string | null;
  instagram?: string | null;
  facebook?: string | null;

  avatar?: string;
  gallery?: string[];

  status?: 'approved' | 'pending' | 'rejected';
}
