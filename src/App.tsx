import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./layout/Layout";

const Home = () => <div className="p-8">Home - DesculpaAI</div>;
const Cadastro = () => <div className="p-8">Cadastro</div>;
const Login = () => <div className="p-8">Login</div>;
const Gerador = () => <div className="p-8">Gerador de Desculpas</div>;
const MinhasDesculpas = () => <div className="p-8">Minhas Desculpas</div>;

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="/login" element={<Login />} />
          <Route path="/gerador" element={<Gerador />} />
          <Route path="/minhas-desculpas" element={<MinhasDesculpas />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
