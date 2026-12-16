import { Suspense } from "react";
import Catalog from "./catalog";
export const metadata = { title: "Products" };
export default function Page() {
  return (
    <Suspense>
      <Catalog />
    </Suspense>
  );
}
