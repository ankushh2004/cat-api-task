import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { CatData, CleanedCat } from "../types/types";

const API_KEY =
  "live_1gC647NXsGMcCKOw8SqvDO15EzJyKImBNkeVMvnKz9MBWwEepVKBUPza8yE75k6l";
const API_BASE = "https://api.thecatapi.com/v1";

export const api = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE,
  }),
  endpoints: (builder) => ({
    getTasks: builder.query<CleanedCat[], void>({
      query: () => ({
        url: "/images/search?limit=100&has_breeds=1/",
        headers: {
          "x-api-key": API_KEY,
        },
      }),
      transformResponse: (data: CatData[]): CleanedCat[] =>
        data.map((cat) => ({
          imageUrl: cat.url,
          name: cat.breeds?.[0]?.name ?? "",
          description: cat.breeds?.[0]?.description ?? "",
          temperament: cat.breeds?.[0]?.temperament ?? "",
          origin: cat.breeds?.[0]?.origin ?? "",
          wikipediaUrl: cat.breeds?.[0]?.wikipedia_url ?? "",
        })),
    }),
  }),
});
export const { useGetTasksQuery } = api;
