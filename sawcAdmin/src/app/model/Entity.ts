
export interface Entity {
  
  id: number;
  email: string;
  status: 'approved' | 'pending' | 'rejected';

  name?: string;
  location?: string;
  isNew?: boolean;
  logo?:any
  
}

 
