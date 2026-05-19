import { LoginForm } from "@/components/features/auth/LoginForm";

export default function LoginPage() {
  return (
    <div>
      <h1 className="mb-6 text-center text-2xl font-extrabold text-text-primary">
        欢迎回来
      </h1>
      <LoginForm />
    </div>
  );
}
