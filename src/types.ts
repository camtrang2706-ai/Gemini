export interface Product {
  id: string;
  name: string;
  nameVN?: string;
  description: string;
  descriptionVN?: string;
  category: string;
  image: string;
  images?: string[];
  price: string;
}

export interface FooterSection {
  title: string;
  content: string;
}
