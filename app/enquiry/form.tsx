"use client";
import { useSite } from "../ui";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { products, title } from "../data";
import { Minus, Plus, Trash2 } from "lucide-react";
import MessageForm from "../message-form";
import Link from "next/link";
export default function Enquiry() {
  const { t, bag, change, ready } = useSite(),
    add = useSearchParams().get("add");
  useEffect(() => {
    if (!ready || !add) return;
    if (products.some((p) => p.id === add) && !bag[add]) change(add, 1);
    history.replaceState(null, "", location.pathname);
  }, [ready, add, bag]);
  const items = products.filter((p) => bag[p.id]);
  return (
    <section className="wrap blockpad">
      <h2>{t("Enquiry list", "询价清单")}</h2>
      <div className="enquiry">
        <div>
          {items.map((p) => (
            <div className="line" key={p.id}>
              <img width="78" src={p.src} alt="" />
              <Link href={"/products/" + p.id}>{title(p)}</Link>
              <div className="flex gap-3 items-center">
                <button
                  aria-label={t("Decrease", "减少")}
                  disabled={bag[p.id] <= 1}
                  onClick={() => change(p.id, bag[p.id] - 1)}
                >
                  <Minus />
                </button>
                {bag[p.id]}
                <button
                  aria-label={t("Increase", "增加")}
                  disabled={bag[p.id] >= 999}
                  onClick={() => change(p.id, bag[p.id] + 1)}
                >
                  <Plus />
                </button>
                <button
                  aria-label={t("Remove", "移除")}
                  onClick={() => change(p.id, 0)}
                >
                  <Trash2 />
                </button>
              </div>
            </div>
          ))}
          {!items.length && (
            <p>
              {t(
                "Choose a printer or describe your needs for a general enquiry.",
                "请选择机型，或直接填写您的服务需求。",
              )}
            </p>
          )}
          <Link className="textlink mt-6" href="/products">
            <Plus /> {t("Browse products", "浏览产品")}
          </Link>
        </div>
        <MessageForm />
      </div>
    </section>
  );
}
