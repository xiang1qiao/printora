"use client";
import { useState, useEffect } from "react";
import { Copy, ArrowRight } from "lucide-react";
import { useSite } from "./ui";
import { products, title } from "./data";
export default function MessageForm({
  topic,
  hint,
}: {
  topic?: string;
  hint?: string;
}) {
  const { t, bag } = useSite();
  const items = topic ? [] : products.filter((p) => bag[p.id]);
  const [details, set] = useState<string[]>([]),
    [status, note] = useState(0);
  const labels = [
    t("Name", "姓名"),
    t("Email", "电子邮箱"),
    topic
      ? t("Message", "留言")
      : t("Rental or service requirements", "租赁或服务需求"),
  ];
  const summary = [
    topic || t("Print enquiry", "打印服务询价"),
    ...items.map((p) => title(p) + " × " + bag[p.id]),
    ...details.map((v, i) => labels[i] + ": " + v),
  ].join("\n");
  useEffect(() => note(0), [summary]);
  return (
    <form
      onInput={() => set([])}
      onSubmit={(e) => {
        e.preventDefault();
        let data = new FormData(e.currentTarget);
        set(labels.map((_, i) => String(data.get(String(i))).trim()));
      }}
    >
      {labels.map((label, i) => (
        <label key={i}>
          {label}
          {i < 2 ? (
            <input
              required
              name={String(i)}
              pattern={i === 0 ? ".*\\S.*" : undefined}
              type={i ? "email" : "text"}
            />
          ) : (
            <textarea
              name="2"
              rows={topic ? 3 : 4}
              placeholder={hint}
              required={!items.length}
              onChange={(e) =>
                e.target.setCustomValidity(
                  e.target.value && !e.target.value.trim()
                    ? t("Enter your requirements", "请输入需求")
                    : "",
                )
              }
            />
          )}
        </label>
      ))}
      <small>
        {t(
          "Preview only. No message will be sent.",
          "仅生成预览，不会自动发送。",
        )}
      </small>
      <button className="btn mt-4">
        {topic ? (
          <>
            {t("Preview message", "预览留言")}
            <ArrowRight size={18} />
          </>
        ) : (
          t("Generate enquiry", "生成询价内容")
        )}
      </button>
      {!!details.length && (
        <div className="mt-6">
          <textarea
            aria-label={t("Preview", "预览")}
            readOnly
            rows={7}
            value={summary}
          />
          <button
            type="button"
            className="textlink"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(summary);
                note(1);
              } catch {
                note(2);
              }
            }}
          >
            <Copy />{" "}
            {status === 1
              ? t("Copied", "已复制")
              : status === 2
                ? t("Select the text to copy manually", "请选中文字手动复制")
                : t("Copy", "复制")}
          </button>
        </div>
      )}
    </form>
  );
}
