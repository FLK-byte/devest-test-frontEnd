import { BrowserRouter, Routes, Route } from "react-router";
import { LoginScreen, RegisterScreen } from "./screens";
function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<LoginScreen />}/>
      <Route path="/register" element={<RegisterScreen />}/>
     </Routes>
   </BrowserRouter>
  )
}

export default App
