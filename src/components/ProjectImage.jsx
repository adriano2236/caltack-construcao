const dimensions = {
  obra1: [1920, 1278],
  obra2: [1312, 880],
  obra3: [1920, 1080],
  obra4: [2125, 1411],
  obra5: [1116, 794],
  obra6: [1200, 675],
};

export default function ProjectImage({
  image,
  alt = "",
  sizes = "(max-width: 650px) 90vw, (max-width: 850px) 45vw, 380px",
  loading = "lazy",
  className,
  fetchPriority,
}) {
  const [width, height] = dimensions[image];
  const base = import.meta.env.BASE_URL;
  return (
    <img
      className={className ? `project-image ${className}` : "project-image"}
      src={`${base}${image}.webp`}
      srcSet={`${base}${image}-768.webp 768w, ${base}${image}.webp ${width}w`}
      width={width}
      height={height}
      sizes={sizes}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding={loading === "lazy" ? "async" : "auto"}
    />
  );
}
