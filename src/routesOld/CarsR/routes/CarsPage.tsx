import { CarsTable } from "@/modules/Cars/components/Table/Table";
import type { Car } from "@/modules/Cars/types";
import { allCars, baseUrl } from "@/shared/constants";
import { useState } from "react";
import { DeleteModal } from "@/modules/Cars/components/ConfirmDelete";
import { toast } from "sonner";
import CarsFilterBar from "@/modules/Cars/components/CarFilterBar";
import useFetch from "@/shared/hooks/useFetch";
import type { CarSortTypes } from "@/@types";
import {
  Await,
  CatchBoundary,
  useLoaderData,
  useNavigate,
  useRouter,
  useSearch,
} from "@tanstack/react-router";
import type { CarsSearch } from "@/routes/cars/index";

interface LoadedDataType {
  cars: Car[];
  carNamesPromise: Promise<string[]>;
}

function CarsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const router = useRouter();

  // Получаем данные из loader
  const { cars, carNamesPromise } = useLoaderData({
    from: "/cars/",
  }) as LoadedDataType;

  const navigate = useNavigate({ from: "/cars" });

  const search = useSearch({ from: "/cars/" }) as CarsSearch;
  const selectedCars = search.carName || [];
  const sortOrder = (search.sortBy || "none") as CarSortTypes;

  const { mutate: deleteCar } = useFetch<void, never>(
    `${baseUrl}/${selectedCar?.id}`,
    {
      method: "DELETE",
      showSuccessToast: true,
      successMessage: "Машина удалена",
    }
  );

  // удаление
  const handleDelete = (car: Car) => {
    setSelectedCar(car);
    setIsModalOpen(true);
  };

  // подтверждение удаления
  const handleConfirmDelete = async () => {
    if (!selectedCar) return;

    try {
      await deleteCar();
      await router.invalidate();
      toast.success("Машина успешно удалена!");

      // 1.Перезапускает loader только для carsIndexRoute
      // await router.invalidate({
      //   filter: (route) => route.id === carsIndexRoute.id,
      // });
      // 2.await router.navigate({
      //   to: "/cars",
      //   replace: true, // Не добавляет в историю
      // });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Неизвестная ошибка");
    } finally {
      setIsModalOpen(false);
      setSelectedCar(null);
    }
  };

  // cброс
  const handleReset = () => {
    navigate({
      search: {},
      replace: true,
    });
  };

  // сортировка
  const handleSortChange = (order: CarSortTypes) => {
    navigate({
      search: (prev: CarsSearch) => ({
        ...prev,
        sortBy: order === "none" ? undefined : order,
      }),
      replace: true,
    });
  };

  // Переключение фильтра по машине
  const handleCarToggle = (car: string) => {
    const newSelectedCars = selectedCars.includes(car)
      ? selectedCars.filter((c) => c !== car)
      : [...selectedCars, car];

    navigate({
      search: (prev: CarsSearch) => ({
        ...prev,
        carName: newSelectedCars.length > 0 ? newSelectedCars : undefined,
      }),
      replace: true,
    });
  };

  return (
    <>
      <CarsFilterBar
        uniqueCars={allCars}
        onReset={handleReset}
        selectedCars={selectedCars}
        sortOrder={sortOrder}
        onCarToggle={handleCarToggle}
        onSortChange={handleSortChange}
      />
      <CatchBoundary
        errorComponent={({ error }) => <div>{error.message}</div>}
        getResetKey={() => "cars"}
      >
        <Await promise={carNamesPromise} fallback={<div>Loading...</div>}>
          {(names) => (
            <div>
              {names.map((name) => (
                <div key={name}>{name}</div>
              ))}
            </div>
          )}
        </Await>
      </CatchBoundary>

      <CarsTable data={cars ?? []} onDelete={handleDelete} />

      <DeleteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmDelete}
        itemName={selectedCar?.carName}
      />
    </>
  );
}

export default CarsPage;
