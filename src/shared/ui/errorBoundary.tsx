import { Component, type ReactNode } from "react";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "./alert";
import { Button } from "./button";
// import { useNavigate } from "@tanstack/react-router";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

// Для React Router errorElement
export function ErrorBoundaryFallback() {
  // const error = useRouteError() as Error;
  // const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
      <Alert variant="destructive" className="max-w-lg">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Что-то пошло не так</AlertTitle>
        <AlertDescription className="mt-2">
          <p className="mb-4">
            {/* {error?.message || "Произошла непредвиденная ошибка"} */}
          </p>
          <div className="flex gap-2">
            {/* <Button variant="outline" onClick={() => navigate(-1)}>
              Назад
            </Button>
            <Button variant="default" onClick={() => navigate("/")}>
              На главную
            </Button> */}
          </div>
        </AlertDescription>
      </Alert>
    </div>
  );
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Error caught by boundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
          <Alert variant="destructive" className="max-w-lg">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Что-то пошло не так</AlertTitle>
            <AlertDescription className="mt-2">
              <p className="mb-4">
                {this.state.error?.message || "Произошла непредвиденная ошибка"}
              </p>
              <Button
                variant="outline"
                onClick={() => (window.location.href = "/")}
              >
                Вернуться на главную
              </Button>
            </AlertDescription>
          </Alert>
        </div>
      );
    }

    return this.props.children;
  }
}
