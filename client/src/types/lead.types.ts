export interface Lead {
  _id: string;
  name: string;
  email: string;
  status:
    | "New"
    | "Contacted"
    | "Qualified"
    | "Lost";

  source:
    | "Website"
    | "Instagram"
    | "Referral";

  createdAt: string;
}

export interface LeadsResponse {
  success: boolean;

  data: {
    leads: Lead[];

    pagination: {
      total: number;
      page: number;
      pages: number;
      limit: number;
    };
  };
}