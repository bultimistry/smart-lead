import api from "./axios";

export const getLeads = async (
  params: string
) => {

  const response = await api.get(
    `/leads?${params}`
  );

  return response.data;
};

export const createLead = async (
  data: {
    name: string;
    email: string;
    status: string;
    source: string;
  }
) => {

  const response = await api.post(
    "/leads",
    data
  );

  return response.data;
};

export const deleteLead = async (
  id: string
) => {

  const response = await api.delete(
    `/leads/${id}`
  );

  return response.data;
};