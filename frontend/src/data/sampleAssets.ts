import type { Asset, AssetCategory } from "../types/asset";

const createdAt = "2026-08-16T12:00:00.000Z";

type SeedAsset = {
  name: string;
  locationId: string;
  building: string;
  category?: AssetCategory;
};

const seedAssets: SeedAsset[] = [
  {
    name: "Adoration AC",
    locationId: "loc-adoration-chapel",
    building: "Adoration Chapel",
    category: "HVAC",
  },

  {
    name: "Choir Loft Mini-Split #1",
    locationId: "loc-church",
    building: "Church",
    category: "HVAC",
  },
  {
    name: "Choir loft Mini-Split #2",
    locationId: "loc-church",
    building: "Church",
    category: "HVAC",
  },

  {
    name: "Chotin water heater",
    locationId: "loc-chotin-center",
    building: "Chotin Center",
    category: "Plumbing",
  },

  {
    name: "Church furnace #1",
    locationId: "loc-church",
    building: "Church",
    category: "HVAC",
  },
  {
    name: "Church furnace #2",
    locationId: "loc-church",
    building: "Church",
    category: "HVAC",
  },

  {
    name: "Church heater #1",
    locationId: "loc-church",
    building: "Church",
    category: "HVAC",
  },
  {
    name: "Church heater #2",
    locationId: "loc-church",
    building: "Church",
    category: "HVAC",
  },

  {
    name: "Condenser Unit #4 Northside Sacristy",
    locationId: "loc-church",
    building: "Church",
    category: "HVAC",
  },
  {
    name: "Condenser Unit #5 Southside Sacristy",
    locationId: "loc-church",
    building: "Church",
    category: "HVAC",
  },

  {
    name: "Elkay fill station",
    locationId: "loc-general",
    building: "General",
    category: "Plumbing",
  },

  {
    name: "FH Condenser",
    locationId: "loc-church",
    building: "Church",
    category: "HVAC",
  },

  {
    name: "FH Mini-split 1",
    locationId: "loc-field-house",
    building: "Field house",
    category: "HVAC",
  },
  {
    name: "FH Mini-split 2",
    locationId: "loc-field-house",
    building: "Field house",
    category: "HVAC",
  },
  {
    name: "FH Mini-split 3",
    locationId: "loc-field-house",
    building: "Field house",
    category: "HVAC",
  },

  {
    name: "GFU 5",
    locationId: "loc-chotin-center",
    building: "Chotin Center",
    category: "HVAC",
  },
  {
    name: "GFU 6",
    locationId: "loc-chotin-center",
    building: "Chotin Center",
    category: "HVAC",
  },

  {
    name: "Gym HP-1/1",
    locationId: "loc-chotin-center",
    building: "Chotin Center",
    category: "HVAC",
  },
  {
    name: "Gym HP-1/2",
    locationId: "loc-chotin-center",
    building: "Chotin Center",
    category: "HVAC",
  },
  {
    name: "Gym HP-1/3",
    locationId: "loc-chotin-center",
    building: "Chotin Center",
    category: "HVAC",
  },

  {
    name: "Gym HP-2/1",
    locationId: "loc-chotin-center",
    building: "Chotin Center",
    category: "HVAC",
  },
  {
    name: "Gym HP-2/2",
    locationId: "loc-chotin-center",
    building: "Chotin Center",
    category: "HVAC",
  },
  {
    name: "Gym HP-2/3",
    locationId: "loc-chotin-center",
    building: "Chotin Center",
    category: "HVAC",
  },
  {
    name: "Gym HP-2/4",
    locationId: "loc-chotin-center",
    building: "Chotin Center",
    category: "HVAC",
  },

  {
    name: "Gym Library AC Unit",
    locationId: "loc-chotin-center",
    building: "Chotin Center",
    category: "HVAC",
  },

  {
    name: "Gym OAHU-1",
    locationId: "loc-chotin-center",
    building: "Chotin Center",
    category: "HVAC",
  },
  {
    name: "Gym OAHU-2",
    locationId: "loc-chotin-center",
    building: "Chotin Center",
    category: "HVAC",
  },

  {
    name: "Heat Pump #1",
    locationId: "loc-general",
    building: "General",
    category: "HVAC",
  },

  {
    name: "HFH unit #1",
    locationId: "loc-hfh",
    building: "HFH",
    category: "HVAC",
  },
  {
    name: "HFH Unit #1 condenser",
    locationId: "loc-hfh",
    building: "HFH",
    category: "HVAC",
  },
  {
    name: "HFH Unit #2",
    locationId: "loc-hfh",
    building: "HFH",
    category: "HVAC",
  },
  {
    name: "HFH Unit #2 condenser",
    locationId: "loc-hfh",
    building: "HFH",
    category: "HVAC",
  },

  /*
   * MaintainX screenshots appear to contain another record
   * with nearly the same name. We are preserving it rather
   * than silently deleting a potential real asset.
   */
  {
    name: "HFH Unit #2 Condenser",
    locationId: "loc-hfh",
    building: "HFH",
    category: "HVAC",
  },

  {
    name: "HFH Unit 3",
    locationId: "loc-hfh",
    building: "HFH",
    category: "HVAC",
  },

  {
    name: "HFH unit A",
    locationId: "loc-hfh",
    building: "HFH",
    category: "HVAC",
  },

  {
    name: "HFH Unit A and B condensers",
    locationId: "loc-hfh",
    building: "HFH",
    category: "HVAC",
  },

  {
    name: "HFH Unit B",
    locationId: "loc-hfh",
    building: "HFH",
    category: "HVAC",
  },

  {
    name: "HPAC 3R",
    locationId: "loc-plc",
    building: "PLC",
    category: "HVAC",
  },
  {
    name: "HPAC 4R",
    locationId: "loc-plc",
    building: "PLC",
    category: "HVAC",
  },
  {
    name: "HPAC 5",
    locationId: "loc-plc",
    building: "PLC",
    category: "HVAC",
  },
  {
    name: "HPAC 6",
    locationId: "loc-plc",
    building: "PLC",
    category: "HVAC",
  },

  {
    name: "HPAC pre-k 1",
    locationId: "loc-pre-k-building",
    building: "Pre-k building",
    category: "HVAC",
  },

  {
    name: "MS Mini-split #1",
    locationId: "loc-middle-school-portables",
    building: "Middle School portables",
    category: "HVAC",
  },
  {
    name: "MS Mini-split #2",
    locationId: "loc-middle-school-portables",
    building: "Middle School portables",
    category: "HVAC",
  },

  {
    name: "Northside Sacristy Unit #4",
    locationId: "loc-church",
    building: "Church",
    category: "HVAC",
  },

  {
    name: "Northside Unit #2",
    locationId: "loc-church",
    building: "Church",
    category: "HVAC",
  },

  {
    name: "Northside Work Sacristy Heater",
    locationId: "loc-church",
    building: "Church",
    category: "HVAC",
  },

  {
    name: "PLC heater unit #7",
    locationId: "loc-plc",
    building: "PLC",
    category: "HVAC",
  },
  {
    name: "PLC unit #8",
    locationId: "loc-plc",
    building: "PLC",
    category: "HVAC",
  },
  {
    name: "PLC unit #9",
    locationId: "loc-plc",
    building: "PLC",
    category: "HVAC",
  },

  {
    name: "Southside Sacristy unit #3",
    locationId: "loc-church",
    building: "Church",
    category: "HVAC",
  },
  {
    name: "Southside Unit #1",
    locationId: "loc-church",
    building: "Church",
    category: "HVAC",
  },

  {
    name: "Strader Mini split #1",
    locationId: "loc-strader-building",
    building: "Strader building",
    category: "HVAC",
  },
  {
    name: "Strader Mini split #2",
    locationId: "loc-strader-building",
    building: "Strader building",
    category: "HVAC",
  },
  {
    name: "Strader Mini split #3",
    locationId: "loc-strader-building",
    building: "Strader building",
    category: "HVAC",
  },
  {
    name: "Strader Mini split #4",
    locationId: "loc-strader-building",
    building: "Strader building",
    category: "HVAC",
  },
  {
    name: "Strader Mini split #5",
    locationId: "loc-strader-building",
    building: "Strader building",
    category: "HVAC",
  },
  {
    name: "Strader Mini split #6",
    locationId: "loc-strader-building",
    building: "Strader building",
    category: "HVAC",
  },
  {
    name: "Strader Mini split #7",
    locationId: "loc-strader-building",
    building: "Strader building",
    category: "HVAC",
  },
  {
    name: "Strader Mini Split #8",
    locationId: "loc-strader-building",
    building: "Strader building",
    category: "HVAC",
  },
  {
    name: "Strader Mini split #9",
    locationId: "loc-strader-building",
    building: "Strader building",
    category: "HVAC",
  },

  {
    name: "Unit 4 Office heater",
    locationId: "loc-chotin-center",
    building: "Chotin Center",
    category: "HVAC",
  },

  {
    name: "Water main/meter field house",
    locationId: "loc-field-house",
    building: "Field house",
    category: "Plumbing",
  },
];

export const sampleAssets: Asset[] = seedAssets.map((asset, index) => ({
  id: `oll-asset-${String(index + 1).padStart(3, "0")}`,

  assetTag: `SF-${String(index + 1).padStart(4, "0")}`,

  name: asset.name,

  category: asset.category ?? "Other",

  locationId: asset.locationId,

  campus: "Our Lady of the Lake",

  building: asset.building,

  status: "Operational",

  condition: "Good",

  createdAt,
}));
