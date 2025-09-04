import { createContext, useState } from "react";

export const UserContext = createContext();

export default function UserContextProvider(props) {
const [UserLogin, setUserLogin] = useState(localStorage.getItem("UserToken"))
  return (
    <UserContext.Provider value={{ UserLogin, setUserLogin }}>
      {props.children}
    </UserContext.Provider>
  );
}
