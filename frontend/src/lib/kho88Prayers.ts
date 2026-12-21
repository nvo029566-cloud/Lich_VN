import { KHO_88_PART_1, type Kho88Prayer } from "./kho88Part1";
import { KHO_88_PART_2 } from "./kho88Part2";

export type { Kho88Prayer };

export const KHO_88_CATEGORIES = [
  { slug: "nguyen-tac-cung-khan", name: "Nguyên tắc cúng, khấn, vái, lạy" },
  { slug: "tet-nguyen-dan", name: "Văn khấn Tết Nguyên Đán" },
  { slug: "cac-tiet-trong-nam", name: "Văn khấn các tiết trong năm" },
  { slug: "mong-mot-va-ram", name: "Văn khấn Mồng Một và Mười Rằm" },
  { slug: "le-tuc-vong-doi", name: "Văn khấn nghi lễ vòng đời" },
  { slug: "dang-sao-giai-han", name: "Văn khấn dâng sao giải hạn" },
  { slug: "trong-tang-le", name: "Văn khấn trong tang lễ" },
  { slug: "khi-cung-gio", name: "Văn khấn khi cúng giỗ" },
  { slug: "than-linh-tai-gia", name: "Văn khấn Thần Linh tại gia" },
  { slug: "tai-chua", name: "Văn khấn tại Chùa" },
  { slug: "dinh-den-mieu-phu", name: "Văn khấn tại Đình, Đền, Miếu, Phủ" },
] as const;

export const KHO_88_PRAYERS: Kho88Prayer[] = [...KHO_88_PART_1, ...KHO_88_PART_2];
