import CustomError from "@/routesOld/CustomError";
import { Button } from "@/shared/ui/button";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/customError")({
  component: CustomError,
  errorComponent: ({ error, reset }) => {
    return (
      <div className="w-full h-screen flex items-center justify-center flex-col gap-3">
        <h1>CustomError</h1>
        <Button onClick={reset} className="cursor-pointer">
          Reset
        </Button>
        <pre className="text-red-500">{error.message}</pre>
      </div>
    );
  },
});
