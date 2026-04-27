export type Product = {
  id: number;
  name: string;
  desc: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Skin Beauty & Whitening Oil",
    desc: "For Baby & Adult — 100% Natural Home Made Oil",
    image: "/images/whitening.jpg",
  },
  {
    id: 2,
    name: "Newborn's Care & Brightening Oil",
    desc: "100ml — 100% Natural Home Made Oil",
    image: "/images/brightening_oil.jpg",
  },
  {
    id: 3,
    name: "Leen's Body Lotion",
    desc: "With nice fragrance & best quality",
    image: "/images/body_lotion.jpg",
  },
  {
    id: 4,
    name: "Leen's Hair Care Oil",
    desc: "100ml — 100% Natural, Special for Your Hair",
    image: "/images/hair_oil.jpg",
  },
  {
    id: 5,
    name: "Leen Beetroot Lip Balm",
    desc: "For Men & Women",
    image: "/images/lip_bam.jpg",
  },
  {
    id: 6,
    name: "Leen Beauty & Whitening Cream",
    desc: "Premium skin whitening cream",
    image: "/images/whitening_cream.jpg",
  },
  {
    id: 7,
    name: "Leen Henna Oil Liquid",
    desc: "60ml — 100% Organic, for Adult Hair",
    image: "/images/henna_oil.jpg",
  },
];
