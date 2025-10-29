import { useState } from "react";
import type { CarFormProps } from "../../types";
import { Label } from "@radix-ui/react-label";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";

export default function CarForm({
  initialData,
  onSubmit,
  isSubmitting,
}: CarFormProps) {
  const [formData, setFormData] = useState({
    carName: initialData?.carName || "",
    price: initialData?.price || "",
    year: initialData?.year || "",
    country: initialData?.country || "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      carName: formData.carName.trim(),
      price: formData.price,
      year: Number(formData.year),
      country: formData.country.trim(),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 p-4 rounded-lg border bg-white shadow-sm"
    >
      <div className="space-y-2">
        <Label htmlFor="carName">Название машины</Label>
        <Input
          id="carName"
          name="carName"
          value={formData.carName}
          onChange={handleChange}
          placeholder="Audi"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="price">Цена</Label>
        <Input
          id="price"
          name="price"
          value={formData.price}
          onChange={handleChange}
          placeholder="$450"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="year">Год выпуска</Label>
        <Input
          id="year"
          name="year"
          type="number"
          value={formData.year}
          onChange={handleChange}
          placeholder="2019"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="country">Страна</Label>
        <Input
          id="country"
          name="country"
          value={formData.country}
          onChange={handleChange}
          placeholder="Германия"
          required
        />
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full mt-2">
        {isSubmitting
          ? "Сохранение..."
          : initialData
          ? "Сохранить изменения"
          : "Добавить машину"}
      </Button>
    </form>
  );
}
