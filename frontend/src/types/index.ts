export interface WorkshopDetail {
  ageGroup: string;
  duration: string;
  mode: string;
  fee: string;
  startDate: string;
}

export interface Workshop {
  title: string;
  tagline: string;
  description: string;
  details: WorkshopDetail;
}

export interface LearningOutcome {
  id: string;
  text: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface EnquiryFormData {
  name: string;
  email: string;
  phone: string;
}

export type EnquiryFormErrors = Partial<Record<keyof EnquiryFormData, string>>;

export interface EnquiryApiResponse {
  success: boolean;
  message: string;
  data?: EnquiryFormData & { _id: string; createdAt: string };
}