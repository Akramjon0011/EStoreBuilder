import { AlertCircle } from "lucide-react";

interface ErrorMessageProps {
  message: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div className="flex items-center justify-center p-8" data-testid="error-message">
      <div className="flex items-center space-x-2 text-destructive">
        <AlertCircle className="w-5 h-5" />
        <span>{message}</span>
      </div>
    </div>
  );
}
