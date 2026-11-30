/* ==========================================================================
   Billing Invoices Ledger Dataset (600 invoices)
   ========================================================================== */
(function (global) {
  'use strict';
  const Nexus = (global.Nexus = global.Nexus || {});
  Nexus.Data = Nexus.Data || {};
  Nexus.Data.invoices = [
    {
      id: "INV-2026-1001",
      account: "Helios Networks #002",
      date: "2026-02-02",
      method: "Corporate Card",
      amount: 58000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1002",
      account: "Stratos Ventures #003",
      date: "2026-03-03",
      method: "SEPA Direct",
      amount: 43000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1003",
      account: "Quantum Capital #004",
      date: "2026-04-04",
      method: "Swift Transfer",
      amount: 51000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1004",
      account: "Cobalt Semiconductor #005",
      date: "2026-05-05",
      method: "ACH Wire",
      amount: 85000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1005",
      account: "Aether Robotics #006",
      date: "2026-06-06",
      method: "Corporate Card",
      amount: 90000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1006",
      account: "Polaris Logistics #007",
      date: "2026-07-07",
      method: "SEPA Direct",
      amount: 32000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1007",
      account: "Meridian Bio #008",
      date: "2026-08-08",
      method: "Swift Transfer",
      amount: 17000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1008",
      account: "Vanguard Security #009",
      date: "2026-09-09",
      method: "ACH Wire",
      amount: 6000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1009",
      account: "Zenith Energy #010",
      date: "2026-10-10",
      method: "Corporate Card",
      amount: 67000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1010",
      account: "Solstice Systems #011",
      date: "2026-11-11",
      method: "SEPA Direct",
      amount: 11000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1011",
      account: "Nimbus Technologies #012",
      date: "2026-01-12",
      method: "Swift Transfer",
      amount: 57000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1012",
      account: "Hyperion Labs #013",
      date: "2026-02-13",
      method: "ACH Wire",
      amount: 136000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1013",
      account: "Catalyst Analytics #014",
      date: "2026-03-14",
      method: "Corporate Card",
      amount: 16000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1014",
      account: "Orbital Commerce #015",
      date: "2026-04-15",
      method: "SEPA Direct",
      amount: 130000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1015",
      account: "Kinetix Cloud #016",
      date: "2026-05-16",
      method: "Swift Transfer",
      amount: 54000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1016",
      account: "Arcturus Dynamics #017",
      date: "2026-06-17",
      method: "ACH Wire",
      amount: 134000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1017",
      account: "Sovereign Networks #018",
      date: "2026-07-18",
      method: "Corporate Card",
      amount: 92000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1018",
      account: "Pulse Ventures #019",
      date: "2026-08-19",
      method: "SEPA Direct",
      amount: 120000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1019",
      account: "Apex Capital #020",
      date: "2026-09-20",
      method: "Swift Transfer",
      amount: 66000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1020",
      account: "Vertex Semiconductor #021",
      date: "2026-10-21",
      method: "ACH Wire",
      amount: 134000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1021",
      account: "Helios Robotics #022",
      date: "2026-11-22",
      method: "Corporate Card",
      amount: 40000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1022",
      account: "Stratos Logistics #023",
      date: "2026-01-23",
      method: "SEPA Direct",
      amount: 49000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1023",
      account: "Quantum Bio #024",
      date: "2026-02-24",
      method: "Swift Transfer",
      amount: 78000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1024",
      account: "Cobalt Security #025",
      date: "2026-03-25",
      method: "ACH Wire",
      amount: 88000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1025",
      account: "Aether Energy #026",
      date: "2026-04-26",
      method: "Corporate Card",
      amount: 93000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1026",
      account: "Polaris Systems #027",
      date: "2026-05-27",
      method: "SEPA Direct",
      amount: 7000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1027",
      account: "Meridian Technologies #028",
      date: "2026-06-28",
      method: "Swift Transfer",
      amount: 70000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1028",
      account: "Vanguard Labs #029",
      date: "2026-07-01",
      method: "ACH Wire",
      amount: 45000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1029",
      account: "Zenith Analytics #030",
      date: "2026-08-02",
      method: "Corporate Card",
      amount: 40000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1030",
      account: "Solstice Commerce #031",
      date: "2026-09-03",
      method: "SEPA Direct",
      amount: 64000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1031",
      account: "Nimbus Cloud #032",
      date: "2026-10-04",
      method: "Swift Transfer",
      amount: 56000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1032",
      account: "Hyperion Dynamics #033",
      date: "2026-11-05",
      method: "ACH Wire",
      amount: 50000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1033",
      account: "Catalyst Networks #034",
      date: "2026-01-06",
      method: "Corporate Card",
      amount: 111000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1034",
      account: "Orbital Ventures #035",
      date: "2026-02-07",
      method: "SEPA Direct",
      amount: 94000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1035",
      account: "Kinetix Capital #036",
      date: "2026-03-08",
      method: "Swift Transfer",
      amount: 69000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1036",
      account: "Arcturus Semiconductor #037",
      date: "2026-04-09",
      method: "ACH Wire",
      amount: 8000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1037",
      account: "Sovereign Robotics #038",
      date: "2026-05-10",
      method: "Corporate Card",
      amount: 104000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1038",
      account: "Pulse Logistics #039",
      date: "2026-06-11",
      method: "SEPA Direct",
      amount: 103000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1039",
      account: "Apex Bio #040",
      date: "2026-07-12",
      method: "Swift Transfer",
      amount: 136000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1040",
      account: "Vertex Security #041",
      date: "2026-08-13",
      method: "ACH Wire",
      amount: 57000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1041",
      account: "Helios Energy #042",
      date: "2026-09-14",
      method: "Corporate Card",
      amount: 59000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1042",
      account: "Stratos Systems #043",
      date: "2026-10-15",
      method: "SEPA Direct",
      amount: 115000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1043",
      account: "Quantum Technologies #044",
      date: "2026-11-16",
      method: "Swift Transfer",
      amount: 73000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1044",
      account: "Cobalt Labs #045",
      date: "2026-01-17",
      method: "ACH Wire",
      amount: 118000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1045",
      account: "Aether Analytics #046",
      date: "2026-02-18",
      method: "Corporate Card",
      amount: 77000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1046",
      account: "Polaris Commerce #047",
      date: "2026-03-19",
      method: "SEPA Direct",
      amount: 13000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1047",
      account: "Meridian Cloud #048",
      date: "2026-04-20",
      method: "Swift Transfer",
      amount: 20000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1048",
      account: "Vanguard Dynamics #049",
      date: "2026-05-21",
      method: "ACH Wire",
      amount: 101000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1049",
      account: "Zenith Networks #050",
      date: "2026-06-22",
      method: "Corporate Card",
      amount: 64000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1050",
      account: "Solstice Ventures #051",
      date: "2026-07-23",
      method: "SEPA Direct",
      amount: 30000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1051",
      account: "Nimbus Capital #052",
      date: "2026-08-24",
      method: "Swift Transfer",
      amount: 58000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1052",
      account: "Hyperion Semiconductor #053",
      date: "2026-09-25",
      method: "ACH Wire",
      amount: 71000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1053",
      account: "Catalyst Robotics #054",
      date: "2026-10-26",
      method: "Corporate Card",
      amount: 134000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1054",
      account: "Orbital Logistics #055",
      date: "2026-11-27",
      method: "SEPA Direct",
      amount: 95000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1055",
      account: "Kinetix Bio #056",
      date: "2026-01-28",
      method: "Swift Transfer",
      amount: 116000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1056",
      account: "Arcturus Security #057",
      date: "2026-02-01",
      method: "ACH Wire",
      amount: 42000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1057",
      account: "Sovereign Energy #058",
      date: "2026-03-02",
      method: "Corporate Card",
      amount: 73000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1058",
      account: "Pulse Systems #059",
      date: "2026-04-03",
      method: "SEPA Direct",
      amount: 71000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1059",
      account: "Apex Technologies #060",
      date: "2026-05-04",
      method: "Swift Transfer",
      amount: 126000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1060",
      account: "Vertex Labs #061",
      date: "2026-06-05",
      method: "ACH Wire",
      amount: 50000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1061",
      account: "Helios Analytics #062",
      date: "2026-07-06",
      method: "Corporate Card",
      amount: 44000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1062",
      account: "Stratos Commerce #063",
      date: "2026-08-07",
      method: "SEPA Direct",
      amount: 115000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1063",
      account: "Quantum Cloud #064",
      date: "2026-09-08",
      method: "Swift Transfer",
      amount: 74000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1064",
      account: "Cobalt Dynamics #065",
      date: "2026-10-09",
      method: "ACH Wire",
      amount: 122000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1065",
      account: "Aether Networks #066",
      date: "2026-11-10",
      method: "Corporate Card",
      amount: 42000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1066",
      account: "Polaris Ventures #067",
      date: "2026-01-11",
      method: "SEPA Direct",
      amount: 15000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1067",
      account: "Meridian Capital #068",
      date: "2026-02-12",
      method: "Swift Transfer",
      amount: 116000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1068",
      account: "Vanguard Semiconductor #069",
      date: "2026-03-13",
      method: "ACH Wire",
      amount: 75000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1069",
      account: "Zenith Robotics #070",
      date: "2026-04-14",
      method: "Corporate Card",
      amount: 21000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1070",
      account: "Solstice Logistics #071",
      date: "2026-05-15",
      method: "SEPA Direct",
      amount: 117000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1071",
      account: "Nimbus Bio #072",
      date: "2026-06-16",
      method: "Swift Transfer",
      amount: 130000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1072",
      account: "Hyperion Security #073",
      date: "2026-07-17",
      method: "ACH Wire",
      amount: 115000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1073",
      account: "Catalyst Energy #074",
      date: "2026-08-18",
      method: "Corporate Card",
      amount: 97000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1074",
      account: "Orbital Systems #075",
      date: "2026-09-19",
      method: "SEPA Direct",
      amount: 111000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1075",
      account: "Kinetix Technologies #076",
      date: "2026-10-20",
      method: "Swift Transfer",
      amount: 89000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1076",
      account: "Arcturus Labs #077",
      date: "2026-11-21",
      method: "ACH Wire",
      amount: 79000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1077",
      account: "Sovereign Analytics #078",
      date: "2026-01-22",
      method: "Corporate Card",
      amount: 13000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1078",
      account: "Pulse Commerce #079",
      date: "2026-02-23",
      method: "SEPA Direct",
      amount: 31000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1079",
      account: "Apex Cloud #080",
      date: "2026-03-24",
      method: "Swift Transfer",
      amount: 44000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1080",
      account: "Vertex Dynamics #081",
      date: "2026-04-25",
      method: "ACH Wire",
      amount: 98000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1081",
      account: "Helios Networks #082",
      date: "2026-05-26",
      method: "Corporate Card",
      amount: 59000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1082",
      account: "Stratos Ventures #083",
      date: "2026-06-27",
      method: "SEPA Direct",
      amount: 121000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1083",
      account: "Quantum Capital #084",
      date: "2026-07-28",
      method: "Swift Transfer",
      amount: 23000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1084",
      account: "Cobalt Semiconductor #085",
      date: "2026-08-01",
      method: "ACH Wire",
      amount: 42000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1085",
      account: "Aether Robotics #086",
      date: "2026-09-02",
      method: "Corporate Card",
      amount: 70000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1086",
      account: "Polaris Logistics #087",
      date: "2026-10-03",
      method: "SEPA Direct",
      amount: 42000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1087",
      account: "Meridian Bio #088",
      date: "2026-11-04",
      method: "Swift Transfer",
      amount: 60000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1088",
      account: "Vanguard Security #089",
      date: "2026-01-05",
      method: "ACH Wire",
      amount: 126000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1089",
      account: "Zenith Energy #090",
      date: "2026-02-06",
      method: "Corporate Card",
      amount: 11000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1090",
      account: "Solstice Systems #091",
      date: "2026-03-07",
      method: "SEPA Direct",
      amount: 74000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1091",
      account: "Nimbus Technologies #092",
      date: "2026-04-08",
      method: "Swift Transfer",
      amount: 35000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1092",
      account: "Hyperion Labs #093",
      date: "2026-05-09",
      method: "ACH Wire",
      amount: 55000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1093",
      account: "Catalyst Analytics #094",
      date: "2026-06-10",
      method: "Corporate Card",
      amount: 111000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1094",
      account: "Orbital Commerce #095",
      date: "2026-07-11",
      method: "SEPA Direct",
      amount: 20000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1095",
      account: "Kinetix Cloud #096",
      date: "2026-08-12",
      method: "Swift Transfer",
      amount: 100000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1096",
      account: "Arcturus Dynamics #097",
      date: "2026-09-13",
      method: "ACH Wire",
      amount: 28000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1097",
      account: "Sovereign Networks #098",
      date: "2026-10-14",
      method: "Corporate Card",
      amount: 84000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1098",
      account: "Pulse Ventures #099",
      date: "2026-11-15",
      method: "SEPA Direct",
      amount: 129000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1099",
      account: "Apex Capital #100",
      date: "2026-01-16",
      method: "Swift Transfer",
      amount: 17000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1100",
      account: "Vertex Semiconductor #101",
      date: "2026-02-17",
      method: "ACH Wire",
      amount: 97000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1101",
      account: "Helios Robotics #102",
      date: "2026-03-18",
      method: "Corporate Card",
      amount: 133000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1102",
      account: "Stratos Logistics #103",
      date: "2026-04-19",
      method: "SEPA Direct",
      amount: 113000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1103",
      account: "Quantum Bio #104",
      date: "2026-05-20",
      method: "Swift Transfer",
      amount: 59000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1104",
      account: "Cobalt Security #105",
      date: "2026-06-21",
      method: "ACH Wire",
      amount: 56000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1105",
      account: "Aether Energy #106",
      date: "2026-07-22",
      method: "Corporate Card",
      amount: 46000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1106",
      account: "Polaris Systems #107",
      date: "2026-08-23",
      method: "SEPA Direct",
      amount: 136000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1107",
      account: "Meridian Technologies #108",
      date: "2026-09-24",
      method: "Swift Transfer",
      amount: 65000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1108",
      account: "Vanguard Labs #109",
      date: "2026-10-25",
      method: "ACH Wire",
      amount: 37000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1109",
      account: "Zenith Analytics #110",
      date: "2026-11-26",
      method: "Corporate Card",
      amount: 63000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1110",
      account: "Solstice Commerce #111",
      date: "2026-01-27",
      method: "SEPA Direct",
      amount: 17000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1111",
      account: "Nimbus Cloud #112",
      date: "2026-02-28",
      method: "Swift Transfer",
      amount: 129000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1112",
      account: "Hyperion Dynamics #113",
      date: "2026-03-01",
      method: "ACH Wire",
      amount: 24000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1113",
      account: "Catalyst Networks #114",
      date: "2026-04-02",
      method: "Corporate Card",
      amount: 22000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1114",
      account: "Orbital Ventures #115",
      date: "2026-05-03",
      method: "SEPA Direct",
      amount: 64000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1115",
      account: "Kinetix Capital #116",
      date: "2026-06-04",
      method: "Swift Transfer",
      amount: 117000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1116",
      account: "Arcturus Semiconductor #117",
      date: "2026-07-05",
      method: "ACH Wire",
      amount: 24000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1117",
      account: "Sovereign Robotics #118",
      date: "2026-08-06",
      method: "Corporate Card",
      amount: 57000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1118",
      account: "Pulse Logistics #119",
      date: "2026-09-07",
      method: "SEPA Direct",
      amount: 36000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1119",
      account: "Apex Bio #120",
      date: "2026-10-08",
      method: "Swift Transfer",
      amount: 97000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1120",
      account: "Vertex Security #121",
      date: "2026-11-09",
      method: "ACH Wire",
      amount: 43000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1121",
      account: "Helios Energy #122",
      date: "2026-01-10",
      method: "Corporate Card",
      amount: 125000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1122",
      account: "Stratos Systems #123",
      date: "2026-02-11",
      method: "SEPA Direct",
      amount: 42000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1123",
      account: "Quantum Technologies #124",
      date: "2026-03-12",
      method: "Swift Transfer",
      amount: 55000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1124",
      account: "Cobalt Labs #125",
      date: "2026-04-13",
      method: "ACH Wire",
      amount: 53000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1125",
      account: "Aether Analytics #126",
      date: "2026-05-14",
      method: "Corporate Card",
      amount: 34000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1126",
      account: "Polaris Commerce #127",
      date: "2026-06-15",
      method: "SEPA Direct",
      amount: 71000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1127",
      account: "Meridian Cloud #128",
      date: "2026-07-16",
      method: "Swift Transfer",
      amount: 72000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1128",
      account: "Vanguard Dynamics #129",
      date: "2026-08-17",
      method: "ACH Wire",
      amount: 58000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1129",
      account: "Zenith Networks #130",
      date: "2026-09-18",
      method: "Corporate Card",
      amount: 109000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1130",
      account: "Solstice Ventures #131",
      date: "2026-10-19",
      method: "SEPA Direct",
      amount: 79000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1131",
      account: "Nimbus Capital #132",
      date: "2026-11-20",
      method: "Swift Transfer",
      amount: 19000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1132",
      account: "Hyperion Semiconductor #133",
      date: "2026-01-21",
      method: "ACH Wire",
      amount: 40000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1133",
      account: "Catalyst Robotics #134",
      date: "2026-02-22",
      method: "Corporate Card",
      amount: 36000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1134",
      account: "Orbital Logistics #135",
      date: "2026-03-23",
      method: "SEPA Direct",
      amount: 131000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1135",
      account: "Kinetix Bio #136",
      date: "2026-04-24",
      method: "Swift Transfer",
      amount: 5000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1136",
      account: "Arcturus Security #137",
      date: "2026-05-25",
      method: "ACH Wire",
      amount: 81000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1137",
      account: "Sovereign Energy #138",
      date: "2026-06-26",
      method: "Corporate Card",
      amount: 4000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1138",
      account: "Pulse Systems #139",
      date: "2026-07-27",
      method: "SEPA Direct",
      amount: 26000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1139",
      account: "Apex Technologies #140",
      date: "2026-08-28",
      method: "Swift Transfer",
      amount: 51000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1140",
      account: "Vertex Labs #141",
      date: "2026-09-01",
      method: "ACH Wire",
      amount: 47000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1141",
      account: "Helios Analytics #142",
      date: "2026-10-02",
      method: "Corporate Card",
      amount: 22000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1142",
      account: "Stratos Commerce #143",
      date: "2026-11-03",
      method: "SEPA Direct",
      amount: 8000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1143",
      account: "Quantum Cloud #144",
      date: "2026-01-04",
      method: "Swift Transfer",
      amount: 67000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1144",
      account: "Cobalt Dynamics #145",
      date: "2026-02-05",
      method: "ACH Wire",
      amount: 69000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1145",
      account: "Aether Networks #146",
      date: "2026-03-06",
      method: "Corporate Card",
      amount: 78000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1146",
      account: "Polaris Ventures #147",
      date: "2026-04-07",
      method: "SEPA Direct",
      amount: 32000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1147",
      account: "Meridian Capital #148",
      date: "2026-05-08",
      method: "Swift Transfer",
      amount: 127000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1148",
      account: "Vanguard Semiconductor #149",
      date: "2026-06-09",
      method: "ACH Wire",
      amount: 104000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1149",
      account: "Zenith Robotics #150",
      date: "2026-07-10",
      method: "Corporate Card",
      amount: 89000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1150",
      account: "Solstice Logistics #151",
      date: "2026-08-11",
      method: "SEPA Direct",
      amount: 53000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1151",
      account: "Nimbus Bio #152",
      date: "2026-09-12",
      method: "Swift Transfer",
      amount: 33000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1152",
      account: "Hyperion Security #153",
      date: "2026-10-13",
      method: "ACH Wire",
      amount: 4000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1153",
      account: "Catalyst Energy #154",
      date: "2026-11-14",
      method: "Corporate Card",
      amount: 86000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1154",
      account: "Orbital Systems #155",
      date: "2026-01-15",
      method: "SEPA Direct",
      amount: 94000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1155",
      account: "Kinetix Technologies #156",
      date: "2026-02-16",
      method: "Swift Transfer",
      amount: 16000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1156",
      account: "Arcturus Labs #157",
      date: "2026-03-17",
      method: "ACH Wire",
      amount: 14000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1157",
      account: "Sovereign Analytics #158",
      date: "2026-04-18",
      method: "Corporate Card",
      amount: 76000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1158",
      account: "Pulse Commerce #159",
      date: "2026-05-19",
      method: "SEPA Direct",
      amount: 18000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1159",
      account: "Apex Cloud #160",
      date: "2026-06-20",
      method: "Swift Transfer",
      amount: 30000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1160",
      account: "Vertex Dynamics #161",
      date: "2026-07-21",
      method: "ACH Wire",
      amount: 40000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1161",
      account: "Helios Networks #162",
      date: "2026-08-22",
      method: "Corporate Card",
      amount: 79000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1162",
      account: "Stratos Ventures #163",
      date: "2026-09-23",
      method: "SEPA Direct",
      amount: 16000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1163",
      account: "Quantum Capital #164",
      date: "2026-10-24",
      method: "Swift Transfer",
      amount: 90000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1164",
      account: "Cobalt Semiconductor #165",
      date: "2026-11-25",
      method: "ACH Wire",
      amount: 140000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1165",
      account: "Aether Robotics #166",
      date: "2026-01-26",
      method: "Corporate Card",
      amount: 23000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1166",
      account: "Polaris Logistics #167",
      date: "2026-02-27",
      method: "SEPA Direct",
      amount: 134000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1167",
      account: "Meridian Bio #168",
      date: "2026-03-28",
      method: "Swift Transfer",
      amount: 109000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1168",
      account: "Vanguard Security #169",
      date: "2026-04-01",
      method: "ACH Wire",
      amount: 20000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1169",
      account: "Zenith Energy #170",
      date: "2026-05-02",
      method: "Corporate Card",
      amount: 63000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1170",
      account: "Solstice Systems #171",
      date: "2026-06-03",
      method: "SEPA Direct",
      amount: 90000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1171",
      account: "Nimbus Technologies #172",
      date: "2026-07-04",
      method: "Swift Transfer",
      amount: 107000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1172",
      account: "Hyperion Labs #173",
      date: "2026-08-05",
      method: "ACH Wire",
      amount: 123000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1173",
      account: "Catalyst Analytics #174",
      date: "2026-09-06",
      method: "Corporate Card",
      amount: 84000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1174",
      account: "Orbital Commerce #175",
      date: "2026-10-07",
      method: "SEPA Direct",
      amount: 5000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1175",
      account: "Kinetix Cloud #176",
      date: "2026-11-08",
      method: "Swift Transfer",
      amount: 95000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1176",
      account: "Arcturus Dynamics #177",
      date: "2026-01-09",
      method: "ACH Wire",
      amount: 47000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1177",
      account: "Sovereign Networks #178",
      date: "2026-02-10",
      method: "Corporate Card",
      amount: 58000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1178",
      account: "Pulse Ventures #179",
      date: "2026-03-11",
      method: "SEPA Direct",
      amount: 31000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1179",
      account: "Apex Capital #180",
      date: "2026-04-12",
      method: "Swift Transfer",
      amount: 51000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1180",
      account: "Vertex Semiconductor #181",
      date: "2026-05-13",
      method: "ACH Wire",
      amount: 86000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1181",
      account: "Helios Robotics #182",
      date: "2026-06-14",
      method: "Corporate Card",
      amount: 34000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1182",
      account: "Stratos Logistics #183",
      date: "2026-07-15",
      method: "SEPA Direct",
      amount: 105000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1183",
      account: "Quantum Bio #184",
      date: "2026-08-16",
      method: "Swift Transfer",
      amount: 30000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1184",
      account: "Cobalt Security #185",
      date: "2026-09-17",
      method: "ACH Wire",
      amount: 66000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1185",
      account: "Aether Energy #186",
      date: "2026-10-18",
      method: "Corporate Card",
      amount: 40000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1186",
      account: "Polaris Systems #187",
      date: "2026-11-19",
      method: "SEPA Direct",
      amount: 10000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1187",
      account: "Meridian Technologies #188",
      date: "2026-01-20",
      method: "Swift Transfer",
      amount: 133000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1188",
      account: "Vanguard Labs #189",
      date: "2026-02-21",
      method: "ACH Wire",
      amount: 37000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1189",
      account: "Zenith Analytics #190",
      date: "2026-03-22",
      method: "Corporate Card",
      amount: 12000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1190",
      account: "Solstice Commerce #191",
      date: "2026-04-23",
      method: "SEPA Direct",
      amount: 8000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1191",
      account: "Nimbus Cloud #192",
      date: "2026-05-24",
      method: "Swift Transfer",
      amount: 139000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1192",
      account: "Hyperion Dynamics #193",
      date: "2026-06-25",
      method: "ACH Wire",
      amount: 63000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1193",
      account: "Catalyst Networks #194",
      date: "2026-07-26",
      method: "Corporate Card",
      amount: 57000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1194",
      account: "Orbital Ventures #195",
      date: "2026-08-27",
      method: "SEPA Direct",
      amount: 9000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1195",
      account: "Kinetix Capital #196",
      date: "2026-09-28",
      method: "Swift Transfer",
      amount: 48000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1196",
      account: "Arcturus Semiconductor #197",
      date: "2026-10-01",
      method: "ACH Wire",
      amount: 82000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1197",
      account: "Sovereign Robotics #198",
      date: "2026-11-02",
      method: "Corporate Card",
      amount: 15000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1198",
      account: "Pulse Logistics #199",
      date: "2026-01-03",
      method: "SEPA Direct",
      amount: 55000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1199",
      account: "Apex Bio #200",
      date: "2026-02-04",
      method: "Swift Transfer",
      amount: 96000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1200",
      account: "Vertex Security #201",
      date: "2026-03-05",
      method: "ACH Wire",
      amount: 18000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1201",
      account: "Helios Energy #202",
      date: "2026-04-06",
      method: "Corporate Card",
      amount: 18000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1202",
      account: "Stratos Systems #203",
      date: "2026-05-07",
      method: "SEPA Direct",
      amount: 115000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1203",
      account: "Quantum Technologies #204",
      date: "2026-06-08",
      method: "Swift Transfer",
      amount: 34000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1204",
      account: "Cobalt Labs #205",
      date: "2026-07-09",
      method: "ACH Wire",
      amount: 11000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1205",
      account: "Aether Analytics #206",
      date: "2026-08-10",
      method: "Corporate Card",
      amount: 81000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1206",
      account: "Polaris Commerce #207",
      date: "2026-09-11",
      method: "SEPA Direct",
      amount: 128000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1207",
      account: "Meridian Cloud #208",
      date: "2026-10-12",
      method: "Swift Transfer",
      amount: 64000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1208",
      account: "Vanguard Dynamics #209",
      date: "2026-11-13",
      method: "ACH Wire",
      amount: 79000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1209",
      account: "Zenith Networks #210",
      date: "2026-01-14",
      method: "Corporate Card",
      amount: 129000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1210",
      account: "Solstice Ventures #211",
      date: "2026-02-15",
      method: "SEPA Direct",
      amount: 45000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1211",
      account: "Nimbus Capital #212",
      date: "2026-03-16",
      method: "Swift Transfer",
      amount: 65000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1212",
      account: "Hyperion Semiconductor #213",
      date: "2026-04-17",
      method: "ACH Wire",
      amount: 81000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1213",
      account: "Catalyst Robotics #214",
      date: "2026-05-18",
      method: "Corporate Card",
      amount: 106000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1214",
      account: "Orbital Logistics #215",
      date: "2026-06-19",
      method: "SEPA Direct",
      amount: 50000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1215",
      account: "Kinetix Bio #216",
      date: "2026-07-20",
      method: "Swift Transfer",
      amount: 73000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1216",
      account: "Arcturus Security #217",
      date: "2026-08-21",
      method: "ACH Wire",
      amount: 111000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1217",
      account: "Sovereign Energy #218",
      date: "2026-09-22",
      method: "Corporate Card",
      amount: 78000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1218",
      account: "Pulse Systems #219",
      date: "2026-10-23",
      method: "SEPA Direct",
      amount: 102000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1219",
      account: "Apex Technologies #220",
      date: "2026-11-24",
      method: "Swift Transfer",
      amount: 119000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1220",
      account: "Vertex Labs #221",
      date: "2026-01-25",
      method: "ACH Wire",
      amount: 10000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1221",
      account: "Helios Analytics #222",
      date: "2026-02-26",
      method: "Corporate Card",
      amount: 112000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1222",
      account: "Stratos Commerce #223",
      date: "2026-03-27",
      method: "SEPA Direct",
      amount: 78000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1223",
      account: "Quantum Cloud #224",
      date: "2026-04-28",
      method: "Swift Transfer",
      amount: 75000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1224",
      account: "Cobalt Dynamics #225",
      date: "2026-05-01",
      method: "ACH Wire",
      amount: 63000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1225",
      account: "Aether Networks #226",
      date: "2026-06-02",
      method: "Corporate Card",
      amount: 84000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1226",
      account: "Polaris Ventures #227",
      date: "2026-07-03",
      method: "SEPA Direct",
      amount: 47000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1227",
      account: "Meridian Capital #228",
      date: "2026-08-04",
      method: "Swift Transfer",
      amount: 50000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1228",
      account: "Vanguard Semiconductor #229",
      date: "2026-09-05",
      method: "ACH Wire",
      amount: 68000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1229",
      account: "Zenith Robotics #230",
      date: "2026-10-06",
      method: "Corporate Card",
      amount: 68000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1230",
      account: "Solstice Logistics #231",
      date: "2026-11-07",
      method: "SEPA Direct",
      amount: 14000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1231",
      account: "Nimbus Bio #232",
      date: "2026-01-08",
      method: "Swift Transfer",
      amount: 106000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1232",
      account: "Hyperion Security #233",
      date: "2026-02-09",
      method: "ACH Wire",
      amount: 34000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1233",
      account: "Catalyst Energy #234",
      date: "2026-03-10",
      method: "Corporate Card",
      amount: 62000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1234",
      account: "Orbital Systems #235",
      date: "2026-04-11",
      method: "SEPA Direct",
      amount: 75000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1235",
      account: "Kinetix Technologies #236",
      date: "2026-05-12",
      method: "Swift Transfer",
      amount: 105000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1236",
      account: "Arcturus Labs #237",
      date: "2026-06-13",
      method: "ACH Wire",
      amount: 116000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1237",
      account: "Sovereign Analytics #238",
      date: "2026-07-14",
      method: "Corporate Card",
      amount: 5000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1238",
      account: "Pulse Commerce #239",
      date: "2026-08-15",
      method: "SEPA Direct",
      amount: 100000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1239",
      account: "Apex Cloud #240",
      date: "2026-09-16",
      method: "Swift Transfer",
      amount: 61000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1240",
      account: "Vertex Dynamics #241",
      date: "2026-10-17",
      method: "ACH Wire",
      amount: 30000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1241",
      account: "Helios Networks #242",
      date: "2026-11-18",
      method: "Corporate Card",
      amount: 23000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1242",
      account: "Stratos Ventures #243",
      date: "2026-01-19",
      method: "SEPA Direct",
      amount: 78000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1243",
      account: "Quantum Capital #244",
      date: "2026-02-20",
      method: "Swift Transfer",
      amount: 62000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1244",
      account: "Cobalt Semiconductor #245",
      date: "2026-03-21",
      method: "ACH Wire",
      amount: 72000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1245",
      account: "Aether Robotics #246",
      date: "2026-04-22",
      method: "Corporate Card",
      amount: 69000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1246",
      account: "Polaris Logistics #247",
      date: "2026-05-23",
      method: "SEPA Direct",
      amount: 62000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1247",
      account: "Meridian Bio #248",
      date: "2026-06-24",
      method: "Swift Transfer",
      amount: 45000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1248",
      account: "Vanguard Security #249",
      date: "2026-07-25",
      method: "ACH Wire",
      amount: 103000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1249",
      account: "Zenith Energy #250",
      date: "2026-08-26",
      method: "Corporate Card",
      amount: 104000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1250",
      account: "Solstice Systems #251",
      date: "2026-09-27",
      method: "SEPA Direct",
      amount: 19000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1251",
      account: "Nimbus Technologies #252",
      date: "2026-10-28",
      method: "Swift Transfer",
      amount: 133000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1252",
      account: "Hyperion Labs #253",
      date: "2026-11-01",
      method: "ACH Wire",
      amount: 22000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1253",
      account: "Catalyst Analytics #254",
      date: "2026-01-02",
      method: "Corporate Card",
      amount: 14000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1254",
      account: "Orbital Commerce #255",
      date: "2026-02-03",
      method: "SEPA Direct",
      amount: 75000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1255",
      account: "Kinetix Cloud #256",
      date: "2026-03-04",
      method: "Swift Transfer",
      amount: 61000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1256",
      account: "Arcturus Dynamics #257",
      date: "2026-04-05",
      method: "ACH Wire",
      amount: 74000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1257",
      account: "Sovereign Networks #258",
      date: "2026-05-06",
      method: "Corporate Card",
      amount: 32000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1258",
      account: "Pulse Ventures #259",
      date: "2026-06-07",
      method: "SEPA Direct",
      amount: 99000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1259",
      account: "Apex Capital #260",
      date: "2026-07-08",
      method: "Swift Transfer",
      amount: 123000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1260",
      account: "Vertex Semiconductor #261",
      date: "2026-08-09",
      method: "ACH Wire",
      amount: 10000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1261",
      account: "Helios Robotics #262",
      date: "2026-09-10",
      method: "Corporate Card",
      amount: 45000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1262",
      account: "Stratos Logistics #263",
      date: "2026-10-11",
      method: "SEPA Direct",
      amount: 20000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1263",
      account: "Quantum Bio #264",
      date: "2026-11-12",
      method: "Swift Transfer",
      amount: 23000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1264",
      account: "Cobalt Security #265",
      date: "2026-01-13",
      method: "ACH Wire",
      amount: 45000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1265",
      account: "Aether Energy #266",
      date: "2026-02-14",
      method: "Corporate Card",
      amount: 128000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1266",
      account: "Polaris Systems #267",
      date: "2026-03-15",
      method: "SEPA Direct",
      amount: 11000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1267",
      account: "Meridian Technologies #268",
      date: "2026-04-16",
      method: "Swift Transfer",
      amount: 28000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1268",
      account: "Vanguard Labs #269",
      date: "2026-05-17",
      method: "ACH Wire",
      amount: 56000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1269",
      account: "Zenith Analytics #270",
      date: "2026-06-18",
      method: "Corporate Card",
      amount: 71000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1270",
      account: "Solstice Commerce #271",
      date: "2026-07-19",
      method: "SEPA Direct",
      amount: 37000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1271",
      account: "Nimbus Cloud #272",
      date: "2026-08-20",
      method: "Swift Transfer",
      amount: 107000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1272",
      account: "Hyperion Dynamics #273",
      date: "2026-09-21",
      method: "ACH Wire",
      amount: 46000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1273",
      account: "Catalyst Networks #274",
      date: "2026-10-22",
      method: "Corporate Card",
      amount: 115000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1274",
      account: "Orbital Ventures #275",
      date: "2026-11-23",
      method: "SEPA Direct",
      amount: 93000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1275",
      account: "Kinetix Capital #276",
      date: "2026-01-24",
      method: "Swift Transfer",
      amount: 47000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1276",
      account: "Arcturus Semiconductor #277",
      date: "2026-02-25",
      method: "ACH Wire",
      amount: 60000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1277",
      account: "Sovereign Robotics #278",
      date: "2026-03-26",
      method: "Corporate Card",
      amount: 5000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1278",
      account: "Pulse Logistics #279",
      date: "2026-04-27",
      method: "SEPA Direct",
      amount: 14000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1279",
      account: "Apex Bio #280",
      date: "2026-05-28",
      method: "Swift Transfer",
      amount: 80000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1280",
      account: "Vertex Security #281",
      date: "2026-06-01",
      method: "ACH Wire",
      amount: 58000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1281",
      account: "Helios Energy #282",
      date: "2026-07-02",
      method: "Corporate Card",
      amount: 55000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1282",
      account: "Stratos Systems #283",
      date: "2026-08-03",
      method: "SEPA Direct",
      amount: 29000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1283",
      account: "Quantum Technologies #284",
      date: "2026-09-04",
      method: "Swift Transfer",
      amount: 5000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1284",
      account: "Cobalt Labs #285",
      date: "2026-10-05",
      method: "ACH Wire",
      amount: 125000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1285",
      account: "Aether Analytics #286",
      date: "2026-11-06",
      method: "Corporate Card",
      amount: 92000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1286",
      account: "Polaris Commerce #287",
      date: "2026-01-07",
      method: "SEPA Direct",
      amount: 26000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1287",
      account: "Meridian Cloud #288",
      date: "2026-02-08",
      method: "Swift Transfer",
      amount: 73000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1288",
      account: "Vanguard Dynamics #289",
      date: "2026-03-09",
      method: "ACH Wire",
      amount: 64000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1289",
      account: "Zenith Networks #290",
      date: "2026-04-10",
      method: "Corporate Card",
      amount: 46000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1290",
      account: "Solstice Ventures #291",
      date: "2026-05-11",
      method: "SEPA Direct",
      amount: 107000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1291",
      account: "Nimbus Capital #292",
      date: "2026-06-12",
      method: "Swift Transfer",
      amount: 115000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1292",
      account: "Hyperion Semiconductor #293",
      date: "2026-07-13",
      method: "ACH Wire",
      amount: 61000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1293",
      account: "Catalyst Robotics #294",
      date: "2026-08-14",
      method: "Corporate Card",
      amount: 105000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1294",
      account: "Orbital Logistics #295",
      date: "2026-09-15",
      method: "SEPA Direct",
      amount: 64000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1295",
      account: "Kinetix Bio #296",
      date: "2026-10-16",
      method: "Swift Transfer",
      amount: 31000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1296",
      account: "Arcturus Security #297",
      date: "2026-11-17",
      method: "ACH Wire",
      amount: 139000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1297",
      account: "Sovereign Energy #298",
      date: "2026-01-18",
      method: "Corporate Card",
      amount: 126000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1298",
      account: "Pulse Systems #299",
      date: "2026-02-19",
      method: "SEPA Direct",
      amount: 97000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1299",
      account: "Apex Technologies #300",
      date: "2026-03-20",
      method: "Swift Transfer",
      amount: 118000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1300",
      account: "Vertex Labs #301",
      date: "2026-04-21",
      method: "ACH Wire",
      amount: 82000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1301",
      account: "Helios Analytics #302",
      date: "2026-05-22",
      method: "Corporate Card",
      amount: 71000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1302",
      account: "Stratos Commerce #303",
      date: "2026-06-23",
      method: "SEPA Direct",
      amount: 76000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1303",
      account: "Quantum Cloud #304",
      date: "2026-07-24",
      method: "Swift Transfer",
      amount: 61000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1304",
      account: "Cobalt Dynamics #305",
      date: "2026-08-25",
      method: "ACH Wire",
      amount: 117000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1305",
      account: "Aether Networks #306",
      date: "2026-09-26",
      method: "Corporate Card",
      amount: 114000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1306",
      account: "Polaris Ventures #307",
      date: "2026-10-27",
      method: "SEPA Direct",
      amount: 91000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1307",
      account: "Meridian Capital #308",
      date: "2026-11-28",
      method: "Swift Transfer",
      amount: 55000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1308",
      account: "Vanguard Semiconductor #309",
      date: "2026-01-01",
      method: "ACH Wire",
      amount: 11000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1309",
      account: "Zenith Robotics #310",
      date: "2026-02-02",
      method: "Corporate Card",
      amount: 87000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1310",
      account: "Solstice Logistics #311",
      date: "2026-03-03",
      method: "SEPA Direct",
      amount: 111000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1311",
      account: "Nimbus Bio #312",
      date: "2026-04-04",
      method: "Swift Transfer",
      amount: 104000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1312",
      account: "Hyperion Security #313",
      date: "2026-05-05",
      method: "ACH Wire",
      amount: 118000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1313",
      account: "Catalyst Energy #314",
      date: "2026-06-06",
      method: "Corporate Card",
      amount: 120000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1314",
      account: "Orbital Systems #315",
      date: "2026-07-07",
      method: "SEPA Direct",
      amount: 49000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1315",
      account: "Kinetix Technologies #316",
      date: "2026-08-08",
      method: "Swift Transfer",
      amount: 26000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1316",
      account: "Arcturus Labs #317",
      date: "2026-09-09",
      method: "ACH Wire",
      amount: 60000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1317",
      account: "Sovereign Analytics #318",
      date: "2026-10-10",
      method: "Corporate Card",
      amount: 42000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1318",
      account: "Pulse Commerce #319",
      date: "2026-11-11",
      method: "SEPA Direct",
      amount: 97000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1319",
      account: "Apex Cloud #320",
      date: "2026-01-12",
      method: "Swift Transfer",
      amount: 46000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1320",
      account: "Vertex Dynamics #321",
      date: "2026-02-13",
      method: "ACH Wire",
      amount: 103000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1321",
      account: "Helios Networks #322",
      date: "2026-03-14",
      method: "Corporate Card",
      amount: 70000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1322",
      account: "Stratos Ventures #323",
      date: "2026-04-15",
      method: "SEPA Direct",
      amount: 137000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1323",
      account: "Quantum Capital #324",
      date: "2026-05-16",
      method: "Swift Transfer",
      amount: 56000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1324",
      account: "Cobalt Semiconductor #325",
      date: "2026-06-17",
      method: "ACH Wire",
      amount: 65000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1325",
      account: "Aether Robotics #326",
      date: "2026-07-18",
      method: "Corporate Card",
      amount: 14000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1326",
      account: "Polaris Logistics #327",
      date: "2026-08-19",
      method: "SEPA Direct",
      amount: 42000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1327",
      account: "Meridian Bio #328",
      date: "2026-09-20",
      method: "Swift Transfer",
      amount: 35000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1328",
      account: "Vanguard Security #329",
      date: "2026-10-21",
      method: "ACH Wire",
      amount: 24000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1329",
      account: "Zenith Energy #330",
      date: "2026-11-22",
      method: "Corporate Card",
      amount: 132000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1330",
      account: "Solstice Systems #331",
      date: "2026-01-23",
      method: "SEPA Direct",
      amount: 49000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1331",
      account: "Nimbus Technologies #332",
      date: "2026-02-24",
      method: "Swift Transfer",
      amount: 8000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1332",
      account: "Hyperion Labs #333",
      date: "2026-03-25",
      method: "ACH Wire",
      amount: 18000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1333",
      account: "Catalyst Analytics #334",
      date: "2026-04-26",
      method: "Corporate Card",
      amount: 94000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1334",
      account: "Orbital Commerce #335",
      date: "2026-05-27",
      method: "SEPA Direct",
      amount: 77000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1335",
      account: "Kinetix Cloud #336",
      date: "2026-06-28",
      method: "Swift Transfer",
      amount: 50000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1336",
      account: "Arcturus Dynamics #337",
      date: "2026-07-01",
      method: "ACH Wire",
      amount: 86000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1337",
      account: "Sovereign Networks #338",
      date: "2026-08-02",
      method: "Corporate Card",
      amount: 102000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1338",
      account: "Pulse Ventures #339",
      date: "2026-09-03",
      method: "SEPA Direct",
      amount: 20000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1339",
      account: "Apex Capital #340",
      date: "2026-10-04",
      method: "Swift Transfer",
      amount: 85000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1340",
      account: "Vertex Semiconductor #341",
      date: "2026-11-05",
      method: "ACH Wire",
      amount: 45000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1341",
      account: "Helios Robotics #342",
      date: "2026-01-06",
      method: "Corporate Card",
      amount: 31000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1342",
      account: "Stratos Logistics #343",
      date: "2026-02-07",
      method: "SEPA Direct",
      amount: 106000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1343",
      account: "Quantum Bio #344",
      date: "2026-03-08",
      method: "Swift Transfer",
      amount: 61000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1344",
      account: "Cobalt Security #345",
      date: "2026-04-09",
      method: "ACH Wire",
      amount: 57000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1345",
      account: "Aether Energy #346",
      date: "2026-05-10",
      method: "Corporate Card",
      amount: 57000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1346",
      account: "Polaris Systems #347",
      date: "2026-06-11",
      method: "SEPA Direct",
      amount: 125000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1347",
      account: "Meridian Technologies #348",
      date: "2026-07-12",
      method: "Swift Transfer",
      amount: 11000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1348",
      account: "Vanguard Labs #349",
      date: "2026-08-13",
      method: "ACH Wire",
      amount: 136000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1349",
      account: "Zenith Analytics #350",
      date: "2026-09-14",
      method: "Corporate Card",
      amount: 18000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1350",
      account: "Solstice Commerce #351",
      date: "2026-10-15",
      method: "SEPA Direct",
      amount: 79000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1351",
      account: "Nimbus Cloud #352",
      date: "2026-11-16",
      method: "Swift Transfer",
      amount: 30000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1352",
      account: "Hyperion Dynamics #353",
      date: "2026-01-17",
      method: "ACH Wire",
      amount: 86000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1353",
      account: "Catalyst Networks #354",
      date: "2026-02-18",
      method: "Corporate Card",
      amount: 29000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1354",
      account: "Orbital Ventures #355",
      date: "2026-03-19",
      method: "SEPA Direct",
      amount: 37000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1355",
      account: "Kinetix Capital #356",
      date: "2026-04-20",
      method: "Swift Transfer",
      amount: 51000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1356",
      account: "Arcturus Semiconductor #357",
      date: "2026-05-21",
      method: "ACH Wire",
      amount: 43000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1357",
      account: "Sovereign Robotics #358",
      date: "2026-06-22",
      method: "Corporate Card",
      amount: 64000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1358",
      account: "Pulse Logistics #359",
      date: "2026-07-23",
      method: "SEPA Direct",
      amount: 14000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1359",
      account: "Apex Bio #360",
      date: "2026-08-24",
      method: "Swift Transfer",
      amount: 61000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1360",
      account: "Vertex Security #361",
      date: "2026-09-25",
      method: "ACH Wire",
      amount: 65000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1361",
      account: "Helios Energy #362",
      date: "2026-10-26",
      method: "Corporate Card",
      amount: 38000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1362",
      account: "Stratos Systems #363",
      date: "2026-11-27",
      method: "SEPA Direct",
      amount: 134000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1363",
      account: "Quantum Technologies #364",
      date: "2026-01-28",
      method: "Swift Transfer",
      amount: 92000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1364",
      account: "Cobalt Labs #365",
      date: "2026-02-01",
      method: "ACH Wire",
      amount: 56000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1365",
      account: "Aether Analytics #366",
      date: "2026-03-02",
      method: "Corporate Card",
      amount: 114000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1366",
      account: "Polaris Commerce #367",
      date: "2026-04-03",
      method: "SEPA Direct",
      amount: 70000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1367",
      account: "Meridian Cloud #368",
      date: "2026-05-04",
      method: "Swift Transfer",
      amount: 100000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1368",
      account: "Vanguard Dynamics #369",
      date: "2026-06-05",
      method: "ACH Wire",
      amount: 41000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1369",
      account: "Zenith Networks #370",
      date: "2026-07-06",
      method: "Corporate Card",
      amount: 138000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1370",
      account: "Solstice Ventures #371",
      date: "2026-08-07",
      method: "SEPA Direct",
      amount: 5000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1371",
      account: "Nimbus Capital #372",
      date: "2026-09-08",
      method: "Swift Transfer",
      amount: 99000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1372",
      account: "Hyperion Semiconductor #373",
      date: "2026-10-09",
      method: "ACH Wire",
      amount: 30000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1373",
      account: "Catalyst Robotics #374",
      date: "2026-11-10",
      method: "Corporate Card",
      amount: 105000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1374",
      account: "Orbital Logistics #375",
      date: "2026-01-11",
      method: "SEPA Direct",
      amount: 68000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1375",
      account: "Kinetix Bio #376",
      date: "2026-02-12",
      method: "Swift Transfer",
      amount: 90000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1376",
      account: "Arcturus Security #377",
      date: "2026-03-13",
      method: "ACH Wire",
      amount: 140000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1377",
      account: "Sovereign Energy #378",
      date: "2026-04-14",
      method: "Corporate Card",
      amount: 53000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1378",
      account: "Pulse Systems #379",
      date: "2026-05-15",
      method: "SEPA Direct",
      amount: 97000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1379",
      account: "Apex Technologies #380",
      date: "2026-06-16",
      method: "Swift Transfer",
      amount: 40000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1380",
      account: "Vertex Labs #381",
      date: "2026-07-17",
      method: "ACH Wire",
      amount: 116000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1381",
      account: "Helios Analytics #382",
      date: "2026-08-18",
      method: "Corporate Card",
      amount: 104000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1382",
      account: "Stratos Commerce #383",
      date: "2026-09-19",
      method: "SEPA Direct",
      amount: 77000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1383",
      account: "Quantum Cloud #384",
      date: "2026-10-20",
      method: "Swift Transfer",
      amount: 81000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1384",
      account: "Cobalt Dynamics #385",
      date: "2026-11-21",
      method: "ACH Wire",
      amount: 65000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1385",
      account: "Aether Networks #386",
      date: "2026-01-22",
      method: "Corporate Card",
      amount: 80000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1386",
      account: "Polaris Ventures #387",
      date: "2026-02-23",
      method: "SEPA Direct",
      amount: 109000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1387",
      account: "Meridian Capital #388",
      date: "2026-03-24",
      method: "Swift Transfer",
      amount: 70000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1388",
      account: "Vanguard Semiconductor #389",
      date: "2026-04-25",
      method: "ACH Wire",
      amount: 8000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1389",
      account: "Zenith Robotics #390",
      date: "2026-05-26",
      method: "Corporate Card",
      amount: 27000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1390",
      account: "Solstice Logistics #391",
      date: "2026-06-27",
      method: "SEPA Direct",
      amount: 60000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1391",
      account: "Nimbus Bio #392",
      date: "2026-07-28",
      method: "Swift Transfer",
      amount: 46000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1392",
      account: "Hyperion Security #393",
      date: "2026-08-01",
      method: "ACH Wire",
      amount: 121000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1393",
      account: "Catalyst Energy #394",
      date: "2026-09-02",
      method: "Corporate Card",
      amount: 105000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1394",
      account: "Orbital Systems #395",
      date: "2026-10-03",
      method: "SEPA Direct",
      amount: 111000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1395",
      account: "Kinetix Technologies #396",
      date: "2026-11-04",
      method: "Swift Transfer",
      amount: 62000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1396",
      account: "Arcturus Labs #397",
      date: "2026-01-05",
      method: "ACH Wire",
      amount: 89000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1397",
      account: "Sovereign Analytics #398",
      date: "2026-02-06",
      method: "Corporate Card",
      amount: 136000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1398",
      account: "Pulse Commerce #399",
      date: "2026-03-07",
      method: "SEPA Direct",
      amount: 19000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1399",
      account: "Apex Cloud #400",
      date: "2026-04-08",
      method: "Swift Transfer",
      amount: 44000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1400",
      account: "Vertex Dynamics #401",
      date: "2026-05-09",
      method: "ACH Wire",
      amount: 71000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1401",
      account: "Helios Networks #402",
      date: "2026-06-10",
      method: "Corporate Card",
      amount: 40000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1402",
      account: "Stratos Ventures #403",
      date: "2026-07-11",
      method: "SEPA Direct",
      amount: 120000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1403",
      account: "Quantum Capital #404",
      date: "2026-08-12",
      method: "Swift Transfer",
      amount: 22000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1404",
      account: "Cobalt Semiconductor #405",
      date: "2026-09-13",
      method: "ACH Wire",
      amount: 49000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1405",
      account: "Aether Robotics #406",
      date: "2026-10-14",
      method: "Corporate Card",
      amount: 80000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1406",
      account: "Polaris Logistics #407",
      date: "2026-11-15",
      method: "SEPA Direct",
      amount: 109000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1407",
      account: "Meridian Bio #408",
      date: "2026-01-16",
      method: "Swift Transfer",
      amount: 91000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1408",
      account: "Vanguard Security #409",
      date: "2026-02-17",
      method: "ACH Wire",
      amount: 87000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1409",
      account: "Zenith Energy #410",
      date: "2026-03-18",
      method: "Corporate Card",
      amount: 100000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1410",
      account: "Solstice Systems #411",
      date: "2026-04-19",
      method: "SEPA Direct",
      amount: 56000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1411",
      account: "Nimbus Technologies #412",
      date: "2026-05-20",
      method: "Swift Transfer",
      amount: 92000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1412",
      account: "Hyperion Labs #413",
      date: "2026-06-21",
      method: "ACH Wire",
      amount: 47000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1413",
      account: "Catalyst Analytics #414",
      date: "2026-07-22",
      method: "Corporate Card",
      amount: 91000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1414",
      account: "Orbital Commerce #415",
      date: "2026-08-23",
      method: "SEPA Direct",
      amount: 59000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1415",
      account: "Kinetix Cloud #416",
      date: "2026-09-24",
      method: "Swift Transfer",
      amount: 29000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1416",
      account: "Arcturus Dynamics #417",
      date: "2026-10-25",
      method: "ACH Wire",
      amount: 68000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1417",
      account: "Sovereign Networks #418",
      date: "2026-11-26",
      method: "Corporate Card",
      amount: 108000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1418",
      account: "Pulse Ventures #419",
      date: "2026-01-27",
      method: "SEPA Direct",
      amount: 131000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1419",
      account: "Apex Capital #420",
      date: "2026-02-28",
      method: "Swift Transfer",
      amount: 33000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1420",
      account: "Vertex Semiconductor #421",
      date: "2026-03-01",
      method: "ACH Wire",
      amount: 86000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1421",
      account: "Helios Robotics #422",
      date: "2026-04-02",
      method: "Corporate Card",
      amount: 109000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1422",
      account: "Stratos Logistics #423",
      date: "2026-05-03",
      method: "SEPA Direct",
      amount: 108000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1423",
      account: "Quantum Bio #424",
      date: "2026-06-04",
      method: "Swift Transfer",
      amount: 129000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1424",
      account: "Cobalt Security #425",
      date: "2026-07-05",
      method: "ACH Wire",
      amount: 96000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1425",
      account: "Aether Energy #426",
      date: "2026-08-06",
      method: "Corporate Card",
      amount: 101000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1426",
      account: "Polaris Systems #427",
      date: "2026-09-07",
      method: "SEPA Direct",
      amount: 67000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1427",
      account: "Meridian Technologies #428",
      date: "2026-10-08",
      method: "Swift Transfer",
      amount: 113000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1428",
      account: "Vanguard Labs #429",
      date: "2026-11-09",
      method: "ACH Wire",
      amount: 26000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1429",
      account: "Zenith Analytics #430",
      date: "2026-01-10",
      method: "Corporate Card",
      amount: 22000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1430",
      account: "Solstice Commerce #431",
      date: "2026-02-11",
      method: "SEPA Direct",
      amount: 23000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1431",
      account: "Nimbus Cloud #432",
      date: "2026-03-12",
      method: "Swift Transfer",
      amount: 35000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1432",
      account: "Hyperion Dynamics #433",
      date: "2026-04-13",
      method: "ACH Wire",
      amount: 48000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1433",
      account: "Catalyst Networks #434",
      date: "2026-05-14",
      method: "Corporate Card",
      amount: 106000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1434",
      account: "Orbital Ventures #435",
      date: "2026-06-15",
      method: "SEPA Direct",
      amount: 125000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1435",
      account: "Kinetix Capital #436",
      date: "2026-07-16",
      method: "Swift Transfer",
      amount: 53000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1436",
      account: "Arcturus Semiconductor #437",
      date: "2026-08-17",
      method: "ACH Wire",
      amount: 53000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1437",
      account: "Sovereign Robotics #438",
      date: "2026-09-18",
      method: "Corporate Card",
      amount: 100000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1438",
      account: "Pulse Logistics #439",
      date: "2026-10-19",
      method: "SEPA Direct",
      amount: 51000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1439",
      account: "Apex Bio #440",
      date: "2026-11-20",
      method: "Swift Transfer",
      amount: 56000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1440",
      account: "Vertex Security #441",
      date: "2026-01-21",
      method: "ACH Wire",
      amount: 105000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1441",
      account: "Helios Energy #442",
      date: "2026-02-22",
      method: "Corporate Card",
      amount: 140000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1442",
      account: "Stratos Systems #443",
      date: "2026-03-23",
      method: "SEPA Direct",
      amount: 37000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1443",
      account: "Quantum Technologies #444",
      date: "2026-04-24",
      method: "Swift Transfer",
      amount: 36000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1444",
      account: "Cobalt Labs #445",
      date: "2026-05-25",
      method: "ACH Wire",
      amount: 17000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1445",
      account: "Aether Analytics #446",
      date: "2026-06-26",
      method: "Corporate Card",
      amount: 44000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1446",
      account: "Polaris Commerce #447",
      date: "2026-07-27",
      method: "SEPA Direct",
      amount: 30000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1447",
      account: "Meridian Cloud #448",
      date: "2026-08-28",
      method: "Swift Transfer",
      amount: 18000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1448",
      account: "Vanguard Dynamics #449",
      date: "2026-09-01",
      method: "ACH Wire",
      amount: 21000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1449",
      account: "Zenith Networks #450",
      date: "2026-10-02",
      method: "Corporate Card",
      amount: 55000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1450",
      account: "Solstice Ventures #451",
      date: "2026-11-03",
      method: "SEPA Direct",
      amount: 4000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1451",
      account: "Nimbus Capital #452",
      date: "2026-01-04",
      method: "Swift Transfer",
      amount: 78000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1452",
      account: "Hyperion Semiconductor #453",
      date: "2026-02-05",
      method: "ACH Wire",
      amount: 48000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1453",
      account: "Catalyst Robotics #454",
      date: "2026-03-06",
      method: "Corporate Card",
      amount: 18000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1454",
      account: "Orbital Logistics #455",
      date: "2026-04-07",
      method: "SEPA Direct",
      amount: 111000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1455",
      account: "Kinetix Bio #456",
      date: "2026-05-08",
      method: "Swift Transfer",
      amount: 60000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1456",
      account: "Arcturus Security #457",
      date: "2026-06-09",
      method: "ACH Wire",
      amount: 53000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1457",
      account: "Sovereign Energy #458",
      date: "2026-07-10",
      method: "Corporate Card",
      amount: 93000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1458",
      account: "Pulse Systems #459",
      date: "2026-08-11",
      method: "SEPA Direct",
      amount: 138000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1459",
      account: "Apex Technologies #460",
      date: "2026-09-12",
      method: "Swift Transfer",
      amount: 24000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1460",
      account: "Vertex Labs #461",
      date: "2026-10-13",
      method: "ACH Wire",
      amount: 132000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1461",
      account: "Helios Analytics #462",
      date: "2026-11-14",
      method: "Corporate Card",
      amount: 137000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1462",
      account: "Stratos Commerce #463",
      date: "2026-01-15",
      method: "SEPA Direct",
      amount: 26000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1463",
      account: "Quantum Cloud #464",
      date: "2026-02-16",
      method: "Swift Transfer",
      amount: 11000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1464",
      account: "Cobalt Dynamics #465",
      date: "2026-03-17",
      method: "ACH Wire",
      amount: 52000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1465",
      account: "Aether Networks #466",
      date: "2026-04-18",
      method: "Corporate Card",
      amount: 72000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1466",
      account: "Polaris Ventures #467",
      date: "2026-05-19",
      method: "SEPA Direct",
      amount: 120000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1467",
      account: "Meridian Capital #468",
      date: "2026-06-20",
      method: "Swift Transfer",
      amount: 46000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1468",
      account: "Vanguard Semiconductor #469",
      date: "2026-07-21",
      method: "ACH Wire",
      amount: 10000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1469",
      account: "Zenith Robotics #470",
      date: "2026-08-22",
      method: "Corporate Card",
      amount: 73000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1470",
      account: "Solstice Logistics #471",
      date: "2026-09-23",
      method: "SEPA Direct",
      amount: 70000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1471",
      account: "Nimbus Bio #472",
      date: "2026-10-24",
      method: "Swift Transfer",
      amount: 131000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1472",
      account: "Hyperion Security #473",
      date: "2026-11-25",
      method: "ACH Wire",
      amount: 132000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1473",
      account: "Catalyst Energy #474",
      date: "2026-01-26",
      method: "Corporate Card",
      amount: 37000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1474",
      account: "Orbital Systems #475",
      date: "2026-02-27",
      method: "SEPA Direct",
      amount: 88000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1475",
      account: "Kinetix Technologies #476",
      date: "2026-03-28",
      method: "Swift Transfer",
      amount: 94000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1476",
      account: "Arcturus Labs #477",
      date: "2026-04-01",
      method: "ACH Wire",
      amount: 52000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1477",
      account: "Sovereign Analytics #478",
      date: "2026-05-02",
      method: "Corporate Card",
      amount: 44000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1478",
      account: "Pulse Commerce #479",
      date: "2026-06-03",
      method: "SEPA Direct",
      amount: 110000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1479",
      account: "Apex Cloud #480",
      date: "2026-07-04",
      method: "Swift Transfer",
      amount: 66000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1480",
      account: "Vertex Dynamics #481",
      date: "2026-08-05",
      method: "ACH Wire",
      amount: 31000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1481",
      account: "Helios Networks #482",
      date: "2026-09-06",
      method: "Corporate Card",
      amount: 49000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1482",
      account: "Stratos Ventures #483",
      date: "2026-10-07",
      method: "SEPA Direct",
      amount: 74000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1483",
      account: "Quantum Capital #484",
      date: "2026-11-08",
      method: "Swift Transfer",
      amount: 126000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1484",
      account: "Cobalt Semiconductor #485",
      date: "2026-01-09",
      method: "ACH Wire",
      amount: 46000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1485",
      account: "Aether Robotics #486",
      date: "2026-02-10",
      method: "Corporate Card",
      amount: 96000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1486",
      account: "Polaris Logistics #487",
      date: "2026-03-11",
      method: "SEPA Direct",
      amount: 98000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1487",
      account: "Meridian Bio #488",
      date: "2026-04-12",
      method: "Swift Transfer",
      amount: 116000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1488",
      account: "Vanguard Security #489",
      date: "2026-05-13",
      method: "ACH Wire",
      amount: 102000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1489",
      account: "Zenith Energy #490",
      date: "2026-06-14",
      method: "Corporate Card",
      amount: 8000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1490",
      account: "Solstice Systems #491",
      date: "2026-07-15",
      method: "SEPA Direct",
      amount: 24000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1491",
      account: "Nimbus Technologies #492",
      date: "2026-08-16",
      method: "Swift Transfer",
      amount: 113000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1492",
      account: "Hyperion Labs #493",
      date: "2026-09-17",
      method: "ACH Wire",
      amount: 61000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1493",
      account: "Catalyst Analytics #494",
      date: "2026-10-18",
      method: "Corporate Card",
      amount: 140000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1494",
      account: "Orbital Commerce #495",
      date: "2026-11-19",
      method: "SEPA Direct",
      amount: 70000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1495",
      account: "Kinetix Cloud #496",
      date: "2026-01-20",
      method: "Swift Transfer",
      amount: 123000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1496",
      account: "Arcturus Dynamics #497",
      date: "2026-02-21",
      method: "ACH Wire",
      amount: 121000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1497",
      account: "Sovereign Networks #498",
      date: "2026-03-22",
      method: "Corporate Card",
      amount: 5000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1498",
      account: "Pulse Ventures #499",
      date: "2026-04-23",
      method: "SEPA Direct",
      amount: 75000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1499",
      account: "Apex Capital #500",
      date: "2026-05-24",
      method: "Swift Transfer",
      amount: 117000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1500",
      account: "Vertex Semiconductor #501",
      date: "2026-06-25",
      method: "ACH Wire",
      amount: 105000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1501",
      account: "Helios Robotics #502",
      date: "2026-07-26",
      method: "Corporate Card",
      amount: 128000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1502",
      account: "Stratos Logistics #503",
      date: "2026-08-27",
      method: "SEPA Direct",
      amount: 79000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1503",
      account: "Quantum Bio #504",
      date: "2026-09-28",
      method: "Swift Transfer",
      amount: 99000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1504",
      account: "Cobalt Security #505",
      date: "2026-10-01",
      method: "ACH Wire",
      amount: 99000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1505",
      account: "Aether Energy #506",
      date: "2026-11-02",
      method: "Corporate Card",
      amount: 30000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1506",
      account: "Polaris Systems #507",
      date: "2026-01-03",
      method: "SEPA Direct",
      amount: 117000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1507",
      account: "Meridian Technologies #508",
      date: "2026-02-04",
      method: "Swift Transfer",
      amount: 36000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1508",
      account: "Vanguard Labs #509",
      date: "2026-03-05",
      method: "ACH Wire",
      amount: 68000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1509",
      account: "Zenith Analytics #510",
      date: "2026-04-06",
      method: "Corporate Card",
      amount: 100000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1510",
      account: "Solstice Commerce #511",
      date: "2026-05-07",
      method: "SEPA Direct",
      amount: 120000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1511",
      account: "Nimbus Cloud #512",
      date: "2026-06-08",
      method: "Swift Transfer",
      amount: 86000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1512",
      account: "Hyperion Dynamics #513",
      date: "2026-07-09",
      method: "ACH Wire",
      amount: 116000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1513",
      account: "Catalyst Networks #514",
      date: "2026-08-10",
      method: "Corporate Card",
      amount: 115000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1514",
      account: "Orbital Ventures #515",
      date: "2026-09-11",
      method: "SEPA Direct",
      amount: 69000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1515",
      account: "Kinetix Capital #516",
      date: "2026-10-12",
      method: "Swift Transfer",
      amount: 85000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1516",
      account: "Arcturus Semiconductor #517",
      date: "2026-11-13",
      method: "ACH Wire",
      amount: 5000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1517",
      account: "Sovereign Robotics #518",
      date: "2026-01-14",
      method: "Corporate Card",
      amount: 74000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1518",
      account: "Pulse Logistics #519",
      date: "2026-02-15",
      method: "SEPA Direct",
      amount: 79000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1519",
      account: "Apex Bio #520",
      date: "2026-03-16",
      method: "Swift Transfer",
      amount: 122000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1520",
      account: "Vertex Security #521",
      date: "2026-04-17",
      method: "ACH Wire",
      amount: 69000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1521",
      account: "Helios Energy #522",
      date: "2026-05-18",
      method: "Corporate Card",
      amount: 87000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1522",
      account: "Stratos Systems #523",
      date: "2026-06-19",
      method: "SEPA Direct",
      amount: 53000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1523",
      account: "Quantum Technologies #524",
      date: "2026-07-20",
      method: "Swift Transfer",
      amount: 129000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1524",
      account: "Cobalt Labs #525",
      date: "2026-08-21",
      method: "ACH Wire",
      amount: 64000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1525",
      account: "Aether Analytics #526",
      date: "2026-09-22",
      method: "Corporate Card",
      amount: 101000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1526",
      account: "Polaris Commerce #527",
      date: "2026-10-23",
      method: "SEPA Direct",
      amount: 67000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1527",
      account: "Meridian Cloud #528",
      date: "2026-11-24",
      method: "Swift Transfer",
      amount: 123000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1528",
      account: "Vanguard Dynamics #529",
      date: "2026-01-25",
      method: "ACH Wire",
      amount: 56000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1529",
      account: "Zenith Networks #530",
      date: "2026-02-26",
      method: "Corporate Card",
      amount: 68000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1530",
      account: "Solstice Ventures #531",
      date: "2026-03-27",
      method: "SEPA Direct",
      amount: 76000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1531",
      account: "Nimbus Capital #532",
      date: "2026-04-28",
      method: "Swift Transfer",
      amount: 23000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1532",
      account: "Hyperion Semiconductor #533",
      date: "2026-05-01",
      method: "ACH Wire",
      amount: 62000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1533",
      account: "Catalyst Robotics #534",
      date: "2026-06-02",
      method: "Corporate Card",
      amount: 65000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1534",
      account: "Orbital Logistics #535",
      date: "2026-07-03",
      method: "SEPA Direct",
      amount: 72000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1535",
      account: "Kinetix Bio #536",
      date: "2026-08-04",
      method: "Swift Transfer",
      amount: 19000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1536",
      account: "Arcturus Security #537",
      date: "2026-09-05",
      method: "ACH Wire",
      amount: 129000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1537",
      account: "Sovereign Energy #538",
      date: "2026-10-06",
      method: "Corporate Card",
      amount: 126000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1538",
      account: "Pulse Systems #539",
      date: "2026-11-07",
      method: "SEPA Direct",
      amount: 89000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1539",
      account: "Apex Technologies #540",
      date: "2026-01-08",
      method: "Swift Transfer",
      amount: 68000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1540",
      account: "Vertex Labs #541",
      date: "2026-02-09",
      method: "ACH Wire",
      amount: 93000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1541",
      account: "Helios Analytics #542",
      date: "2026-03-10",
      method: "Corporate Card",
      amount: 17000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1542",
      account: "Stratos Commerce #543",
      date: "2026-04-11",
      method: "SEPA Direct",
      amount: 45000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1543",
      account: "Quantum Cloud #544",
      date: "2026-05-12",
      method: "Swift Transfer",
      amount: 87000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1544",
      account: "Cobalt Dynamics #545",
      date: "2026-06-13",
      method: "ACH Wire",
      amount: 100000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1545",
      account: "Aether Networks #546",
      date: "2026-07-14",
      method: "Corporate Card",
      amount: 128000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1546",
      account: "Polaris Ventures #547",
      date: "2026-08-15",
      method: "SEPA Direct",
      amount: 70000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1547",
      account: "Meridian Capital #548",
      date: "2026-09-16",
      method: "Swift Transfer",
      amount: 101000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1548",
      account: "Vanguard Semiconductor #549",
      date: "2026-10-17",
      method: "ACH Wire",
      amount: 40000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1549",
      account: "Zenith Robotics #550",
      date: "2026-11-18",
      method: "Corporate Card",
      amount: 114000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1550",
      account: "Solstice Logistics #551",
      date: "2026-01-19",
      method: "SEPA Direct",
      amount: 40000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1551",
      account: "Nimbus Bio #552",
      date: "2026-02-20",
      method: "Swift Transfer",
      amount: 72000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1552",
      account: "Hyperion Security #553",
      date: "2026-03-21",
      method: "ACH Wire",
      amount: 25000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1553",
      account: "Catalyst Energy #554",
      date: "2026-04-22",
      method: "Corporate Card",
      amount: 84000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1554",
      account: "Orbital Systems #555",
      date: "2026-05-23",
      method: "SEPA Direct",
      amount: 95000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1555",
      account: "Kinetix Technologies #556",
      date: "2026-06-24",
      method: "Swift Transfer",
      amount: 137000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1556",
      account: "Arcturus Labs #557",
      date: "2026-07-25",
      method: "ACH Wire",
      amount: 69000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1557",
      account: "Sovereign Analytics #558",
      date: "2026-08-26",
      method: "Corporate Card",
      amount: 16000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1558",
      account: "Pulse Commerce #559",
      date: "2026-09-27",
      method: "SEPA Direct",
      amount: 48000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1559",
      account: "Apex Cloud #560",
      date: "2026-10-28",
      method: "Swift Transfer",
      amount: 126000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1560",
      account: "Vertex Dynamics #561",
      date: "2026-11-01",
      method: "ACH Wire",
      amount: 77000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1561",
      account: "Helios Networks #562",
      date: "2026-01-02",
      method: "Corporate Card",
      amount: 95000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1562",
      account: "Stratos Ventures #563",
      date: "2026-02-03",
      method: "SEPA Direct",
      amount: 40000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1563",
      account: "Quantum Capital #564",
      date: "2026-03-04",
      method: "Swift Transfer",
      amount: 88000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1564",
      account: "Cobalt Semiconductor #565",
      date: "2026-04-05",
      method: "ACH Wire",
      amount: 60000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1565",
      account: "Aether Robotics #566",
      date: "2026-05-06",
      method: "Corporate Card",
      amount: 26000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1566",
      account: "Polaris Logistics #567",
      date: "2026-06-07",
      method: "SEPA Direct",
      amount: 131000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1567",
      account: "Meridian Bio #568",
      date: "2026-07-08",
      method: "Swift Transfer",
      amount: 72000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1568",
      account: "Vanguard Security #569",
      date: "2026-08-09",
      method: "ACH Wire",
      amount: 136000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1569",
      account: "Zenith Energy #570",
      date: "2026-09-10",
      method: "Corporate Card",
      amount: 65000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1570",
      account: "Solstice Systems #571",
      date: "2026-10-11",
      method: "SEPA Direct",
      amount: 80000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1571",
      account: "Nimbus Technologies #572",
      date: "2026-11-12",
      method: "Swift Transfer",
      amount: 129000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1572",
      account: "Hyperion Labs #573",
      date: "2026-01-13",
      method: "ACH Wire",
      amount: 87000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1573",
      account: "Catalyst Analytics #574",
      date: "2026-02-14",
      method: "Corporate Card",
      amount: 35000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1574",
      account: "Orbital Commerce #575",
      date: "2026-03-15",
      method: "SEPA Direct",
      amount: 87000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1575",
      account: "Kinetix Cloud #576",
      date: "2026-04-16",
      method: "Swift Transfer",
      amount: 6000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1576",
      account: "Arcturus Dynamics #577",
      date: "2026-05-17",
      method: "ACH Wire",
      amount: 61000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1577",
      account: "Sovereign Networks #578",
      date: "2026-06-18",
      method: "Corporate Card",
      amount: 58000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1578",
      account: "Pulse Ventures #579",
      date: "2026-07-19",
      method: "SEPA Direct",
      amount: 45000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1579",
      account: "Apex Capital #580",
      date: "2026-08-20",
      method: "Swift Transfer",
      amount: 109000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1580",
      account: "Vertex Semiconductor #581",
      date: "2026-09-21",
      method: "ACH Wire",
      amount: 50000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1581",
      account: "Helios Robotics #582",
      date: "2026-10-22",
      method: "Corporate Card",
      amount: 46000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1582",
      account: "Stratos Logistics #583",
      date: "2026-11-23",
      method: "SEPA Direct",
      amount: 96000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1583",
      account: "Quantum Bio #584",
      date: "2026-01-24",
      method: "Swift Transfer",
      amount: 68000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1584",
      account: "Cobalt Security #585",
      date: "2026-02-25",
      method: "ACH Wire",
      amount: 132000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1585",
      account: "Aether Energy #586",
      date: "2026-03-26",
      method: "Corporate Card",
      amount: 108000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1586",
      account: "Polaris Systems #587",
      date: "2026-04-27",
      method: "SEPA Direct",
      amount: 50000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1587",
      account: "Meridian Technologies #588",
      date: "2026-05-28",
      method: "Swift Transfer",
      amount: 128000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1588",
      account: "Vanguard Labs #589",
      date: "2026-06-01",
      method: "ACH Wire",
      amount: 71000,
      currency: "USD",
      status: "Overdue"
    },
    {
      id: "INV-2026-1589",
      account: "Zenith Analytics #590",
      date: "2026-07-02",
      method: "Corporate Card",
      amount: 19000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1590",
      account: "Solstice Commerce #591",
      date: "2026-08-03",
      method: "SEPA Direct",
      amount: 59000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1591",
      account: "Nimbus Cloud #592",
      date: "2026-09-04",
      method: "Swift Transfer",
      amount: 83000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1592",
      account: "Hyperion Dynamics #593",
      date: "2026-10-05",
      method: "ACH Wire",
      amount: 17000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1593",
      account: "Catalyst Networks #594",
      date: "2026-11-06",
      method: "Corporate Card",
      amount: 68000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1594",
      account: "Orbital Ventures #595",
      date: "2026-01-07",
      method: "SEPA Direct",
      amount: 127000,
      currency: "USD",
      status: "Pending"
    },
    {
      id: "INV-2026-1595",
      account: "Kinetix Capital #596",
      date: "2026-02-08",
      method: "Swift Transfer",
      amount: 83000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1596",
      account: "Arcturus Semiconductor #597",
      date: "2026-03-09",
      method: "ACH Wire",
      amount: 23000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1597",
      account: "Sovereign Robotics #598",
      date: "2026-04-10",
      method: "Corporate Card",
      amount: 52000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1598",
      account: "Pulse Logistics #599",
      date: "2026-05-11",
      method: "SEPA Direct",
      amount: 134000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1599",
      account: "Apex Bio #600",
      date: "2026-06-12",
      method: "Swift Transfer",
      amount: 77000,
      currency: "USD",
      status: "Paid"
    },
    {
      id: "INV-2026-1600",
      account: "Vertex Dynamics #001",
      date: "2026-07-13",
      method: "ACH Wire",
      amount: 60000,
      currency: "USD",
      status: "Overdue"
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
