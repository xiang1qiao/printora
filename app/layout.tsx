import "./style.css";
import "@fontsource-variable/manrope";
import "@fontsource/noto-sans-sc/400.css";
import "@fontsource/noto-sans-sc/700.css";
import { Shell } from "./ui";
import { brand } from "./data";
export const metadata = {
  title: {
    default: brand + " | Office printer rental & managed print",
    template: "%s | " + brand,
  },
  description:
    "Explore office printers, compare A3 and A4 copiers and prepare a rental enquiry. 企业打印机租赁与管理服务。",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
