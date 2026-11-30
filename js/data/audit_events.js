/* ==========================================================================
   Security & Compliance Audit Trail Dataset (600 events)
   ========================================================================== */
(function (global) {
  'use strict';
  const Nexus = (global.Nexus = global.Nexus || {});
  Nexus.Data = Nexus.Data || {};
  Nexus.Data.auditEvents = [
    {
      id: "AUD-7001",
      timestamp: "2026-11-02 01:01:07",
      actor: "Arjun Rao",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.2.4.8",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0001"
    },
    {
      id: "AUD-7002",
      timestamp: "2026-11-03 02:02:14",
      actor: "Elena Rostova",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.3.7.15",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0002"
    },
    {
      id: "AUD-7003",
      timestamp: "2026-11-04 03:03:21",
      actor: "Marcus Vance",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.4.10.22",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0003"
    },
    {
      id: "AUD-7004",
      timestamp: "2026-11-05 04:04:28",
      actor: "Priya Nair",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.5.13.29",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0004"
    },
    {
      id: "AUD-7005",
      timestamp: "2026-11-06 05:05:35",
      actor: "Kenji Takahashi",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.6.16.36",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0005"
    },
    {
      id: "AUD-7006",
      timestamp: "2026-11-07 06:06:42",
      actor: "Sophia Chen",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.7.19.43",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0006"
    },
    {
      id: "AUD-7007",
      timestamp: "2026-11-08 07:07:49",
      actor: "Liam O'Connor",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.8.22.50",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0007"
    },
    {
      id: "AUD-7008",
      timestamp: "2026-11-09 08:08:56",
      actor: "Nadia Al-Mansoor",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.9.25.57",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0008"
    },
    {
      id: "AUD-7009",
      timestamp: "2026-11-10 09:09:03",
      actor: "Lucas Weber",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.10.28.64",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0009"
    },
    {
      id: "AUD-7010",
      timestamp: "2026-11-11 10:10:10",
      actor: "Ramya Sri",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.11.31.71",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0010"
    },
    {
      id: "AUD-7011",
      timestamp: "2026-11-12 11:11:17",
      actor: "Arjun Rao",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.12.34.78",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0011"
    },
    {
      id: "AUD-7012",
      timestamp: "2026-11-13 12:12:24",
      actor: "Elena Rostova",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.13.37.85",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0012"
    },
    {
      id: "AUD-7013",
      timestamp: "2026-11-14 13:13:31",
      actor: "Marcus Vance",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.14.40.92",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0013"
    },
    {
      id: "AUD-7014",
      timestamp: "2026-11-15 14:14:38",
      actor: "Priya Nair",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.15.43.99",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0014"
    },
    {
      id: "AUD-7015",
      timestamp: "2026-11-16 15:15:45",
      actor: "Kenji Takahashi",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.16.46.106",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0015"
    },
    {
      id: "AUD-7016",
      timestamp: "2026-11-17 16:16:52",
      actor: "Sophia Chen",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.17.49.113",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0016"
    },
    {
      id: "AUD-7017",
      timestamp: "2026-11-18 17:17:59",
      actor: "Liam O'Connor",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.18.52.120",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0017"
    },
    {
      id: "AUD-7018",
      timestamp: "2026-11-19 18:18:06",
      actor: "Nadia Al-Mansoor",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.19.55.127",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0018"
    },
    {
      id: "AUD-7019",
      timestamp: "2026-11-20 19:19:13",
      actor: "Lucas Weber",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.20.58.134",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0019"
    },
    {
      id: "AUD-7020",
      timestamp: "2026-11-21 20:20:20",
      actor: "Ramya Sri",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.21.61.141",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0020"
    },
    {
      id: "AUD-7021",
      timestamp: "2026-11-22 21:21:27",
      actor: "Arjun Rao",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.22.64.148",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0021"
    },
    {
      id: "AUD-7022",
      timestamp: "2026-11-23 22:22:34",
      actor: "Elena Rostova",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.23.67.155",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0022"
    },
    {
      id: "AUD-7023",
      timestamp: "2026-11-24 23:23:41",
      actor: "Marcus Vance",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.24.70.162",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0023"
    },
    {
      id: "AUD-7024",
      timestamp: "2026-11-25 00:24:48",
      actor: "Priya Nair",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.25.73.169",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0024"
    },
    {
      id: "AUD-7025",
      timestamp: "2026-11-26 01:25:55",
      actor: "Kenji Takahashi",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.26.76.176",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0025"
    },
    {
      id: "AUD-7026",
      timestamp: "2026-11-27 02:26:02",
      actor: "Sophia Chen",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.27.79.183",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0026"
    },
    {
      id: "AUD-7027",
      timestamp: "2026-11-28 03:27:09",
      actor: "Liam O'Connor",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.28.82.190",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0027"
    },
    {
      id: "AUD-7028",
      timestamp: "2026-11-01 04:28:16",
      actor: "Nadia Al-Mansoor",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.29.85.197",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0028"
    },
    {
      id: "AUD-7029",
      timestamp: "2026-11-02 05:29:23",
      actor: "Lucas Weber",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.30.88.204",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0029"
    },
    {
      id: "AUD-7030",
      timestamp: "2026-11-03 06:30:30",
      actor: "Ramya Sri",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.31.91.211",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0030"
    },
    {
      id: "AUD-7031",
      timestamp: "2026-11-04 07:31:37",
      actor: "Arjun Rao",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.32.94.218",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0031"
    },
    {
      id: "AUD-7032",
      timestamp: "2026-11-05 08:32:44",
      actor: "Elena Rostova",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.33.97.225",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0032"
    },
    {
      id: "AUD-7033",
      timestamp: "2026-11-06 09:33:51",
      actor: "Marcus Vance",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.34.100.232",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0033"
    },
    {
      id: "AUD-7034",
      timestamp: "2026-11-07 10:34:58",
      actor: "Priya Nair",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.35.103.239",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0034"
    },
    {
      id: "AUD-7035",
      timestamp: "2026-11-08 11:35:05",
      actor: "Kenji Takahashi",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.36.106.6",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0035"
    },
    {
      id: "AUD-7036",
      timestamp: "2026-11-09 12:36:12",
      actor: "Sophia Chen",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.37.109.13",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0036"
    },
    {
      id: "AUD-7037",
      timestamp: "2026-11-10 13:37:19",
      actor: "Liam O'Connor",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.38.112.20",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0037"
    },
    {
      id: "AUD-7038",
      timestamp: "2026-11-11 14:38:26",
      actor: "Nadia Al-Mansoor",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.39.115.27",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0038"
    },
    {
      id: "AUD-7039",
      timestamp: "2026-11-12 15:39:33",
      actor: "Lucas Weber",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.40.118.34",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0039"
    },
    {
      id: "AUD-7040",
      timestamp: "2026-11-13 16:40:40",
      actor: "Ramya Sri",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.41.121.41",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0040"
    },
    {
      id: "AUD-7041",
      timestamp: "2026-11-14 17:41:47",
      actor: "Arjun Rao",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.42.124.48",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0041"
    },
    {
      id: "AUD-7042",
      timestamp: "2026-11-15 18:42:54",
      actor: "Elena Rostova",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.43.127.55",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0042"
    },
    {
      id: "AUD-7043",
      timestamp: "2026-11-16 19:43:01",
      actor: "Marcus Vance",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.44.130.62",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0043"
    },
    {
      id: "AUD-7044",
      timestamp: "2026-11-17 20:44:08",
      actor: "Priya Nair",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.45.133.69",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0044"
    },
    {
      id: "AUD-7045",
      timestamp: "2026-11-18 21:45:15",
      actor: "Kenji Takahashi",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.46.136.76",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0045"
    },
    {
      id: "AUD-7046",
      timestamp: "2026-11-19 22:46:22",
      actor: "Sophia Chen",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.47.139.83",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0046"
    },
    {
      id: "AUD-7047",
      timestamp: "2026-11-20 23:47:29",
      actor: "Liam O'Connor",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.48.142.90",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0047"
    },
    {
      id: "AUD-7048",
      timestamp: "2026-11-21 00:48:36",
      actor: "Nadia Al-Mansoor",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.49.145.97",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0048"
    },
    {
      id: "AUD-7049",
      timestamp: "2026-11-22 01:49:43",
      actor: "Lucas Weber",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.50.148.104",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0049"
    },
    {
      id: "AUD-7050",
      timestamp: "2026-11-23 02:50:50",
      actor: "Ramya Sri",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.51.151.111",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0050"
    },
    {
      id: "AUD-7051",
      timestamp: "2026-11-24 03:51:57",
      actor: "Arjun Rao",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.52.154.118",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0051"
    },
    {
      id: "AUD-7052",
      timestamp: "2026-11-25 04:52:04",
      actor: "Elena Rostova",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.53.157.125",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0052"
    },
    {
      id: "AUD-7053",
      timestamp: "2026-11-26 05:53:11",
      actor: "Marcus Vance",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.54.160.132",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0053"
    },
    {
      id: "AUD-7054",
      timestamp: "2026-11-27 06:54:18",
      actor: "Priya Nair",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.55.163.139",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0054"
    },
    {
      id: "AUD-7055",
      timestamp: "2026-11-28 07:55:25",
      actor: "Kenji Takahashi",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.56.166.146",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0055"
    },
    {
      id: "AUD-7056",
      timestamp: "2026-11-01 08:56:32",
      actor: "Sophia Chen",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.57.169.153",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0056"
    },
    {
      id: "AUD-7057",
      timestamp: "2026-11-02 09:57:39",
      actor: "Liam O'Connor",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.58.172.160",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0057"
    },
    {
      id: "AUD-7058",
      timestamp: "2026-11-03 10:58:46",
      actor: "Nadia Al-Mansoor",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.59.175.167",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0058"
    },
    {
      id: "AUD-7059",
      timestamp: "2026-11-04 11:59:53",
      actor: "Lucas Weber",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.60.178.174",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0059"
    },
    {
      id: "AUD-7060",
      timestamp: "2026-11-05 12:00:00",
      actor: "Ramya Sri",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.61.181.181",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0060"
    },
    {
      id: "AUD-7061",
      timestamp: "2026-11-06 13:01:07",
      actor: "Arjun Rao",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.62.184.188",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0061"
    },
    {
      id: "AUD-7062",
      timestamp: "2026-11-07 14:02:14",
      actor: "Elena Rostova",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.63.187.195",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0062"
    },
    {
      id: "AUD-7063",
      timestamp: "2026-11-08 15:03:21",
      actor: "Marcus Vance",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.64.190.202",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0063"
    },
    {
      id: "AUD-7064",
      timestamp: "2026-11-09 16:04:28",
      actor: "Priya Nair",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.65.193.209",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0064"
    },
    {
      id: "AUD-7065",
      timestamp: "2026-11-10 17:05:35",
      actor: "Kenji Takahashi",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.66.196.216",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0065"
    },
    {
      id: "AUD-7066",
      timestamp: "2026-11-11 18:06:42",
      actor: "Sophia Chen",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.67.199.223",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0066"
    },
    {
      id: "AUD-7067",
      timestamp: "2026-11-12 19:07:49",
      actor: "Liam O'Connor",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.68.202.230",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0067"
    },
    {
      id: "AUD-7068",
      timestamp: "2026-11-13 20:08:56",
      actor: "Nadia Al-Mansoor",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.69.205.237",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0068"
    },
    {
      id: "AUD-7069",
      timestamp: "2026-11-14 21:09:03",
      actor: "Lucas Weber",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.70.208.4",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0069"
    },
    {
      id: "AUD-7070",
      timestamp: "2026-11-15 22:10:10",
      actor: "Ramya Sri",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.71.211.11",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0070"
    },
    {
      id: "AUD-7071",
      timestamp: "2026-11-16 23:11:17",
      actor: "Arjun Rao",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.72.214.18",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0071"
    },
    {
      id: "AUD-7072",
      timestamp: "2026-11-17 00:12:24",
      actor: "Elena Rostova",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.73.217.25",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0072"
    },
    {
      id: "AUD-7073",
      timestamp: "2026-11-18 01:13:31",
      actor: "Marcus Vance",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.74.220.32",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0073"
    },
    {
      id: "AUD-7074",
      timestamp: "2026-11-19 02:14:38",
      actor: "Priya Nair",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.75.223.39",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0074"
    },
    {
      id: "AUD-7075",
      timestamp: "2026-11-20 03:15:45",
      actor: "Kenji Takahashi",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.76.226.46",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0075"
    },
    {
      id: "AUD-7076",
      timestamp: "2026-11-21 04:16:52",
      actor: "Sophia Chen",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.77.229.53",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0076"
    },
    {
      id: "AUD-7077",
      timestamp: "2026-11-22 05:17:59",
      actor: "Liam O'Connor",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.78.232.60",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0077"
    },
    {
      id: "AUD-7078",
      timestamp: "2026-11-23 06:18:06",
      actor: "Nadia Al-Mansoor",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.79.235.67",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0078"
    },
    {
      id: "AUD-7079",
      timestamp: "2026-11-24 07:19:13",
      actor: "Lucas Weber",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.80.238.74",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0079"
    },
    {
      id: "AUD-7080",
      timestamp: "2026-11-25 08:20:20",
      actor: "Ramya Sri",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.81.1.81",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0080"
    },
    {
      id: "AUD-7081",
      timestamp: "2026-11-26 09:21:27",
      actor: "Arjun Rao",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.82.4.88",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0081"
    },
    {
      id: "AUD-7082",
      timestamp: "2026-11-27 10:22:34",
      actor: "Elena Rostova",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.83.7.95",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0082"
    },
    {
      id: "AUD-7083",
      timestamp: "2026-11-28 11:23:41",
      actor: "Marcus Vance",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.84.10.102",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0083"
    },
    {
      id: "AUD-7084",
      timestamp: "2026-11-01 12:24:48",
      actor: "Priya Nair",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.85.13.109",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0084"
    },
    {
      id: "AUD-7085",
      timestamp: "2026-11-02 13:25:55",
      actor: "Kenji Takahashi",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.86.16.116",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0085"
    },
    {
      id: "AUD-7086",
      timestamp: "2026-11-03 14:26:02",
      actor: "Sophia Chen",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.87.19.123",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0086"
    },
    {
      id: "AUD-7087",
      timestamp: "2026-11-04 15:27:09",
      actor: "Liam O'Connor",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.88.22.130",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0087"
    },
    {
      id: "AUD-7088",
      timestamp: "2026-11-05 16:28:16",
      actor: "Nadia Al-Mansoor",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.89.25.137",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0088"
    },
    {
      id: "AUD-7089",
      timestamp: "2026-11-06 17:29:23",
      actor: "Lucas Weber",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.90.28.144",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0089"
    },
    {
      id: "AUD-7090",
      timestamp: "2026-11-07 18:30:30",
      actor: "Ramya Sri",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.91.31.151",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0090"
    },
    {
      id: "AUD-7091",
      timestamp: "2026-11-08 19:31:37",
      actor: "Arjun Rao",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.92.34.158",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0091"
    },
    {
      id: "AUD-7092",
      timestamp: "2026-11-09 20:32:44",
      actor: "Elena Rostova",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.93.37.165",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0092"
    },
    {
      id: "AUD-7093",
      timestamp: "2026-11-10 21:33:51",
      actor: "Marcus Vance",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.94.40.172",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0093"
    },
    {
      id: "AUD-7094",
      timestamp: "2026-11-11 22:34:58",
      actor: "Priya Nair",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.95.43.179",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0094"
    },
    {
      id: "AUD-7095",
      timestamp: "2026-11-12 23:35:05",
      actor: "Kenji Takahashi",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.96.46.186",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0095"
    },
    {
      id: "AUD-7096",
      timestamp: "2026-11-13 00:36:12",
      actor: "Sophia Chen",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.97.49.193",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0096"
    },
    {
      id: "AUD-7097",
      timestamp: "2026-11-14 01:37:19",
      actor: "Liam O'Connor",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.98.52.200",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0097"
    },
    {
      id: "AUD-7098",
      timestamp: "2026-11-15 02:38:26",
      actor: "Nadia Al-Mansoor",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.99.55.207",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0098"
    },
    {
      id: "AUD-7099",
      timestamp: "2026-11-16 03:39:33",
      actor: "Lucas Weber",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.100.58.214",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0099"
    },
    {
      id: "AUD-7100",
      timestamp: "2026-11-17 04:40:40",
      actor: "Ramya Sri",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.101.61.221",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0100"
    },
    {
      id: "AUD-7101",
      timestamp: "2026-11-18 05:41:47",
      actor: "Arjun Rao",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.102.64.228",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0101"
    },
    {
      id: "AUD-7102",
      timestamp: "2026-11-19 06:42:54",
      actor: "Elena Rostova",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.103.67.235",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0102"
    },
    {
      id: "AUD-7103",
      timestamp: "2026-11-20 07:43:01",
      actor: "Marcus Vance",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.104.70.2",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0103"
    },
    {
      id: "AUD-7104",
      timestamp: "2026-11-21 08:44:08",
      actor: "Priya Nair",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.105.73.9",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0104"
    },
    {
      id: "AUD-7105",
      timestamp: "2026-11-22 09:45:15",
      actor: "Kenji Takahashi",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.106.76.16",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0105"
    },
    {
      id: "AUD-7106",
      timestamp: "2026-11-23 10:46:22",
      actor: "Sophia Chen",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.107.79.23",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0106"
    },
    {
      id: "AUD-7107",
      timestamp: "2026-11-24 11:47:29",
      actor: "Liam O'Connor",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.108.82.30",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0107"
    },
    {
      id: "AUD-7108",
      timestamp: "2026-11-25 12:48:36",
      actor: "Nadia Al-Mansoor",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.109.85.37",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0108"
    },
    {
      id: "AUD-7109",
      timestamp: "2026-11-26 13:49:43",
      actor: "Lucas Weber",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.110.88.44",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0109"
    },
    {
      id: "AUD-7110",
      timestamp: "2026-11-27 14:50:50",
      actor: "Ramya Sri",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.111.91.51",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0110"
    },
    {
      id: "AUD-7111",
      timestamp: "2026-11-28 15:51:57",
      actor: "Arjun Rao",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.112.94.58",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0111"
    },
    {
      id: "AUD-7112",
      timestamp: "2026-11-01 16:52:04",
      actor: "Elena Rostova",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.113.97.65",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0112"
    },
    {
      id: "AUD-7113",
      timestamp: "2026-11-02 17:53:11",
      actor: "Marcus Vance",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.114.100.72",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0113"
    },
    {
      id: "AUD-7114",
      timestamp: "2026-11-03 18:54:18",
      actor: "Priya Nair",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.115.103.79",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0114"
    },
    {
      id: "AUD-7115",
      timestamp: "2026-11-04 19:55:25",
      actor: "Kenji Takahashi",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.116.106.86",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0115"
    },
    {
      id: "AUD-7116",
      timestamp: "2026-11-05 20:56:32",
      actor: "Sophia Chen",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.117.109.93",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0116"
    },
    {
      id: "AUD-7117",
      timestamp: "2026-11-06 21:57:39",
      actor: "Liam O'Connor",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.118.112.100",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0117"
    },
    {
      id: "AUD-7118",
      timestamp: "2026-11-07 22:58:46",
      actor: "Nadia Al-Mansoor",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.119.115.107",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0118"
    },
    {
      id: "AUD-7119",
      timestamp: "2026-11-08 23:59:53",
      actor: "Lucas Weber",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.120.118.114",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0119"
    },
    {
      id: "AUD-7120",
      timestamp: "2026-11-09 00:00:00",
      actor: "Ramya Sri",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.121.121.121",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0120"
    },
    {
      id: "AUD-7121",
      timestamp: "2026-11-10 01:01:07",
      actor: "Arjun Rao",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.122.124.128",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0121"
    },
    {
      id: "AUD-7122",
      timestamp: "2026-11-11 02:02:14",
      actor: "Elena Rostova",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.123.127.135",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0122"
    },
    {
      id: "AUD-7123",
      timestamp: "2026-11-12 03:03:21",
      actor: "Marcus Vance",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.124.130.142",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0123"
    },
    {
      id: "AUD-7124",
      timestamp: "2026-11-13 04:04:28",
      actor: "Priya Nair",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.125.133.149",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0124"
    },
    {
      id: "AUD-7125",
      timestamp: "2026-11-14 05:05:35",
      actor: "Kenji Takahashi",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.126.136.156",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0125"
    },
    {
      id: "AUD-7126",
      timestamp: "2026-11-15 06:06:42",
      actor: "Sophia Chen",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.127.139.163",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0126"
    },
    {
      id: "AUD-7127",
      timestamp: "2026-11-16 07:07:49",
      actor: "Liam O'Connor",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.128.142.170",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0127"
    },
    {
      id: "AUD-7128",
      timestamp: "2026-11-17 08:08:56",
      actor: "Nadia Al-Mansoor",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.129.145.177",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0128"
    },
    {
      id: "AUD-7129",
      timestamp: "2026-11-18 09:09:03",
      actor: "Lucas Weber",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.130.148.184",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0129"
    },
    {
      id: "AUD-7130",
      timestamp: "2026-11-19 10:10:10",
      actor: "Ramya Sri",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.131.151.191",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0130"
    },
    {
      id: "AUD-7131",
      timestamp: "2026-11-20 11:11:17",
      actor: "Arjun Rao",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.132.154.198",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0131"
    },
    {
      id: "AUD-7132",
      timestamp: "2026-11-21 12:12:24",
      actor: "Elena Rostova",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.133.157.205",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0132"
    },
    {
      id: "AUD-7133",
      timestamp: "2026-11-22 13:13:31",
      actor: "Marcus Vance",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.134.160.212",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0133"
    },
    {
      id: "AUD-7134",
      timestamp: "2026-11-23 14:14:38",
      actor: "Priya Nair",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.135.163.219",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0134"
    },
    {
      id: "AUD-7135",
      timestamp: "2026-11-24 15:15:45",
      actor: "Kenji Takahashi",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.136.166.226",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0135"
    },
    {
      id: "AUD-7136",
      timestamp: "2026-11-25 16:16:52",
      actor: "Sophia Chen",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.137.169.233",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0136"
    },
    {
      id: "AUD-7137",
      timestamp: "2026-11-26 17:17:59",
      actor: "Liam O'Connor",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.138.172.240",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0137"
    },
    {
      id: "AUD-7138",
      timestamp: "2026-11-27 18:18:06",
      actor: "Nadia Al-Mansoor",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.139.175.7",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0138"
    },
    {
      id: "AUD-7139",
      timestamp: "2026-11-28 19:19:13",
      actor: "Lucas Weber",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.140.178.14",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0139"
    },
    {
      id: "AUD-7140",
      timestamp: "2026-11-01 20:20:20",
      actor: "Ramya Sri",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.141.181.21",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0140"
    },
    {
      id: "AUD-7141",
      timestamp: "2026-11-02 21:21:27",
      actor: "Arjun Rao",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.142.184.28",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0141"
    },
    {
      id: "AUD-7142",
      timestamp: "2026-11-03 22:22:34",
      actor: "Elena Rostova",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.143.187.35",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0142"
    },
    {
      id: "AUD-7143",
      timestamp: "2026-11-04 23:23:41",
      actor: "Marcus Vance",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.144.190.42",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0143"
    },
    {
      id: "AUD-7144",
      timestamp: "2026-11-05 00:24:48",
      actor: "Priya Nair",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.145.193.49",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0144"
    },
    {
      id: "AUD-7145",
      timestamp: "2026-11-06 01:25:55",
      actor: "Kenji Takahashi",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.146.196.56",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0145"
    },
    {
      id: "AUD-7146",
      timestamp: "2026-11-07 02:26:02",
      actor: "Sophia Chen",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.147.199.63",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0146"
    },
    {
      id: "AUD-7147",
      timestamp: "2026-11-08 03:27:09",
      actor: "Liam O'Connor",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.148.202.70",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0147"
    },
    {
      id: "AUD-7148",
      timestamp: "2026-11-09 04:28:16",
      actor: "Nadia Al-Mansoor",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.149.205.77",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0148"
    },
    {
      id: "AUD-7149",
      timestamp: "2026-11-10 05:29:23",
      actor: "Lucas Weber",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.150.208.84",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0149"
    },
    {
      id: "AUD-7150",
      timestamp: "2026-11-11 06:30:30",
      actor: "Ramya Sri",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.151.211.91",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0150"
    },
    {
      id: "AUD-7151",
      timestamp: "2026-11-12 07:31:37",
      actor: "Arjun Rao",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.152.214.98",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0151"
    },
    {
      id: "AUD-7152",
      timestamp: "2026-11-13 08:32:44",
      actor: "Elena Rostova",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.153.217.105",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0152"
    },
    {
      id: "AUD-7153",
      timestamp: "2026-11-14 09:33:51",
      actor: "Marcus Vance",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.154.220.112",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0153"
    },
    {
      id: "AUD-7154",
      timestamp: "2026-11-15 10:34:58",
      actor: "Priya Nair",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.155.223.119",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0154"
    },
    {
      id: "AUD-7155",
      timestamp: "2026-11-16 11:35:05",
      actor: "Kenji Takahashi",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.156.226.126",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0155"
    },
    {
      id: "AUD-7156",
      timestamp: "2026-11-17 12:36:12",
      actor: "Sophia Chen",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.157.229.133",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0156"
    },
    {
      id: "AUD-7157",
      timestamp: "2026-11-18 13:37:19",
      actor: "Liam O'Connor",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.158.232.140",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0157"
    },
    {
      id: "AUD-7158",
      timestamp: "2026-11-19 14:38:26",
      actor: "Nadia Al-Mansoor",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.159.235.147",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0158"
    },
    {
      id: "AUD-7159",
      timestamp: "2026-11-20 15:39:33",
      actor: "Lucas Weber",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.160.238.154",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0159"
    },
    {
      id: "AUD-7160",
      timestamp: "2026-11-21 16:40:40",
      actor: "Ramya Sri",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.161.1.161",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0160"
    },
    {
      id: "AUD-7161",
      timestamp: "2026-11-22 17:41:47",
      actor: "Arjun Rao",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.162.4.168",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0161"
    },
    {
      id: "AUD-7162",
      timestamp: "2026-11-23 18:42:54",
      actor: "Elena Rostova",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.163.7.175",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0162"
    },
    {
      id: "AUD-7163",
      timestamp: "2026-11-24 19:43:01",
      actor: "Marcus Vance",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.164.10.182",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0163"
    },
    {
      id: "AUD-7164",
      timestamp: "2026-11-25 20:44:08",
      actor: "Priya Nair",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.165.13.189",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0164"
    },
    {
      id: "AUD-7165",
      timestamp: "2026-11-26 21:45:15",
      actor: "Kenji Takahashi",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.166.16.196",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0165"
    },
    {
      id: "AUD-7166",
      timestamp: "2026-11-27 22:46:22",
      actor: "Sophia Chen",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.167.19.203",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0166"
    },
    {
      id: "AUD-7167",
      timestamp: "2026-11-28 23:47:29",
      actor: "Liam O'Connor",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.168.22.210",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0167"
    },
    {
      id: "AUD-7168",
      timestamp: "2026-11-01 00:48:36",
      actor: "Nadia Al-Mansoor",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.169.25.217",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0168"
    },
    {
      id: "AUD-7169",
      timestamp: "2026-11-02 01:49:43",
      actor: "Lucas Weber",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.170.28.224",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0169"
    },
    {
      id: "AUD-7170",
      timestamp: "2026-11-03 02:50:50",
      actor: "Ramya Sri",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.171.31.231",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0170"
    },
    {
      id: "AUD-7171",
      timestamp: "2026-11-04 03:51:57",
      actor: "Arjun Rao",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.172.34.238",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0171"
    },
    {
      id: "AUD-7172",
      timestamp: "2026-11-05 04:52:04",
      actor: "Elena Rostova",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.173.37.5",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0172"
    },
    {
      id: "AUD-7173",
      timestamp: "2026-11-06 05:53:11",
      actor: "Marcus Vance",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.174.40.12",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0173"
    },
    {
      id: "AUD-7174",
      timestamp: "2026-11-07 06:54:18",
      actor: "Priya Nair",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.175.43.19",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0174"
    },
    {
      id: "AUD-7175",
      timestamp: "2026-11-08 07:55:25",
      actor: "Kenji Takahashi",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.176.46.26",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0175"
    },
    {
      id: "AUD-7176",
      timestamp: "2026-11-09 08:56:32",
      actor: "Sophia Chen",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.177.49.33",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0176"
    },
    {
      id: "AUD-7177",
      timestamp: "2026-11-10 09:57:39",
      actor: "Liam O'Connor",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.178.52.40",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0177"
    },
    {
      id: "AUD-7178",
      timestamp: "2026-11-11 10:58:46",
      actor: "Nadia Al-Mansoor",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.179.55.47",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0178"
    },
    {
      id: "AUD-7179",
      timestamp: "2026-11-12 11:59:53",
      actor: "Lucas Weber",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.180.58.54",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0179"
    },
    {
      id: "AUD-7180",
      timestamp: "2026-11-13 12:00:00",
      actor: "Ramya Sri",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.181.61.61",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0180"
    },
    {
      id: "AUD-7181",
      timestamp: "2026-11-14 13:01:07",
      actor: "Arjun Rao",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.182.64.68",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0181"
    },
    {
      id: "AUD-7182",
      timestamp: "2026-11-15 14:02:14",
      actor: "Elena Rostova",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.183.67.75",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0182"
    },
    {
      id: "AUD-7183",
      timestamp: "2026-11-16 15:03:21",
      actor: "Marcus Vance",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.184.70.82",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0183"
    },
    {
      id: "AUD-7184",
      timestamp: "2026-11-17 16:04:28",
      actor: "Priya Nair",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.185.73.89",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0184"
    },
    {
      id: "AUD-7185",
      timestamp: "2026-11-18 17:05:35",
      actor: "Kenji Takahashi",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.186.76.96",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0185"
    },
    {
      id: "AUD-7186",
      timestamp: "2026-11-19 18:06:42",
      actor: "Sophia Chen",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.187.79.103",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0186"
    },
    {
      id: "AUD-7187",
      timestamp: "2026-11-20 19:07:49",
      actor: "Liam O'Connor",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.188.82.110",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0187"
    },
    {
      id: "AUD-7188",
      timestamp: "2026-11-21 20:08:56",
      actor: "Nadia Al-Mansoor",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.189.85.117",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0188"
    },
    {
      id: "AUD-7189",
      timestamp: "2026-11-22 21:09:03",
      actor: "Lucas Weber",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.190.88.124",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0189"
    },
    {
      id: "AUD-7190",
      timestamp: "2026-11-23 22:10:10",
      actor: "Ramya Sri",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.191.91.131",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0190"
    },
    {
      id: "AUD-7191",
      timestamp: "2026-11-24 23:11:17",
      actor: "Arjun Rao",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.192.94.138",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0191"
    },
    {
      id: "AUD-7192",
      timestamp: "2026-11-25 00:12:24",
      actor: "Elena Rostova",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.193.97.145",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0192"
    },
    {
      id: "AUD-7193",
      timestamp: "2026-11-26 01:13:31",
      actor: "Marcus Vance",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.194.100.152",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0193"
    },
    {
      id: "AUD-7194",
      timestamp: "2026-11-27 02:14:38",
      actor: "Priya Nair",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.195.103.159",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0194"
    },
    {
      id: "AUD-7195",
      timestamp: "2026-11-28 03:15:45",
      actor: "Kenji Takahashi",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.196.106.166",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0195"
    },
    {
      id: "AUD-7196",
      timestamp: "2026-11-01 04:16:52",
      actor: "Sophia Chen",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.197.109.173",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0196"
    },
    {
      id: "AUD-7197",
      timestamp: "2026-11-02 05:17:59",
      actor: "Liam O'Connor",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.198.112.180",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0197"
    },
    {
      id: "AUD-7198",
      timestamp: "2026-11-03 06:18:06",
      actor: "Nadia Al-Mansoor",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.199.115.187",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0198"
    },
    {
      id: "AUD-7199",
      timestamp: "2026-11-04 07:19:13",
      actor: "Lucas Weber",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.200.118.194",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0199"
    },
    {
      id: "AUD-7200",
      timestamp: "2026-11-05 08:20:20",
      actor: "Ramya Sri",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.201.121.201",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0200"
    },
    {
      id: "AUD-7201",
      timestamp: "2026-11-06 09:21:27",
      actor: "Arjun Rao",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.202.124.208",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0201"
    },
    {
      id: "AUD-7202",
      timestamp: "2026-11-07 10:22:34",
      actor: "Elena Rostova",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.203.127.215",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0202"
    },
    {
      id: "AUD-7203",
      timestamp: "2026-11-08 11:23:41",
      actor: "Marcus Vance",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.204.130.222",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0203"
    },
    {
      id: "AUD-7204",
      timestamp: "2026-11-09 12:24:48",
      actor: "Priya Nair",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.205.133.229",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0204"
    },
    {
      id: "AUD-7205",
      timestamp: "2026-11-10 13:25:55",
      actor: "Kenji Takahashi",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.206.136.236",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0205"
    },
    {
      id: "AUD-7206",
      timestamp: "2026-11-11 14:26:02",
      actor: "Sophia Chen",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.207.139.3",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0206"
    },
    {
      id: "AUD-7207",
      timestamp: "2026-11-12 15:27:09",
      actor: "Liam O'Connor",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.208.142.10",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0207"
    },
    {
      id: "AUD-7208",
      timestamp: "2026-11-13 16:28:16",
      actor: "Nadia Al-Mansoor",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.209.145.17",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0208"
    },
    {
      id: "AUD-7209",
      timestamp: "2026-11-14 17:29:23",
      actor: "Lucas Weber",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.210.148.24",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0209"
    },
    {
      id: "AUD-7210",
      timestamp: "2026-11-15 18:30:30",
      actor: "Ramya Sri",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.211.151.31",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0210"
    },
    {
      id: "AUD-7211",
      timestamp: "2026-11-16 19:31:37",
      actor: "Arjun Rao",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.212.154.38",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0211"
    },
    {
      id: "AUD-7212",
      timestamp: "2026-11-17 20:32:44",
      actor: "Elena Rostova",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.213.157.45",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0212"
    },
    {
      id: "AUD-7213",
      timestamp: "2026-11-18 21:33:51",
      actor: "Marcus Vance",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.214.160.52",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0213"
    },
    {
      id: "AUD-7214",
      timestamp: "2026-11-19 22:34:58",
      actor: "Priya Nair",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.215.163.59",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0214"
    },
    {
      id: "AUD-7215",
      timestamp: "2026-11-20 23:35:05",
      actor: "Kenji Takahashi",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.216.166.66",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0215"
    },
    {
      id: "AUD-7216",
      timestamp: "2026-11-21 00:36:12",
      actor: "Sophia Chen",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.217.169.73",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0216"
    },
    {
      id: "AUD-7217",
      timestamp: "2026-11-22 01:37:19",
      actor: "Liam O'Connor",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.218.172.80",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0217"
    },
    {
      id: "AUD-7218",
      timestamp: "2026-11-23 02:38:26",
      actor: "Nadia Al-Mansoor",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.219.175.87",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0218"
    },
    {
      id: "AUD-7219",
      timestamp: "2026-11-24 03:39:33",
      actor: "Lucas Weber",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.220.178.94",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0219"
    },
    {
      id: "AUD-7220",
      timestamp: "2026-11-25 04:40:40",
      actor: "Ramya Sri",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.221.181.101",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0220"
    },
    {
      id: "AUD-7221",
      timestamp: "2026-11-26 05:41:47",
      actor: "Arjun Rao",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.222.184.108",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0221"
    },
    {
      id: "AUD-7222",
      timestamp: "2026-11-27 06:42:54",
      actor: "Elena Rostova",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.223.187.115",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0222"
    },
    {
      id: "AUD-7223",
      timestamp: "2026-11-28 07:43:01",
      actor: "Marcus Vance",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.224.190.122",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0223"
    },
    {
      id: "AUD-7224",
      timestamp: "2026-11-01 08:44:08",
      actor: "Priya Nair",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.225.193.129",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0224"
    },
    {
      id: "AUD-7225",
      timestamp: "2026-11-02 09:45:15",
      actor: "Kenji Takahashi",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.226.196.136",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0225"
    },
    {
      id: "AUD-7226",
      timestamp: "2026-11-03 10:46:22",
      actor: "Sophia Chen",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.227.199.143",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0226"
    },
    {
      id: "AUD-7227",
      timestamp: "2026-11-04 11:47:29",
      actor: "Liam O'Connor",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.228.202.150",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0227"
    },
    {
      id: "AUD-7228",
      timestamp: "2026-11-05 12:48:36",
      actor: "Nadia Al-Mansoor",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.229.205.157",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0228"
    },
    {
      id: "AUD-7229",
      timestamp: "2026-11-06 13:49:43",
      actor: "Lucas Weber",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.230.208.164",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0229"
    },
    {
      id: "AUD-7230",
      timestamp: "2026-11-07 14:50:50",
      actor: "Ramya Sri",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.231.211.171",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0230"
    },
    {
      id: "AUD-7231",
      timestamp: "2026-11-08 15:51:57",
      actor: "Arjun Rao",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.232.214.178",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0231"
    },
    {
      id: "AUD-7232",
      timestamp: "2026-11-09 16:52:04",
      actor: "Elena Rostova",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.233.217.185",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0232"
    },
    {
      id: "AUD-7233",
      timestamp: "2026-11-10 17:53:11",
      actor: "Marcus Vance",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.234.220.192",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0233"
    },
    {
      id: "AUD-7234",
      timestamp: "2026-11-11 18:54:18",
      actor: "Priya Nair",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.235.223.199",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0234"
    },
    {
      id: "AUD-7235",
      timestamp: "2026-11-12 19:55:25",
      actor: "Kenji Takahashi",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.236.226.206",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0235"
    },
    {
      id: "AUD-7236",
      timestamp: "2026-11-13 20:56:32",
      actor: "Sophia Chen",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.237.229.213",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0236"
    },
    {
      id: "AUD-7237",
      timestamp: "2026-11-14 21:57:39",
      actor: "Liam O'Connor",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.238.232.220",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0237"
    },
    {
      id: "AUD-7238",
      timestamp: "2026-11-15 22:58:46",
      actor: "Nadia Al-Mansoor",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.239.235.227",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0238"
    },
    {
      id: "AUD-7239",
      timestamp: "2026-11-16 23:59:53",
      actor: "Lucas Weber",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.240.238.234",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0239"
    },
    {
      id: "AUD-7240",
      timestamp: "2026-11-17 00:00:00",
      actor: "Ramya Sri",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.1.1.1",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0240"
    },
    {
      id: "AUD-7241",
      timestamp: "2026-11-18 01:01:07",
      actor: "Arjun Rao",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.2.4.8",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0241"
    },
    {
      id: "AUD-7242",
      timestamp: "2026-11-19 02:02:14",
      actor: "Elena Rostova",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.3.7.15",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0242"
    },
    {
      id: "AUD-7243",
      timestamp: "2026-11-20 03:03:21",
      actor: "Marcus Vance",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.4.10.22",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0243"
    },
    {
      id: "AUD-7244",
      timestamp: "2026-11-21 04:04:28",
      actor: "Priya Nair",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.5.13.29",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0244"
    },
    {
      id: "AUD-7245",
      timestamp: "2026-11-22 05:05:35",
      actor: "Kenji Takahashi",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.6.16.36",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0245"
    },
    {
      id: "AUD-7246",
      timestamp: "2026-11-23 06:06:42",
      actor: "Sophia Chen",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.7.19.43",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0246"
    },
    {
      id: "AUD-7247",
      timestamp: "2026-11-24 07:07:49",
      actor: "Liam O'Connor",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.8.22.50",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0247"
    },
    {
      id: "AUD-7248",
      timestamp: "2026-11-25 08:08:56",
      actor: "Nadia Al-Mansoor",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.9.25.57",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0248"
    },
    {
      id: "AUD-7249",
      timestamp: "2026-11-26 09:09:03",
      actor: "Lucas Weber",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.10.28.64",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0249"
    },
    {
      id: "AUD-7250",
      timestamp: "2026-11-27 10:10:10",
      actor: "Ramya Sri",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.11.31.71",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0250"
    },
    {
      id: "AUD-7251",
      timestamp: "2026-11-28 11:11:17",
      actor: "Arjun Rao",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.12.34.78",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0251"
    },
    {
      id: "AUD-7252",
      timestamp: "2026-11-01 12:12:24",
      actor: "Elena Rostova",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.13.37.85",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0252"
    },
    {
      id: "AUD-7253",
      timestamp: "2026-11-02 13:13:31",
      actor: "Marcus Vance",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.14.40.92",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0253"
    },
    {
      id: "AUD-7254",
      timestamp: "2026-11-03 14:14:38",
      actor: "Priya Nair",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.15.43.99",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0254"
    },
    {
      id: "AUD-7255",
      timestamp: "2026-11-04 15:15:45",
      actor: "Kenji Takahashi",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.16.46.106",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0255"
    },
    {
      id: "AUD-7256",
      timestamp: "2026-11-05 16:16:52",
      actor: "Sophia Chen",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.17.49.113",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0256"
    },
    {
      id: "AUD-7257",
      timestamp: "2026-11-06 17:17:59",
      actor: "Liam O'Connor",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.18.52.120",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0257"
    },
    {
      id: "AUD-7258",
      timestamp: "2026-11-07 18:18:06",
      actor: "Nadia Al-Mansoor",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.19.55.127",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0258"
    },
    {
      id: "AUD-7259",
      timestamp: "2026-11-08 19:19:13",
      actor: "Lucas Weber",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.20.58.134",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0259"
    },
    {
      id: "AUD-7260",
      timestamp: "2026-11-09 20:20:20",
      actor: "Ramya Sri",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.21.61.141",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0260"
    },
    {
      id: "AUD-7261",
      timestamp: "2026-11-10 21:21:27",
      actor: "Arjun Rao",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.22.64.148",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0261"
    },
    {
      id: "AUD-7262",
      timestamp: "2026-11-11 22:22:34",
      actor: "Elena Rostova",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.23.67.155",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0262"
    },
    {
      id: "AUD-7263",
      timestamp: "2026-11-12 23:23:41",
      actor: "Marcus Vance",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.24.70.162",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0263"
    },
    {
      id: "AUD-7264",
      timestamp: "2026-11-13 00:24:48",
      actor: "Priya Nair",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.25.73.169",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0264"
    },
    {
      id: "AUD-7265",
      timestamp: "2026-11-14 01:25:55",
      actor: "Kenji Takahashi",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.26.76.176",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0265"
    },
    {
      id: "AUD-7266",
      timestamp: "2026-11-15 02:26:02",
      actor: "Sophia Chen",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.27.79.183",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0266"
    },
    {
      id: "AUD-7267",
      timestamp: "2026-11-16 03:27:09",
      actor: "Liam O'Connor",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.28.82.190",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0267"
    },
    {
      id: "AUD-7268",
      timestamp: "2026-11-17 04:28:16",
      actor: "Nadia Al-Mansoor",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.29.85.197",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0268"
    },
    {
      id: "AUD-7269",
      timestamp: "2026-11-18 05:29:23",
      actor: "Lucas Weber",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.30.88.204",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0269"
    },
    {
      id: "AUD-7270",
      timestamp: "2026-11-19 06:30:30",
      actor: "Ramya Sri",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.31.91.211",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0270"
    },
    {
      id: "AUD-7271",
      timestamp: "2026-11-20 07:31:37",
      actor: "Arjun Rao",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.32.94.218",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0271"
    },
    {
      id: "AUD-7272",
      timestamp: "2026-11-21 08:32:44",
      actor: "Elena Rostova",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.33.97.225",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0272"
    },
    {
      id: "AUD-7273",
      timestamp: "2026-11-22 09:33:51",
      actor: "Marcus Vance",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.34.100.232",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0273"
    },
    {
      id: "AUD-7274",
      timestamp: "2026-11-23 10:34:58",
      actor: "Priya Nair",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.35.103.239",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0274"
    },
    {
      id: "AUD-7275",
      timestamp: "2026-11-24 11:35:05",
      actor: "Kenji Takahashi",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.36.106.6",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0275"
    },
    {
      id: "AUD-7276",
      timestamp: "2026-11-25 12:36:12",
      actor: "Sophia Chen",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.37.109.13",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0276"
    },
    {
      id: "AUD-7277",
      timestamp: "2026-11-26 13:37:19",
      actor: "Liam O'Connor",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.38.112.20",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0277"
    },
    {
      id: "AUD-7278",
      timestamp: "2026-11-27 14:38:26",
      actor: "Nadia Al-Mansoor",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.39.115.27",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0278"
    },
    {
      id: "AUD-7279",
      timestamp: "2026-11-28 15:39:33",
      actor: "Lucas Weber",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.40.118.34",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0279"
    },
    {
      id: "AUD-7280",
      timestamp: "2026-11-01 16:40:40",
      actor: "Ramya Sri",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.41.121.41",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0280"
    },
    {
      id: "AUD-7281",
      timestamp: "2026-11-02 17:41:47",
      actor: "Arjun Rao",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.42.124.48",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0281"
    },
    {
      id: "AUD-7282",
      timestamp: "2026-11-03 18:42:54",
      actor: "Elena Rostova",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.43.127.55",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0282"
    },
    {
      id: "AUD-7283",
      timestamp: "2026-11-04 19:43:01",
      actor: "Marcus Vance",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.44.130.62",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0283"
    },
    {
      id: "AUD-7284",
      timestamp: "2026-11-05 20:44:08",
      actor: "Priya Nair",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.45.133.69",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0284"
    },
    {
      id: "AUD-7285",
      timestamp: "2026-11-06 21:45:15",
      actor: "Kenji Takahashi",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.46.136.76",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0285"
    },
    {
      id: "AUD-7286",
      timestamp: "2026-11-07 22:46:22",
      actor: "Sophia Chen",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.47.139.83",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0286"
    },
    {
      id: "AUD-7287",
      timestamp: "2026-11-08 23:47:29",
      actor: "Liam O'Connor",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.48.142.90",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0287"
    },
    {
      id: "AUD-7288",
      timestamp: "2026-11-09 00:48:36",
      actor: "Nadia Al-Mansoor",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.49.145.97",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0288"
    },
    {
      id: "AUD-7289",
      timestamp: "2026-11-10 01:49:43",
      actor: "Lucas Weber",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.50.148.104",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0289"
    },
    {
      id: "AUD-7290",
      timestamp: "2026-11-11 02:50:50",
      actor: "Ramya Sri",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.51.151.111",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0290"
    },
    {
      id: "AUD-7291",
      timestamp: "2026-11-12 03:51:57",
      actor: "Arjun Rao",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.52.154.118",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0291"
    },
    {
      id: "AUD-7292",
      timestamp: "2026-11-13 04:52:04",
      actor: "Elena Rostova",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.53.157.125",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0292"
    },
    {
      id: "AUD-7293",
      timestamp: "2026-11-14 05:53:11",
      actor: "Marcus Vance",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.54.160.132",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0293"
    },
    {
      id: "AUD-7294",
      timestamp: "2026-11-15 06:54:18",
      actor: "Priya Nair",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.55.163.139",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0294"
    },
    {
      id: "AUD-7295",
      timestamp: "2026-11-16 07:55:25",
      actor: "Kenji Takahashi",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.56.166.146",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0295"
    },
    {
      id: "AUD-7296",
      timestamp: "2026-11-17 08:56:32",
      actor: "Sophia Chen",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.57.169.153",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0296"
    },
    {
      id: "AUD-7297",
      timestamp: "2026-11-18 09:57:39",
      actor: "Liam O'Connor",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.58.172.160",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0297"
    },
    {
      id: "AUD-7298",
      timestamp: "2026-11-19 10:58:46",
      actor: "Nadia Al-Mansoor",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.59.175.167",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0298"
    },
    {
      id: "AUD-7299",
      timestamp: "2026-11-20 11:59:53",
      actor: "Lucas Weber",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.60.178.174",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0299"
    },
    {
      id: "AUD-7300",
      timestamp: "2026-11-21 12:00:00",
      actor: "Ramya Sri",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.61.181.181",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0300"
    },
    {
      id: "AUD-7301",
      timestamp: "2026-11-22 13:01:07",
      actor: "Arjun Rao",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.62.184.188",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0301"
    },
    {
      id: "AUD-7302",
      timestamp: "2026-11-23 14:02:14",
      actor: "Elena Rostova",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.63.187.195",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0302"
    },
    {
      id: "AUD-7303",
      timestamp: "2026-11-24 15:03:21",
      actor: "Marcus Vance",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.64.190.202",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0303"
    },
    {
      id: "AUD-7304",
      timestamp: "2026-11-25 16:04:28",
      actor: "Priya Nair",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.65.193.209",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0304"
    },
    {
      id: "AUD-7305",
      timestamp: "2026-11-26 17:05:35",
      actor: "Kenji Takahashi",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.66.196.216",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0305"
    },
    {
      id: "AUD-7306",
      timestamp: "2026-11-27 18:06:42",
      actor: "Sophia Chen",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.67.199.223",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0306"
    },
    {
      id: "AUD-7307",
      timestamp: "2026-11-28 19:07:49",
      actor: "Liam O'Connor",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.68.202.230",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0307"
    },
    {
      id: "AUD-7308",
      timestamp: "2026-11-01 20:08:56",
      actor: "Nadia Al-Mansoor",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.69.205.237",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0308"
    },
    {
      id: "AUD-7309",
      timestamp: "2026-11-02 21:09:03",
      actor: "Lucas Weber",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.70.208.4",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0309"
    },
    {
      id: "AUD-7310",
      timestamp: "2026-11-03 22:10:10",
      actor: "Ramya Sri",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.71.211.11",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0310"
    },
    {
      id: "AUD-7311",
      timestamp: "2026-11-04 23:11:17",
      actor: "Arjun Rao",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.72.214.18",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0311"
    },
    {
      id: "AUD-7312",
      timestamp: "2026-11-05 00:12:24",
      actor: "Elena Rostova",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.73.217.25",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0312"
    },
    {
      id: "AUD-7313",
      timestamp: "2026-11-06 01:13:31",
      actor: "Marcus Vance",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.74.220.32",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0313"
    },
    {
      id: "AUD-7314",
      timestamp: "2026-11-07 02:14:38",
      actor: "Priya Nair",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.75.223.39",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0314"
    },
    {
      id: "AUD-7315",
      timestamp: "2026-11-08 03:15:45",
      actor: "Kenji Takahashi",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.76.226.46",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0315"
    },
    {
      id: "AUD-7316",
      timestamp: "2026-11-09 04:16:52",
      actor: "Sophia Chen",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.77.229.53",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0316"
    },
    {
      id: "AUD-7317",
      timestamp: "2026-11-10 05:17:59",
      actor: "Liam O'Connor",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.78.232.60",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0317"
    },
    {
      id: "AUD-7318",
      timestamp: "2026-11-11 06:18:06",
      actor: "Nadia Al-Mansoor",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.79.235.67",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0318"
    },
    {
      id: "AUD-7319",
      timestamp: "2026-11-12 07:19:13",
      actor: "Lucas Weber",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.80.238.74",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0319"
    },
    {
      id: "AUD-7320",
      timestamp: "2026-11-13 08:20:20",
      actor: "Ramya Sri",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.81.1.81",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0320"
    },
    {
      id: "AUD-7321",
      timestamp: "2026-11-14 09:21:27",
      actor: "Arjun Rao",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.82.4.88",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0321"
    },
    {
      id: "AUD-7322",
      timestamp: "2026-11-15 10:22:34",
      actor: "Elena Rostova",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.83.7.95",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0322"
    },
    {
      id: "AUD-7323",
      timestamp: "2026-11-16 11:23:41",
      actor: "Marcus Vance",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.84.10.102",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0323"
    },
    {
      id: "AUD-7324",
      timestamp: "2026-11-17 12:24:48",
      actor: "Priya Nair",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.85.13.109",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0324"
    },
    {
      id: "AUD-7325",
      timestamp: "2026-11-18 13:25:55",
      actor: "Kenji Takahashi",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.86.16.116",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0325"
    },
    {
      id: "AUD-7326",
      timestamp: "2026-11-19 14:26:02",
      actor: "Sophia Chen",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.87.19.123",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0326"
    },
    {
      id: "AUD-7327",
      timestamp: "2026-11-20 15:27:09",
      actor: "Liam O'Connor",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.88.22.130",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0327"
    },
    {
      id: "AUD-7328",
      timestamp: "2026-11-21 16:28:16",
      actor: "Nadia Al-Mansoor",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.89.25.137",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0328"
    },
    {
      id: "AUD-7329",
      timestamp: "2026-11-22 17:29:23",
      actor: "Lucas Weber",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.90.28.144",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0329"
    },
    {
      id: "AUD-7330",
      timestamp: "2026-11-23 18:30:30",
      actor: "Ramya Sri",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.91.31.151",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0330"
    },
    {
      id: "AUD-7331",
      timestamp: "2026-11-24 19:31:37",
      actor: "Arjun Rao",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.92.34.158",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0331"
    },
    {
      id: "AUD-7332",
      timestamp: "2026-11-25 20:32:44",
      actor: "Elena Rostova",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.93.37.165",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0332"
    },
    {
      id: "AUD-7333",
      timestamp: "2026-11-26 21:33:51",
      actor: "Marcus Vance",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.94.40.172",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0333"
    },
    {
      id: "AUD-7334",
      timestamp: "2026-11-27 22:34:58",
      actor: "Priya Nair",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.95.43.179",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0334"
    },
    {
      id: "AUD-7335",
      timestamp: "2026-11-28 23:35:05",
      actor: "Kenji Takahashi",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.96.46.186",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0335"
    },
    {
      id: "AUD-7336",
      timestamp: "2026-11-01 00:36:12",
      actor: "Sophia Chen",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.97.49.193",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0336"
    },
    {
      id: "AUD-7337",
      timestamp: "2026-11-02 01:37:19",
      actor: "Liam O'Connor",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.98.52.200",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0337"
    },
    {
      id: "AUD-7338",
      timestamp: "2026-11-03 02:38:26",
      actor: "Nadia Al-Mansoor",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.99.55.207",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0338"
    },
    {
      id: "AUD-7339",
      timestamp: "2026-11-04 03:39:33",
      actor: "Lucas Weber",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.100.58.214",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0339"
    },
    {
      id: "AUD-7340",
      timestamp: "2026-11-05 04:40:40",
      actor: "Ramya Sri",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.101.61.221",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0340"
    },
    {
      id: "AUD-7341",
      timestamp: "2026-11-06 05:41:47",
      actor: "Arjun Rao",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.102.64.228",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0341"
    },
    {
      id: "AUD-7342",
      timestamp: "2026-11-07 06:42:54",
      actor: "Elena Rostova",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.103.67.235",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0342"
    },
    {
      id: "AUD-7343",
      timestamp: "2026-11-08 07:43:01",
      actor: "Marcus Vance",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.104.70.2",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0343"
    },
    {
      id: "AUD-7344",
      timestamp: "2026-11-09 08:44:08",
      actor: "Priya Nair",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.105.73.9",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0344"
    },
    {
      id: "AUD-7345",
      timestamp: "2026-11-10 09:45:15",
      actor: "Kenji Takahashi",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.106.76.16",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0345"
    },
    {
      id: "AUD-7346",
      timestamp: "2026-11-11 10:46:22",
      actor: "Sophia Chen",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.107.79.23",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0346"
    },
    {
      id: "AUD-7347",
      timestamp: "2026-11-12 11:47:29",
      actor: "Liam O'Connor",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.108.82.30",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0347"
    },
    {
      id: "AUD-7348",
      timestamp: "2026-11-13 12:48:36",
      actor: "Nadia Al-Mansoor",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.109.85.37",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0348"
    },
    {
      id: "AUD-7349",
      timestamp: "2026-11-14 13:49:43",
      actor: "Lucas Weber",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.110.88.44",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0349"
    },
    {
      id: "AUD-7350",
      timestamp: "2026-11-15 14:50:50",
      actor: "Ramya Sri",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.111.91.51",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0350"
    },
    {
      id: "AUD-7351",
      timestamp: "2026-11-16 15:51:57",
      actor: "Arjun Rao",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.112.94.58",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0351"
    },
    {
      id: "AUD-7352",
      timestamp: "2026-11-17 16:52:04",
      actor: "Elena Rostova",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.113.97.65",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0352"
    },
    {
      id: "AUD-7353",
      timestamp: "2026-11-18 17:53:11",
      actor: "Marcus Vance",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.114.100.72",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0353"
    },
    {
      id: "AUD-7354",
      timestamp: "2026-11-19 18:54:18",
      actor: "Priya Nair",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.115.103.79",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0354"
    },
    {
      id: "AUD-7355",
      timestamp: "2026-11-20 19:55:25",
      actor: "Kenji Takahashi",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.116.106.86",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0355"
    },
    {
      id: "AUD-7356",
      timestamp: "2026-11-21 20:56:32",
      actor: "Sophia Chen",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.117.109.93",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0356"
    },
    {
      id: "AUD-7357",
      timestamp: "2026-11-22 21:57:39",
      actor: "Liam O'Connor",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.118.112.100",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0357"
    },
    {
      id: "AUD-7358",
      timestamp: "2026-11-23 22:58:46",
      actor: "Nadia Al-Mansoor",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.119.115.107",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0358"
    },
    {
      id: "AUD-7359",
      timestamp: "2026-11-24 23:59:53",
      actor: "Lucas Weber",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.120.118.114",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0359"
    },
    {
      id: "AUD-7360",
      timestamp: "2026-11-25 00:00:00",
      actor: "Ramya Sri",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.121.121.121",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0360"
    },
    {
      id: "AUD-7361",
      timestamp: "2026-11-26 01:01:07",
      actor: "Arjun Rao",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.122.124.128",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0361"
    },
    {
      id: "AUD-7362",
      timestamp: "2026-11-27 02:02:14",
      actor: "Elena Rostova",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.123.127.135",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0362"
    },
    {
      id: "AUD-7363",
      timestamp: "2026-11-28 03:03:21",
      actor: "Marcus Vance",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.124.130.142",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0363"
    },
    {
      id: "AUD-7364",
      timestamp: "2026-11-01 04:04:28",
      actor: "Priya Nair",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.125.133.149",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0364"
    },
    {
      id: "AUD-7365",
      timestamp: "2026-11-02 05:05:35",
      actor: "Kenji Takahashi",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.126.136.156",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0365"
    },
    {
      id: "AUD-7366",
      timestamp: "2026-11-03 06:06:42",
      actor: "Sophia Chen",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.127.139.163",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0366"
    },
    {
      id: "AUD-7367",
      timestamp: "2026-11-04 07:07:49",
      actor: "Liam O'Connor",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.128.142.170",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0367"
    },
    {
      id: "AUD-7368",
      timestamp: "2026-11-05 08:08:56",
      actor: "Nadia Al-Mansoor",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.129.145.177",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0368"
    },
    {
      id: "AUD-7369",
      timestamp: "2026-11-06 09:09:03",
      actor: "Lucas Weber",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.130.148.184",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0369"
    },
    {
      id: "AUD-7370",
      timestamp: "2026-11-07 10:10:10",
      actor: "Ramya Sri",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.131.151.191",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0370"
    },
    {
      id: "AUD-7371",
      timestamp: "2026-11-08 11:11:17",
      actor: "Arjun Rao",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.132.154.198",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0371"
    },
    {
      id: "AUD-7372",
      timestamp: "2026-11-09 12:12:24",
      actor: "Elena Rostova",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.133.157.205",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0372"
    },
    {
      id: "AUD-7373",
      timestamp: "2026-11-10 13:13:31",
      actor: "Marcus Vance",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.134.160.212",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0373"
    },
    {
      id: "AUD-7374",
      timestamp: "2026-11-11 14:14:38",
      actor: "Priya Nair",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.135.163.219",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0374"
    },
    {
      id: "AUD-7375",
      timestamp: "2026-11-12 15:15:45",
      actor: "Kenji Takahashi",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.136.166.226",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0375"
    },
    {
      id: "AUD-7376",
      timestamp: "2026-11-13 16:16:52",
      actor: "Sophia Chen",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.137.169.233",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0376"
    },
    {
      id: "AUD-7377",
      timestamp: "2026-11-14 17:17:59",
      actor: "Liam O'Connor",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.138.172.240",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0377"
    },
    {
      id: "AUD-7378",
      timestamp: "2026-11-15 18:18:06",
      actor: "Nadia Al-Mansoor",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.139.175.7",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0378"
    },
    {
      id: "AUD-7379",
      timestamp: "2026-11-16 19:19:13",
      actor: "Lucas Weber",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.140.178.14",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0379"
    },
    {
      id: "AUD-7380",
      timestamp: "2026-11-17 20:20:20",
      actor: "Ramya Sri",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.141.181.21",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0380"
    },
    {
      id: "AUD-7381",
      timestamp: "2026-11-18 21:21:27",
      actor: "Arjun Rao",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.142.184.28",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0381"
    },
    {
      id: "AUD-7382",
      timestamp: "2026-11-19 22:22:34",
      actor: "Elena Rostova",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.143.187.35",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0382"
    },
    {
      id: "AUD-7383",
      timestamp: "2026-11-20 23:23:41",
      actor: "Marcus Vance",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.144.190.42",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0383"
    },
    {
      id: "AUD-7384",
      timestamp: "2026-11-21 00:24:48",
      actor: "Priya Nair",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.145.193.49",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0384"
    },
    {
      id: "AUD-7385",
      timestamp: "2026-11-22 01:25:55",
      actor: "Kenji Takahashi",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.146.196.56",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0385"
    },
    {
      id: "AUD-7386",
      timestamp: "2026-11-23 02:26:02",
      actor: "Sophia Chen",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.147.199.63",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0386"
    },
    {
      id: "AUD-7387",
      timestamp: "2026-11-24 03:27:09",
      actor: "Liam O'Connor",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.148.202.70",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0387"
    },
    {
      id: "AUD-7388",
      timestamp: "2026-11-25 04:28:16",
      actor: "Nadia Al-Mansoor",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.149.205.77",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0388"
    },
    {
      id: "AUD-7389",
      timestamp: "2026-11-26 05:29:23",
      actor: "Lucas Weber",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.150.208.84",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0389"
    },
    {
      id: "AUD-7390",
      timestamp: "2026-11-27 06:30:30",
      actor: "Ramya Sri",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.151.211.91",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0390"
    },
    {
      id: "AUD-7391",
      timestamp: "2026-11-28 07:31:37",
      actor: "Arjun Rao",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.152.214.98",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0391"
    },
    {
      id: "AUD-7392",
      timestamp: "2026-11-01 08:32:44",
      actor: "Elena Rostova",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.153.217.105",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0392"
    },
    {
      id: "AUD-7393",
      timestamp: "2026-11-02 09:33:51",
      actor: "Marcus Vance",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.154.220.112",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0393"
    },
    {
      id: "AUD-7394",
      timestamp: "2026-11-03 10:34:58",
      actor: "Priya Nair",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.155.223.119",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0394"
    },
    {
      id: "AUD-7395",
      timestamp: "2026-11-04 11:35:05",
      actor: "Kenji Takahashi",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.156.226.126",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0395"
    },
    {
      id: "AUD-7396",
      timestamp: "2026-11-05 12:36:12",
      actor: "Sophia Chen",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.157.229.133",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0396"
    },
    {
      id: "AUD-7397",
      timestamp: "2026-11-06 13:37:19",
      actor: "Liam O'Connor",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.158.232.140",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0397"
    },
    {
      id: "AUD-7398",
      timestamp: "2026-11-07 14:38:26",
      actor: "Nadia Al-Mansoor",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.159.235.147",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0398"
    },
    {
      id: "AUD-7399",
      timestamp: "2026-11-08 15:39:33",
      actor: "Lucas Weber",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.160.238.154",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0399"
    },
    {
      id: "AUD-7400",
      timestamp: "2026-11-09 16:40:40",
      actor: "Ramya Sri",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.161.1.161",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0400"
    },
    {
      id: "AUD-7401",
      timestamp: "2026-11-10 17:41:47",
      actor: "Arjun Rao",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.162.4.168",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0401"
    },
    {
      id: "AUD-7402",
      timestamp: "2026-11-11 18:42:54",
      actor: "Elena Rostova",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.163.7.175",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0402"
    },
    {
      id: "AUD-7403",
      timestamp: "2026-11-12 19:43:01",
      actor: "Marcus Vance",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.164.10.182",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0403"
    },
    {
      id: "AUD-7404",
      timestamp: "2026-11-13 20:44:08",
      actor: "Priya Nair",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.165.13.189",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0404"
    },
    {
      id: "AUD-7405",
      timestamp: "2026-11-14 21:45:15",
      actor: "Kenji Takahashi",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.166.16.196",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0405"
    },
    {
      id: "AUD-7406",
      timestamp: "2026-11-15 22:46:22",
      actor: "Sophia Chen",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.167.19.203",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0406"
    },
    {
      id: "AUD-7407",
      timestamp: "2026-11-16 23:47:29",
      actor: "Liam O'Connor",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.168.22.210",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0407"
    },
    {
      id: "AUD-7408",
      timestamp: "2026-11-17 00:48:36",
      actor: "Nadia Al-Mansoor",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.169.25.217",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0408"
    },
    {
      id: "AUD-7409",
      timestamp: "2026-11-18 01:49:43",
      actor: "Lucas Weber",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.170.28.224",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0409"
    },
    {
      id: "AUD-7410",
      timestamp: "2026-11-19 02:50:50",
      actor: "Ramya Sri",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.171.31.231",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0410"
    },
    {
      id: "AUD-7411",
      timestamp: "2026-11-20 03:51:57",
      actor: "Arjun Rao",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.172.34.238",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0411"
    },
    {
      id: "AUD-7412",
      timestamp: "2026-11-21 04:52:04",
      actor: "Elena Rostova",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.173.37.5",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0412"
    },
    {
      id: "AUD-7413",
      timestamp: "2026-11-22 05:53:11",
      actor: "Marcus Vance",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.174.40.12",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0413"
    },
    {
      id: "AUD-7414",
      timestamp: "2026-11-23 06:54:18",
      actor: "Priya Nair",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.175.43.19",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0414"
    },
    {
      id: "AUD-7415",
      timestamp: "2026-11-24 07:55:25",
      actor: "Kenji Takahashi",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.176.46.26",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0415"
    },
    {
      id: "AUD-7416",
      timestamp: "2026-11-25 08:56:32",
      actor: "Sophia Chen",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.177.49.33",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0416"
    },
    {
      id: "AUD-7417",
      timestamp: "2026-11-26 09:57:39",
      actor: "Liam O'Connor",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.178.52.40",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0417"
    },
    {
      id: "AUD-7418",
      timestamp: "2026-11-27 10:58:46",
      actor: "Nadia Al-Mansoor",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.179.55.47",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0418"
    },
    {
      id: "AUD-7419",
      timestamp: "2026-11-28 11:59:53",
      actor: "Lucas Weber",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.180.58.54",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0419"
    },
    {
      id: "AUD-7420",
      timestamp: "2026-11-01 12:00:00",
      actor: "Ramya Sri",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.181.61.61",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0420"
    },
    {
      id: "AUD-7421",
      timestamp: "2026-11-02 13:01:07",
      actor: "Arjun Rao",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.182.64.68",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0421"
    },
    {
      id: "AUD-7422",
      timestamp: "2026-11-03 14:02:14",
      actor: "Elena Rostova",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.183.67.75",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0422"
    },
    {
      id: "AUD-7423",
      timestamp: "2026-11-04 15:03:21",
      actor: "Marcus Vance",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.184.70.82",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0423"
    },
    {
      id: "AUD-7424",
      timestamp: "2026-11-05 16:04:28",
      actor: "Priya Nair",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.185.73.89",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0424"
    },
    {
      id: "AUD-7425",
      timestamp: "2026-11-06 17:05:35",
      actor: "Kenji Takahashi",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.186.76.96",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0425"
    },
    {
      id: "AUD-7426",
      timestamp: "2026-11-07 18:06:42",
      actor: "Sophia Chen",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.187.79.103",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0426"
    },
    {
      id: "AUD-7427",
      timestamp: "2026-11-08 19:07:49",
      actor: "Liam O'Connor",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.188.82.110",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0427"
    },
    {
      id: "AUD-7428",
      timestamp: "2026-11-09 20:08:56",
      actor: "Nadia Al-Mansoor",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.189.85.117",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0428"
    },
    {
      id: "AUD-7429",
      timestamp: "2026-11-10 21:09:03",
      actor: "Lucas Weber",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.190.88.124",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0429"
    },
    {
      id: "AUD-7430",
      timestamp: "2026-11-11 22:10:10",
      actor: "Ramya Sri",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.191.91.131",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0430"
    },
    {
      id: "AUD-7431",
      timestamp: "2026-11-12 23:11:17",
      actor: "Arjun Rao",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.192.94.138",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0431"
    },
    {
      id: "AUD-7432",
      timestamp: "2026-11-13 00:12:24",
      actor: "Elena Rostova",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.193.97.145",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0432"
    },
    {
      id: "AUD-7433",
      timestamp: "2026-11-14 01:13:31",
      actor: "Marcus Vance",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.194.100.152",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0433"
    },
    {
      id: "AUD-7434",
      timestamp: "2026-11-15 02:14:38",
      actor: "Priya Nair",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.195.103.159",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0434"
    },
    {
      id: "AUD-7435",
      timestamp: "2026-11-16 03:15:45",
      actor: "Kenji Takahashi",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.196.106.166",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0435"
    },
    {
      id: "AUD-7436",
      timestamp: "2026-11-17 04:16:52",
      actor: "Sophia Chen",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.197.109.173",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0436"
    },
    {
      id: "AUD-7437",
      timestamp: "2026-11-18 05:17:59",
      actor: "Liam O'Connor",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.198.112.180",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0437"
    },
    {
      id: "AUD-7438",
      timestamp: "2026-11-19 06:18:06",
      actor: "Nadia Al-Mansoor",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.199.115.187",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0438"
    },
    {
      id: "AUD-7439",
      timestamp: "2026-11-20 07:19:13",
      actor: "Lucas Weber",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.200.118.194",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0439"
    },
    {
      id: "AUD-7440",
      timestamp: "2026-11-21 08:20:20",
      actor: "Ramya Sri",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.201.121.201",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0440"
    },
    {
      id: "AUD-7441",
      timestamp: "2026-11-22 09:21:27",
      actor: "Arjun Rao",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.202.124.208",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0441"
    },
    {
      id: "AUD-7442",
      timestamp: "2026-11-23 10:22:34",
      actor: "Elena Rostova",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.203.127.215",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0442"
    },
    {
      id: "AUD-7443",
      timestamp: "2026-11-24 11:23:41",
      actor: "Marcus Vance",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.204.130.222",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0443"
    },
    {
      id: "AUD-7444",
      timestamp: "2026-11-25 12:24:48",
      actor: "Priya Nair",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.205.133.229",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0444"
    },
    {
      id: "AUD-7445",
      timestamp: "2026-11-26 13:25:55",
      actor: "Kenji Takahashi",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.206.136.236",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0445"
    },
    {
      id: "AUD-7446",
      timestamp: "2026-11-27 14:26:02",
      actor: "Sophia Chen",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.207.139.3",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0446"
    },
    {
      id: "AUD-7447",
      timestamp: "2026-11-28 15:27:09",
      actor: "Liam O'Connor",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.208.142.10",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0447"
    },
    {
      id: "AUD-7448",
      timestamp: "2026-11-01 16:28:16",
      actor: "Nadia Al-Mansoor",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.209.145.17",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0448"
    },
    {
      id: "AUD-7449",
      timestamp: "2026-11-02 17:29:23",
      actor: "Lucas Weber",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.210.148.24",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0449"
    },
    {
      id: "AUD-7450",
      timestamp: "2026-11-03 18:30:30",
      actor: "Ramya Sri",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.211.151.31",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0450"
    },
    {
      id: "AUD-7451",
      timestamp: "2026-11-04 19:31:37",
      actor: "Arjun Rao",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.212.154.38",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0451"
    },
    {
      id: "AUD-7452",
      timestamp: "2026-11-05 20:32:44",
      actor: "Elena Rostova",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.213.157.45",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0452"
    },
    {
      id: "AUD-7453",
      timestamp: "2026-11-06 21:33:51",
      actor: "Marcus Vance",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.214.160.52",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0453"
    },
    {
      id: "AUD-7454",
      timestamp: "2026-11-07 22:34:58",
      actor: "Priya Nair",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.215.163.59",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0454"
    },
    {
      id: "AUD-7455",
      timestamp: "2026-11-08 23:35:05",
      actor: "Kenji Takahashi",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.216.166.66",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0455"
    },
    {
      id: "AUD-7456",
      timestamp: "2026-11-09 00:36:12",
      actor: "Sophia Chen",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.217.169.73",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0456"
    },
    {
      id: "AUD-7457",
      timestamp: "2026-11-10 01:37:19",
      actor: "Liam O'Connor",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.218.172.80",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0457"
    },
    {
      id: "AUD-7458",
      timestamp: "2026-11-11 02:38:26",
      actor: "Nadia Al-Mansoor",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.219.175.87",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0458"
    },
    {
      id: "AUD-7459",
      timestamp: "2026-11-12 03:39:33",
      actor: "Lucas Weber",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.220.178.94",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0459"
    },
    {
      id: "AUD-7460",
      timestamp: "2026-11-13 04:40:40",
      actor: "Ramya Sri",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.221.181.101",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0460"
    },
    {
      id: "AUD-7461",
      timestamp: "2026-11-14 05:41:47",
      actor: "Arjun Rao",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.222.184.108",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0461"
    },
    {
      id: "AUD-7462",
      timestamp: "2026-11-15 06:42:54",
      actor: "Elena Rostova",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.223.187.115",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0462"
    },
    {
      id: "AUD-7463",
      timestamp: "2026-11-16 07:43:01",
      actor: "Marcus Vance",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.224.190.122",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0463"
    },
    {
      id: "AUD-7464",
      timestamp: "2026-11-17 08:44:08",
      actor: "Priya Nair",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.225.193.129",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0464"
    },
    {
      id: "AUD-7465",
      timestamp: "2026-11-18 09:45:15",
      actor: "Kenji Takahashi",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.226.196.136",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0465"
    },
    {
      id: "AUD-7466",
      timestamp: "2026-11-19 10:46:22",
      actor: "Sophia Chen",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.227.199.143",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0466"
    },
    {
      id: "AUD-7467",
      timestamp: "2026-11-20 11:47:29",
      actor: "Liam O'Connor",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.228.202.150",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0467"
    },
    {
      id: "AUD-7468",
      timestamp: "2026-11-21 12:48:36",
      actor: "Nadia Al-Mansoor",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.229.205.157",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0468"
    },
    {
      id: "AUD-7469",
      timestamp: "2026-11-22 13:49:43",
      actor: "Lucas Weber",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.230.208.164",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0469"
    },
    {
      id: "AUD-7470",
      timestamp: "2026-11-23 14:50:50",
      actor: "Ramya Sri",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.231.211.171",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0470"
    },
    {
      id: "AUD-7471",
      timestamp: "2026-11-24 15:51:57",
      actor: "Arjun Rao",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.232.214.178",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0471"
    },
    {
      id: "AUD-7472",
      timestamp: "2026-11-25 16:52:04",
      actor: "Elena Rostova",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.233.217.185",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0472"
    },
    {
      id: "AUD-7473",
      timestamp: "2026-11-26 17:53:11",
      actor: "Marcus Vance",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.234.220.192",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0473"
    },
    {
      id: "AUD-7474",
      timestamp: "2026-11-27 18:54:18",
      actor: "Priya Nair",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.235.223.199",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0474"
    },
    {
      id: "AUD-7475",
      timestamp: "2026-11-28 19:55:25",
      actor: "Kenji Takahashi",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.236.226.206",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0475"
    },
    {
      id: "AUD-7476",
      timestamp: "2026-11-01 20:56:32",
      actor: "Sophia Chen",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.237.229.213",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0476"
    },
    {
      id: "AUD-7477",
      timestamp: "2026-11-02 21:57:39",
      actor: "Liam O'Connor",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.238.232.220",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0477"
    },
    {
      id: "AUD-7478",
      timestamp: "2026-11-03 22:58:46",
      actor: "Nadia Al-Mansoor",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.239.235.227",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0478"
    },
    {
      id: "AUD-7479",
      timestamp: "2026-11-04 23:59:53",
      actor: "Lucas Weber",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.240.238.234",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0479"
    },
    {
      id: "AUD-7480",
      timestamp: "2026-11-05 00:00:00",
      actor: "Ramya Sri",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.1.1.1",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0480"
    },
    {
      id: "AUD-7481",
      timestamp: "2026-11-06 01:01:07",
      actor: "Arjun Rao",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.2.4.8",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0481"
    },
    {
      id: "AUD-7482",
      timestamp: "2026-11-07 02:02:14",
      actor: "Elena Rostova",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.3.7.15",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0482"
    },
    {
      id: "AUD-7483",
      timestamp: "2026-11-08 03:03:21",
      actor: "Marcus Vance",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.4.10.22",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0483"
    },
    {
      id: "AUD-7484",
      timestamp: "2026-11-09 04:04:28",
      actor: "Priya Nair",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.5.13.29",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0484"
    },
    {
      id: "AUD-7485",
      timestamp: "2026-11-10 05:05:35",
      actor: "Kenji Takahashi",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.6.16.36",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0485"
    },
    {
      id: "AUD-7486",
      timestamp: "2026-11-11 06:06:42",
      actor: "Sophia Chen",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.7.19.43",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0486"
    },
    {
      id: "AUD-7487",
      timestamp: "2026-11-12 07:07:49",
      actor: "Liam O'Connor",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.8.22.50",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0487"
    },
    {
      id: "AUD-7488",
      timestamp: "2026-11-13 08:08:56",
      actor: "Nadia Al-Mansoor",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.9.25.57",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0488"
    },
    {
      id: "AUD-7489",
      timestamp: "2026-11-14 09:09:03",
      actor: "Lucas Weber",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.10.28.64",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0489"
    },
    {
      id: "AUD-7490",
      timestamp: "2026-11-15 10:10:10",
      actor: "Ramya Sri",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.11.31.71",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0490"
    },
    {
      id: "AUD-7491",
      timestamp: "2026-11-16 11:11:17",
      actor: "Arjun Rao",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.12.34.78",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0491"
    },
    {
      id: "AUD-7492",
      timestamp: "2026-11-17 12:12:24",
      actor: "Elena Rostova",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.13.37.85",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0492"
    },
    {
      id: "AUD-7493",
      timestamp: "2026-11-18 13:13:31",
      actor: "Marcus Vance",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.14.40.92",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0493"
    },
    {
      id: "AUD-7494",
      timestamp: "2026-11-19 14:14:38",
      actor: "Priya Nair",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.15.43.99",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0494"
    },
    {
      id: "AUD-7495",
      timestamp: "2026-11-20 15:15:45",
      actor: "Kenji Takahashi",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.16.46.106",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0495"
    },
    {
      id: "AUD-7496",
      timestamp: "2026-11-21 16:16:52",
      actor: "Sophia Chen",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.17.49.113",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0496"
    },
    {
      id: "AUD-7497",
      timestamp: "2026-11-22 17:17:59",
      actor: "Liam O'Connor",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.18.52.120",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0497"
    },
    {
      id: "AUD-7498",
      timestamp: "2026-11-23 18:18:06",
      actor: "Nadia Al-Mansoor",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.19.55.127",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0498"
    },
    {
      id: "AUD-7499",
      timestamp: "2026-11-24 19:19:13",
      actor: "Lucas Weber",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.20.58.134",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0499"
    },
    {
      id: "AUD-7500",
      timestamp: "2026-11-25 20:20:20",
      actor: "Ramya Sri",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.21.61.141",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0500"
    },
    {
      id: "AUD-7501",
      timestamp: "2026-11-26 21:21:27",
      actor: "Arjun Rao",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.22.64.148",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0501"
    },
    {
      id: "AUD-7502",
      timestamp: "2026-11-27 22:22:34",
      actor: "Elena Rostova",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.23.67.155",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0502"
    },
    {
      id: "AUD-7503",
      timestamp: "2026-11-28 23:23:41",
      actor: "Marcus Vance",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.24.70.162",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0503"
    },
    {
      id: "AUD-7504",
      timestamp: "2026-11-01 00:24:48",
      actor: "Priya Nair",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.25.73.169",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0504"
    },
    {
      id: "AUD-7505",
      timestamp: "2026-11-02 01:25:55",
      actor: "Kenji Takahashi",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.26.76.176",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0505"
    },
    {
      id: "AUD-7506",
      timestamp: "2026-11-03 02:26:02",
      actor: "Sophia Chen",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.27.79.183",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0506"
    },
    {
      id: "AUD-7507",
      timestamp: "2026-11-04 03:27:09",
      actor: "Liam O'Connor",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.28.82.190",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0507"
    },
    {
      id: "AUD-7508",
      timestamp: "2026-11-05 04:28:16",
      actor: "Nadia Al-Mansoor",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.29.85.197",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0508"
    },
    {
      id: "AUD-7509",
      timestamp: "2026-11-06 05:29:23",
      actor: "Lucas Weber",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.30.88.204",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0509"
    },
    {
      id: "AUD-7510",
      timestamp: "2026-11-07 06:30:30",
      actor: "Ramya Sri",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.31.91.211",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0510"
    },
    {
      id: "AUD-7511",
      timestamp: "2026-11-08 07:31:37",
      actor: "Arjun Rao",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.32.94.218",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0511"
    },
    {
      id: "AUD-7512",
      timestamp: "2026-11-09 08:32:44",
      actor: "Elena Rostova",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.33.97.225",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0512"
    },
    {
      id: "AUD-7513",
      timestamp: "2026-11-10 09:33:51",
      actor: "Marcus Vance",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.34.100.232",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0513"
    },
    {
      id: "AUD-7514",
      timestamp: "2026-11-11 10:34:58",
      actor: "Priya Nair",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.35.103.239",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0514"
    },
    {
      id: "AUD-7515",
      timestamp: "2026-11-12 11:35:05",
      actor: "Kenji Takahashi",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.36.106.6",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0515"
    },
    {
      id: "AUD-7516",
      timestamp: "2026-11-13 12:36:12",
      actor: "Sophia Chen",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.37.109.13",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0516"
    },
    {
      id: "AUD-7517",
      timestamp: "2026-11-14 13:37:19",
      actor: "Liam O'Connor",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.38.112.20",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0517"
    },
    {
      id: "AUD-7518",
      timestamp: "2026-11-15 14:38:26",
      actor: "Nadia Al-Mansoor",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.39.115.27",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0518"
    },
    {
      id: "AUD-7519",
      timestamp: "2026-11-16 15:39:33",
      actor: "Lucas Weber",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.40.118.34",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0519"
    },
    {
      id: "AUD-7520",
      timestamp: "2026-11-17 16:40:40",
      actor: "Ramya Sri",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.41.121.41",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0520"
    },
    {
      id: "AUD-7521",
      timestamp: "2026-11-18 17:41:47",
      actor: "Arjun Rao",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.42.124.48",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0521"
    },
    {
      id: "AUD-7522",
      timestamp: "2026-11-19 18:42:54",
      actor: "Elena Rostova",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.43.127.55",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0522"
    },
    {
      id: "AUD-7523",
      timestamp: "2026-11-20 19:43:01",
      actor: "Marcus Vance",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.44.130.62",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0523"
    },
    {
      id: "AUD-7524",
      timestamp: "2026-11-21 20:44:08",
      actor: "Priya Nair",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.45.133.69",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0524"
    },
    {
      id: "AUD-7525",
      timestamp: "2026-11-22 21:45:15",
      actor: "Kenji Takahashi",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.46.136.76",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0525"
    },
    {
      id: "AUD-7526",
      timestamp: "2026-11-23 22:46:22",
      actor: "Sophia Chen",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.47.139.83",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0526"
    },
    {
      id: "AUD-7527",
      timestamp: "2026-11-24 23:47:29",
      actor: "Liam O'Connor",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.48.142.90",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0527"
    },
    {
      id: "AUD-7528",
      timestamp: "2026-11-25 00:48:36",
      actor: "Nadia Al-Mansoor",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.49.145.97",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0528"
    },
    {
      id: "AUD-7529",
      timestamp: "2026-11-26 01:49:43",
      actor: "Lucas Weber",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.50.148.104",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0529"
    },
    {
      id: "AUD-7530",
      timestamp: "2026-11-27 02:50:50",
      actor: "Ramya Sri",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.51.151.111",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0530"
    },
    {
      id: "AUD-7531",
      timestamp: "2026-11-28 03:51:57",
      actor: "Arjun Rao",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.52.154.118",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0531"
    },
    {
      id: "AUD-7532",
      timestamp: "2026-11-01 04:52:04",
      actor: "Elena Rostova",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.53.157.125",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0532"
    },
    {
      id: "AUD-7533",
      timestamp: "2026-11-02 05:53:11",
      actor: "Marcus Vance",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.54.160.132",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0533"
    },
    {
      id: "AUD-7534",
      timestamp: "2026-11-03 06:54:18",
      actor: "Priya Nair",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.55.163.139",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0534"
    },
    {
      id: "AUD-7535",
      timestamp: "2026-11-04 07:55:25",
      actor: "Kenji Takahashi",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.56.166.146",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0535"
    },
    {
      id: "AUD-7536",
      timestamp: "2026-11-05 08:56:32",
      actor: "Sophia Chen",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.57.169.153",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0536"
    },
    {
      id: "AUD-7537",
      timestamp: "2026-11-06 09:57:39",
      actor: "Liam O'Connor",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.58.172.160",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0537"
    },
    {
      id: "AUD-7538",
      timestamp: "2026-11-07 10:58:46",
      actor: "Nadia Al-Mansoor",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.59.175.167",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0538"
    },
    {
      id: "AUD-7539",
      timestamp: "2026-11-08 11:59:53",
      actor: "Lucas Weber",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.60.178.174",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0539"
    },
    {
      id: "AUD-7540",
      timestamp: "2026-11-09 12:00:00",
      actor: "Ramya Sri",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.61.181.181",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0540"
    },
    {
      id: "AUD-7541",
      timestamp: "2026-11-10 13:01:07",
      actor: "Arjun Rao",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.62.184.188",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0541"
    },
    {
      id: "AUD-7542",
      timestamp: "2026-11-11 14:02:14",
      actor: "Elena Rostova",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.63.187.195",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0542"
    },
    {
      id: "AUD-7543",
      timestamp: "2026-11-12 15:03:21",
      actor: "Marcus Vance",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.64.190.202",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0543"
    },
    {
      id: "AUD-7544",
      timestamp: "2026-11-13 16:04:28",
      actor: "Priya Nair",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.65.193.209",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0544"
    },
    {
      id: "AUD-7545",
      timestamp: "2026-11-14 17:05:35",
      actor: "Kenji Takahashi",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.66.196.216",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0545"
    },
    {
      id: "AUD-7546",
      timestamp: "2026-11-15 18:06:42",
      actor: "Sophia Chen",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.67.199.223",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0546"
    },
    {
      id: "AUD-7547",
      timestamp: "2026-11-16 19:07:49",
      actor: "Liam O'Connor",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.68.202.230",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0547"
    },
    {
      id: "AUD-7548",
      timestamp: "2026-11-17 20:08:56",
      actor: "Nadia Al-Mansoor",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.69.205.237",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0548"
    },
    {
      id: "AUD-7549",
      timestamp: "2026-11-18 21:09:03",
      actor: "Lucas Weber",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.70.208.4",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0549"
    },
    {
      id: "AUD-7550",
      timestamp: "2026-11-19 22:10:10",
      actor: "Ramya Sri",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.71.211.11",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0550"
    },
    {
      id: "AUD-7551",
      timestamp: "2026-11-20 23:11:17",
      actor: "Arjun Rao",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.72.214.18",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0551"
    },
    {
      id: "AUD-7552",
      timestamp: "2026-11-21 00:12:24",
      actor: "Elena Rostova",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.73.217.25",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0552"
    },
    {
      id: "AUD-7553",
      timestamp: "2026-11-22 01:13:31",
      actor: "Marcus Vance",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.74.220.32",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0553"
    },
    {
      id: "AUD-7554",
      timestamp: "2026-11-23 02:14:38",
      actor: "Priya Nair",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.75.223.39",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0554"
    },
    {
      id: "AUD-7555",
      timestamp: "2026-11-24 03:15:45",
      actor: "Kenji Takahashi",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.76.226.46",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0555"
    },
    {
      id: "AUD-7556",
      timestamp: "2026-11-25 04:16:52",
      actor: "Sophia Chen",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.77.229.53",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0556"
    },
    {
      id: "AUD-7557",
      timestamp: "2026-11-26 05:17:59",
      actor: "Liam O'Connor",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.78.232.60",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0557"
    },
    {
      id: "AUD-7558",
      timestamp: "2026-11-27 06:18:06",
      actor: "Nadia Al-Mansoor",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.79.235.67",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0558"
    },
    {
      id: "AUD-7559",
      timestamp: "2026-11-28 07:19:13",
      actor: "Lucas Weber",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.80.238.74",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0559"
    },
    {
      id: "AUD-7560",
      timestamp: "2026-11-01 08:20:20",
      actor: "Ramya Sri",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.81.1.81",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0560"
    },
    {
      id: "AUD-7561",
      timestamp: "2026-11-02 09:21:27",
      actor: "Arjun Rao",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.82.4.88",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0561"
    },
    {
      id: "AUD-7562",
      timestamp: "2026-11-03 10:22:34",
      actor: "Elena Rostova",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.83.7.95",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0562"
    },
    {
      id: "AUD-7563",
      timestamp: "2026-11-04 11:23:41",
      actor: "Marcus Vance",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.84.10.102",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0563"
    },
    {
      id: "AUD-7564",
      timestamp: "2026-11-05 12:24:48",
      actor: "Priya Nair",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.85.13.109",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0564"
    },
    {
      id: "AUD-7565",
      timestamp: "2026-11-06 13:25:55",
      actor: "Kenji Takahashi",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.86.16.116",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0565"
    },
    {
      id: "AUD-7566",
      timestamp: "2026-11-07 14:26:02",
      actor: "Sophia Chen",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.87.19.123",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0566"
    },
    {
      id: "AUD-7567",
      timestamp: "2026-11-08 15:27:09",
      actor: "Liam O'Connor",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.88.22.130",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0567"
    },
    {
      id: "AUD-7568",
      timestamp: "2026-11-09 16:28:16",
      actor: "Nadia Al-Mansoor",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.89.25.137",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0568"
    },
    {
      id: "AUD-7569",
      timestamp: "2026-11-10 17:29:23",
      actor: "Lucas Weber",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.90.28.144",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0569"
    },
    {
      id: "AUD-7570",
      timestamp: "2026-11-11 18:30:30",
      actor: "Ramya Sri",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.91.31.151",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0570"
    },
    {
      id: "AUD-7571",
      timestamp: "2026-11-12 19:31:37",
      actor: "Arjun Rao",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.92.34.158",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0571"
    },
    {
      id: "AUD-7572",
      timestamp: "2026-11-13 20:32:44",
      actor: "Elena Rostova",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.93.37.165",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0572"
    },
    {
      id: "AUD-7573",
      timestamp: "2026-11-14 21:33:51",
      actor: "Marcus Vance",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.94.40.172",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0573"
    },
    {
      id: "AUD-7574",
      timestamp: "2026-11-15 22:34:58",
      actor: "Priya Nair",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.95.43.179",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0574"
    },
    {
      id: "AUD-7575",
      timestamp: "2026-11-16 23:35:05",
      actor: "Kenji Takahashi",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.96.46.186",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0575"
    },
    {
      id: "AUD-7576",
      timestamp: "2026-11-17 00:36:12",
      actor: "Sophia Chen",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.97.49.193",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0576"
    },
    {
      id: "AUD-7577",
      timestamp: "2026-11-18 01:37:19",
      actor: "Liam O'Connor",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.98.52.200",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0577"
    },
    {
      id: "AUD-7578",
      timestamp: "2026-11-19 02:38:26",
      actor: "Nadia Al-Mansoor",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.99.55.207",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0578"
    },
    {
      id: "AUD-7579",
      timestamp: "2026-11-20 03:39:33",
      actor: "Lucas Weber",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.100.58.214",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0579"
    },
    {
      id: "AUD-7580",
      timestamp: "2026-11-21 04:40:40",
      actor: "Ramya Sri",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.101.61.221",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0580"
    },
    {
      id: "AUD-7581",
      timestamp: "2026-11-22 05:41:47",
      actor: "Arjun Rao",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.102.64.228",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0581"
    },
    {
      id: "AUD-7582",
      timestamp: "2026-11-23 06:42:54",
      actor: "Elena Rostova",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.103.67.235",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0582"
    },
    {
      id: "AUD-7583",
      timestamp: "2026-11-24 07:43:01",
      actor: "Marcus Vance",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.104.70.2",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0583"
    },
    {
      id: "AUD-7584",
      timestamp: "2026-11-25 08:44:08",
      actor: "Priya Nair",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.105.73.9",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0584"
    },
    {
      id: "AUD-7585",
      timestamp: "2026-11-26 09:45:15",
      actor: "Kenji Takahashi",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.106.76.16",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0585"
    },
    {
      id: "AUD-7586",
      timestamp: "2026-11-27 10:46:22",
      actor: "Sophia Chen",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.107.79.23",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0586"
    },
    {
      id: "AUD-7587",
      timestamp: "2026-11-28 11:47:29",
      actor: "Liam O'Connor",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.108.82.30",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0587"
    },
    {
      id: "AUD-7588",
      timestamp: "2026-11-01 12:48:36",
      actor: "Nadia Al-Mansoor",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.109.85.37",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0588"
    },
    {
      id: "AUD-7589",
      timestamp: "2026-11-02 13:49:43",
      actor: "Lucas Weber",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.110.88.44",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0589"
    },
    {
      id: "AUD-7590",
      timestamp: "2026-11-03 14:50:50",
      actor: "Ramya Sri",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.111.91.51",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0590"
    },
    {
      id: "AUD-7591",
      timestamp: "2026-11-04 15:51:57",
      actor: "Arjun Rao",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.112.94.58",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0591"
    },
    {
      id: "AUD-7592",
      timestamp: "2026-11-05 16:52:04",
      actor: "Elena Rostova",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.113.97.65",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0592"
    },
    {
      id: "AUD-7593",
      timestamp: "2026-11-06 17:53:11",
      actor: "Marcus Vance",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.114.100.72",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0593"
    },
    {
      id: "AUD-7594",
      timestamp: "2026-11-07 18:54:18",
      actor: "Priya Nair",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.115.103.79",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0594"
    },
    {
      id: "AUD-7595",
      timestamp: "2026-11-08 19:55:25",
      actor: "Kenji Takahashi",
      module: "RBAC",
      action: "Role Permission Updated",
      ip: "10.116.106.86",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0595"
    },
    {
      id: "AUD-7596",
      timestamp: "2026-11-09 20:56:32",
      actor: "Sophia Chen",
      module: "API",
      action: "Signing Secret Rotated",
      ip: "10.117.109.93",
      severity: "Warning",
      details: "Verified cryptographic request signature for event #0596"
    },
    {
      id: "AUD-7597",
      timestamp: "2026-11-10 21:57:39",
      actor: "Liam O'Connor",
      module: "CRM",
      action: "Enterprise Deal Exported",
      ip: "10.118.112.100",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0597"
    },
    {
      id: "AUD-7598",
      timestamp: "2026-11-11 22:58:46",
      actor: "Nadia Al-Mansoor",
      module: "Security",
      action: "Blocked Anomalous IP Burst",
      ip: "10.119.115.107",
      severity: "Critical",
      details: "Verified cryptographic request signature for event #0598"
    },
    {
      id: "AUD-7599",
      timestamp: "2026-11-12 23:59:53",
      actor: "Lucas Weber",
      module: "Billing",
      action: "Wire Settlement Reconciled",
      ip: "10.120.118.114",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0599"
    },
    {
      id: "AUD-7600",
      timestamp: "2026-11-13 00:00:00",
      actor: "Ramya Sri",
      module: "Auth",
      action: "SSO Login Verified",
      ip: "10.121.121.121",
      severity: "Info",
      details: "Verified cryptographic request signature for event #0600"
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
