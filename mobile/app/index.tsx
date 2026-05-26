import { Redirect } from "expo-router";

import { useAuth } from "../src/context/AuthContext";

export default function Index() {
  const { isReady, isAuthenticated } = useAuth();

  if (!isReady) {
    return null;
  }

  return <Redirect href={isAuthenticated ? "/patients" : "/login"} />;
}
