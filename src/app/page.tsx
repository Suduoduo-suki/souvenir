import Link from "next/link";
import { Heart, Sparkles, Camera, MessageCircle, Users } from "lucide-react";

const modes = [
  { label: "情侣", icon: "💕", color: "rose", desc: "记录甜蜜日常" },
  { label: "闺蜜", icon: "🌸", color: "lavender", desc: "分享快乐时光" },
  { label: "家人", icon: "🏠", color: "warm", desc: "珍藏家庭温暖" },
  { label: "兄弟", icon: "⚽", color: "sky", desc: "见证深厚友谊" },
];

const features = [
  { icon: Camera, title: "照片 + 文字", desc: "上传美好照片，配上心情文字" },
  { icon: MessageCircle, title: "纯文字记录", desc: "也可以只写一段话，记录小确幸" },
  { icon: Users, title: "共享空间", desc: "邀请朋友加入，一起书写回忆" },
];

const colorBorders: Record<string, string> = {
  rose: "border-rose-200 hover:border-rose-400 hover:bg-rose-50",
  lavender: "border-lavender-200 hover:border-lavender-400 hover:bg-lavender-50",
  warm: "border-warm-200 hover:border-warm-400 hover:bg-warm-50",
  sky: "border-sky-200 hover:border-sky-400 hover:bg-sky-50",
};

const colorTexts: Record<string, string> = {
  rose: "text-rose-400",
  lavender: "text-lavender-400",
  warm: "text-warm-400",
  sky: "text-sky-400",
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <section className="px-4 pt-20 pb-16 text-center md:pt-32 md:pb-24">
        <div className="mx-auto max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-warm-200 bg-white px-4 py-1.5 text-sm text-text-secondary shadow-sm">
            <Sparkles className="h-4 w-4 text-rose-400" />
            和朋友一起记录美好瞬间
          </div>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight text-text-primary md:text-6xl">
            每一个瞬间
            <br />
            都值得被{" "}
            <span className="text-rose-400">记住</span>
          </h1>
          <p className="mt-4 text-lg text-text-secondary md:text-xl">
            souvenir 是你的共享回忆空间。创建属于你们的角落，
            <br className="hidden md:block" />
            记录欢笑、温暖与和解的每一个小瞬间。
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/register"
              className="w-full sm:w-auto rounded-full bg-rose-400 px-8 py-3.5 text-base font-bold text-white shadow-btn hover:bg-rose-500 transition-colors"
            >
              开始记录
            </Link>
            <Link
              href="/login"
              className="w-full sm:w-auto rounded-full border-2 border-rose-300 px-8 py-3.5 text-base font-bold text-rose-400 hover:bg-rose-50 transition-colors"
            >
              已有账号
            </Link>
          </div>
        </div>
      </section>

      {/* Modes */}
      <section className="px-4 pb-16 md:pb-24">
        <h2 className="text-center text-2xl font-extrabold text-text-primary md:text-3xl">
          选择属于你们的模式
        </h2>
        <p className="mt-2 text-center text-text-muted">
          每种模式有独特的色彩和标签
        </p>
        <div className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
          {modes.map(({ label, icon, color, desc }) => (
            <div
              key={color}
              className={`rounded-2xl border-2 bg-white p-5 text-center shadow-card transition-all duration-200 cursor-default ${colorBorders[color]}`}
            >
              <span className="text-4xl">{icon}</span>
              <h3 className={`mt-3 text-lg font-extrabold ${colorTexts[color]}`}>
                {label}
              </h3>
              <p className="mt-1 text-sm text-text-muted">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-warm-100 bg-white px-4 py-16 md:py-24">
        <h2 className="text-center text-2xl font-extrabold text-text-primary md:text-3xl">
          怎么做？
        </h2>
        <div className="mx-auto mt-10 grid max-w-4xl gap-8 md:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50">
                <Icon className="h-8 w-8 text-rose-400" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-text-primary">{title}</h3>
              <p className="mt-1.5 text-sm text-text-secondary">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-warm-100 bg-white px-4 py-8 text-center">
        <div className="flex items-center justify-center gap-1.5 text-text-muted">
          <Heart className="h-4 w-4 fill-rose-300 text-rose-300" />
          <span className="text-sm">souvenir · 小纪念品</span>
        </div>
      </footer>
    </div>
  );
}
