"use client";
import {
  createContext,
  useContext,
  useState,
  useRef,
  useEffect,
  ReactNode,
} from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { NextIntlClientProvider, useLocale } from "next-intl";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ClipboardList,
  Globe2,
  Menu,
  Search,
  X,
  Plus,
  Check,
} from "lucide-react";
import { assetRoot, company, brand, products, title, Product } from "./data";
type Bag = Record<string, number>;
const Store = createContext({
  ready: false,
  bag: {} as Bag,
  change: (id: string, n: number) => {},
  toggle: () => {},
});
export function useSite() {
  const zh = useLocale() === "zh";
  return {
    ...useContext(Store),
    zh,
    t: (a: string, b: string) => (zh ? b : a),
  };
}
export function Shell({ children }: { children: ReactNode }) {
  const [ready, markReady] = useState(false),
    [lang, setLang] = useState("en"),
    [bag, set] = useState<Bag>({});
  useEffect(() => {
    try {
      if (localStorage.language === "zh") setLang("zh");
      const values = JSON.parse(localStorage.enquiry || "{}");
      set(
        Object.fromEntries(
          products
            .filter(
              (p) => Number.isSafeInteger(values[p.id]) && values[p.id] > 0,
            )
            .map((p) => [p.id, values[p.id]]),
        ),
      );
    } catch {}
    markReady(true);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  function change(id: string, n: number) {
    const next = { ...bag };
    if (n > 0) next[id] = Math.min(n, 999);
    else delete next[id];
    set(next);
    try {
      localStorage.enquiry = JSON.stringify(next);
    } catch {}
  }
  function toggle() {
    const l = lang === "en" ? "zh" : "en";
    setLang(l);
    try {
      localStorage.language = l;
    } catch {}
  }
  return (
    <NextIntlClientProvider
      locale={lang}
      messages={{}}
      timeZone="Asia/Kuala_Lumpur"
    >
      <Store.Provider value={{ ready, bag, change, toggle }}>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsApp />
      </Store.Provider>
    </NextIntlClientProvider>
  );
}
function WhatsApp() {
  const { t } = useSite();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<string | null>(null);
  const path = usePathname();
  const product = products.find((p) => path === "/products/" + p.id);
  const message =
    draft ??
    (product
      ? t(
          "Hi, I'd like a rental quote for ",
          "您好，我想咨询这款设备的租赁报价：",
        ) + title(product)
      : t(
          "Hi PRINTORA, I'd like to learn more about printer rental.",
          "您好，我想了解打印机租赁方案。",
        ));
  const label = t("Chat on WhatsApp", "WhatsApp 咨询");
  const number = company.demo ? "" : company.whatsapp.replace(/[^0-9]/g, "");
  const trigger = useRef<HTMLButtonElement>(null);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    function outside(e: PointerEvent) {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <div className="wa" ref={box}>
      <button
        className="wa-trigger"
        ref={trigger}
        aria-label={open ? t("Close chat", "关闭咨询") : label}
        title={label}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? (
          <X size={29} />
        ) : (
          <svg
            viewBox="0 0 32 32"
            width="35"
            height="35"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M16 1.5A14.3 14.3 0 0 0 3.6 23L1.5 30.7l7.9-2A14.3 14.3 0 1 0 16 1.5Zm0 2.5a11.8 11.8 0 1 1-6.2 21.9L5 27.2l1.3-4.7A11.8 11.8 0 0 1 16 4Z"
            />
            <path d="M11.6 8.9c-.6 0-1.2 0-1.7.6-1.1 1.1-1.8 2.8-.9 5 1.4 3.5 5 7.2 9.5 8.5 2.2.7 4.8-.5 5.1-2.5.1-.9.2-1.1-.5-1.5l-3.3-1.6c-.6-.3-.9-.2-1.3.3l-1.2 1.5c-.3.4-.5.4-1 .2a11 11 0 0 1-4.4-3.9c-.3-.4-.3-.7 0-1l1-1.2c.3-.4.3-.7.1-1.2l-1.1-2.7c-.2-.4-.3-.5-.3-.5Z" />
          </svg>
        )}
      </button>
      {open && (
        <div className="wa-panel" role="dialog" aria-label={label}>
          <div className="wa-head">
            <strong>{brand} · WhatsApp</strong>
            <span>
              {company.whatsapp} {company.demo && t("(demo)", "（示例）")}
            </span>
          </div>
          <div className="wa-body">
            <label>
              {t("Your message", "咨询内容")}
              <textarea
                rows={3}
                maxLength={1000}
                value={message}
                onChange={(e) => setDraft(e.target.value)}
              />
            </label>
            {company.demo && (
              <small>
                {t(
                  "Demo mode. Choose a recipient in WhatsApp. Nothing is sent automatically.",
                  "演示模式，请在 WhatsApp 中自行选择收件人，消息不会自动发送。",
                )}
              </small>
            )}
            <a
              className="btn"
              target="_blank"
              rel="noopener noreferrer"
              aria-disabled={!message.trim()}
              href={
                message.trim()
                  ? "https://wa.me/" +
                    number +
                    "?text=" +
                    encodeURIComponent(message.trim())
                  : undefined
              }
            >
              {t("Open WhatsApp", "打开 WhatsApp")}
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
function Logo() {
  return (
    <Link className="logo" href="/">
      <img src={assetRoot + "/icon.svg"} width="39" height="39" alt="" />
      {brand}
    </Link>
  );
}
export function Modal({
  children,
  close,
  heading,
}: {
  children: ReactNode;
  close: () => void;
  heading: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    let d = ref.current!;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      aria-label={heading}
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="panel">
        <div className="row mb-6">
          <h3>{heading}</h3>
          <button aria-label="Close / 关闭" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
function Header() {
  const { t, toggle, bag } = useSite(),
    path = usePathname(),
    router = useRouter();
  const [drawer, open] = useState(""),
    [small, shrink] = useState(false),
    [drop, show] = useState(false);
  useEffect(() => {
    const check = () => shrink(scrollY > 35);
    check();
    window.addEventListener("scroll", check);
    return () => window.removeEventListener("scroll", check);
  }, []);
  useEffect(() => {
    open("");
    show(false);
  }, [path]);
  const links = [
    ["/", t("Home", "首页")],
    ["/products", t("Products", "产品中心")],
    ["/#rental", t("Rental plans", "租赁方案")],
    ["/#support", t("Support", "服务支持")],
    ["/#contact", t("Contact us", "联系我们")],
  ];
  const count = Object.values(bag).reduce((a, b) => a + b, 0);
  const nav = links.map(([href, label], i) => (
    <div
      key={href}
      className="navpart"
      onMouseEnter={() => {
        if (!drawer) show(i === 1);
      }}
      onMouseLeave={() => {
        if (!drawer) show(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") show(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) show(false);
      }}
    >
      <Link
        className={
          href === path || (i === 1 && path.startsWith("/products"))
            ? "active"
            : ""
        }
        href={href}
        onClick={() => {
          open("");
          show(false);
        }}
      >
        {label}
      </Link>
      {i === 1 && (
        <>
          <button
            aria-label={label}
            aria-expanded={drop}
            onClick={() => show(!drop)}
          >
            <ChevronDown size={15} />
          </button>
          {drop && (
            <div className="submenu">
              {["A3", "A4", "Colour", "Mono"].map((f, j) => (
                <Link
                  key={f}
                  onClick={() => {
                    show(false);
                    open("");
                  }}
                  href={"/products?filter=" + f}
                >
                  {[...["A3", "A4"], t("Colour", "彩色"), t("Mono", "黑白")][j]}{" "}
                  {t("printers", "打印机")}
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  ));
  return (
    <header className={small ? "small" : ""}>
      <div className="wrap row">
        <Logo />
        <nav>{nav}</nav>
        <div className="tools">
          <button
            aria-label={t("Search", "搜索")}
            onClick={() => open("search")}
          >
            <Search size={21} />
          </button>
          <button className="language" onClick={toggle}>
            <Globe2 size={18} />
            {t("中文", "EN")}
          </button>
          <Link
            href="/enquiry"
            className="btn list"
            aria-label={t("Enquiry list", "询价清单")}
          >
            <ClipboardList size={18} />
            <span>{t("Enquiry list", "询价清单")}</span>
            <b>{count}</b>
          </Link>
          <button
            className="menu"
            aria-label={t("Menu", "菜单")}
            onClick={() => open("menu")}
          >
            <Menu />
          </button>
        </div>
      </div>
      {drawer && (
        <Modal
          close={() => open("")}
          heading={
            drawer === "menu"
              ? t("Menu", "菜单")
              : t("Search products", "搜索产品")
          }
        >
          {drawer === "menu" ? (
            nav
          ) : (
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                router.push(
                  "/products?q=" +
                    encodeURIComponent(
                      String(new FormData(e.currentTarget).get("q")).trim(),
                    ),
                );
                open("");
              }}
            >
              <input
                name="q"
                autoFocus
                placeholder={t("Model or brand", "型号或品牌")}
              />
              <button className="btn" aria-label={t("Search", "搜索")}>
                <Search />
              </button>
            </form>
          )}
        </Modal>
      )}
    </header>
  );
}
function Footer() {
  const { t } = useSite();
  return (
    <footer>
      <div className="wrap row">
        <Logo />
        <small>
          {t(
            "Demo catalogue · Images and specifications are illustrative.",
            "演示目录 · 图片与规格仅供参考。",
          )}
        </small>
        <Link href="/enquiry">
          {t("Enquiry list", "询价清单")} <ArrowUpRight size={17} />
        </Link>
      </div>
    </footer>
  );
}
export function Add({ p, compact = false }: { p: Product; compact?: boolean }) {
  const { bag, change, t } = useSite();
  const label = bag[p.id]
    ? t("View enquiry", "查看询价")
    : t("Add to enquiry", "加入询价");
  const cls = compact ? "add" : "btn";
  return bag[p.id] ? (
    <Link className={cls} title={label} aria-label={label} href="/enquiry">
      <Check size={19} />
      {!compact && label}
    </Link>
  ) : (
    <button
      className={cls}
      title={label}
      aria-label={label}
      onClick={() => change(p.id, 1)}
    >
      <Plus size={19} />
      {!compact && label}
    </button>
  );
}
export function Grid({ items }: { items: Product[] }) {
  const { t } = useSite();
  return (
    <div className="grid cards">
      {items.map((p) => (
        <article key={p.id}>
          <Link href={"/products/" + p.id}>
            <img src={p.src} loading="lazy" alt={title(p)} />
            <small>
              {p.size} · {p.color ? t("Colour", "彩色") : t("Mono", "黑白")} ·{" "}
              {p.ppm} ppm
            </small>
            <h4>{title(p)}</h4>
          </Link>
          <div className="row">
            <Link className="textlink" href={"/products/" + p.id}>
              {t("View details", "查看详情")} <ArrowRight size={16} />
            </Link>
            <Add compact p={p} />
          </div>
        </article>
      ))}
    </div>
  );
}
