<!--
  Copyright (C) 2024 Nethesis S.r.l.
  SPDX-License-Identifier: GPL-3.0-or-later
-->

<script setup lang="ts">
import { NeHeading, NeInlineNotification, NeLink } from '@nethesis/vue-components'
import { useI18n } from 'vue-i18n'
import { getStandaloneRoutePrefix } from '@/lib/router'
import router from '@/router'
import { useRoute } from 'vue-router'
import SystemInfoCard from '@/components/standalone/dashboard/SystemInfoCard.vue'
import InternetConnectionCard from '@/components/standalone/dashboard/InternetConnectionCard.vue'
import ServiceCard from '@/components/standalone/dashboard/ServiceCard.vue'
import AlertsCard from '@/components/standalone/dashboard/AlertsCard.vue'
import OpenVpnTunnelOrIpsecCard from '@/components/standalone/dashboard/OpenVpnTunnelOrIpsecCard.vue'
import WireguardCard from '@/components/standalone/dashboard/WireguardCard.vue'
import ThreatShieldIpCard from '@/components/standalone/dashboard/ThreatShieldIpCard.vue'
import MacBindingStatusCard from '@/components/standalone/dashboard/MacBindingStatusCard.vue'
import IpsServiceCard from '@/components/standalone/dashboard/IpsServiceCard.vue'
import BackupStatusCard from '@/components/standalone/dashboard/BackupStatusCard.vue'
import HaStatusCard from '@/components/standalone/dashboard/HaStatusCard.vue'
import { useAccountInfo } from '@/composables/useAccountInfo'
import { isManagedByController } from '@/lib/deployment'
import HideAdminsWarningModal from '@/components/standalone/dashboard/HideAdminsWarningModal.vue'
import { ref } from 'vue'
import {
  faCircleInfo,
  faEarthAmericas,
  faGlobe,
  faShield,
  faWifi
} from '@fortawesome/free-solid-svg-icons'

const { t } = useI18n()
const route = useRoute()
const { data: accountInfo } = useAccountInfo()
const showHideAdminsWarningModal = ref(false)

function goTo(path: string) {
  router.push(`${getStandaloneRoutePrefix(route)}${path}`)
}
</script>

<template>
  <div>
    <div class="mb-7 flex flex-wrap items-center gap-4">
      <NeHeading tag="h3" class="mr-auto">{{ t('standalone.dashboard.title') }}</NeHeading>
      <div class="text-sm text-gray-500 dark:text-gray-400">
        {{ t('common.data_updated_every_seconds', { seconds: 20 }) }}
      </div>
    </div>
    <!-- only superusers can act on these warnings -->
    <div v-if="accountInfo?.is_superuser" class="mb-6 space-y-4">
      <!-- account settings aren't available from the controller -->
      <NeInlineNotification
        v-if="accountInfo.default_password"
        :description="t('standalone.dashboard.default_password_description')"
        :primary-button-label="
          isManagedByController() ? '' : t('standalone.dashboard.change_root_password')
        "
        :title="t('standalone.dashboard.default_password_title')"
        kind="warning"
        @primary-click="goTo('/account')"
      />
      <NeInlineNotification
        v-if="accountInfo.ordinary_admins == 0 && !accountInfo.admins_warning_hidden"
        :description="t('standalone.dashboard.no_ordinary_admins_description')"
        :primary-button-label="t('standalone.dashboard.create_admin_accounts')"
        :title="t('standalone.dashboard.no_ordinary_admins_title')"
        :secondary-button-label="t('standalone.dashboard.hide_warning')"
        kind="info"
        @primary-click="goTo('/users-objects/users-database')"
        @secondary-click="showHideAdminsWarningModal = true"
      />
    </div>
    <HideAdminsWarningModal
      :visible="showHideAdminsWarningModal"
      @close="showHideAdminsWarningModal = false"
    />
    <div
      class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-3 2xl:grid-cols-6"
    >
      <!-- system -->
      <SystemInfoCard class="row-span-3 sm:col-span-2" />
      <!-- internet connection -->
      <InternetConnectionCard />
      <!-- multiwan -->
      <ServiceCard service-name="mwan" has-status :icon="faEarthAmericas">
        <template #title>
          <NeLink @click="goTo('/network/multi-wan')">
            {{ t('standalone.dashboard.multiwan') }}
          </NeLink>
        </template>
      </ServiceCard>
      <!-- alerts -->
      <AlertsCard />
      <!-- openvpn rw -->
      <ServiceCard
        service-name="openvpn_rw"
        has-status
        :counter="{
          name: 'openvpn_rw',
          label: t('standalone.dashboard.clients_connected')
        }"
        :icon="faGlobe"
      >
        <template #title>
          <NeLink @click="goTo('/vpn/openvpn-rw')">
            {{ t('standalone.dashboard.openvpn_rw') }}
          </NeLink>
        </template>
      </ServiceCard>
      <!-- ipsec tunnels -->
      <OpenVpnTunnelOrIpsecCard method="ipsec-tunnels">
        <template #title>
          <NeLink @click="goTo('/vpn/ipsec-tunnel')">
            {{ t('standalone.ipsec_tunnel.title') }}
          </NeLink>
        </template>
      </OpenVpnTunnelOrIpsecCard>
      <!-- ovpn tunnels -->
      <OpenVpnTunnelOrIpsecCard method="ovpn-tunnels">
        <template #title>
          <NeLink @click="goTo('/vpn/openvpn-tunnel')">
            {{ t('standalone.openvpn_tunnel.title') }}
          </NeLink>
        </template>
      </OpenVpnTunnelOrIpsecCard>
      <!-- wireguard servers -->
      <WireguardCard>
        <template #title>
          <NeLink @click="goTo('/vpn/wireguard-tunnel')">
            {{ t('standalone.wireguard_tunnel.title') }}
          </NeLink>
        </template>
      </WireguardCard>
      <!-- threat shield IP / banIP -->
      <ThreatShieldIpCard />
      <!-- MAC binding -->
      <MacBindingStatusCard />
      <!-- IPS -->
      <IpsServiceCard />
      <!-- threat shield dns -->
      <ServiceCard service-name="threat_shield_dns" has-status :icon="faShield">
        <template #title>
          <NeLink @click="goTo('/security/threat-shield-dns')">
            {{ t('standalone.threat_shield_dns.title') }}
          </NeLink>
        </template>
      </ServiceCard>
      <!-- hotspot -->
      <ServiceCard service-name="dedalo" has-status :icon="faWifi">
        <template #title>
          <NeLink @click="goTo('/network/hotspot')">
            {{ t('standalone.dashboard.hotspot') }}
          </NeLink>
        </template>
      </ServiceCard>
      <!-- known hosts -->
      <ServiceCard
        :counter="{
          name: 'hosts',
          label: ''
        }"
        :title="t('standalone.dashboard.known_hosts')"
        :icon="faCircleInfo"
      />
      <BackupStatusCard />
      <HaStatusCard />
    </div>
  </div>
</template>
