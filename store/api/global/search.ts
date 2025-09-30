import { mainApi } from ".";
import { videoCreator } from "./videoCreator";

const songApi = mainApi.injectEndpoints({
  endpoints: (builder) => ({
    searchCreator: builder.query<videoCreator[], string>({
      query: (query) => ({
        url:
          !query || query === "all"
            ? `/video-creators`
            : `/video-creators/search?query=${query}`,
        method: "GET",
      }),
    }),
  }),
});

export const { useSearchCreatorQuery } = songApi;
