import CompanyDetailsClient from "./CompanyDetailsClient";

export default function Page({ params }: { params: { id: string } }) {
  return <CompanyDetailsClient id={params.id} />;
}
