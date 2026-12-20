import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./layout/Layout";
import { RequireAuth } from "./components/RequireAuth";
import { useAuth } from "./hooks/useAuth";

const Cadastro = () => <div className="p-8">Cadastro</div>;
const Login = () => <div className="p-8">Login</div>;
const Gerador = () => <div className="p-8">Gerador de Desculpas</div>;
const MinhasDesculpas = () => <div className="p-8">Minhas Desculpas</div>;

const Home = () => {
  const { user } = useAuth();

  if (user) {
    return <Navigate to="/gerador" replace />;
  }

  return <Navigate to="/login" replace />;
};

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/gerador"
            element={
              <RequireAuth>
                <Gerador />
              </RequireAuth>
            }
          />
          <Route
            path="/minhas-desculpas"
            element={
              <RequireAuth>
                <MinhasDesculpas />
              </RequireAuth>
            }
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
