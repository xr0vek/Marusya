import { ChangeEvent, FC, useEffect, useState } from "react";
import style from "./SearchMovie.module.scss";
import { SearchMovieProps } from "./SearchMovie.props.ts";
import SearchIcon from "@public/svg/SsearchIcon.svg?react";
import CleareIcon from "@public/svg/ClearSearchIcon.svg?react";
import { SerachMovieResults } from "@components/SerachMovieResults/SerachMovieResults.tsx";
import { useQuery } from "@tanstack/react-query";
import { fetchMovie } from "@app/api/movies.ts";
import { queryClient } from "@app/api/queryClient.ts";

export const SearchMovie: FC<SearchMovieProps> = () => {
  const [inputValue, setInputValue] = useState("");

  const { data, isSuccess, refetch } = useQuery(
    {
      queryFn: () => fetchMovie(`?count=5&title=${inputValue}`),
      queryKey: ["movie", "search"],
      enabled: false,
      staleTime: 0,
    },
    queryClient
  );

  useEffect(() => {
    refetch();
  }, [inputValue]);

  const handleInput = (event: ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  const handleCleanSearchInput = () => {
    setInputValue("");
  };

  return (
    <div className={style.container}>
      <SearchIcon />
      <label htmlFor="search movie"></label>
      <input
        type="text"
        placeholder="Поиск"
        className={style.input}
        value={inputValue}
        onChange={handleInput}
      />
      {inputValue ? (
        <button className={style.button} onClick={() => setInputValue("")}>
          <CleareIcon />
        </button>
      ) : null}
      {inputValue && isSuccess ? (
        <SerachMovieResults
          movies={data}
          handleCleanSearchInput={handleCleanSearchInput}
        />
      ) : null}
    </div>
  );
};
