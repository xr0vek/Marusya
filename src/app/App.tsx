import "./style/normilize.scss";
import "./style/index.scss";
import { AppRouter } from "./router/AppRouter";
import { useEffect } from "react";
import { fetchUser } from "@features/user/userSlice";
import { useAppDispatch } from "./redux/hooks";

function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchUser());
  }, []);

  return (
    <>
      <AppRouter />
    </>
  );
}

export default App;
