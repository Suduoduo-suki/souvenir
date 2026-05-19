import { JoinForm } from "./JoinForm";

export default function JoinPage() {
  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-2xl font-extrabold text-text-primary md:text-3xl">
        加入记忆空间
      </h1>
      <p className="mt-1.5 text-text-secondary">
        输入朋友分享的邀请码，加入他们的空间
      </p>
      <div className="mt-8 rounded-2xl bg-white p-6 shadow-card">
        <JoinForm />
      </div>
    </div>
  );
}
