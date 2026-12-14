<script setup lang="ts">
import {
  getAxiosErrorMessage,
  NeButton,
  NeHeading,
  NeInlineNotification,
  NeModal,
  NeSkeleton,
  NeToggle
} from '@nethesis/vue-components'
import { useI18n } from 'vue-i18n'
import FormLayout from '@/components/standalone/FormLayout.vue'
import ScheduleUpdateDrawer from '@/components/standalone/update/ScheduleUpdateDrawer.vue'
import UploadImageDrawer from '@/components/standalone/update/UploadImageDrawer.vue'
import InstalledPackagesModal from '@/components/standalone/update/InstalledPackagesModal.vue'
import { computed, onMounted, ref } from 'vue'
import { ubusCall } from '@/lib/standalone/ubus'
import UpdatePackagesModal from '@/components/standalone/update/UpdatePackagesModal.vue'
import SystemUpdateInProgressModal from '@/components/standalone/update/SystemUpdateInProgressModal.vue'
import { getProductName } from '@/lib/config'
import { useNotificationsStore } from '@/stores/notifications'
import { useSystemActionStore } from '@/stores/standalone/systemAction'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faArrowsRotate, faCircleArrowUp, faCircleInfo } from '@fortawesome/free-solid-svg-icons'
import { useAccountInfo } from '@/composables/useAccountInfo'
import SuperuserOnlyTooltip from '@/components/standalone/SuperuserOnlyTooltip.vue'
import AutomaticSystemUpdates from '@/components/standalone/update/AutomaticSystemUpdates.vue'
export type PackageUpdate = {
  package: string
  currentVersion: string
  latestVersion: string
}

export type SystemUpdate = {
  currentVersion: string
  lastVersion: string
  scheduledAt: number
}

const { t, locale } = useI18n()
const notificationsStore = useNotificationsStore()
const systemActionStore = useSystemActionStore()
const { data: accountInfo } = useAccountInfo()

const loading = ref(true)
const error = ref({
  notificationTitle: '',
  notificationDescription: '',
  notificationDetails: ''
})
const cancelScheduleError = ref({
  notificationDescription: '',
  notificationDetails: ''
})

const disableRemoteUpdates = ref(false)

const lastPackageUpdateCheck = ref<Date | null>(null)
const packageUpdates = ref<PackageUpdate[]>([])
const systemUpdateData = ref<SystemUpdate | null>(null)
const isCheckingPackageUpdates = ref(false)
const isCancellingSchedule = ref(false)
const isApplyingSystemUpdate = ref(false)
const noPackageUpdatesAvailable = ref(false)

const automaticUpdatesEnabled = ref(false)
const isChangingAutomaticUpdatesSetting = ref(false)

const showScheduleUpdateDrawer = ref(false)
const showUploadImageDrawer = ref(false)
const showInstalledPackagesModal = ref(false)
const showConfirmCancelScheduleDrawer = ref(false)

const scheduleDate = computed(() =>
  systemUpdateData.value?.scheduledAt && systemUpdateData.value.scheduledAt != -1
    ? new Date(systemUpdateData.value.scheduledAt * 1000)
    : null
)

function cleanError() {
  error.value.notificationTitle = ''
  error.value.notificationDescription = ''
  error.value.notificationDetails = ''
}

function onSystemUpdateStarted() {
  isApplyingSystemUpdate.value = true
  // Pause polling queries (e.g. alerts) while the device reboots/updates
  systemActionStore.setSystemActionInProgress(true)
}

async function fetchUpdatesStatus() {
  cleanError()
  loading.value = true
  disableRemoteUpdates.value = false
  try {
    const lastPackageUpdateCheckResponse = (
      await ubusCall('ns.update', 'get-package-updates-last-check')
    ).data
    if (lastPackageUpdateCheckResponse.lastCheck > 0) {
      lastPackageUpdateCheck.value = new Date(lastPackageUpdateCheckResponse.lastCheck * 1000)
    }

    automaticUpdatesEnabled.value = (
      await ubusCall('ns.update', 'get-automatic-updates-status')
    ).data.enabled

    systemUpdateData.value = (await ubusCall('ns.update', 'check-system-update')).data
  } catch (err: any) {
    disableRemoteUpdates.value = true
    switch (err.response?.data?.message) {
      case 'connection_error':
        error.value.notificationTitle = t('standalone.update.connection_error')
        error.value.notificationDescription = t('standalone.update.connection_error_description')
        break
      case 'maintenance':
        error.value.notificationTitle = t('standalone.update.maintenance')
        error.value.notificationDescription = t('standalone.update.maintenance_description')
        break
      case 'unauthorized':
        error.value.notificationTitle = t('standalone.update.unauthorized')
        error.value.notificationDescription = t('standalone.update.unauthorized_description')
        break
      case 'server_error':
        error.value.notificationTitle = t('standalone.update.server_error')
        error.value.notificationDescription = t('standalone.update.server_error_description')
        break
      case 'repository_url_not_set':
        error.value.notificationTitle = t('standalone.update.repository_url_not_set')
        error.value.notificationDescription = t(
          'standalone.update.repository_url_not_set_description'
        )
        break
      default:
        error.value.notificationTitle = t('standalone.update.generic_error')
        error.value.notificationDescription = t('standalone.update.generic_error_description')
        error.value.notificationDetails = err.toString()
    }
  } finally {
    loading.value = false
  }
}

async function handleAutomaticUpdatesToggle(value: boolean) {
  cleanError()
  try {
    isChangingAutomaticUpdatesSetting.value = true
    await ubusCall('ns.update', 'set-automatic-updates', { enable: value })
    notificationsStore.addNotification({
      id: value ? 'enable-automatic-updates' : 'disable-automatic-updates',
      kind: 'success',
      title: t(
        value
          ? 'standalone.update.automatic_updates_enabled_message'
          : 'standalone.update.automatic_updates_disabled_message'
      )
    })
  } catch (err: any) {
    error.value.notificationTitle = value
      ? t('error.cannot_enable_automatic_updates')
      : t('error.cannot_disable_automatic_updates')
    error.value.notificationDescription = t(getAxiosErrorMessage(err))
    error.value.notificationDetails = err.toString()
    automaticUpdatesEnabled.value = !value
  } finally {
    isChangingAutomaticUpdatesSetting.value = false
  }
}

async function checkPackageUpdates() {
  cleanError()
  try {
    isCheckingPackageUpdates.value = true
    noPackageUpdatesAvailable.value = false
    packageUpdates.value = (await ubusCall('ns.update', 'check-package-updates')).data.updates
    const lastCheck = (await ubusCall('ns.update', 'get-package-updates-last-check')).data.lastCheck
    if (lastCheck > 0) {
      lastPackageUpdateCheck.value = new Date(lastCheck * 1000)
    }

    if (packageUpdates.value.length == 0) {
      noPackageUpdatesAvailable.value = true
    }
  } catch (err: any) {
    error.value.notificationTitle = t('error.cannot_retrieve_package_updates')
    error.value.notificationDescription = t(getAxiosErrorMessage(err))
    error.value.notificationDetails = err.toString()
  } finally {
    isCheckingPackageUpdates.value = false
  }
}

async function cancelSchedule() {
  try {
    isCancellingSchedule.value = true
    await ubusCall('ns.update', 'schedule-system-update', { scheduleAt: -1 })
    closeConfirmCancelScheduleModal()
    await fetchUpdatesStatus()
  } catch (err: any) {
    cancelScheduleError.value.notificationDescription = t(getAxiosErrorMessage(err))
    cancelScheduleError.value.notificationDetails = err.toString()
  } finally {
    isCancellingSchedule.value = false
  }
}

function closeConfirmCancelScheduleModal() {
  cancelScheduleError.value.notificationDescription = ''
  cancelScheduleError.value.notificationDetails = ''
  showConfirmCancelScheduleDrawer.value = false
}

function showEditScheduleDrawer() {
  showScheduleUpdateDrawer.value = true
}

onMounted(() => {
  fetchUpdatesStatus()
})
</script>

<template>
  <NeHeading tag="h3" class="mb-7">{{ t('standalone.update.title') }}</NeHeading>
  <p class="mb-6 max-w-2xl text-sm font-normal text-secondary-neutral">
    {{ t('standalone.update.description', { productName: getProductName() }) }}
  </p>
  <NeInlineNotification
    v-if="error.notificationTitle"
    :title="error.notificationTitle"
    :description="error.notificationDescription"
    class="my-4"
    kind="error"
    ><template v-if="error.notificationDetails" #details>
      {{ error.notificationDetails }}
    </template></NeInlineNotification
  >

  <FormLayout
    :title="t('standalone.update.bug_security_fixes')"
    :description="t('standalone.update.bug_security_fixes_description')"
    class="max-w-4xl"
  >
    <NeSkeleton v-if="loading" :lines="5" />
    <template v-else
      ><i18n-t
        v-if="lastPackageUpdateCheck"
        keypath="standalone.update.last_check"
        tag="p"
        scope="global"
        class="mb-4 text-sm text-tertiary-neutral"
      >
        <template #date>
          <span class="font-medium text-primary-neutral">{{
            new Intl.DateTimeFormat(locale, {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            }).format(lastPackageUpdateCheck)
          }}</span>
        </template>
      </i18n-t>
      <div class="flex flex-wrap items-center gap-3">
        <NeButton
          :disabled="isCheckingPackageUpdates || disableRemoteUpdates"
          :loading="isCheckingPackageUpdates"
          @click="checkPackageUpdates"
        >
          <template #prefix>
            <font-awesome-icon
              :icon="faArrowsRotate"
              class="h-4 w-4"
              aria-hidden="true" /></template
          >{{ t('standalone.update.check_for_fixes') }}</NeButton
        >
        <NeButton kind="tertiary" @click="showInstalledPackagesModal = true">
          {{ t('standalone.update.show_installed_packages') }}
        </NeButton>
      </div>
      <NeInlineNotification
        v-if="noPackageUpdatesAvailable"
        kind="success"
        class="my-6"
        :description="t('standalone.update.all_updates_installed_notification')"
      />
      <div class="mt-6">
        <NeToggle
          v-model="automaticUpdatesEnabled"
          :disabled="isChangingAutomaticUpdatesSetting"
          :label="automaticUpdatesEnabled ? t('common.enabled') : t('common.disabled')"
          :top-label="t('standalone.update.automatic_updates')"
          @update:model-value="handleAutomaticUpdatesToggle"
        />
      </div>
    </template>
  </FormLayout>
  <hr class="my-6" />
  <FormLayout class="max-w-4xl" :title="t('standalone.update.system_update')">
    <template #description>
      <p class="mb-4 text-sm font-normal text-gray-500 dark:text-gray-400">
        {{ t('standalone.update.system_update_description') }}
      </p>
      <div class="mb-4 flex flex-row items-start gap-x-2">
        <FontAwesomeIcon
          :icon="faCircleInfo"
          class="h-4 w-4 text-indigo-500 dark:text-indigo-300"
        />
        <p class="text-sm font-normal text-gray-500 dark:text-gray-400">
          {{ t('standalone.update.system_update_first_tip') }}
        </p>
      </div>
      <div class="mb-4 flex flex-row items-start gap-x-2">
        <FontAwesomeIcon
          :icon="faCircleInfo"
          class="h-4 w-4 text-indigo-500 dark:text-indigo-300"
        />
        <p class="text-sm font-normal text-gray-500 dark:text-gray-400">
          {{ t('standalone.update.system_update_second_tip') }}
        </p>
      </div>
    </template>

    <NeSkeleton v-if="loading" :lines="5" />
    <template v-else>
      <i18n-t
        v-if="systemUpdateData?.currentVersion"
        keypath="standalone.update.installed_release"
        tag="p"
        scope="global"
        class="text-sm text-tertiary-neutral"
      >
        <template #release>
          <span class="font-medium text-primary-neutral">{{
            systemUpdateData.currentVersion
          }}</span>
        </template>
      </i18n-t>
      <NeInlineNotification
        v-if="scheduleDate"
        kind="info"
        class="my-6"
        :title="t('standalone.update.system_update_scheduled')"
        :description="
          t('standalone.update.system_update_scheduled_description', {
            version: systemUpdateData?.lastVersion,
            date: scheduleDate.toLocaleString([], {
              year: 'numeric',
              month: 'numeric',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })
          })
        "
        :primary-button-label="t('common.edit')"
        :secondary-button-label="t('standalone.update.cancel_update')"
        @secondary-click="showConfirmCancelScheduleDrawer = true"
        @primary-click="showEditScheduleDrawer"
      />
      <NeInlineNotification
        v-else-if="
          systemUpdateData?.lastVersion &&
          systemUpdateData.lastVersion != systemUpdateData?.currentVersion
        "
        kind="info"
        class="my-6"
        :title="t('standalone.update.new_release_available')"
        :description="systemUpdateData?.lastVersion"
      />
      <div class="mt-4">
        <NeButton
          v-if="
            systemUpdateData?.lastVersion &&
            systemUpdateData.lastVersion != systemUpdateData?.currentVersion &&
            !scheduleDate
          "
          kind="primary"
          class="mr-4 mb-2"
          :disabled="disableRemoteUpdates"
          @click="showEditScheduleDrawer"
          ><template #prefix>
            <font-awesome-icon
              :icon="faArrowsRotate"
              class="h-4 w-4"
              aria-hidden="true" /></template
          >{{ t('standalone.update.update_system') }}</NeButton
        >
        <SuperuserOnlyTooltip v-if="!scheduleDate" :show="!accountInfo?.is_superuser">
          <NeButton
            kind="tertiary"
            :disabled="!accountInfo?.is_superuser"
            @click="showUploadImageDrawer = true"
            ><template #prefix>
              <FontAwesomeIcon
                :icon="faCircleArrowUp"
                class="h-4 w-4"
                aria-hidden="true" /></template
            >{{ t('standalone.update.update_with_image_file') }}</NeButton
          >
        </SuperuserOnlyTooltip>
      </div>
    </template>
  </FormLayout>
  <hr class="my-6" />
  <AutomaticSystemUpdates />

  <!-- Confirm cancel schedule modal -->
  <NeModal
    :visible="showConfirmCancelScheduleDrawer"
    kind="info"
    :title="t('standalone.update.cancel_update')"
    :primary-label="t('standalone.update.cancel_update')"
    :cancel-label="t('standalone.update.keep_scheduled_update')"
    :primary-button-disabled="isCancellingSchedule"
    :primary-button-loading="isCancellingSchedule"
    :close-aria-label="t('common.close')"
    @primary-click="cancelSchedule"
    @close="!isCancellingSchedule ? closeConfirmCancelScheduleModal() : undefined"
  >
    <p>
      {{
        t('standalone.update.cancel_update_description', { version: systemUpdateData?.lastVersion })
      }}
    </p>
    <NeInlineNotification
      v-if="cancelScheduleError.notificationDescription"
      :title="t('error.cannot_cancel_update_schedule')"
      :description="cancelScheduleError.notificationDescription"
      kind="error"
      class="my-6"
    >
      <template v-if="cancelScheduleError.notificationDetails" #details>
        {{ cancelScheduleError.notificationDetails }}
      </template>
    </NeInlineNotification>
  </NeModal>
  <UpdatePackagesModal
    :package-updates="packageUpdates"
    @close="packageUpdates = []"
    @packages-updated="fetchUpdatesStatus"
  />
  <ScheduleUpdateDrawer
    :is-shown="showScheduleUpdateDrawer"
    :update-version="systemUpdateData?.lastVersion ?? ''"
    :schedule-to-edit="scheduleDate"
    @close="showScheduleUpdateDrawer = false"
    @schedule-saved="fetchUpdatesStatus"
    @system-update-requested="onSystemUpdateStarted"
  />
  <UploadImageDrawer
    :is-shown="showUploadImageDrawer"
    @close="showUploadImageDrawer = false"
    @update-requested="onSystemUpdateStarted"
  />
  <InstalledPackagesModal
    :visible="showInstalledPackagesModal"
    @close="showInstalledPackagesModal = false"
  />
  <SystemUpdateInProgressModal :visible="isApplyingSystemUpdate" />
</template>
