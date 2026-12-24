import PropertyPage, { propertyMetadata } from "../components/PropertyPage";

export const metadata = propertyMetadata("buy");

export default function Page() {
  return <PropertyPage mode="buy" />;
}
