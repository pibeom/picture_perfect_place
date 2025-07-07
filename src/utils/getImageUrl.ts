export const getImageUrl = (src: string, thumb = false) => {
  if (!src) return "";
  if (src.startsWith("http")) return src;

  const filename = src.replace(/^\/?images\//, "").replace(/^\/+/, "");
  const query = thumb ? `&thumb=true` : "";
  return `http://211.110.44.101:8501/serveImage.cfm?filename=${filename}${query}`;
};
