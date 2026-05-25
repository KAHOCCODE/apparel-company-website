import { supabase } from "@/lib/supabase";

export type CreateContactMessageInput = {
  fullName: string;
  phone: string;
  email: string;
  message: string;
};

export async function createContactMessage(data: CreateContactMessageInput) {
  const { error } = await supabase.from("contact_messages").insert({
    full_name: data.fullName,
    phone: data.phone,
    email: data.email,
    message: data.message,
  });

  if (error) {
    throw new Error(error.message);
  }
}