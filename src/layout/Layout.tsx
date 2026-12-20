import type { PropsWithChildren } from "react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { AuthProvider, useAuth } from "../hooks/useAuth";

export const Layout = ({ children }: PropsWithChildren) => {
  return (
    <AuthProvider>
      <LayoutInner>{children}</LayoutInner>
    </AuthProvider>
  );
};

const LayoutInner = ({ children }: PropsWithChildren) => {
  const { user, loading, signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-bg">
        <Navbar userEmail={null} isAuthenticated={false} onLogout={handleLogout} />
        <main className="max-w-[1200px] mx-auto px-4 w-full flex-grow">
          {children}
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-bg">
      <Navbar
        userEmail={user?.email ?? null}
        isAuthenticated={!!user}
        onLogout={handleLogout}
      />
      <main className="max-w-[1200px] mx-auto px-4 w-full flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};
