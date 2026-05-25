import { supabase } from "@/lib/supabase";

export type CreateApplicationInput = {
  fullName: string;
  phone: string;
  email: string;
  position: string;
  message?: string;
  cvFile?: File;
};

function createSafeFileName(fileName: string) {
  const extension = fileName.split(".").pop();
  const nameWithoutExtension = fileName.replace(/\.[^/.]+$/, "");

  const safeName = nameWithoutExtension
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return `${safeName}-${Date.now()}.${extension}`;
}

export async function createApplication(data: CreateApplicationInput) {
  let cvPath: string | null = null;
  let cvFileName: string | null = null;

  if (data.cvFile) {
    const safeFileName = createSafeFileName(data.cvFile.name);
    const filePath = `applications/${safeFileName}`;

    const { error: uploadError } = await supabase.storage
      .from("candidate-cvs")
      .upload(filePath, data.cvFile, {
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      throw new Error(uploadError.message);
    }

    cvPath = filePath;
    cvFileName = data.cvFile.name;
  }

  const { error } = await supabase.from("job_applications").insert({
    full_name: data.fullName,
    phone: data.phone,
    email: data.email,
    position: data.position,
    message: data.message || null,
    cv_url: cvPath,
    cv_file_name: cvFileName,
  });

  if (error) {
    throw new Error(error.message);
  }
}