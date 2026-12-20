import { Link } from "react-router-dom";

export const BrandLogo = () => {
  return (
    <Link
      to="/"
      className="flex items-center gap-2 text-primary font-semibold text-lg tracking-tight"
      aria-label="DesculpaAi - página inicial"
    >
      DesculpaAi
    </Link>
  );
};
