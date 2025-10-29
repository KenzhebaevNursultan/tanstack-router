import CarForm from "@/modules/Cars/components/Form/CarForm";
import type { Car } from "@/modules/Cars/types";
// import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { baseUrl } from "@/shared/constants";
import useFetch from "@/shared/hooks/useFetch";
import { useRouter } from "@tanstack/react-router";

export default function CreateCarPage() {
  const router = useRouter();

  const { mutate, isLoading } = useFetch<Car, Omit<Car, "id">>(baseUrl, {
    method: "POST",
    showSuccessToast: true,
    successMessage: "Машина создана!",
  });

  const handleSubmit = async (data: Omit<Car, "id">) => {
    try {
      await mutate(data);
      router.navigate({ to: "/cars" });
    } catch (err: unknown) {
      toast.error(
        err instanceof Error ? err.message : "Произошла неизвестная ошибка"
      );
    }
  };

  return (
    <div className="max-w-md mx-auto mt-8">
      <CarForm onSubmit={handleSubmit} isSubmitting={isLoading} />
    </div>
  );
}
