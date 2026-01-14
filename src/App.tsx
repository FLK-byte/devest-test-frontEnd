import { BrowserRouter, Routes, Route } from "react-router";
import { HomeScreen, LoginScreen, RegisterScreen } from "./screens";
function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<LoginScreen />}/>
      <Route path="/register" element={<RegisterScreen />} />
      <Route path="/projects" element={<HomeScreen />}/>
     </Routes>
   </BrowserRouter>
  )
}

export default App
