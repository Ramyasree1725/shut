/* ==========================================================================
   Inventory Purchase Orders Dataset (500 orders)
   ========================================================================== */
(function (global) {
  'use strict';
  const Nexus = (global.Nexus = global.Nexus || {});
  Nexus.Data = Nexus.Data || {};
  Nexus.Data.purchaseOrders = [
    {
      id: "PO-2026-4001",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 40,
      total: 105000,
      eta: "2026-12-02",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4002",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 9,
      total: 54000,
      eta: "2026-12-03",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4003",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 25,
      total: 180000,
      eta: "2026-12-04",
      status: "Delivered"
    },
    {
      id: "PO-2026-4004",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 13,
      total: 206000,
      eta: "2026-12-05",
      status: "In Transit"
    },
    {
      id: "PO-2026-4005",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 35,
      total: 219000,
      eta: "2026-12-06",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4006",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 30,
      total: 78000,
      eta: "2026-12-07",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4007",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 14,
      total: 257000,
      eta: "2026-12-08",
      status: "Delivered"
    },
    {
      id: "PO-2026-4008",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 26,
      total: 95000,
      eta: "2026-12-09",
      status: "In Transit"
    },
    {
      id: "PO-2026-4009",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 45,
      total: 139000,
      eta: "2026-12-10",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4010",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 16,
      total: 203000,
      eta: "2026-12-11",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4011",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 37,
      total: 278000,
      eta: "2026-12-12",
      status: "Delivered"
    },
    {
      id: "PO-2026-4012",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 15,
      total: 55000,
      eta: "2026-12-13",
      status: "In Transit"
    },
    {
      id: "PO-2026-4013",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 19,
      total: 163000,
      eta: "2026-12-14",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4014",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 41,
      total: 17000,
      eta: "2026-12-15",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4015",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 46,
      total: 183000,
      eta: "2026-12-16",
      status: "Delivered"
    },
    {
      id: "PO-2026-4016",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 35,
      total: 174000,
      eta: "2026-12-17",
      status: "In Transit"
    },
    {
      id: "PO-2026-4017",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 21,
      total: 219000,
      eta: "2026-12-18",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4018",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 23,
      total: 60000,
      eta: "2026-12-19",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4019",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 44,
      total: 94000,
      eta: "2026-12-20",
      status: "Delivered"
    },
    {
      id: "PO-2026-4020",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 34,
      total: 246000,
      eta: "2026-12-21",
      status: "In Transit"
    },
    {
      id: "PO-2026-4021",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 15,
      total: 161000,
      eta: "2026-12-22",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4022",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 35,
      total: 187000,
      eta: "2026-12-23",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4023",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 9,
      total: 168000,
      eta: "2026-12-24",
      status: "Delivered"
    },
    {
      id: "PO-2026-4024",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 26,
      total: 62000,
      eta: "2026-12-25",
      status: "In Transit"
    },
    {
      id: "PO-2026-4025",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 45,
      total: 249000,
      eta: "2026-12-26",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4026",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 5,
      total: 122000,
      eta: "2026-12-27",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4027",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 5,
      total: 187000,
      eta: "2026-12-28",
      status: "Delivered"
    },
    {
      id: "PO-2026-4028",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 12,
      total: 189000,
      eta: "2026-12-01",
      status: "In Transit"
    },
    {
      id: "PO-2026-4029",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 8,
      total: 31000,
      eta: "2026-12-02",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4030",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 28,
      total: 212000,
      eta: "2026-12-03",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4031",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 19,
      total: 209000,
      eta: "2026-12-04",
      status: "Delivered"
    },
    {
      id: "PO-2026-4032",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 43,
      total: 109000,
      eta: "2026-12-05",
      status: "In Transit"
    },
    {
      id: "PO-2026-4033",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 28,
      total: 93000,
      eta: "2026-12-06",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4034",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 48,
      total: 96000,
      eta: "2026-12-07",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4035",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 20,
      total: 182000,
      eta: "2026-12-08",
      status: "Delivered"
    },
    {
      id: "PO-2026-4036",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 24,
      total: 205000,
      eta: "2026-12-09",
      status: "In Transit"
    },
    {
      id: "PO-2026-4037",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 38,
      total: 192000,
      eta: "2026-12-10",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4038",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 8,
      total: 142000,
      eta: "2026-12-11",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4039",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 4,
      total: 88000,
      eta: "2026-12-12",
      status: "Delivered"
    },
    {
      id: "PO-2026-4040",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 22,
      total: 21000,
      eta: "2026-12-13",
      status: "In Transit"
    },
    {
      id: "PO-2026-4041",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 23,
      total: 167000,
      eta: "2026-12-14",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4042",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 44,
      total: 155000,
      eta: "2026-12-15",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4043",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 20,
      total: 200000,
      eta: "2026-12-16",
      status: "Delivered"
    },
    {
      id: "PO-2026-4044",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 10,
      total: 30000,
      eta: "2026-12-17",
      status: "In Transit"
    },
    {
      id: "PO-2026-4045",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 27,
      total: 8000,
      eta: "2026-12-18",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4046",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 19,
      total: 71000,
      eta: "2026-12-19",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4047",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 27,
      total: 97000,
      eta: "2026-12-20",
      status: "Delivered"
    },
    {
      id: "PO-2026-4048",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 43,
      total: 154000,
      eta: "2026-12-21",
      status: "In Transit"
    },
    {
      id: "PO-2026-4049",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 29,
      total: 34000,
      eta: "2026-12-22",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4050",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 26,
      total: 43000,
      eta: "2026-12-23",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4051",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 34,
      total: 59000,
      eta: "2026-12-24",
      status: "Delivered"
    },
    {
      id: "PO-2026-4052",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 14,
      total: 207000,
      eta: "2026-12-25",
      status: "In Transit"
    },
    {
      id: "PO-2026-4053",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 39,
      total: 252000,
      eta: "2026-12-26",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4054",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 12,
      total: 213000,
      eta: "2026-12-27",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4055",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 31,
      total: 145000,
      eta: "2026-12-28",
      status: "Delivered"
    },
    {
      id: "PO-2026-4056",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 7,
      total: 280000,
      eta: "2026-12-01",
      status: "In Transit"
    },
    {
      id: "PO-2026-4057",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 14,
      total: 127000,
      eta: "2026-12-02",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4058",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 37,
      total: 191000,
      eta: "2026-12-03",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4059",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 45,
      total: 240000,
      eta: "2026-12-04",
      status: "Delivered"
    },
    {
      id: "PO-2026-4060",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 42,
      total: 72000,
      eta: "2026-12-05",
      status: "In Transit"
    },
    {
      id: "PO-2026-4061",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 31,
      total: 50000,
      eta: "2026-12-06",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4062",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 34,
      total: 167000,
      eta: "2026-12-07",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4063",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 39,
      total: 85000,
      eta: "2026-12-08",
      status: "Delivered"
    },
    {
      id: "PO-2026-4064",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 18,
      total: 45000,
      eta: "2026-12-09",
      status: "In Transit"
    },
    {
      id: "PO-2026-4065",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 9,
      total: 266000,
      eta: "2026-12-10",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4066",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 20,
      total: 262000,
      eta: "2026-12-11",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4067",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 23,
      total: 62000,
      eta: "2026-12-12",
      status: "Delivered"
    },
    {
      id: "PO-2026-4068",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 19,
      total: 72000,
      eta: "2026-12-13",
      status: "In Transit"
    },
    {
      id: "PO-2026-4069",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 27,
      total: 100000,
      eta: "2026-12-14",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4070",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 43,
      total: 222000,
      eta: "2026-12-15",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4071",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 19,
      total: 91000,
      eta: "2026-12-16",
      status: "Delivered"
    },
    {
      id: "PO-2026-4072",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 35,
      total: 221000,
      eta: "2026-12-17",
      status: "In Transit"
    },
    {
      id: "PO-2026-4073",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 23,
      total: 215000,
      eta: "2026-12-18",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4074",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 4,
      total: 215000,
      eta: "2026-12-19",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4075",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 23,
      total: 233000,
      eta: "2026-12-20",
      status: "Delivered"
    },
    {
      id: "PO-2026-4076",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 6,
      total: 28000,
      eta: "2026-12-21",
      status: "In Transit"
    },
    {
      id: "PO-2026-4077",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 21,
      total: 86000,
      eta: "2026-12-22",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4078",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 28,
      total: 256000,
      eta: "2026-12-23",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4079",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 4,
      total: 12000,
      eta: "2026-12-24",
      status: "Delivered"
    },
    {
      id: "PO-2026-4080",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 12,
      total: 277000,
      eta: "2026-12-25",
      status: "In Transit"
    },
    {
      id: "PO-2026-4081",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 32,
      total: 117000,
      eta: "2026-12-26",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4082",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 4,
      total: 280000,
      eta: "2026-12-27",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4083",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 8,
      total: 195000,
      eta: "2026-12-28",
      status: "Delivered"
    },
    {
      id: "PO-2026-4084",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 9,
      total: 61000,
      eta: "2026-12-01",
      status: "In Transit"
    },
    {
      id: "PO-2026-4085",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 39,
      total: 44000,
      eta: "2026-12-02",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4086",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 18,
      total: 243000,
      eta: "2026-12-03",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4087",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 23,
      total: 131000,
      eta: "2026-12-04",
      status: "Delivered"
    },
    {
      id: "PO-2026-4088",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 17,
      total: 31000,
      eta: "2026-12-05",
      status: "In Transit"
    },
    {
      id: "PO-2026-4089",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 41,
      total: 182000,
      eta: "2026-12-06",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4090",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 26,
      total: 53000,
      eta: "2026-12-07",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4091",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 13,
      total: 33000,
      eta: "2026-12-08",
      status: "Delivered"
    },
    {
      id: "PO-2026-4092",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 46,
      total: 160000,
      eta: "2026-12-09",
      status: "In Transit"
    },
    {
      id: "PO-2026-4093",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 7,
      total: 156000,
      eta: "2026-12-10",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4094",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 37,
      total: 131000,
      eta: "2026-12-11",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4095",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 14,
      total: 34000,
      eta: "2026-12-12",
      status: "Delivered"
    },
    {
      id: "PO-2026-4096",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 5,
      total: 25000,
      eta: "2026-12-13",
      status: "In Transit"
    },
    {
      id: "PO-2026-4097",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 8,
      total: 271000,
      eta: "2026-12-14",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4098",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 12,
      total: 63000,
      eta: "2026-12-15",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4099",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 31,
      total: 92000,
      eta: "2026-12-16",
      status: "Delivered"
    },
    {
      id: "PO-2026-4100",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 10,
      total: 45000,
      eta: "2026-12-17",
      status: "In Transit"
    },
    {
      id: "PO-2026-4101",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 46,
      total: 135000,
      eta: "2026-12-18",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4102",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 4,
      total: 135000,
      eta: "2026-12-19",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4103",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 46,
      total: 243000,
      eta: "2026-12-20",
      status: "Delivered"
    },
    {
      id: "PO-2026-4104",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 20,
      total: 179000,
      eta: "2026-12-21",
      status: "In Transit"
    },
    {
      id: "PO-2026-4105",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 29,
      total: 271000,
      eta: "2026-12-22",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4106",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 30,
      total: 36000,
      eta: "2026-12-23",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4107",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 26,
      total: 93000,
      eta: "2026-12-24",
      status: "Delivered"
    },
    {
      id: "PO-2026-4108",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 7,
      total: 176000,
      eta: "2026-12-25",
      status: "In Transit"
    },
    {
      id: "PO-2026-4109",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 8,
      total: 233000,
      eta: "2026-12-26",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4110",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 36,
      total: 258000,
      eta: "2026-12-27",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4111",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 28,
      total: 28000,
      eta: "2026-12-28",
      status: "Delivered"
    },
    {
      id: "PO-2026-4112",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 30,
      total: 127000,
      eta: "2026-12-01",
      status: "In Transit"
    },
    {
      id: "PO-2026-4113",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 27,
      total: 255000,
      eta: "2026-12-02",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4114",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 44,
      total: 140000,
      eta: "2026-12-03",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4115",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 41,
      total: 19000,
      eta: "2026-12-04",
      status: "Delivered"
    },
    {
      id: "PO-2026-4116",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 15,
      total: 192000,
      eta: "2026-12-05",
      status: "In Transit"
    },
    {
      id: "PO-2026-4117",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 19,
      total: 231000,
      eta: "2026-12-06",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4118",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 26,
      total: 121000,
      eta: "2026-12-07",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4119",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 41,
      total: 238000,
      eta: "2026-12-08",
      status: "Delivered"
    },
    {
      id: "PO-2026-4120",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 22,
      total: 183000,
      eta: "2026-12-09",
      status: "In Transit"
    },
    {
      id: "PO-2026-4121",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 21,
      total: 30000,
      eta: "2026-12-10",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4122",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 34,
      total: 65000,
      eta: "2026-12-11",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4123",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 26,
      total: 41000,
      eta: "2026-12-12",
      status: "Delivered"
    },
    {
      id: "PO-2026-4124",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 13,
      total: 119000,
      eta: "2026-12-13",
      status: "In Transit"
    },
    {
      id: "PO-2026-4125",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 18,
      total: 49000,
      eta: "2026-12-14",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4126",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 10,
      total: 276000,
      eta: "2026-12-15",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4127",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 43,
      total: 24000,
      eta: "2026-12-16",
      status: "Delivered"
    },
    {
      id: "PO-2026-4128",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 12,
      total: 235000,
      eta: "2026-12-17",
      status: "In Transit"
    },
    {
      id: "PO-2026-4129",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 19,
      total: 10000,
      eta: "2026-12-18",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4130",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 26,
      total: 75000,
      eta: "2026-12-19",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4131",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 27,
      total: 227000,
      eta: "2026-12-20",
      status: "Delivered"
    },
    {
      id: "PO-2026-4132",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 34,
      total: 60000,
      eta: "2026-12-21",
      status: "In Transit"
    },
    {
      id: "PO-2026-4133",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 21,
      total: 163000,
      eta: "2026-12-22",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4134",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 14,
      total: 130000,
      eta: "2026-12-23",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4135",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 17,
      total: 225000,
      eta: "2026-12-24",
      status: "Delivered"
    },
    {
      id: "PO-2026-4136",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 7,
      total: 151000,
      eta: "2026-12-25",
      status: "In Transit"
    },
    {
      id: "PO-2026-4137",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 39,
      total: 176000,
      eta: "2026-12-26",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4138",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 29,
      total: 105000,
      eta: "2026-12-27",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4139",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 10,
      total: 24000,
      eta: "2026-12-28",
      status: "Delivered"
    },
    {
      id: "PO-2026-4140",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 32,
      total: 24000,
      eta: "2026-12-01",
      status: "In Transit"
    },
    {
      id: "PO-2026-4141",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 22,
      total: 34000,
      eta: "2026-12-02",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4142",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 10,
      total: 164000,
      eta: "2026-12-03",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4143",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 5,
      total: 113000,
      eta: "2026-12-04",
      status: "Delivered"
    },
    {
      id: "PO-2026-4144",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 27,
      total: 11000,
      eta: "2026-12-05",
      status: "In Transit"
    },
    {
      id: "PO-2026-4145",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 34,
      total: 221000,
      eta: "2026-12-06",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4146",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 41,
      total: 155000,
      eta: "2026-12-07",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4147",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 24,
      total: 68000,
      eta: "2026-12-08",
      status: "Delivered"
    },
    {
      id: "PO-2026-4148",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 27,
      total: 181000,
      eta: "2026-12-09",
      status: "In Transit"
    },
    {
      id: "PO-2026-4149",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 33,
      total: 125000,
      eta: "2026-12-10",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4150",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 22,
      total: 112000,
      eta: "2026-12-11",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4151",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 27,
      total: 100000,
      eta: "2026-12-12",
      status: "Delivered"
    },
    {
      id: "PO-2026-4152",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 38,
      total: 19000,
      eta: "2026-12-13",
      status: "In Transit"
    },
    {
      id: "PO-2026-4153",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 33,
      total: 178000,
      eta: "2026-12-14",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4154",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 17,
      total: 121000,
      eta: "2026-12-15",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4155",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 25,
      total: 135000,
      eta: "2026-12-16",
      status: "Delivered"
    },
    {
      id: "PO-2026-4156",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 22,
      total: 144000,
      eta: "2026-12-17",
      status: "In Transit"
    },
    {
      id: "PO-2026-4157",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 45,
      total: 130000,
      eta: "2026-12-18",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4158",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 20,
      total: 260000,
      eta: "2026-12-19",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4159",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 17,
      total: 146000,
      eta: "2026-12-20",
      status: "Delivered"
    },
    {
      id: "PO-2026-4160",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 43,
      total: 47000,
      eta: "2026-12-21",
      status: "In Transit"
    },
    {
      id: "PO-2026-4161",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 30,
      total: 280000,
      eta: "2026-12-22",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4162",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 42,
      total: 17000,
      eta: "2026-12-23",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4163",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 36,
      total: 103000,
      eta: "2026-12-24",
      status: "Delivered"
    },
    {
      id: "PO-2026-4164",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 23,
      total: 112000,
      eta: "2026-12-25",
      status: "In Transit"
    },
    {
      id: "PO-2026-4165",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 37,
      total: 163000,
      eta: "2026-12-26",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4166",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 19,
      total: 71000,
      eta: "2026-12-27",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4167",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 31,
      total: 214000,
      eta: "2026-12-28",
      status: "Delivered"
    },
    {
      id: "PO-2026-4168",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 42,
      total: 215000,
      eta: "2026-12-01",
      status: "In Transit"
    },
    {
      id: "PO-2026-4169",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 4,
      total: 13000,
      eta: "2026-12-02",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4170",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 31,
      total: 190000,
      eta: "2026-12-03",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4171",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 43,
      total: 37000,
      eta: "2026-12-04",
      status: "Delivered"
    },
    {
      id: "PO-2026-4172",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 30,
      total: 146000,
      eta: "2026-12-05",
      status: "In Transit"
    },
    {
      id: "PO-2026-4173",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 30,
      total: 70000,
      eta: "2026-12-06",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4174",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 18,
      total: 21000,
      eta: "2026-12-07",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4175",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 27,
      total: 42000,
      eta: "2026-12-08",
      status: "Delivered"
    },
    {
      id: "PO-2026-4176",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 18,
      total: 99000,
      eta: "2026-12-09",
      status: "In Transit"
    },
    {
      id: "PO-2026-4177",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 40,
      total: 210000,
      eta: "2026-12-10",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4178",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 31,
      total: 64000,
      eta: "2026-12-11",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4179",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 25,
      total: 166000,
      eta: "2026-12-12",
      status: "Delivered"
    },
    {
      id: "PO-2026-4180",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 25,
      total: 268000,
      eta: "2026-12-13",
      status: "In Transit"
    },
    {
      id: "PO-2026-4181",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 6,
      total: 207000,
      eta: "2026-12-14",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4182",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 46,
      total: 265000,
      eta: "2026-12-15",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4183",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 6,
      total: 168000,
      eta: "2026-12-16",
      status: "Delivered"
    },
    {
      id: "PO-2026-4184",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 35,
      total: 236000,
      eta: "2026-12-17",
      status: "In Transit"
    },
    {
      id: "PO-2026-4185",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 45,
      total: 225000,
      eta: "2026-12-18",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4186",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 20,
      total: 258000,
      eta: "2026-12-19",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4187",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 14,
      total: 148000,
      eta: "2026-12-20",
      status: "Delivered"
    },
    {
      id: "PO-2026-4188",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 44,
      total: 158000,
      eta: "2026-12-21",
      status: "In Transit"
    },
    {
      id: "PO-2026-4189",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 46,
      total: 59000,
      eta: "2026-12-22",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4190",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 21,
      total: 194000,
      eta: "2026-12-23",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4191",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 28,
      total: 58000,
      eta: "2026-12-24",
      status: "Delivered"
    },
    {
      id: "PO-2026-4192",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 40,
      total: 17000,
      eta: "2026-12-25",
      status: "In Transit"
    },
    {
      id: "PO-2026-4193",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 41,
      total: 171000,
      eta: "2026-12-26",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4194",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 28,
      total: 199000,
      eta: "2026-12-27",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4195",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 41,
      total: 35000,
      eta: "2026-12-28",
      status: "Delivered"
    },
    {
      id: "PO-2026-4196",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 20,
      total: 28000,
      eta: "2026-12-01",
      status: "In Transit"
    },
    {
      id: "PO-2026-4197",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 13,
      total: 91000,
      eta: "2026-12-02",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4198",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 4,
      total: 32000,
      eta: "2026-12-03",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4199",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 37,
      total: 102000,
      eta: "2026-12-04",
      status: "Delivered"
    },
    {
      id: "PO-2026-4200",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 17,
      total: 270000,
      eta: "2026-12-05",
      status: "In Transit"
    },
    {
      id: "PO-2026-4201",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 10,
      total: 18000,
      eta: "2026-12-06",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4202",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 44,
      total: 260000,
      eta: "2026-12-07",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4203",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 31,
      total: 62000,
      eta: "2026-12-08",
      status: "Delivered"
    },
    {
      id: "PO-2026-4204",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 8,
      total: 216000,
      eta: "2026-12-09",
      status: "In Transit"
    },
    {
      id: "PO-2026-4205",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 15,
      total: 155000,
      eta: "2026-12-10",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4206",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 7,
      total: 19000,
      eta: "2026-12-11",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4207",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 29,
      total: 209000,
      eta: "2026-12-12",
      status: "Delivered"
    },
    {
      id: "PO-2026-4208",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 32,
      total: 25000,
      eta: "2026-12-13",
      status: "In Transit"
    },
    {
      id: "PO-2026-4209",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 39,
      total: 136000,
      eta: "2026-12-14",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4210",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 29,
      total: 271000,
      eta: "2026-12-15",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4211",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 40,
      total: 267000,
      eta: "2026-12-16",
      status: "Delivered"
    },
    {
      id: "PO-2026-4212",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 7,
      total: 170000,
      eta: "2026-12-17",
      status: "In Transit"
    },
    {
      id: "PO-2026-4213",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 10,
      total: 232000,
      eta: "2026-12-18",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4214",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 7,
      total: 259000,
      eta: "2026-12-19",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4215",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 36,
      total: 210000,
      eta: "2026-12-20",
      status: "Delivered"
    },
    {
      id: "PO-2026-4216",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 25,
      total: 148000,
      eta: "2026-12-21",
      status: "In Transit"
    },
    {
      id: "PO-2026-4217",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 44,
      total: 255000,
      eta: "2026-12-22",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4218",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 38,
      total: 246000,
      eta: "2026-12-23",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4219",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 20,
      total: 226000,
      eta: "2026-12-24",
      status: "Delivered"
    },
    {
      id: "PO-2026-4220",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 34,
      total: 138000,
      eta: "2026-12-25",
      status: "In Transit"
    },
    {
      id: "PO-2026-4221",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 48,
      total: 148000,
      eta: "2026-12-26",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4222",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 9,
      total: 162000,
      eta: "2026-12-27",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4223",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 26,
      total: 175000,
      eta: "2026-12-28",
      status: "Delivered"
    },
    {
      id: "PO-2026-4224",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 46,
      total: 115000,
      eta: "2026-12-01",
      status: "In Transit"
    },
    {
      id: "PO-2026-4225",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 41,
      total: 90000,
      eta: "2026-12-02",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4226",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 19,
      total: 228000,
      eta: "2026-12-03",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4227",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 4,
      total: 23000,
      eta: "2026-12-04",
      status: "Delivered"
    },
    {
      id: "PO-2026-4228",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 30,
      total: 43000,
      eta: "2026-12-05",
      status: "In Transit"
    },
    {
      id: "PO-2026-4229",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 15,
      total: 75000,
      eta: "2026-12-06",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4230",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 15,
      total: 205000,
      eta: "2026-12-07",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4231",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 16,
      total: 265000,
      eta: "2026-12-08",
      status: "Delivered"
    },
    {
      id: "PO-2026-4232",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 4,
      total: 249000,
      eta: "2026-12-09",
      status: "In Transit"
    },
    {
      id: "PO-2026-4233",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 20,
      total: 206000,
      eta: "2026-12-10",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4234",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 18,
      total: 47000,
      eta: "2026-12-11",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4235",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 43,
      total: 245000,
      eta: "2026-12-12",
      status: "Delivered"
    },
    {
      id: "PO-2026-4236",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 14,
      total: 31000,
      eta: "2026-12-13",
      status: "In Transit"
    },
    {
      id: "PO-2026-4237",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 8,
      total: 69000,
      eta: "2026-12-14",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4238",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 32,
      total: 128000,
      eta: "2026-12-15",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4239",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 28,
      total: 276000,
      eta: "2026-12-16",
      status: "Delivered"
    },
    {
      id: "PO-2026-4240",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 42,
      total: 224000,
      eta: "2026-12-17",
      status: "In Transit"
    },
    {
      id: "PO-2026-4241",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 32,
      total: 67000,
      eta: "2026-12-18",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4242",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 7,
      total: 278000,
      eta: "2026-12-19",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4243",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 27,
      total: 279000,
      eta: "2026-12-20",
      status: "Delivered"
    },
    {
      id: "PO-2026-4244",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 12,
      total: 104000,
      eta: "2026-12-21",
      status: "In Transit"
    },
    {
      id: "PO-2026-4245",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 42,
      total: 275000,
      eta: "2026-12-22",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4246",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 10,
      total: 209000,
      eta: "2026-12-23",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4247",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 14,
      total: 216000,
      eta: "2026-12-24",
      status: "Delivered"
    },
    {
      id: "PO-2026-4248",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 36,
      total: 202000,
      eta: "2026-12-25",
      status: "In Transit"
    },
    {
      id: "PO-2026-4249",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 16,
      total: 71000,
      eta: "2026-12-26",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4250",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 9,
      total: 148000,
      eta: "2026-12-27",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4251",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 8,
      total: 225000,
      eta: "2026-12-28",
      status: "Delivered"
    },
    {
      id: "PO-2026-4252",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 13,
      total: 124000,
      eta: "2026-12-01",
      status: "In Transit"
    },
    {
      id: "PO-2026-4253",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 5,
      total: 159000,
      eta: "2026-12-02",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4254",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 45,
      total: 175000,
      eta: "2026-12-03",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4255",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 36,
      total: 144000,
      eta: "2026-12-04",
      status: "Delivered"
    },
    {
      id: "PO-2026-4256",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 7,
      total: 280000,
      eta: "2026-12-05",
      status: "In Transit"
    },
    {
      id: "PO-2026-4257",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 46,
      total: 268000,
      eta: "2026-12-06",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4258",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 17,
      total: 279000,
      eta: "2026-12-07",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4259",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 27,
      total: 240000,
      eta: "2026-12-08",
      status: "Delivered"
    },
    {
      id: "PO-2026-4260",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 12,
      total: 39000,
      eta: "2026-12-09",
      status: "In Transit"
    },
    {
      id: "PO-2026-4261",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 34,
      total: 269000,
      eta: "2026-12-10",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4262",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 36,
      total: 66000,
      eta: "2026-12-11",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4263",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 16,
      total: 255000,
      eta: "2026-12-12",
      status: "Delivered"
    },
    {
      id: "PO-2026-4264",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 42,
      total: 77000,
      eta: "2026-12-13",
      status: "In Transit"
    },
    {
      id: "PO-2026-4265",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 16,
      total: 228000,
      eta: "2026-12-14",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4266",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 26,
      total: 229000,
      eta: "2026-12-15",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4267",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 37,
      total: 176000,
      eta: "2026-12-16",
      status: "Delivered"
    },
    {
      id: "PO-2026-4268",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 39,
      total: 160000,
      eta: "2026-12-17",
      status: "In Transit"
    },
    {
      id: "PO-2026-4269",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 5,
      total: 15000,
      eta: "2026-12-18",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4270",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 4,
      total: 166000,
      eta: "2026-12-19",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4271",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 36,
      total: 43000,
      eta: "2026-12-20",
      status: "Delivered"
    },
    {
      id: "PO-2026-4272",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 26,
      total: 82000,
      eta: "2026-12-21",
      status: "In Transit"
    },
    {
      id: "PO-2026-4273",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 41,
      total: 267000,
      eta: "2026-12-22",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4274",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 12,
      total: 247000,
      eta: "2026-12-23",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4275",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 43,
      total: 87000,
      eta: "2026-12-24",
      status: "Delivered"
    },
    {
      id: "PO-2026-4276",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 31,
      total: 121000,
      eta: "2026-12-25",
      status: "In Transit"
    },
    {
      id: "PO-2026-4277",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 16,
      total: 243000,
      eta: "2026-12-26",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4278",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 9,
      total: 136000,
      eta: "2026-12-27",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4279",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 24,
      total: 147000,
      eta: "2026-12-28",
      status: "Delivered"
    },
    {
      id: "PO-2026-4280",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 12,
      total: 63000,
      eta: "2026-12-01",
      status: "In Transit"
    },
    {
      id: "PO-2026-4281",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 29,
      total: 106000,
      eta: "2026-12-02",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4282",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 12,
      total: 55000,
      eta: "2026-12-03",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4283",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 42,
      total: 173000,
      eta: "2026-12-04",
      status: "Delivered"
    },
    {
      id: "PO-2026-4284",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 26,
      total: 194000,
      eta: "2026-12-05",
      status: "In Transit"
    },
    {
      id: "PO-2026-4285",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 41,
      total: 235000,
      eta: "2026-12-06",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4286",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 11,
      total: 220000,
      eta: "2026-12-07",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4287",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 23,
      total: 266000,
      eta: "2026-12-08",
      status: "Delivered"
    },
    {
      id: "PO-2026-4288",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 18,
      total: 212000,
      eta: "2026-12-09",
      status: "In Transit"
    },
    {
      id: "PO-2026-4289",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 21,
      total: 58000,
      eta: "2026-12-10",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4290",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 5,
      total: 189000,
      eta: "2026-12-11",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4291",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 19,
      total: 210000,
      eta: "2026-12-12",
      status: "Delivered"
    },
    {
      id: "PO-2026-4292",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 44,
      total: 224000,
      eta: "2026-12-13",
      status: "In Transit"
    },
    {
      id: "PO-2026-4293",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 13,
      total: 133000,
      eta: "2026-12-14",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4294",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 25,
      total: 84000,
      eta: "2026-12-15",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4295",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 21,
      total: 194000,
      eta: "2026-12-16",
      status: "Delivered"
    },
    {
      id: "PO-2026-4296",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 31,
      total: 91000,
      eta: "2026-12-17",
      status: "In Transit"
    },
    {
      id: "PO-2026-4297",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 23,
      total: 36000,
      eta: "2026-12-18",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4298",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 12,
      total: 25000,
      eta: "2026-12-19",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4299",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 47,
      total: 120000,
      eta: "2026-12-20",
      status: "Delivered"
    },
    {
      id: "PO-2026-4300",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 5,
      total: 118000,
      eta: "2026-12-21",
      status: "In Transit"
    },
    {
      id: "PO-2026-4301",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 38,
      total: 239000,
      eta: "2026-12-22",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4302",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 5,
      total: 231000,
      eta: "2026-12-23",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4303",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 21,
      total: 229000,
      eta: "2026-12-24",
      status: "Delivered"
    },
    {
      id: "PO-2026-4304",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 27,
      total: 84000,
      eta: "2026-12-25",
      status: "In Transit"
    },
    {
      id: "PO-2026-4305",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 13,
      total: 58000,
      eta: "2026-12-26",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4306",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 37,
      total: 240000,
      eta: "2026-12-27",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4307",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 29,
      total: 241000,
      eta: "2026-12-28",
      status: "Delivered"
    },
    {
      id: "PO-2026-4308",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 32,
      total: 249000,
      eta: "2026-12-01",
      status: "In Transit"
    },
    {
      id: "PO-2026-4309",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 17,
      total: 190000,
      eta: "2026-12-02",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4310",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 43,
      total: 243000,
      eta: "2026-12-03",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4311",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 31,
      total: 211000,
      eta: "2026-12-04",
      status: "Delivered"
    },
    {
      id: "PO-2026-4312",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 37,
      total: 108000,
      eta: "2026-12-05",
      status: "In Transit"
    },
    {
      id: "PO-2026-4313",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 38,
      total: 116000,
      eta: "2026-12-06",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4314",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 13,
      total: 118000,
      eta: "2026-12-07",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4315",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 25,
      total: 221000,
      eta: "2026-12-08",
      status: "Delivered"
    },
    {
      id: "PO-2026-4316",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 35,
      total: 83000,
      eta: "2026-12-09",
      status: "In Transit"
    },
    {
      id: "PO-2026-4317",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 23,
      total: 75000,
      eta: "2026-12-10",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4318",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 35,
      total: 71000,
      eta: "2026-12-11",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4319",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 30,
      total: 173000,
      eta: "2026-12-12",
      status: "Delivered"
    },
    {
      id: "PO-2026-4320",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 41,
      total: 210000,
      eta: "2026-12-13",
      status: "In Transit"
    },
    {
      id: "PO-2026-4321",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 48,
      total: 155000,
      eta: "2026-12-14",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4322",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 16,
      total: 183000,
      eta: "2026-12-15",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4323",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 15,
      total: 29000,
      eta: "2026-12-16",
      status: "Delivered"
    },
    {
      id: "PO-2026-4324",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 16,
      total: 175000,
      eta: "2026-12-17",
      status: "In Transit"
    },
    {
      id: "PO-2026-4325",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 12,
      total: 244000,
      eta: "2026-12-18",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4326",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 13,
      total: 256000,
      eta: "2026-12-19",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4327",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 16,
      total: 200000,
      eta: "2026-12-20",
      status: "Delivered"
    },
    {
      id: "PO-2026-4328",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 6,
      total: 86000,
      eta: "2026-12-21",
      status: "In Transit"
    },
    {
      id: "PO-2026-4329",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 48,
      total: 270000,
      eta: "2026-12-22",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4330",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 36,
      total: 20000,
      eta: "2026-12-23",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4331",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 46,
      total: 45000,
      eta: "2026-12-24",
      status: "Delivered"
    },
    {
      id: "PO-2026-4332",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 43,
      total: 247000,
      eta: "2026-12-25",
      status: "In Transit"
    },
    {
      id: "PO-2026-4333",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 42,
      total: 234000,
      eta: "2026-12-26",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4334",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 36,
      total: 180000,
      eta: "2026-12-27",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4335",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 40,
      total: 268000,
      eta: "2026-12-28",
      status: "Delivered"
    },
    {
      id: "PO-2026-4336",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 41,
      total: 118000,
      eta: "2026-12-01",
      status: "In Transit"
    },
    {
      id: "PO-2026-4337",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 43,
      total: 274000,
      eta: "2026-12-02",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4338",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 35,
      total: 105000,
      eta: "2026-12-03",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4339",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 24,
      total: 140000,
      eta: "2026-12-04",
      status: "Delivered"
    },
    {
      id: "PO-2026-4340",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 33,
      total: 78000,
      eta: "2026-12-05",
      status: "In Transit"
    },
    {
      id: "PO-2026-4341",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 35,
      total: 249000,
      eta: "2026-12-06",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4342",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 6,
      total: 138000,
      eta: "2026-12-07",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4343",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 18,
      total: 9000,
      eta: "2026-12-08",
      status: "Delivered"
    },
    {
      id: "PO-2026-4344",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 9,
      total: 142000,
      eta: "2026-12-09",
      status: "In Transit"
    },
    {
      id: "PO-2026-4345",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 39,
      total: 11000,
      eta: "2026-12-10",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4346",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 28,
      total: 244000,
      eta: "2026-12-11",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4347",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 27,
      total: 35000,
      eta: "2026-12-12",
      status: "Delivered"
    },
    {
      id: "PO-2026-4348",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 15,
      total: 164000,
      eta: "2026-12-13",
      status: "In Transit"
    },
    {
      id: "PO-2026-4349",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 23,
      total: 120000,
      eta: "2026-12-14",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4350",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 29,
      total: 222000,
      eta: "2026-12-15",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4351",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 30,
      total: 29000,
      eta: "2026-12-16",
      status: "Delivered"
    },
    {
      id: "PO-2026-4352",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 12,
      total: 201000,
      eta: "2026-12-17",
      status: "In Transit"
    },
    {
      id: "PO-2026-4353",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 41,
      total: 173000,
      eta: "2026-12-18",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4354",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 22,
      total: 166000,
      eta: "2026-12-19",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4355",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 45,
      total: 157000,
      eta: "2026-12-20",
      status: "Delivered"
    },
    {
      id: "PO-2026-4356",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 18,
      total: 209000,
      eta: "2026-12-21",
      status: "In Transit"
    },
    {
      id: "PO-2026-4357",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 48,
      total: 122000,
      eta: "2026-12-22",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4358",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 48,
      total: 117000,
      eta: "2026-12-23",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4359",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 21,
      total: 235000,
      eta: "2026-12-24",
      status: "Delivered"
    },
    {
      id: "PO-2026-4360",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 34,
      total: 272000,
      eta: "2026-12-25",
      status: "In Transit"
    },
    {
      id: "PO-2026-4361",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 29,
      total: 74000,
      eta: "2026-12-26",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4362",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 32,
      total: 33000,
      eta: "2026-12-27",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4363",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 42,
      total: 31000,
      eta: "2026-12-28",
      status: "Delivered"
    },
    {
      id: "PO-2026-4364",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 44,
      total: 157000,
      eta: "2026-12-01",
      status: "In Transit"
    },
    {
      id: "PO-2026-4365",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 37,
      total: 23000,
      eta: "2026-12-02",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4366",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 4,
      total: 261000,
      eta: "2026-12-03",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4367",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 25,
      total: 173000,
      eta: "2026-12-04",
      status: "Delivered"
    },
    {
      id: "PO-2026-4368",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 39,
      total: 103000,
      eta: "2026-12-05",
      status: "In Transit"
    },
    {
      id: "PO-2026-4369",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 7,
      total: 33000,
      eta: "2026-12-06",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4370",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 36,
      total: 111000,
      eta: "2026-12-07",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4371",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 48,
      total: 70000,
      eta: "2026-12-08",
      status: "Delivered"
    },
    {
      id: "PO-2026-4372",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 5,
      total: 67000,
      eta: "2026-12-09",
      status: "In Transit"
    },
    {
      id: "PO-2026-4373",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 46,
      total: 104000,
      eta: "2026-12-10",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4374",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 33,
      total: 165000,
      eta: "2026-12-11",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4375",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 19,
      total: 91000,
      eta: "2026-12-12",
      status: "Delivered"
    },
    {
      id: "PO-2026-4376",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 16,
      total: 133000,
      eta: "2026-12-13",
      status: "In Transit"
    },
    {
      id: "PO-2026-4377",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 14,
      total: 135000,
      eta: "2026-12-14",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4378",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 20,
      total: 129000,
      eta: "2026-12-15",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4379",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 6,
      total: 223000,
      eta: "2026-12-16",
      status: "Delivered"
    },
    {
      id: "PO-2026-4380",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 45,
      total: 277000,
      eta: "2026-12-17",
      status: "In Transit"
    },
    {
      id: "PO-2026-4381",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 47,
      total: 155000,
      eta: "2026-12-18",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4382",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 35,
      total: 20000,
      eta: "2026-12-19",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4383",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 8,
      total: 47000,
      eta: "2026-12-20",
      status: "Delivered"
    },
    {
      id: "PO-2026-4384",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 41,
      total: 231000,
      eta: "2026-12-21",
      status: "In Transit"
    },
    {
      id: "PO-2026-4385",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 18,
      total: 141000,
      eta: "2026-12-22",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4386",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 32,
      total: 146000,
      eta: "2026-12-23",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4387",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 10,
      total: 198000,
      eta: "2026-12-24",
      status: "Delivered"
    },
    {
      id: "PO-2026-4388",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 25,
      total: 137000,
      eta: "2026-12-25",
      status: "In Transit"
    },
    {
      id: "PO-2026-4389",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 6,
      total: 69000,
      eta: "2026-12-26",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4390",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 30,
      total: 163000,
      eta: "2026-12-27",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4391",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 43,
      total: 21000,
      eta: "2026-12-28",
      status: "Delivered"
    },
    {
      id: "PO-2026-4392",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 29,
      total: 87000,
      eta: "2026-12-01",
      status: "In Transit"
    },
    {
      id: "PO-2026-4393",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 45,
      total: 221000,
      eta: "2026-12-02",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4394",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 23,
      total: 105000,
      eta: "2026-12-03",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4395",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 34,
      total: 201000,
      eta: "2026-12-04",
      status: "Delivered"
    },
    {
      id: "PO-2026-4396",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 11,
      total: 185000,
      eta: "2026-12-05",
      status: "In Transit"
    },
    {
      id: "PO-2026-4397",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 8,
      total: 49000,
      eta: "2026-12-06",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4398",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 19,
      total: 178000,
      eta: "2026-12-07",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4399",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 20,
      total: 15000,
      eta: "2026-12-08",
      status: "Delivered"
    },
    {
      id: "PO-2026-4400",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 40,
      total: 143000,
      eta: "2026-12-09",
      status: "In Transit"
    },
    {
      id: "PO-2026-4401",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 37,
      total: 89000,
      eta: "2026-12-10",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4402",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 39,
      total: 19000,
      eta: "2026-12-11",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4403",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 48,
      total: 18000,
      eta: "2026-12-12",
      status: "Delivered"
    },
    {
      id: "PO-2026-4404",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 25,
      total: 113000,
      eta: "2026-12-13",
      status: "In Transit"
    },
    {
      id: "PO-2026-4405",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 42,
      total: 174000,
      eta: "2026-12-14",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4406",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 37,
      total: 142000,
      eta: "2026-12-15",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4407",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 11,
      total: 133000,
      eta: "2026-12-16",
      status: "Delivered"
    },
    {
      id: "PO-2026-4408",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 7,
      total: 221000,
      eta: "2026-12-17",
      status: "In Transit"
    },
    {
      id: "PO-2026-4409",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 32,
      total: 180000,
      eta: "2026-12-18",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4410",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 9,
      total: 9000,
      eta: "2026-12-19",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4411",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 13,
      total: 198000,
      eta: "2026-12-20",
      status: "Delivered"
    },
    {
      id: "PO-2026-4412",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 20,
      total: 155000,
      eta: "2026-12-21",
      status: "In Transit"
    },
    {
      id: "PO-2026-4413",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 36,
      total: 69000,
      eta: "2026-12-22",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4414",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 45,
      total: 267000,
      eta: "2026-12-23",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4415",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 37,
      total: 249000,
      eta: "2026-12-24",
      status: "Delivered"
    },
    {
      id: "PO-2026-4416",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 19,
      total: 120000,
      eta: "2026-12-25",
      status: "In Transit"
    },
    {
      id: "PO-2026-4417",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 44,
      total: 247000,
      eta: "2026-12-26",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4418",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 43,
      total: 143000,
      eta: "2026-12-27",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4419",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 27,
      total: 65000,
      eta: "2026-12-28",
      status: "Delivered"
    },
    {
      id: "PO-2026-4420",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 12,
      total: 114000,
      eta: "2026-12-01",
      status: "In Transit"
    },
    {
      id: "PO-2026-4421",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 34,
      total: 265000,
      eta: "2026-12-02",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4422",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 36,
      total: 191000,
      eta: "2026-12-03",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4423",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 42,
      total: 262000,
      eta: "2026-12-04",
      status: "Delivered"
    },
    {
      id: "PO-2026-4424",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 6,
      total: 74000,
      eta: "2026-12-05",
      status: "In Transit"
    },
    {
      id: "PO-2026-4425",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 48,
      total: 263000,
      eta: "2026-12-06",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4426",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 12,
      total: 127000,
      eta: "2026-12-07",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4427",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 23,
      total: 52000,
      eta: "2026-12-08",
      status: "Delivered"
    },
    {
      id: "PO-2026-4428",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 24,
      total: 217000,
      eta: "2026-12-09",
      status: "In Transit"
    },
    {
      id: "PO-2026-4429",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 45,
      total: 105000,
      eta: "2026-12-10",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4430",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 34,
      total: 137000,
      eta: "2026-12-11",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4431",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 30,
      total: 26000,
      eta: "2026-12-12",
      status: "Delivered"
    },
    {
      id: "PO-2026-4432",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 44,
      total: 200000,
      eta: "2026-12-13",
      status: "In Transit"
    },
    {
      id: "PO-2026-4433",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 20,
      total: 214000,
      eta: "2026-12-14",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4434",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 25,
      total: 196000,
      eta: "2026-12-15",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4435",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 12,
      total: 127000,
      eta: "2026-12-16",
      status: "Delivered"
    },
    {
      id: "PO-2026-4436",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 24,
      total: 226000,
      eta: "2026-12-17",
      status: "In Transit"
    },
    {
      id: "PO-2026-4437",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 6,
      total: 276000,
      eta: "2026-12-18",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4438",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 11,
      total: 47000,
      eta: "2026-12-19",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4439",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 39,
      total: 214000,
      eta: "2026-12-20",
      status: "Delivered"
    },
    {
      id: "PO-2026-4440",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 10,
      total: 53000,
      eta: "2026-12-21",
      status: "In Transit"
    },
    {
      id: "PO-2026-4441",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 40,
      total: 235000,
      eta: "2026-12-22",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4442",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 23,
      total: 243000,
      eta: "2026-12-23",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4443",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 20,
      total: 38000,
      eta: "2026-12-24",
      status: "Delivered"
    },
    {
      id: "PO-2026-4444",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 11,
      total: 217000,
      eta: "2026-12-25",
      status: "In Transit"
    },
    {
      id: "PO-2026-4445",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 45,
      total: 50000,
      eta: "2026-12-26",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4446",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 46,
      total: 147000,
      eta: "2026-12-27",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4447",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 38,
      total: 123000,
      eta: "2026-12-28",
      status: "Delivered"
    },
    {
      id: "PO-2026-4448",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 47,
      total: 181000,
      eta: "2026-12-01",
      status: "In Transit"
    },
    {
      id: "PO-2026-4449",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 30,
      total: 166000,
      eta: "2026-12-02",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4450",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 46,
      total: 274000,
      eta: "2026-12-03",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4451",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 35,
      total: 110000,
      eta: "2026-12-04",
      status: "Delivered"
    },
    {
      id: "PO-2026-4452",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 12,
      total: 224000,
      eta: "2026-12-05",
      status: "In Transit"
    },
    {
      id: "PO-2026-4453",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 12,
      total: 175000,
      eta: "2026-12-06",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4454",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 37,
      total: 28000,
      eta: "2026-12-07",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4455",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 47,
      total: 115000,
      eta: "2026-12-08",
      status: "Delivered"
    },
    {
      id: "PO-2026-4456",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 18,
      total: 101000,
      eta: "2026-12-09",
      status: "In Transit"
    },
    {
      id: "PO-2026-4457",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 18,
      total: 221000,
      eta: "2026-12-10",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4458",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 22,
      total: 188000,
      eta: "2026-12-11",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4459",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 19,
      total: 69000,
      eta: "2026-12-12",
      status: "Delivered"
    },
    {
      id: "PO-2026-4460",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 43,
      total: 265000,
      eta: "2026-12-13",
      status: "In Transit"
    },
    {
      id: "PO-2026-4461",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 22,
      total: 276000,
      eta: "2026-12-14",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4462",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 36,
      total: 67000,
      eta: "2026-12-15",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4463",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 17,
      total: 247000,
      eta: "2026-12-16",
      status: "Delivered"
    },
    {
      id: "PO-2026-4464",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 23,
      total: 187000,
      eta: "2026-12-17",
      status: "In Transit"
    },
    {
      id: "PO-2026-4465",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 24,
      total: 260000,
      eta: "2026-12-18",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4466",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 20,
      total: 196000,
      eta: "2026-12-19",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4467",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 31,
      total: 152000,
      eta: "2026-12-20",
      status: "Delivered"
    },
    {
      id: "PO-2026-4468",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 9,
      total: 203000,
      eta: "2026-12-21",
      status: "In Transit"
    },
    {
      id: "PO-2026-4469",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 18,
      total: 218000,
      eta: "2026-12-22",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4470",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 15,
      total: 61000,
      eta: "2026-12-23",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4471",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 45,
      total: 46000,
      eta: "2026-12-24",
      status: "Delivered"
    },
    {
      id: "PO-2026-4472",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 29,
      total: 160000,
      eta: "2026-12-25",
      status: "In Transit"
    },
    {
      id: "PO-2026-4473",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 33,
      total: 198000,
      eta: "2026-12-26",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4474",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 28,
      total: 265000,
      eta: "2026-12-27",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4475",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 28,
      total: 209000,
      eta: "2026-12-28",
      status: "Delivered"
    },
    {
      id: "PO-2026-4476",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 40,
      total: 191000,
      eta: "2026-12-01",
      status: "In Transit"
    },
    {
      id: "PO-2026-4477",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 4,
      total: 85000,
      eta: "2026-12-02",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4478",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 48,
      total: 48000,
      eta: "2026-12-03",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4479",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 24,
      total: 219000,
      eta: "2026-12-04",
      status: "Delivered"
    },
    {
      id: "PO-2026-4480",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 22,
      total: 151000,
      eta: "2026-12-05",
      status: "In Transit"
    },
    {
      id: "PO-2026-4481",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 6,
      total: 115000,
      eta: "2026-12-06",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4482",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 12,
      total: 111000,
      eta: "2026-12-07",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4483",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 22,
      total: 120000,
      eta: "2026-12-08",
      status: "Delivered"
    },
    {
      id: "PO-2026-4484",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 40,
      total: 251000,
      eta: "2026-12-09",
      status: "In Transit"
    },
    {
      id: "PO-2026-4485",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 5,
      total: 114000,
      eta: "2026-12-10",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4486",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 38,
      total: 258000,
      eta: "2026-12-11",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4487",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 15,
      total: 146000,
      eta: "2026-12-12",
      status: "Delivered"
    },
    {
      id: "PO-2026-4488",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 9,
      total: 32000,
      eta: "2026-12-13",
      status: "In Transit"
    },
    {
      id: "PO-2026-4489",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 11,
      total: 47000,
      eta: "2026-12-14",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4490",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 27,
      total: 48000,
      eta: "2026-12-15",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4491",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 10,
      total: 142000,
      eta: "2026-12-16",
      status: "Delivered"
    },
    {
      id: "PO-2026-4492",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 44,
      total: 105000,
      eta: "2026-12-17",
      status: "In Transit"
    },
    {
      id: "PO-2026-4493",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 33,
      total: 137000,
      eta: "2026-12-18",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4494",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 23,
      total: 72000,
      eta: "2026-12-19",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4495",
      supplier: "Delta Power Systems",
      warehouse: "AP-South-HYD",
      itemsCount: 44,
      total: 179000,
      eta: "2026-12-20",
      status: "Delivered"
    },
    {
      id: "PO-2026-4496",
      supplier: "Micron Direct",
      warehouse: "AP-East-TYO",
      itemsCount: 26,
      total: 252000,
      eta: "2026-12-21",
      status: "In Transit"
    },
    {
      id: "PO-2026-4497",
      supplier: "Broadcom Logistics",
      warehouse: "UK-South-LON",
      itemsCount: 32,
      total: 250000,
      eta: "2026-12-22",
      status: "Customs Cleared"
    },
    {
      id: "PO-2026-4498",
      supplier: "Foxconn Enterprise",
      warehouse: "US-East-VA",
      itemsCount: 31,
      total: 189000,
      eta: "2026-12-23",
      status: "Scheduled"
    },
    {
      id: "PO-2026-4499",
      supplier: "SuperMicro Global",
      warehouse: "US-West-OR",
      itemsCount: 30,
      total: 276000,
      eta: "2026-12-24",
      status: "Delivered"
    },
    {
      id: "PO-2026-4500",
      supplier: "Arista Supply Co.",
      warehouse: "EU-Central-FRA",
      itemsCount: 16,
      total: 137000,
      eta: "2026-12-25",
      status: "In Transit"
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
