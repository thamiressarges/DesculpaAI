import { Link, useNavigate } from "react-router-dom";
import { BrandLogo } from "./BrandLogo";
import { Button } from "./Button";

interface NavbarProps {
  userEmail: string | null;
  isAuthenticated: boolean;
  onLogout: () => void;
}

export const Navbar = ({
  userEmail,
  isAuthenticated,
  onLogout,
}: NavbarProps) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate("/");
  };

  return (
    <nav className="h-72 flex items-center justify-between px-4 border-b border-border-subtle bg-surface">
      <div className="flex items-center gap-2">
        <BrandLogo />
      </div>
      {isAuthenticated ? (
        <div className="flex items-center gap-4">
          <Link
            to="/gerador"
            className="text-sm font-semibold text-text-muted hover:text-primary transition-colors"
          >
            Gerador
          </Link>
          <Link
            to="/minhas-desculpas"
            className="text-sm font-semibold text-text-muted hover:text-primary transition-colors"
          >
            Minhas Desculpas
          </Link>
          <span className="text-sm text-text-muted hidden sm:block">
            {userEmail}
          </span>
          <Button
            variant="icon-logout"
            onClick={handleLogout}
            aria-label="Sair da conta"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          </Button>
        </div>
      ) : (
        <div className="flex items-center gap-4">
          <Link
            to="/login"
            className="text-sm font-semibold text-text-muted hover:text-primary transition-colors"
          >
            Entrar
          </Link>
          <Link
            to="/cadastro"
            className="px-4 py-1.5 bg-primary text-white rounded-8 text-sm font-semibold hover:bg-blue-700 transition-colors"
          >
            Criar conta
          </Link>
        </div>
      )}
    </nav>
  );
};
