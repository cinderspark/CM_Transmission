export interface BookingPayload {
  name: string;
  phone: string;
  service: string;
  date: string;
  email?: string;
  message?: string;
}

export interface BookingRecord extends BookingPayload {
  id?: string;
  created_at?: string;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  id?: string;
}

export interface QuoteEstimate {
  serviceId: string;
  vehicleType: string;
  urgency: "standard" | "urgent";
}
