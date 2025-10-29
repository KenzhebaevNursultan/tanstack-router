import type { AuthResponse, User } from "@/@types";
import { useAuth } from "@/app/Providers/AuthContext";
import AuthForm from "@/modules/Authorization/components/Form";

type AuthFormData = Omit<User, "id">;

function AuthPage() {
  const { login } = useAuth();
  const submitHandler = async (formData: AuthFormData) => {
    try {
      const res = await fetch("https://9303851354d5e8f0.mokky.dev/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Ошибка регистрации");

      const data: AuthResponse = await res.json();
      login(data);
    } catch (err) {
      console.error(err);
    }
  };
  return <AuthForm onSubmit={submitHandler} />;
}
export default AuthPage;
