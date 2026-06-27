import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function RouteGuard({ children, requiredKey, redirectTo }) {
  const navigate = useNavigate();

  useEffect(() => {
    const hasAccess = localStorage.getItem(requiredKey);

    if (!hasAccess) {
      navigate(redirectTo, { replace: true });
    }
  }, [requiredKey, redirectTo, navigate]);

  
  const hasAccess = localStorage.getItem(requiredKey);
  return hasAccess ? <>{children}</> : null;
}
