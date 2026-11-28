import CustomersPageClient from "./CustomersPageClient";

export default function Page({ searchParams }: any) {
  return <CustomersPageClient searchParams={searchParams} />;
}