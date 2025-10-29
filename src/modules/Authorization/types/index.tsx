export interface AuthFormProps {
  onSubmit: (data: {
    email: string;
    password: string;
    timestamp: string;
    fullName: string;
  }) => void;
}
