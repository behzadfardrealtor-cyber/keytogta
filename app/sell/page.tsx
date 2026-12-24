import PropertyPage, { propertyMetadata } from "../components/PropertyPage";

export const metadata = propertyMetadata("sell");

export default function Page() {
  return <PropertyPage mode="sell" />;
}
