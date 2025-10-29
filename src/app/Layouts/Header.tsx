import { routeTree } from "@/routeTree.gen";
import { Button } from "@/shared/ui/button";
import { Label } from "@/shared/ui/label";

function Header() {
  const { logout, user } = routeTree.useRouteContext();

  function throwError() {
    // navigate("/cars/error-page");
  }

  return (
    <header className="border-b bg-background fixed left-0 right-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-lg font-semibold">M Car</h1>
        <div className="flex gap-3">
          <Button variant="outline" onClick={throwError}>
            Тестовая ошибка!
          </Button>
          <Label>{user?.fullName}</Label>
          <Button variant="outline" onClick={logout}>
            Выйти
          </Button>
        </div>
      </div>
    </header>
  );
}

export default Header;
