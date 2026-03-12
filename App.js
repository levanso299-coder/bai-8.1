import { NavigationContainer } from "@react-navigation/native";
import { useContext } from "react";

import AuthStack from "./navigation/AuthStack";
import MainTab from "./navigation/MainTab";

import { AuthContext, AuthProvider } from "./context/AuthContext";

function AppNav() {

  const {isLoggedIn} = useContext(AuthContext);

  return (
    <NavigationContainer>
      {isLoggedIn ? <MainTab/> : <AuthStack/>}
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppNav/>
    </AuthProvider>
  );
}