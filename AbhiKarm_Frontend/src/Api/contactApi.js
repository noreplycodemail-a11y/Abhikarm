import baseApi from './baseApi';

export async function submitContactInquiry(payload) {
  const { data } = await baseApi.post('/contacts', payload);
  return data;
}
