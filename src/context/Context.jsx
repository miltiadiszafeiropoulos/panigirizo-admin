import { createContext, useState, useEffect } from "react";
import { AccountHttpService } from "../httpServices/AccountHttpService";

export const Context = createContext(null);

export function ContextProvider(props) {
  const [toggle, setToggle] = useState(false); // for burger menu in mobile 
  const [isLoggedIn, setIsLoggedIn] = useState(
    JSON.parse(localStorage.getItem("isLoggedIn")) || false
  );
  const [accessToken, setAccessToken] = useState(
    localStorage.getItem("access_token") || null
  );

  // Store the latest subscription info, including menusCount, productsCount, etc.
  const [accountInfo, setAccountInfo] = useState(null);

  useEffect(() => {
    localStorage.setItem("isLoggedIn", JSON.stringify(isLoggedIn));
  }, [isLoggedIn]);

  useEffect(() => {
    if (accessToken) {
      localStorage.setItem("access_token", accessToken);
    }
  }, [accessToken]);

  // 1. Create a function to fetch (or re-fetch) the account info
  const fetchAccountInfo = async () => {
    // if (isLoggedIn && accessToken) {
    if (true) {
      try {
        const info = await AccountHttpService.accountInfo(); 
        // Make sure your service call includes headers if needed:
        // const info = await AccountHttpService.accountInfo(accessToken);
        setAccountInfo(info);
      } catch (err) {
        console.error("Error fetching account info:", err);
      }
    }
  };

  // 2. Optionally, do an initial fetch when the app loads
  // (or comment out if you prefer only the Dashboard to fetch)
  useEffect(() => {
    fetchAccountInfo();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoggedIn, accessToken]);

  // for menu in mobile global
  const toggleFunction = () => {
    setToggle(!toggle);
  };

  const handleLogin = (token) => {
    setIsLoggedIn(true);
    setAccessToken(token);
  };

  const value = {
    toggleFunction,
    toggle,
    isLoggedIn,
    setIsLoggedIn,
    accessToken,
    handleLogin,

    // Expose both the info and the fetch function
    accountInfo,
    setAccountInfo,
    fetchAccountInfo,
  };

  return (
    <Context.Provider value={value}>
      {props.children}
    </Context.Provider>
  );
}
