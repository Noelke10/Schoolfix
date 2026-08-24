import type { FacilityLocation } from "../types/location";

const createdAt = "2026-08-16T12:00:00.000Z";

export const sampleLocations: FacilityLocation[] = [
  {
    id: "oll-main-campus",
    name: "Our Lady of the Lake",
    type: "Campus",
    isActive: true,
    createdAt,
  },

  {
    id: "loc-adoration-chapel",
    name: "Adoration Chapel",
    type: "Building",
    parentId: "oll-main-campus",
    isActive: true,
    createdAt,
  },

  {
    id: "loc-buggy-house",
    name: "Buggy house",
    type: "Building",
    parentId: "oll-main-campus",
    isActive: true,
    createdAt,
  },

  {
    id: "loc-cafeteria",
    name: "Cafeteria",
    type: "Building",
    parentId: "oll-main-campus",
    isActive: true,
    createdAt,
  },

  {
    id: "loc-chotin-center",
    name: "Chotin Center",
    type: "Building",
    parentId: "oll-main-campus",
    isActive: true,
    createdAt,
  },

  {
    id: "loc-church",
    name: "Church",
    type: "Building",
    parentId: "oll-main-campus",
    isActive: true,
    createdAt,
  },

  {
    id: "loc-field-house",
    name: "Field house",
    type: "Building",
    parentId: "oll-main-campus",
    isActive: true,
    createdAt,
  },

  {
    id: "loc-froggy-house",
    name: "Froggy house",
    type: "Building",
    parentId: "oll-main-campus",
    isActive: true,
    createdAt,
  },

  {
    id: "loc-general",
    name: "General",
    type: "Building",
    parentId: "oll-main-campus",
    isActive: true,
    createdAt,
  },

  {
    id: "loc-hfh",
    name: "HFH",
    type: "Building",
    parentId: "oll-main-campus",
    isActive: true,
    createdAt,
  },

  {
    id: "loc-maison-lafitte-402",
    name: "Maison Lafitte 402",
    type: "Building",
    parentId: "oll-main-campus",
    isActive: true,
    createdAt,
  },

  {
    id: "loc-middle-school-portables",
    name: "Middle School portables",
    type: "Building",
    parentId: "oll-main-campus",
    isActive: true,
    createdAt,
  },

  {
    id: "loc-plc",
    name: "PLC",
    type: "Building",
    parentId: "oll-main-campus",
    isActive: true,
    createdAt,
  },

  {
    id: "loc-portables",
    name: "Portables",
    type: "Building",
    parentId: "oll-main-campus",
    isActive: true,
    createdAt,
  },

  {
    id: "loc-pre-k-building",
    name: "Pre-k building",
    type: "Building",
    parentId: "oll-main-campus",
    isActive: true,
    createdAt,
  },

  {
    id: "loc-rectory",
    name: "Rectory",
    type: "Building",
    parentId: "oll-main-campus",
    isActive: true,
    createdAt,
  },

  {
    id: "loc-school-office",
    name: "School office",
    type: "Building",
    parentId: "oll-main-campus",
    isActive: true,
    createdAt,
  },

  {
    id: "loc-strader-building",
    name: "Strader building",
    type: "Building",
    parentId: "oll-main-campus",
    isActive: true,
    createdAt,
  },
];
