import { AccountPage } from "@pages/AccountPage";
import { GenrePage } from "@pages/GenrePage";
import { GenresListPage } from "@pages/GenresListPage";
import { MainPage } from "@pages/MainPage";
import { MoviePage } from "@pages/MoviePage";
import { AccountSetting } from "@widgets/AccountSetting";
import { FavoritesMovie } from "@widgets/FavoritesMovie";
import { ReactElement } from "react";

interface RouteChildren {
  path: string;
  element: ReactElement;
}

interface RouteConfig extends RouteChildren {
  children?: RouteChildren[];
  index?: boolean;
}

const routingAccount: RouteChildren[] = [
  {
    path: "favorites",
    element: <FavoritesMovie />,
  },
  { path: "setting", element: <AccountSetting /> },
];

export const routingConfig: RouteConfig[] = [
  {
    path: "",
    element: <MainPage />,
    index: true,
  },
  {
    path: "genres",
    element: <GenresListPage />,
  },
  {
    path: "account/",
    element: <AccountPage />,
    children: routingAccount,
  },
  {
    path: "movie/:id",
    element: <MoviePage />,
  },
  {
    path: "genres/:id",
    element: <GenrePage />,
  },
];
