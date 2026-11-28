import CompaniesClient from "./CompaniesClient";

export default function Page({ searchParams }: { searchParams: { search?: string; page?: string } }) {
  const search = searchParams?.search ?? "";
  const page = Number(searchParams?.page ?? "1");

  return <CompaniesClient search={search} page={page} />;
}
