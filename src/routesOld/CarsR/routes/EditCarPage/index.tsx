import CarForm from "@/modules/Cars/components/Form/CarForm";
import type { Car } from "@/modules/Cars/types";
import CarFormSkeleton from "@/modules/Cars/components/Form/CarFormSkeleton";
import { baseUrl } from "@/shared/constants";
import useFetch from "@/shared/hooks/useFetch";
import { getRouteApi, useRouter } from "@tanstack/react-router";

export default function EditCarPage() {
  const router = useRouter();
  const { useParams, useLoaderData } = getRouteApi("/cars/edit/$id");
  const car = useLoaderData();
  const { id } = useParams();

  const { mutate } = useFetch<Car, Omit<Car, "id">>(`${baseUrl}/${id}`, {
    method: "PATCH",
    showSuccessToast: true,
    successMessage: "Машина успешно обновлена!",
  });

  const handleSubmit = async (data: Omit<Car, "id">) => {
    await mutate(data);
    router.navigate({ to: "/cars" });
  };

  if (!car) {
    return <CarFormSkeleton />;
  }

  return (
    <div className="max-w-md mx-auto mt-8">
      <h1 className="text-2xl font-bold mb-4">{id} - useParams</h1>
      <CarForm initialData={car} onSubmit={handleSubmit} />
    </div>
  );
}
