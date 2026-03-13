import { useEffect, useState } from "react";
import { supabase } from "./lib/supabase";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {

  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    async function checkSession() {
      const { data } = await supabase.auth.getSession();
      setSession(data.session);
      setLoading(false);
    }

    checkSession();

  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!session) {
    return <Navigate to="/loginform" />;
  }

  return children;
};

export default ProtectedRoute; 