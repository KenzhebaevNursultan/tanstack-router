import { baseUrl } from "@/shared/constants";
// import { redirect, type ActionFunctionArgs } from "react-router-dom";
import { toast } from "sonner";

export async function editCarAction({ request, params }: any) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  try {
    const response = await fetch(`${baseUrl}/${params.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || `HTTP error! Status: ${response.status}`);
    }

    toast.success("Машина успешно обновлена!");
    // return redirect("/cars");
  } catch (error) {
    toast.error(
      error instanceof Error ? error.message : "Ошибка при обновлении"
    );
    return { error: error instanceof Error ? error.message : "Unknown error" };
  }
}
