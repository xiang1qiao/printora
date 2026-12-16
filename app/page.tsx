"use client";
import { useRef, useState, useEffect } from "react";
import MessageForm from "./message-form";
import Link from "next/link";
import {
  ArrowRight,
  ArrowLeft,
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
  Printer,
  Layers,
  Settings2,
  Droplets,
  Pause,
  Play,
  Gauge,
  Scan,
  File,
  CheckCircle2,
  MessageSquareText,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as Slider } from "swiper";
import "swiper/css";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSite, Grid, Modal } from "./ui";
import { assetRoot, company, products, services, title } from "./data";
gsap.registerPlugin(useGSAP, ScrollTrigger);
function Hero() {
  const { t } = useSite(),
    scope = useRef<HTMLElement>(null),
    slider = useRef<Slider | null>(null);
  const [index, select] = useState(0),
    [paused, stop] = useState(false),
    [reduced, reduce] = useState(false);
  const p = products[index];
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    function update() {
      reduce(media.matches);
      stop(media.matches);
    }
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (paused) return;
    let id = setInterval(() => {
      if (!document.hidden) slider.current?.slideNext();
    }, 6000);
    return () => clearInterval(id);
  }, [paused, index]);
  useGSAP(
    () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".office", { opacity: 0, duration: 0.6 }, 0)
        .from(".stage", { opacity: 0, x: 65, duration: 0.8 }, 0.15)
        .from(
          ".intro > *",
          { opacity: 0, y: 26, stagger: 0.15, duration: 0.65 },
          0.2,
        )
        .from(".actions > *", { opacity: 0, y: 16, stagger: 0.1 }, 0.85)
        .from(".specs", { opacity: 0, y: 12 }, 1.05);
    },
    { scope },
  );
  const first = useRef(true);
  useGSAP(
    () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".num", {
        innerText: 0,
        snap: { innerText: 1 },
        duration: first.current ? 1 : 0.6,
        delay: first.current ? 1.2 : 0,
        ease: "power2.out",
      });
      gsap.from(".model", { opacity: 0, y: 6, duration: 0.45 });
      first.current = false;
    },
    { scope, dependencies: [index], revertOnUpdate: true },
  );
  return (
    <section className="hero" ref={scope}>
      <div className="office" />
      <div className="wrap heroInner">
        <div className="copy">
          <div className="intro">
            <div className="eyebrow">
              {t("Office print solutions", "企业办公打印解决方案")}
            </div>
            <h1>{t("Smarter printing.", "让企业打印，")}</h1>
            <h1 className="accent">{t("Simpler business.", "更简单。")}</h1>
            <p>
              {t(
                "Flexible printer rental and managed print services for businesses across Malaysia.",
                "为马来西亚企业提供灵活的打印机租赁方案与专业打印管理服务。",
              )}
            </p>
          </div>
          <div className="actions">
            <Link className="btn" href="/products">
              {t("Explore products", "浏览产品")} <ArrowRight size={19} />
            </Link>
            <Link href={"/enquiry?add=" + p.id} className="btn outline">
              <MessageSquareText size={18} />
              {t("Get a quote", "获取报价")}
            </Link>
          </div>
          <div className="specs" key={index}>
            <div>
              <Gauge />
              <strong>
                <span className="num">{p.ppm}</span> ppm
              </strong>
              <small>{t("Print speed", "打印速度")}</small>
            </div>
            <div>
              <File />
              <strong>{p.size}</strong>
              <small>{t("Paper size", "纸张规格")}</small>
            </div>
            <div>
              <Scan />
              <strong>
                <span className="num">{p.dpi}</span> dpi
              </strong>
              <small>{t("Resolution", "打印分辨率")}</small>
            </div>
          </div>
        </div>
        <div
          className="stage"
          onFocusCapture={(e) => {
            if (e.target.closest(".machine")) stop(true);
          }}
        >
          <Swiper
            a11y={false}
            loop
            speed={reduced ? 0 : 650}
            onSwiper={(s) => (slider.current = s)}
            onRealIndexChange={(s) => select(s.realIndex)}
            onSliderFirstMove={() => stop(true)}
          >
            {products.slice(0, 3).map((a) => (
              <SwiperSlide key={a.id} inert={a.id !== p.id}>
                <Link
                  className={"machine m" + a.img}
                  href={"/products/" + a.id}
                >
                  <img draggable={false} alt={title(a)} src={a.src} />
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="controls">
            <Link key={p.id} className="model" href={"/products/" + p.id}>
              {title(p)}
              <ArrowUpRight size={16} />
            </Link>
            <div className="steps">
              <button
                aria-label={t("Previous", "上一款")}
                onClick={() => {
                  stop(true);
                  slider.current?.slidePrev();
                }}
              >
                <ArrowLeft />
              </button>
              <span>
                0{index + 1} <em>/ 03</em>
                <i
                  aria-hidden="true"
                  className="timer"
                  key={index}
                  style={{ animationPlayState: paused ? "paused" : "running" }}
                />
              </span>
              <button
                aria-label={t("Next", "下一款")}
                onClick={() => {
                  stop(true);
                  slider.current?.slideNext();
                }}
              >
                <ArrowRight />
              </button>
              <button
                aria-label={paused ? t("Play", "播放") : t("Pause", "暂停")}
                onClick={() => stop(!paused)}
              >
                {paused ? <Play /> : <Pause />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
function Contact() {
  const { t } = useSite();
  const [selected, select] = useState(0);
  const topics = [
    [
      t("Printer rental", "设备租赁"),
      t(
        "What paper size, monthly volume and rental term do you have in mind?",
        "请描述纸张尺寸、每月印量和预期租期。",
      ),
    ],
    [
      t("Print supplies", "耗材咨询"),
      t(
        "Which printer model, cartridge colour and quantity do you need?",
        "请填写打印机型号、耗材颜色和数量。",
      ),
    ],
    [
      t("Technical support", "技术支持"),
      t(
        "Tell us the model and what happens when you try to print.",
        "请填写设备型号并描述打印时遇到的问题。",
      ),
    ],
  ];
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap contact-layout">
        <div className="reveal">
          <div className="eyebrow">PRINTORA · {t("Malaysia", "马来西亚")}</div>
          <h2 id="contact-title">
            {t("Contact us", "联系我们")}
            <span>.</span>
          </h2>
          <address className="company">
            <div>
              <MapPin />
              <div>
                <small>{t("Office address", "公司地址")}</small>
                {company.address}
              </div>
            </div>
            <div>
              <Phone />
              <div>
                <small>{t("Phone", "联系电话")}</small>
                {company.demo ? (
                  company.phone
                ) : (
                  <a href={"tel:" + company.phone.replace(/[^+0-9]/g, "")}>
                    {company.phone}
                  </a>
                )}
              </div>
            </div>
            <div>
              <Mail />
              <div>
                <small>{t("Email", "电子邮箱")}</small>
                {company.demo ? (
                  company.email
                ) : (
                  <a href={"mailto:" + company.email}>{company.email}</a>
                )}
              </div>
            </div>
            {company.demo && (
              <small>
                {t(
                  "Sample contact details · For demonstration only",
                  "以上地址及联系方式为虚拟示例",
                )}
              </small>
            )}
          </address>
          <div className="topics">
            {[Printer, Droplets, Settings2].map((Icon, i) => (
              <button
                key={i}
                aria-pressed={selected === i}
                onClick={() => select(i)}
              >
                <Icon size={22} />
                {topics[i][0]}
                <ArrowRight size={19} />
              </button>
            ))}
          </div>
        </div>
        <div className="letter">
          <h3 key={selected}>{topics[selected][0]}</h3>
          <MessageForm topic={topics[selected][0]} hint={topics[selected][1]} />
        </div>
      </div>
    </section>
  );
}
export default function Home() {
  const { t } = useSite(),
    [service, choose] = useState(-1),
    [filter, set] = useState(0);
  const scope = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".servicegrid i", {
        scale: 0.6,
        rotation: -12,
        opacity: 0,
        stagger: 0.1,
        duration: 0.65,
        ease: "back.out(1.6)",
        scrollTrigger: {
          trigger: ".servicegrid",
          start: "top 94%",
          once: true,
        },
        clearProps: "transform,opacity",
      });
      gsap.from(".letter", {
        y: 38,
        opacity: 0,
        rotation: 1.5,
        ease: "power3.out",
        duration: 0.9,
        scrollTrigger: { trigger: ".letter", start: "top 92%", once: true },
      });
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.from(el.children, {
          y: 30,
          opacity: 0,
          duration: 0.72,
          stagger: 0.11,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>(".photo").forEach((el) =>
        gsap.from(el, {
          clipPath: "inset(0 100% 0 0)",
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        }),
      );
    },
    { scope },
  );
  return (
    <div ref={scope}>
      <Hero />
      <section className="wrap servicegrid" id="services">
        {[Printer, Layers, Droplets, Settings2].map((Icon, i) => {
          let [a, b, c, d] = services[i];
          return (
            <button key={a} onClick={() => choose(i)}>
              <i>
                <Icon />
              </i>
              <div>
                <h4>{t(a, b)}</h4>
                <small>{t(c, d)}</small>
              </div>
              <ArrowUpRight />
            </button>
          );
        })}
      </section>
      {service >= 0 && (
        <Modal
          heading={t(services[service][0], services[service][1])}
          close={() => choose(-1)}
        >
          <p className="mb-6">
            {t(services[service][4], services[service][5])}
          </p>
          <Link className="btn" href={service ? "/enquiry" : "/products"}>
            {service
              ? t("Make an enquiry", "发起询价")
              : t("Explore products", "浏览产品")}{" "}
            <ArrowRight />
          </Link>
        </Modal>
      )}
      <section className="tint" id="rental">
        <div className="wrap split">
          <img
            className="photo"
            loading="lazy"
            src={assetRoot + "/4.jpg"}
            alt={t("Office", "办公室")}
          />
          <div className="reveal">
            <div className="eyebrow">{t("Printer rental", "打印机租赁")}</div>
            <h2>
              {t("The right fit for your office.", "为办公室匹配合适的设备。")}
            </h2>
            <p>
              {t(
                "A compact A4 printer for a shared desk, or a high-speed A3 copier for an entire floor? Start with your paper size and how many pages you print each month.",
                "共享工位适合紧凑型 A4 打印机，整层办公区可以选高速 A3 复印机。从纸张尺寸和每月印量开始，选择合适的租赁方案。",
              )}
            </p>
            <Link href="/products" className="textlink">
              {t("Find a printer", "选择打印机")} <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
      <section className="wrap blockpad featured">
        <div className="row mb-8 reveal">
          <h2>{t("Featured printers", "热门机型")}</h2>
          <Link href="/products" className="textlink">
            {t("View all", "查看全部")} <ArrowRight />
          </Link>
        </div>
        <div className="tabs">
          {[
            t("All", "全部"),
            "A3",
            "A4",
            t("Colour", "彩色"),
            t("Mono", "黑白"),
          ].map((f, i) => (
            <button
              className={filter === i ? "selected" : ""}
              key={i}
              onClick={() => set(i)}
            >
              {f}
            </button>
          ))}
        </div>
        <div key={filter}>
          {" "}
          <Grid
            items={products
              .filter(
                (p) =>
                  [true, p.size === "A3", p.size === "A4", p.color, !p.color][
                    filter
                  ],
              )
              .slice(0, 4)}
          />
        </div>
      </section>
      <section className="dark" id="support">
        <div className="wrap split">
          <div className="reveal">
            <div className="eyebrow">
              {t("Managed print services", "打印管理服务")}
            </div>
            <h2>{t("Support beyond setup.", "从安装到日常维护。")}</h2>
            {[
              t("Track printing costs by team", "按团队跟踪打印成本"),
              t("Plan toner replenishment", "制定耗材补充计划"),
              t(
                "Arrange technical support and maintenance",
                "安排技术支持与设备维护",
              ),
            ].map((a) => (
              <div key={a} className="flex items-center gap-3 mt-5">
                <CheckCircle2 color="#57d7ca" size={21} />
                {a}
              </div>
            ))}
            <Link className="btn mt-8" href="/enquiry">
              {t("Request support", "咨询服务")}
              <ArrowRight />
            </Link>
          </div>
          <img
            loading="lazy"
            className="photo"
            src={assetRoot + "/support.png"}
            alt={t("Using a copier", "操作复印机")}
          />
        </div>
      </section>
      <section
        className="marquee"
        aria-label={t("Printer brands", "打印机品牌")}
      >
        {[0, 1].map((n) => (
          <div key={n} aria-hidden={!!n}>
            {["Canon", "hp", "brother", "EPSON", "KYOCERA", "RICOH"].map(
              (a) => (
                <b key={a}>{a}</b>
              ),
            )}
          </div>
        ))}
      </section>
      <Contact />
    </div>
  );
}
