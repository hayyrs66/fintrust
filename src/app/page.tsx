import LoginForm from "@/components/LoginForm";

export default function Home() {
  const handleLogin = (data: { clientCode: string; username: string; password: string }) => {
    console.log('Login attempt with:', data);
    // Aquí se conectaría con el sistema de autenticación real
    alert(`Bienvenido! Cliente: ${data.clientCode}, Usuario: ${data.username}`);
  };

  return (
    <LoginForm onLogin={handleLogin} />
  );
}
