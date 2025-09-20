import { Routes, Route } from "react-router-dom";
import { Theme } from "./Theme";
import { ContextProvider } from "./context/Context";
import { GlobalStyles } from "./components/styles/global/GlobalStyles.styled";
import { Home } from "./pages/home/Home";
import { Profile } from "./pages/profile/Profile";
import { Festivals } from "./pages/festivals/Festivals";
import { FestivalDetails } from "./pages/festivals/FestivalDetails";
import { AddFestival } from "./pages/festivals/AddFestival";
import { PageNotFound } from "./pages/404/PageNotFound";

function App() {
  return (
    <ContextProvider>
      <Theme>
        {/* global CSS */}
        <GlobalStyles />
        <Routes>
          {/* Private Routes */}
          <Route path="/" element={<Home />} />
          {/* fetstivals */}
          <Route path="/festivals" element={<Festivals />} />
          <Route path="/festivals/:id" element={<FestivalDetails />} /> {/* <- details page */}
          <Route path="add-festival" element={<AddFestival/>} />
          {/* profile */}
          <Route path="/profile" element={<Profile />} />


          {/* Page not found 404 */}
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </Theme>
    </ContextProvider>
  );
}

export default App;
