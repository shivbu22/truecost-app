import { createContext, useContext, useEffect, useState } from 'react';
import { insforge } from '../lib/insforge';

const AuthContext = createContext({});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get current user
    insforge.auth.getCurrentUser().then(({ data, error }) => {
      if (data?.user) {
        setUser(data.user);
        setSession({ user: data.user }); // mock session object
      }
      setLoading(false);
    });

    // Note: If onAuthStateChange doesn't exist, we skip it
    // Or we mock a subscription
  }, []);

  const value = {
    session,
    user,
    loading,
    signOut: () => insforge.auth.signOut(),
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  return useContext(AuthContext);
};
