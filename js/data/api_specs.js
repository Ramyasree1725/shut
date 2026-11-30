/* NexusOps Enterprise REST API v2 Specifications (260 Endpoints) */
(function (global) {
  'use strict';
  const Nexus = (global.Nexus = global.Nexus || {});
  Nexus.Data = Nexus.Data || {};
  Nexus.Data.apiSpecs = [
  {
    "id": "API-001",
    "group": "CRM Deals",
    "method": "POST",
    "path": "/v2/crm-deals",
    "summary": "POST operation on CRM Deals resource (Endpoint #1)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-001",
      "resource": "crm-deals",
      "data": {
        "id": "res_1001",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-002",
    "group": "Inventory SKUs",
    "method": "PUT",
    "path": "/v2/inventory-skus/{id}",
    "summary": "PUT operation on Inventory SKUs resource (Endpoint #2)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-002",
      "resource": "inventory-skus",
      "data": {
        "id": "res_1002",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-003",
    "group": "Warehouses",
    "method": "PATCH",
    "path": "/v2/warehouses/{id}",
    "summary": "PATCH operation on Warehouses resource (Endpoint #3)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-003",
      "resource": "warehouses",
      "data": {
        "id": "res_1003",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-004",
    "group": "Analytics",
    "method": "DELETE",
    "path": "/v2/analytics/{id}",
    "summary": "DELETE operation on Analytics resource (Endpoint #4)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-004",
      "resource": "analytics",
      "data": {
        "id": "res_1004",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-005",
    "group": "Billing",
    "method": "GET",
    "path": "/v2/billing",
    "summary": "GET operation on Billing resource (Endpoint #5)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-005",
      "resource": "billing",
      "data": {
        "id": "res_1005",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-006",
    "group": "Webhooks",
    "method": "POST",
    "path": "/v2/webhooks/{id}",
    "summary": "POST operation on Webhooks resource (Endpoint #6)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-006",
      "resource": "webhooks",
      "data": {
        "id": "res_1006",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-007",
    "group": "RBAC",
    "method": "PUT",
    "path": "/v2/rbac/{id}",
    "summary": "PUT operation on RBAC resource (Endpoint #7)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-007",
      "resource": "rbac",
      "data": {
        "id": "res_1007",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-008",
    "group": "Audit",
    "method": "PATCH",
    "path": "/v2/audit/{id}",
    "summary": "PATCH operation on Audit resource (Endpoint #8)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-008",
      "resource": "audit",
      "data": {
        "id": "res_1008",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-009",
    "group": "Workspaces",
    "method": "DELETE",
    "path": "/v2/workspaces/{id}",
    "summary": "DELETE operation on Workspaces resource (Endpoint #9)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-009",
      "resource": "workspaces",
      "data": {
        "id": "res_1009",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-010",
    "group": "CRM Accounts",
    "method": "GET",
    "path": "/v2/crm-accounts/{id}",
    "summary": "GET operation on CRM Accounts resource (Endpoint #10)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-010",
      "resource": "crm-accounts",
      "data": {
        "id": "res_1010",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-011",
    "group": "CRM Deals",
    "method": "POST",
    "path": "/v2/crm-deals",
    "summary": "POST operation on CRM Deals resource (Endpoint #11)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-011",
      "resource": "crm-deals",
      "data": {
        "id": "res_1011",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-012",
    "group": "Inventory SKUs",
    "method": "PUT",
    "path": "/v2/inventory-skus/{id}",
    "summary": "PUT operation on Inventory SKUs resource (Endpoint #12)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-012",
      "resource": "inventory-skus",
      "data": {
        "id": "res_1012",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-013",
    "group": "Warehouses",
    "method": "PATCH",
    "path": "/v2/warehouses/{id}",
    "summary": "PATCH operation on Warehouses resource (Endpoint #13)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-013",
      "resource": "warehouses",
      "data": {
        "id": "res_1013",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-014",
    "group": "Analytics",
    "method": "DELETE",
    "path": "/v2/analytics/{id}",
    "summary": "DELETE operation on Analytics resource (Endpoint #14)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-014",
      "resource": "analytics",
      "data": {
        "id": "res_1014",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-015",
    "group": "Billing",
    "method": "GET",
    "path": "/v2/billing",
    "summary": "GET operation on Billing resource (Endpoint #15)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-015",
      "resource": "billing",
      "data": {
        "id": "res_1015",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-016",
    "group": "Webhooks",
    "method": "POST",
    "path": "/v2/webhooks/{id}",
    "summary": "POST operation on Webhooks resource (Endpoint #16)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-016",
      "resource": "webhooks",
      "data": {
        "id": "res_1016",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-017",
    "group": "RBAC",
    "method": "PUT",
    "path": "/v2/rbac/{id}",
    "summary": "PUT operation on RBAC resource (Endpoint #17)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-017",
      "resource": "rbac",
      "data": {
        "id": "res_1017",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-018",
    "group": "Audit",
    "method": "PATCH",
    "path": "/v2/audit/{id}",
    "summary": "PATCH operation on Audit resource (Endpoint #18)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-018",
      "resource": "audit",
      "data": {
        "id": "res_1018",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-019",
    "group": "Workspaces",
    "method": "DELETE",
    "path": "/v2/workspaces/{id}",
    "summary": "DELETE operation on Workspaces resource (Endpoint #19)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-019",
      "resource": "workspaces",
      "data": {
        "id": "res_1019",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-020",
    "group": "CRM Accounts",
    "method": "GET",
    "path": "/v2/crm-accounts/{id}",
    "summary": "GET operation on CRM Accounts resource (Endpoint #20)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-020",
      "resource": "crm-accounts",
      "data": {
        "id": "res_1020",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-021",
    "group": "CRM Deals",
    "method": "POST",
    "path": "/v2/crm-deals",
    "summary": "POST operation on CRM Deals resource (Endpoint #21)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-021",
      "resource": "crm-deals",
      "data": {
        "id": "res_1021",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-022",
    "group": "Inventory SKUs",
    "method": "PUT",
    "path": "/v2/inventory-skus/{id}",
    "summary": "PUT operation on Inventory SKUs resource (Endpoint #22)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-022",
      "resource": "inventory-skus",
      "data": {
        "id": "res_1022",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-023",
    "group": "Warehouses",
    "method": "PATCH",
    "path": "/v2/warehouses/{id}",
    "summary": "PATCH operation on Warehouses resource (Endpoint #23)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-023",
      "resource": "warehouses",
      "data": {
        "id": "res_1023",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-024",
    "group": "Analytics",
    "method": "DELETE",
    "path": "/v2/analytics/{id}",
    "summary": "DELETE operation on Analytics resource (Endpoint #24)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-024",
      "resource": "analytics",
      "data": {
        "id": "res_1024",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-025",
    "group": "Billing",
    "method": "GET",
    "path": "/v2/billing",
    "summary": "GET operation on Billing resource (Endpoint #25)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-025",
      "resource": "billing",
      "data": {
        "id": "res_1025",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-026",
    "group": "Webhooks",
    "method": "POST",
    "path": "/v2/webhooks/{id}",
    "summary": "POST operation on Webhooks resource (Endpoint #26)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-026",
      "resource": "webhooks",
      "data": {
        "id": "res_1026",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-027",
    "group": "RBAC",
    "method": "PUT",
    "path": "/v2/rbac/{id}",
    "summary": "PUT operation on RBAC resource (Endpoint #27)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-027",
      "resource": "rbac",
      "data": {
        "id": "res_1027",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-028",
    "group": "Audit",
    "method": "PATCH",
    "path": "/v2/audit/{id}",
    "summary": "PATCH operation on Audit resource (Endpoint #28)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-028",
      "resource": "audit",
      "data": {
        "id": "res_1028",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-029",
    "group": "Workspaces",
    "method": "DELETE",
    "path": "/v2/workspaces/{id}",
    "summary": "DELETE operation on Workspaces resource (Endpoint #29)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-029",
      "resource": "workspaces",
      "data": {
        "id": "res_1029",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-030",
    "group": "CRM Accounts",
    "method": "GET",
    "path": "/v2/crm-accounts/{id}",
    "summary": "GET operation on CRM Accounts resource (Endpoint #30)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-030",
      "resource": "crm-accounts",
      "data": {
        "id": "res_1030",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-031",
    "group": "CRM Deals",
    "method": "POST",
    "path": "/v2/crm-deals",
    "summary": "POST operation on CRM Deals resource (Endpoint #31)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-031",
      "resource": "crm-deals",
      "data": {
        "id": "res_1031",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-032",
    "group": "Inventory SKUs",
    "method": "PUT",
    "path": "/v2/inventory-skus/{id}",
    "summary": "PUT operation on Inventory SKUs resource (Endpoint #32)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-032",
      "resource": "inventory-skus",
      "data": {
        "id": "res_1032",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-033",
    "group": "Warehouses",
    "method": "PATCH",
    "path": "/v2/warehouses/{id}",
    "summary": "PATCH operation on Warehouses resource (Endpoint #33)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-033",
      "resource": "warehouses",
      "data": {
        "id": "res_1033",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-034",
    "group": "Analytics",
    "method": "DELETE",
    "path": "/v2/analytics/{id}",
    "summary": "DELETE operation on Analytics resource (Endpoint #34)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-034",
      "resource": "analytics",
      "data": {
        "id": "res_1034",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-035",
    "group": "Billing",
    "method": "GET",
    "path": "/v2/billing",
    "summary": "GET operation on Billing resource (Endpoint #35)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-035",
      "resource": "billing",
      "data": {
        "id": "res_1035",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-036",
    "group": "Webhooks",
    "method": "POST",
    "path": "/v2/webhooks/{id}",
    "summary": "POST operation on Webhooks resource (Endpoint #36)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-036",
      "resource": "webhooks",
      "data": {
        "id": "res_1036",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-037",
    "group": "RBAC",
    "method": "PUT",
    "path": "/v2/rbac/{id}",
    "summary": "PUT operation on RBAC resource (Endpoint #37)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-037",
      "resource": "rbac",
      "data": {
        "id": "res_1037",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-038",
    "group": "Audit",
    "method": "PATCH",
    "path": "/v2/audit/{id}",
    "summary": "PATCH operation on Audit resource (Endpoint #38)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-038",
      "resource": "audit",
      "data": {
        "id": "res_1038",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-039",
    "group": "Workspaces",
    "method": "DELETE",
    "path": "/v2/workspaces/{id}",
    "summary": "DELETE operation on Workspaces resource (Endpoint #39)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-039",
      "resource": "workspaces",
      "data": {
        "id": "res_1039",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-040",
    "group": "CRM Accounts",
    "method": "GET",
    "path": "/v2/crm-accounts/{id}",
    "summary": "GET operation on CRM Accounts resource (Endpoint #40)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-040",
      "resource": "crm-accounts",
      "data": {
        "id": "res_1040",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-041",
    "group": "CRM Deals",
    "method": "POST",
    "path": "/v2/crm-deals",
    "summary": "POST operation on CRM Deals resource (Endpoint #41)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-041",
      "resource": "crm-deals",
      "data": {
        "id": "res_1041",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-042",
    "group": "Inventory SKUs",
    "method": "PUT",
    "path": "/v2/inventory-skus/{id}",
    "summary": "PUT operation on Inventory SKUs resource (Endpoint #42)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-042",
      "resource": "inventory-skus",
      "data": {
        "id": "res_1042",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-043",
    "group": "Warehouses",
    "method": "PATCH",
    "path": "/v2/warehouses/{id}",
    "summary": "PATCH operation on Warehouses resource (Endpoint #43)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-043",
      "resource": "warehouses",
      "data": {
        "id": "res_1043",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-044",
    "group": "Analytics",
    "method": "DELETE",
    "path": "/v2/analytics/{id}",
    "summary": "DELETE operation on Analytics resource (Endpoint #44)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-044",
      "resource": "analytics",
      "data": {
        "id": "res_1044",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-045",
    "group": "Billing",
    "method": "GET",
    "path": "/v2/billing",
    "summary": "GET operation on Billing resource (Endpoint #45)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-045",
      "resource": "billing",
      "data": {
        "id": "res_1045",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-046",
    "group": "Webhooks",
    "method": "POST",
    "path": "/v2/webhooks/{id}",
    "summary": "POST operation on Webhooks resource (Endpoint #46)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-046",
      "resource": "webhooks",
      "data": {
        "id": "res_1046",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-047",
    "group": "RBAC",
    "method": "PUT",
    "path": "/v2/rbac/{id}",
    "summary": "PUT operation on RBAC resource (Endpoint #47)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-047",
      "resource": "rbac",
      "data": {
        "id": "res_1047",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-048",
    "group": "Audit",
    "method": "PATCH",
    "path": "/v2/audit/{id}",
    "summary": "PATCH operation on Audit resource (Endpoint #48)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-048",
      "resource": "audit",
      "data": {
        "id": "res_1048",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-049",
    "group": "Workspaces",
    "method": "DELETE",
    "path": "/v2/workspaces/{id}",
    "summary": "DELETE operation on Workspaces resource (Endpoint #49)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-049",
      "resource": "workspaces",
      "data": {
        "id": "res_1049",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-050",
    "group": "CRM Accounts",
    "method": "GET",
    "path": "/v2/crm-accounts/{id}",
    "summary": "GET operation on CRM Accounts resource (Endpoint #50)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-050",
      "resource": "crm-accounts",
      "data": {
        "id": "res_1050",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-051",
    "group": "CRM Deals",
    "method": "POST",
    "path": "/v2/crm-deals",
    "summary": "POST operation on CRM Deals resource (Endpoint #51)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-051",
      "resource": "crm-deals",
      "data": {
        "id": "res_1051",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-052",
    "group": "Inventory SKUs",
    "method": "PUT",
    "path": "/v2/inventory-skus/{id}",
    "summary": "PUT operation on Inventory SKUs resource (Endpoint #52)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-052",
      "resource": "inventory-skus",
      "data": {
        "id": "res_1052",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-053",
    "group": "Warehouses",
    "method": "PATCH",
    "path": "/v2/warehouses/{id}",
    "summary": "PATCH operation on Warehouses resource (Endpoint #53)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-053",
      "resource": "warehouses",
      "data": {
        "id": "res_1053",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-054",
    "group": "Analytics",
    "method": "DELETE",
    "path": "/v2/analytics/{id}",
    "summary": "DELETE operation on Analytics resource (Endpoint #54)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-054",
      "resource": "analytics",
      "data": {
        "id": "res_1054",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-055",
    "group": "Billing",
    "method": "GET",
    "path": "/v2/billing",
    "summary": "GET operation on Billing resource (Endpoint #55)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-055",
      "resource": "billing",
      "data": {
        "id": "res_1055",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-056",
    "group": "Webhooks",
    "method": "POST",
    "path": "/v2/webhooks/{id}",
    "summary": "POST operation on Webhooks resource (Endpoint #56)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-056",
      "resource": "webhooks",
      "data": {
        "id": "res_1056",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-057",
    "group": "RBAC",
    "method": "PUT",
    "path": "/v2/rbac/{id}",
    "summary": "PUT operation on RBAC resource (Endpoint #57)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-057",
      "resource": "rbac",
      "data": {
        "id": "res_1057",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-058",
    "group": "Audit",
    "method": "PATCH",
    "path": "/v2/audit/{id}",
    "summary": "PATCH operation on Audit resource (Endpoint #58)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-058",
      "resource": "audit",
      "data": {
        "id": "res_1058",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-059",
    "group": "Workspaces",
    "method": "DELETE",
    "path": "/v2/workspaces/{id}",
    "summary": "DELETE operation on Workspaces resource (Endpoint #59)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-059",
      "resource": "workspaces",
      "data": {
        "id": "res_1059",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-060",
    "group": "CRM Accounts",
    "method": "GET",
    "path": "/v2/crm-accounts/{id}",
    "summary": "GET operation on CRM Accounts resource (Endpoint #60)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-060",
      "resource": "crm-accounts",
      "data": {
        "id": "res_1060",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-061",
    "group": "CRM Deals",
    "method": "POST",
    "path": "/v2/crm-deals",
    "summary": "POST operation on CRM Deals resource (Endpoint #61)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-061",
      "resource": "crm-deals",
      "data": {
        "id": "res_1061",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-062",
    "group": "Inventory SKUs",
    "method": "PUT",
    "path": "/v2/inventory-skus/{id}",
    "summary": "PUT operation on Inventory SKUs resource (Endpoint #62)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-062",
      "resource": "inventory-skus",
      "data": {
        "id": "res_1062",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-063",
    "group": "Warehouses",
    "method": "PATCH",
    "path": "/v2/warehouses/{id}",
    "summary": "PATCH operation on Warehouses resource (Endpoint #63)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-063",
      "resource": "warehouses",
      "data": {
        "id": "res_1063",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-064",
    "group": "Analytics",
    "method": "DELETE",
    "path": "/v2/analytics/{id}",
    "summary": "DELETE operation on Analytics resource (Endpoint #64)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-064",
      "resource": "analytics",
      "data": {
        "id": "res_1064",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-065",
    "group": "Billing",
    "method": "GET",
    "path": "/v2/billing",
    "summary": "GET operation on Billing resource (Endpoint #65)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-065",
      "resource": "billing",
      "data": {
        "id": "res_1065",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-066",
    "group": "Webhooks",
    "method": "POST",
    "path": "/v2/webhooks/{id}",
    "summary": "POST operation on Webhooks resource (Endpoint #66)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-066",
      "resource": "webhooks",
      "data": {
        "id": "res_1066",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-067",
    "group": "RBAC",
    "method": "PUT",
    "path": "/v2/rbac/{id}",
    "summary": "PUT operation on RBAC resource (Endpoint #67)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-067",
      "resource": "rbac",
      "data": {
        "id": "res_1067",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-068",
    "group": "Audit",
    "method": "PATCH",
    "path": "/v2/audit/{id}",
    "summary": "PATCH operation on Audit resource (Endpoint #68)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-068",
      "resource": "audit",
      "data": {
        "id": "res_1068",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-069",
    "group": "Workspaces",
    "method": "DELETE",
    "path": "/v2/workspaces/{id}",
    "summary": "DELETE operation on Workspaces resource (Endpoint #69)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-069",
      "resource": "workspaces",
      "data": {
        "id": "res_1069",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-070",
    "group": "CRM Accounts",
    "method": "GET",
    "path": "/v2/crm-accounts/{id}",
    "summary": "GET operation on CRM Accounts resource (Endpoint #70)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-070",
      "resource": "crm-accounts",
      "data": {
        "id": "res_1070",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-071",
    "group": "CRM Deals",
    "method": "POST",
    "path": "/v2/crm-deals",
    "summary": "POST operation on CRM Deals resource (Endpoint #71)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-071",
      "resource": "crm-deals",
      "data": {
        "id": "res_1071",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-072",
    "group": "Inventory SKUs",
    "method": "PUT",
    "path": "/v2/inventory-skus/{id}",
    "summary": "PUT operation on Inventory SKUs resource (Endpoint #72)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-072",
      "resource": "inventory-skus",
      "data": {
        "id": "res_1072",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-073",
    "group": "Warehouses",
    "method": "PATCH",
    "path": "/v2/warehouses/{id}",
    "summary": "PATCH operation on Warehouses resource (Endpoint #73)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-073",
      "resource": "warehouses",
      "data": {
        "id": "res_1073",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-074",
    "group": "Analytics",
    "method": "DELETE",
    "path": "/v2/analytics/{id}",
    "summary": "DELETE operation on Analytics resource (Endpoint #74)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-074",
      "resource": "analytics",
      "data": {
        "id": "res_1074",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-075",
    "group": "Billing",
    "method": "GET",
    "path": "/v2/billing",
    "summary": "GET operation on Billing resource (Endpoint #75)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-075",
      "resource": "billing",
      "data": {
        "id": "res_1075",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-076",
    "group": "Webhooks",
    "method": "POST",
    "path": "/v2/webhooks/{id}",
    "summary": "POST operation on Webhooks resource (Endpoint #76)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-076",
      "resource": "webhooks",
      "data": {
        "id": "res_1076",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-077",
    "group": "RBAC",
    "method": "PUT",
    "path": "/v2/rbac/{id}",
    "summary": "PUT operation on RBAC resource (Endpoint #77)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-077",
      "resource": "rbac",
      "data": {
        "id": "res_1077",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-078",
    "group": "Audit",
    "method": "PATCH",
    "path": "/v2/audit/{id}",
    "summary": "PATCH operation on Audit resource (Endpoint #78)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-078",
      "resource": "audit",
      "data": {
        "id": "res_1078",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-079",
    "group": "Workspaces",
    "method": "DELETE",
    "path": "/v2/workspaces/{id}",
    "summary": "DELETE operation on Workspaces resource (Endpoint #79)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-079",
      "resource": "workspaces",
      "data": {
        "id": "res_1079",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-080",
    "group": "CRM Accounts",
    "method": "GET",
    "path": "/v2/crm-accounts/{id}",
    "summary": "GET operation on CRM Accounts resource (Endpoint #80)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-080",
      "resource": "crm-accounts",
      "data": {
        "id": "res_1080",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-081",
    "group": "CRM Deals",
    "method": "POST",
    "path": "/v2/crm-deals",
    "summary": "POST operation on CRM Deals resource (Endpoint #81)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-081",
      "resource": "crm-deals",
      "data": {
        "id": "res_1081",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-082",
    "group": "Inventory SKUs",
    "method": "PUT",
    "path": "/v2/inventory-skus/{id}",
    "summary": "PUT operation on Inventory SKUs resource (Endpoint #82)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-082",
      "resource": "inventory-skus",
      "data": {
        "id": "res_1082",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-083",
    "group": "Warehouses",
    "method": "PATCH",
    "path": "/v2/warehouses/{id}",
    "summary": "PATCH operation on Warehouses resource (Endpoint #83)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-083",
      "resource": "warehouses",
      "data": {
        "id": "res_1083",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-084",
    "group": "Analytics",
    "method": "DELETE",
    "path": "/v2/analytics/{id}",
    "summary": "DELETE operation on Analytics resource (Endpoint #84)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-084",
      "resource": "analytics",
      "data": {
        "id": "res_1084",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-085",
    "group": "Billing",
    "method": "GET",
    "path": "/v2/billing",
    "summary": "GET operation on Billing resource (Endpoint #85)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-085",
      "resource": "billing",
      "data": {
        "id": "res_1085",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-086",
    "group": "Webhooks",
    "method": "POST",
    "path": "/v2/webhooks/{id}",
    "summary": "POST operation on Webhooks resource (Endpoint #86)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-086",
      "resource": "webhooks",
      "data": {
        "id": "res_1086",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-087",
    "group": "RBAC",
    "method": "PUT",
    "path": "/v2/rbac/{id}",
    "summary": "PUT operation on RBAC resource (Endpoint #87)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-087",
      "resource": "rbac",
      "data": {
        "id": "res_1087",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-088",
    "group": "Audit",
    "method": "PATCH",
    "path": "/v2/audit/{id}",
    "summary": "PATCH operation on Audit resource (Endpoint #88)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-088",
      "resource": "audit",
      "data": {
        "id": "res_1088",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-089",
    "group": "Workspaces",
    "method": "DELETE",
    "path": "/v2/workspaces/{id}",
    "summary": "DELETE operation on Workspaces resource (Endpoint #89)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-089",
      "resource": "workspaces",
      "data": {
        "id": "res_1089",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-090",
    "group": "CRM Accounts",
    "method": "GET",
    "path": "/v2/crm-accounts/{id}",
    "summary": "GET operation on CRM Accounts resource (Endpoint #90)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-090",
      "resource": "crm-accounts",
      "data": {
        "id": "res_1090",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-091",
    "group": "CRM Deals",
    "method": "POST",
    "path": "/v2/crm-deals",
    "summary": "POST operation on CRM Deals resource (Endpoint #91)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-091",
      "resource": "crm-deals",
      "data": {
        "id": "res_1091",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-092",
    "group": "Inventory SKUs",
    "method": "PUT",
    "path": "/v2/inventory-skus/{id}",
    "summary": "PUT operation on Inventory SKUs resource (Endpoint #92)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-092",
      "resource": "inventory-skus",
      "data": {
        "id": "res_1092",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-093",
    "group": "Warehouses",
    "method": "PATCH",
    "path": "/v2/warehouses/{id}",
    "summary": "PATCH operation on Warehouses resource (Endpoint #93)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-093",
      "resource": "warehouses",
      "data": {
        "id": "res_1093",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-094",
    "group": "Analytics",
    "method": "DELETE",
    "path": "/v2/analytics/{id}",
    "summary": "DELETE operation on Analytics resource (Endpoint #94)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-094",
      "resource": "analytics",
      "data": {
        "id": "res_1094",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-095",
    "group": "Billing",
    "method": "GET",
    "path": "/v2/billing",
    "summary": "GET operation on Billing resource (Endpoint #95)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-095",
      "resource": "billing",
      "data": {
        "id": "res_1095",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-096",
    "group": "Webhooks",
    "method": "POST",
    "path": "/v2/webhooks/{id}",
    "summary": "POST operation on Webhooks resource (Endpoint #96)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-096",
      "resource": "webhooks",
      "data": {
        "id": "res_1096",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-097",
    "group": "RBAC",
    "method": "PUT",
    "path": "/v2/rbac/{id}",
    "summary": "PUT operation on RBAC resource (Endpoint #97)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-097",
      "resource": "rbac",
      "data": {
        "id": "res_1097",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-098",
    "group": "Audit",
    "method": "PATCH",
    "path": "/v2/audit/{id}",
    "summary": "PATCH operation on Audit resource (Endpoint #98)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-098",
      "resource": "audit",
      "data": {
        "id": "res_1098",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-099",
    "group": "Workspaces",
    "method": "DELETE",
    "path": "/v2/workspaces/{id}",
    "summary": "DELETE operation on Workspaces resource (Endpoint #99)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-099",
      "resource": "workspaces",
      "data": {
        "id": "res_1099",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-100",
    "group": "CRM Accounts",
    "method": "GET",
    "path": "/v2/crm-accounts/{id}",
    "summary": "GET operation on CRM Accounts resource (Endpoint #100)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-100",
      "resource": "crm-accounts",
      "data": {
        "id": "res_1100",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-101",
    "group": "CRM Deals",
    "method": "POST",
    "path": "/v2/crm-deals",
    "summary": "POST operation on CRM Deals resource (Endpoint #101)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-101",
      "resource": "crm-deals",
      "data": {
        "id": "res_1101",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-102",
    "group": "Inventory SKUs",
    "method": "PUT",
    "path": "/v2/inventory-skus/{id}",
    "summary": "PUT operation on Inventory SKUs resource (Endpoint #102)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-102",
      "resource": "inventory-skus",
      "data": {
        "id": "res_1102",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-103",
    "group": "Warehouses",
    "method": "PATCH",
    "path": "/v2/warehouses/{id}",
    "summary": "PATCH operation on Warehouses resource (Endpoint #103)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-103",
      "resource": "warehouses",
      "data": {
        "id": "res_1103",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-104",
    "group": "Analytics",
    "method": "DELETE",
    "path": "/v2/analytics/{id}",
    "summary": "DELETE operation on Analytics resource (Endpoint #104)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-104",
      "resource": "analytics",
      "data": {
        "id": "res_1104",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-105",
    "group": "Billing",
    "method": "GET",
    "path": "/v2/billing",
    "summary": "GET operation on Billing resource (Endpoint #105)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-105",
      "resource": "billing",
      "data": {
        "id": "res_1105",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-106",
    "group": "Webhooks",
    "method": "POST",
    "path": "/v2/webhooks/{id}",
    "summary": "POST operation on Webhooks resource (Endpoint #106)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-106",
      "resource": "webhooks",
      "data": {
        "id": "res_1106",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-107",
    "group": "RBAC",
    "method": "PUT",
    "path": "/v2/rbac/{id}",
    "summary": "PUT operation on RBAC resource (Endpoint #107)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-107",
      "resource": "rbac",
      "data": {
        "id": "res_1107",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-108",
    "group": "Audit",
    "method": "PATCH",
    "path": "/v2/audit/{id}",
    "summary": "PATCH operation on Audit resource (Endpoint #108)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-108",
      "resource": "audit",
      "data": {
        "id": "res_1108",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-109",
    "group": "Workspaces",
    "method": "DELETE",
    "path": "/v2/workspaces/{id}",
    "summary": "DELETE operation on Workspaces resource (Endpoint #109)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-109",
      "resource": "workspaces",
      "data": {
        "id": "res_1109",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-110",
    "group": "CRM Accounts",
    "method": "GET",
    "path": "/v2/crm-accounts/{id}",
    "summary": "GET operation on CRM Accounts resource (Endpoint #110)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-110",
      "resource": "crm-accounts",
      "data": {
        "id": "res_1110",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-111",
    "group": "CRM Deals",
    "method": "POST",
    "path": "/v2/crm-deals",
    "summary": "POST operation on CRM Deals resource (Endpoint #111)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-111",
      "resource": "crm-deals",
      "data": {
        "id": "res_1111",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-112",
    "group": "Inventory SKUs",
    "method": "PUT",
    "path": "/v2/inventory-skus/{id}",
    "summary": "PUT operation on Inventory SKUs resource (Endpoint #112)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-112",
      "resource": "inventory-skus",
      "data": {
        "id": "res_1112",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-113",
    "group": "Warehouses",
    "method": "PATCH",
    "path": "/v2/warehouses/{id}",
    "summary": "PATCH operation on Warehouses resource (Endpoint #113)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-113",
      "resource": "warehouses",
      "data": {
        "id": "res_1113",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-114",
    "group": "Analytics",
    "method": "DELETE",
    "path": "/v2/analytics/{id}",
    "summary": "DELETE operation on Analytics resource (Endpoint #114)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-114",
      "resource": "analytics",
      "data": {
        "id": "res_1114",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-115",
    "group": "Billing",
    "method": "GET",
    "path": "/v2/billing",
    "summary": "GET operation on Billing resource (Endpoint #115)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-115",
      "resource": "billing",
      "data": {
        "id": "res_1115",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-116",
    "group": "Webhooks",
    "method": "POST",
    "path": "/v2/webhooks/{id}",
    "summary": "POST operation on Webhooks resource (Endpoint #116)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-116",
      "resource": "webhooks",
      "data": {
        "id": "res_1116",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-117",
    "group": "RBAC",
    "method": "PUT",
    "path": "/v2/rbac/{id}",
    "summary": "PUT operation on RBAC resource (Endpoint #117)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-117",
      "resource": "rbac",
      "data": {
        "id": "res_1117",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-118",
    "group": "Audit",
    "method": "PATCH",
    "path": "/v2/audit/{id}",
    "summary": "PATCH operation on Audit resource (Endpoint #118)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-118",
      "resource": "audit",
      "data": {
        "id": "res_1118",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-119",
    "group": "Workspaces",
    "method": "DELETE",
    "path": "/v2/workspaces/{id}",
    "summary": "DELETE operation on Workspaces resource (Endpoint #119)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-119",
      "resource": "workspaces",
      "data": {
        "id": "res_1119",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-120",
    "group": "CRM Accounts",
    "method": "GET",
    "path": "/v2/crm-accounts/{id}",
    "summary": "GET operation on CRM Accounts resource (Endpoint #120)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-120",
      "resource": "crm-accounts",
      "data": {
        "id": "res_1120",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-121",
    "group": "CRM Deals",
    "method": "POST",
    "path": "/v2/crm-deals",
    "summary": "POST operation on CRM Deals resource (Endpoint #121)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-121",
      "resource": "crm-deals",
      "data": {
        "id": "res_1121",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-122",
    "group": "Inventory SKUs",
    "method": "PUT",
    "path": "/v2/inventory-skus/{id}",
    "summary": "PUT operation on Inventory SKUs resource (Endpoint #122)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-122",
      "resource": "inventory-skus",
      "data": {
        "id": "res_1122",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-123",
    "group": "Warehouses",
    "method": "PATCH",
    "path": "/v2/warehouses/{id}",
    "summary": "PATCH operation on Warehouses resource (Endpoint #123)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-123",
      "resource": "warehouses",
      "data": {
        "id": "res_1123",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-124",
    "group": "Analytics",
    "method": "DELETE",
    "path": "/v2/analytics/{id}",
    "summary": "DELETE operation on Analytics resource (Endpoint #124)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-124",
      "resource": "analytics",
      "data": {
        "id": "res_1124",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-125",
    "group": "Billing",
    "method": "GET",
    "path": "/v2/billing",
    "summary": "GET operation on Billing resource (Endpoint #125)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-125",
      "resource": "billing",
      "data": {
        "id": "res_1125",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-126",
    "group": "Webhooks",
    "method": "POST",
    "path": "/v2/webhooks/{id}",
    "summary": "POST operation on Webhooks resource (Endpoint #126)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-126",
      "resource": "webhooks",
      "data": {
        "id": "res_1126",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-127",
    "group": "RBAC",
    "method": "PUT",
    "path": "/v2/rbac/{id}",
    "summary": "PUT operation on RBAC resource (Endpoint #127)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-127",
      "resource": "rbac",
      "data": {
        "id": "res_1127",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-128",
    "group": "Audit",
    "method": "PATCH",
    "path": "/v2/audit/{id}",
    "summary": "PATCH operation on Audit resource (Endpoint #128)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-128",
      "resource": "audit",
      "data": {
        "id": "res_1128",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-129",
    "group": "Workspaces",
    "method": "DELETE",
    "path": "/v2/workspaces/{id}",
    "summary": "DELETE operation on Workspaces resource (Endpoint #129)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-129",
      "resource": "workspaces",
      "data": {
        "id": "res_1129",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-130",
    "group": "CRM Accounts",
    "method": "GET",
    "path": "/v2/crm-accounts/{id}",
    "summary": "GET operation on CRM Accounts resource (Endpoint #130)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-130",
      "resource": "crm-accounts",
      "data": {
        "id": "res_1130",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-131",
    "group": "CRM Deals",
    "method": "POST",
    "path": "/v2/crm-deals",
    "summary": "POST operation on CRM Deals resource (Endpoint #131)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-131",
      "resource": "crm-deals",
      "data": {
        "id": "res_1131",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-132",
    "group": "Inventory SKUs",
    "method": "PUT",
    "path": "/v2/inventory-skus/{id}",
    "summary": "PUT operation on Inventory SKUs resource (Endpoint #132)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-132",
      "resource": "inventory-skus",
      "data": {
        "id": "res_1132",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-133",
    "group": "Warehouses",
    "method": "PATCH",
    "path": "/v2/warehouses/{id}",
    "summary": "PATCH operation on Warehouses resource (Endpoint #133)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-133",
      "resource": "warehouses",
      "data": {
        "id": "res_1133",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-134",
    "group": "Analytics",
    "method": "DELETE",
    "path": "/v2/analytics/{id}",
    "summary": "DELETE operation on Analytics resource (Endpoint #134)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-134",
      "resource": "analytics",
      "data": {
        "id": "res_1134",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-135",
    "group": "Billing",
    "method": "GET",
    "path": "/v2/billing",
    "summary": "GET operation on Billing resource (Endpoint #135)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-135",
      "resource": "billing",
      "data": {
        "id": "res_1135",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-136",
    "group": "Webhooks",
    "method": "POST",
    "path": "/v2/webhooks/{id}",
    "summary": "POST operation on Webhooks resource (Endpoint #136)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-136",
      "resource": "webhooks",
      "data": {
        "id": "res_1136",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-137",
    "group": "RBAC",
    "method": "PUT",
    "path": "/v2/rbac/{id}",
    "summary": "PUT operation on RBAC resource (Endpoint #137)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-137",
      "resource": "rbac",
      "data": {
        "id": "res_1137",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-138",
    "group": "Audit",
    "method": "PATCH",
    "path": "/v2/audit/{id}",
    "summary": "PATCH operation on Audit resource (Endpoint #138)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-138",
      "resource": "audit",
      "data": {
        "id": "res_1138",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-139",
    "group": "Workspaces",
    "method": "DELETE",
    "path": "/v2/workspaces/{id}",
    "summary": "DELETE operation on Workspaces resource (Endpoint #139)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-139",
      "resource": "workspaces",
      "data": {
        "id": "res_1139",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-140",
    "group": "CRM Accounts",
    "method": "GET",
    "path": "/v2/crm-accounts/{id}",
    "summary": "GET operation on CRM Accounts resource (Endpoint #140)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-140",
      "resource": "crm-accounts",
      "data": {
        "id": "res_1140",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-141",
    "group": "CRM Deals",
    "method": "POST",
    "path": "/v2/crm-deals",
    "summary": "POST operation on CRM Deals resource (Endpoint #141)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-141",
      "resource": "crm-deals",
      "data": {
        "id": "res_1141",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-142",
    "group": "Inventory SKUs",
    "method": "PUT",
    "path": "/v2/inventory-skus/{id}",
    "summary": "PUT operation on Inventory SKUs resource (Endpoint #142)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-142",
      "resource": "inventory-skus",
      "data": {
        "id": "res_1142",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-143",
    "group": "Warehouses",
    "method": "PATCH",
    "path": "/v2/warehouses/{id}",
    "summary": "PATCH operation on Warehouses resource (Endpoint #143)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-143",
      "resource": "warehouses",
      "data": {
        "id": "res_1143",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-144",
    "group": "Analytics",
    "method": "DELETE",
    "path": "/v2/analytics/{id}",
    "summary": "DELETE operation on Analytics resource (Endpoint #144)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-144",
      "resource": "analytics",
      "data": {
        "id": "res_1144",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-145",
    "group": "Billing",
    "method": "GET",
    "path": "/v2/billing",
    "summary": "GET operation on Billing resource (Endpoint #145)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-145",
      "resource": "billing",
      "data": {
        "id": "res_1145",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-146",
    "group": "Webhooks",
    "method": "POST",
    "path": "/v2/webhooks/{id}",
    "summary": "POST operation on Webhooks resource (Endpoint #146)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-146",
      "resource": "webhooks",
      "data": {
        "id": "res_1146",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-147",
    "group": "RBAC",
    "method": "PUT",
    "path": "/v2/rbac/{id}",
    "summary": "PUT operation on RBAC resource (Endpoint #147)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-147",
      "resource": "rbac",
      "data": {
        "id": "res_1147",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-148",
    "group": "Audit",
    "method": "PATCH",
    "path": "/v2/audit/{id}",
    "summary": "PATCH operation on Audit resource (Endpoint #148)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-148",
      "resource": "audit",
      "data": {
        "id": "res_1148",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-149",
    "group": "Workspaces",
    "method": "DELETE",
    "path": "/v2/workspaces/{id}",
    "summary": "DELETE operation on Workspaces resource (Endpoint #149)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-149",
      "resource": "workspaces",
      "data": {
        "id": "res_1149",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-150",
    "group": "CRM Accounts",
    "method": "GET",
    "path": "/v2/crm-accounts/{id}",
    "summary": "GET operation on CRM Accounts resource (Endpoint #150)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-150",
      "resource": "crm-accounts",
      "data": {
        "id": "res_1150",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-151",
    "group": "CRM Deals",
    "method": "POST",
    "path": "/v2/crm-deals",
    "summary": "POST operation on CRM Deals resource (Endpoint #151)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-151",
      "resource": "crm-deals",
      "data": {
        "id": "res_1151",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-152",
    "group": "Inventory SKUs",
    "method": "PUT",
    "path": "/v2/inventory-skus/{id}",
    "summary": "PUT operation on Inventory SKUs resource (Endpoint #152)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-152",
      "resource": "inventory-skus",
      "data": {
        "id": "res_1152",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-153",
    "group": "Warehouses",
    "method": "PATCH",
    "path": "/v2/warehouses/{id}",
    "summary": "PATCH operation on Warehouses resource (Endpoint #153)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-153",
      "resource": "warehouses",
      "data": {
        "id": "res_1153",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-154",
    "group": "Analytics",
    "method": "DELETE",
    "path": "/v2/analytics/{id}",
    "summary": "DELETE operation on Analytics resource (Endpoint #154)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-154",
      "resource": "analytics",
      "data": {
        "id": "res_1154",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-155",
    "group": "Billing",
    "method": "GET",
    "path": "/v2/billing",
    "summary": "GET operation on Billing resource (Endpoint #155)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-155",
      "resource": "billing",
      "data": {
        "id": "res_1155",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-156",
    "group": "Webhooks",
    "method": "POST",
    "path": "/v2/webhooks/{id}",
    "summary": "POST operation on Webhooks resource (Endpoint #156)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-156",
      "resource": "webhooks",
      "data": {
        "id": "res_1156",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-157",
    "group": "RBAC",
    "method": "PUT",
    "path": "/v2/rbac/{id}",
    "summary": "PUT operation on RBAC resource (Endpoint #157)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-157",
      "resource": "rbac",
      "data": {
        "id": "res_1157",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-158",
    "group": "Audit",
    "method": "PATCH",
    "path": "/v2/audit/{id}",
    "summary": "PATCH operation on Audit resource (Endpoint #158)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-158",
      "resource": "audit",
      "data": {
        "id": "res_1158",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-159",
    "group": "Workspaces",
    "method": "DELETE",
    "path": "/v2/workspaces/{id}",
    "summary": "DELETE operation on Workspaces resource (Endpoint #159)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-159",
      "resource": "workspaces",
      "data": {
        "id": "res_1159",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-160",
    "group": "CRM Accounts",
    "method": "GET",
    "path": "/v2/crm-accounts/{id}",
    "summary": "GET operation on CRM Accounts resource (Endpoint #160)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-160",
      "resource": "crm-accounts",
      "data": {
        "id": "res_1160",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-161",
    "group": "CRM Deals",
    "method": "POST",
    "path": "/v2/crm-deals",
    "summary": "POST operation on CRM Deals resource (Endpoint #161)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-161",
      "resource": "crm-deals",
      "data": {
        "id": "res_1161",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-162",
    "group": "Inventory SKUs",
    "method": "PUT",
    "path": "/v2/inventory-skus/{id}",
    "summary": "PUT operation on Inventory SKUs resource (Endpoint #162)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-162",
      "resource": "inventory-skus",
      "data": {
        "id": "res_1162",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-163",
    "group": "Warehouses",
    "method": "PATCH",
    "path": "/v2/warehouses/{id}",
    "summary": "PATCH operation on Warehouses resource (Endpoint #163)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-163",
      "resource": "warehouses",
      "data": {
        "id": "res_1163",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-164",
    "group": "Analytics",
    "method": "DELETE",
    "path": "/v2/analytics/{id}",
    "summary": "DELETE operation on Analytics resource (Endpoint #164)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-164",
      "resource": "analytics",
      "data": {
        "id": "res_1164",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-165",
    "group": "Billing",
    "method": "GET",
    "path": "/v2/billing",
    "summary": "GET operation on Billing resource (Endpoint #165)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-165",
      "resource": "billing",
      "data": {
        "id": "res_1165",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-166",
    "group": "Webhooks",
    "method": "POST",
    "path": "/v2/webhooks/{id}",
    "summary": "POST operation on Webhooks resource (Endpoint #166)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-166",
      "resource": "webhooks",
      "data": {
        "id": "res_1166",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-167",
    "group": "RBAC",
    "method": "PUT",
    "path": "/v2/rbac/{id}",
    "summary": "PUT operation on RBAC resource (Endpoint #167)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-167",
      "resource": "rbac",
      "data": {
        "id": "res_1167",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-168",
    "group": "Audit",
    "method": "PATCH",
    "path": "/v2/audit/{id}",
    "summary": "PATCH operation on Audit resource (Endpoint #168)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-168",
      "resource": "audit",
      "data": {
        "id": "res_1168",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-169",
    "group": "Workspaces",
    "method": "DELETE",
    "path": "/v2/workspaces/{id}",
    "summary": "DELETE operation on Workspaces resource (Endpoint #169)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-169",
      "resource": "workspaces",
      "data": {
        "id": "res_1169",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-170",
    "group": "CRM Accounts",
    "method": "GET",
    "path": "/v2/crm-accounts/{id}",
    "summary": "GET operation on CRM Accounts resource (Endpoint #170)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-170",
      "resource": "crm-accounts",
      "data": {
        "id": "res_1170",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-171",
    "group": "CRM Deals",
    "method": "POST",
    "path": "/v2/crm-deals",
    "summary": "POST operation on CRM Deals resource (Endpoint #171)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-171",
      "resource": "crm-deals",
      "data": {
        "id": "res_1171",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-172",
    "group": "Inventory SKUs",
    "method": "PUT",
    "path": "/v2/inventory-skus/{id}",
    "summary": "PUT operation on Inventory SKUs resource (Endpoint #172)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-172",
      "resource": "inventory-skus",
      "data": {
        "id": "res_1172",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-173",
    "group": "Warehouses",
    "method": "PATCH",
    "path": "/v2/warehouses/{id}",
    "summary": "PATCH operation on Warehouses resource (Endpoint #173)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-173",
      "resource": "warehouses",
      "data": {
        "id": "res_1173",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-174",
    "group": "Analytics",
    "method": "DELETE",
    "path": "/v2/analytics/{id}",
    "summary": "DELETE operation on Analytics resource (Endpoint #174)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-174",
      "resource": "analytics",
      "data": {
        "id": "res_1174",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-175",
    "group": "Billing",
    "method": "GET",
    "path": "/v2/billing",
    "summary": "GET operation on Billing resource (Endpoint #175)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-175",
      "resource": "billing",
      "data": {
        "id": "res_1175",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-176",
    "group": "Webhooks",
    "method": "POST",
    "path": "/v2/webhooks/{id}",
    "summary": "POST operation on Webhooks resource (Endpoint #176)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-176",
      "resource": "webhooks",
      "data": {
        "id": "res_1176",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-177",
    "group": "RBAC",
    "method": "PUT",
    "path": "/v2/rbac/{id}",
    "summary": "PUT operation on RBAC resource (Endpoint #177)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-177",
      "resource": "rbac",
      "data": {
        "id": "res_1177",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-178",
    "group": "Audit",
    "method": "PATCH",
    "path": "/v2/audit/{id}",
    "summary": "PATCH operation on Audit resource (Endpoint #178)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-178",
      "resource": "audit",
      "data": {
        "id": "res_1178",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-179",
    "group": "Workspaces",
    "method": "DELETE",
    "path": "/v2/workspaces/{id}",
    "summary": "DELETE operation on Workspaces resource (Endpoint #179)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-179",
      "resource": "workspaces",
      "data": {
        "id": "res_1179",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-180",
    "group": "CRM Accounts",
    "method": "GET",
    "path": "/v2/crm-accounts/{id}",
    "summary": "GET operation on CRM Accounts resource (Endpoint #180)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-180",
      "resource": "crm-accounts",
      "data": {
        "id": "res_1180",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-181",
    "group": "CRM Deals",
    "method": "POST",
    "path": "/v2/crm-deals",
    "summary": "POST operation on CRM Deals resource (Endpoint #181)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-181",
      "resource": "crm-deals",
      "data": {
        "id": "res_1181",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-182",
    "group": "Inventory SKUs",
    "method": "PUT",
    "path": "/v2/inventory-skus/{id}",
    "summary": "PUT operation on Inventory SKUs resource (Endpoint #182)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-182",
      "resource": "inventory-skus",
      "data": {
        "id": "res_1182",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-183",
    "group": "Warehouses",
    "method": "PATCH",
    "path": "/v2/warehouses/{id}",
    "summary": "PATCH operation on Warehouses resource (Endpoint #183)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-183",
      "resource": "warehouses",
      "data": {
        "id": "res_1183",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-184",
    "group": "Analytics",
    "method": "DELETE",
    "path": "/v2/analytics/{id}",
    "summary": "DELETE operation on Analytics resource (Endpoint #184)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-184",
      "resource": "analytics",
      "data": {
        "id": "res_1184",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-185",
    "group": "Billing",
    "method": "GET",
    "path": "/v2/billing",
    "summary": "GET operation on Billing resource (Endpoint #185)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-185",
      "resource": "billing",
      "data": {
        "id": "res_1185",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-186",
    "group": "Webhooks",
    "method": "POST",
    "path": "/v2/webhooks/{id}",
    "summary": "POST operation on Webhooks resource (Endpoint #186)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-186",
      "resource": "webhooks",
      "data": {
        "id": "res_1186",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-187",
    "group": "RBAC",
    "method": "PUT",
    "path": "/v2/rbac/{id}",
    "summary": "PUT operation on RBAC resource (Endpoint #187)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-187",
      "resource": "rbac",
      "data": {
        "id": "res_1187",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-188",
    "group": "Audit",
    "method": "PATCH",
    "path": "/v2/audit/{id}",
    "summary": "PATCH operation on Audit resource (Endpoint #188)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-188",
      "resource": "audit",
      "data": {
        "id": "res_1188",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-189",
    "group": "Workspaces",
    "method": "DELETE",
    "path": "/v2/workspaces/{id}",
    "summary": "DELETE operation on Workspaces resource (Endpoint #189)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-189",
      "resource": "workspaces",
      "data": {
        "id": "res_1189",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-190",
    "group": "CRM Accounts",
    "method": "GET",
    "path": "/v2/crm-accounts/{id}",
    "summary": "GET operation on CRM Accounts resource (Endpoint #190)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-190",
      "resource": "crm-accounts",
      "data": {
        "id": "res_1190",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-191",
    "group": "CRM Deals",
    "method": "POST",
    "path": "/v2/crm-deals",
    "summary": "POST operation on CRM Deals resource (Endpoint #191)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-191",
      "resource": "crm-deals",
      "data": {
        "id": "res_1191",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-192",
    "group": "Inventory SKUs",
    "method": "PUT",
    "path": "/v2/inventory-skus/{id}",
    "summary": "PUT operation on Inventory SKUs resource (Endpoint #192)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-192",
      "resource": "inventory-skus",
      "data": {
        "id": "res_1192",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-193",
    "group": "Warehouses",
    "method": "PATCH",
    "path": "/v2/warehouses/{id}",
    "summary": "PATCH operation on Warehouses resource (Endpoint #193)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-193",
      "resource": "warehouses",
      "data": {
        "id": "res_1193",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-194",
    "group": "Analytics",
    "method": "DELETE",
    "path": "/v2/analytics/{id}",
    "summary": "DELETE operation on Analytics resource (Endpoint #194)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-194",
      "resource": "analytics",
      "data": {
        "id": "res_1194",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-195",
    "group": "Billing",
    "method": "GET",
    "path": "/v2/billing",
    "summary": "GET operation on Billing resource (Endpoint #195)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-195",
      "resource": "billing",
      "data": {
        "id": "res_1195",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-196",
    "group": "Webhooks",
    "method": "POST",
    "path": "/v2/webhooks/{id}",
    "summary": "POST operation on Webhooks resource (Endpoint #196)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-196",
      "resource": "webhooks",
      "data": {
        "id": "res_1196",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-197",
    "group": "RBAC",
    "method": "PUT",
    "path": "/v2/rbac/{id}",
    "summary": "PUT operation on RBAC resource (Endpoint #197)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-197",
      "resource": "rbac",
      "data": {
        "id": "res_1197",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-198",
    "group": "Audit",
    "method": "PATCH",
    "path": "/v2/audit/{id}",
    "summary": "PATCH operation on Audit resource (Endpoint #198)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-198",
      "resource": "audit",
      "data": {
        "id": "res_1198",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-199",
    "group": "Workspaces",
    "method": "DELETE",
    "path": "/v2/workspaces/{id}",
    "summary": "DELETE operation on Workspaces resource (Endpoint #199)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-199",
      "resource": "workspaces",
      "data": {
        "id": "res_1199",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-200",
    "group": "CRM Accounts",
    "method": "GET",
    "path": "/v2/crm-accounts/{id}",
    "summary": "GET operation on CRM Accounts resource (Endpoint #200)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-200",
      "resource": "crm-accounts",
      "data": {
        "id": "res_1200",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-201",
    "group": "CRM Deals",
    "method": "POST",
    "path": "/v2/crm-deals",
    "summary": "POST operation on CRM Deals resource (Endpoint #201)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-201",
      "resource": "crm-deals",
      "data": {
        "id": "res_1201",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-202",
    "group": "Inventory SKUs",
    "method": "PUT",
    "path": "/v2/inventory-skus/{id}",
    "summary": "PUT operation on Inventory SKUs resource (Endpoint #202)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-202",
      "resource": "inventory-skus",
      "data": {
        "id": "res_1202",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-203",
    "group": "Warehouses",
    "method": "PATCH",
    "path": "/v2/warehouses/{id}",
    "summary": "PATCH operation on Warehouses resource (Endpoint #203)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-203",
      "resource": "warehouses",
      "data": {
        "id": "res_1203",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-204",
    "group": "Analytics",
    "method": "DELETE",
    "path": "/v2/analytics/{id}",
    "summary": "DELETE operation on Analytics resource (Endpoint #204)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-204",
      "resource": "analytics",
      "data": {
        "id": "res_1204",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-205",
    "group": "Billing",
    "method": "GET",
    "path": "/v2/billing",
    "summary": "GET operation on Billing resource (Endpoint #205)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-205",
      "resource": "billing",
      "data": {
        "id": "res_1205",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-206",
    "group": "Webhooks",
    "method": "POST",
    "path": "/v2/webhooks/{id}",
    "summary": "POST operation on Webhooks resource (Endpoint #206)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-206",
      "resource": "webhooks",
      "data": {
        "id": "res_1206",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-207",
    "group": "RBAC",
    "method": "PUT",
    "path": "/v2/rbac/{id}",
    "summary": "PUT operation on RBAC resource (Endpoint #207)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-207",
      "resource": "rbac",
      "data": {
        "id": "res_1207",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-208",
    "group": "Audit",
    "method": "PATCH",
    "path": "/v2/audit/{id}",
    "summary": "PATCH operation on Audit resource (Endpoint #208)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-208",
      "resource": "audit",
      "data": {
        "id": "res_1208",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-209",
    "group": "Workspaces",
    "method": "DELETE",
    "path": "/v2/workspaces/{id}",
    "summary": "DELETE operation on Workspaces resource (Endpoint #209)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-209",
      "resource": "workspaces",
      "data": {
        "id": "res_1209",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-210",
    "group": "CRM Accounts",
    "method": "GET",
    "path": "/v2/crm-accounts/{id}",
    "summary": "GET operation on CRM Accounts resource (Endpoint #210)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-210",
      "resource": "crm-accounts",
      "data": {
        "id": "res_1210",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-211",
    "group": "CRM Deals",
    "method": "POST",
    "path": "/v2/crm-deals",
    "summary": "POST operation on CRM Deals resource (Endpoint #211)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-211",
      "resource": "crm-deals",
      "data": {
        "id": "res_1211",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-212",
    "group": "Inventory SKUs",
    "method": "PUT",
    "path": "/v2/inventory-skus/{id}",
    "summary": "PUT operation on Inventory SKUs resource (Endpoint #212)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-212",
      "resource": "inventory-skus",
      "data": {
        "id": "res_1212",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-213",
    "group": "Warehouses",
    "method": "PATCH",
    "path": "/v2/warehouses/{id}",
    "summary": "PATCH operation on Warehouses resource (Endpoint #213)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-213",
      "resource": "warehouses",
      "data": {
        "id": "res_1213",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-214",
    "group": "Analytics",
    "method": "DELETE",
    "path": "/v2/analytics/{id}",
    "summary": "DELETE operation on Analytics resource (Endpoint #214)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-214",
      "resource": "analytics",
      "data": {
        "id": "res_1214",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-215",
    "group": "Billing",
    "method": "GET",
    "path": "/v2/billing",
    "summary": "GET operation on Billing resource (Endpoint #215)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-215",
      "resource": "billing",
      "data": {
        "id": "res_1215",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-216",
    "group": "Webhooks",
    "method": "POST",
    "path": "/v2/webhooks/{id}",
    "summary": "POST operation on Webhooks resource (Endpoint #216)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-216",
      "resource": "webhooks",
      "data": {
        "id": "res_1216",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-217",
    "group": "RBAC",
    "method": "PUT",
    "path": "/v2/rbac/{id}",
    "summary": "PUT operation on RBAC resource (Endpoint #217)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-217",
      "resource": "rbac",
      "data": {
        "id": "res_1217",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-218",
    "group": "Audit",
    "method": "PATCH",
    "path": "/v2/audit/{id}",
    "summary": "PATCH operation on Audit resource (Endpoint #218)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-218",
      "resource": "audit",
      "data": {
        "id": "res_1218",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-219",
    "group": "Workspaces",
    "method": "DELETE",
    "path": "/v2/workspaces/{id}",
    "summary": "DELETE operation on Workspaces resource (Endpoint #219)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-219",
      "resource": "workspaces",
      "data": {
        "id": "res_1219",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-220",
    "group": "CRM Accounts",
    "method": "GET",
    "path": "/v2/crm-accounts/{id}",
    "summary": "GET operation on CRM Accounts resource (Endpoint #220)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-220",
      "resource": "crm-accounts",
      "data": {
        "id": "res_1220",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-221",
    "group": "CRM Deals",
    "method": "POST",
    "path": "/v2/crm-deals",
    "summary": "POST operation on CRM Deals resource (Endpoint #221)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-221",
      "resource": "crm-deals",
      "data": {
        "id": "res_1221",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-222",
    "group": "Inventory SKUs",
    "method": "PUT",
    "path": "/v2/inventory-skus/{id}",
    "summary": "PUT operation on Inventory SKUs resource (Endpoint #222)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-222",
      "resource": "inventory-skus",
      "data": {
        "id": "res_1222",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-223",
    "group": "Warehouses",
    "method": "PATCH",
    "path": "/v2/warehouses/{id}",
    "summary": "PATCH operation on Warehouses resource (Endpoint #223)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-223",
      "resource": "warehouses",
      "data": {
        "id": "res_1223",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-224",
    "group": "Analytics",
    "method": "DELETE",
    "path": "/v2/analytics/{id}",
    "summary": "DELETE operation on Analytics resource (Endpoint #224)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-224",
      "resource": "analytics",
      "data": {
        "id": "res_1224",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-225",
    "group": "Billing",
    "method": "GET",
    "path": "/v2/billing",
    "summary": "GET operation on Billing resource (Endpoint #225)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-225",
      "resource": "billing",
      "data": {
        "id": "res_1225",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-226",
    "group": "Webhooks",
    "method": "POST",
    "path": "/v2/webhooks/{id}",
    "summary": "POST operation on Webhooks resource (Endpoint #226)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-226",
      "resource": "webhooks",
      "data": {
        "id": "res_1226",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-227",
    "group": "RBAC",
    "method": "PUT",
    "path": "/v2/rbac/{id}",
    "summary": "PUT operation on RBAC resource (Endpoint #227)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-227",
      "resource": "rbac",
      "data": {
        "id": "res_1227",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-228",
    "group": "Audit",
    "method": "PATCH",
    "path": "/v2/audit/{id}",
    "summary": "PATCH operation on Audit resource (Endpoint #228)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-228",
      "resource": "audit",
      "data": {
        "id": "res_1228",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-229",
    "group": "Workspaces",
    "method": "DELETE",
    "path": "/v2/workspaces/{id}",
    "summary": "DELETE operation on Workspaces resource (Endpoint #229)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-229",
      "resource": "workspaces",
      "data": {
        "id": "res_1229",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-230",
    "group": "CRM Accounts",
    "method": "GET",
    "path": "/v2/crm-accounts/{id}",
    "summary": "GET operation on CRM Accounts resource (Endpoint #230)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-230",
      "resource": "crm-accounts",
      "data": {
        "id": "res_1230",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-231",
    "group": "CRM Deals",
    "method": "POST",
    "path": "/v2/crm-deals",
    "summary": "POST operation on CRM Deals resource (Endpoint #231)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-231",
      "resource": "crm-deals",
      "data": {
        "id": "res_1231",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-232",
    "group": "Inventory SKUs",
    "method": "PUT",
    "path": "/v2/inventory-skus/{id}",
    "summary": "PUT operation on Inventory SKUs resource (Endpoint #232)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-232",
      "resource": "inventory-skus",
      "data": {
        "id": "res_1232",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-233",
    "group": "Warehouses",
    "method": "PATCH",
    "path": "/v2/warehouses/{id}",
    "summary": "PATCH operation on Warehouses resource (Endpoint #233)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-233",
      "resource": "warehouses",
      "data": {
        "id": "res_1233",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-234",
    "group": "Analytics",
    "method": "DELETE",
    "path": "/v2/analytics/{id}",
    "summary": "DELETE operation on Analytics resource (Endpoint #234)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-234",
      "resource": "analytics",
      "data": {
        "id": "res_1234",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-235",
    "group": "Billing",
    "method": "GET",
    "path": "/v2/billing",
    "summary": "GET operation on Billing resource (Endpoint #235)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-235",
      "resource": "billing",
      "data": {
        "id": "res_1235",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-236",
    "group": "Webhooks",
    "method": "POST",
    "path": "/v2/webhooks/{id}",
    "summary": "POST operation on Webhooks resource (Endpoint #236)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-236",
      "resource": "webhooks",
      "data": {
        "id": "res_1236",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-237",
    "group": "RBAC",
    "method": "PUT",
    "path": "/v2/rbac/{id}",
    "summary": "PUT operation on RBAC resource (Endpoint #237)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-237",
      "resource": "rbac",
      "data": {
        "id": "res_1237",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-238",
    "group": "Audit",
    "method": "PATCH",
    "path": "/v2/audit/{id}",
    "summary": "PATCH operation on Audit resource (Endpoint #238)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-238",
      "resource": "audit",
      "data": {
        "id": "res_1238",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-239",
    "group": "Workspaces",
    "method": "DELETE",
    "path": "/v2/workspaces/{id}",
    "summary": "DELETE operation on Workspaces resource (Endpoint #239)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-239",
      "resource": "workspaces",
      "data": {
        "id": "res_1239",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-240",
    "group": "CRM Accounts",
    "method": "GET",
    "path": "/v2/crm-accounts/{id}",
    "summary": "GET operation on CRM Accounts resource (Endpoint #240)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-240",
      "resource": "crm-accounts",
      "data": {
        "id": "res_1240",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-241",
    "group": "CRM Deals",
    "method": "POST",
    "path": "/v2/crm-deals",
    "summary": "POST operation on CRM Deals resource (Endpoint #241)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-241",
      "resource": "crm-deals",
      "data": {
        "id": "res_1241",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-242",
    "group": "Inventory SKUs",
    "method": "PUT",
    "path": "/v2/inventory-skus/{id}",
    "summary": "PUT operation on Inventory SKUs resource (Endpoint #242)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-242",
      "resource": "inventory-skus",
      "data": {
        "id": "res_1242",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-243",
    "group": "Warehouses",
    "method": "PATCH",
    "path": "/v2/warehouses/{id}",
    "summary": "PATCH operation on Warehouses resource (Endpoint #243)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-243",
      "resource": "warehouses",
      "data": {
        "id": "res_1243",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-244",
    "group": "Analytics",
    "method": "DELETE",
    "path": "/v2/analytics/{id}",
    "summary": "DELETE operation on Analytics resource (Endpoint #244)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-244",
      "resource": "analytics",
      "data": {
        "id": "res_1244",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-245",
    "group": "Billing",
    "method": "GET",
    "path": "/v2/billing",
    "summary": "GET operation on Billing resource (Endpoint #245)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-245",
      "resource": "billing",
      "data": {
        "id": "res_1245",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-246",
    "group": "Webhooks",
    "method": "POST",
    "path": "/v2/webhooks/{id}",
    "summary": "POST operation on Webhooks resource (Endpoint #246)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-246",
      "resource": "webhooks",
      "data": {
        "id": "res_1246",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-247",
    "group": "RBAC",
    "method": "PUT",
    "path": "/v2/rbac/{id}",
    "summary": "PUT operation on RBAC resource (Endpoint #247)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-247",
      "resource": "rbac",
      "data": {
        "id": "res_1247",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-248",
    "group": "Audit",
    "method": "PATCH",
    "path": "/v2/audit/{id}",
    "summary": "PATCH operation on Audit resource (Endpoint #248)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-248",
      "resource": "audit",
      "data": {
        "id": "res_1248",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-249",
    "group": "Workspaces",
    "method": "DELETE",
    "path": "/v2/workspaces/{id}",
    "summary": "DELETE operation on Workspaces resource (Endpoint #249)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-249",
      "resource": "workspaces",
      "data": {
        "id": "res_1249",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-250",
    "group": "CRM Accounts",
    "method": "GET",
    "path": "/v2/crm-accounts/{id}",
    "summary": "GET operation on CRM Accounts resource (Endpoint #250)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-250",
      "resource": "crm-accounts",
      "data": {
        "id": "res_1250",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-251",
    "group": "CRM Deals",
    "method": "POST",
    "path": "/v2/crm-deals",
    "summary": "POST operation on CRM Deals resource (Endpoint #251)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-251",
      "resource": "crm-deals",
      "data": {
        "id": "res_1251",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-252",
    "group": "Inventory SKUs",
    "method": "PUT",
    "path": "/v2/inventory-skus/{id}",
    "summary": "PUT operation on Inventory SKUs resource (Endpoint #252)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-252",
      "resource": "inventory-skus",
      "data": {
        "id": "res_1252",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-253",
    "group": "Warehouses",
    "method": "PATCH",
    "path": "/v2/warehouses/{id}",
    "summary": "PATCH operation on Warehouses resource (Endpoint #253)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-253",
      "resource": "warehouses",
      "data": {
        "id": "res_1253",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-254",
    "group": "Analytics",
    "method": "DELETE",
    "path": "/v2/analytics/{id}",
    "summary": "DELETE operation on Analytics resource (Endpoint #254)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-254",
      "resource": "analytics",
      "data": {
        "id": "res_1254",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-255",
    "group": "Billing",
    "method": "GET",
    "path": "/v2/billing",
    "summary": "GET operation on Billing resource (Endpoint #255)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-255",
      "resource": "billing",
      "data": {
        "id": "res_1255",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-256",
    "group": "Webhooks",
    "method": "POST",
    "path": "/v2/webhooks/{id}",
    "summary": "POST operation on Webhooks resource (Endpoint #256)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-256",
      "resource": "webhooks",
      "data": {
        "id": "res_1256",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-257",
    "group": "RBAC",
    "method": "PUT",
    "path": "/v2/rbac/{id}",
    "summary": "PUT operation on RBAC resource (Endpoint #257)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-257",
      "resource": "rbac",
      "data": {
        "id": "res_1257",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-258",
    "group": "Audit",
    "method": "PATCH",
    "path": "/v2/audit/{id}",
    "summary": "PATCH operation on Audit resource (Endpoint #258)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-258",
      "resource": "audit",
      "data": {
        "id": "res_1258",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-259",
    "group": "Workspaces",
    "method": "DELETE",
    "path": "/v2/workspaces/{id}",
    "summary": "DELETE operation on Workspaces resource (Endpoint #259)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-259",
      "resource": "workspaces",
      "data": {
        "id": "res_1259",
        "status": "active",
        "region": "us-east-1"
      }
    }
  },
  {
    "id": "API-260",
    "group": "CRM Accounts",
    "method": "GET",
    "path": "/v2/crm-accounts/{id}",
    "summary": "GET operation on CRM Accounts resource (Endpoint #260)",
    "rateLimit": "1200 req/min",
    "sampleResponse": {
      "ok": true,
      "endpointId": "API-260",
      "resource": "crm-accounts",
      "data": {
        "id": "res_1260",
        "status": "active",
        "region": "us-east-1"
      }
    }
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
