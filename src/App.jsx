import { Route,Routes } from "react-router-dom";
import { Navigate } from "react-router-dom";
import { Navigation } from "./Component/Navigation";
import { Home } from "./Screen/Home";
import { Explore } from "./Screen/Explore";
import { Contact } from "./Screen/Contact";
import { SinglePage } from "./Screen/Explore/SinglePage";
function App()
{
  return(
    <>
    <Navigation/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/explore" element={<Explore/>}/>
      <Route path="/explore/:id" element={<SinglePage/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="*" element={<h1>Not Found</h1>}/>
      <Route path="/login" element={<Navigate to="/explore" replace={true}/>}/>
      
    </Routes>

    </>
  )
}
export default App;