import { Route, Routes } from "react-router-dom";
import { routingConfig } from "./config";
import { Layoute } from "@pages/Layoute";

export const AppRouter = () => {
  return (
    <Routes>
      <Route path={"/"} element={<Layoute />}>
        {routingConfig.map((route, index) =>
          route.children ? (
            <Route path={route.path} element={route.element}>
              {route.children.map((route, index) => (
                <Route path={route.path} element={route.element} key={index} />
              ))}
            </Route>
          ) : route.index ? (
            <Route index element={route.element} />
          ) : (
            <Route path={route.path} element={route.element} key={index} />
          )
        )}
      </Route>
    </Routes>
  );
};
