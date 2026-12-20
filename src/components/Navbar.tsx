import { Link } from "react-router-dom";

export const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-4 py-3 bg-white border-b border-border-subtle">
      <div className="flex items-center gap-2">
        <span className="font-semibold text-primary text-lg">DesculpaAi</span>
      </div>
      <div className="flex items-center gap-4">
        <Link
          to="/login"
          className="text-sm text-text-muted hover:text-text-primary"
        >
          Entrar
        </Link>
        <Link
          to="/cadastro"
          className="px-3 py-1.5 bg-primary text-white rounded-full text-sm hover:bg-blue-700 transition-colors"
        >
          Criar conta
        </Link>
      </div>
    </nav>
  );
};
