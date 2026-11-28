import CustomerDetailsClient from "./CustomerDetailsClient";

export default function Page({ params }: { params: { id: string } }) {
  return <CustomerDetailsClient id={params.id} />;
}
 