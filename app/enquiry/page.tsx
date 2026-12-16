import { Suspense } from "react";
import Enquiry from "./form";
export const metadata = { title: "Enquiry list" };
export default function Page() {
  return (
    <Suspense>
      <Enquiry />
    </Suspense>
  );
}
