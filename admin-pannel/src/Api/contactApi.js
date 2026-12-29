import baseApi from './baseApi';

export async function getContacts(params = {}) {
  const { data } = await baseApi.get('/contacts', { params });
  return data;
}

export async function getContactById(id) {
  const { data } = await baseApi.get(`/contacts/${id}`);
  return data;
}

export async function updateContactStatus(id, status) {
  const { data } = await baseApi.patch(`/contacts/${id}/status`, { status });
  return data;
}

export async function deleteContact(id) {
  const { data } = await baseApi.delete(`/contacts/${id}`);
  return data;
}
