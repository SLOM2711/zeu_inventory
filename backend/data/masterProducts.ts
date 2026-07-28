export interface Product {
  id: string;
  name: string;
  category: string;
  subCategory: string;
  brand: string;
  mrp: number;
  weight: string;
  unit: string;
  demandScore: number;
  tags: string[];
  targetShopSize: ('small' | 'medium' | 'large')[];
  suitableAreaTypes: ('residential' | 'commercial' | 'mixed' | 'industrial')[];
  studentPopular: boolean;
  premiumTier: boolean;
}

export const masterDataset: Product[] = [
  {
    "id": "DAI-002",
    "name": "Amul Milk Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Milk",
    "brand": "Amul",
    "mrp": 12,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "milk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-003",
    "name": "Amul Milk Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Milk",
    "brand": "Amul",
    "mrp": 123,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "milk",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "DAI-004",
    "name": "Mother Dairy Milk Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Milk",
    "brand": "Mother Dairy",
    "mrp": 14,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "milk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-005",
    "name": "Mother Dairy Milk Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Milk",
    "brand": "Mother Dairy",
    "mrp": 15,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "milk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-006",
    "name": "Britannia Milk Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Milk",
    "brand": "Britannia",
    "mrp": 16,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "milk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-007",
    "name": "Britannia Milk Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Milk",
    "brand": "Britannia",
    "mrp": 17,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "milk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-008",
    "name": "Nestle Milk Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Milk",
    "brand": "Nestle",
    "mrp": 18,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "milk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-009",
    "name": "Nestle Milk Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Milk",
    "brand": "Nestle",
    "mrp": 129,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "milk",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "DAI-010",
    "name": "Milky Mist Milk Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Milk",
    "brand": "Milky Mist",
    "mrp": 20,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "milk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-011",
    "name": "Milky Mist Milk Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Milk",
    "brand": "Milky Mist",
    "mrp": 21,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "milk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-012",
    "name": "Gowardhan Milk Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Milk",
    "brand": "Gowardhan",
    "mrp": 22,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "milk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-013",
    "name": "Gowardhan Milk Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Milk",
    "brand": "Gowardhan",
    "mrp": 23,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "milk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-014",
    "name": "Epigamia Milk Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Milk",
    "brand": "Epigamia",
    "mrp": 24,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "milk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-015",
    "name": "Epigamia Milk Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Milk",
    "brand": "Epigamia",
    "mrp": 135,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "milk",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "DAI-016",
    "name": "Nandini Milk Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Milk",
    "brand": "Nandini",
    "mrp": 26,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "milk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-017",
    "name": "Nandini Milk Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Milk",
    "brand": "Nandini",
    "mrp": 27,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "milk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-018",
    "name": "Amul Curd Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Curd",
    "brand": "Amul",
    "mrp": 28,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "curd",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-019",
    "name": "Amul Curd Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Curd",
    "brand": "Amul",
    "mrp": 29,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "curd",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-020",
    "name": "Mother Dairy Curd Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Curd",
    "brand": "Mother Dairy",
    "mrp": 30,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "curd",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-021",
    "name": "Mother Dairy Curd Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Curd",
    "brand": "Mother Dairy",
    "mrp": 141,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "curd",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "DAI-022",
    "name": "Britannia Curd Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Curd",
    "brand": "Britannia",
    "mrp": 32,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "curd",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-023",
    "name": "Britannia Curd Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Curd",
    "brand": "Britannia",
    "mrp": 33,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "curd",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-024",
    "name": "Nestle Curd Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Curd",
    "brand": "Nestle",
    "mrp": 34,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "curd",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-025",
    "name": "Nestle Curd Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Curd",
    "brand": "Nestle",
    "mrp": 35,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "curd",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-026",
    "name": "Milky Mist Curd Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Curd",
    "brand": "Milky Mist",
    "mrp": 36,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "curd",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-027",
    "name": "Milky Mist Curd Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Curd",
    "brand": "Milky Mist",
    "mrp": 147,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "curd",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "DAI-028",
    "name": "Gowardhan Curd Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Curd",
    "brand": "Gowardhan",
    "mrp": 38,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "curd",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-029",
    "name": "Gowardhan Curd Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Curd",
    "brand": "Gowardhan",
    "mrp": 39,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "curd",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-030",
    "name": "Epigamia Curd Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Curd",
    "brand": "Epigamia",
    "mrp": 40,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "curd",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-031",
    "name": "Epigamia Curd Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Curd",
    "brand": "Epigamia",
    "mrp": 41,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "curd",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-032",
    "name": "Nandini Curd Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Curd",
    "brand": "Nandini",
    "mrp": 42,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "curd",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-033",
    "name": "Nandini Curd Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Curd",
    "brand": "Nandini",
    "mrp": 153,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "curd",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "DAI-034",
    "name": "Amul Butter Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Butter",
    "brand": "Amul",
    "mrp": 44,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "butter",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-035",
    "name": "Amul Butter Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Butter",
    "brand": "Amul",
    "mrp": 45,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "butter",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-036",
    "name": "Mother Dairy Butter Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Butter",
    "brand": "Mother Dairy",
    "mrp": 46,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "butter",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-037",
    "name": "Mother Dairy Butter Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Butter",
    "brand": "Mother Dairy",
    "mrp": 47,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "butter",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-038",
    "name": "Britannia Butter Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Butter",
    "brand": "Britannia",
    "mrp": 48,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "butter",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-039",
    "name": "Britannia Butter Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Butter",
    "brand": "Britannia",
    "mrp": 159,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "butter",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "DAI-040",
    "name": "Nestle Butter Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Butter",
    "brand": "Nestle",
    "mrp": 50,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "butter",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-041",
    "name": "Nestle Butter Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Butter",
    "brand": "Nestle",
    "mrp": 51,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "butter",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-042",
    "name": "Milky Mist Butter Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Butter",
    "brand": "Milky Mist",
    "mrp": 52,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "butter",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-043",
    "name": "Milky Mist Butter Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Butter",
    "brand": "Milky Mist",
    "mrp": 53,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "butter",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-044",
    "name": "Gowardhan Butter Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Butter",
    "brand": "Gowardhan",
    "mrp": 54,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "butter",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-045",
    "name": "Gowardhan Butter Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Butter",
    "brand": "Gowardhan",
    "mrp": 165,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "butter",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "DAI-046",
    "name": "Epigamia Butter Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Butter",
    "brand": "Epigamia",
    "mrp": 56,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "butter",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-047",
    "name": "Epigamia Butter Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Butter",
    "brand": "Epigamia",
    "mrp": 57,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "butter",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-048",
    "name": "Nandini Butter Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Butter",
    "brand": "Nandini",
    "mrp": 58,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "butter",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-049",
    "name": "Nandini Butter Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Butter",
    "brand": "Nandini",
    "mrp": 59,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "butter",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-050",
    "name": "Amul Cheese Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Cheese",
    "brand": "Amul",
    "mrp": 60,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "cheese",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-051",
    "name": "Amul Cheese Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Cheese",
    "brand": "Amul",
    "mrp": 171,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "cheese",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "DAI-052",
    "name": "Mother Dairy Cheese Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Cheese",
    "brand": "Mother Dairy",
    "mrp": 62,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "cheese",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-053",
    "name": "Mother Dairy Cheese Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Cheese",
    "brand": "Mother Dairy",
    "mrp": 63,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "cheese",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-054",
    "name": "Britannia Cheese Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Cheese",
    "brand": "Britannia",
    "mrp": 64,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "cheese",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-055",
    "name": "Britannia Cheese Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Cheese",
    "brand": "Britannia",
    "mrp": 65,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "cheese",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-056",
    "name": "Nestle Cheese Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Cheese",
    "brand": "Nestle",
    "mrp": 66,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "cheese",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-057",
    "name": "Nestle Cheese Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Cheese",
    "brand": "Nestle",
    "mrp": 177,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "cheese",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "DAI-058",
    "name": "Milky Mist Cheese Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Cheese",
    "brand": "Milky Mist",
    "mrp": 68,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "cheese",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-059",
    "name": "Milky Mist Cheese Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Cheese",
    "brand": "Milky Mist",
    "mrp": 69,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "cheese",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-060",
    "name": "Gowardhan Cheese Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Cheese",
    "brand": "Gowardhan",
    "mrp": 70,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "cheese",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-061",
    "name": "Gowardhan Cheese Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Cheese",
    "brand": "Gowardhan",
    "mrp": 71,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "cheese",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-062",
    "name": "Epigamia Cheese Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Cheese",
    "brand": "Epigamia",
    "mrp": 72,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "cheese",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-063",
    "name": "Epigamia Cheese Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Cheese",
    "brand": "Epigamia",
    "mrp": 183,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "cheese",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "DAI-064",
    "name": "Nandini Cheese Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Cheese",
    "brand": "Nandini",
    "mrp": 74,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "cheese",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-065",
    "name": "Nandini Cheese Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Cheese",
    "brand": "Nandini",
    "mrp": 75,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "cheese",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-066",
    "name": "Amul Ghee Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Ghee",
    "brand": "Amul",
    "mrp": 76,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "ghee",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-067",
    "name": "Amul Ghee Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Ghee",
    "brand": "Amul",
    "mrp": 77,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "ghee",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-068",
    "name": "Mother Dairy Ghee Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Ghee",
    "brand": "Mother Dairy",
    "mrp": 78,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "ghee",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-069",
    "name": "Mother Dairy Ghee Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Ghee",
    "brand": "Mother Dairy",
    "mrp": 189,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "ghee",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "DAI-070",
    "name": "Britannia Ghee Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Ghee",
    "brand": "Britannia",
    "mrp": 80,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "ghee",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-071",
    "name": "Britannia Ghee Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Ghee",
    "brand": "Britannia",
    "mrp": 81,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "ghee",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-072",
    "name": "Nestle Ghee Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Ghee",
    "brand": "Nestle",
    "mrp": 82,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "ghee",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-073",
    "name": "Nestle Ghee Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Ghee",
    "brand": "Nestle",
    "mrp": 83,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "ghee",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-074",
    "name": "Milky Mist Ghee Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Ghee",
    "brand": "Milky Mist",
    "mrp": 84,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "ghee",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-075",
    "name": "Milky Mist Ghee Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Ghee",
    "brand": "Milky Mist",
    "mrp": 195,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "ghee",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "DAI-076",
    "name": "Gowardhan Ghee Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Ghee",
    "brand": "Gowardhan",
    "mrp": 86,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "ghee",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-077",
    "name": "Gowardhan Ghee Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Ghee",
    "brand": "Gowardhan",
    "mrp": 87,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "ghee",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-078",
    "name": "Epigamia Ghee Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Ghee",
    "brand": "Epigamia",
    "mrp": 88,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "ghee",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-079",
    "name": "Epigamia Ghee Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Ghee",
    "brand": "Epigamia",
    "mrp": 89,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "ghee",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-080",
    "name": "Nandini Ghee Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Ghee",
    "brand": "Nandini",
    "mrp": 90,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "ghee",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-081",
    "name": "Nandini Ghee Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Ghee",
    "brand": "Nandini",
    "mrp": 201,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "ghee",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "DAI-082",
    "name": "Amul Paneer Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Paneer",
    "brand": "Amul",
    "mrp": 92,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "paneer",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-083",
    "name": "Amul Paneer Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Paneer",
    "brand": "Amul",
    "mrp": 93,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "paneer",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-084",
    "name": "Mother Dairy Paneer Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Paneer",
    "brand": "Mother Dairy",
    "mrp": 94,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "paneer",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-085",
    "name": "Mother Dairy Paneer Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Paneer",
    "brand": "Mother Dairy",
    "mrp": 95,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "paneer",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-086",
    "name": "Britannia Paneer Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Paneer",
    "brand": "Britannia",
    "mrp": 96,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "paneer",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-087",
    "name": "Britannia Paneer Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Paneer",
    "brand": "Britannia",
    "mrp": 207,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "paneer",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "DAI-088",
    "name": "Nestle Paneer Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Paneer",
    "brand": "Nestle",
    "mrp": 98,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "paneer",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-089",
    "name": "Nestle Paneer Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Paneer",
    "brand": "Nestle",
    "mrp": 99,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "paneer",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-090",
    "name": "Milky Mist Paneer Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Paneer",
    "brand": "Milky Mist",
    "mrp": 100,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "paneer",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-091",
    "name": "Milky Mist Paneer Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Paneer",
    "brand": "Milky Mist",
    "mrp": 101,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "paneer",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-092",
    "name": "Gowardhan Paneer Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Paneer",
    "brand": "Gowardhan",
    "mrp": 102,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "paneer",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-093",
    "name": "Gowardhan Paneer Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Paneer",
    "brand": "Gowardhan",
    "mrp": 213,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "paneer",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "DAI-094",
    "name": "Epigamia Paneer Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Paneer",
    "brand": "Epigamia",
    "mrp": 104,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "paneer",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-095",
    "name": "Epigamia Paneer Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Paneer",
    "brand": "Epigamia",
    "mrp": 105,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "paneer",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-096",
    "name": "Nandini Paneer Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Paneer",
    "brand": "Nandini",
    "mrp": 106,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "paneer",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-097",
    "name": "Nandini Paneer Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Paneer",
    "brand": "Nandini",
    "mrp": 107,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "paneer",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-098",
    "name": "Amul Yogurt Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Yogurt",
    "brand": "Amul",
    "mrp": 108,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "yogurt",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-099",
    "name": "Amul Yogurt Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Yogurt",
    "brand": "Amul",
    "mrp": 219,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "yogurt",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "DAI-100",
    "name": "Mother Dairy Yogurt Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Yogurt",
    "brand": "Mother Dairy",
    "mrp": 110,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "yogurt",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-101",
    "name": "Mother Dairy Yogurt Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Yogurt",
    "brand": "Mother Dairy",
    "mrp": 111,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "yogurt",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-102",
    "name": "Britannia Yogurt Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Yogurt",
    "brand": "Britannia",
    "mrp": 112,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "yogurt",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-103",
    "name": "Britannia Yogurt Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Yogurt",
    "brand": "Britannia",
    "mrp": 113,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "yogurt",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-104",
    "name": "Nestle Yogurt Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Yogurt",
    "brand": "Nestle",
    "mrp": 114,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "yogurt",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-105",
    "name": "Nestle Yogurt Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Yogurt",
    "brand": "Nestle",
    "mrp": 225,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "yogurt",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "DAI-106",
    "name": "Milky Mist Yogurt Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Yogurt",
    "brand": "Milky Mist",
    "mrp": 116,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "yogurt",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-107",
    "name": "Milky Mist Yogurt Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Yogurt",
    "brand": "Milky Mist",
    "mrp": 117,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "yogurt",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-108",
    "name": "Gowardhan Yogurt Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Yogurt",
    "brand": "Gowardhan",
    "mrp": 118,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "yogurt",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-109",
    "name": "Gowardhan Yogurt Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Yogurt",
    "brand": "Gowardhan",
    "mrp": 119,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "yogurt",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-110",
    "name": "Epigamia Yogurt Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Yogurt",
    "brand": "Epigamia",
    "mrp": 120,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "yogurt",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-111",
    "name": "Epigamia Yogurt Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Yogurt",
    "brand": "Epigamia",
    "mrp": 231,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "yogurt",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "DAI-112",
    "name": "Nandini Yogurt Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Yogurt",
    "brand": "Nandini",
    "mrp": 122,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "yogurt",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-113",
    "name": "Nandini Yogurt Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Yogurt",
    "brand": "Nandini",
    "mrp": 123,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "yogurt",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-114",
    "name": "Amul Flavoured Milk Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Flavoured Milk",
    "brand": "Amul",
    "mrp": 124,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "flavoured-milk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-115",
    "name": "Amul Flavoured Milk Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Flavoured Milk",
    "brand": "Amul",
    "mrp": 125,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "flavoured-milk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-116",
    "name": "Mother Dairy Flavoured Milk Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Flavoured Milk",
    "brand": "Mother Dairy",
    "mrp": 126,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "flavoured-milk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-117",
    "name": "Mother Dairy Flavoured Milk Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Flavoured Milk",
    "brand": "Mother Dairy",
    "mrp": 237,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "flavoured-milk",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "DAI-118",
    "name": "Britannia Flavoured Milk Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Flavoured Milk",
    "brand": "Britannia",
    "mrp": 128,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "flavoured-milk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-119",
    "name": "Britannia Flavoured Milk Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Flavoured Milk",
    "brand": "Britannia",
    "mrp": 129,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "flavoured-milk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-120",
    "name": "Nestle Flavoured Milk Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Flavoured Milk",
    "brand": "Nestle",
    "mrp": 130,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "flavoured-milk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-121",
    "name": "Nestle Flavoured Milk Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Flavoured Milk",
    "brand": "Nestle",
    "mrp": 131,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "flavoured-milk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-122",
    "name": "Milky Mist Flavoured Milk Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Flavoured Milk",
    "brand": "Milky Mist",
    "mrp": 132,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "flavoured-milk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-123",
    "name": "Milky Mist Flavoured Milk Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Flavoured Milk",
    "brand": "Milky Mist",
    "mrp": 243,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "flavoured-milk",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "DAI-124",
    "name": "Gowardhan Flavoured Milk Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Flavoured Milk",
    "brand": "Gowardhan",
    "mrp": 134,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "flavoured-milk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-125",
    "name": "Gowardhan Flavoured Milk Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Flavoured Milk",
    "brand": "Gowardhan",
    "mrp": 135,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "flavoured-milk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-126",
    "name": "Epigamia Flavoured Milk Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Flavoured Milk",
    "brand": "Epigamia",
    "mrp": 136,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "flavoured-milk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-127",
    "name": "Epigamia Flavoured Milk Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Flavoured Milk",
    "brand": "Epigamia",
    "mrp": 137,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "flavoured-milk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-128",
    "name": "Nandini Flavoured Milk Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Flavoured Milk",
    "brand": "Nandini",
    "mrp": 138,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "flavoured-milk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-129",
    "name": "Nandini Flavoured Milk Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Flavoured Milk",
    "brand": "Nandini",
    "mrp": 249,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "flavoured-milk",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "DAI-130",
    "name": "Amul Cream Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Cream",
    "brand": "Amul",
    "mrp": 140,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "cream",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-131",
    "name": "Amul Cream Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Cream",
    "brand": "Amul",
    "mrp": 141,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "cream",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-132",
    "name": "Mother Dairy Cream Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Cream",
    "brand": "Mother Dairy",
    "mrp": 142,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "cream",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-133",
    "name": "Mother Dairy Cream Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Cream",
    "brand": "Mother Dairy",
    "mrp": 143,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "cream",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-134",
    "name": "Britannia Cream Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Cream",
    "brand": "Britannia",
    "mrp": 144,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "cream",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-135",
    "name": "Britannia Cream Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Cream",
    "brand": "Britannia",
    "mrp": 255,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "cream",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "DAI-136",
    "name": "Nestle Cream Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Cream",
    "brand": "Nestle",
    "mrp": 146,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "cream",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-137",
    "name": "Nestle Cream Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Cream",
    "brand": "Nestle",
    "mrp": 147,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "cream",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-138",
    "name": "Milky Mist Cream Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Cream",
    "brand": "Milky Mist",
    "mrp": 148,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "cream",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-139",
    "name": "Milky Mist Cream Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Cream",
    "brand": "Milky Mist",
    "mrp": 149,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "cream",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-140",
    "name": "Gowardhan Cream Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Cream",
    "brand": "Gowardhan",
    "mrp": 10,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "cream",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-141",
    "name": "Gowardhan Cream Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Cream",
    "brand": "Gowardhan",
    "mrp": 261,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "cream",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "DAI-142",
    "name": "Epigamia Cream Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Cream",
    "brand": "Epigamia",
    "mrp": 12,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "cream",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-143",
    "name": "Epigamia Cream Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Cream",
    "brand": "Epigamia",
    "mrp": 13,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "cream",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-144",
    "name": "Nandini Cream Pack",
    "category": "Dairy & Milk Products",
    "subCategory": "Cream",
    "brand": "Nandini",
    "mrp": 14,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "cream",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "DAI-145",
    "name": "Nandini Cream Special Edition",
    "category": "Dairy & Milk Products",
    "subCategory": "Cream",
    "brand": "Nandini",
    "mrp": 15,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "cream",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "SNA-146",
    "name": "Lays Chips Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Chips",
    "brand": "Lays",
    "mrp": 16,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "chips",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-147",
    "name": "Lays Chips Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Chips",
    "brand": "Lays",
    "mrp": 267,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "chips",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-148",
    "name": "Kurkure Chips Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Chips",
    "brand": "Kurkure",
    "mrp": 18,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "chips",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-149",
    "name": "Kurkure Chips Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Chips",
    "brand": "Kurkure",
    "mrp": 19,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "chips",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-150",
    "name": "Haldirams Chips Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Chips",
    "brand": "Haldirams",
    "mrp": 20,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "chips",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-151",
    "name": "Haldirams Chips Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Chips",
    "brand": "Haldirams",
    "mrp": 21,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "chips",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-152",
    "name": "Bingo Chips Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Chips",
    "brand": "Bingo",
    "mrp": 22,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "chips",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-153",
    "name": "Bingo Chips Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Chips",
    "brand": "Bingo",
    "mrp": 273,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "chips",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-154",
    "name": "Doritos Chips Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Chips",
    "brand": "Doritos",
    "mrp": 24,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "chips",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-155",
    "name": "Doritos Chips Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Chips",
    "brand": "Doritos",
    "mrp": 25,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "chips",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-156",
    "name": "Pringles Chips Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Chips",
    "brand": "Pringles",
    "mrp": 26,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "chips",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-157",
    "name": "Pringles Chips Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Chips",
    "brand": "Pringles",
    "mrp": 27,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "chips",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-158",
    "name": "Cornitos Chips Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Chips",
    "brand": "Cornitos",
    "mrp": 28,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "chips",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-159",
    "name": "Cornitos Chips Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Chips",
    "brand": "Cornitos",
    "mrp": 279,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "chips",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-160",
    "name": "Act II Chips Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Chips",
    "brand": "Act II",
    "mrp": 30,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "chips",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-161",
    "name": "Act II Chips Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Chips",
    "brand": "Act II",
    "mrp": 31,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "chips",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-162",
    "name": "Balaji Chips Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Chips",
    "brand": "Balaji",
    "mrp": 32,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "chips",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-163",
    "name": "Balaji Chips Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Chips",
    "brand": "Balaji",
    "mrp": 33,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "chips",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-164",
    "name": "Bikaji Chips Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Chips",
    "brand": "Bikaji",
    "mrp": 34,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "chips",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-165",
    "name": "Bikaji Chips Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Chips",
    "brand": "Bikaji",
    "mrp": 285,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "chips",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-166",
    "name": "Bikano Chips Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Chips",
    "brand": "Bikano",
    "mrp": 36,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "chips",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-167",
    "name": "Bikano Chips Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Chips",
    "brand": "Bikano",
    "mrp": 37,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "chips",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-168",
    "name": "Too Yumm Chips Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Chips",
    "brand": "Too Yumm",
    "mrp": 38,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "chips",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-169",
    "name": "Too Yumm Chips Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Chips",
    "brand": "Too Yumm",
    "mrp": 39,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "chips",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-170",
    "name": "Lays Namkeen Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Namkeen",
    "brand": "Lays",
    "mrp": 40,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "namkeen",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-171",
    "name": "Lays Namkeen Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Namkeen",
    "brand": "Lays",
    "mrp": 291,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "namkeen",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-172",
    "name": "Kurkure Namkeen Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Namkeen",
    "brand": "Kurkure",
    "mrp": 42,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "namkeen",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-173",
    "name": "Kurkure Namkeen Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Namkeen",
    "brand": "Kurkure",
    "mrp": 43,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "namkeen",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-174",
    "name": "Haldirams Namkeen Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Namkeen",
    "brand": "Haldirams",
    "mrp": 44,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "namkeen",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-175",
    "name": "Haldirams Namkeen Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Namkeen",
    "brand": "Haldirams",
    "mrp": 45,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "namkeen",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-176",
    "name": "Bingo Namkeen Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Namkeen",
    "brand": "Bingo",
    "mrp": 46,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "namkeen",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-177",
    "name": "Bingo Namkeen Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Namkeen",
    "brand": "Bingo",
    "mrp": 297,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "namkeen",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-178",
    "name": "Doritos Namkeen Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Namkeen",
    "brand": "Doritos",
    "mrp": 48,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "namkeen",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-179",
    "name": "Doritos Namkeen Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Namkeen",
    "brand": "Doritos",
    "mrp": 49,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "namkeen",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-180",
    "name": "Pringles Namkeen Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Namkeen",
    "brand": "Pringles",
    "mrp": 50,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "namkeen",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-181",
    "name": "Pringles Namkeen Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Namkeen",
    "brand": "Pringles",
    "mrp": 51,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "namkeen",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-182",
    "name": "Cornitos Namkeen Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Namkeen",
    "brand": "Cornitos",
    "mrp": 52,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "namkeen",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-183",
    "name": "Cornitos Namkeen Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Namkeen",
    "brand": "Cornitos",
    "mrp": 303,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "namkeen",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-184",
    "name": "Act II Namkeen Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Namkeen",
    "brand": "Act II",
    "mrp": 54,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "namkeen",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-185",
    "name": "Act II Namkeen Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Namkeen",
    "brand": "Act II",
    "mrp": 55,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "namkeen",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-186",
    "name": "Balaji Namkeen Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Namkeen",
    "brand": "Balaji",
    "mrp": 56,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "namkeen",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-187",
    "name": "Balaji Namkeen Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Namkeen",
    "brand": "Balaji",
    "mrp": 57,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "namkeen",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-188",
    "name": "Bikaji Namkeen Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Namkeen",
    "brand": "Bikaji",
    "mrp": 58,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "namkeen",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-189",
    "name": "Bikaji Namkeen Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Namkeen",
    "brand": "Bikaji",
    "mrp": 309,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "namkeen",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-190",
    "name": "Bikano Namkeen Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Namkeen",
    "brand": "Bikano",
    "mrp": 60,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "namkeen",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-191",
    "name": "Bikano Namkeen Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Namkeen",
    "brand": "Bikano",
    "mrp": 61,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "namkeen",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-192",
    "name": "Too Yumm Namkeen Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Namkeen",
    "brand": "Too Yumm",
    "mrp": 62,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "namkeen",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-193",
    "name": "Too Yumm Namkeen Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Namkeen",
    "brand": "Too Yumm",
    "mrp": 63,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "namkeen",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-194",
    "name": "Lays Nachos Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Nachos",
    "brand": "Lays",
    "mrp": 64,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "nachos",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-195",
    "name": "Lays Nachos Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Nachos",
    "brand": "Lays",
    "mrp": 315,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "nachos",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-196",
    "name": "Kurkure Nachos Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Nachos",
    "brand": "Kurkure",
    "mrp": 66,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "nachos",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-197",
    "name": "Kurkure Nachos Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Nachos",
    "brand": "Kurkure",
    "mrp": 67,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "nachos",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-198",
    "name": "Haldirams Nachos Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Nachos",
    "brand": "Haldirams",
    "mrp": 68,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "nachos",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-199",
    "name": "Haldirams Nachos Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Nachos",
    "brand": "Haldirams",
    "mrp": 69,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "nachos",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-200",
    "name": "Bingo Nachos Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Nachos",
    "brand": "Bingo",
    "mrp": 70,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "nachos",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-201",
    "name": "Bingo Nachos Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Nachos",
    "brand": "Bingo",
    "mrp": 321,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "nachos",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-202",
    "name": "Doritos Nachos Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Nachos",
    "brand": "Doritos",
    "mrp": 72,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "nachos",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-203",
    "name": "Doritos Nachos Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Nachos",
    "brand": "Doritos",
    "mrp": 73,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "nachos",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-204",
    "name": "Pringles Nachos Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Nachos",
    "brand": "Pringles",
    "mrp": 74,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "nachos",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-205",
    "name": "Pringles Nachos Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Nachos",
    "brand": "Pringles",
    "mrp": 75,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "nachos",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-206",
    "name": "Cornitos Nachos Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Nachos",
    "brand": "Cornitos",
    "mrp": 76,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "nachos",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-207",
    "name": "Cornitos Nachos Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Nachos",
    "brand": "Cornitos",
    "mrp": 327,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "nachos",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-208",
    "name": "Act II Nachos Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Nachos",
    "brand": "Act II",
    "mrp": 78,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "nachos",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-209",
    "name": "Act II Nachos Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Nachos",
    "brand": "Act II",
    "mrp": 79,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "nachos",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-210",
    "name": "Balaji Nachos Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Nachos",
    "brand": "Balaji",
    "mrp": 80,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "nachos",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-211",
    "name": "Balaji Nachos Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Nachos",
    "brand": "Balaji",
    "mrp": 81,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "nachos",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-212",
    "name": "Bikaji Nachos Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Nachos",
    "brand": "Bikaji",
    "mrp": 82,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "nachos",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-213",
    "name": "Bikaji Nachos Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Nachos",
    "brand": "Bikaji",
    "mrp": 333,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "nachos",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-214",
    "name": "Bikano Nachos Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Nachos",
    "brand": "Bikano",
    "mrp": 84,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "nachos",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-215",
    "name": "Bikano Nachos Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Nachos",
    "brand": "Bikano",
    "mrp": 85,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "nachos",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-216",
    "name": "Too Yumm Nachos Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Nachos",
    "brand": "Too Yumm",
    "mrp": 86,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "nachos",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-217",
    "name": "Too Yumm Nachos Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Nachos",
    "brand": "Too Yumm",
    "mrp": 87,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "nachos",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-218",
    "name": "Lays Popcorn Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Popcorn",
    "brand": "Lays",
    "mrp": 88,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "popcorn",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-219",
    "name": "Lays Popcorn Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Popcorn",
    "brand": "Lays",
    "mrp": 339,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "popcorn",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-220",
    "name": "Kurkure Popcorn Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Popcorn",
    "brand": "Kurkure",
    "mrp": 90,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "popcorn",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-221",
    "name": "Kurkure Popcorn Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Popcorn",
    "brand": "Kurkure",
    "mrp": 91,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "popcorn",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-222",
    "name": "Haldirams Popcorn Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Popcorn",
    "brand": "Haldirams",
    "mrp": 92,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "popcorn",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-223",
    "name": "Haldirams Popcorn Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Popcorn",
    "brand": "Haldirams",
    "mrp": 93,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "popcorn",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-224",
    "name": "Bingo Popcorn Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Popcorn",
    "brand": "Bingo",
    "mrp": 94,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "popcorn",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-225",
    "name": "Bingo Popcorn Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Popcorn",
    "brand": "Bingo",
    "mrp": 345,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "popcorn",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-226",
    "name": "Doritos Popcorn Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Popcorn",
    "brand": "Doritos",
    "mrp": 96,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "popcorn",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-227",
    "name": "Doritos Popcorn Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Popcorn",
    "brand": "Doritos",
    "mrp": 97,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "popcorn",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-228",
    "name": "Pringles Popcorn Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Popcorn",
    "brand": "Pringles",
    "mrp": 98,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "popcorn",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-229",
    "name": "Pringles Popcorn Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Popcorn",
    "brand": "Pringles",
    "mrp": 99,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "popcorn",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-230",
    "name": "Cornitos Popcorn Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Popcorn",
    "brand": "Cornitos",
    "mrp": 100,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "popcorn",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-231",
    "name": "Cornitos Popcorn Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Popcorn",
    "brand": "Cornitos",
    "mrp": 351,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "popcorn",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-232",
    "name": "Act II Popcorn Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Popcorn",
    "brand": "Act II",
    "mrp": 102,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "popcorn",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-233",
    "name": "Act II Popcorn Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Popcorn",
    "brand": "Act II",
    "mrp": 103,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "popcorn",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-234",
    "name": "Balaji Popcorn Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Popcorn",
    "brand": "Balaji",
    "mrp": 104,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "popcorn",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-235",
    "name": "Balaji Popcorn Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Popcorn",
    "brand": "Balaji",
    "mrp": 105,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "popcorn",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-236",
    "name": "Bikaji Popcorn Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Popcorn",
    "brand": "Bikaji",
    "mrp": 106,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "popcorn",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-237",
    "name": "Bikaji Popcorn Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Popcorn",
    "brand": "Bikaji",
    "mrp": 357,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "popcorn",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-238",
    "name": "Bikano Popcorn Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Popcorn",
    "brand": "Bikano",
    "mrp": 108,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "popcorn",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-239",
    "name": "Bikano Popcorn Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Popcorn",
    "brand": "Bikano",
    "mrp": 109,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "popcorn",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-240",
    "name": "Too Yumm Popcorn Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Popcorn",
    "brand": "Too Yumm",
    "mrp": 110,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "popcorn",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-241",
    "name": "Too Yumm Popcorn Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Popcorn",
    "brand": "Too Yumm",
    "mrp": 111,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "popcorn",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-242",
    "name": "Lays Roasted Snacks Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Roasted Snacks",
    "brand": "Lays",
    "mrp": 112,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "roasted-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-243",
    "name": "Lays Roasted Snacks Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Roasted Snacks",
    "brand": "Lays",
    "mrp": 363,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "roasted-snacks",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-244",
    "name": "Kurkure Roasted Snacks Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Roasted Snacks",
    "brand": "Kurkure",
    "mrp": 114,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "roasted-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-245",
    "name": "Kurkure Roasted Snacks Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Roasted Snacks",
    "brand": "Kurkure",
    "mrp": 115,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "roasted-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-246",
    "name": "Haldirams Roasted Snacks Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Roasted Snacks",
    "brand": "Haldirams",
    "mrp": 116,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "roasted-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-247",
    "name": "Haldirams Roasted Snacks Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Roasted Snacks",
    "brand": "Haldirams",
    "mrp": 117,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "roasted-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-248",
    "name": "Bingo Roasted Snacks Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Roasted Snacks",
    "brand": "Bingo",
    "mrp": 118,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "roasted-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-249",
    "name": "Bingo Roasted Snacks Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Roasted Snacks",
    "brand": "Bingo",
    "mrp": 369,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "roasted-snacks",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-250",
    "name": "Doritos Roasted Snacks Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Roasted Snacks",
    "brand": "Doritos",
    "mrp": 120,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "roasted-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-251",
    "name": "Doritos Roasted Snacks Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Roasted Snacks",
    "brand": "Doritos",
    "mrp": 121,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "roasted-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-252",
    "name": "Pringles Roasted Snacks Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Roasted Snacks",
    "brand": "Pringles",
    "mrp": 122,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "roasted-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-253",
    "name": "Pringles Roasted Snacks Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Roasted Snacks",
    "brand": "Pringles",
    "mrp": 123,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "roasted-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-254",
    "name": "Cornitos Roasted Snacks Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Roasted Snacks",
    "brand": "Cornitos",
    "mrp": 124,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "roasted-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-255",
    "name": "Cornitos Roasted Snacks Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Roasted Snacks",
    "brand": "Cornitos",
    "mrp": 375,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "roasted-snacks",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-256",
    "name": "Act II Roasted Snacks Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Roasted Snacks",
    "brand": "Act II",
    "mrp": 126,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "roasted-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-257",
    "name": "Act II Roasted Snacks Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Roasted Snacks",
    "brand": "Act II",
    "mrp": 127,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "roasted-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-258",
    "name": "Balaji Roasted Snacks Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Roasted Snacks",
    "brand": "Balaji",
    "mrp": 128,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "roasted-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-259",
    "name": "Balaji Roasted Snacks Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Roasted Snacks",
    "brand": "Balaji",
    "mrp": 129,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "roasted-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-260",
    "name": "Bikaji Roasted Snacks Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Roasted Snacks",
    "brand": "Bikaji",
    "mrp": 130,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "roasted-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-261",
    "name": "Bikaji Roasted Snacks Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Roasted Snacks",
    "brand": "Bikaji",
    "mrp": 381,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "roasted-snacks",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-262",
    "name": "Bikano Roasted Snacks Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Roasted Snacks",
    "brand": "Bikano",
    "mrp": 132,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "roasted-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-263",
    "name": "Bikano Roasted Snacks Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Roasted Snacks",
    "brand": "Bikano",
    "mrp": 133,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "roasted-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-264",
    "name": "Too Yumm Roasted Snacks Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Roasted Snacks",
    "brand": "Too Yumm",
    "mrp": 134,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "roasted-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-265",
    "name": "Too Yumm Roasted Snacks Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Roasted Snacks",
    "brand": "Too Yumm",
    "mrp": 135,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "roasted-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-266",
    "name": "Lays Biscuits & Wafers Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Biscuits & Wafers",
    "brand": "Lays",
    "mrp": 136,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "biscuits---wafers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-267",
    "name": "Lays Biscuits & Wafers Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Biscuits & Wafers",
    "brand": "Lays",
    "mrp": 387,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "biscuits---wafers",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-268",
    "name": "Kurkure Biscuits & Wafers Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Biscuits & Wafers",
    "brand": "Kurkure",
    "mrp": 138,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "biscuits---wafers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-269",
    "name": "Kurkure Biscuits & Wafers Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Biscuits & Wafers",
    "brand": "Kurkure",
    "mrp": 139,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "biscuits---wafers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-270",
    "name": "Haldirams Biscuits & Wafers Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Biscuits & Wafers",
    "brand": "Haldirams",
    "mrp": 140,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "biscuits---wafers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-271",
    "name": "Haldirams Biscuits & Wafers Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Biscuits & Wafers",
    "brand": "Haldirams",
    "mrp": 141,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "biscuits---wafers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-272",
    "name": "Bingo Biscuits & Wafers Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Biscuits & Wafers",
    "brand": "Bingo",
    "mrp": 142,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "biscuits---wafers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-273",
    "name": "Bingo Biscuits & Wafers Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Biscuits & Wafers",
    "brand": "Bingo",
    "mrp": 393,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "biscuits---wafers",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-274",
    "name": "Doritos Biscuits & Wafers Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Biscuits & Wafers",
    "brand": "Doritos",
    "mrp": 144,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "biscuits---wafers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-275",
    "name": "Doritos Biscuits & Wafers Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Biscuits & Wafers",
    "brand": "Doritos",
    "mrp": 145,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "biscuits---wafers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-276",
    "name": "Pringles Biscuits & Wafers Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Biscuits & Wafers",
    "brand": "Pringles",
    "mrp": 146,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "biscuits---wafers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-277",
    "name": "Pringles Biscuits & Wafers Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Biscuits & Wafers",
    "brand": "Pringles",
    "mrp": 147,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "biscuits---wafers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-278",
    "name": "Cornitos Biscuits & Wafers Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Biscuits & Wafers",
    "brand": "Cornitos",
    "mrp": 148,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "biscuits---wafers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-279",
    "name": "Cornitos Biscuits & Wafers Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Biscuits & Wafers",
    "brand": "Cornitos",
    "mrp": 399,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "biscuits---wafers",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-280",
    "name": "Act II Biscuits & Wafers Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Biscuits & Wafers",
    "brand": "Act II",
    "mrp": 10,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "biscuits---wafers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-281",
    "name": "Act II Biscuits & Wafers Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Biscuits & Wafers",
    "brand": "Act II",
    "mrp": 11,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "biscuits---wafers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-282",
    "name": "Balaji Biscuits & Wafers Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Biscuits & Wafers",
    "brand": "Balaji",
    "mrp": 12,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "biscuits---wafers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-283",
    "name": "Balaji Biscuits & Wafers Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Biscuits & Wafers",
    "brand": "Balaji",
    "mrp": 13,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "biscuits---wafers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-284",
    "name": "Bikaji Biscuits & Wafers Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Biscuits & Wafers",
    "brand": "Bikaji",
    "mrp": 14,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "biscuits---wafers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-285",
    "name": "Bikaji Biscuits & Wafers Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Biscuits & Wafers",
    "brand": "Bikaji",
    "mrp": 405,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "biscuits---wafers",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-286",
    "name": "Bikano Biscuits & Wafers Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Biscuits & Wafers",
    "brand": "Bikano",
    "mrp": 16,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "biscuits---wafers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-287",
    "name": "Bikano Biscuits & Wafers Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Biscuits & Wafers",
    "brand": "Bikano",
    "mrp": 17,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "biscuits---wafers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-288",
    "name": "Too Yumm Biscuits & Wafers Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Biscuits & Wafers",
    "brand": "Too Yumm",
    "mrp": 18,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "biscuits---wafers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-289",
    "name": "Too Yumm Biscuits & Wafers Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Biscuits & Wafers",
    "brand": "Too Yumm",
    "mrp": 19,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "biscuits---wafers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-290",
    "name": "Lays Bhujia Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Bhujia",
    "brand": "Lays",
    "mrp": 20,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "bhujia",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-291",
    "name": "Lays Bhujia Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Bhujia",
    "brand": "Lays",
    "mrp": 411,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "bhujia",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-292",
    "name": "Kurkure Bhujia Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Bhujia",
    "brand": "Kurkure",
    "mrp": 22,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "bhujia",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-293",
    "name": "Kurkure Bhujia Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Bhujia",
    "brand": "Kurkure",
    "mrp": 23,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "bhujia",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-294",
    "name": "Haldirams Bhujia Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Bhujia",
    "brand": "Haldirams",
    "mrp": 24,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "bhujia",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-295",
    "name": "Haldirams Bhujia Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Bhujia",
    "brand": "Haldirams",
    "mrp": 25,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "bhujia",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-296",
    "name": "Bingo Bhujia Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Bhujia",
    "brand": "Bingo",
    "mrp": 26,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "bhujia",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-297",
    "name": "Bingo Bhujia Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Bhujia",
    "brand": "Bingo",
    "mrp": 417,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "bhujia",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-298",
    "name": "Doritos Bhujia Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Bhujia",
    "brand": "Doritos",
    "mrp": 28,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "bhujia",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-299",
    "name": "Doritos Bhujia Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Bhujia",
    "brand": "Doritos",
    "mrp": 29,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "bhujia",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-300",
    "name": "Pringles Bhujia Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Bhujia",
    "brand": "Pringles",
    "mrp": 30,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "bhujia",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-301",
    "name": "Pringles Bhujia Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Bhujia",
    "brand": "Pringles",
    "mrp": 31,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "bhujia",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-302",
    "name": "Cornitos Bhujia Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Bhujia",
    "brand": "Cornitos",
    "mrp": 32,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "bhujia",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-303",
    "name": "Cornitos Bhujia Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Bhujia",
    "brand": "Cornitos",
    "mrp": 423,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "bhujia",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-304",
    "name": "Act II Bhujia Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Bhujia",
    "brand": "Act II",
    "mrp": 34,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "bhujia",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-305",
    "name": "Act II Bhujia Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Bhujia",
    "brand": "Act II",
    "mrp": 35,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "bhujia",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-306",
    "name": "Balaji Bhujia Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Bhujia",
    "brand": "Balaji",
    "mrp": 36,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "bhujia",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-307",
    "name": "Balaji Bhujia Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Bhujia",
    "brand": "Balaji",
    "mrp": 37,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "bhujia",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-308",
    "name": "Bikaji Bhujia Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Bhujia",
    "brand": "Bikaji",
    "mrp": 38,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "bhujia",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-309",
    "name": "Bikaji Bhujia Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Bhujia",
    "brand": "Bikaji",
    "mrp": 429,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "bhujia",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "SNA-310",
    "name": "Bikano Bhujia Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Bhujia",
    "brand": "Bikano",
    "mrp": 40,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "bhujia",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-311",
    "name": "Bikano Bhujia Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Bhujia",
    "brand": "Bikano",
    "mrp": 41,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "bhujia",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-312",
    "name": "Too Yumm Bhujia Pack",
    "category": "Snacks & Namkeen",
    "subCategory": "Bhujia",
    "brand": "Too Yumm",
    "mrp": 42,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "bhujia",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "SNA-313",
    "name": "Too Yumm Bhujia Special Edition",
    "category": "Snacks & Namkeen",
    "subCategory": "Bhujia",
    "brand": "Too Yumm",
    "mrp": 43,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "bhujia",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BAK-314",
    "name": "Parle Bread Pack",
    "category": "Bakery & Bread",
    "subCategory": "Bread",
    "brand": "Parle",
    "mrp": 44,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "bread",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-315",
    "name": "Parle Bread Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Bread",
    "brand": "Parle",
    "mrp": 435,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "bread",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAK-316",
    "name": "Britannia Bread Pack",
    "category": "Bakery & Bread",
    "subCategory": "Bread",
    "brand": "Britannia",
    "mrp": 46,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "bread",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-317",
    "name": "Britannia Bread Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Bread",
    "brand": "Britannia",
    "mrp": 47,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "bread",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-318",
    "name": "Oreo Bread Pack",
    "category": "Bakery & Bread",
    "subCategory": "Bread",
    "brand": "Oreo",
    "mrp": 48,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "bread",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-319",
    "name": "Oreo Bread Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Bread",
    "brand": "Oreo",
    "mrp": 49,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "bread",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-320",
    "name": "Sunfeast Bread Pack",
    "category": "Bakery & Bread",
    "subCategory": "Bread",
    "brand": "Sunfeast",
    "mrp": 50,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "bread",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-321",
    "name": "Sunfeast Bread Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Bread",
    "brand": "Sunfeast",
    "mrp": 441,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "bread",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAK-322",
    "name": "Unibic Bread Pack",
    "category": "Bakery & Bread",
    "subCategory": "Bread",
    "brand": "Unibic",
    "mrp": 52,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "bread",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-323",
    "name": "Unibic Bread Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Bread",
    "brand": "Unibic",
    "mrp": 53,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "bread",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-324",
    "name": "Bisk Farm Bread Pack",
    "category": "Bakery & Bread",
    "subCategory": "Bread",
    "brand": "Bisk Farm",
    "mrp": 54,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "bread",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-325",
    "name": "Bisk Farm Bread Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Bread",
    "brand": "Bisk Farm",
    "mrp": 55,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "bread",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-326",
    "name": "Cadbury Bread Pack",
    "category": "Bakery & Bread",
    "subCategory": "Bread",
    "brand": "Cadbury",
    "mrp": 56,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "bread",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-327",
    "name": "Cadbury Bread Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Bread",
    "brand": "Cadbury",
    "mrp": 447,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "bread",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAK-328",
    "name": "Pillsbury Bread Pack",
    "category": "Bakery & Bread",
    "subCategory": "Bread",
    "brand": "Pillsbury",
    "mrp": 58,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "bread",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-329",
    "name": "Pillsbury Bread Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Bread",
    "brand": "Pillsbury",
    "mrp": 59,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "bread",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-330",
    "name": "Harvest Gold Bread Pack",
    "category": "Bakery & Bread",
    "subCategory": "Bread",
    "brand": "Harvest Gold",
    "mrp": 60,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "bread",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-331",
    "name": "Harvest Gold Bread Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Bread",
    "brand": "Harvest Gold",
    "mrp": 61,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "bread",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-332",
    "name": "Parle Biscuits Pack",
    "category": "Bakery & Bread",
    "subCategory": "Biscuits",
    "brand": "Parle",
    "mrp": 62,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "biscuits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-333",
    "name": "Parle Biscuits Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Biscuits",
    "brand": "Parle",
    "mrp": 453,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "biscuits",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAK-334",
    "name": "Britannia Biscuits Pack",
    "category": "Bakery & Bread",
    "subCategory": "Biscuits",
    "brand": "Britannia",
    "mrp": 64,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "biscuits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-335",
    "name": "Britannia Biscuits Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Biscuits",
    "brand": "Britannia",
    "mrp": 65,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "biscuits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-336",
    "name": "Oreo Biscuits Pack",
    "category": "Bakery & Bread",
    "subCategory": "Biscuits",
    "brand": "Oreo",
    "mrp": 66,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "biscuits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-337",
    "name": "Oreo Biscuits Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Biscuits",
    "brand": "Oreo",
    "mrp": 67,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "biscuits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-338",
    "name": "Sunfeast Biscuits Pack",
    "category": "Bakery & Bread",
    "subCategory": "Biscuits",
    "brand": "Sunfeast",
    "mrp": 68,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "biscuits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-339",
    "name": "Sunfeast Biscuits Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Biscuits",
    "brand": "Sunfeast",
    "mrp": 459,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "biscuits",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAK-340",
    "name": "Unibic Biscuits Pack",
    "category": "Bakery & Bread",
    "subCategory": "Biscuits",
    "brand": "Unibic",
    "mrp": 70,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "biscuits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-341",
    "name": "Unibic Biscuits Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Biscuits",
    "brand": "Unibic",
    "mrp": 71,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "biscuits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-342",
    "name": "Bisk Farm Biscuits Pack",
    "category": "Bakery & Bread",
    "subCategory": "Biscuits",
    "brand": "Bisk Farm",
    "mrp": 72,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "biscuits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-343",
    "name": "Bisk Farm Biscuits Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Biscuits",
    "brand": "Bisk Farm",
    "mrp": 73,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "biscuits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-344",
    "name": "Cadbury Biscuits Pack",
    "category": "Bakery & Bread",
    "subCategory": "Biscuits",
    "brand": "Cadbury",
    "mrp": 74,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "biscuits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-345",
    "name": "Cadbury Biscuits Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Biscuits",
    "brand": "Cadbury",
    "mrp": 465,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "biscuits",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAK-346",
    "name": "Pillsbury Biscuits Pack",
    "category": "Bakery & Bread",
    "subCategory": "Biscuits",
    "brand": "Pillsbury",
    "mrp": 76,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "biscuits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-347",
    "name": "Pillsbury Biscuits Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Biscuits",
    "brand": "Pillsbury",
    "mrp": 77,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "biscuits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-348",
    "name": "Harvest Gold Biscuits Pack",
    "category": "Bakery & Bread",
    "subCategory": "Biscuits",
    "brand": "Harvest Gold",
    "mrp": 78,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "biscuits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-349",
    "name": "Harvest Gold Biscuits Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Biscuits",
    "brand": "Harvest Gold",
    "mrp": 79,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "biscuits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-350",
    "name": "Parle Cookies Pack",
    "category": "Bakery & Bread",
    "subCategory": "Cookies",
    "brand": "Parle",
    "mrp": 80,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "cookies",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-351",
    "name": "Parle Cookies Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Cookies",
    "brand": "Parle",
    "mrp": 471,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "cookies",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAK-352",
    "name": "Britannia Cookies Pack",
    "category": "Bakery & Bread",
    "subCategory": "Cookies",
    "brand": "Britannia",
    "mrp": 82,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "cookies",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-353",
    "name": "Britannia Cookies Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Cookies",
    "brand": "Britannia",
    "mrp": 83,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "cookies",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-354",
    "name": "Oreo Cookies Pack",
    "category": "Bakery & Bread",
    "subCategory": "Cookies",
    "brand": "Oreo",
    "mrp": 84,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "cookies",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-355",
    "name": "Oreo Cookies Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Cookies",
    "brand": "Oreo",
    "mrp": 85,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "cookies",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-356",
    "name": "Sunfeast Cookies Pack",
    "category": "Bakery & Bread",
    "subCategory": "Cookies",
    "brand": "Sunfeast",
    "mrp": 86,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "cookies",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-357",
    "name": "Sunfeast Cookies Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Cookies",
    "brand": "Sunfeast",
    "mrp": 477,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "cookies",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAK-358",
    "name": "Unibic Cookies Pack",
    "category": "Bakery & Bread",
    "subCategory": "Cookies",
    "brand": "Unibic",
    "mrp": 88,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "cookies",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-359",
    "name": "Unibic Cookies Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Cookies",
    "brand": "Unibic",
    "mrp": 89,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "cookies",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-360",
    "name": "Bisk Farm Cookies Pack",
    "category": "Bakery & Bread",
    "subCategory": "Cookies",
    "brand": "Bisk Farm",
    "mrp": 90,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "cookies",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-361",
    "name": "Bisk Farm Cookies Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Cookies",
    "brand": "Bisk Farm",
    "mrp": 91,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "cookies",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-362",
    "name": "Cadbury Cookies Pack",
    "category": "Bakery & Bread",
    "subCategory": "Cookies",
    "brand": "Cadbury",
    "mrp": 92,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "cookies",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-363",
    "name": "Cadbury Cookies Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Cookies",
    "brand": "Cadbury",
    "mrp": 483,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "cookies",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAK-364",
    "name": "Pillsbury Cookies Pack",
    "category": "Bakery & Bread",
    "subCategory": "Cookies",
    "brand": "Pillsbury",
    "mrp": 94,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "cookies",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-365",
    "name": "Pillsbury Cookies Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Cookies",
    "brand": "Pillsbury",
    "mrp": 95,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "cookies",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-366",
    "name": "Harvest Gold Cookies Pack",
    "category": "Bakery & Bread",
    "subCategory": "Cookies",
    "brand": "Harvest Gold",
    "mrp": 96,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "cookies",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-367",
    "name": "Harvest Gold Cookies Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Cookies",
    "brand": "Harvest Gold",
    "mrp": 97,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "cookies",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-368",
    "name": "Parle Cake Pack",
    "category": "Bakery & Bread",
    "subCategory": "Cake",
    "brand": "Parle",
    "mrp": 98,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "cake",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-369",
    "name": "Parle Cake Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Cake",
    "brand": "Parle",
    "mrp": 489,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "cake",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAK-370",
    "name": "Britannia Cake Pack",
    "category": "Bakery & Bread",
    "subCategory": "Cake",
    "brand": "Britannia",
    "mrp": 100,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "cake",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-371",
    "name": "Britannia Cake Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Cake",
    "brand": "Britannia",
    "mrp": 101,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "cake",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-372",
    "name": "Oreo Cake Pack",
    "category": "Bakery & Bread",
    "subCategory": "Cake",
    "brand": "Oreo",
    "mrp": 102,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "cake",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-373",
    "name": "Oreo Cake Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Cake",
    "brand": "Oreo",
    "mrp": 103,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "cake",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-374",
    "name": "Sunfeast Cake Pack",
    "category": "Bakery & Bread",
    "subCategory": "Cake",
    "brand": "Sunfeast",
    "mrp": 104,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "cake",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-375",
    "name": "Sunfeast Cake Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Cake",
    "brand": "Sunfeast",
    "mrp": 495,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "cake",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAK-376",
    "name": "Unibic Cake Pack",
    "category": "Bakery & Bread",
    "subCategory": "Cake",
    "brand": "Unibic",
    "mrp": 106,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "cake",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-377",
    "name": "Unibic Cake Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Cake",
    "brand": "Unibic",
    "mrp": 107,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "cake",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-378",
    "name": "Bisk Farm Cake Pack",
    "category": "Bakery & Bread",
    "subCategory": "Cake",
    "brand": "Bisk Farm",
    "mrp": 108,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "cake",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-379",
    "name": "Bisk Farm Cake Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Cake",
    "brand": "Bisk Farm",
    "mrp": 109,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "cake",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-380",
    "name": "Cadbury Cake Pack",
    "category": "Bakery & Bread",
    "subCategory": "Cake",
    "brand": "Cadbury",
    "mrp": 110,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "cake",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-381",
    "name": "Cadbury Cake Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Cake",
    "brand": "Cadbury",
    "mrp": 121,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "cake",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAK-382",
    "name": "Pillsbury Cake Pack",
    "category": "Bakery & Bread",
    "subCategory": "Cake",
    "brand": "Pillsbury",
    "mrp": 112,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "cake",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-383",
    "name": "Pillsbury Cake Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Cake",
    "brand": "Pillsbury",
    "mrp": 113,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "cake",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-384",
    "name": "Harvest Gold Cake Pack",
    "category": "Bakery & Bread",
    "subCategory": "Cake",
    "brand": "Harvest Gold",
    "mrp": 114,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "cake",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-385",
    "name": "Harvest Gold Cake Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Cake",
    "brand": "Harvest Gold",
    "mrp": 115,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "cake",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-386",
    "name": "Parle Rusk Pack",
    "category": "Bakery & Bread",
    "subCategory": "Rusk",
    "brand": "Parle",
    "mrp": 116,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "rusk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-387",
    "name": "Parle Rusk Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Rusk",
    "brand": "Parle",
    "mrp": 127,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "rusk",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAK-388",
    "name": "Britannia Rusk Pack",
    "category": "Bakery & Bread",
    "subCategory": "Rusk",
    "brand": "Britannia",
    "mrp": 118,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "rusk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-389",
    "name": "Britannia Rusk Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Rusk",
    "brand": "Britannia",
    "mrp": 119,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "rusk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-390",
    "name": "Oreo Rusk Pack",
    "category": "Bakery & Bread",
    "subCategory": "Rusk",
    "brand": "Oreo",
    "mrp": 120,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "rusk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-391",
    "name": "Oreo Rusk Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Rusk",
    "brand": "Oreo",
    "mrp": 121,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "rusk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-392",
    "name": "Sunfeast Rusk Pack",
    "category": "Bakery & Bread",
    "subCategory": "Rusk",
    "brand": "Sunfeast",
    "mrp": 122,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "rusk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-393",
    "name": "Sunfeast Rusk Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Rusk",
    "brand": "Sunfeast",
    "mrp": 133,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "rusk",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAK-394",
    "name": "Unibic Rusk Pack",
    "category": "Bakery & Bread",
    "subCategory": "Rusk",
    "brand": "Unibic",
    "mrp": 124,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "rusk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-395",
    "name": "Unibic Rusk Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Rusk",
    "brand": "Unibic",
    "mrp": 125,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "rusk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-396",
    "name": "Bisk Farm Rusk Pack",
    "category": "Bakery & Bread",
    "subCategory": "Rusk",
    "brand": "Bisk Farm",
    "mrp": 126,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "rusk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-397",
    "name": "Bisk Farm Rusk Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Rusk",
    "brand": "Bisk Farm",
    "mrp": 127,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "rusk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-398",
    "name": "Cadbury Rusk Pack",
    "category": "Bakery & Bread",
    "subCategory": "Rusk",
    "brand": "Cadbury",
    "mrp": 128,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "rusk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-399",
    "name": "Cadbury Rusk Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Rusk",
    "brand": "Cadbury",
    "mrp": 139,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "rusk",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAK-400",
    "name": "Pillsbury Rusk Pack",
    "category": "Bakery & Bread",
    "subCategory": "Rusk",
    "brand": "Pillsbury",
    "mrp": 130,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "rusk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-401",
    "name": "Pillsbury Rusk Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Rusk",
    "brand": "Pillsbury",
    "mrp": 131,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "rusk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-402",
    "name": "Harvest Gold Rusk Pack",
    "category": "Bakery & Bread",
    "subCategory": "Rusk",
    "brand": "Harvest Gold",
    "mrp": 132,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "rusk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-403",
    "name": "Harvest Gold Rusk Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Rusk",
    "brand": "Harvest Gold",
    "mrp": 133,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "rusk",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-404",
    "name": "Parle Buns Pack",
    "category": "Bakery & Bread",
    "subCategory": "Buns",
    "brand": "Parle",
    "mrp": 134,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "buns",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-405",
    "name": "Parle Buns Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Buns",
    "brand": "Parle",
    "mrp": 145,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "buns",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAK-406",
    "name": "Britannia Buns Pack",
    "category": "Bakery & Bread",
    "subCategory": "Buns",
    "brand": "Britannia",
    "mrp": 136,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "buns",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-407",
    "name": "Britannia Buns Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Buns",
    "brand": "Britannia",
    "mrp": 137,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "buns",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-408",
    "name": "Oreo Buns Pack",
    "category": "Bakery & Bread",
    "subCategory": "Buns",
    "brand": "Oreo",
    "mrp": 138,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "buns",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-409",
    "name": "Oreo Buns Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Buns",
    "brand": "Oreo",
    "mrp": 139,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "buns",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-410",
    "name": "Sunfeast Buns Pack",
    "category": "Bakery & Bread",
    "subCategory": "Buns",
    "brand": "Sunfeast",
    "mrp": 140,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "buns",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-411",
    "name": "Sunfeast Buns Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Buns",
    "brand": "Sunfeast",
    "mrp": 151,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "buns",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAK-412",
    "name": "Unibic Buns Pack",
    "category": "Bakery & Bread",
    "subCategory": "Buns",
    "brand": "Unibic",
    "mrp": 142,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "buns",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-413",
    "name": "Unibic Buns Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Buns",
    "brand": "Unibic",
    "mrp": 143,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "buns",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-414",
    "name": "Bisk Farm Buns Pack",
    "category": "Bakery & Bread",
    "subCategory": "Buns",
    "brand": "Bisk Farm",
    "mrp": 144,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "buns",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-415",
    "name": "Bisk Farm Buns Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Buns",
    "brand": "Bisk Farm",
    "mrp": 145,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "buns",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-416",
    "name": "Cadbury Buns Pack",
    "category": "Bakery & Bread",
    "subCategory": "Buns",
    "brand": "Cadbury",
    "mrp": 146,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "buns",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-417",
    "name": "Cadbury Buns Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Buns",
    "brand": "Cadbury",
    "mrp": 157,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "buns",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAK-418",
    "name": "Pillsbury Buns Pack",
    "category": "Bakery & Bread",
    "subCategory": "Buns",
    "brand": "Pillsbury",
    "mrp": 148,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "buns",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-419",
    "name": "Pillsbury Buns Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Buns",
    "brand": "Pillsbury",
    "mrp": 149,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "buns",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-420",
    "name": "Harvest Gold Buns Pack",
    "category": "Bakery & Bread",
    "subCategory": "Buns",
    "brand": "Harvest Gold",
    "mrp": 10,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "buns",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-421",
    "name": "Harvest Gold Buns Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Buns",
    "brand": "Harvest Gold",
    "mrp": 11,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "buns",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-422",
    "name": "Parle Pastries Pack",
    "category": "Bakery & Bread",
    "subCategory": "Pastries",
    "brand": "Parle",
    "mrp": 12,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "pastries",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-423",
    "name": "Parle Pastries Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Pastries",
    "brand": "Parle",
    "mrp": 163,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "pastries",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAK-424",
    "name": "Britannia Pastries Pack",
    "category": "Bakery & Bread",
    "subCategory": "Pastries",
    "brand": "Britannia",
    "mrp": 14,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "pastries",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-425",
    "name": "Britannia Pastries Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Pastries",
    "brand": "Britannia",
    "mrp": 15,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "pastries",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-426",
    "name": "Oreo Pastries Pack",
    "category": "Bakery & Bread",
    "subCategory": "Pastries",
    "brand": "Oreo",
    "mrp": 16,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "pastries",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-427",
    "name": "Oreo Pastries Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Pastries",
    "brand": "Oreo",
    "mrp": 17,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "pastries",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-428",
    "name": "Sunfeast Pastries Pack",
    "category": "Bakery & Bread",
    "subCategory": "Pastries",
    "brand": "Sunfeast",
    "mrp": 18,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "pastries",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-429",
    "name": "Sunfeast Pastries Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Pastries",
    "brand": "Sunfeast",
    "mrp": 169,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "pastries",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAK-430",
    "name": "Unibic Pastries Pack",
    "category": "Bakery & Bread",
    "subCategory": "Pastries",
    "brand": "Unibic",
    "mrp": 20,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "pastries",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-431",
    "name": "Unibic Pastries Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Pastries",
    "brand": "Unibic",
    "mrp": 21,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "pastries",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-432",
    "name": "Bisk Farm Pastries Pack",
    "category": "Bakery & Bread",
    "subCategory": "Pastries",
    "brand": "Bisk Farm",
    "mrp": 22,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "pastries",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-433",
    "name": "Bisk Farm Pastries Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Pastries",
    "brand": "Bisk Farm",
    "mrp": 23,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "pastries",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-434",
    "name": "Cadbury Pastries Pack",
    "category": "Bakery & Bread",
    "subCategory": "Pastries",
    "brand": "Cadbury",
    "mrp": 24,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "pastries",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-435",
    "name": "Cadbury Pastries Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Pastries",
    "brand": "Cadbury",
    "mrp": 175,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "pastries",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAK-436",
    "name": "Pillsbury Pastries Pack",
    "category": "Bakery & Bread",
    "subCategory": "Pastries",
    "brand": "Pillsbury",
    "mrp": 26,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "pastries",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-437",
    "name": "Pillsbury Pastries Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Pastries",
    "brand": "Pillsbury",
    "mrp": 27,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "pastries",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-438",
    "name": "Harvest Gold Pastries Pack",
    "category": "Bakery & Bread",
    "subCategory": "Pastries",
    "brand": "Harvest Gold",
    "mrp": 28,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "pastries",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAK-439",
    "name": "Harvest Gold Pastries Special Edition",
    "category": "Bakery & Bread",
    "subCategory": "Pastries",
    "brand": "Harvest Gold",
    "mrp": 29,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "pastries",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BEV-440",
    "name": "Coca Cola Cold Drinks Pack",
    "category": "Beverages",
    "subCategory": "Cold Drinks",
    "brand": "Coca Cola",
    "mrp": 30,
    "weight": "50",
    "unit": "ml",
    "demandScore": 60,
    "tags": [
      "cold-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-441",
    "name": "Coca Cola Cold Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Cold Drinks",
    "brand": "Coca Cola",
    "mrp": 181,
    "weight": "200",
    "unit": "ml",
    "demandScore": 61,
    "tags": [
      "cold-drinks",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-442",
    "name": "Thums Up Cold Drinks Pack",
    "category": "Beverages",
    "subCategory": "Cold Drinks",
    "brand": "Thums Up",
    "mrp": 32,
    "weight": "150",
    "unit": "ml",
    "demandScore": 62,
    "tags": [
      "cold-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-443",
    "name": "Thums Up Cold Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Cold Drinks",
    "brand": "Thums Up",
    "mrp": 33,
    "weight": "400",
    "unit": "ml",
    "demandScore": 63,
    "tags": [
      "cold-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-444",
    "name": "Pepsi Cold Drinks Pack",
    "category": "Beverages",
    "subCategory": "Cold Drinks",
    "brand": "Pepsi",
    "mrp": 34,
    "weight": "250",
    "unit": "ml",
    "demandScore": 64,
    "tags": [
      "cold-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-445",
    "name": "Pepsi Cold Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Cold Drinks",
    "brand": "Pepsi",
    "mrp": 35,
    "weight": "100",
    "unit": "ml",
    "demandScore": 65,
    "tags": [
      "cold-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-446",
    "name": "Sprite Cold Drinks Pack",
    "category": "Beverages",
    "subCategory": "Cold Drinks",
    "brand": "Sprite",
    "mrp": 36,
    "weight": "350",
    "unit": "ml",
    "demandScore": 66,
    "tags": [
      "cold-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-447",
    "name": "Sprite Cold Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Cold Drinks",
    "brand": "Sprite",
    "mrp": 187,
    "weight": "300",
    "unit": "ml",
    "demandScore": 67,
    "tags": [
      "cold-drinks",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-448",
    "name": "Maaza Cold Drinks Pack",
    "category": "Beverages",
    "subCategory": "Cold Drinks",
    "brand": "Maaza",
    "mrp": 38,
    "weight": "450",
    "unit": "ml",
    "demandScore": 68,
    "tags": [
      "cold-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-449",
    "name": "Maaza Cold Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Cold Drinks",
    "brand": "Maaza",
    "mrp": 39,
    "weight": "500",
    "unit": "ml",
    "demandScore": 69,
    "tags": [
      "cold-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-450",
    "name": "Real Cold Drinks Pack",
    "category": "Beverages",
    "subCategory": "Cold Drinks",
    "brand": "Real",
    "mrp": 40,
    "weight": "50",
    "unit": "ml",
    "demandScore": 70,
    "tags": [
      "cold-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-451",
    "name": "Real Cold Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Cold Drinks",
    "brand": "Real",
    "mrp": 41,
    "weight": "200",
    "unit": "ml",
    "demandScore": 71,
    "tags": [
      "cold-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-452",
    "name": "Paper Boat Cold Drinks Pack",
    "category": "Beverages",
    "subCategory": "Cold Drinks",
    "brand": "Paper Boat",
    "mrp": 42,
    "weight": "150",
    "unit": "ml",
    "demandScore": 72,
    "tags": [
      "cold-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-453",
    "name": "Paper Boat Cold Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Cold Drinks",
    "brand": "Paper Boat",
    "mrp": 193,
    "weight": "400",
    "unit": "ml",
    "demandScore": 73,
    "tags": [
      "cold-drinks",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-454",
    "name": "Red Bull Cold Drinks Pack",
    "category": "Beverages",
    "subCategory": "Cold Drinks",
    "brand": "Red Bull",
    "mrp": 44,
    "weight": "250",
    "unit": "ml",
    "demandScore": 74,
    "tags": [
      "cold-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-455",
    "name": "Red Bull Cold Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Cold Drinks",
    "brand": "Red Bull",
    "mrp": 45,
    "weight": "100",
    "unit": "ml",
    "demandScore": 75,
    "tags": [
      "cold-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-456",
    "name": "Bisleri Cold Drinks Pack",
    "category": "Beverages",
    "subCategory": "Cold Drinks",
    "brand": "Bisleri",
    "mrp": 46,
    "weight": "350",
    "unit": "ml",
    "demandScore": 76,
    "tags": [
      "cold-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-457",
    "name": "Bisleri Cold Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Cold Drinks",
    "brand": "Bisleri",
    "mrp": 47,
    "weight": "300",
    "unit": "ml",
    "demandScore": 77,
    "tags": [
      "cold-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-458",
    "name": "Nescafe Cold Drinks Pack",
    "category": "Beverages",
    "subCategory": "Cold Drinks",
    "brand": "Nescafe",
    "mrp": 48,
    "weight": "450",
    "unit": "ml",
    "demandScore": 78,
    "tags": [
      "cold-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-459",
    "name": "Nescafe Cold Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Cold Drinks",
    "brand": "Nescafe",
    "mrp": 199,
    "weight": "500",
    "unit": "ml",
    "demandScore": 79,
    "tags": [
      "cold-drinks",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-460",
    "name": "Brooke Bond Cold Drinks Pack",
    "category": "Beverages",
    "subCategory": "Cold Drinks",
    "brand": "Brooke Bond",
    "mrp": 50,
    "weight": "50",
    "unit": "ml",
    "demandScore": 80,
    "tags": [
      "cold-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-461",
    "name": "Brooke Bond Cold Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Cold Drinks",
    "brand": "Brooke Bond",
    "mrp": 51,
    "weight": "200",
    "unit": "ml",
    "demandScore": 81,
    "tags": [
      "cold-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-462",
    "name": "Tata Tea Cold Drinks Pack",
    "category": "Beverages",
    "subCategory": "Cold Drinks",
    "brand": "Tata Tea",
    "mrp": 52,
    "weight": "150",
    "unit": "ml",
    "demandScore": 82,
    "tags": [
      "cold-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-463",
    "name": "Tata Tea Cold Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Cold Drinks",
    "brand": "Tata Tea",
    "mrp": 53,
    "weight": "400",
    "unit": "ml",
    "demandScore": 83,
    "tags": [
      "cold-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-464",
    "name": "Tropicana Cold Drinks Pack",
    "category": "Beverages",
    "subCategory": "Cold Drinks",
    "brand": "Tropicana",
    "mrp": 54,
    "weight": "250",
    "unit": "ml",
    "demandScore": 84,
    "tags": [
      "cold-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-465",
    "name": "Tropicana Cold Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Cold Drinks",
    "brand": "Tropicana",
    "mrp": 205,
    "weight": "100",
    "unit": "ml",
    "demandScore": 85,
    "tags": [
      "cold-drinks",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-466",
    "name": "Coca Cola Fruit Juices Pack",
    "category": "Beverages",
    "subCategory": "Fruit Juices",
    "brand": "Coca Cola",
    "mrp": 56,
    "weight": "350",
    "unit": "ml",
    "demandScore": 86,
    "tags": [
      "fruit-juices",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-467",
    "name": "Coca Cola Fruit Juices Special Edition",
    "category": "Beverages",
    "subCategory": "Fruit Juices",
    "brand": "Coca Cola",
    "mrp": 57,
    "weight": "300",
    "unit": "ml",
    "demandScore": 87,
    "tags": [
      "fruit-juices",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-468",
    "name": "Thums Up Fruit Juices Pack",
    "category": "Beverages",
    "subCategory": "Fruit Juices",
    "brand": "Thums Up",
    "mrp": 58,
    "weight": "450",
    "unit": "ml",
    "demandScore": 88,
    "tags": [
      "fruit-juices",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-469",
    "name": "Thums Up Fruit Juices Special Edition",
    "category": "Beverages",
    "subCategory": "Fruit Juices",
    "brand": "Thums Up",
    "mrp": 59,
    "weight": "500",
    "unit": "ml",
    "demandScore": 89,
    "tags": [
      "fruit-juices",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-470",
    "name": "Pepsi Fruit Juices Pack",
    "category": "Beverages",
    "subCategory": "Fruit Juices",
    "brand": "Pepsi",
    "mrp": 60,
    "weight": "50",
    "unit": "ml",
    "demandScore": 90,
    "tags": [
      "fruit-juices",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-471",
    "name": "Pepsi Fruit Juices Special Edition",
    "category": "Beverages",
    "subCategory": "Fruit Juices",
    "brand": "Pepsi",
    "mrp": 211,
    "weight": "200",
    "unit": "ml",
    "demandScore": 91,
    "tags": [
      "fruit-juices",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-472",
    "name": "Sprite Fruit Juices Pack",
    "category": "Beverages",
    "subCategory": "Fruit Juices",
    "brand": "Sprite",
    "mrp": 62,
    "weight": "150",
    "unit": "ml",
    "demandScore": 92,
    "tags": [
      "fruit-juices",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-473",
    "name": "Sprite Fruit Juices Special Edition",
    "category": "Beverages",
    "subCategory": "Fruit Juices",
    "brand": "Sprite",
    "mrp": 63,
    "weight": "400",
    "unit": "ml",
    "demandScore": 93,
    "tags": [
      "fruit-juices",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-474",
    "name": "Maaza Fruit Juices Pack",
    "category": "Beverages",
    "subCategory": "Fruit Juices",
    "brand": "Maaza",
    "mrp": 64,
    "weight": "250",
    "unit": "ml",
    "demandScore": 94,
    "tags": [
      "fruit-juices",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-475",
    "name": "Maaza Fruit Juices Special Edition",
    "category": "Beverages",
    "subCategory": "Fruit Juices",
    "brand": "Maaza",
    "mrp": 65,
    "weight": "100",
    "unit": "ml",
    "demandScore": 95,
    "tags": [
      "fruit-juices",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-476",
    "name": "Real Fruit Juices Pack",
    "category": "Beverages",
    "subCategory": "Fruit Juices",
    "brand": "Real",
    "mrp": 66,
    "weight": "350",
    "unit": "ml",
    "demandScore": 96,
    "tags": [
      "fruit-juices",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-477",
    "name": "Real Fruit Juices Special Edition",
    "category": "Beverages",
    "subCategory": "Fruit Juices",
    "brand": "Real",
    "mrp": 217,
    "weight": "300",
    "unit": "ml",
    "demandScore": 97,
    "tags": [
      "fruit-juices",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-478",
    "name": "Paper Boat Fruit Juices Pack",
    "category": "Beverages",
    "subCategory": "Fruit Juices",
    "brand": "Paper Boat",
    "mrp": 68,
    "weight": "450",
    "unit": "ml",
    "demandScore": 98,
    "tags": [
      "fruit-juices",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-479",
    "name": "Paper Boat Fruit Juices Special Edition",
    "category": "Beverages",
    "subCategory": "Fruit Juices",
    "brand": "Paper Boat",
    "mrp": 69,
    "weight": "500",
    "unit": "ml",
    "demandScore": 99,
    "tags": [
      "fruit-juices",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-480",
    "name": "Red Bull Fruit Juices Pack",
    "category": "Beverages",
    "subCategory": "Fruit Juices",
    "brand": "Red Bull",
    "mrp": 70,
    "weight": "50",
    "unit": "ml",
    "demandScore": 60,
    "tags": [
      "fruit-juices",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-481",
    "name": "Red Bull Fruit Juices Special Edition",
    "category": "Beverages",
    "subCategory": "Fruit Juices",
    "brand": "Red Bull",
    "mrp": 71,
    "weight": "200",
    "unit": "ml",
    "demandScore": 61,
    "tags": [
      "fruit-juices",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-482",
    "name": "Bisleri Fruit Juices Pack",
    "category": "Beverages",
    "subCategory": "Fruit Juices",
    "brand": "Bisleri",
    "mrp": 72,
    "weight": "150",
    "unit": "ml",
    "demandScore": 62,
    "tags": [
      "fruit-juices",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-483",
    "name": "Bisleri Fruit Juices Special Edition",
    "category": "Beverages",
    "subCategory": "Fruit Juices",
    "brand": "Bisleri",
    "mrp": 223,
    "weight": "400",
    "unit": "ml",
    "demandScore": 63,
    "tags": [
      "fruit-juices",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-484",
    "name": "Nescafe Fruit Juices Pack",
    "category": "Beverages",
    "subCategory": "Fruit Juices",
    "brand": "Nescafe",
    "mrp": 74,
    "weight": "250",
    "unit": "ml",
    "demandScore": 64,
    "tags": [
      "fruit-juices",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-485",
    "name": "Nescafe Fruit Juices Special Edition",
    "category": "Beverages",
    "subCategory": "Fruit Juices",
    "brand": "Nescafe",
    "mrp": 75,
    "weight": "100",
    "unit": "ml",
    "demandScore": 65,
    "tags": [
      "fruit-juices",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-486",
    "name": "Brooke Bond Fruit Juices Pack",
    "category": "Beverages",
    "subCategory": "Fruit Juices",
    "brand": "Brooke Bond",
    "mrp": 76,
    "weight": "350",
    "unit": "ml",
    "demandScore": 66,
    "tags": [
      "fruit-juices",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-487",
    "name": "Brooke Bond Fruit Juices Special Edition",
    "category": "Beverages",
    "subCategory": "Fruit Juices",
    "brand": "Brooke Bond",
    "mrp": 77,
    "weight": "300",
    "unit": "ml",
    "demandScore": 67,
    "tags": [
      "fruit-juices",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-488",
    "name": "Tata Tea Fruit Juices Pack",
    "category": "Beverages",
    "subCategory": "Fruit Juices",
    "brand": "Tata Tea",
    "mrp": 78,
    "weight": "450",
    "unit": "ml",
    "demandScore": 68,
    "tags": [
      "fruit-juices",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-489",
    "name": "Tata Tea Fruit Juices Special Edition",
    "category": "Beverages",
    "subCategory": "Fruit Juices",
    "brand": "Tata Tea",
    "mrp": 229,
    "weight": "500",
    "unit": "ml",
    "demandScore": 69,
    "tags": [
      "fruit-juices",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-490",
    "name": "Tropicana Fruit Juices Pack",
    "category": "Beverages",
    "subCategory": "Fruit Juices",
    "brand": "Tropicana",
    "mrp": 80,
    "weight": "50",
    "unit": "ml",
    "demandScore": 70,
    "tags": [
      "fruit-juices",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-491",
    "name": "Tropicana Fruit Juices Special Edition",
    "category": "Beverages",
    "subCategory": "Fruit Juices",
    "brand": "Tropicana",
    "mrp": 81,
    "weight": "200",
    "unit": "ml",
    "demandScore": 71,
    "tags": [
      "fruit-juices",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-492",
    "name": "Coca Cola Energy Drinks Pack",
    "category": "Beverages",
    "subCategory": "Energy Drinks",
    "brand": "Coca Cola",
    "mrp": 82,
    "weight": "150",
    "unit": "ml",
    "demandScore": 72,
    "tags": [
      "energy-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-493",
    "name": "Coca Cola Energy Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Energy Drinks",
    "brand": "Coca Cola",
    "mrp": 83,
    "weight": "400",
    "unit": "ml",
    "demandScore": 73,
    "tags": [
      "energy-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-494",
    "name": "Thums Up Energy Drinks Pack",
    "category": "Beverages",
    "subCategory": "Energy Drinks",
    "brand": "Thums Up",
    "mrp": 84,
    "weight": "250",
    "unit": "ml",
    "demandScore": 74,
    "tags": [
      "energy-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-495",
    "name": "Thums Up Energy Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Energy Drinks",
    "brand": "Thums Up",
    "mrp": 235,
    "weight": "100",
    "unit": "ml",
    "demandScore": 75,
    "tags": [
      "energy-drinks",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-496",
    "name": "Pepsi Energy Drinks Pack",
    "category": "Beverages",
    "subCategory": "Energy Drinks",
    "brand": "Pepsi",
    "mrp": 86,
    "weight": "350",
    "unit": "ml",
    "demandScore": 76,
    "tags": [
      "energy-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-497",
    "name": "Pepsi Energy Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Energy Drinks",
    "brand": "Pepsi",
    "mrp": 87,
    "weight": "300",
    "unit": "ml",
    "demandScore": 77,
    "tags": [
      "energy-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-498",
    "name": "Sprite Energy Drinks Pack",
    "category": "Beverages",
    "subCategory": "Energy Drinks",
    "brand": "Sprite",
    "mrp": 88,
    "weight": "450",
    "unit": "ml",
    "demandScore": 78,
    "tags": [
      "energy-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-499",
    "name": "Sprite Energy Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Energy Drinks",
    "brand": "Sprite",
    "mrp": 89,
    "weight": "500",
    "unit": "ml",
    "demandScore": 79,
    "tags": [
      "energy-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-500",
    "name": "Maaza Energy Drinks Pack",
    "category": "Beverages",
    "subCategory": "Energy Drinks",
    "brand": "Maaza",
    "mrp": 90,
    "weight": "50",
    "unit": "ml",
    "demandScore": 80,
    "tags": [
      "energy-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-501",
    "name": "Maaza Energy Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Energy Drinks",
    "brand": "Maaza",
    "mrp": 241,
    "weight": "200",
    "unit": "ml",
    "demandScore": 81,
    "tags": [
      "energy-drinks",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-502",
    "name": "Real Energy Drinks Pack",
    "category": "Beverages",
    "subCategory": "Energy Drinks",
    "brand": "Real",
    "mrp": 92,
    "weight": "150",
    "unit": "ml",
    "demandScore": 82,
    "tags": [
      "energy-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-503",
    "name": "Real Energy Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Energy Drinks",
    "brand": "Real",
    "mrp": 93,
    "weight": "400",
    "unit": "ml",
    "demandScore": 83,
    "tags": [
      "energy-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-504",
    "name": "Paper Boat Energy Drinks Pack",
    "category": "Beverages",
    "subCategory": "Energy Drinks",
    "brand": "Paper Boat",
    "mrp": 94,
    "weight": "250",
    "unit": "ml",
    "demandScore": 84,
    "tags": [
      "energy-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-505",
    "name": "Paper Boat Energy Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Energy Drinks",
    "brand": "Paper Boat",
    "mrp": 95,
    "weight": "100",
    "unit": "ml",
    "demandScore": 85,
    "tags": [
      "energy-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-506",
    "name": "Red Bull Energy Drinks Pack",
    "category": "Beverages",
    "subCategory": "Energy Drinks",
    "brand": "Red Bull",
    "mrp": 96,
    "weight": "350",
    "unit": "ml",
    "demandScore": 86,
    "tags": [
      "energy-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-507",
    "name": "Red Bull Energy Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Energy Drinks",
    "brand": "Red Bull",
    "mrp": 247,
    "weight": "300",
    "unit": "ml",
    "demandScore": 87,
    "tags": [
      "energy-drinks",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-508",
    "name": "Bisleri Energy Drinks Pack",
    "category": "Beverages",
    "subCategory": "Energy Drinks",
    "brand": "Bisleri",
    "mrp": 98,
    "weight": "450",
    "unit": "ml",
    "demandScore": 88,
    "tags": [
      "energy-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-509",
    "name": "Bisleri Energy Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Energy Drinks",
    "brand": "Bisleri",
    "mrp": 99,
    "weight": "500",
    "unit": "ml",
    "demandScore": 89,
    "tags": [
      "energy-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-510",
    "name": "Nescafe Energy Drinks Pack",
    "category": "Beverages",
    "subCategory": "Energy Drinks",
    "brand": "Nescafe",
    "mrp": 100,
    "weight": "50",
    "unit": "ml",
    "demandScore": 90,
    "tags": [
      "energy-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-511",
    "name": "Nescafe Energy Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Energy Drinks",
    "brand": "Nescafe",
    "mrp": 101,
    "weight": "200",
    "unit": "ml",
    "demandScore": 91,
    "tags": [
      "energy-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-512",
    "name": "Brooke Bond Energy Drinks Pack",
    "category": "Beverages",
    "subCategory": "Energy Drinks",
    "brand": "Brooke Bond",
    "mrp": 102,
    "weight": "150",
    "unit": "ml",
    "demandScore": 92,
    "tags": [
      "energy-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-513",
    "name": "Brooke Bond Energy Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Energy Drinks",
    "brand": "Brooke Bond",
    "mrp": 253,
    "weight": "400",
    "unit": "ml",
    "demandScore": 93,
    "tags": [
      "energy-drinks",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-514",
    "name": "Tata Tea Energy Drinks Pack",
    "category": "Beverages",
    "subCategory": "Energy Drinks",
    "brand": "Tata Tea",
    "mrp": 104,
    "weight": "250",
    "unit": "ml",
    "demandScore": 94,
    "tags": [
      "energy-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-515",
    "name": "Tata Tea Energy Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Energy Drinks",
    "brand": "Tata Tea",
    "mrp": 105,
    "weight": "100",
    "unit": "ml",
    "demandScore": 95,
    "tags": [
      "energy-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-516",
    "name": "Tropicana Energy Drinks Pack",
    "category": "Beverages",
    "subCategory": "Energy Drinks",
    "brand": "Tropicana",
    "mrp": 106,
    "weight": "350",
    "unit": "ml",
    "demandScore": 96,
    "tags": [
      "energy-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-517",
    "name": "Tropicana Energy Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Energy Drinks",
    "brand": "Tropicana",
    "mrp": 107,
    "weight": "300",
    "unit": "ml",
    "demandScore": 97,
    "tags": [
      "energy-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-518",
    "name": "Coca Cola Tea Pack",
    "category": "Beverages",
    "subCategory": "Tea",
    "brand": "Coca Cola",
    "mrp": 108,
    "weight": "450",
    "unit": "ml",
    "demandScore": 98,
    "tags": [
      "tea",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-519",
    "name": "Coca Cola Tea Special Edition",
    "category": "Beverages",
    "subCategory": "Tea",
    "brand": "Coca Cola",
    "mrp": 259,
    "weight": "500",
    "unit": "ml",
    "demandScore": 99,
    "tags": [
      "tea",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-520",
    "name": "Thums Up Tea Pack",
    "category": "Beverages",
    "subCategory": "Tea",
    "brand": "Thums Up",
    "mrp": 110,
    "weight": "50",
    "unit": "ml",
    "demandScore": 60,
    "tags": [
      "tea",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-521",
    "name": "Thums Up Tea Special Edition",
    "category": "Beverages",
    "subCategory": "Tea",
    "brand": "Thums Up",
    "mrp": 111,
    "weight": "200",
    "unit": "ml",
    "demandScore": 61,
    "tags": [
      "tea",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-522",
    "name": "Pepsi Tea Pack",
    "category": "Beverages",
    "subCategory": "Tea",
    "brand": "Pepsi",
    "mrp": 112,
    "weight": "150",
    "unit": "ml",
    "demandScore": 62,
    "tags": [
      "tea",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-523",
    "name": "Pepsi Tea Special Edition",
    "category": "Beverages",
    "subCategory": "Tea",
    "brand": "Pepsi",
    "mrp": 113,
    "weight": "400",
    "unit": "ml",
    "demandScore": 63,
    "tags": [
      "tea",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-524",
    "name": "Sprite Tea Pack",
    "category": "Beverages",
    "subCategory": "Tea",
    "brand": "Sprite",
    "mrp": 114,
    "weight": "250",
    "unit": "ml",
    "demandScore": 64,
    "tags": [
      "tea",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-525",
    "name": "Sprite Tea Special Edition",
    "category": "Beverages",
    "subCategory": "Tea",
    "brand": "Sprite",
    "mrp": 265,
    "weight": "100",
    "unit": "ml",
    "demandScore": 65,
    "tags": [
      "tea",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-526",
    "name": "Maaza Tea Pack",
    "category": "Beverages",
    "subCategory": "Tea",
    "brand": "Maaza",
    "mrp": 116,
    "weight": "350",
    "unit": "ml",
    "demandScore": 66,
    "tags": [
      "tea",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-527",
    "name": "Maaza Tea Special Edition",
    "category": "Beverages",
    "subCategory": "Tea",
    "brand": "Maaza",
    "mrp": 117,
    "weight": "300",
    "unit": "ml",
    "demandScore": 67,
    "tags": [
      "tea",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-528",
    "name": "Real Tea Pack",
    "category": "Beverages",
    "subCategory": "Tea",
    "brand": "Real",
    "mrp": 118,
    "weight": "450",
    "unit": "ml",
    "demandScore": 68,
    "tags": [
      "tea",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-529",
    "name": "Real Tea Special Edition",
    "category": "Beverages",
    "subCategory": "Tea",
    "brand": "Real",
    "mrp": 119,
    "weight": "500",
    "unit": "ml",
    "demandScore": 69,
    "tags": [
      "tea",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-530",
    "name": "Paper Boat Tea Pack",
    "category": "Beverages",
    "subCategory": "Tea",
    "brand": "Paper Boat",
    "mrp": 120,
    "weight": "50",
    "unit": "ml",
    "demandScore": 70,
    "tags": [
      "tea",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-531",
    "name": "Paper Boat Tea Special Edition",
    "category": "Beverages",
    "subCategory": "Tea",
    "brand": "Paper Boat",
    "mrp": 271,
    "weight": "200",
    "unit": "ml",
    "demandScore": 71,
    "tags": [
      "tea",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-532",
    "name": "Red Bull Tea Pack",
    "category": "Beverages",
    "subCategory": "Tea",
    "brand": "Red Bull",
    "mrp": 122,
    "weight": "150",
    "unit": "ml",
    "demandScore": 72,
    "tags": [
      "tea",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-533",
    "name": "Red Bull Tea Special Edition",
    "category": "Beverages",
    "subCategory": "Tea",
    "brand": "Red Bull",
    "mrp": 123,
    "weight": "400",
    "unit": "ml",
    "demandScore": 73,
    "tags": [
      "tea",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-534",
    "name": "Bisleri Tea Pack",
    "category": "Beverages",
    "subCategory": "Tea",
    "brand": "Bisleri",
    "mrp": 124,
    "weight": "250",
    "unit": "ml",
    "demandScore": 74,
    "tags": [
      "tea",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-535",
    "name": "Bisleri Tea Special Edition",
    "category": "Beverages",
    "subCategory": "Tea",
    "brand": "Bisleri",
    "mrp": 125,
    "weight": "100",
    "unit": "ml",
    "demandScore": 75,
    "tags": [
      "tea",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-536",
    "name": "Nescafe Tea Pack",
    "category": "Beverages",
    "subCategory": "Tea",
    "brand": "Nescafe",
    "mrp": 126,
    "weight": "350",
    "unit": "ml",
    "demandScore": 76,
    "tags": [
      "tea",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-537",
    "name": "Nescafe Tea Special Edition",
    "category": "Beverages",
    "subCategory": "Tea",
    "brand": "Nescafe",
    "mrp": 277,
    "weight": "300",
    "unit": "ml",
    "demandScore": 77,
    "tags": [
      "tea",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-538",
    "name": "Brooke Bond Tea Pack",
    "category": "Beverages",
    "subCategory": "Tea",
    "brand": "Brooke Bond",
    "mrp": 128,
    "weight": "450",
    "unit": "ml",
    "demandScore": 78,
    "tags": [
      "tea",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-539",
    "name": "Brooke Bond Tea Special Edition",
    "category": "Beverages",
    "subCategory": "Tea",
    "brand": "Brooke Bond",
    "mrp": 129,
    "weight": "500",
    "unit": "ml",
    "demandScore": 79,
    "tags": [
      "tea",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-540",
    "name": "Tata Tea Tea Pack",
    "category": "Beverages",
    "subCategory": "Tea",
    "brand": "Tata Tea",
    "mrp": 130,
    "weight": "50",
    "unit": "ml",
    "demandScore": 80,
    "tags": [
      "tea",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-541",
    "name": "Tata Tea Tea Special Edition",
    "category": "Beverages",
    "subCategory": "Tea",
    "brand": "Tata Tea",
    "mrp": 131,
    "weight": "200",
    "unit": "ml",
    "demandScore": 81,
    "tags": [
      "tea",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-542",
    "name": "Tropicana Tea Pack",
    "category": "Beverages",
    "subCategory": "Tea",
    "brand": "Tropicana",
    "mrp": 132,
    "weight": "150",
    "unit": "ml",
    "demandScore": 82,
    "tags": [
      "tea",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-543",
    "name": "Tropicana Tea Special Edition",
    "category": "Beverages",
    "subCategory": "Tea",
    "brand": "Tropicana",
    "mrp": 283,
    "weight": "400",
    "unit": "ml",
    "demandScore": 83,
    "tags": [
      "tea",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-544",
    "name": "Coca Cola Coffee Pack",
    "category": "Beverages",
    "subCategory": "Coffee",
    "brand": "Coca Cola",
    "mrp": 134,
    "weight": "250",
    "unit": "ml",
    "demandScore": 84,
    "tags": [
      "coffee",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-545",
    "name": "Coca Cola Coffee Special Edition",
    "category": "Beverages",
    "subCategory": "Coffee",
    "brand": "Coca Cola",
    "mrp": 135,
    "weight": "100",
    "unit": "ml",
    "demandScore": 85,
    "tags": [
      "coffee",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-546",
    "name": "Thums Up Coffee Pack",
    "category": "Beverages",
    "subCategory": "Coffee",
    "brand": "Thums Up",
    "mrp": 136,
    "weight": "350",
    "unit": "ml",
    "demandScore": 86,
    "tags": [
      "coffee",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-547",
    "name": "Thums Up Coffee Special Edition",
    "category": "Beverages",
    "subCategory": "Coffee",
    "brand": "Thums Up",
    "mrp": 137,
    "weight": "300",
    "unit": "ml",
    "demandScore": 87,
    "tags": [
      "coffee",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-548",
    "name": "Pepsi Coffee Pack",
    "category": "Beverages",
    "subCategory": "Coffee",
    "brand": "Pepsi",
    "mrp": 138,
    "weight": "450",
    "unit": "ml",
    "demandScore": 88,
    "tags": [
      "coffee",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-549",
    "name": "Pepsi Coffee Special Edition",
    "category": "Beverages",
    "subCategory": "Coffee",
    "brand": "Pepsi",
    "mrp": 289,
    "weight": "500",
    "unit": "ml",
    "demandScore": 89,
    "tags": [
      "coffee",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-550",
    "name": "Sprite Coffee Pack",
    "category": "Beverages",
    "subCategory": "Coffee",
    "brand": "Sprite",
    "mrp": 140,
    "weight": "50",
    "unit": "ml",
    "demandScore": 90,
    "tags": [
      "coffee",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-551",
    "name": "Sprite Coffee Special Edition",
    "category": "Beverages",
    "subCategory": "Coffee",
    "brand": "Sprite",
    "mrp": 141,
    "weight": "200",
    "unit": "ml",
    "demandScore": 91,
    "tags": [
      "coffee",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-552",
    "name": "Maaza Coffee Pack",
    "category": "Beverages",
    "subCategory": "Coffee",
    "brand": "Maaza",
    "mrp": 142,
    "weight": "150",
    "unit": "ml",
    "demandScore": 92,
    "tags": [
      "coffee",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-553",
    "name": "Maaza Coffee Special Edition",
    "category": "Beverages",
    "subCategory": "Coffee",
    "brand": "Maaza",
    "mrp": 143,
    "weight": "400",
    "unit": "ml",
    "demandScore": 93,
    "tags": [
      "coffee",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-554",
    "name": "Real Coffee Pack",
    "category": "Beverages",
    "subCategory": "Coffee",
    "brand": "Real",
    "mrp": 144,
    "weight": "250",
    "unit": "ml",
    "demandScore": 94,
    "tags": [
      "coffee",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-555",
    "name": "Real Coffee Special Edition",
    "category": "Beverages",
    "subCategory": "Coffee",
    "brand": "Real",
    "mrp": 295,
    "weight": "100",
    "unit": "ml",
    "demandScore": 95,
    "tags": [
      "coffee",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-556",
    "name": "Paper Boat Coffee Pack",
    "category": "Beverages",
    "subCategory": "Coffee",
    "brand": "Paper Boat",
    "mrp": 146,
    "weight": "350",
    "unit": "ml",
    "demandScore": 96,
    "tags": [
      "coffee",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-557",
    "name": "Paper Boat Coffee Special Edition",
    "category": "Beverages",
    "subCategory": "Coffee",
    "brand": "Paper Boat",
    "mrp": 147,
    "weight": "300",
    "unit": "ml",
    "demandScore": 97,
    "tags": [
      "coffee",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-558",
    "name": "Red Bull Coffee Pack",
    "category": "Beverages",
    "subCategory": "Coffee",
    "brand": "Red Bull",
    "mrp": 148,
    "weight": "450",
    "unit": "ml",
    "demandScore": 98,
    "tags": [
      "coffee",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-559",
    "name": "Red Bull Coffee Special Edition",
    "category": "Beverages",
    "subCategory": "Coffee",
    "brand": "Red Bull",
    "mrp": 149,
    "weight": "500",
    "unit": "ml",
    "demandScore": 99,
    "tags": [
      "coffee",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-560",
    "name": "Bisleri Coffee Pack",
    "category": "Beverages",
    "subCategory": "Coffee",
    "brand": "Bisleri",
    "mrp": 10,
    "weight": "50",
    "unit": "ml",
    "demandScore": 60,
    "tags": [
      "coffee",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-561",
    "name": "Bisleri Coffee Special Edition",
    "category": "Beverages",
    "subCategory": "Coffee",
    "brand": "Bisleri",
    "mrp": 301,
    "weight": "200",
    "unit": "ml",
    "demandScore": 61,
    "tags": [
      "coffee",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-562",
    "name": "Nescafe Coffee Pack",
    "category": "Beverages",
    "subCategory": "Coffee",
    "brand": "Nescafe",
    "mrp": 12,
    "weight": "150",
    "unit": "ml",
    "demandScore": 62,
    "tags": [
      "coffee",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-563",
    "name": "Nescafe Coffee Special Edition",
    "category": "Beverages",
    "subCategory": "Coffee",
    "brand": "Nescafe",
    "mrp": 13,
    "weight": "400",
    "unit": "ml",
    "demandScore": 63,
    "tags": [
      "coffee",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-564",
    "name": "Brooke Bond Coffee Pack",
    "category": "Beverages",
    "subCategory": "Coffee",
    "brand": "Brooke Bond",
    "mrp": 14,
    "weight": "250",
    "unit": "ml",
    "demandScore": 64,
    "tags": [
      "coffee",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-565",
    "name": "Brooke Bond Coffee Special Edition",
    "category": "Beverages",
    "subCategory": "Coffee",
    "brand": "Brooke Bond",
    "mrp": 15,
    "weight": "100",
    "unit": "ml",
    "demandScore": 65,
    "tags": [
      "coffee",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-566",
    "name": "Tata Tea Coffee Pack",
    "category": "Beverages",
    "subCategory": "Coffee",
    "brand": "Tata Tea",
    "mrp": 16,
    "weight": "350",
    "unit": "ml",
    "demandScore": 66,
    "tags": [
      "coffee",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-567",
    "name": "Tata Tea Coffee Special Edition",
    "category": "Beverages",
    "subCategory": "Coffee",
    "brand": "Tata Tea",
    "mrp": 307,
    "weight": "300",
    "unit": "ml",
    "demandScore": 67,
    "tags": [
      "coffee",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-568",
    "name": "Tropicana Coffee Pack",
    "category": "Beverages",
    "subCategory": "Coffee",
    "brand": "Tropicana",
    "mrp": 18,
    "weight": "450",
    "unit": "ml",
    "demandScore": 68,
    "tags": [
      "coffee",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-569",
    "name": "Tropicana Coffee Special Edition",
    "category": "Beverages",
    "subCategory": "Coffee",
    "brand": "Tropicana",
    "mrp": 19,
    "weight": "500",
    "unit": "ml",
    "demandScore": 69,
    "tags": [
      "coffee",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-570",
    "name": "Coca Cola Water Pack",
    "category": "Beverages",
    "subCategory": "Water",
    "brand": "Coca Cola",
    "mrp": 20,
    "weight": "50",
    "unit": "ml",
    "demandScore": 70,
    "tags": [
      "water",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-571",
    "name": "Coca Cola Water Special Edition",
    "category": "Beverages",
    "subCategory": "Water",
    "brand": "Coca Cola",
    "mrp": 21,
    "weight": "200",
    "unit": "ml",
    "demandScore": 71,
    "tags": [
      "water",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-572",
    "name": "Thums Up Water Pack",
    "category": "Beverages",
    "subCategory": "Water",
    "brand": "Thums Up",
    "mrp": 22,
    "weight": "150",
    "unit": "ml",
    "demandScore": 72,
    "tags": [
      "water",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-573",
    "name": "Thums Up Water Special Edition",
    "category": "Beverages",
    "subCategory": "Water",
    "brand": "Thums Up",
    "mrp": 313,
    "weight": "400",
    "unit": "ml",
    "demandScore": 73,
    "tags": [
      "water",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-574",
    "name": "Pepsi Water Pack",
    "category": "Beverages",
    "subCategory": "Water",
    "brand": "Pepsi",
    "mrp": 24,
    "weight": "250",
    "unit": "ml",
    "demandScore": 74,
    "tags": [
      "water",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-575",
    "name": "Pepsi Water Special Edition",
    "category": "Beverages",
    "subCategory": "Water",
    "brand": "Pepsi",
    "mrp": 25,
    "weight": "100",
    "unit": "ml",
    "demandScore": 75,
    "tags": [
      "water",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-576",
    "name": "Sprite Water Pack",
    "category": "Beverages",
    "subCategory": "Water",
    "brand": "Sprite",
    "mrp": 26,
    "weight": "350",
    "unit": "ml",
    "demandScore": 76,
    "tags": [
      "water",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-577",
    "name": "Sprite Water Special Edition",
    "category": "Beverages",
    "subCategory": "Water",
    "brand": "Sprite",
    "mrp": 27,
    "weight": "300",
    "unit": "ml",
    "demandScore": 77,
    "tags": [
      "water",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-578",
    "name": "Maaza Water Pack",
    "category": "Beverages",
    "subCategory": "Water",
    "brand": "Maaza",
    "mrp": 28,
    "weight": "450",
    "unit": "ml",
    "demandScore": 78,
    "tags": [
      "water",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-579",
    "name": "Maaza Water Special Edition",
    "category": "Beverages",
    "subCategory": "Water",
    "brand": "Maaza",
    "mrp": 319,
    "weight": "500",
    "unit": "ml",
    "demandScore": 79,
    "tags": [
      "water",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-580",
    "name": "Real Water Pack",
    "category": "Beverages",
    "subCategory": "Water",
    "brand": "Real",
    "mrp": 30,
    "weight": "50",
    "unit": "ml",
    "demandScore": 80,
    "tags": [
      "water",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-581",
    "name": "Real Water Special Edition",
    "category": "Beverages",
    "subCategory": "Water",
    "brand": "Real",
    "mrp": 31,
    "weight": "200",
    "unit": "ml",
    "demandScore": 81,
    "tags": [
      "water",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-582",
    "name": "Paper Boat Water Pack",
    "category": "Beverages",
    "subCategory": "Water",
    "brand": "Paper Boat",
    "mrp": 32,
    "weight": "150",
    "unit": "ml",
    "demandScore": 82,
    "tags": [
      "water",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-583",
    "name": "Paper Boat Water Special Edition",
    "category": "Beverages",
    "subCategory": "Water",
    "brand": "Paper Boat",
    "mrp": 33,
    "weight": "400",
    "unit": "ml",
    "demandScore": 83,
    "tags": [
      "water",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-584",
    "name": "Red Bull Water Pack",
    "category": "Beverages",
    "subCategory": "Water",
    "brand": "Red Bull",
    "mrp": 34,
    "weight": "250",
    "unit": "ml",
    "demandScore": 84,
    "tags": [
      "water",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-585",
    "name": "Red Bull Water Special Edition",
    "category": "Beverages",
    "subCategory": "Water",
    "brand": "Red Bull",
    "mrp": 325,
    "weight": "100",
    "unit": "ml",
    "demandScore": 85,
    "tags": [
      "water",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-586",
    "name": "Bisleri Water Pack",
    "category": "Beverages",
    "subCategory": "Water",
    "brand": "Bisleri",
    "mrp": 36,
    "weight": "350",
    "unit": "ml",
    "demandScore": 86,
    "tags": [
      "water",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-587",
    "name": "Bisleri Water Special Edition",
    "category": "Beverages",
    "subCategory": "Water",
    "brand": "Bisleri",
    "mrp": 37,
    "weight": "300",
    "unit": "ml",
    "demandScore": 87,
    "tags": [
      "water",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-588",
    "name": "Nescafe Water Pack",
    "category": "Beverages",
    "subCategory": "Water",
    "brand": "Nescafe",
    "mrp": 38,
    "weight": "450",
    "unit": "ml",
    "demandScore": 88,
    "tags": [
      "water",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-589",
    "name": "Nescafe Water Special Edition",
    "category": "Beverages",
    "subCategory": "Water",
    "brand": "Nescafe",
    "mrp": 39,
    "weight": "500",
    "unit": "ml",
    "demandScore": 89,
    "tags": [
      "water",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-590",
    "name": "Brooke Bond Water Pack",
    "category": "Beverages",
    "subCategory": "Water",
    "brand": "Brooke Bond",
    "mrp": 40,
    "weight": "50",
    "unit": "ml",
    "demandScore": 90,
    "tags": [
      "water",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-591",
    "name": "Brooke Bond Water Special Edition",
    "category": "Beverages",
    "subCategory": "Water",
    "brand": "Brooke Bond",
    "mrp": 331,
    "weight": "200",
    "unit": "ml",
    "demandScore": 91,
    "tags": [
      "water",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-592",
    "name": "Tata Tea Water Pack",
    "category": "Beverages",
    "subCategory": "Water",
    "brand": "Tata Tea",
    "mrp": 42,
    "weight": "150",
    "unit": "ml",
    "demandScore": 92,
    "tags": [
      "water",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-593",
    "name": "Tata Tea Water Special Edition",
    "category": "Beverages",
    "subCategory": "Water",
    "brand": "Tata Tea",
    "mrp": 43,
    "weight": "400",
    "unit": "ml",
    "demandScore": 93,
    "tags": [
      "water",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-594",
    "name": "Tropicana Water Pack",
    "category": "Beverages",
    "subCategory": "Water",
    "brand": "Tropicana",
    "mrp": 44,
    "weight": "250",
    "unit": "ml",
    "demandScore": 94,
    "tags": [
      "water",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-595",
    "name": "Tropicana Water Special Edition",
    "category": "Beverages",
    "subCategory": "Water",
    "brand": "Tropicana",
    "mrp": 45,
    "weight": "100",
    "unit": "ml",
    "demandScore": 95,
    "tags": [
      "water",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-596",
    "name": "Coca Cola Health Drinks Pack",
    "category": "Beverages",
    "subCategory": "Health Drinks",
    "brand": "Coca Cola",
    "mrp": 46,
    "weight": "350",
    "unit": "ml",
    "demandScore": 96,
    "tags": [
      "health-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-597",
    "name": "Coca Cola Health Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Health Drinks",
    "brand": "Coca Cola",
    "mrp": 337,
    "weight": "300",
    "unit": "ml",
    "demandScore": 97,
    "tags": [
      "health-drinks",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-598",
    "name": "Thums Up Health Drinks Pack",
    "category": "Beverages",
    "subCategory": "Health Drinks",
    "brand": "Thums Up",
    "mrp": 48,
    "weight": "450",
    "unit": "ml",
    "demandScore": 98,
    "tags": [
      "health-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-599",
    "name": "Thums Up Health Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Health Drinks",
    "brand": "Thums Up",
    "mrp": 49,
    "weight": "500",
    "unit": "ml",
    "demandScore": 99,
    "tags": [
      "health-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-600",
    "name": "Pepsi Health Drinks Pack",
    "category": "Beverages",
    "subCategory": "Health Drinks",
    "brand": "Pepsi",
    "mrp": 50,
    "weight": "50",
    "unit": "ml",
    "demandScore": 60,
    "tags": [
      "health-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-601",
    "name": "Pepsi Health Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Health Drinks",
    "brand": "Pepsi",
    "mrp": 51,
    "weight": "200",
    "unit": "ml",
    "demandScore": 61,
    "tags": [
      "health-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-602",
    "name": "Sprite Health Drinks Pack",
    "category": "Beverages",
    "subCategory": "Health Drinks",
    "brand": "Sprite",
    "mrp": 52,
    "weight": "150",
    "unit": "ml",
    "demandScore": 62,
    "tags": [
      "health-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-603",
    "name": "Sprite Health Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Health Drinks",
    "brand": "Sprite",
    "mrp": 343,
    "weight": "400",
    "unit": "ml",
    "demandScore": 63,
    "tags": [
      "health-drinks",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-604",
    "name": "Maaza Health Drinks Pack",
    "category": "Beverages",
    "subCategory": "Health Drinks",
    "brand": "Maaza",
    "mrp": 54,
    "weight": "250",
    "unit": "ml",
    "demandScore": 64,
    "tags": [
      "health-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-605",
    "name": "Maaza Health Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Health Drinks",
    "brand": "Maaza",
    "mrp": 55,
    "weight": "100",
    "unit": "ml",
    "demandScore": 65,
    "tags": [
      "health-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-606",
    "name": "Real Health Drinks Pack",
    "category": "Beverages",
    "subCategory": "Health Drinks",
    "brand": "Real",
    "mrp": 56,
    "weight": "350",
    "unit": "ml",
    "demandScore": 66,
    "tags": [
      "health-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-607",
    "name": "Real Health Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Health Drinks",
    "brand": "Real",
    "mrp": 57,
    "weight": "300",
    "unit": "ml",
    "demandScore": 67,
    "tags": [
      "health-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-608",
    "name": "Paper Boat Health Drinks Pack",
    "category": "Beverages",
    "subCategory": "Health Drinks",
    "brand": "Paper Boat",
    "mrp": 58,
    "weight": "450",
    "unit": "ml",
    "demandScore": 68,
    "tags": [
      "health-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-609",
    "name": "Paper Boat Health Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Health Drinks",
    "brand": "Paper Boat",
    "mrp": 349,
    "weight": "500",
    "unit": "ml",
    "demandScore": 69,
    "tags": [
      "health-drinks",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-610",
    "name": "Red Bull Health Drinks Pack",
    "category": "Beverages",
    "subCategory": "Health Drinks",
    "brand": "Red Bull",
    "mrp": 60,
    "weight": "50",
    "unit": "ml",
    "demandScore": 70,
    "tags": [
      "health-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-611",
    "name": "Red Bull Health Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Health Drinks",
    "brand": "Red Bull",
    "mrp": 61,
    "weight": "200",
    "unit": "ml",
    "demandScore": 71,
    "tags": [
      "health-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-612",
    "name": "Bisleri Health Drinks Pack",
    "category": "Beverages",
    "subCategory": "Health Drinks",
    "brand": "Bisleri",
    "mrp": 62,
    "weight": "150",
    "unit": "ml",
    "demandScore": 72,
    "tags": [
      "health-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-613",
    "name": "Bisleri Health Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Health Drinks",
    "brand": "Bisleri",
    "mrp": 63,
    "weight": "400",
    "unit": "ml",
    "demandScore": 73,
    "tags": [
      "health-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-614",
    "name": "Nescafe Health Drinks Pack",
    "category": "Beverages",
    "subCategory": "Health Drinks",
    "brand": "Nescafe",
    "mrp": 64,
    "weight": "250",
    "unit": "ml",
    "demandScore": 74,
    "tags": [
      "health-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-615",
    "name": "Nescafe Health Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Health Drinks",
    "brand": "Nescafe",
    "mrp": 355,
    "weight": "100",
    "unit": "ml",
    "demandScore": 75,
    "tags": [
      "health-drinks",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-616",
    "name": "Brooke Bond Health Drinks Pack",
    "category": "Beverages",
    "subCategory": "Health Drinks",
    "brand": "Brooke Bond",
    "mrp": 66,
    "weight": "350",
    "unit": "ml",
    "demandScore": 76,
    "tags": [
      "health-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-617",
    "name": "Brooke Bond Health Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Health Drinks",
    "brand": "Brooke Bond",
    "mrp": 67,
    "weight": "300",
    "unit": "ml",
    "demandScore": 77,
    "tags": [
      "health-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-618",
    "name": "Tata Tea Health Drinks Pack",
    "category": "Beverages",
    "subCategory": "Health Drinks",
    "brand": "Tata Tea",
    "mrp": 68,
    "weight": "450",
    "unit": "ml",
    "demandScore": 78,
    "tags": [
      "health-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-619",
    "name": "Tata Tea Health Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Health Drinks",
    "brand": "Tata Tea",
    "mrp": 69,
    "weight": "500",
    "unit": "ml",
    "demandScore": 79,
    "tags": [
      "health-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-620",
    "name": "Tropicana Health Drinks Pack",
    "category": "Beverages",
    "subCategory": "Health Drinks",
    "brand": "Tropicana",
    "mrp": 70,
    "weight": "50",
    "unit": "ml",
    "demandScore": 80,
    "tags": [
      "health-drinks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-621",
    "name": "Tropicana Health Drinks Special Edition",
    "category": "Beverages",
    "subCategory": "Health Drinks",
    "brand": "Tropicana",
    "mrp": 361,
    "weight": "200",
    "unit": "ml",
    "demandScore": 81,
    "tags": [
      "health-drinks",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-622",
    "name": "Coca Cola Syrups Pack",
    "category": "Beverages",
    "subCategory": "Syrups",
    "brand": "Coca Cola",
    "mrp": 72,
    "weight": "150",
    "unit": "ml",
    "demandScore": 82,
    "tags": [
      "syrups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-623",
    "name": "Coca Cola Syrups Special Edition",
    "category": "Beverages",
    "subCategory": "Syrups",
    "brand": "Coca Cola",
    "mrp": 73,
    "weight": "400",
    "unit": "ml",
    "demandScore": 83,
    "tags": [
      "syrups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-624",
    "name": "Thums Up Syrups Pack",
    "category": "Beverages",
    "subCategory": "Syrups",
    "brand": "Thums Up",
    "mrp": 74,
    "weight": "250",
    "unit": "ml",
    "demandScore": 84,
    "tags": [
      "syrups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-625",
    "name": "Thums Up Syrups Special Edition",
    "category": "Beverages",
    "subCategory": "Syrups",
    "brand": "Thums Up",
    "mrp": 75,
    "weight": "100",
    "unit": "ml",
    "demandScore": 85,
    "tags": [
      "syrups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-626",
    "name": "Pepsi Syrups Pack",
    "category": "Beverages",
    "subCategory": "Syrups",
    "brand": "Pepsi",
    "mrp": 76,
    "weight": "350",
    "unit": "ml",
    "demandScore": 86,
    "tags": [
      "syrups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-627",
    "name": "Pepsi Syrups Special Edition",
    "category": "Beverages",
    "subCategory": "Syrups",
    "brand": "Pepsi",
    "mrp": 367,
    "weight": "300",
    "unit": "ml",
    "demandScore": 87,
    "tags": [
      "syrups",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-628",
    "name": "Sprite Syrups Pack",
    "category": "Beverages",
    "subCategory": "Syrups",
    "brand": "Sprite",
    "mrp": 78,
    "weight": "450",
    "unit": "ml",
    "demandScore": 88,
    "tags": [
      "syrups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-629",
    "name": "Sprite Syrups Special Edition",
    "category": "Beverages",
    "subCategory": "Syrups",
    "brand": "Sprite",
    "mrp": 79,
    "weight": "500",
    "unit": "ml",
    "demandScore": 89,
    "tags": [
      "syrups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-630",
    "name": "Maaza Syrups Pack",
    "category": "Beverages",
    "subCategory": "Syrups",
    "brand": "Maaza",
    "mrp": 80,
    "weight": "50",
    "unit": "ml",
    "demandScore": 90,
    "tags": [
      "syrups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-631",
    "name": "Maaza Syrups Special Edition",
    "category": "Beverages",
    "subCategory": "Syrups",
    "brand": "Maaza",
    "mrp": 81,
    "weight": "200",
    "unit": "ml",
    "demandScore": 91,
    "tags": [
      "syrups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-632",
    "name": "Real Syrups Pack",
    "category": "Beverages",
    "subCategory": "Syrups",
    "brand": "Real",
    "mrp": 82,
    "weight": "150",
    "unit": "ml",
    "demandScore": 92,
    "tags": [
      "syrups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-633",
    "name": "Real Syrups Special Edition",
    "category": "Beverages",
    "subCategory": "Syrups",
    "brand": "Real",
    "mrp": 373,
    "weight": "400",
    "unit": "ml",
    "demandScore": 93,
    "tags": [
      "syrups",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-634",
    "name": "Paper Boat Syrups Pack",
    "category": "Beverages",
    "subCategory": "Syrups",
    "brand": "Paper Boat",
    "mrp": 84,
    "weight": "250",
    "unit": "ml",
    "demandScore": 94,
    "tags": [
      "syrups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-635",
    "name": "Paper Boat Syrups Special Edition",
    "category": "Beverages",
    "subCategory": "Syrups",
    "brand": "Paper Boat",
    "mrp": 85,
    "weight": "100",
    "unit": "ml",
    "demandScore": 95,
    "tags": [
      "syrups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-636",
    "name": "Red Bull Syrups Pack",
    "category": "Beverages",
    "subCategory": "Syrups",
    "brand": "Red Bull",
    "mrp": 86,
    "weight": "350",
    "unit": "ml",
    "demandScore": 96,
    "tags": [
      "syrups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-637",
    "name": "Red Bull Syrups Special Edition",
    "category": "Beverages",
    "subCategory": "Syrups",
    "brand": "Red Bull",
    "mrp": 87,
    "weight": "300",
    "unit": "ml",
    "demandScore": 97,
    "tags": [
      "syrups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-638",
    "name": "Bisleri Syrups Pack",
    "category": "Beverages",
    "subCategory": "Syrups",
    "brand": "Bisleri",
    "mrp": 88,
    "weight": "450",
    "unit": "ml",
    "demandScore": 98,
    "tags": [
      "syrups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-639",
    "name": "Bisleri Syrups Special Edition",
    "category": "Beverages",
    "subCategory": "Syrups",
    "brand": "Bisleri",
    "mrp": 379,
    "weight": "500",
    "unit": "ml",
    "demandScore": 99,
    "tags": [
      "syrups",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-640",
    "name": "Nescafe Syrups Pack",
    "category": "Beverages",
    "subCategory": "Syrups",
    "brand": "Nescafe",
    "mrp": 90,
    "weight": "50",
    "unit": "ml",
    "demandScore": 60,
    "tags": [
      "syrups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-641",
    "name": "Nescafe Syrups Special Edition",
    "category": "Beverages",
    "subCategory": "Syrups",
    "brand": "Nescafe",
    "mrp": 91,
    "weight": "200",
    "unit": "ml",
    "demandScore": 61,
    "tags": [
      "syrups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-642",
    "name": "Brooke Bond Syrups Pack",
    "category": "Beverages",
    "subCategory": "Syrups",
    "brand": "Brooke Bond",
    "mrp": 92,
    "weight": "150",
    "unit": "ml",
    "demandScore": 62,
    "tags": [
      "syrups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-643",
    "name": "Brooke Bond Syrups Special Edition",
    "category": "Beverages",
    "subCategory": "Syrups",
    "brand": "Brooke Bond",
    "mrp": 93,
    "weight": "400",
    "unit": "ml",
    "demandScore": 63,
    "tags": [
      "syrups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-644",
    "name": "Tata Tea Syrups Pack",
    "category": "Beverages",
    "subCategory": "Syrups",
    "brand": "Tata Tea",
    "mrp": 94,
    "weight": "250",
    "unit": "ml",
    "demandScore": 64,
    "tags": [
      "syrups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-645",
    "name": "Tata Tea Syrups Special Edition",
    "category": "Beverages",
    "subCategory": "Syrups",
    "brand": "Tata Tea",
    "mrp": 385,
    "weight": "100",
    "unit": "ml",
    "demandScore": 65,
    "tags": [
      "syrups",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "BEV-646",
    "name": "Tropicana Syrups Pack",
    "category": "Beverages",
    "subCategory": "Syrups",
    "brand": "Tropicana",
    "mrp": 96,
    "weight": "350",
    "unit": "ml",
    "demandScore": 66,
    "tags": [
      "syrups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "BEV-647",
    "name": "Tropicana Syrups Special Edition",
    "category": "Beverages",
    "subCategory": "Syrups",
    "brand": "Tropicana",
    "mrp": 97,
    "weight": "300",
    "unit": "ml",
    "demandScore": 67,
    "tags": [
      "syrups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-648",
    "name": "Aashirvaad Atta & Flour Pack",
    "category": "Staples & Grains",
    "subCategory": "Atta & Flour",
    "brand": "Aashirvaad",
    "mrp": 98,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "atta---flour",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-649",
    "name": "Aashirvaad Atta & Flour Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Atta & Flour",
    "brand": "Aashirvaad",
    "mrp": 99,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "atta---flour",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-650",
    "name": "Fortune Atta & Flour Pack",
    "category": "Staples & Grains",
    "subCategory": "Atta & Flour",
    "brand": "Fortune",
    "mrp": 100,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "atta---flour",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-651",
    "name": "Fortune Atta & Flour Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Atta & Flour",
    "brand": "Fortune",
    "mrp": 391,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "atta---flour",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-652",
    "name": "Tata Sampann Atta & Flour Pack",
    "category": "Staples & Grains",
    "subCategory": "Atta & Flour",
    "brand": "Tata Sampann",
    "mrp": 102,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "atta---flour",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-653",
    "name": "Tata Sampann Atta & Flour Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Atta & Flour",
    "brand": "Tata Sampann",
    "mrp": 103,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "atta---flour",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-654",
    "name": "India Gate Atta & Flour Pack",
    "category": "Staples & Grains",
    "subCategory": "Atta & Flour",
    "brand": "India Gate",
    "mrp": 104,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "atta---flour",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-655",
    "name": "India Gate Atta & Flour Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Atta & Flour",
    "brand": "India Gate",
    "mrp": 105,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "atta---flour",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-656",
    "name": "Daawat Atta & Flour Pack",
    "category": "Staples & Grains",
    "subCategory": "Atta & Flour",
    "brand": "Daawat",
    "mrp": 106,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "atta---flour",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-657",
    "name": "Daawat Atta & Flour Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Atta & Flour",
    "brand": "Daawat",
    "mrp": 397,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "atta---flour",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-658",
    "name": "Saffola Atta & Flour Pack",
    "category": "Staples & Grains",
    "subCategory": "Atta & Flour",
    "brand": "Saffola",
    "mrp": 108,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "atta---flour",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-659",
    "name": "Saffola Atta & Flour Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Atta & Flour",
    "brand": "Saffola",
    "mrp": 109,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "atta---flour",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-660",
    "name": "MDH Atta & Flour Pack",
    "category": "Staples & Grains",
    "subCategory": "Atta & Flour",
    "brand": "MDH",
    "mrp": 110,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "atta---flour",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-661",
    "name": "MDH Atta & Flour Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Atta & Flour",
    "brand": "MDH",
    "mrp": 111,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "atta---flour",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-662",
    "name": "Everest Atta & Flour Pack",
    "category": "Staples & Grains",
    "subCategory": "Atta & Flour",
    "brand": "Everest",
    "mrp": 112,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "atta---flour",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-663",
    "name": "Everest Atta & Flour Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Atta & Flour",
    "brand": "Everest",
    "mrp": 403,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "atta---flour",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-664",
    "name": "Catch Atta & Flour Pack",
    "category": "Staples & Grains",
    "subCategory": "Atta & Flour",
    "brand": "Catch",
    "mrp": 114,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "atta---flour",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-665",
    "name": "Catch Atta & Flour Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Atta & Flour",
    "brand": "Catch",
    "mrp": 115,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "atta---flour",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-666",
    "name": "Rajdhani Atta & Flour Pack",
    "category": "Staples & Grains",
    "subCategory": "Atta & Flour",
    "brand": "Rajdhani",
    "mrp": 116,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "atta---flour",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-667",
    "name": "Rajdhani Atta & Flour Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Atta & Flour",
    "brand": "Rajdhani",
    "mrp": 117,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "atta---flour",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-668",
    "name": "Madhur Atta & Flour Pack",
    "category": "Staples & Grains",
    "subCategory": "Atta & Flour",
    "brand": "Madhur",
    "mrp": 118,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "atta---flour",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-669",
    "name": "Madhur Atta & Flour Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Atta & Flour",
    "brand": "Madhur",
    "mrp": 409,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "atta---flour",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-670",
    "name": "Gemini Atta & Flour Pack",
    "category": "Staples & Grains",
    "subCategory": "Atta & Flour",
    "brand": "Gemini",
    "mrp": 120,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "atta---flour",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-671",
    "name": "Gemini Atta & Flour Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Atta & Flour",
    "brand": "Gemini",
    "mrp": 121,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "atta---flour",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-672",
    "name": "Aashirvaad Rice Pack",
    "category": "Staples & Grains",
    "subCategory": "Rice",
    "brand": "Aashirvaad",
    "mrp": 122,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "rice",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-673",
    "name": "Aashirvaad Rice Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Rice",
    "brand": "Aashirvaad",
    "mrp": 123,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "rice",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-674",
    "name": "Fortune Rice Pack",
    "category": "Staples & Grains",
    "subCategory": "Rice",
    "brand": "Fortune",
    "mrp": 124,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "rice",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-675",
    "name": "Fortune Rice Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Rice",
    "brand": "Fortune",
    "mrp": 415,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "rice",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-676",
    "name": "Tata Sampann Rice Pack",
    "category": "Staples & Grains",
    "subCategory": "Rice",
    "brand": "Tata Sampann",
    "mrp": 126,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "rice",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-677",
    "name": "Tata Sampann Rice Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Rice",
    "brand": "Tata Sampann",
    "mrp": 127,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "rice",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-678",
    "name": "India Gate Rice Pack",
    "category": "Staples & Grains",
    "subCategory": "Rice",
    "brand": "India Gate",
    "mrp": 128,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "rice",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-679",
    "name": "India Gate Rice Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Rice",
    "brand": "India Gate",
    "mrp": 129,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "rice",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-680",
    "name": "Daawat Rice Pack",
    "category": "Staples & Grains",
    "subCategory": "Rice",
    "brand": "Daawat",
    "mrp": 130,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "rice",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-681",
    "name": "Daawat Rice Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Rice",
    "brand": "Daawat",
    "mrp": 421,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "rice",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-682",
    "name": "Saffola Rice Pack",
    "category": "Staples & Grains",
    "subCategory": "Rice",
    "brand": "Saffola",
    "mrp": 132,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "rice",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-683",
    "name": "Saffola Rice Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Rice",
    "brand": "Saffola",
    "mrp": 133,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "rice",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-684",
    "name": "MDH Rice Pack",
    "category": "Staples & Grains",
    "subCategory": "Rice",
    "brand": "MDH",
    "mrp": 134,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "rice",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-685",
    "name": "MDH Rice Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Rice",
    "brand": "MDH",
    "mrp": 135,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "rice",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-686",
    "name": "Everest Rice Pack",
    "category": "Staples & Grains",
    "subCategory": "Rice",
    "brand": "Everest",
    "mrp": 136,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "rice",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-687",
    "name": "Everest Rice Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Rice",
    "brand": "Everest",
    "mrp": 427,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "rice",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-688",
    "name": "Catch Rice Pack",
    "category": "Staples & Grains",
    "subCategory": "Rice",
    "brand": "Catch",
    "mrp": 138,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "rice",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-689",
    "name": "Catch Rice Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Rice",
    "brand": "Catch",
    "mrp": 139,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "rice",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-690",
    "name": "Rajdhani Rice Pack",
    "category": "Staples & Grains",
    "subCategory": "Rice",
    "brand": "Rajdhani",
    "mrp": 140,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "rice",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-691",
    "name": "Rajdhani Rice Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Rice",
    "brand": "Rajdhani",
    "mrp": 141,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "rice",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-692",
    "name": "Madhur Rice Pack",
    "category": "Staples & Grains",
    "subCategory": "Rice",
    "brand": "Madhur",
    "mrp": 142,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "rice",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-693",
    "name": "Madhur Rice Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Rice",
    "brand": "Madhur",
    "mrp": 433,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "rice",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-694",
    "name": "Gemini Rice Pack",
    "category": "Staples & Grains",
    "subCategory": "Rice",
    "brand": "Gemini",
    "mrp": 144,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "rice",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-695",
    "name": "Gemini Rice Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Rice",
    "brand": "Gemini",
    "mrp": 145,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "rice",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-696",
    "name": "Aashirvaad Pulses & Dals Pack",
    "category": "Staples & Grains",
    "subCategory": "Pulses & Dals",
    "brand": "Aashirvaad",
    "mrp": 146,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "pulses---dals",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-697",
    "name": "Aashirvaad Pulses & Dals Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Pulses & Dals",
    "brand": "Aashirvaad",
    "mrp": 147,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "pulses---dals",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-698",
    "name": "Fortune Pulses & Dals Pack",
    "category": "Staples & Grains",
    "subCategory": "Pulses & Dals",
    "brand": "Fortune",
    "mrp": 148,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "pulses---dals",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-699",
    "name": "Fortune Pulses & Dals Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Pulses & Dals",
    "brand": "Fortune",
    "mrp": 439,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "pulses---dals",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-700",
    "name": "Tata Sampann Pulses & Dals Pack",
    "category": "Staples & Grains",
    "subCategory": "Pulses & Dals",
    "brand": "Tata Sampann",
    "mrp": 10,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "pulses---dals",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-701",
    "name": "Tata Sampann Pulses & Dals Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Pulses & Dals",
    "brand": "Tata Sampann",
    "mrp": 11,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "pulses---dals",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-702",
    "name": "India Gate Pulses & Dals Pack",
    "category": "Staples & Grains",
    "subCategory": "Pulses & Dals",
    "brand": "India Gate",
    "mrp": 12,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "pulses---dals",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-703",
    "name": "India Gate Pulses & Dals Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Pulses & Dals",
    "brand": "India Gate",
    "mrp": 13,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "pulses---dals",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-704",
    "name": "Daawat Pulses & Dals Pack",
    "category": "Staples & Grains",
    "subCategory": "Pulses & Dals",
    "brand": "Daawat",
    "mrp": 14,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "pulses---dals",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-705",
    "name": "Daawat Pulses & Dals Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Pulses & Dals",
    "brand": "Daawat",
    "mrp": 445,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "pulses---dals",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-706",
    "name": "Saffola Pulses & Dals Pack",
    "category": "Staples & Grains",
    "subCategory": "Pulses & Dals",
    "brand": "Saffola",
    "mrp": 16,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "pulses---dals",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-707",
    "name": "Saffola Pulses & Dals Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Pulses & Dals",
    "brand": "Saffola",
    "mrp": 17,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "pulses---dals",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-708",
    "name": "MDH Pulses & Dals Pack",
    "category": "Staples & Grains",
    "subCategory": "Pulses & Dals",
    "brand": "MDH",
    "mrp": 18,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "pulses---dals",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-709",
    "name": "MDH Pulses & Dals Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Pulses & Dals",
    "brand": "MDH",
    "mrp": 19,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "pulses---dals",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-710",
    "name": "Everest Pulses & Dals Pack",
    "category": "Staples & Grains",
    "subCategory": "Pulses & Dals",
    "brand": "Everest",
    "mrp": 20,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "pulses---dals",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-711",
    "name": "Everest Pulses & Dals Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Pulses & Dals",
    "brand": "Everest",
    "mrp": 451,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "pulses---dals",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-712",
    "name": "Catch Pulses & Dals Pack",
    "category": "Staples & Grains",
    "subCategory": "Pulses & Dals",
    "brand": "Catch",
    "mrp": 22,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "pulses---dals",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-713",
    "name": "Catch Pulses & Dals Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Pulses & Dals",
    "brand": "Catch",
    "mrp": 23,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "pulses---dals",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-714",
    "name": "Rajdhani Pulses & Dals Pack",
    "category": "Staples & Grains",
    "subCategory": "Pulses & Dals",
    "brand": "Rajdhani",
    "mrp": 24,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "pulses---dals",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-715",
    "name": "Rajdhani Pulses & Dals Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Pulses & Dals",
    "brand": "Rajdhani",
    "mrp": 25,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "pulses---dals",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-716",
    "name": "Madhur Pulses & Dals Pack",
    "category": "Staples & Grains",
    "subCategory": "Pulses & Dals",
    "brand": "Madhur",
    "mrp": 26,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "pulses---dals",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-717",
    "name": "Madhur Pulses & Dals Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Pulses & Dals",
    "brand": "Madhur",
    "mrp": 457,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "pulses---dals",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-718",
    "name": "Gemini Pulses & Dals Pack",
    "category": "Staples & Grains",
    "subCategory": "Pulses & Dals",
    "brand": "Gemini",
    "mrp": 28,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "pulses---dals",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-719",
    "name": "Gemini Pulses & Dals Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Pulses & Dals",
    "brand": "Gemini",
    "mrp": 29,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "pulses---dals",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-720",
    "name": "Aashirvaad Edible Oils Pack",
    "category": "Staples & Grains",
    "subCategory": "Edible Oils",
    "brand": "Aashirvaad",
    "mrp": 30,
    "weight": "50",
    "unit": "ml",
    "demandScore": 60,
    "tags": [
      "edible-oils",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-721",
    "name": "Aashirvaad Edible Oils Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Edible Oils",
    "brand": "Aashirvaad",
    "mrp": 31,
    "weight": "200",
    "unit": "ml",
    "demandScore": 61,
    "tags": [
      "edible-oils",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-722",
    "name": "Fortune Edible Oils Pack",
    "category": "Staples & Grains",
    "subCategory": "Edible Oils",
    "brand": "Fortune",
    "mrp": 32,
    "weight": "150",
    "unit": "ml",
    "demandScore": 62,
    "tags": [
      "edible-oils",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-723",
    "name": "Fortune Edible Oils Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Edible Oils",
    "brand": "Fortune",
    "mrp": 463,
    "weight": "400",
    "unit": "ml",
    "demandScore": 63,
    "tags": [
      "edible-oils",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-724",
    "name": "Tata Sampann Edible Oils Pack",
    "category": "Staples & Grains",
    "subCategory": "Edible Oils",
    "brand": "Tata Sampann",
    "mrp": 34,
    "weight": "250",
    "unit": "ml",
    "demandScore": 64,
    "tags": [
      "edible-oils",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-725",
    "name": "Tata Sampann Edible Oils Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Edible Oils",
    "brand": "Tata Sampann",
    "mrp": 35,
    "weight": "100",
    "unit": "ml",
    "demandScore": 65,
    "tags": [
      "edible-oils",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-726",
    "name": "India Gate Edible Oils Pack",
    "category": "Staples & Grains",
    "subCategory": "Edible Oils",
    "brand": "India Gate",
    "mrp": 36,
    "weight": "350",
    "unit": "ml",
    "demandScore": 66,
    "tags": [
      "edible-oils",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-727",
    "name": "India Gate Edible Oils Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Edible Oils",
    "brand": "India Gate",
    "mrp": 37,
    "weight": "300",
    "unit": "ml",
    "demandScore": 67,
    "tags": [
      "edible-oils",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-728",
    "name": "Daawat Edible Oils Pack",
    "category": "Staples & Grains",
    "subCategory": "Edible Oils",
    "brand": "Daawat",
    "mrp": 38,
    "weight": "450",
    "unit": "ml",
    "demandScore": 68,
    "tags": [
      "edible-oils",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-729",
    "name": "Daawat Edible Oils Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Edible Oils",
    "brand": "Daawat",
    "mrp": 469,
    "weight": "500",
    "unit": "ml",
    "demandScore": 69,
    "tags": [
      "edible-oils",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-730",
    "name": "Saffola Edible Oils Pack",
    "category": "Staples & Grains",
    "subCategory": "Edible Oils",
    "brand": "Saffola",
    "mrp": 40,
    "weight": "50",
    "unit": "ml",
    "demandScore": 70,
    "tags": [
      "edible-oils",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-731",
    "name": "Saffola Edible Oils Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Edible Oils",
    "brand": "Saffola",
    "mrp": 41,
    "weight": "200",
    "unit": "ml",
    "demandScore": 71,
    "tags": [
      "edible-oils",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-732",
    "name": "MDH Edible Oils Pack",
    "category": "Staples & Grains",
    "subCategory": "Edible Oils",
    "brand": "MDH",
    "mrp": 42,
    "weight": "150",
    "unit": "ml",
    "demandScore": 72,
    "tags": [
      "edible-oils",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-733",
    "name": "MDH Edible Oils Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Edible Oils",
    "brand": "MDH",
    "mrp": 43,
    "weight": "400",
    "unit": "ml",
    "demandScore": 73,
    "tags": [
      "edible-oils",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-734",
    "name": "Everest Edible Oils Pack",
    "category": "Staples & Grains",
    "subCategory": "Edible Oils",
    "brand": "Everest",
    "mrp": 44,
    "weight": "250",
    "unit": "ml",
    "demandScore": 74,
    "tags": [
      "edible-oils",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-735",
    "name": "Everest Edible Oils Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Edible Oils",
    "brand": "Everest",
    "mrp": 475,
    "weight": "100",
    "unit": "ml",
    "demandScore": 75,
    "tags": [
      "edible-oils",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-736",
    "name": "Catch Edible Oils Pack",
    "category": "Staples & Grains",
    "subCategory": "Edible Oils",
    "brand": "Catch",
    "mrp": 46,
    "weight": "350",
    "unit": "ml",
    "demandScore": 76,
    "tags": [
      "edible-oils",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-737",
    "name": "Catch Edible Oils Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Edible Oils",
    "brand": "Catch",
    "mrp": 47,
    "weight": "300",
    "unit": "ml",
    "demandScore": 77,
    "tags": [
      "edible-oils",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-738",
    "name": "Rajdhani Edible Oils Pack",
    "category": "Staples & Grains",
    "subCategory": "Edible Oils",
    "brand": "Rajdhani",
    "mrp": 48,
    "weight": "450",
    "unit": "ml",
    "demandScore": 78,
    "tags": [
      "edible-oils",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-739",
    "name": "Rajdhani Edible Oils Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Edible Oils",
    "brand": "Rajdhani",
    "mrp": 49,
    "weight": "500",
    "unit": "ml",
    "demandScore": 79,
    "tags": [
      "edible-oils",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-740",
    "name": "Madhur Edible Oils Pack",
    "category": "Staples & Grains",
    "subCategory": "Edible Oils",
    "brand": "Madhur",
    "mrp": 50,
    "weight": "50",
    "unit": "ml",
    "demandScore": 80,
    "tags": [
      "edible-oils",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-741",
    "name": "Madhur Edible Oils Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Edible Oils",
    "brand": "Madhur",
    "mrp": 481,
    "weight": "200",
    "unit": "ml",
    "demandScore": 81,
    "tags": [
      "edible-oils",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-742",
    "name": "Gemini Edible Oils Pack",
    "category": "Staples & Grains",
    "subCategory": "Edible Oils",
    "brand": "Gemini",
    "mrp": 52,
    "weight": "150",
    "unit": "ml",
    "demandScore": 82,
    "tags": [
      "edible-oils",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-743",
    "name": "Gemini Edible Oils Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Edible Oils",
    "brand": "Gemini",
    "mrp": 53,
    "weight": "400",
    "unit": "ml",
    "demandScore": 83,
    "tags": [
      "edible-oils",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-744",
    "name": "Aashirvaad Spices Pack",
    "category": "Staples & Grains",
    "subCategory": "Spices",
    "brand": "Aashirvaad",
    "mrp": 54,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "spices",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-745",
    "name": "Aashirvaad Spices Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Spices",
    "brand": "Aashirvaad",
    "mrp": 55,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "spices",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-746",
    "name": "Fortune Spices Pack",
    "category": "Staples & Grains",
    "subCategory": "Spices",
    "brand": "Fortune",
    "mrp": 56,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "spices",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-747",
    "name": "Fortune Spices Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Spices",
    "brand": "Fortune",
    "mrp": 487,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "spices",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-748",
    "name": "Tata Sampann Spices Pack",
    "category": "Staples & Grains",
    "subCategory": "Spices",
    "brand": "Tata Sampann",
    "mrp": 58,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "spices",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-749",
    "name": "Tata Sampann Spices Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Spices",
    "brand": "Tata Sampann",
    "mrp": 59,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "spices",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-750",
    "name": "India Gate Spices Pack",
    "category": "Staples & Grains",
    "subCategory": "Spices",
    "brand": "India Gate",
    "mrp": 60,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "spices",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-751",
    "name": "India Gate Spices Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Spices",
    "brand": "India Gate",
    "mrp": 61,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "spices",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-752",
    "name": "Daawat Spices Pack",
    "category": "Staples & Grains",
    "subCategory": "Spices",
    "brand": "Daawat",
    "mrp": 62,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "spices",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-753",
    "name": "Daawat Spices Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Spices",
    "brand": "Daawat",
    "mrp": 493,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "spices",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-754",
    "name": "Saffola Spices Pack",
    "category": "Staples & Grains",
    "subCategory": "Spices",
    "brand": "Saffola",
    "mrp": 64,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "spices",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-755",
    "name": "Saffola Spices Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Spices",
    "brand": "Saffola",
    "mrp": 65,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "spices",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-756",
    "name": "MDH Spices Pack",
    "category": "Staples & Grains",
    "subCategory": "Spices",
    "brand": "MDH",
    "mrp": 66,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "spices",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-757",
    "name": "MDH Spices Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Spices",
    "brand": "MDH",
    "mrp": 67,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "spices",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-758",
    "name": "Everest Spices Pack",
    "category": "Staples & Grains",
    "subCategory": "Spices",
    "brand": "Everest",
    "mrp": 68,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "spices",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-759",
    "name": "Everest Spices Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Spices",
    "brand": "Everest",
    "mrp": 499,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "spices",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-760",
    "name": "Catch Spices Pack",
    "category": "Staples & Grains",
    "subCategory": "Spices",
    "brand": "Catch",
    "mrp": 70,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "spices",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-761",
    "name": "Catch Spices Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Spices",
    "brand": "Catch",
    "mrp": 71,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "spices",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-762",
    "name": "Rajdhani Spices Pack",
    "category": "Staples & Grains",
    "subCategory": "Spices",
    "brand": "Rajdhani",
    "mrp": 72,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "spices",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-763",
    "name": "Rajdhani Spices Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Spices",
    "brand": "Rajdhani",
    "mrp": 73,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "spices",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-764",
    "name": "Madhur Spices Pack",
    "category": "Staples & Grains",
    "subCategory": "Spices",
    "brand": "Madhur",
    "mrp": 74,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "spices",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-765",
    "name": "Madhur Spices Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Spices",
    "brand": "Madhur",
    "mrp": 125,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "spices",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-766",
    "name": "Gemini Spices Pack",
    "category": "Staples & Grains",
    "subCategory": "Spices",
    "brand": "Gemini",
    "mrp": 76,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "spices",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-767",
    "name": "Gemini Spices Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Spices",
    "brand": "Gemini",
    "mrp": 77,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "spices",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-768",
    "name": "Aashirvaad Salt & Sugar Pack",
    "category": "Staples & Grains",
    "subCategory": "Salt & Sugar",
    "brand": "Aashirvaad",
    "mrp": 78,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "salt---sugar",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-769",
    "name": "Aashirvaad Salt & Sugar Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Salt & Sugar",
    "brand": "Aashirvaad",
    "mrp": 79,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "salt---sugar",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-770",
    "name": "Fortune Salt & Sugar Pack",
    "category": "Staples & Grains",
    "subCategory": "Salt & Sugar",
    "brand": "Fortune",
    "mrp": 80,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "salt---sugar",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-771",
    "name": "Fortune Salt & Sugar Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Salt & Sugar",
    "brand": "Fortune",
    "mrp": 131,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "salt---sugar",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-772",
    "name": "Tata Sampann Salt & Sugar Pack",
    "category": "Staples & Grains",
    "subCategory": "Salt & Sugar",
    "brand": "Tata Sampann",
    "mrp": 82,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "salt---sugar",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-773",
    "name": "Tata Sampann Salt & Sugar Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Salt & Sugar",
    "brand": "Tata Sampann",
    "mrp": 83,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "salt---sugar",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-774",
    "name": "India Gate Salt & Sugar Pack",
    "category": "Staples & Grains",
    "subCategory": "Salt & Sugar",
    "brand": "India Gate",
    "mrp": 84,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "salt---sugar",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-775",
    "name": "India Gate Salt & Sugar Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Salt & Sugar",
    "brand": "India Gate",
    "mrp": 85,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "salt---sugar",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-776",
    "name": "Daawat Salt & Sugar Pack",
    "category": "Staples & Grains",
    "subCategory": "Salt & Sugar",
    "brand": "Daawat",
    "mrp": 86,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "salt---sugar",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-777",
    "name": "Daawat Salt & Sugar Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Salt & Sugar",
    "brand": "Daawat",
    "mrp": 137,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "salt---sugar",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-778",
    "name": "Saffola Salt & Sugar Pack",
    "category": "Staples & Grains",
    "subCategory": "Salt & Sugar",
    "brand": "Saffola",
    "mrp": 88,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "salt---sugar",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-779",
    "name": "Saffola Salt & Sugar Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Salt & Sugar",
    "brand": "Saffola",
    "mrp": 89,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "salt---sugar",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-780",
    "name": "MDH Salt & Sugar Pack",
    "category": "Staples & Grains",
    "subCategory": "Salt & Sugar",
    "brand": "MDH",
    "mrp": 90,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "salt---sugar",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-781",
    "name": "MDH Salt & Sugar Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Salt & Sugar",
    "brand": "MDH",
    "mrp": 91,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "salt---sugar",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-782",
    "name": "Everest Salt & Sugar Pack",
    "category": "Staples & Grains",
    "subCategory": "Salt & Sugar",
    "brand": "Everest",
    "mrp": 92,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "salt---sugar",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-783",
    "name": "Everest Salt & Sugar Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Salt & Sugar",
    "brand": "Everest",
    "mrp": 143,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "salt---sugar",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-784",
    "name": "Catch Salt & Sugar Pack",
    "category": "Staples & Grains",
    "subCategory": "Salt & Sugar",
    "brand": "Catch",
    "mrp": 94,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "salt---sugar",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-785",
    "name": "Catch Salt & Sugar Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Salt & Sugar",
    "brand": "Catch",
    "mrp": 95,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "salt---sugar",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-786",
    "name": "Rajdhani Salt & Sugar Pack",
    "category": "Staples & Grains",
    "subCategory": "Salt & Sugar",
    "brand": "Rajdhani",
    "mrp": 96,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "salt---sugar",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-787",
    "name": "Rajdhani Salt & Sugar Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Salt & Sugar",
    "brand": "Rajdhani",
    "mrp": 97,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "salt---sugar",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-788",
    "name": "Madhur Salt & Sugar Pack",
    "category": "Staples & Grains",
    "subCategory": "Salt & Sugar",
    "brand": "Madhur",
    "mrp": 98,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "salt---sugar",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-789",
    "name": "Madhur Salt & Sugar Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Salt & Sugar",
    "brand": "Madhur",
    "mrp": 149,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "salt---sugar",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-790",
    "name": "Gemini Salt & Sugar Pack",
    "category": "Staples & Grains",
    "subCategory": "Salt & Sugar",
    "brand": "Gemini",
    "mrp": 100,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "salt---sugar",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-791",
    "name": "Gemini Salt & Sugar Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Salt & Sugar",
    "brand": "Gemini",
    "mrp": 101,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "salt---sugar",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-792",
    "name": "Aashirvaad Dry Fruits Pack",
    "category": "Staples & Grains",
    "subCategory": "Dry Fruits",
    "brand": "Aashirvaad",
    "mrp": 102,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "dry-fruits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-793",
    "name": "Aashirvaad Dry Fruits Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Dry Fruits",
    "brand": "Aashirvaad",
    "mrp": 103,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "dry-fruits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-794",
    "name": "Fortune Dry Fruits Pack",
    "category": "Staples & Grains",
    "subCategory": "Dry Fruits",
    "brand": "Fortune",
    "mrp": 104,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "dry-fruits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-795",
    "name": "Fortune Dry Fruits Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Dry Fruits",
    "brand": "Fortune",
    "mrp": 155,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "dry-fruits",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-796",
    "name": "Tata Sampann Dry Fruits Pack",
    "category": "Staples & Grains",
    "subCategory": "Dry Fruits",
    "brand": "Tata Sampann",
    "mrp": 106,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "dry-fruits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-797",
    "name": "Tata Sampann Dry Fruits Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Dry Fruits",
    "brand": "Tata Sampann",
    "mrp": 107,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "dry-fruits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-798",
    "name": "India Gate Dry Fruits Pack",
    "category": "Staples & Grains",
    "subCategory": "Dry Fruits",
    "brand": "India Gate",
    "mrp": 108,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "dry-fruits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-799",
    "name": "India Gate Dry Fruits Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Dry Fruits",
    "brand": "India Gate",
    "mrp": 109,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "dry-fruits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-800",
    "name": "Daawat Dry Fruits Pack",
    "category": "Staples & Grains",
    "subCategory": "Dry Fruits",
    "brand": "Daawat",
    "mrp": 110,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "dry-fruits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-801",
    "name": "Daawat Dry Fruits Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Dry Fruits",
    "brand": "Daawat",
    "mrp": 161,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "dry-fruits",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-802",
    "name": "Saffola Dry Fruits Pack",
    "category": "Staples & Grains",
    "subCategory": "Dry Fruits",
    "brand": "Saffola",
    "mrp": 112,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "dry-fruits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-803",
    "name": "Saffola Dry Fruits Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Dry Fruits",
    "brand": "Saffola",
    "mrp": 113,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "dry-fruits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-804",
    "name": "MDH Dry Fruits Pack",
    "category": "Staples & Grains",
    "subCategory": "Dry Fruits",
    "brand": "MDH",
    "mrp": 114,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "dry-fruits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-805",
    "name": "MDH Dry Fruits Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Dry Fruits",
    "brand": "MDH",
    "mrp": 115,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "dry-fruits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-806",
    "name": "Everest Dry Fruits Pack",
    "category": "Staples & Grains",
    "subCategory": "Dry Fruits",
    "brand": "Everest",
    "mrp": 116,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "dry-fruits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-807",
    "name": "Everest Dry Fruits Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Dry Fruits",
    "brand": "Everest",
    "mrp": 167,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "dry-fruits",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-808",
    "name": "Catch Dry Fruits Pack",
    "category": "Staples & Grains",
    "subCategory": "Dry Fruits",
    "brand": "Catch",
    "mrp": 118,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "dry-fruits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-809",
    "name": "Catch Dry Fruits Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Dry Fruits",
    "brand": "Catch",
    "mrp": 119,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "dry-fruits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-810",
    "name": "Rajdhani Dry Fruits Pack",
    "category": "Staples & Grains",
    "subCategory": "Dry Fruits",
    "brand": "Rajdhani",
    "mrp": 120,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "dry-fruits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-811",
    "name": "Rajdhani Dry Fruits Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Dry Fruits",
    "brand": "Rajdhani",
    "mrp": 121,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "dry-fruits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-812",
    "name": "Madhur Dry Fruits Pack",
    "category": "Staples & Grains",
    "subCategory": "Dry Fruits",
    "brand": "Madhur",
    "mrp": 122,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "dry-fruits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-813",
    "name": "Madhur Dry Fruits Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Dry Fruits",
    "brand": "Madhur",
    "mrp": 173,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "dry-fruits",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-814",
    "name": "Gemini Dry Fruits Pack",
    "category": "Staples & Grains",
    "subCategory": "Dry Fruits",
    "brand": "Gemini",
    "mrp": 124,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "dry-fruits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "STA-815",
    "name": "Gemini Dry Fruits Special Edition",
    "category": "Staples & Grains",
    "subCategory": "Dry Fruits",
    "brand": "Gemini",
    "mrp": 125,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "dry-fruits",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "FRO-816",
    "name": "Maggi Noodles Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Noodles",
    "brand": "Maggi",
    "mrp": 126,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "noodles",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-817",
    "name": "Maggi Noodles Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Noodles",
    "brand": "Maggi",
    "mrp": 127,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "noodles",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-818",
    "name": "Yippee Noodles Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Noodles",
    "brand": "Yippee",
    "mrp": 128,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "noodles",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-819",
    "name": "Yippee Noodles Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Noodles",
    "brand": "Yippee",
    "mrp": 179,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "noodles",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "FRO-820",
    "name": "Knorr Noodles Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Noodles",
    "brand": "Knorr",
    "mrp": 130,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "noodles",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-821",
    "name": "Knorr Noodles Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Noodles",
    "brand": "Knorr",
    "mrp": 131,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "noodles",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-822",
    "name": "Chings Noodles Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Noodles",
    "brand": "Chings",
    "mrp": 132,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "noodles",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-823",
    "name": "Chings Noodles Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Noodles",
    "brand": "Chings",
    "mrp": 133,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "noodles",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-824",
    "name": "MTR Noodles Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Noodles",
    "brand": "MTR",
    "mrp": 134,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "noodles",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-825",
    "name": "MTR Noodles Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Noodles",
    "brand": "MTR",
    "mrp": 185,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "noodles",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "FRO-826",
    "name": "McCain Noodles Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Noodles",
    "brand": "McCain",
    "mrp": 136,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "noodles",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-827",
    "name": "McCain Noodles Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Noodles",
    "brand": "McCain",
    "mrp": 137,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "noodles",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-828",
    "name": "iD Fresh Noodles Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Noodles",
    "brand": "iD Fresh",
    "mrp": 138,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "noodles",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-829",
    "name": "iD Fresh Noodles Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Noodles",
    "brand": "iD Fresh",
    "mrp": 139,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "noodles",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-830",
    "name": "Safal Noodles Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Noodles",
    "brand": "Safal",
    "mrp": 140,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "noodles",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-831",
    "name": "Safal Noodles Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Noodles",
    "brand": "Safal",
    "mrp": 191,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "noodles",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "FRO-832",
    "name": "Venkys Noodles Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Noodles",
    "brand": "Venkys",
    "mrp": 142,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "noodles",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-833",
    "name": "Venkys Noodles Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Noodles",
    "brand": "Venkys",
    "mrp": 143,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "noodles",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-834",
    "name": "Top Ramen Noodles Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Noodles",
    "brand": "Top Ramen",
    "mrp": 144,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "noodles",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-835",
    "name": "Top Ramen Noodles Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Noodles",
    "brand": "Top Ramen",
    "mrp": 145,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "noodles",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-836",
    "name": "Maggi Ready Meals Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Ready Meals",
    "brand": "Maggi",
    "mrp": 146,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "ready-meals",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-837",
    "name": "Maggi Ready Meals Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Ready Meals",
    "brand": "Maggi",
    "mrp": 197,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "ready-meals",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "FRO-838",
    "name": "Yippee Ready Meals Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Ready Meals",
    "brand": "Yippee",
    "mrp": 148,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "ready-meals",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-839",
    "name": "Yippee Ready Meals Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Ready Meals",
    "brand": "Yippee",
    "mrp": 149,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "ready-meals",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-840",
    "name": "Knorr Ready Meals Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Ready Meals",
    "brand": "Knorr",
    "mrp": 10,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "ready-meals",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-841",
    "name": "Knorr Ready Meals Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Ready Meals",
    "brand": "Knorr",
    "mrp": 11,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "ready-meals",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-842",
    "name": "Chings Ready Meals Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Ready Meals",
    "brand": "Chings",
    "mrp": 12,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "ready-meals",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-843",
    "name": "Chings Ready Meals Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Ready Meals",
    "brand": "Chings",
    "mrp": 203,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "ready-meals",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "FRO-844",
    "name": "MTR Ready Meals Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Ready Meals",
    "brand": "MTR",
    "mrp": 14,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "ready-meals",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-845",
    "name": "MTR Ready Meals Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Ready Meals",
    "brand": "MTR",
    "mrp": 15,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "ready-meals",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-846",
    "name": "McCain Ready Meals Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Ready Meals",
    "brand": "McCain",
    "mrp": 16,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "ready-meals",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-847",
    "name": "McCain Ready Meals Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Ready Meals",
    "brand": "McCain",
    "mrp": 17,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "ready-meals",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-848",
    "name": "iD Fresh Ready Meals Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Ready Meals",
    "brand": "iD Fresh",
    "mrp": 18,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "ready-meals",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-849",
    "name": "iD Fresh Ready Meals Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Ready Meals",
    "brand": "iD Fresh",
    "mrp": 209,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "ready-meals",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "FRO-850",
    "name": "Safal Ready Meals Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Ready Meals",
    "brand": "Safal",
    "mrp": 20,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "ready-meals",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-851",
    "name": "Safal Ready Meals Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Ready Meals",
    "brand": "Safal",
    "mrp": 21,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "ready-meals",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-852",
    "name": "Venkys Ready Meals Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Ready Meals",
    "brand": "Venkys",
    "mrp": 22,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "ready-meals",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-853",
    "name": "Venkys Ready Meals Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Ready Meals",
    "brand": "Venkys",
    "mrp": 23,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "ready-meals",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-854",
    "name": "Top Ramen Ready Meals Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Ready Meals",
    "brand": "Top Ramen",
    "mrp": 24,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "ready-meals",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-855",
    "name": "Top Ramen Ready Meals Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Ready Meals",
    "brand": "Top Ramen",
    "mrp": 215,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "ready-meals",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "FRO-856",
    "name": "Maggi Frozen Snacks Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Snacks",
    "brand": "Maggi",
    "mrp": 26,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "frozen-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-857",
    "name": "Maggi Frozen Snacks Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Snacks",
    "brand": "Maggi",
    "mrp": 27,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "frozen-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-858",
    "name": "Yippee Frozen Snacks Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Snacks",
    "brand": "Yippee",
    "mrp": 28,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "frozen-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-859",
    "name": "Yippee Frozen Snacks Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Snacks",
    "brand": "Yippee",
    "mrp": 29,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "frozen-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-860",
    "name": "Knorr Frozen Snacks Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Snacks",
    "brand": "Knorr",
    "mrp": 30,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "frozen-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-861",
    "name": "Knorr Frozen Snacks Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Snacks",
    "brand": "Knorr",
    "mrp": 221,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "frozen-snacks",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "FRO-862",
    "name": "Chings Frozen Snacks Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Snacks",
    "brand": "Chings",
    "mrp": 32,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "frozen-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-863",
    "name": "Chings Frozen Snacks Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Snacks",
    "brand": "Chings",
    "mrp": 33,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "frozen-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-864",
    "name": "MTR Frozen Snacks Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Snacks",
    "brand": "MTR",
    "mrp": 34,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "frozen-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-865",
    "name": "MTR Frozen Snacks Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Snacks",
    "brand": "MTR",
    "mrp": 35,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "frozen-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-866",
    "name": "McCain Frozen Snacks Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Snacks",
    "brand": "McCain",
    "mrp": 36,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "frozen-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-867",
    "name": "McCain Frozen Snacks Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Snacks",
    "brand": "McCain",
    "mrp": 227,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "frozen-snacks",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "FRO-868",
    "name": "iD Fresh Frozen Snacks Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Snacks",
    "brand": "iD Fresh",
    "mrp": 38,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "frozen-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-869",
    "name": "iD Fresh Frozen Snacks Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Snacks",
    "brand": "iD Fresh",
    "mrp": 39,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "frozen-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-870",
    "name": "Safal Frozen Snacks Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Snacks",
    "brand": "Safal",
    "mrp": 40,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "frozen-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-871",
    "name": "Safal Frozen Snacks Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Snacks",
    "brand": "Safal",
    "mrp": 41,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "frozen-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-872",
    "name": "Venkys Frozen Snacks Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Snacks",
    "brand": "Venkys",
    "mrp": 42,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "frozen-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-873",
    "name": "Venkys Frozen Snacks Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Snacks",
    "brand": "Venkys",
    "mrp": 233,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "frozen-snacks",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "FRO-874",
    "name": "Top Ramen Frozen Snacks Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Snacks",
    "brand": "Top Ramen",
    "mrp": 44,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "frozen-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-875",
    "name": "Top Ramen Frozen Snacks Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Snacks",
    "brand": "Top Ramen",
    "mrp": 45,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "frozen-snacks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-876",
    "name": "Maggi Frozen Veg Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Veg",
    "brand": "Maggi",
    "mrp": 46,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "frozen-veg",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-877",
    "name": "Maggi Frozen Veg Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Veg",
    "brand": "Maggi",
    "mrp": 47,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "frozen-veg",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-878",
    "name": "Yippee Frozen Veg Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Veg",
    "brand": "Yippee",
    "mrp": 48,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "frozen-veg",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-879",
    "name": "Yippee Frozen Veg Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Veg",
    "brand": "Yippee",
    "mrp": 239,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "frozen-veg",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "FRO-880",
    "name": "Knorr Frozen Veg Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Veg",
    "brand": "Knorr",
    "mrp": 50,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "frozen-veg",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-881",
    "name": "Knorr Frozen Veg Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Veg",
    "brand": "Knorr",
    "mrp": 51,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "frozen-veg",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-882",
    "name": "Chings Frozen Veg Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Veg",
    "brand": "Chings",
    "mrp": 52,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "frozen-veg",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-883",
    "name": "Chings Frozen Veg Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Veg",
    "brand": "Chings",
    "mrp": 53,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "frozen-veg",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-884",
    "name": "MTR Frozen Veg Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Veg",
    "brand": "MTR",
    "mrp": 54,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "frozen-veg",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-885",
    "name": "MTR Frozen Veg Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Veg",
    "brand": "MTR",
    "mrp": 245,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "frozen-veg",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "FRO-886",
    "name": "McCain Frozen Veg Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Veg",
    "brand": "McCain",
    "mrp": 56,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "frozen-veg",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-887",
    "name": "McCain Frozen Veg Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Veg",
    "brand": "McCain",
    "mrp": 57,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "frozen-veg",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-888",
    "name": "iD Fresh Frozen Veg Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Veg",
    "brand": "iD Fresh",
    "mrp": 58,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "frozen-veg",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-889",
    "name": "iD Fresh Frozen Veg Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Veg",
    "brand": "iD Fresh",
    "mrp": 59,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "frozen-veg",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-890",
    "name": "Safal Frozen Veg Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Veg",
    "brand": "Safal",
    "mrp": 60,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "frozen-veg",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-891",
    "name": "Safal Frozen Veg Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Veg",
    "brand": "Safal",
    "mrp": 251,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "frozen-veg",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "FRO-892",
    "name": "Venkys Frozen Veg Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Veg",
    "brand": "Venkys",
    "mrp": 62,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "frozen-veg",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-893",
    "name": "Venkys Frozen Veg Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Veg",
    "brand": "Venkys",
    "mrp": 63,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "frozen-veg",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-894",
    "name": "Top Ramen Frozen Veg Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Veg",
    "brand": "Top Ramen",
    "mrp": 64,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "frozen-veg",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-895",
    "name": "Top Ramen Frozen Veg Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Frozen Veg",
    "brand": "Top Ramen",
    "mrp": 65,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "frozen-veg",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-896",
    "name": "Maggi Batters Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Batters",
    "brand": "Maggi",
    "mrp": 66,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "batters",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-897",
    "name": "Maggi Batters Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Batters",
    "brand": "Maggi",
    "mrp": 257,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "batters",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "FRO-898",
    "name": "Yippee Batters Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Batters",
    "brand": "Yippee",
    "mrp": 68,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "batters",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-899",
    "name": "Yippee Batters Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Batters",
    "brand": "Yippee",
    "mrp": 69,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "batters",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-900",
    "name": "Knorr Batters Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Batters",
    "brand": "Knorr",
    "mrp": 70,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "batters",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-901",
    "name": "Knorr Batters Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Batters",
    "brand": "Knorr",
    "mrp": 71,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "batters",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-902",
    "name": "Chings Batters Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Batters",
    "brand": "Chings",
    "mrp": 72,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "batters",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-903",
    "name": "Chings Batters Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Batters",
    "brand": "Chings",
    "mrp": 263,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "batters",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "FRO-904",
    "name": "MTR Batters Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Batters",
    "brand": "MTR",
    "mrp": 74,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "batters",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-905",
    "name": "MTR Batters Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Batters",
    "brand": "MTR",
    "mrp": 75,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "batters",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-906",
    "name": "McCain Batters Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Batters",
    "brand": "McCain",
    "mrp": 76,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "batters",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-907",
    "name": "McCain Batters Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Batters",
    "brand": "McCain",
    "mrp": 77,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "batters",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-908",
    "name": "iD Fresh Batters Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Batters",
    "brand": "iD Fresh",
    "mrp": 78,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "batters",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-909",
    "name": "iD Fresh Batters Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Batters",
    "brand": "iD Fresh",
    "mrp": 269,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "batters",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "FRO-910",
    "name": "Safal Batters Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Batters",
    "brand": "Safal",
    "mrp": 80,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "batters",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-911",
    "name": "Safal Batters Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Batters",
    "brand": "Safal",
    "mrp": 81,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "batters",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-912",
    "name": "Venkys Batters Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Batters",
    "brand": "Venkys",
    "mrp": 82,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "batters",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-913",
    "name": "Venkys Batters Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Batters",
    "brand": "Venkys",
    "mrp": 83,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "batters",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-914",
    "name": "Top Ramen Batters Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Batters",
    "brand": "Top Ramen",
    "mrp": 84,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "batters",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-915",
    "name": "Top Ramen Batters Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Batters",
    "brand": "Top Ramen",
    "mrp": 275,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "batters",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "FRO-916",
    "name": "Maggi Pasta Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Pasta",
    "brand": "Maggi",
    "mrp": 86,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "pasta",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-917",
    "name": "Maggi Pasta Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Pasta",
    "brand": "Maggi",
    "mrp": 87,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "pasta",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-918",
    "name": "Yippee Pasta Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Pasta",
    "brand": "Yippee",
    "mrp": 88,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "pasta",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-919",
    "name": "Yippee Pasta Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Pasta",
    "brand": "Yippee",
    "mrp": 89,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "pasta",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-920",
    "name": "Knorr Pasta Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Pasta",
    "brand": "Knorr",
    "mrp": 90,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "pasta",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-921",
    "name": "Knorr Pasta Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Pasta",
    "brand": "Knorr",
    "mrp": 281,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "pasta",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "FRO-922",
    "name": "Chings Pasta Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Pasta",
    "brand": "Chings",
    "mrp": 92,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "pasta",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-923",
    "name": "Chings Pasta Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Pasta",
    "brand": "Chings",
    "mrp": 93,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "pasta",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-924",
    "name": "MTR Pasta Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Pasta",
    "brand": "MTR",
    "mrp": 94,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "pasta",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-925",
    "name": "MTR Pasta Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Pasta",
    "brand": "MTR",
    "mrp": 95,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "pasta",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-926",
    "name": "McCain Pasta Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Pasta",
    "brand": "McCain",
    "mrp": 96,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "pasta",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-927",
    "name": "McCain Pasta Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Pasta",
    "brand": "McCain",
    "mrp": 287,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "pasta",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "FRO-928",
    "name": "iD Fresh Pasta Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Pasta",
    "brand": "iD Fresh",
    "mrp": 98,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "pasta",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-929",
    "name": "iD Fresh Pasta Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Pasta",
    "brand": "iD Fresh",
    "mrp": 99,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "pasta",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-930",
    "name": "Safal Pasta Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Pasta",
    "brand": "Safal",
    "mrp": 100,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "pasta",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-931",
    "name": "Safal Pasta Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Pasta",
    "brand": "Safal",
    "mrp": 101,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "pasta",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-932",
    "name": "Venkys Pasta Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Pasta",
    "brand": "Venkys",
    "mrp": 102,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "pasta",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-933",
    "name": "Venkys Pasta Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Pasta",
    "brand": "Venkys",
    "mrp": 293,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "pasta",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "FRO-934",
    "name": "Top Ramen Pasta Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Pasta",
    "brand": "Top Ramen",
    "mrp": 104,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "pasta",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-935",
    "name": "Top Ramen Pasta Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Pasta",
    "brand": "Top Ramen",
    "mrp": 105,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "pasta",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-936",
    "name": "Maggi Soups Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Soups",
    "brand": "Maggi",
    "mrp": 106,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "soups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-937",
    "name": "Maggi Soups Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Soups",
    "brand": "Maggi",
    "mrp": 107,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "soups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-938",
    "name": "Yippee Soups Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Soups",
    "brand": "Yippee",
    "mrp": 108,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "soups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-939",
    "name": "Yippee Soups Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Soups",
    "brand": "Yippee",
    "mrp": 299,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "soups",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "FRO-940",
    "name": "Knorr Soups Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Soups",
    "brand": "Knorr",
    "mrp": 110,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "soups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-941",
    "name": "Knorr Soups Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Soups",
    "brand": "Knorr",
    "mrp": 111,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "soups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-942",
    "name": "Chings Soups Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Soups",
    "brand": "Chings",
    "mrp": 112,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "soups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-943",
    "name": "Chings Soups Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Soups",
    "brand": "Chings",
    "mrp": 113,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "soups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-944",
    "name": "MTR Soups Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Soups",
    "brand": "MTR",
    "mrp": 114,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "soups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-945",
    "name": "MTR Soups Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Soups",
    "brand": "MTR",
    "mrp": 305,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "soups",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "FRO-946",
    "name": "McCain Soups Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Soups",
    "brand": "McCain",
    "mrp": 116,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "soups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-947",
    "name": "McCain Soups Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Soups",
    "brand": "McCain",
    "mrp": 117,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "soups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-948",
    "name": "iD Fresh Soups Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Soups",
    "brand": "iD Fresh",
    "mrp": 118,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "soups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-949",
    "name": "iD Fresh Soups Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Soups",
    "brand": "iD Fresh",
    "mrp": 119,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "soups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-950",
    "name": "Safal Soups Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Soups",
    "brand": "Safal",
    "mrp": 120,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "soups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-951",
    "name": "Safal Soups Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Soups",
    "brand": "Safal",
    "mrp": 311,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "soups",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "FRO-952",
    "name": "Venkys Soups Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Soups",
    "brand": "Venkys",
    "mrp": 122,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "soups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-953",
    "name": "Venkys Soups Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Soups",
    "brand": "Venkys",
    "mrp": 123,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "soups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-954",
    "name": "Top Ramen Soups Pack",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Soups",
    "brand": "Top Ramen",
    "mrp": 124,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "soups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "FRO-955",
    "name": "Top Ramen Soups Special Edition",
    "category": "Frozen & Ready-to-Eat",
    "subCategory": "Soups",
    "brand": "Top Ramen",
    "mrp": 125,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "soups",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "PER-956",
    "name": "Dove Soaps Pack",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Dove",
    "mrp": 126,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "soaps",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-957",
    "name": "Dove Soaps Special Edition",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Dove",
    "mrp": 317,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "soaps",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-958",
    "name": "Dettol Soaps Pack",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Dettol",
    "mrp": 128,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "soaps",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-959",
    "name": "Dettol Soaps Special Edition",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Dettol",
    "mrp": 129,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "soaps",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-960",
    "name": "Lifebuoy Soaps Pack",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Lifebuoy",
    "mrp": 130,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "soaps",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-961",
    "name": "Lifebuoy Soaps Special Edition",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Lifebuoy",
    "mrp": 131,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "soaps",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-962",
    "name": "Pears Soaps Pack",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Pears",
    "mrp": 132,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "soaps",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-963",
    "name": "Pears Soaps Special Edition",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Pears",
    "mrp": 323,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "soaps",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-964",
    "name": "Colgate Soaps Pack",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Colgate",
    "mrp": 134,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "soaps",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-965",
    "name": "Colgate Soaps Special Edition",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Colgate",
    "mrp": 135,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "soaps",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-966",
    "name": "Sensodyne Soaps Pack",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Sensodyne",
    "mrp": 136,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "soaps",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-967",
    "name": "Sensodyne Soaps Special Edition",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Sensodyne",
    "mrp": 137,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "soaps",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-968",
    "name": "Head Shoulders Soaps Pack",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Head Shoulders",
    "mrp": 138,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "soaps",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-969",
    "name": "Head Shoulders Soaps Special Edition",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Head Shoulders",
    "mrp": 329,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "soaps",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-970",
    "name": "Clinic Plus Soaps Pack",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Clinic Plus",
    "mrp": 140,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "soaps",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-971",
    "name": "Clinic Plus Soaps Special Edition",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Clinic Plus",
    "mrp": 141,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "soaps",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-972",
    "name": "Parachute Soaps Pack",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Parachute",
    "mrp": 142,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "soaps",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-973",
    "name": "Parachute Soaps Special Edition",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Parachute",
    "mrp": 143,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "soaps",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-974",
    "name": "Nivea Soaps Pack",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Nivea",
    "mrp": 144,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "soaps",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-975",
    "name": "Nivea Soaps Special Edition",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Nivea",
    "mrp": 335,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "soaps",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-976",
    "name": "Ponds Soaps Pack",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Ponds",
    "mrp": 146,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "soaps",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-977",
    "name": "Ponds Soaps Special Edition",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Ponds",
    "mrp": 147,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "soaps",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-978",
    "name": "Vaseline Soaps Pack",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Vaseline",
    "mrp": 148,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "soaps",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-979",
    "name": "Vaseline Soaps Special Edition",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Vaseline",
    "mrp": 149,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "soaps",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-980",
    "name": "Himalaya Soaps Pack",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Himalaya",
    "mrp": 10,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "soaps",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-981",
    "name": "Himalaya Soaps Special Edition",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Himalaya",
    "mrp": 341,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "soaps",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-982",
    "name": "Gillette Soaps Pack",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Gillette",
    "mrp": 12,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "soaps",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-983",
    "name": "Gillette Soaps Special Edition",
    "category": "Personal Care",
    "subCategory": "Soaps",
    "brand": "Gillette",
    "mrp": 13,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "soaps",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-984",
    "name": "Dove Shampoo Pack",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Dove",
    "mrp": 14,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "shampoo",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-985",
    "name": "Dove Shampoo Special Edition",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Dove",
    "mrp": 15,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "shampoo",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-986",
    "name": "Dettol Shampoo Pack",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Dettol",
    "mrp": 16,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "shampoo",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-987",
    "name": "Dettol Shampoo Special Edition",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Dettol",
    "mrp": 347,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "shampoo",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-988",
    "name": "Lifebuoy Shampoo Pack",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Lifebuoy",
    "mrp": 18,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "shampoo",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-989",
    "name": "Lifebuoy Shampoo Special Edition",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Lifebuoy",
    "mrp": 19,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "shampoo",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-990",
    "name": "Pears Shampoo Pack",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Pears",
    "mrp": 20,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "shampoo",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-991",
    "name": "Pears Shampoo Special Edition",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Pears",
    "mrp": 21,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "shampoo",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-992",
    "name": "Colgate Shampoo Pack",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Colgate",
    "mrp": 22,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "shampoo",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-993",
    "name": "Colgate Shampoo Special Edition",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Colgate",
    "mrp": 353,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "shampoo",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-994",
    "name": "Sensodyne Shampoo Pack",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Sensodyne",
    "mrp": 24,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "shampoo",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-995",
    "name": "Sensodyne Shampoo Special Edition",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Sensodyne",
    "mrp": 25,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "shampoo",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-996",
    "name": "Head Shoulders Shampoo Pack",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Head Shoulders",
    "mrp": 26,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "shampoo",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-997",
    "name": "Head Shoulders Shampoo Special Edition",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Head Shoulders",
    "mrp": 27,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "shampoo",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-998",
    "name": "Clinic Plus Shampoo Pack",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Clinic Plus",
    "mrp": 28,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "shampoo",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-999",
    "name": "Clinic Plus Shampoo Special Edition",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Clinic Plus",
    "mrp": 359,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "shampoo",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1000",
    "name": "Parachute Shampoo Pack",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Parachute",
    "mrp": 30,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "shampoo",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1001",
    "name": "Parachute Shampoo Special Edition",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Parachute",
    "mrp": 31,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "shampoo",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1002",
    "name": "Nivea Shampoo Pack",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Nivea",
    "mrp": 32,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "shampoo",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1003",
    "name": "Nivea Shampoo Special Edition",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Nivea",
    "mrp": 33,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "shampoo",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1004",
    "name": "Ponds Shampoo Pack",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Ponds",
    "mrp": 34,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "shampoo",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1005",
    "name": "Ponds Shampoo Special Edition",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Ponds",
    "mrp": 365,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "shampoo",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1006",
    "name": "Vaseline Shampoo Pack",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Vaseline",
    "mrp": 36,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "shampoo",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1007",
    "name": "Vaseline Shampoo Special Edition",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Vaseline",
    "mrp": 37,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "shampoo",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1008",
    "name": "Himalaya Shampoo Pack",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Himalaya",
    "mrp": 38,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "shampoo",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1009",
    "name": "Himalaya Shampoo Special Edition",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Himalaya",
    "mrp": 39,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "shampoo",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1010",
    "name": "Gillette Shampoo Pack",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Gillette",
    "mrp": 40,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "shampoo",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1011",
    "name": "Gillette Shampoo Special Edition",
    "category": "Personal Care",
    "subCategory": "Shampoo",
    "brand": "Gillette",
    "mrp": 371,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "shampoo",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1012",
    "name": "Dove Oral Care Pack",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Dove",
    "mrp": 42,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "oral-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1013",
    "name": "Dove Oral Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Dove",
    "mrp": 43,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "oral-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1014",
    "name": "Dettol Oral Care Pack",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Dettol",
    "mrp": 44,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "oral-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1015",
    "name": "Dettol Oral Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Dettol",
    "mrp": 45,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "oral-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1016",
    "name": "Lifebuoy Oral Care Pack",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Lifebuoy",
    "mrp": 46,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "oral-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1017",
    "name": "Lifebuoy Oral Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Lifebuoy",
    "mrp": 377,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "oral-care",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1018",
    "name": "Pears Oral Care Pack",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Pears",
    "mrp": 48,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "oral-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1019",
    "name": "Pears Oral Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Pears",
    "mrp": 49,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "oral-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1020",
    "name": "Colgate Oral Care Pack",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Colgate",
    "mrp": 50,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "oral-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1021",
    "name": "Colgate Oral Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Colgate",
    "mrp": 51,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "oral-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1022",
    "name": "Sensodyne Oral Care Pack",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Sensodyne",
    "mrp": 52,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "oral-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1023",
    "name": "Sensodyne Oral Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Sensodyne",
    "mrp": 383,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "oral-care",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1024",
    "name": "Head Shoulders Oral Care Pack",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Head Shoulders",
    "mrp": 54,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "oral-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1025",
    "name": "Head Shoulders Oral Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Head Shoulders",
    "mrp": 55,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "oral-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1026",
    "name": "Clinic Plus Oral Care Pack",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Clinic Plus",
    "mrp": 56,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "oral-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1027",
    "name": "Clinic Plus Oral Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Clinic Plus",
    "mrp": 57,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "oral-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1028",
    "name": "Parachute Oral Care Pack",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Parachute",
    "mrp": 58,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "oral-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1029",
    "name": "Parachute Oral Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Parachute",
    "mrp": 389,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "oral-care",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1030",
    "name": "Nivea Oral Care Pack",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Nivea",
    "mrp": 60,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "oral-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1031",
    "name": "Nivea Oral Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Nivea",
    "mrp": 61,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "oral-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1032",
    "name": "Ponds Oral Care Pack",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Ponds",
    "mrp": 62,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "oral-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1033",
    "name": "Ponds Oral Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Ponds",
    "mrp": 63,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "oral-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1034",
    "name": "Vaseline Oral Care Pack",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Vaseline",
    "mrp": 64,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "oral-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1035",
    "name": "Vaseline Oral Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Vaseline",
    "mrp": 395,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "oral-care",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1036",
    "name": "Himalaya Oral Care Pack",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Himalaya",
    "mrp": 66,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "oral-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1037",
    "name": "Himalaya Oral Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Himalaya",
    "mrp": 67,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "oral-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1038",
    "name": "Gillette Oral Care Pack",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Gillette",
    "mrp": 68,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "oral-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1039",
    "name": "Gillette Oral Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Oral Care",
    "brand": "Gillette",
    "mrp": 69,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "oral-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1040",
    "name": "Dove Hair Oil Pack",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Dove",
    "mrp": 70,
    "weight": "50",
    "unit": "ml",
    "demandScore": 60,
    "tags": [
      "hair-oil",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1041",
    "name": "Dove Hair Oil Special Edition",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Dove",
    "mrp": 401,
    "weight": "200",
    "unit": "ml",
    "demandScore": 61,
    "tags": [
      "hair-oil",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1042",
    "name": "Dettol Hair Oil Pack",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Dettol",
    "mrp": 72,
    "weight": "150",
    "unit": "ml",
    "demandScore": 62,
    "tags": [
      "hair-oil",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1043",
    "name": "Dettol Hair Oil Special Edition",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Dettol",
    "mrp": 73,
    "weight": "400",
    "unit": "ml",
    "demandScore": 63,
    "tags": [
      "hair-oil",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1044",
    "name": "Lifebuoy Hair Oil Pack",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Lifebuoy",
    "mrp": 74,
    "weight": "250",
    "unit": "ml",
    "demandScore": 64,
    "tags": [
      "hair-oil",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1045",
    "name": "Lifebuoy Hair Oil Special Edition",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Lifebuoy",
    "mrp": 75,
    "weight": "100",
    "unit": "ml",
    "demandScore": 65,
    "tags": [
      "hair-oil",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1046",
    "name": "Pears Hair Oil Pack",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Pears",
    "mrp": 76,
    "weight": "350",
    "unit": "ml",
    "demandScore": 66,
    "tags": [
      "hair-oil",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1047",
    "name": "Pears Hair Oil Special Edition",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Pears",
    "mrp": 407,
    "weight": "300",
    "unit": "ml",
    "demandScore": 67,
    "tags": [
      "hair-oil",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1048",
    "name": "Colgate Hair Oil Pack",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Colgate",
    "mrp": 78,
    "weight": "450",
    "unit": "ml",
    "demandScore": 68,
    "tags": [
      "hair-oil",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1049",
    "name": "Colgate Hair Oil Special Edition",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Colgate",
    "mrp": 79,
    "weight": "500",
    "unit": "ml",
    "demandScore": 69,
    "tags": [
      "hair-oil",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1050",
    "name": "Sensodyne Hair Oil Pack",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Sensodyne",
    "mrp": 80,
    "weight": "50",
    "unit": "ml",
    "demandScore": 70,
    "tags": [
      "hair-oil",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1051",
    "name": "Sensodyne Hair Oil Special Edition",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Sensodyne",
    "mrp": 81,
    "weight": "200",
    "unit": "ml",
    "demandScore": 71,
    "tags": [
      "hair-oil",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1052",
    "name": "Head Shoulders Hair Oil Pack",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Head Shoulders",
    "mrp": 82,
    "weight": "150",
    "unit": "ml",
    "demandScore": 72,
    "tags": [
      "hair-oil",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1053",
    "name": "Head Shoulders Hair Oil Special Edition",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Head Shoulders",
    "mrp": 413,
    "weight": "400",
    "unit": "ml",
    "demandScore": 73,
    "tags": [
      "hair-oil",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1054",
    "name": "Clinic Plus Hair Oil Pack",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Clinic Plus",
    "mrp": 84,
    "weight": "250",
    "unit": "ml",
    "demandScore": 74,
    "tags": [
      "hair-oil",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1055",
    "name": "Clinic Plus Hair Oil Special Edition",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Clinic Plus",
    "mrp": 85,
    "weight": "100",
    "unit": "ml",
    "demandScore": 75,
    "tags": [
      "hair-oil",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1056",
    "name": "Parachute Hair Oil Pack",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Parachute",
    "mrp": 86,
    "weight": "350",
    "unit": "ml",
    "demandScore": 76,
    "tags": [
      "hair-oil",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1057",
    "name": "Parachute Hair Oil Special Edition",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Parachute",
    "mrp": 87,
    "weight": "300",
    "unit": "ml",
    "demandScore": 77,
    "tags": [
      "hair-oil",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1058",
    "name": "Nivea Hair Oil Pack",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Nivea",
    "mrp": 88,
    "weight": "450",
    "unit": "ml",
    "demandScore": 78,
    "tags": [
      "hair-oil",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1059",
    "name": "Nivea Hair Oil Special Edition",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Nivea",
    "mrp": 419,
    "weight": "500",
    "unit": "ml",
    "demandScore": 79,
    "tags": [
      "hair-oil",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1060",
    "name": "Ponds Hair Oil Pack",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Ponds",
    "mrp": 90,
    "weight": "50",
    "unit": "ml",
    "demandScore": 80,
    "tags": [
      "hair-oil",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1061",
    "name": "Ponds Hair Oil Special Edition",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Ponds",
    "mrp": 91,
    "weight": "200",
    "unit": "ml",
    "demandScore": 81,
    "tags": [
      "hair-oil",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1062",
    "name": "Vaseline Hair Oil Pack",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Vaseline",
    "mrp": 92,
    "weight": "150",
    "unit": "ml",
    "demandScore": 82,
    "tags": [
      "hair-oil",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1063",
    "name": "Vaseline Hair Oil Special Edition",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Vaseline",
    "mrp": 93,
    "weight": "400",
    "unit": "ml",
    "demandScore": 83,
    "tags": [
      "hair-oil",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1064",
    "name": "Himalaya Hair Oil Pack",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Himalaya",
    "mrp": 94,
    "weight": "250",
    "unit": "ml",
    "demandScore": 84,
    "tags": [
      "hair-oil",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1065",
    "name": "Himalaya Hair Oil Special Edition",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Himalaya",
    "mrp": 425,
    "weight": "100",
    "unit": "ml",
    "demandScore": 85,
    "tags": [
      "hair-oil",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1066",
    "name": "Gillette Hair Oil Pack",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Gillette",
    "mrp": 96,
    "weight": "350",
    "unit": "ml",
    "demandScore": 86,
    "tags": [
      "hair-oil",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1067",
    "name": "Gillette Hair Oil Special Edition",
    "category": "Personal Care",
    "subCategory": "Hair Oil",
    "brand": "Gillette",
    "mrp": 97,
    "weight": "300",
    "unit": "ml",
    "demandScore": 87,
    "tags": [
      "hair-oil",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1068",
    "name": "Dove Skincare Pack",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Dove",
    "mrp": 98,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1069",
    "name": "Dove Skincare Special Edition",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Dove",
    "mrp": 99,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1070",
    "name": "Dettol Skincare Pack",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Dettol",
    "mrp": 100,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1071",
    "name": "Dettol Skincare Special Edition",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Dettol",
    "mrp": 431,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "skincare",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1072",
    "name": "Lifebuoy Skincare Pack",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Lifebuoy",
    "mrp": 102,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1073",
    "name": "Lifebuoy Skincare Special Edition",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Lifebuoy",
    "mrp": 103,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1074",
    "name": "Pears Skincare Pack",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Pears",
    "mrp": 104,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1075",
    "name": "Pears Skincare Special Edition",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Pears",
    "mrp": 105,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1076",
    "name": "Colgate Skincare Pack",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Colgate",
    "mrp": 106,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1077",
    "name": "Colgate Skincare Special Edition",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Colgate",
    "mrp": 437,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "skincare",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1078",
    "name": "Sensodyne Skincare Pack",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Sensodyne",
    "mrp": 108,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1079",
    "name": "Sensodyne Skincare Special Edition",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Sensodyne",
    "mrp": 109,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1080",
    "name": "Head Shoulders Skincare Pack",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Head Shoulders",
    "mrp": 110,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1081",
    "name": "Head Shoulders Skincare Special Edition",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Head Shoulders",
    "mrp": 111,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1082",
    "name": "Clinic Plus Skincare Pack",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Clinic Plus",
    "mrp": 112,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1083",
    "name": "Clinic Plus Skincare Special Edition",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Clinic Plus",
    "mrp": 443,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "skincare",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1084",
    "name": "Parachute Skincare Pack",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Parachute",
    "mrp": 114,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1085",
    "name": "Parachute Skincare Special Edition",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Parachute",
    "mrp": 115,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1086",
    "name": "Nivea Skincare Pack",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Nivea",
    "mrp": 116,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1087",
    "name": "Nivea Skincare Special Edition",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Nivea",
    "mrp": 117,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1088",
    "name": "Ponds Skincare Pack",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Ponds",
    "mrp": 118,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1089",
    "name": "Ponds Skincare Special Edition",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Ponds",
    "mrp": 449,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "skincare",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1090",
    "name": "Vaseline Skincare Pack",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Vaseline",
    "mrp": 120,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1091",
    "name": "Vaseline Skincare Special Edition",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Vaseline",
    "mrp": 121,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1092",
    "name": "Himalaya Skincare Pack",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Himalaya",
    "mrp": 122,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1093",
    "name": "Himalaya Skincare Special Edition",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Himalaya",
    "mrp": 123,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1094",
    "name": "Gillette Skincare Pack",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Gillette",
    "mrp": 124,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1095",
    "name": "Gillette Skincare Special Edition",
    "category": "Personal Care",
    "subCategory": "Skincare",
    "brand": "Gillette",
    "mrp": 455,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "skincare",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1096",
    "name": "Dove Handwash Pack",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Dove",
    "mrp": 126,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "handwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1097",
    "name": "Dove Handwash Special Edition",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Dove",
    "mrp": 127,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "handwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1098",
    "name": "Dettol Handwash Pack",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Dettol",
    "mrp": 128,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "handwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1099",
    "name": "Dettol Handwash Special Edition",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Dettol",
    "mrp": 129,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "handwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1100",
    "name": "Lifebuoy Handwash Pack",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Lifebuoy",
    "mrp": 130,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "handwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1101",
    "name": "Lifebuoy Handwash Special Edition",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Lifebuoy",
    "mrp": 461,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "handwash",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1102",
    "name": "Pears Handwash Pack",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Pears",
    "mrp": 132,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "handwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1103",
    "name": "Pears Handwash Special Edition",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Pears",
    "mrp": 133,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "handwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1104",
    "name": "Colgate Handwash Pack",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Colgate",
    "mrp": 134,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "handwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1105",
    "name": "Colgate Handwash Special Edition",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Colgate",
    "mrp": 135,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "handwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1106",
    "name": "Sensodyne Handwash Pack",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Sensodyne",
    "mrp": 136,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "handwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1107",
    "name": "Sensodyne Handwash Special Edition",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Sensodyne",
    "mrp": 467,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "handwash",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1108",
    "name": "Head Shoulders Handwash Pack",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Head Shoulders",
    "mrp": 138,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "handwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1109",
    "name": "Head Shoulders Handwash Special Edition",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Head Shoulders",
    "mrp": 139,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "handwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1110",
    "name": "Clinic Plus Handwash Pack",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Clinic Plus",
    "mrp": 140,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "handwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1111",
    "name": "Clinic Plus Handwash Special Edition",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Clinic Plus",
    "mrp": 141,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "handwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1112",
    "name": "Parachute Handwash Pack",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Parachute",
    "mrp": 142,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "handwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1113",
    "name": "Parachute Handwash Special Edition",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Parachute",
    "mrp": 473,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "handwash",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1114",
    "name": "Nivea Handwash Pack",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Nivea",
    "mrp": 144,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "handwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1115",
    "name": "Nivea Handwash Special Edition",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Nivea",
    "mrp": 145,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "handwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1116",
    "name": "Ponds Handwash Pack",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Ponds",
    "mrp": 146,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "handwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1117",
    "name": "Ponds Handwash Special Edition",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Ponds",
    "mrp": 147,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "handwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1118",
    "name": "Vaseline Handwash Pack",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Vaseline",
    "mrp": 148,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "handwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1119",
    "name": "Vaseline Handwash Special Edition",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Vaseline",
    "mrp": 479,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "handwash",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1120",
    "name": "Himalaya Handwash Pack",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Himalaya",
    "mrp": 10,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "handwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1121",
    "name": "Himalaya Handwash Special Edition",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Himalaya",
    "mrp": 11,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "handwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1122",
    "name": "Gillette Handwash Pack",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Gillette",
    "mrp": 12,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "handwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1123",
    "name": "Gillette Handwash Special Edition",
    "category": "Personal Care",
    "subCategory": "Handwash",
    "brand": "Gillette",
    "mrp": 13,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "handwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1124",
    "name": "Dove Deodorants Pack",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Dove",
    "mrp": 14,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "deodorants",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1125",
    "name": "Dove Deodorants Special Edition",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Dove",
    "mrp": 485,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "deodorants",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1126",
    "name": "Dettol Deodorants Pack",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Dettol",
    "mrp": 16,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "deodorants",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1127",
    "name": "Dettol Deodorants Special Edition",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Dettol",
    "mrp": 17,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "deodorants",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1128",
    "name": "Lifebuoy Deodorants Pack",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Lifebuoy",
    "mrp": 18,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "deodorants",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1129",
    "name": "Lifebuoy Deodorants Special Edition",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Lifebuoy",
    "mrp": 19,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "deodorants",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1130",
    "name": "Pears Deodorants Pack",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Pears",
    "mrp": 20,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "deodorants",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1131",
    "name": "Pears Deodorants Special Edition",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Pears",
    "mrp": 491,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "deodorants",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1132",
    "name": "Colgate Deodorants Pack",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Colgate",
    "mrp": 22,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "deodorants",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1133",
    "name": "Colgate Deodorants Special Edition",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Colgate",
    "mrp": 23,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "deodorants",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1134",
    "name": "Sensodyne Deodorants Pack",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Sensodyne",
    "mrp": 24,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "deodorants",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1135",
    "name": "Sensodyne Deodorants Special Edition",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Sensodyne",
    "mrp": 25,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "deodorants",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1136",
    "name": "Head Shoulders Deodorants Pack",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Head Shoulders",
    "mrp": 26,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "deodorants",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1137",
    "name": "Head Shoulders Deodorants Special Edition",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Head Shoulders",
    "mrp": 497,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "deodorants",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1138",
    "name": "Clinic Plus Deodorants Pack",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Clinic Plus",
    "mrp": 28,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "deodorants",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1139",
    "name": "Clinic Plus Deodorants Special Edition",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Clinic Plus",
    "mrp": 29,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "deodorants",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1140",
    "name": "Parachute Deodorants Pack",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Parachute",
    "mrp": 30,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "deodorants",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1141",
    "name": "Parachute Deodorants Special Edition",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Parachute",
    "mrp": 31,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "deodorants",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1142",
    "name": "Nivea Deodorants Pack",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Nivea",
    "mrp": 32,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "deodorants",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1143",
    "name": "Nivea Deodorants Special Edition",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Nivea",
    "mrp": 123,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "deodorants",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1144",
    "name": "Ponds Deodorants Pack",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Ponds",
    "mrp": 34,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "deodorants",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1145",
    "name": "Ponds Deodorants Special Edition",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Ponds",
    "mrp": 35,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "deodorants",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1146",
    "name": "Vaseline Deodorants Pack",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Vaseline",
    "mrp": 36,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "deodorants",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1147",
    "name": "Vaseline Deodorants Special Edition",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Vaseline",
    "mrp": 37,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "deodorants",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1148",
    "name": "Himalaya Deodorants Pack",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Himalaya",
    "mrp": 38,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "deodorants",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1149",
    "name": "Himalaya Deodorants Special Edition",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Himalaya",
    "mrp": 129,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "deodorants",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1150",
    "name": "Gillette Deodorants Pack",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Gillette",
    "mrp": 40,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "deodorants",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1151",
    "name": "Gillette Deodorants Special Edition",
    "category": "Personal Care",
    "subCategory": "Deodorants",
    "brand": "Gillette",
    "mrp": 41,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "deodorants",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1152",
    "name": "Dove Sanitary Care Pack",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Dove",
    "mrp": 42,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "sanitary-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1153",
    "name": "Dove Sanitary Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Dove",
    "mrp": 43,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "sanitary-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1154",
    "name": "Dettol Sanitary Care Pack",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Dettol",
    "mrp": 44,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "sanitary-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1155",
    "name": "Dettol Sanitary Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Dettol",
    "mrp": 135,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "sanitary-care",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1156",
    "name": "Lifebuoy Sanitary Care Pack",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Lifebuoy",
    "mrp": 46,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "sanitary-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1157",
    "name": "Lifebuoy Sanitary Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Lifebuoy",
    "mrp": 47,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "sanitary-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1158",
    "name": "Pears Sanitary Care Pack",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Pears",
    "mrp": 48,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "sanitary-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1159",
    "name": "Pears Sanitary Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Pears",
    "mrp": 49,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "sanitary-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1160",
    "name": "Colgate Sanitary Care Pack",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Colgate",
    "mrp": 50,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "sanitary-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1161",
    "name": "Colgate Sanitary Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Colgate",
    "mrp": 141,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "sanitary-care",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1162",
    "name": "Sensodyne Sanitary Care Pack",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Sensodyne",
    "mrp": 52,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "sanitary-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1163",
    "name": "Sensodyne Sanitary Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Sensodyne",
    "mrp": 53,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "sanitary-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1164",
    "name": "Head Shoulders Sanitary Care Pack",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Head Shoulders",
    "mrp": 54,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "sanitary-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1165",
    "name": "Head Shoulders Sanitary Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Head Shoulders",
    "mrp": 55,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "sanitary-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1166",
    "name": "Clinic Plus Sanitary Care Pack",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Clinic Plus",
    "mrp": 56,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "sanitary-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1167",
    "name": "Clinic Plus Sanitary Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Clinic Plus",
    "mrp": 147,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "sanitary-care",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1168",
    "name": "Parachute Sanitary Care Pack",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Parachute",
    "mrp": 58,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "sanitary-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1169",
    "name": "Parachute Sanitary Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Parachute",
    "mrp": 59,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "sanitary-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1170",
    "name": "Nivea Sanitary Care Pack",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Nivea",
    "mrp": 60,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "sanitary-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1171",
    "name": "Nivea Sanitary Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Nivea",
    "mrp": 61,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "sanitary-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1172",
    "name": "Ponds Sanitary Care Pack",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Ponds",
    "mrp": 62,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "sanitary-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1173",
    "name": "Ponds Sanitary Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Ponds",
    "mrp": 153,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "sanitary-care",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "PER-1174",
    "name": "Vaseline Sanitary Care Pack",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Vaseline",
    "mrp": 64,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "sanitary-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1175",
    "name": "Vaseline Sanitary Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Vaseline",
    "mrp": 65,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "sanitary-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1176",
    "name": "Himalaya Sanitary Care Pack",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Himalaya",
    "mrp": 66,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "sanitary-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1177",
    "name": "Himalaya Sanitary Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Himalaya",
    "mrp": 67,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "sanitary-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1178",
    "name": "Gillette Sanitary Care Pack",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Gillette",
    "mrp": 68,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "sanitary-care",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "PER-1179",
    "name": "Gillette Sanitary Care Special Edition",
    "category": "Personal Care",
    "subCategory": "Sanitary Care",
    "brand": "Gillette",
    "mrp": 159,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "sanitary-care",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "HOU-1180",
    "name": "Surf Excel Laundry Detergent Pack",
    "category": "Household & Cleaning",
    "subCategory": "Laundry Detergent",
    "brand": "Surf Excel",
    "mrp": 70,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "laundry-detergent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1181",
    "name": "Surf Excel Laundry Detergent Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Laundry Detergent",
    "brand": "Surf Excel",
    "mrp": 71,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "laundry-detergent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1182",
    "name": "Ariel Laundry Detergent Pack",
    "category": "Household & Cleaning",
    "subCategory": "Laundry Detergent",
    "brand": "Ariel",
    "mrp": 72,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "laundry-detergent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1183",
    "name": "Ariel Laundry Detergent Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Laundry Detergent",
    "brand": "Ariel",
    "mrp": 73,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "laundry-detergent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1184",
    "name": "Tide Laundry Detergent Pack",
    "category": "Household & Cleaning",
    "subCategory": "Laundry Detergent",
    "brand": "Tide",
    "mrp": 74,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "laundry-detergent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1185",
    "name": "Tide Laundry Detergent Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Laundry Detergent",
    "brand": "Tide",
    "mrp": 165,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "laundry-detergent",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "HOU-1186",
    "name": "Vim Laundry Detergent Pack",
    "category": "Household & Cleaning",
    "subCategory": "Laundry Detergent",
    "brand": "Vim",
    "mrp": 76,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "laundry-detergent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1187",
    "name": "Vim Laundry Detergent Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Laundry Detergent",
    "brand": "Vim",
    "mrp": 77,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "laundry-detergent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1188",
    "name": "Pril Laundry Detergent Pack",
    "category": "Household & Cleaning",
    "subCategory": "Laundry Detergent",
    "brand": "Pril",
    "mrp": 78,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "laundry-detergent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1189",
    "name": "Pril Laundry Detergent Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Laundry Detergent",
    "brand": "Pril",
    "mrp": 79,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "laundry-detergent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1190",
    "name": "Harpic Laundry Detergent Pack",
    "category": "Household & Cleaning",
    "subCategory": "Laundry Detergent",
    "brand": "Harpic",
    "mrp": 80,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "laundry-detergent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1191",
    "name": "Harpic Laundry Detergent Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Laundry Detergent",
    "brand": "Harpic",
    "mrp": 171,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "laundry-detergent",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "HOU-1192",
    "name": "Lizol Laundry Detergent Pack",
    "category": "Household & Cleaning",
    "subCategory": "Laundry Detergent",
    "brand": "Lizol",
    "mrp": 82,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "laundry-detergent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1193",
    "name": "Lizol Laundry Detergent Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Laundry Detergent",
    "brand": "Lizol",
    "mrp": 83,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "laundry-detergent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1194",
    "name": "Colin Laundry Detergent Pack",
    "category": "Household & Cleaning",
    "subCategory": "Laundry Detergent",
    "brand": "Colin",
    "mrp": 84,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "laundry-detergent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1195",
    "name": "Colin Laundry Detergent Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Laundry Detergent",
    "brand": "Colin",
    "mrp": 85,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "laundry-detergent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1196",
    "name": "Comfort Laundry Detergent Pack",
    "category": "Household & Cleaning",
    "subCategory": "Laundry Detergent",
    "brand": "Comfort",
    "mrp": 86,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "laundry-detergent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1197",
    "name": "Comfort Laundry Detergent Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Laundry Detergent",
    "brand": "Comfort",
    "mrp": 177,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "laundry-detergent",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "HOU-1198",
    "name": "Goodknight Laundry Detergent Pack",
    "category": "Household & Cleaning",
    "subCategory": "Laundry Detergent",
    "brand": "Goodknight",
    "mrp": 88,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "laundry-detergent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1199",
    "name": "Goodknight Laundry Detergent Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Laundry Detergent",
    "brand": "Goodknight",
    "mrp": 89,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "laundry-detergent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1200",
    "name": "All Out Laundry Detergent Pack",
    "category": "Household & Cleaning",
    "subCategory": "Laundry Detergent",
    "brand": "All Out",
    "mrp": 90,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "laundry-detergent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1201",
    "name": "All Out Laundry Detergent Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Laundry Detergent",
    "brand": "All Out",
    "mrp": 91,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "laundry-detergent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1202",
    "name": "Odonil Laundry Detergent Pack",
    "category": "Household & Cleaning",
    "subCategory": "Laundry Detergent",
    "brand": "Odonil",
    "mrp": 92,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "laundry-detergent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1203",
    "name": "Odonil Laundry Detergent Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Laundry Detergent",
    "brand": "Odonil",
    "mrp": 183,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "laundry-detergent",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "HOU-1204",
    "name": "Surf Excel Dishwash Pack",
    "category": "Household & Cleaning",
    "subCategory": "Dishwash",
    "brand": "Surf Excel",
    "mrp": 94,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "dishwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1205",
    "name": "Surf Excel Dishwash Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Dishwash",
    "brand": "Surf Excel",
    "mrp": 95,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "dishwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1206",
    "name": "Ariel Dishwash Pack",
    "category": "Household & Cleaning",
    "subCategory": "Dishwash",
    "brand": "Ariel",
    "mrp": 96,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "dishwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1207",
    "name": "Ariel Dishwash Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Dishwash",
    "brand": "Ariel",
    "mrp": 97,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "dishwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1208",
    "name": "Tide Dishwash Pack",
    "category": "Household & Cleaning",
    "subCategory": "Dishwash",
    "brand": "Tide",
    "mrp": 98,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "dishwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1209",
    "name": "Tide Dishwash Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Dishwash",
    "brand": "Tide",
    "mrp": 189,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "dishwash",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "HOU-1210",
    "name": "Vim Dishwash Pack",
    "category": "Household & Cleaning",
    "subCategory": "Dishwash",
    "brand": "Vim",
    "mrp": 100,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "dishwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1211",
    "name": "Vim Dishwash Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Dishwash",
    "brand": "Vim",
    "mrp": 101,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "dishwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1212",
    "name": "Pril Dishwash Pack",
    "category": "Household & Cleaning",
    "subCategory": "Dishwash",
    "brand": "Pril",
    "mrp": 102,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "dishwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1213",
    "name": "Pril Dishwash Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Dishwash",
    "brand": "Pril",
    "mrp": 103,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "dishwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1214",
    "name": "Harpic Dishwash Pack",
    "category": "Household & Cleaning",
    "subCategory": "Dishwash",
    "brand": "Harpic",
    "mrp": 104,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "dishwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1215",
    "name": "Harpic Dishwash Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Dishwash",
    "brand": "Harpic",
    "mrp": 195,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "dishwash",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "HOU-1216",
    "name": "Lizol Dishwash Pack",
    "category": "Household & Cleaning",
    "subCategory": "Dishwash",
    "brand": "Lizol",
    "mrp": 106,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "dishwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1217",
    "name": "Lizol Dishwash Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Dishwash",
    "brand": "Lizol",
    "mrp": 107,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "dishwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1218",
    "name": "Colin Dishwash Pack",
    "category": "Household & Cleaning",
    "subCategory": "Dishwash",
    "brand": "Colin",
    "mrp": 108,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "dishwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1219",
    "name": "Colin Dishwash Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Dishwash",
    "brand": "Colin",
    "mrp": 109,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "dishwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1220",
    "name": "Comfort Dishwash Pack",
    "category": "Household & Cleaning",
    "subCategory": "Dishwash",
    "brand": "Comfort",
    "mrp": 110,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "dishwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1221",
    "name": "Comfort Dishwash Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Dishwash",
    "brand": "Comfort",
    "mrp": 201,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "dishwash",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "HOU-1222",
    "name": "Goodknight Dishwash Pack",
    "category": "Household & Cleaning",
    "subCategory": "Dishwash",
    "brand": "Goodknight",
    "mrp": 112,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "dishwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1223",
    "name": "Goodknight Dishwash Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Dishwash",
    "brand": "Goodknight",
    "mrp": 113,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "dishwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1224",
    "name": "All Out Dishwash Pack",
    "category": "Household & Cleaning",
    "subCategory": "Dishwash",
    "brand": "All Out",
    "mrp": 114,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "dishwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1225",
    "name": "All Out Dishwash Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Dishwash",
    "brand": "All Out",
    "mrp": 115,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "dishwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1226",
    "name": "Odonil Dishwash Pack",
    "category": "Household & Cleaning",
    "subCategory": "Dishwash",
    "brand": "Odonil",
    "mrp": 116,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "dishwash",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1227",
    "name": "Odonil Dishwash Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Dishwash",
    "brand": "Odonil",
    "mrp": 207,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "dishwash",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "HOU-1228",
    "name": "Surf Excel Cleaner Pack",
    "category": "Household & Cleaning",
    "subCategory": "Cleaner",
    "brand": "Surf Excel",
    "mrp": 118,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "cleaner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1229",
    "name": "Surf Excel Cleaner Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Cleaner",
    "brand": "Surf Excel",
    "mrp": 119,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "cleaner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1230",
    "name": "Ariel Cleaner Pack",
    "category": "Household & Cleaning",
    "subCategory": "Cleaner",
    "brand": "Ariel",
    "mrp": 120,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "cleaner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1231",
    "name": "Ariel Cleaner Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Cleaner",
    "brand": "Ariel",
    "mrp": 121,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "cleaner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1232",
    "name": "Tide Cleaner Pack",
    "category": "Household & Cleaning",
    "subCategory": "Cleaner",
    "brand": "Tide",
    "mrp": 122,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "cleaner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1233",
    "name": "Tide Cleaner Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Cleaner",
    "brand": "Tide",
    "mrp": 213,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "cleaner",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "HOU-1234",
    "name": "Vim Cleaner Pack",
    "category": "Household & Cleaning",
    "subCategory": "Cleaner",
    "brand": "Vim",
    "mrp": 124,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "cleaner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1235",
    "name": "Vim Cleaner Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Cleaner",
    "brand": "Vim",
    "mrp": 125,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "cleaner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1236",
    "name": "Pril Cleaner Pack",
    "category": "Household & Cleaning",
    "subCategory": "Cleaner",
    "brand": "Pril",
    "mrp": 126,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "cleaner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1237",
    "name": "Pril Cleaner Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Cleaner",
    "brand": "Pril",
    "mrp": 127,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "cleaner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1238",
    "name": "Harpic Cleaner Pack",
    "category": "Household & Cleaning",
    "subCategory": "Cleaner",
    "brand": "Harpic",
    "mrp": 128,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "cleaner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1239",
    "name": "Harpic Cleaner Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Cleaner",
    "brand": "Harpic",
    "mrp": 219,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "cleaner",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "HOU-1240",
    "name": "Lizol Cleaner Pack",
    "category": "Household & Cleaning",
    "subCategory": "Cleaner",
    "brand": "Lizol",
    "mrp": 130,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "cleaner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1241",
    "name": "Lizol Cleaner Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Cleaner",
    "brand": "Lizol",
    "mrp": 131,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "cleaner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1242",
    "name": "Colin Cleaner Pack",
    "category": "Household & Cleaning",
    "subCategory": "Cleaner",
    "brand": "Colin",
    "mrp": 132,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "cleaner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1243",
    "name": "Colin Cleaner Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Cleaner",
    "brand": "Colin",
    "mrp": 133,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "cleaner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1244",
    "name": "Comfort Cleaner Pack",
    "category": "Household & Cleaning",
    "subCategory": "Cleaner",
    "brand": "Comfort",
    "mrp": 134,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "cleaner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1245",
    "name": "Comfort Cleaner Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Cleaner",
    "brand": "Comfort",
    "mrp": 225,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "cleaner",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "HOU-1246",
    "name": "Goodknight Cleaner Pack",
    "category": "Household & Cleaning",
    "subCategory": "Cleaner",
    "brand": "Goodknight",
    "mrp": 136,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "cleaner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1247",
    "name": "Goodknight Cleaner Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Cleaner",
    "brand": "Goodknight",
    "mrp": 137,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "cleaner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1248",
    "name": "All Out Cleaner Pack",
    "category": "Household & Cleaning",
    "subCategory": "Cleaner",
    "brand": "All Out",
    "mrp": 138,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "cleaner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1249",
    "name": "All Out Cleaner Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Cleaner",
    "brand": "All Out",
    "mrp": 139,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "cleaner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1250",
    "name": "Odonil Cleaner Pack",
    "category": "Household & Cleaning",
    "subCategory": "Cleaner",
    "brand": "Odonil",
    "mrp": 140,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "cleaner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1251",
    "name": "Odonil Cleaner Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Cleaner",
    "brand": "Odonil",
    "mrp": 231,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "cleaner",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "HOU-1252",
    "name": "Surf Excel Freshener Pack",
    "category": "Household & Cleaning",
    "subCategory": "Freshener",
    "brand": "Surf Excel",
    "mrp": 142,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "freshener",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1253",
    "name": "Surf Excel Freshener Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Freshener",
    "brand": "Surf Excel",
    "mrp": 143,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "freshener",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1254",
    "name": "Ariel Freshener Pack",
    "category": "Household & Cleaning",
    "subCategory": "Freshener",
    "brand": "Ariel",
    "mrp": 144,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "freshener",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1255",
    "name": "Ariel Freshener Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Freshener",
    "brand": "Ariel",
    "mrp": 145,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "freshener",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1256",
    "name": "Tide Freshener Pack",
    "category": "Household & Cleaning",
    "subCategory": "Freshener",
    "brand": "Tide",
    "mrp": 146,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "freshener",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1257",
    "name": "Tide Freshener Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Freshener",
    "brand": "Tide",
    "mrp": 237,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "freshener",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "HOU-1258",
    "name": "Vim Freshener Pack",
    "category": "Household & Cleaning",
    "subCategory": "Freshener",
    "brand": "Vim",
    "mrp": 148,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "freshener",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1259",
    "name": "Vim Freshener Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Freshener",
    "brand": "Vim",
    "mrp": 149,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "freshener",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1260",
    "name": "Pril Freshener Pack",
    "category": "Household & Cleaning",
    "subCategory": "Freshener",
    "brand": "Pril",
    "mrp": 10,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "freshener",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1261",
    "name": "Pril Freshener Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Freshener",
    "brand": "Pril",
    "mrp": 11,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "freshener",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1262",
    "name": "Harpic Freshener Pack",
    "category": "Household & Cleaning",
    "subCategory": "Freshener",
    "brand": "Harpic",
    "mrp": 12,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "freshener",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1263",
    "name": "Harpic Freshener Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Freshener",
    "brand": "Harpic",
    "mrp": 243,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "freshener",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "HOU-1264",
    "name": "Lizol Freshener Pack",
    "category": "Household & Cleaning",
    "subCategory": "Freshener",
    "brand": "Lizol",
    "mrp": 14,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "freshener",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1265",
    "name": "Lizol Freshener Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Freshener",
    "brand": "Lizol",
    "mrp": 15,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "freshener",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1266",
    "name": "Colin Freshener Pack",
    "category": "Household & Cleaning",
    "subCategory": "Freshener",
    "brand": "Colin",
    "mrp": 16,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "freshener",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1267",
    "name": "Colin Freshener Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Freshener",
    "brand": "Colin",
    "mrp": 17,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "freshener",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1268",
    "name": "Comfort Freshener Pack",
    "category": "Household & Cleaning",
    "subCategory": "Freshener",
    "brand": "Comfort",
    "mrp": 18,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "freshener",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1269",
    "name": "Comfort Freshener Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Freshener",
    "brand": "Comfort",
    "mrp": 249,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "freshener",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "HOU-1270",
    "name": "Goodknight Freshener Pack",
    "category": "Household & Cleaning",
    "subCategory": "Freshener",
    "brand": "Goodknight",
    "mrp": 20,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "freshener",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1271",
    "name": "Goodknight Freshener Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Freshener",
    "brand": "Goodknight",
    "mrp": 21,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "freshener",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1272",
    "name": "All Out Freshener Pack",
    "category": "Household & Cleaning",
    "subCategory": "Freshener",
    "brand": "All Out",
    "mrp": 22,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "freshener",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1273",
    "name": "All Out Freshener Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Freshener",
    "brand": "All Out",
    "mrp": 23,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "freshener",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1274",
    "name": "Odonil Freshener Pack",
    "category": "Household & Cleaning",
    "subCategory": "Freshener",
    "brand": "Odonil",
    "mrp": 24,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "freshener",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1275",
    "name": "Odonil Freshener Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Freshener",
    "brand": "Odonil",
    "mrp": 255,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "freshener",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "HOU-1276",
    "name": "Surf Excel Repellent Pack",
    "category": "Household & Cleaning",
    "subCategory": "Repellent",
    "brand": "Surf Excel",
    "mrp": 26,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "repellent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1277",
    "name": "Surf Excel Repellent Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Repellent",
    "brand": "Surf Excel",
    "mrp": 27,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "repellent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1278",
    "name": "Ariel Repellent Pack",
    "category": "Household & Cleaning",
    "subCategory": "Repellent",
    "brand": "Ariel",
    "mrp": 28,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "repellent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1279",
    "name": "Ariel Repellent Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Repellent",
    "brand": "Ariel",
    "mrp": 29,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "repellent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1280",
    "name": "Tide Repellent Pack",
    "category": "Household & Cleaning",
    "subCategory": "Repellent",
    "brand": "Tide",
    "mrp": 30,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "repellent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1281",
    "name": "Tide Repellent Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Repellent",
    "brand": "Tide",
    "mrp": 261,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "repellent",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "HOU-1282",
    "name": "Vim Repellent Pack",
    "category": "Household & Cleaning",
    "subCategory": "Repellent",
    "brand": "Vim",
    "mrp": 32,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "repellent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1283",
    "name": "Vim Repellent Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Repellent",
    "brand": "Vim",
    "mrp": 33,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "repellent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1284",
    "name": "Pril Repellent Pack",
    "category": "Household & Cleaning",
    "subCategory": "Repellent",
    "brand": "Pril",
    "mrp": 34,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "repellent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1285",
    "name": "Pril Repellent Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Repellent",
    "brand": "Pril",
    "mrp": 35,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "repellent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1286",
    "name": "Harpic Repellent Pack",
    "category": "Household & Cleaning",
    "subCategory": "Repellent",
    "brand": "Harpic",
    "mrp": 36,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "repellent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1287",
    "name": "Harpic Repellent Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Repellent",
    "brand": "Harpic",
    "mrp": 267,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "repellent",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "HOU-1288",
    "name": "Lizol Repellent Pack",
    "category": "Household & Cleaning",
    "subCategory": "Repellent",
    "brand": "Lizol",
    "mrp": 38,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "repellent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1289",
    "name": "Lizol Repellent Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Repellent",
    "brand": "Lizol",
    "mrp": 39,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "repellent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1290",
    "name": "Colin Repellent Pack",
    "category": "Household & Cleaning",
    "subCategory": "Repellent",
    "brand": "Colin",
    "mrp": 40,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "repellent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1291",
    "name": "Colin Repellent Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Repellent",
    "brand": "Colin",
    "mrp": 41,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "repellent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1292",
    "name": "Comfort Repellent Pack",
    "category": "Household & Cleaning",
    "subCategory": "Repellent",
    "brand": "Comfort",
    "mrp": 42,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "repellent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1293",
    "name": "Comfort Repellent Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Repellent",
    "brand": "Comfort",
    "mrp": 273,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "repellent",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "HOU-1294",
    "name": "Goodknight Repellent Pack",
    "category": "Household & Cleaning",
    "subCategory": "Repellent",
    "brand": "Goodknight",
    "mrp": 44,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "repellent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1295",
    "name": "Goodknight Repellent Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Repellent",
    "brand": "Goodknight",
    "mrp": 45,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "repellent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1296",
    "name": "All Out Repellent Pack",
    "category": "Household & Cleaning",
    "subCategory": "Repellent",
    "brand": "All Out",
    "mrp": 46,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "repellent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1297",
    "name": "All Out Repellent Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Repellent",
    "brand": "All Out",
    "mrp": 47,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "repellent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1298",
    "name": "Odonil Repellent Pack",
    "category": "Household & Cleaning",
    "subCategory": "Repellent",
    "brand": "Odonil",
    "mrp": 48,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "repellent",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1299",
    "name": "Odonil Repellent Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Repellent",
    "brand": "Odonil",
    "mrp": 279,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "repellent",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "HOU-1300",
    "name": "Surf Excel Fabric Conditioner Pack",
    "category": "Household & Cleaning",
    "subCategory": "Fabric Conditioner",
    "brand": "Surf Excel",
    "mrp": 50,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "fabric-conditioner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1301",
    "name": "Surf Excel Fabric Conditioner Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Fabric Conditioner",
    "brand": "Surf Excel",
    "mrp": 51,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "fabric-conditioner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1302",
    "name": "Ariel Fabric Conditioner Pack",
    "category": "Household & Cleaning",
    "subCategory": "Fabric Conditioner",
    "brand": "Ariel",
    "mrp": 52,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "fabric-conditioner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1303",
    "name": "Ariel Fabric Conditioner Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Fabric Conditioner",
    "brand": "Ariel",
    "mrp": 53,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "fabric-conditioner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1304",
    "name": "Tide Fabric Conditioner Pack",
    "category": "Household & Cleaning",
    "subCategory": "Fabric Conditioner",
    "brand": "Tide",
    "mrp": 54,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "fabric-conditioner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1305",
    "name": "Tide Fabric Conditioner Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Fabric Conditioner",
    "brand": "Tide",
    "mrp": 285,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "fabric-conditioner",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "HOU-1306",
    "name": "Vim Fabric Conditioner Pack",
    "category": "Household & Cleaning",
    "subCategory": "Fabric Conditioner",
    "brand": "Vim",
    "mrp": 56,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "fabric-conditioner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1307",
    "name": "Vim Fabric Conditioner Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Fabric Conditioner",
    "brand": "Vim",
    "mrp": 57,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "fabric-conditioner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1308",
    "name": "Pril Fabric Conditioner Pack",
    "category": "Household & Cleaning",
    "subCategory": "Fabric Conditioner",
    "brand": "Pril",
    "mrp": 58,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "fabric-conditioner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1309",
    "name": "Pril Fabric Conditioner Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Fabric Conditioner",
    "brand": "Pril",
    "mrp": 59,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "fabric-conditioner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1310",
    "name": "Harpic Fabric Conditioner Pack",
    "category": "Household & Cleaning",
    "subCategory": "Fabric Conditioner",
    "brand": "Harpic",
    "mrp": 60,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "fabric-conditioner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1311",
    "name": "Harpic Fabric Conditioner Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Fabric Conditioner",
    "brand": "Harpic",
    "mrp": 291,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "fabric-conditioner",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "HOU-1312",
    "name": "Lizol Fabric Conditioner Pack",
    "category": "Household & Cleaning",
    "subCategory": "Fabric Conditioner",
    "brand": "Lizol",
    "mrp": 62,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "fabric-conditioner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1313",
    "name": "Lizol Fabric Conditioner Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Fabric Conditioner",
    "brand": "Lizol",
    "mrp": 63,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "fabric-conditioner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1314",
    "name": "Colin Fabric Conditioner Pack",
    "category": "Household & Cleaning",
    "subCategory": "Fabric Conditioner",
    "brand": "Colin",
    "mrp": 64,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "fabric-conditioner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1315",
    "name": "Colin Fabric Conditioner Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Fabric Conditioner",
    "brand": "Colin",
    "mrp": 65,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "fabric-conditioner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1316",
    "name": "Comfort Fabric Conditioner Pack",
    "category": "Household & Cleaning",
    "subCategory": "Fabric Conditioner",
    "brand": "Comfort",
    "mrp": 66,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "fabric-conditioner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1317",
    "name": "Comfort Fabric Conditioner Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Fabric Conditioner",
    "brand": "Comfort",
    "mrp": 297,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "fabric-conditioner",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "HOU-1318",
    "name": "Goodknight Fabric Conditioner Pack",
    "category": "Household & Cleaning",
    "subCategory": "Fabric Conditioner",
    "brand": "Goodknight",
    "mrp": 68,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "fabric-conditioner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1319",
    "name": "Goodknight Fabric Conditioner Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Fabric Conditioner",
    "brand": "Goodknight",
    "mrp": 69,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "fabric-conditioner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1320",
    "name": "All Out Fabric Conditioner Pack",
    "category": "Household & Cleaning",
    "subCategory": "Fabric Conditioner",
    "brand": "All Out",
    "mrp": 70,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "fabric-conditioner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1321",
    "name": "All Out Fabric Conditioner Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Fabric Conditioner",
    "brand": "All Out",
    "mrp": 71,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "fabric-conditioner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1322",
    "name": "Odonil Fabric Conditioner Pack",
    "category": "Household & Cleaning",
    "subCategory": "Fabric Conditioner",
    "brand": "Odonil",
    "mrp": 72,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "fabric-conditioner",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "HOU-1323",
    "name": "Odonil Fabric Conditioner Special Edition",
    "category": "Household & Cleaning",
    "subCategory": "Fabric Conditioner",
    "brand": "Odonil",
    "mrp": 303,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "fabric-conditioner",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAB-1324",
    "name": "Johnsons Baby Food Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Food",
    "brand": "Johnsons",
    "mrp": 74,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "baby-food",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1325",
    "name": "Johnsons Baby Food Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Food",
    "brand": "Johnsons",
    "mrp": 75,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "baby-food",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1326",
    "name": "Himalaya Baby Food Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Food",
    "brand": "Himalaya",
    "mrp": 76,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "baby-food",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1327",
    "name": "Himalaya Baby Food Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Food",
    "brand": "Himalaya",
    "mrp": 77,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "baby-food",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1328",
    "name": "Huggies Baby Food Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Food",
    "brand": "Huggies",
    "mrp": 78,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "baby-food",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1329",
    "name": "Huggies Baby Food Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Food",
    "brand": "Huggies",
    "mrp": 309,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "baby-food",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAB-1330",
    "name": "Pampers Baby Food Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Food",
    "brand": "Pampers",
    "mrp": 80,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "baby-food",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1331",
    "name": "Pampers Baby Food Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Food",
    "brand": "Pampers",
    "mrp": 81,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "baby-food",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1332",
    "name": "MamyPoko Baby Food Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Food",
    "brand": "MamyPoko",
    "mrp": 82,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "baby-food",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1333",
    "name": "MamyPoko Baby Food Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Food",
    "brand": "MamyPoko",
    "mrp": 83,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "baby-food",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1334",
    "name": "Nestle Baby Food Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Food",
    "brand": "Nestle",
    "mrp": 84,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "baby-food",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1335",
    "name": "Nestle Baby Food Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Food",
    "brand": "Nestle",
    "mrp": 315,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "baby-food",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAB-1336",
    "name": "Sebamed Baby Food Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Food",
    "brand": "Sebamed",
    "mrp": 86,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "baby-food",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1337",
    "name": "Sebamed Baby Food Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Food",
    "brand": "Sebamed",
    "mrp": 87,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "baby-food",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1338",
    "name": "Mamaearth Baby Food Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Food",
    "brand": "Mamaearth",
    "mrp": 88,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "baby-food",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1339",
    "name": "Mamaearth Baby Food Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Food",
    "brand": "Mamaearth",
    "mrp": 89,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "baby-food",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1340",
    "name": "LuvLap Baby Food Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Food",
    "brand": "LuvLap",
    "mrp": 90,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "baby-food",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1341",
    "name": "LuvLap Baby Food Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Food",
    "brand": "LuvLap",
    "mrp": 321,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "baby-food",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAB-1342",
    "name": "Johnsons Diapers Pack",
    "category": "Baby & Kids",
    "subCategory": "Diapers",
    "brand": "Johnsons",
    "mrp": 92,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "diapers",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1343",
    "name": "Johnsons Diapers Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Diapers",
    "brand": "Johnsons",
    "mrp": 93,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "diapers",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1344",
    "name": "Himalaya Diapers Pack",
    "category": "Baby & Kids",
    "subCategory": "Diapers",
    "brand": "Himalaya",
    "mrp": 94,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "diapers",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1345",
    "name": "Himalaya Diapers Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Diapers",
    "brand": "Himalaya",
    "mrp": 95,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "diapers",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1346",
    "name": "Huggies Diapers Pack",
    "category": "Baby & Kids",
    "subCategory": "Diapers",
    "brand": "Huggies",
    "mrp": 96,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "diapers",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1347",
    "name": "Huggies Diapers Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Diapers",
    "brand": "Huggies",
    "mrp": 327,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "diapers",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAB-1348",
    "name": "Pampers Diapers Pack",
    "category": "Baby & Kids",
    "subCategory": "Diapers",
    "brand": "Pampers",
    "mrp": 98,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "diapers",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1349",
    "name": "Pampers Diapers Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Diapers",
    "brand": "Pampers",
    "mrp": 99,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "diapers",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1350",
    "name": "MamyPoko Diapers Pack",
    "category": "Baby & Kids",
    "subCategory": "Diapers",
    "brand": "MamyPoko",
    "mrp": 100,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "diapers",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1351",
    "name": "MamyPoko Diapers Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Diapers",
    "brand": "MamyPoko",
    "mrp": 101,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "diapers",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1352",
    "name": "Nestle Diapers Pack",
    "category": "Baby & Kids",
    "subCategory": "Diapers",
    "brand": "Nestle",
    "mrp": 102,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "diapers",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1353",
    "name": "Nestle Diapers Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Diapers",
    "brand": "Nestle",
    "mrp": 333,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "diapers",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAB-1354",
    "name": "Sebamed Diapers Pack",
    "category": "Baby & Kids",
    "subCategory": "Diapers",
    "brand": "Sebamed",
    "mrp": 104,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "diapers",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1355",
    "name": "Sebamed Diapers Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Diapers",
    "brand": "Sebamed",
    "mrp": 105,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "diapers",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1356",
    "name": "Mamaearth Diapers Pack",
    "category": "Baby & Kids",
    "subCategory": "Diapers",
    "brand": "Mamaearth",
    "mrp": 106,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "diapers",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1357",
    "name": "Mamaearth Diapers Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Diapers",
    "brand": "Mamaearth",
    "mrp": 107,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "diapers",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1358",
    "name": "LuvLap Diapers Pack",
    "category": "Baby & Kids",
    "subCategory": "Diapers",
    "brand": "LuvLap",
    "mrp": 108,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "diapers",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1359",
    "name": "LuvLap Diapers Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Diapers",
    "brand": "LuvLap",
    "mrp": 339,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "diapers",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAB-1360",
    "name": "Johnsons Baby Bath Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Bath",
    "brand": "Johnsons",
    "mrp": 110,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "baby-bath",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1361",
    "name": "Johnsons Baby Bath Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Bath",
    "brand": "Johnsons",
    "mrp": 111,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "baby-bath",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1362",
    "name": "Himalaya Baby Bath Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Bath",
    "brand": "Himalaya",
    "mrp": 112,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "baby-bath",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1363",
    "name": "Himalaya Baby Bath Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Bath",
    "brand": "Himalaya",
    "mrp": 113,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "baby-bath",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1364",
    "name": "Huggies Baby Bath Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Bath",
    "brand": "Huggies",
    "mrp": 114,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "baby-bath",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1365",
    "name": "Huggies Baby Bath Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Bath",
    "brand": "Huggies",
    "mrp": 345,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "baby-bath",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAB-1366",
    "name": "Pampers Baby Bath Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Bath",
    "brand": "Pampers",
    "mrp": 116,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "baby-bath",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1367",
    "name": "Pampers Baby Bath Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Bath",
    "brand": "Pampers",
    "mrp": 117,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "baby-bath",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1368",
    "name": "MamyPoko Baby Bath Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Bath",
    "brand": "MamyPoko",
    "mrp": 118,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "baby-bath",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1369",
    "name": "MamyPoko Baby Bath Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Bath",
    "brand": "MamyPoko",
    "mrp": 119,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "baby-bath",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1370",
    "name": "Nestle Baby Bath Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Bath",
    "brand": "Nestle",
    "mrp": 120,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "baby-bath",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1371",
    "name": "Nestle Baby Bath Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Bath",
    "brand": "Nestle",
    "mrp": 351,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "baby-bath",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAB-1372",
    "name": "Sebamed Baby Bath Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Bath",
    "brand": "Sebamed",
    "mrp": 122,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "baby-bath",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1373",
    "name": "Sebamed Baby Bath Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Bath",
    "brand": "Sebamed",
    "mrp": 123,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "baby-bath",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1374",
    "name": "Mamaearth Baby Bath Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Bath",
    "brand": "Mamaearth",
    "mrp": 124,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "baby-bath",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1375",
    "name": "Mamaearth Baby Bath Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Bath",
    "brand": "Mamaearth",
    "mrp": 125,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "baby-bath",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1376",
    "name": "LuvLap Baby Bath Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Bath",
    "brand": "LuvLap",
    "mrp": 126,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "baby-bath",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1377",
    "name": "LuvLap Baby Bath Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Bath",
    "brand": "LuvLap",
    "mrp": 357,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "baby-bath",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAB-1378",
    "name": "Johnsons Baby Skincare Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Skincare",
    "brand": "Johnsons",
    "mrp": 128,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "baby-skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1379",
    "name": "Johnsons Baby Skincare Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Skincare",
    "brand": "Johnsons",
    "mrp": 129,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "baby-skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1380",
    "name": "Himalaya Baby Skincare Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Skincare",
    "brand": "Himalaya",
    "mrp": 130,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "baby-skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1381",
    "name": "Himalaya Baby Skincare Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Skincare",
    "brand": "Himalaya",
    "mrp": 131,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "baby-skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1382",
    "name": "Huggies Baby Skincare Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Skincare",
    "brand": "Huggies",
    "mrp": 132,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "baby-skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1383",
    "name": "Huggies Baby Skincare Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Skincare",
    "brand": "Huggies",
    "mrp": 363,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "baby-skincare",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAB-1384",
    "name": "Pampers Baby Skincare Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Skincare",
    "brand": "Pampers",
    "mrp": 134,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "baby-skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1385",
    "name": "Pampers Baby Skincare Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Skincare",
    "brand": "Pampers",
    "mrp": 135,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "baby-skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1386",
    "name": "MamyPoko Baby Skincare Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Skincare",
    "brand": "MamyPoko",
    "mrp": 136,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "baby-skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1387",
    "name": "MamyPoko Baby Skincare Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Skincare",
    "brand": "MamyPoko",
    "mrp": 137,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "baby-skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1388",
    "name": "Nestle Baby Skincare Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Skincare",
    "brand": "Nestle",
    "mrp": 138,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "baby-skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1389",
    "name": "Nestle Baby Skincare Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Skincare",
    "brand": "Nestle",
    "mrp": 369,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "baby-skincare",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAB-1390",
    "name": "Sebamed Baby Skincare Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Skincare",
    "brand": "Sebamed",
    "mrp": 140,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "baby-skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1391",
    "name": "Sebamed Baby Skincare Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Skincare",
    "brand": "Sebamed",
    "mrp": 141,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "baby-skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1392",
    "name": "Mamaearth Baby Skincare Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Skincare",
    "brand": "Mamaearth",
    "mrp": 142,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "baby-skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1393",
    "name": "Mamaearth Baby Skincare Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Skincare",
    "brand": "Mamaearth",
    "mrp": 143,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "baby-skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1394",
    "name": "LuvLap Baby Skincare Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Skincare",
    "brand": "LuvLap",
    "mrp": 144,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "baby-skincare",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1395",
    "name": "LuvLap Baby Skincare Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Skincare",
    "brand": "LuvLap",
    "mrp": 375,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "baby-skincare",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAB-1396",
    "name": "Johnsons Infant Formula Pack",
    "category": "Baby & Kids",
    "subCategory": "Infant Formula",
    "brand": "Johnsons",
    "mrp": 146,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "infant-formula",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1397",
    "name": "Johnsons Infant Formula Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Infant Formula",
    "brand": "Johnsons",
    "mrp": 147,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "infant-formula",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1398",
    "name": "Himalaya Infant Formula Pack",
    "category": "Baby & Kids",
    "subCategory": "Infant Formula",
    "brand": "Himalaya",
    "mrp": 148,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "infant-formula",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1399",
    "name": "Himalaya Infant Formula Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Infant Formula",
    "brand": "Himalaya",
    "mrp": 149,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "infant-formula",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1400",
    "name": "Huggies Infant Formula Pack",
    "category": "Baby & Kids",
    "subCategory": "Infant Formula",
    "brand": "Huggies",
    "mrp": 10,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "infant-formula",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1401",
    "name": "Huggies Infant Formula Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Infant Formula",
    "brand": "Huggies",
    "mrp": 381,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "infant-formula",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAB-1402",
    "name": "Pampers Infant Formula Pack",
    "category": "Baby & Kids",
    "subCategory": "Infant Formula",
    "brand": "Pampers",
    "mrp": 12,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "infant-formula",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1403",
    "name": "Pampers Infant Formula Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Infant Formula",
    "brand": "Pampers",
    "mrp": 13,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "infant-formula",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1404",
    "name": "MamyPoko Infant Formula Pack",
    "category": "Baby & Kids",
    "subCategory": "Infant Formula",
    "brand": "MamyPoko",
    "mrp": 14,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "infant-formula",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1405",
    "name": "MamyPoko Infant Formula Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Infant Formula",
    "brand": "MamyPoko",
    "mrp": 15,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "infant-formula",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1406",
    "name": "Nestle Infant Formula Pack",
    "category": "Baby & Kids",
    "subCategory": "Infant Formula",
    "brand": "Nestle",
    "mrp": 16,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "infant-formula",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1407",
    "name": "Nestle Infant Formula Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Infant Formula",
    "brand": "Nestle",
    "mrp": 387,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "infant-formula",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAB-1408",
    "name": "Sebamed Infant Formula Pack",
    "category": "Baby & Kids",
    "subCategory": "Infant Formula",
    "brand": "Sebamed",
    "mrp": 18,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "infant-formula",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1409",
    "name": "Sebamed Infant Formula Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Infant Formula",
    "brand": "Sebamed",
    "mrp": 19,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "infant-formula",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1410",
    "name": "Mamaearth Infant Formula Pack",
    "category": "Baby & Kids",
    "subCategory": "Infant Formula",
    "brand": "Mamaearth",
    "mrp": 20,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "infant-formula",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1411",
    "name": "Mamaearth Infant Formula Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Infant Formula",
    "brand": "Mamaearth",
    "mrp": 21,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "infant-formula",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1412",
    "name": "LuvLap Infant Formula Pack",
    "category": "Baby & Kids",
    "subCategory": "Infant Formula",
    "brand": "LuvLap",
    "mrp": 22,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "infant-formula",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1413",
    "name": "LuvLap Infant Formula Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Infant Formula",
    "brand": "LuvLap",
    "mrp": 393,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "infant-formula",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAB-1414",
    "name": "Johnsons Baby Wipes Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Wipes",
    "brand": "Johnsons",
    "mrp": 24,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "baby-wipes",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1415",
    "name": "Johnsons Baby Wipes Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Wipes",
    "brand": "Johnsons",
    "mrp": 25,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "baby-wipes",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1416",
    "name": "Himalaya Baby Wipes Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Wipes",
    "brand": "Himalaya",
    "mrp": 26,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "baby-wipes",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1417",
    "name": "Himalaya Baby Wipes Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Wipes",
    "brand": "Himalaya",
    "mrp": 27,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "baby-wipes",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1418",
    "name": "Huggies Baby Wipes Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Wipes",
    "brand": "Huggies",
    "mrp": 28,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "baby-wipes",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1419",
    "name": "Huggies Baby Wipes Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Wipes",
    "brand": "Huggies",
    "mrp": 399,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "baby-wipes",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAB-1420",
    "name": "Pampers Baby Wipes Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Wipes",
    "brand": "Pampers",
    "mrp": 30,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "baby-wipes",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1421",
    "name": "Pampers Baby Wipes Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Wipes",
    "brand": "Pampers",
    "mrp": 31,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "baby-wipes",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1422",
    "name": "MamyPoko Baby Wipes Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Wipes",
    "brand": "MamyPoko",
    "mrp": 32,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "baby-wipes",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1423",
    "name": "MamyPoko Baby Wipes Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Wipes",
    "brand": "MamyPoko",
    "mrp": 33,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "baby-wipes",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1424",
    "name": "Nestle Baby Wipes Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Wipes",
    "brand": "Nestle",
    "mrp": 34,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "baby-wipes",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1425",
    "name": "Nestle Baby Wipes Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Wipes",
    "brand": "Nestle",
    "mrp": 405,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "baby-wipes",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "BAB-1426",
    "name": "Sebamed Baby Wipes Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Wipes",
    "brand": "Sebamed",
    "mrp": 36,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "baby-wipes",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1427",
    "name": "Sebamed Baby Wipes Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Wipes",
    "brand": "Sebamed",
    "mrp": 37,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "baby-wipes",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1428",
    "name": "Mamaearth Baby Wipes Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Wipes",
    "brand": "Mamaearth",
    "mrp": 38,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "baby-wipes",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1429",
    "name": "Mamaearth Baby Wipes Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Wipes",
    "brand": "Mamaearth",
    "mrp": 39,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "baby-wipes",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1430",
    "name": "LuvLap Baby Wipes Pack",
    "category": "Baby & Kids",
    "subCategory": "Baby Wipes",
    "brand": "LuvLap",
    "mrp": 40,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "baby-wipes",
      "affordable",
      "essential"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": false
  },
  {
    "id": "BAB-1431",
    "name": "LuvLap Baby Wipes Special Edition",
    "category": "Baby & Kids",
    "subCategory": "Baby Wipes",
    "brand": "LuvLap",
    "mrp": 411,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "baby-wipes",
      "premium",
      "essential"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": false,
    "premiumTier": true
  },
  {
    "id": "STA-1432",
    "name": "Classmate Notebooks Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Notebooks",
    "brand": "Classmate",
    "mrp": 42,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "notebooks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1433",
    "name": "Classmate Notebooks Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Notebooks",
    "brand": "Classmate",
    "mrp": 43,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "notebooks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1434",
    "name": "Cello Notebooks Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Notebooks",
    "brand": "Cello",
    "mrp": 44,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "notebooks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1435",
    "name": "Cello Notebooks Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Notebooks",
    "brand": "Cello",
    "mrp": 45,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "notebooks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1436",
    "name": "Reynolds Notebooks Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Notebooks",
    "brand": "Reynolds",
    "mrp": 46,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "notebooks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1437",
    "name": "Reynolds Notebooks Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Notebooks",
    "brand": "Reynolds",
    "mrp": 417,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "notebooks",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "STA-1438",
    "name": "Apsara Notebooks Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Notebooks",
    "brand": "Apsara",
    "mrp": 48,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "notebooks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1439",
    "name": "Apsara Notebooks Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Notebooks",
    "brand": "Apsara",
    "mrp": 49,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "notebooks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1440",
    "name": "Nataraj Notebooks Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Notebooks",
    "brand": "Nataraj",
    "mrp": 50,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "notebooks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1441",
    "name": "Nataraj Notebooks Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Notebooks",
    "brand": "Nataraj",
    "mrp": 51,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "notebooks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1442",
    "name": "Scotch Notebooks Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Notebooks",
    "brand": "Scotch",
    "mrp": 52,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "notebooks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1443",
    "name": "Scotch Notebooks Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Notebooks",
    "brand": "Scotch",
    "mrp": 423,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "notebooks",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "STA-1444",
    "name": "Fevicol Notebooks Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Notebooks",
    "brand": "Fevicol",
    "mrp": 54,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "notebooks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1445",
    "name": "Fevicol Notebooks Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Notebooks",
    "brand": "Fevicol",
    "mrp": 55,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "notebooks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1446",
    "name": "Camlin Notebooks Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Notebooks",
    "brand": "Camlin",
    "mrp": 56,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "notebooks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1447",
    "name": "Camlin Notebooks Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Notebooks",
    "brand": "Camlin",
    "mrp": 57,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "notebooks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1448",
    "name": "Kangaroo Notebooks Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Notebooks",
    "brand": "Kangaroo",
    "mrp": 58,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "notebooks",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1449",
    "name": "Kangaroo Notebooks Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Notebooks",
    "brand": "Kangaroo",
    "mrp": 429,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "notebooks",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "STA-1450",
    "name": "Classmate Pens Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Pens",
    "brand": "Classmate",
    "mrp": 60,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "pens",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1451",
    "name": "Classmate Pens Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Pens",
    "brand": "Classmate",
    "mrp": 61,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "pens",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1452",
    "name": "Cello Pens Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Pens",
    "brand": "Cello",
    "mrp": 62,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "pens",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1453",
    "name": "Cello Pens Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Pens",
    "brand": "Cello",
    "mrp": 63,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "pens",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1454",
    "name": "Reynolds Pens Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Pens",
    "brand": "Reynolds",
    "mrp": 64,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "pens",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1455",
    "name": "Reynolds Pens Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Pens",
    "brand": "Reynolds",
    "mrp": 435,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "pens",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "STA-1456",
    "name": "Apsara Pens Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Pens",
    "brand": "Apsara",
    "mrp": 66,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "pens",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1457",
    "name": "Apsara Pens Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Pens",
    "brand": "Apsara",
    "mrp": 67,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "pens",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1458",
    "name": "Nataraj Pens Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Pens",
    "brand": "Nataraj",
    "mrp": 68,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "pens",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1459",
    "name": "Nataraj Pens Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Pens",
    "brand": "Nataraj",
    "mrp": 69,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "pens",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1460",
    "name": "Scotch Pens Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Pens",
    "brand": "Scotch",
    "mrp": 70,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "pens",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1461",
    "name": "Scotch Pens Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Pens",
    "brand": "Scotch",
    "mrp": 441,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "pens",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "STA-1462",
    "name": "Fevicol Pens Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Pens",
    "brand": "Fevicol",
    "mrp": 72,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "pens",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1463",
    "name": "Fevicol Pens Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Pens",
    "brand": "Fevicol",
    "mrp": 73,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "pens",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1464",
    "name": "Camlin Pens Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Pens",
    "brand": "Camlin",
    "mrp": 74,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "pens",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1465",
    "name": "Camlin Pens Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Pens",
    "brand": "Camlin",
    "mrp": 75,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "pens",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1466",
    "name": "Kangaroo Pens Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Pens",
    "brand": "Kangaroo",
    "mrp": 76,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "pens",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1467",
    "name": "Kangaroo Pens Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Pens",
    "brand": "Kangaroo",
    "mrp": 447,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "pens",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "STA-1468",
    "name": "Classmate Pencils Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Pencils",
    "brand": "Classmate",
    "mrp": 78,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "pencils",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1469",
    "name": "Classmate Pencils Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Pencils",
    "brand": "Classmate",
    "mrp": 79,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "pencils",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1470",
    "name": "Cello Pencils Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Pencils",
    "brand": "Cello",
    "mrp": 80,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "pencils",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1471",
    "name": "Cello Pencils Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Pencils",
    "brand": "Cello",
    "mrp": 81,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "pencils",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1472",
    "name": "Reynolds Pencils Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Pencils",
    "brand": "Reynolds",
    "mrp": 82,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "pencils",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1473",
    "name": "Reynolds Pencils Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Pencils",
    "brand": "Reynolds",
    "mrp": 453,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "pencils",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "STA-1474",
    "name": "Apsara Pencils Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Pencils",
    "brand": "Apsara",
    "mrp": 84,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "pencils",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1475",
    "name": "Apsara Pencils Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Pencils",
    "brand": "Apsara",
    "mrp": 85,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "pencils",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1476",
    "name": "Nataraj Pencils Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Pencils",
    "brand": "Nataraj",
    "mrp": 86,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "pencils",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1477",
    "name": "Nataraj Pencils Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Pencils",
    "brand": "Nataraj",
    "mrp": 87,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "pencils",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1478",
    "name": "Scotch Pencils Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Pencils",
    "brand": "Scotch",
    "mrp": 88,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "pencils",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1479",
    "name": "Scotch Pencils Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Pencils",
    "brand": "Scotch",
    "mrp": 459,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "pencils",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "STA-1480",
    "name": "Fevicol Pencils Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Pencils",
    "brand": "Fevicol",
    "mrp": 90,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "pencils",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1481",
    "name": "Fevicol Pencils Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Pencils",
    "brand": "Fevicol",
    "mrp": 91,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "pencils",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1482",
    "name": "Camlin Pencils Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Pencils",
    "brand": "Camlin",
    "mrp": 92,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "pencils",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1483",
    "name": "Camlin Pencils Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Pencils",
    "brand": "Camlin",
    "mrp": 93,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "pencils",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1484",
    "name": "Kangaroo Pencils Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Pencils",
    "brand": "Kangaroo",
    "mrp": 94,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "pencils",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1485",
    "name": "Kangaroo Pencils Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Pencils",
    "brand": "Kangaroo",
    "mrp": 465,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "pencils",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "STA-1486",
    "name": "Classmate Adhesive Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Adhesive",
    "brand": "Classmate",
    "mrp": 96,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "adhesive",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1487",
    "name": "Classmate Adhesive Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Adhesive",
    "brand": "Classmate",
    "mrp": 97,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "adhesive",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1488",
    "name": "Cello Adhesive Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Adhesive",
    "brand": "Cello",
    "mrp": 98,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "adhesive",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1489",
    "name": "Cello Adhesive Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Adhesive",
    "brand": "Cello",
    "mrp": 99,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "adhesive",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1490",
    "name": "Reynolds Adhesive Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Adhesive",
    "brand": "Reynolds",
    "mrp": 100,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "adhesive",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1491",
    "name": "Reynolds Adhesive Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Adhesive",
    "brand": "Reynolds",
    "mrp": 471,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "adhesive",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "STA-1492",
    "name": "Apsara Adhesive Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Adhesive",
    "brand": "Apsara",
    "mrp": 102,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "adhesive",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1493",
    "name": "Apsara Adhesive Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Adhesive",
    "brand": "Apsara",
    "mrp": 103,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "adhesive",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1494",
    "name": "Nataraj Adhesive Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Adhesive",
    "brand": "Nataraj",
    "mrp": 104,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "adhesive",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1495",
    "name": "Nataraj Adhesive Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Adhesive",
    "brand": "Nataraj",
    "mrp": 105,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "adhesive",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1496",
    "name": "Scotch Adhesive Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Adhesive",
    "brand": "Scotch",
    "mrp": 106,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "adhesive",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1497",
    "name": "Scotch Adhesive Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Adhesive",
    "brand": "Scotch",
    "mrp": 477,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "adhesive",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "STA-1498",
    "name": "Fevicol Adhesive Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Adhesive",
    "brand": "Fevicol",
    "mrp": 108,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "adhesive",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1499",
    "name": "Fevicol Adhesive Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Adhesive",
    "brand": "Fevicol",
    "mrp": 109,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "adhesive",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1500",
    "name": "Camlin Adhesive Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Adhesive",
    "brand": "Camlin",
    "mrp": 110,
    "weight": "50",
    "unit": "g",
    "demandScore": 80,
    "tags": [
      "adhesive",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1501",
    "name": "Camlin Adhesive Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Adhesive",
    "brand": "Camlin",
    "mrp": 111,
    "weight": "200",
    "unit": "g",
    "demandScore": 81,
    "tags": [
      "adhesive",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1502",
    "name": "Kangaroo Adhesive Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Adhesive",
    "brand": "Kangaroo",
    "mrp": 112,
    "weight": "150",
    "unit": "g",
    "demandScore": 82,
    "tags": [
      "adhesive",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1503",
    "name": "Kangaroo Adhesive Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Adhesive",
    "brand": "Kangaroo",
    "mrp": 483,
    "weight": "400",
    "unit": "g",
    "demandScore": 83,
    "tags": [
      "adhesive",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "STA-1504",
    "name": "Classmate Erasers Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Erasers",
    "brand": "Classmate",
    "mrp": 114,
    "weight": "250",
    "unit": "g",
    "demandScore": 84,
    "tags": [
      "erasers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1505",
    "name": "Classmate Erasers Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Erasers",
    "brand": "Classmate",
    "mrp": 115,
    "weight": "100",
    "unit": "g",
    "demandScore": 85,
    "tags": [
      "erasers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1506",
    "name": "Cello Erasers Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Erasers",
    "brand": "Cello",
    "mrp": 116,
    "weight": "350",
    "unit": "g",
    "demandScore": 86,
    "tags": [
      "erasers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1507",
    "name": "Cello Erasers Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Erasers",
    "brand": "Cello",
    "mrp": 117,
    "weight": "300",
    "unit": "g",
    "demandScore": 87,
    "tags": [
      "erasers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1508",
    "name": "Reynolds Erasers Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Erasers",
    "brand": "Reynolds",
    "mrp": 118,
    "weight": "450",
    "unit": "g",
    "demandScore": 88,
    "tags": [
      "erasers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1509",
    "name": "Reynolds Erasers Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Erasers",
    "brand": "Reynolds",
    "mrp": 489,
    "weight": "500",
    "unit": "g",
    "demandScore": 89,
    "tags": [
      "erasers",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "STA-1510",
    "name": "Apsara Erasers Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Erasers",
    "brand": "Apsara",
    "mrp": 120,
    "weight": "50",
    "unit": "g",
    "demandScore": 90,
    "tags": [
      "erasers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1511",
    "name": "Apsara Erasers Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Erasers",
    "brand": "Apsara",
    "mrp": 121,
    "weight": "200",
    "unit": "g",
    "demandScore": 91,
    "tags": [
      "erasers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1512",
    "name": "Nataraj Erasers Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Erasers",
    "brand": "Nataraj",
    "mrp": 122,
    "weight": "150",
    "unit": "g",
    "demandScore": 92,
    "tags": [
      "erasers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1513",
    "name": "Nataraj Erasers Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Erasers",
    "brand": "Nataraj",
    "mrp": 123,
    "weight": "400",
    "unit": "g",
    "demandScore": 93,
    "tags": [
      "erasers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1514",
    "name": "Scotch Erasers Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Erasers",
    "brand": "Scotch",
    "mrp": 124,
    "weight": "250",
    "unit": "g",
    "demandScore": 94,
    "tags": [
      "erasers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1515",
    "name": "Scotch Erasers Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Erasers",
    "brand": "Scotch",
    "mrp": 495,
    "weight": "100",
    "unit": "g",
    "demandScore": 95,
    "tags": [
      "erasers",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "STA-1516",
    "name": "Fevicol Erasers Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Erasers",
    "brand": "Fevicol",
    "mrp": 126,
    "weight": "350",
    "unit": "g",
    "demandScore": 96,
    "tags": [
      "erasers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1517",
    "name": "Fevicol Erasers Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Erasers",
    "brand": "Fevicol",
    "mrp": 127,
    "weight": "300",
    "unit": "g",
    "demandScore": 97,
    "tags": [
      "erasers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1518",
    "name": "Camlin Erasers Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Erasers",
    "brand": "Camlin",
    "mrp": 128,
    "weight": "450",
    "unit": "g",
    "demandScore": 98,
    "tags": [
      "erasers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1519",
    "name": "Camlin Erasers Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Erasers",
    "brand": "Camlin",
    "mrp": 129,
    "weight": "500",
    "unit": "g",
    "demandScore": 99,
    "tags": [
      "erasers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1520",
    "name": "Kangaroo Erasers Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Erasers",
    "brand": "Kangaroo",
    "mrp": 130,
    "weight": "50",
    "unit": "g",
    "demandScore": 60,
    "tags": [
      "erasers",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1521",
    "name": "Kangaroo Erasers Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Erasers",
    "brand": "Kangaroo",
    "mrp": 121,
    "weight": "200",
    "unit": "g",
    "demandScore": 61,
    "tags": [
      "erasers",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "STA-1522",
    "name": "Classmate Office Supplies Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Office Supplies",
    "brand": "Classmate",
    "mrp": 132,
    "weight": "150",
    "unit": "g",
    "demandScore": 62,
    "tags": [
      "office-supplies",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1523",
    "name": "Classmate Office Supplies Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Office Supplies",
    "brand": "Classmate",
    "mrp": 133,
    "weight": "400",
    "unit": "g",
    "demandScore": 63,
    "tags": [
      "office-supplies",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1524",
    "name": "Cello Office Supplies Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Office Supplies",
    "brand": "Cello",
    "mrp": 134,
    "weight": "250",
    "unit": "g",
    "demandScore": 64,
    "tags": [
      "office-supplies",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1525",
    "name": "Cello Office Supplies Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Office Supplies",
    "brand": "Cello",
    "mrp": 135,
    "weight": "100",
    "unit": "g",
    "demandScore": 65,
    "tags": [
      "office-supplies",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1526",
    "name": "Reynolds Office Supplies Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Office Supplies",
    "brand": "Reynolds",
    "mrp": 136,
    "weight": "350",
    "unit": "g",
    "demandScore": 66,
    "tags": [
      "office-supplies",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1527",
    "name": "Reynolds Office Supplies Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Office Supplies",
    "brand": "Reynolds",
    "mrp": 127,
    "weight": "300",
    "unit": "g",
    "demandScore": 67,
    "tags": [
      "office-supplies",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "STA-1528",
    "name": "Apsara Office Supplies Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Office Supplies",
    "brand": "Apsara",
    "mrp": 138,
    "weight": "450",
    "unit": "g",
    "demandScore": 68,
    "tags": [
      "office-supplies",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1529",
    "name": "Apsara Office Supplies Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Office Supplies",
    "brand": "Apsara",
    "mrp": 139,
    "weight": "500",
    "unit": "g",
    "demandScore": 69,
    "tags": [
      "office-supplies",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1530",
    "name": "Nataraj Office Supplies Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Office Supplies",
    "brand": "Nataraj",
    "mrp": 140,
    "weight": "50",
    "unit": "g",
    "demandScore": 70,
    "tags": [
      "office-supplies",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1531",
    "name": "Nataraj Office Supplies Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Office Supplies",
    "brand": "Nataraj",
    "mrp": 141,
    "weight": "200",
    "unit": "g",
    "demandScore": 71,
    "tags": [
      "office-supplies",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1532",
    "name": "Scotch Office Supplies Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Office Supplies",
    "brand": "Scotch",
    "mrp": 142,
    "weight": "150",
    "unit": "g",
    "demandScore": 72,
    "tags": [
      "office-supplies",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1533",
    "name": "Scotch Office Supplies Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Office Supplies",
    "brand": "Scotch",
    "mrp": 133,
    "weight": "400",
    "unit": "g",
    "demandScore": 73,
    "tags": [
      "office-supplies",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  },
  {
    "id": "STA-1534",
    "name": "Fevicol Office Supplies Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Office Supplies",
    "brand": "Fevicol",
    "mrp": 144,
    "weight": "250",
    "unit": "g",
    "demandScore": 74,
    "tags": [
      "office-supplies",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1535",
    "name": "Fevicol Office Supplies Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Office Supplies",
    "brand": "Fevicol",
    "mrp": 145,
    "weight": "100",
    "unit": "g",
    "demandScore": 75,
    "tags": [
      "office-supplies",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1536",
    "name": "Camlin Office Supplies Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Office Supplies",
    "brand": "Camlin",
    "mrp": 146,
    "weight": "350",
    "unit": "g",
    "demandScore": 76,
    "tags": [
      "office-supplies",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1537",
    "name": "Camlin Office Supplies Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Office Supplies",
    "brand": "Camlin",
    "mrp": 147,
    "weight": "300",
    "unit": "g",
    "demandScore": 77,
    "tags": [
      "office-supplies",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1538",
    "name": "Kangaroo Office Supplies Pack",
    "category": "Stationery & Essentials",
    "subCategory": "Office Supplies",
    "brand": "Kangaroo",
    "mrp": 148,
    "weight": "450",
    "unit": "g",
    "demandScore": 78,
    "tags": [
      "office-supplies",
      "affordable",
      "student-friendly"
    ],
    "targetShopSize": [
      "small",
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": false
  },
  {
    "id": "STA-1539",
    "name": "Kangaroo Office Supplies Special Edition",
    "category": "Stationery & Essentials",
    "subCategory": "Office Supplies",
    "brand": "Kangaroo",
    "mrp": 139,
    "weight": "500",
    "unit": "g",
    "demandScore": 79,
    "tags": [
      "office-supplies",
      "premium",
      "student-friendly"
    ],
    "targetShopSize": [
      "medium",
      "large"
    ],
    "suitableAreaTypes": [
      "residential",
      "commercial",
      "mixed",
      "industrial"
    ],
    "studentPopular": true,
    "premiumTier": true
  }
];
