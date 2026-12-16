export const assetRoot = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const brand = "PRINTORA";
export const company = {
  demo: true,
  address:
    "Level 8, Menara Printora, 18 Jalan Cetak, 50450 Kuala Lumpur, Malaysia",
  phone: "+60 3-0000 1288",
  email: "hello@printora.example",
  whatsapp: "+60 11-0000 1288",
};
function item(
  img: number,
  model: string,
  ppm: number,
  size: "A3" | "A4",
  color: boolean,
  dpi = 1200,
) {
  const brand = img < 16 ? "HP" : "Canon";
  return {
    img,
    brand,
    model,
    ppm,
    size,
    color,
    dpi,
    id: img === 23 ? "1643i-ii" : model.split(" ").at(-1)!.toLowerCase(),
    src: assetRoot + "/" + img + (img < 16 ? ".webp" : ".png"),
    multi: !model.includes("LBP"),
  };
}
export const products = [
  item(15, "LaserJet Managed MFP E826dn", 50, "A3", false),
  item(12, "Color LaserJet Flow E87650z", 50, "A3", true),
  item(17, "imageCLASS LBP647Cdw", 25, "A4", true, 600),
  item(20, "imageRUNNER ADVANCE DX 4945i", 45, "A3", false),
  item(19, "imageRUNNER ADVANCE DX C359i", 35, "A4", true),
  item(11, "Color LaserJet Managed MFP E785dn", 28, "A3", true),
  item(16, "imageCLASS LBP468x", 40, "A4", false),
  item(10, "LaserJet Managed Flow MFP E731z", 30, "A3", false),
  item(21, "imageRUNNER ADVANCE DX C3935i", 35, "A3", true),
  item(18, "imageCLASS LBP335x", 33, "A4", false, 600),
  item(22, "imageCLASS LBP646Cdw", 25, "A4", true, 600),
  item(23, "imageRUNNER 1643i II", 43, "A4", false, 600),
];
export type Product = (typeof products)[number];
export const title = (p: Product) => p.brand + " " + p.model;
export const services = [
  [
    "Printer rental",
    "打印机租赁",
    "Flexible plans for your office",
    "灵活匹配办公需求",
    "Choose an A4 printer for a small team or an A3 copier for a busy floor. Include the rental term and monthly volume in your enquiry.",
    "从小团队的 A4 打印机到大型办公室的 A3 复印机，请在询价时注明租期和月印量。",
  ],
  [
    "Managed print",
    "打印管理服务",
    "Track usage and control costs",
    "跟踪用量，控制成本",
    "Review print volumes by department and set duplex and colour defaults to reduce waste.",
    "按部门查看打印量，设置双面和彩色打印偏好，减少浪费。",
  ],
  [
    "Print supplies",
    "耗材供应",
    "Toner, ink and more",
    "墨粉、墨水及其他耗材",
    "List your device model and the toner colours you need so the right cartridges can be matched to your fleet.",
    "提供设备型号和所需颜色，方便匹配合适的耗材。",
  ],
  [
    "Maintenance",
    "维修与维护",
    "Keep your devices running",
    "保持设备稳定运行",
    "For a service request, include the device model, displayed error and preferred time for an on-site visit.",
    "请在需求中填写设备型号、报错信息和方便上门服务的时间。",
  ],
];
