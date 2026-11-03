export function BrandLogo({
  background = "light",
  loading = "eager",
}: {
  background?: "light" | "dark";
  loading?: "eager" | "lazy";
}) {
  return (
    <img
      src={background === "dark" ? "/logo-horizontal-dark.svg" : "/logo-horizontal.svg"}
      width="1716"
      height="301"
      alt="SciencePeaks"
      loading={loading}
      decoding="async"
    />
  );
}
