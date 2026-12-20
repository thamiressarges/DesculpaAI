import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { InputText } from "../components/Input";
import { InputPassword } from "../components/Input";
import { Button } from "../components/Button";
import { Toaster } from "../components/Toast";
import { useAuth } from "../hooks/useAuth";

const PASSWORD_RULES = [
  {
    id: "length",
    label: "Mínimo de 8 caracteres",
    test: (p: string) => p.length >= 8,
  },
  {
    id: "uppercase",
    label: "1 letra maiúscula",
    test: (p: string) => /[A-Z]/.test(p),
  },
  {
    id: "lowercase",
    label: "1 letra minúscula",
    test: (p: string) => /[a-z]/.test(p),
  },
  { id: "number", label: "1 número", test: (p: string) => /[0-9]/.test(p) },
  {
    id: "special",
    label: "1 caractere especial",
    test: (p: string) => /[^A-Za-z0-9]/.test(p),
  },
];

export const Cadastro = () => {
  const navigate = useNavigate();
  const { signUp } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [toasts, setToasts] = useState<
    { id: string; message: string; type?: "success" | "error" }[]
  >([]);

  const handleEmailChange = useCallback(
    (valueOrEvent: string | React.ChangeEvent<HTMLInputElement>) => {
      const value =
        typeof valueOrEvent === "string"
          ? valueOrEvent
          : valueOrEvent.target.value;
      setEmail(value);
    },
    [],
  );
  const handlePasswordChange = useCallback(
    (valueOrEvent: string | React.ChangeEvent<HTMLInputElement>) => {
      const value =
        typeof valueOrEvent === "string"
          ? valueOrEvent
          : valueOrEvent.target.value;
      setPassword(value);
    },
    [],
  );
  const handleConfirmPasswordChange = useCallback(
    (valueOrEvent: string | React.ChangeEvent<HTMLInputElement>) => {
      const value =
        typeof valueOrEvent === "string"
          ? valueOrEvent
          : valueOrEvent.target.value;
      setConfirmPassword(value);
    },
    [],
  );

  const ruleStatus = PASSWORD_RULES.map((rule) => ({
    ...rule,
    valid: rule.test(password),
  }));

  const allRulesValid = ruleStatus.every((r) => r.valid);
  const passwordsMatch = password === confirmPassword && password.length > 0;
  const canSubmit =
    !loading && allRulesValid && passwordsMatch && email.length > 0;

  const addToast = useCallback(
    (message: string, type?: "success" | "error") => {
      const id = Math.random().toString(36).slice(2);
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3500);
    },
    [],
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!canSubmit) {
      setError("Preencha todos os campos corretamente antes de continuar.");
      return;
    }

    setLoading(true);
    try {
      const { error: supabaseError } = await signUp(email, password);

      if (supabaseError) {
        setError("Não foi possível criar a conta. Tente novamente.");
        addToast("Erro ao criar conta", "error");
        return;
      }

      addToast(
        "Conta criada! Verifique seu e-mail para confirmar o cadastro.",
        "success",
      );
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      navigate("/login");
    } catch {
      setError("Não foi possível criar a conta. Tente novamente.");
      addToast("Erro ao criar conta", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-bg">
      <div className="max-w-[1200px] mx-auto px-4 w-full flex-grow flex items-center justify-center py-12">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-text-primary">
              Criar conta
            </h1>
            <p className="text-text-muted">
              Insira seu e-mail e crie uma senha forte para começar.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <InputText
              label="E-mail"
              placeholder="seu@email.com"
              value={email}
              onChange={handleEmailChange}
              type="email"
              required
              disabled={loading}
            />

            <InputPassword
              label="Senha"
              placeholder="••••••••"
              value={password}
              onChange={handlePasswordChange}
              required
              disabled={loading}
            />

            <InputPassword
              label="Confirmar senha"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={handleConfirmPasswordChange}
              required
              disabled={loading}
            />

            <div className="space-y-2">
              <span className="text-text-secondary text-sm font-semibold">
                Sua senha deve conter:
              </span>
              {ruleStatus.map((rule) => (
                <div
                  key={rule.id}
                  className={`flex items-center gap-2 text-sm ${rule.valid ? "text-success" : "text-text-muted"}`}
                >
                  <span
                    className={`w-4 h-4 rounded-full border flex-shrink-0 ${
                      rule.valid
                        ? "bg-success border-success"
                        : "border-border-control"
                    }`}
                  />
                  <span>{rule.label}</span>
                </div>
              ))}
            </div>

            {error && (
              <div
                role="alert"
                className="p-3 rounded-10 bg-danger-soft border border-danger text-danger text-sm"
              >
                {error}
              </div>
            )}

            <Button
              type="submit"
              variant="primary-large"
              disabled={!canSubmit}
              className="w-full"
            >
              {loading ? "Criando conta..." : "Criar conta"}
            </Button>
          </form>

          <p className="text-center text-sm text-text-muted">
            Já tem uma conta?{" "}
            <a
              href="/login"
              className="text-primary hover:text-blue-700 font-semibold"
            >
              Faça login
            </a>
          </p>
        </div>
      </div>

      <Toaster
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />
    </div>
  );
};
