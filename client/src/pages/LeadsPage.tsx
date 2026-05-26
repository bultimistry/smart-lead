import { useQuery } from
"@tanstack/react-query";

import {
  getLeads,
} from "../api/leadApi";

function LeadsPage() {

  const {
    data,
    isLoading,
  } = useQuery({
    queryKey: ["leads"],
    queryFn: () => getLeads("page=1"),
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-6">
        Leads Dashboard
      </h1>

      <div className="space-y-4">

        {data?.data?.leads?.map(
          (lead: any) => (

            <div
              key={lead._id}
              className="border p-4 rounded"
            >

              <h2 className="font-bold">
                {lead.name}
              </h2>

              <p>{lead.email}</p>

              <p>{lead.status}</p>

              <p>{lead.source}</p>

            </div>
          )
        )}
      </div>
    </div>
  );
}

export default LeadsPage;