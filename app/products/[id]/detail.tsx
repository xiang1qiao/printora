"use client";
import { useState } from "react";
import { useSite, Add, Grid } from "../../ui";
import { products, title, Product } from "../../data";
import { ArrowLeft, ZoomIn } from "lucide-react";
import Link from "next/link";
export default function Detail({ p }: { p: Product }) {
  const { t } = useSite(),
    [view, set] = useState(0),
    [zoom, magnify] = useState(false);
  return (
    <section className="wrap blockpad">
      <Link className="textlink" href="/products">
        <ArrowLeft />
        {t("Products", "产品中心")}
      </Link>
      <div className="split detail">
        <div>
          <button
            className="zoom"
            aria-label={t("Zoom", "放大")}
            aria-pressed={zoom}
            onClick={() => magnify(!zoom)}
            onPointerMove={(e) => {
              if (!zoom) return;
              let r = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty(
                "--point",
                (100 * (e.clientX - r.left)) / r.width +
                  "% " +
                  (100 * (e.clientY - r.top)) / r.height +
                  "%",
              );
            }}
          >
            <img
              src={p.src}
              alt={title(p)}
              style={{
                transform: "scale(" + (zoom ? 3 : view ? 1.85 : 1) + ")",
                transformOrigin: zoom
                  ? "var(--point,center)"
                  : view
                    ? "50% 22%"
                    : "center",
              }}
            />
            <ZoomIn />
          </button>
          <div className="flex gap-3 mt-4">
            {[0, 1].map((i) => (
              <button
                key={i}
                className={"thumb " + (view === i ? "chosen" : "")}
                onClick={() => {
                  set(i);
                  magnify(false);
                }}
              >
                <img
                  src={p.src}
                  alt={i ? t("Detail", "局部") : t("Front", "正面")}
                  style={{ transform: i ? "scale(2) translateY(10%)" : "" }}
                />
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="eyebrow">{p.brand}</div>
          <h2>{p.model}</h2>
          <p>
            {p.multi
              ? t(
                  "Print, copy and scan with a single multifunction device.",
                  "集打印、复印、扫描于一体的多功能设备。",
                )
              : t(
                  "A dedicated desktop printer for everyday documents.",
                  "适合日常文档输出的桌面打印机。",
                )}
          </p>
          <dl>
            {[
              [t("Print speed", "打印速度"), p.ppm + " ppm"],
              [t("Paper size", "纸张规格"), p.size],
              [t("Resolution", "分辨率"), p.dpi + " dpi"],
              [
                t("Output", "输出"),
                p.color ? t("Colour", "彩色") : t("Mono", "黑白"),
              ],
            ].map(([k, v]) => (
              <div className="row" key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="actions">
            <Add p={p} />
            <Link className="btn outline" href={"/enquiry?add=" + p.id}>
              {t("Get a quote", "获取报价")}
            </Link>
          </div>
        </div>
      </div>
      <h3 className="mb-7">{t("Related printers", "相关机型")}</h3>
      <Grid
        items={products
          .filter((a) => a.size === p.size && a.id !== p.id)
          .slice(0, 4)}
      />
    </section>
  );
}
