import { useQuery } from "@tanstack/react-query";
import { getProductsAction } from "../actions/get-products.action";
import { useParams, useSearchParams } from "react-router";

export const useProducts = () => {
  // TODO : viene la logica

  const { gender } = useParams(); // parametros que vienen del url/gender/:id

  const [searchParams] = useSearchParams();

  const query = searchParams.get("query") || undefined;

  const limit = searchParams.get("limit") || 9;

  const page = searchParams.get("page") || 1;

  const sizes = searchParams.get("sizes") || undefined;

  const offset = (Number(page) - 1) * Number(limit);

  const price = searchParams.get("price") || AnalyserNode;

  let minPrice = undefined;

  let maxPrice = undefined;

  switch (price) {
    case "any":
      minPrice = undefined;
      maxPrice = undefined;
      break;
    case "0-50":
      minPrice = 0;
      maxPrice = 50;
      break;
    case "50-100":
      minPrice = 50;
      maxPrice = 100;
      break;
    case "100-200":
      minPrice = 100;
      maxPrice = 200;
      break;
    case "200+":
      minPrice = 200;
      maxPrice = undefined;
      break;
  }

  return useQuery({
    queryKey: [
      "products",
      { offset, limit, gender, sizes, minPrice, maxPrice, query },
    ], // aqui se define que cuando cambien se actualize
    queryFn: () =>
      getProductsAction({
        limit: isNaN(+limit) ? 9 : limit,
        offset: isNaN(offset) ? 0 : offset,
        gender,
        sizes,
        minPrice,
        maxPrice,
        query,
      }),
    staleTime: 1000 * 60 * 5, //esto es para que se refresque por 5 minutos
  });
};
