//  Copyright (C) 2024 Nethesis S.r.l.
//  SPDX-License-Identifier: GPL-3.0-or-later

import { isStandaloneBuild } from '@/lib/config'
import { isManagedByController } from '@/lib/deployment'
import { queryClient } from '@/lib/queryClient'
import { accountInfoQueryOptions } from '@/composables/useAccountInfo'
import { useSetupWizardStore } from '@/stores/standalone/setupWizard'
import { useLoginStore } from '@/stores/standalone/standaloneLogin'
import { createRouter, createWebHashHistory } from 'vue-router'
import { noop } from '@tanstack/vue-query'

const standaloneRoutes = [
  {
    path: 'wizard',
    name: 'Wizard',
    component: () => import('../views/standalone/wizard/WizardShell.vue')
  },
  {
    path: 'dashboard',
    name: 'Dashboard',
    component: () => import('../views/standalone/StandaloneDashboardView.vue')
  },
  {
    path: 'system/subscription',
    name: 'Subscription',
    component: () => import('../views/standalone/system/SubscriptionView.vue')
  },
  {
    path: 'system/systemSettings',
    name: 'SystemSettings',
    component: () => import('../views/standalone/system/SystemSettingsView.vue')
  },
  {
    path: 'system/ssh',
    name: 'SSH',
    component: () => import('../views/standalone/system/SSHView.vue')
  },
  {
    path: 'system/backup-and-restore',
    name: 'BackupAndRestore',
    component: () => import('../views/standalone/system/BackupAndRestoreView.vue')
  },
  {
    path: 'system/reboot-and-shutdown',
    name: 'RebootAndShutdown',
    component: () => import('../views/standalone/system/RebootAndShutdownView.vue')
  },
  {
    path: 'system/update',
    name: 'Update',
    component: () => import('../views/standalone/system/UpdateView.vue')
  },
  {
    path: 'system/factory_reset',
    name: 'FactoryReset',
    component: () => import('../views/standalone/system/FactoryResetView.vue')
  },
  {
    path: 'system/certificates',
    name: 'Certificates',
    component: () => import('../views/standalone/system/CertificatesView.vue')
  },
  {
    path: 'system/controller',
    name: 'Controller',
    component: () => import('../views/standalone/system/ControllerView.vue')
  },
  {
    path: 'network/interfaces-and-devices',
    name: 'Interfaces',
    component: () => import('../views/standalone/network/InterfacesAndDevicesView.vue')
  },
  {
    path: 'network/dns-dhcp',
    name: 'DNSAndDHCP',
    component: () => import('../views/standalone/network/DnsDhcpView.vue')
  },
  {
    path: 'network/multi-wan',
    name: 'MultiWAN',
    component: () => import('../views/standalone/network/MultiWanView.vue')
  },
  {
    path: 'network/routes',
    name: 'Routes',
    component: () => import('../views/standalone/network/RoutesView.vue')
  },
  {
    path: 'network/hotspot',
    name: 'Hotspot',
    component: () => import('../views/standalone/network/HotspotView.vue')
  },
  {
    path: 'network/reverse-proxy',
    name: 'ReverseProxy',
    component: () => import('../views/standalone/network/ReverseProxyView.vue')
  },
  {
    path: 'network/qos',
    name: 'QualityOfService',
    component: () => import('../views/standalone/network/QoSView.vue')
  },
  {
    path: 'users-objects/objects',
    name: 'Objects',
    component: () => import('../views/standalone/users_objects/ObjectsView.vue')
  },
  {
    path: 'firewall/zones-and-policies',
    name: 'ZonesAndPolicies',
    component: () => import('../views/standalone/firewall/ZonesAndPolicies.vue')
  },
  {
    path: 'firewall/port-forward',
    name: 'PortForward',
    component: () => import('../views/standalone/firewall/PortForward.vue')
  },
  {
    path: 'firewall/nat',
    name: 'Nat',
    component: () => import('../views/standalone/firewall/NatView.vue')
  },
  {
    path: 'firewall/rules',
    name: 'FirewallRules',
    component: () => import('../views/standalone/firewall/FirewallRulesView.vue')
  },
  {
    path: 'firewall/conntrack',
    name: 'Conntrack',
    component: () => import('../views/standalone/firewall/ConntrackView.vue')
  },
  {
    path: 'security/flashstart',
    name: 'FlashStart',
    component: () => import('../views/standalone/security/FlashStartView.vue')
  },
  {
    path: 'security/dpi',
    name: 'Dpi',
    component: () => import('../views/standalone/security/DpiFilterView.vue')
  },
  {
    path: 'security/threat-shield-ip',
    name: 'ThreatShield',
    component: () => import('../views/standalone/security/ThreatShieldView.vue')
  },
  {
    path: 'security/threat-shield-dns',
    name: 'ThreatShieldDns',
    component: () => import('../views/standalone/security/ThreatShieldDnsView.vue')
  },
  {
    path: 'system/storage',
    name: 'Storage',
    component: () => import('../views/standalone/system/StorageView.vue')
  },
  {
    path: 'vpn/openvpn-rw',
    name: 'OpenVPNRoadWarrior',
    component: () => import('../views/standalone/vpn/OpenvpnRoadWarriorView.vue')
  },
  {
    path: 'vpn/openvpn-tunnel',
    name: 'OpenVPNTunnel',
    component: () => import('../views/standalone/vpn/OpenvpnTunnelView.vue')
  },
  {
    path: 'vpn/ipsec-tunnel',
    name: 'IPsecTunnel',
    component: () => import('../views/standalone/vpn/IPsecTunnelView.vue')
  },
  {
    path: 'vpn/wireguard-tunnel',
    name: 'WireguardTunnel',
    component: () => import('../views/standalone/vpn/WireguardTunnelView.vue')
  },
  {
    path: 'users-objects/users-database',
    name: 'UsersDatabase',
    component: () => import('../views/standalone/users_objects/UsersDatabaseView.vue')
  },
  {
    path: 'logs',
    name: 'Logs',
    component: () => import('../views/standalone/LogsView.vue')
  },
  {
    path: 'monitoring/real-time-monitoring',
    name: 'RealTimeMonitoring',
    component: () => import('../views/standalone/monitoring/RealTimeMonitoringView.vue')
  },
  {
    path: 'monitoring/live-trace',
    name: 'LiveTrace',
    component: () => import('../views/standalone/monitoring/LiveTraceView.vue')
  },
  {
    path: 'monitoring/netify-informatics',
    name: 'NetifyInformatics',
    component: () => import('../views/standalone/monitoring/NetifyInformaticsView.vue')
  },
  {
    path: 'monitoring/ping-latency-monitor',
    name: 'PingLatencyMonitor',
    component: () => import('../views/standalone/monitoring/PingLatencyMonitorView.vue')
  },
  {
    path: 'monitoring/metrics',
    name: 'MetricsMonitor',
    component: () => import('../views/standalone/monitoring/MetricsView.vue')
  },
  {
    path: 'account',
    name: 'Account',
    component: () => import('../views/standalone/AccountView.vue')
  },
  {
    path: 'security/ips',
    name: 'IPS',
    component: () => import('../views/standalone/security/IpsView.vue')
  }
]

function getStandaloneRoutes() {
  return standaloneRoutes.map((route) => {
    return {
      path: '/standalone/' + route.path,
      name: 'Standalone' + route.name,
      component: route.component
    }
  })
}

function getControllerManageRoutes() {
  return standaloneRoutes.map((route) => {
    return {
      path: route.path,
      name: 'ControllerManage' + route.name,
      component: route.component
    }
  })
}

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      redirect: isStandaloneBuild() ? '/standalone' : '/controller'
    },
    // standalone
    {
      path: '/standalone',
      redirect: '/standalone/dashboard'
    },
    ...getStandaloneRoutes(),
    // controller
    {
      path: '/controller',
      redirect: '/controller/units'
    },
    {
      path: '/controller/units',
      name: 'Units',
      component: () => import('../views/controller/UnitManagerView.vue')
    },
    {
      path: '/controller/account',
      name: 'ControllerAccount',
      component: () => import('../views/controller/AccountView.vue')
    },
    {
      path: '/controller/users',
      name: 'ControllerUsers',
      component: () => import('../views/controller/UsersView.vue')
    },
    {
      path: '/controller/manage/:unitId',
      redirect: () => {
        return 'dashboard'
      }
    },
    {
      path: '/controller/manage/:unitId',
      name: 'ControllerManage',
      component: () => import('../StandaloneApp.vue'),
      children: getControllerManageRoutes()
    },
    {
      path: '/controller/unit-terminal',
      name: 'ControllerUnitTerminal',
      component: () => import('../views/controller/UnitTerminalView.vue')
    },
    {
      path: '/controller/unit-groups',
      name: 'ControllerUnitGroups',
      component: () => import('../views/controller/UnitGroupsView.vue')
    }
  ]
})

// load what the logged user is allowed to change before entering a page, pages read it from the cache
router.beforeEach(async () => {
  const loginStore = useLoginStore()
  if (loginStore.isLoggedIn) {
    // a failure must not block navigation, the page reading the query shows it
    await queryClient.query(accountInfoQueryOptions(loginStore.username)).catch(noop)
  }
})

// redirect to wizard page if not completed
router.beforeEach(async (to) => {
  if (isManagedByController()) {
    // already set up; trapping it in the wizard would leave the operator with no way out
    return true
  }
  const setupWizardStore = useSetupWizardStore()

  if (setupWizardStore.isComplete) {
    if (to.name === 'StandaloneWizard') {
      // cannot access wizard page since it's already completed
      return { name: 'StandaloneDashboard' }
    }
  } else {
    // setup wizard not completed
    if (to.name !== 'StandaloneWizard') {
      return { name: 'StandaloneWizard' }
    }
  }
})

export default router
