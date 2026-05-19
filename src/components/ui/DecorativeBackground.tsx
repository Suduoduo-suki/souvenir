export function DecorativeBackground() {
  return (
    <>
      {/* Background dots */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-dots opacity-30" />
      {/* Floating decorative blobs */}
      <div className="pointer-events-none fixed top-20 left-10 z-0 hidden opacity-20 lg:block">
        <div className="h-40 w-40 rounded-full bg-rose-200 blur-3xl animate-[float_6s_ease-in-out_infinite]" />
      </div>
      <div className="pointer-events-none fixed bottom-40 right-10 z-0 hidden opacity-20 lg:block">
        <div className="h-60 w-60 rounded-full bg-warm-200 blur-3xl animate-[float_8s_ease-in-out_infinite]" style={{ animationDelay: "2s" }} />
      </div>
    </>
  );
}
