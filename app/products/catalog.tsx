"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { useSite, Grid, Modal } from "../ui";
import { products, title } from "../data";
export default function Catalog() {
  const { t } = useSite(),
    url = useSearchParams(),
    q = url.get("q") || "",
    filters = url.getAll("filter"),
    page = Number(url.get("page")) || 1;
  const [open, set] = useState(false);
  function update(query: string, values: string[], n = 1) {
    let params = new URLSearchParams();
    if (query) params.set("q", query);
    values.forEach((v) => params.append("filter", v));
    if (n > 1) params.set("page", String(n));
    history.replaceState(
      null,
      "",
      location.pathname + (params.size ? "?" + params : ""),
    );
  }
  const groups = [
    ["A3", "A4"],
    ["Colour", "Mono"],
    ["HP", "Canon"],
  ];
  const items = products.filter((p) => {
    let tags = [p.size, p.color ? "Colour" : "Mono", p.brand];
    return (
      groups.every(
        (g, i) =>
          !g.some((x) => filters.includes(x)) || filters.includes(tags[i]),
      ) &&
      q
        .toLowerCase()
        .trim()
        .split(/\s+/)
        .every((term) =>
          (title(p) + " " + tags.join(" ") + (p.color ? " 彩色" : " 黑白"))
            .toLowerCase()
            .includes(term),
        )
    );
  });
  const max = Math.ceil(items.length / 9),
    current = Math.max(1, Math.min(max, Math.floor(page)));
  const reset = (
    <button className="textlink" onClick={() => update("", [])}>
      {t("Reset filters", "重置筛选")}
    </button>
  );
  const form = (
    <div className="filter">
      {groups.map((g, i) => (
        <fieldset key={i}>
          <legend>
            {
              [
                t("Paper size", "纸张规格"),
                t("Output", "打印类型"),
                t("Brand", "品牌"),
              ][i]
            }
          </legend>
          {g.map((v, j) => (
            <label key={v}>
              <input
                type="checkbox"
                checked={filters.includes(v)}
                onChange={(e) =>
                  update(
                    q,
                    e.target.checked
                      ? [...filters, v]
                      : filters.filter((x) => x !== v),
                  )
                }
              />
              {i === 1 ? [t("Colour", "彩色"), t("Mono", "黑白")][j] : v}
            </label>
          ))}
        </fieldset>
      ))}
      {reset}
    </div>
  );
  return (
    <section className="wrap blockpad">
      <div className="row cataloghead">
        <h2>{t("Products", "产品中心")}</h2>
        <label className="search">
          <Search size={20} />
          <input
            type="search"
            placeholder={t("Search products", "搜索产品")}
            value={q}
            onChange={(e) => update(e.target.value, filters)}
          />
        </label>
      </div>
      <div className="catalog">
        <aside>{form}</aside>
        <div>
          <div className="row mb-5">
            <small>
              {items.length} {t("products", "款产品")}
            </small>
            <button className="mobilefilter" onClick={() => set(true)}>
              <SlidersHorizontal size={17} /> {t("Filters", "筛选")} (
              {filters.length})
            </button>
          </div>
          <Grid items={items.slice(9 * (current - 1), 9 * current)} />
          {!items.length && (
            <div>
              <p>{t("No matching printers.", "未找到匹配的机型。")}</p>
              {reset}
            </div>
          )}
          {max > 1 && (
            <div className="tabs mt-8">
              {Array.from({ length: max }, (_, i) => (
                <button
                  className={current === i + 1 ? "selected" : ""}
                  key={i}
                  onClick={() => {
                    update(q, filters, i + 1);
                    window.scrollTo(0, 0);
                  }}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      {open && (
        <Modal heading={t("Filters", "筛选")} close={() => set(false)}>
          {form}
          <button className="btn mt-6" onClick={() => set(false)}>
            {t("Show results", "查看结果")} ({items.length})
          </button>
        </Modal>
      )}
    </section>
  );
}
