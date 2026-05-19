import { CreateSpaceForm } from "@/components/features/spaces/CreateSpaceForm";

export default function CreatePage() {
  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-2xl font-extrabold text-text-primary md:text-3xl">
        创建记忆空间
      </h1>
      <p className="mt-1.5 text-text-secondary">
        选择模式，起个名字，分享邀请码给朋友们
      </p>
      <div className="mt-8 rounded-2xl bg-white p-6 shadow-card">
        <CreateSpaceForm />
      </div>
    </div>
  );
}
