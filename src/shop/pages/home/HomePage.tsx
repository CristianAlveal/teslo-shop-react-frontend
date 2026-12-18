import { CustomPagination } from "@/components/custom/CustomPagination";
//import { products } from "@/mocks/products.mock";
import { CustomJumbotrom } from "@/shop/components/CustomJumbotrom";
import { ProductsGrid } from "@/shop/components/ProductsGrid";
import { useProducts } from "@/shop/hooks/useProducts";

export const HomePage = () => {
  const { data } = useProducts();

  return (
    <>
      <CustomJumbotrom title="Todos los productos" />

      <ProductsGrid products={data?.products || []} />

      <CustomPagination totalPages={data?.pages || 0} />
    </>
  );
};
