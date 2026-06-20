import type { EnquiryFormData, EnquiryApiResponse } from '../types';
import { workshop } from '../data/workshop';

const API_URL = import.meta.env.VITE_API_URL;

export async function submitEnquiry(data: EnquiryFormData): Promise<EnquiryApiResponse> {
  const response = await fetch(`${API_URL}/api/enquiry`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...data, workshop: workshop.title }),
  });

  const result: EnquiryApiResponse = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Something went wrong. Please try again.');
  }

  return result;
}