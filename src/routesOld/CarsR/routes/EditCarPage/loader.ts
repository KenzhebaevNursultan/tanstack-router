import { baseUrl } from "@/shared/constants";
import type { LoaderFunctionArgs } from "";

export async function editCarLoader({ params }: LoaderFunctionArgs) {
  // ошибка
  // const token = localStorage.getItem("www");
  // if (!token) return redirect("/cars");

  // ошибка
  //   if (!res.ok) throw new Error("Ошибка загрузки");
  const response = await fetch(`${baseUrl}/${params.id}`);

  if (!response.ok) {
    throw new Error(`Не удалось загрузить машину: ${response.status}`);
  }

  const car = await response.json();
  return { car };
}
