<!--
  Copyright (C) 2026 Nethesis S.r.l.
  SPDX-License-Identifier: GPL-3.0-or-later
-->

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { ubusCall, ValidationError } from '@/lib/standalone/ubus'
import {
  NeCombobox,
  NeFileInput,
  NeProgressBar,
  NeInlineNotification,
  NeButton,
  NeTooltip,
  NeSkeleton,
  NeSideDrawer,
  NeRadioSelection,
  NeTextInput,
  getAxiosErrorMessage,
  focusElement,
  byteFormat1024,
  formatDateLoc
} from '@nethesis/vue-components'
import { NeModal } from '@nethesis/vue-components'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { validateRequired } from '@/lib/validation'
import FormLayout from '@/components/standalone/FormLayout.vue'
import { uploadFile } from '@/lib/standalone/fileUpload'
import { faRotate } from '@fortawesome/free-solid-svg-icons'
import { useSubscriptionStore } from '@/stores/standalone/subscription.ts'
import { useAccountInfo } from '@/composables/useAccountInfo'
import SuperuserOnlyTooltip from '@/components/standalone/SuperuserOnlyTooltip.vue'

const { t } = useI18n()
const { data: accountInfo } = useAccountInfo()
const RESTORE_WAIT_TIME = 45000

const formRestore = ref({
  passphrase: '',
  file: undefined,
  backup: ''
})

const subscription = useSubscriptionStore()
const loadingBackups = ref(false)
const loading = computed(() => subscription.loading || loadingBackups.value)
const loadingRestore = ref(false)
const showRestoreDrawer = ref(false)
const typeRestore = ref('upload_file')
const listBackups: any = ref([])
const isRestoring = ref(false)
const restoreProgress = ref(0)
const restoreIntervalRef = ref<number | undefined>()
const restoreTimeoutRef = ref<number | undefined>()
const sourceRestoreOptions = computed(() => [
  {
    id: 'from_backup',
    label: t('standalone.backup_and_restore.restore.from_backup')
  },
  {
    id: 'upload_file',
    label: t('standalone.backup_and_restore.restore.from_file'),
    disabled: !accountInfo.value?.is_superuser
  }
])
const passphraseRef = ref()
const fileRef = ref()
const backupRef = ref()

const uploadProgress = ref(0)
const isUploadingBackupFile = ref(false)
const uploadedBackupFileName = ref('')
const canRestoreBackupFile = ref(false)

const errorPage = ref({
  notificationTitle: '',
  notificationDescription: '',
  notificationDetails: ''
})
const errorRestoreBackup = ref({
  notificationTitle: '',
  notificationDescription: '',
  notificationDetails: ''
})
const errorRestore = ref({
  passphrase: '',
  file: '',
  backup: ''
})

// The passphrase input flips from "Optional" to required whenever the
// selected backup is encrypted. We detect that from the id suffix: the
// ingest pipeline writes .gpg only when the appliance encrypted the
// payload with the configured passphrase.
const isPassphraseRequired = computed(() => {
  if (typeRestore.value === 'from_backup') {
    return formRestore.value.backup.toLowerCase().endsWith('.gpg')
  }
  if (typeRestore.value === 'upload_file' && formRestore.value.file) {
    return (formRestore.value.file as File).name.toLowerCase().endsWith('.gpg')
  }
  return false
})

watch(
  () => subscription.error,
  (error) => {
    if (error) {
      errorPage.value.notificationTitle = t('error.cannot_retrieve_subscription_info')
      errorPage.value.notificationDescription = t(getAxiosErrorMessage(error))
      errorPage.value.notificationDetails = error.toString()
    }
  },
  { immediate: true }
)

watch(
  () => subscription.isActive,
  async (isActive) => {
    if (isActive) {
      typeRestore.value = 'from_backup'
      loadingBackups.value = true
      await getBackups()
      loadingBackups.value = false
    }
  },
  { immediate: true }
)

async function getBackups() {
  if (subscription.isActive) {
    try {
      const res = await ubusCall('ns.backup', 'registered-list-backups')
      if (res?.data?.values?.backups?.length) {
        listBackups.value = res.data.values.backups
          .sort(
            (a: any, b: any) =>
              new Date(b.uploaded_at).getTime() - new Date(a.uploaded_at).getTime()
          )
          .map((item: any) => ({
            id: item.id,
            label:
              formatDateLoc(new Date(item.uploaded_at), 'PPpp') +
              ' (' +
              byteFormat1024(item.size) +
              ')'
          }))
      }
    } catch (exception: any) {
      errorPage.value.notificationTitle = t('error.cannot_retrieve_backup')
      errorPage.value.notificationDescription = t(getAxiosErrorMessage(exception))
      errorPage.value.notificationDetails = exception.toString()
    }
  }
}

function validateRestore(): boolean {
  let isValidationOk = true
  const isFocusInput = false

  if (typeRestore.value === 'upload_file') {
    const { valid, errMessage } = validateRequired(
      formRestore?.value?.file ? formRestore.value.file : ''
    )
    if (!valid) {
      errorRestore.value.file = t(errMessage as string)
      isValidationOk = false
    }
  } else if (subscription.isActive && typeRestore.value === 'from_backup') {
    const { valid, errMessage } = validateRequired(formRestore.value.backup)
    if (!valid) {
      errorRestore.value.backup = t(errMessage as string)
      isValidationOk = false
    }

    if (!isValidationOk && !isFocusInput) {
      focusElement(backupRef)
    }
  }

  if (isPassphraseRequired.value) {
    const { valid, errMessage } = validateRequired(formRestore.value.passphrase)
    if (!valid) {
      errorRestore.value.passphrase = t(errMessage as string)
      isValidationOk = false
      if (!isFocusInput) {
        focusElement(passphraseRef)
      }
    }
  }

  return isValidationOk
}

function clearErrors() {
  errorRestore.value = {
    passphrase: '',
    file: '',
    backup: ''
  }
  errorRestoreBackup.value = {
    notificationTitle: '',
    notificationDescription: '',
    notificationDetails: ''
  }
}

function cleanForm() {
  formRestore.value = {
    passphrase: '',
    file: undefined,
    backup: ''
  }
  uploadedBackupFileName.value = ''
  canRestoreBackupFile.value = false
  uploadProgress.value = 0
}

function close() {
  showRestoreDrawer.value = false
  cleanForm()
  clearErrors()
}

async function restoreBackup() {
  clearErrors()
  if (validateRestore()) {
    loadingRestore.value = true
    const error = false
    try {
      const payload = {}
      let methodCall = 'restore'

      if (formRestore.value.passphrase) {
        Object.assign(payload, { passphrase: formRestore.value.passphrase })
      }

      if (subscription.isActive && typeRestore.value === 'from_backup') {
        methodCall = 'registered-restore'
        Object.assign(payload, { file: formRestore.value.backup })
      } else {
        Object.assign(payload, { backup: uploadedBackupFileName.value })
      }

      if (!error && methodCall) {
        const res = await ubusCall('ns.backup', methodCall, payload)
        if (res?.data?.message && res?.data?.message === 'success') {
          isRestoring.value = true
          showRestoreDrawer.value = false
          setRestoreTimer()
        }
      } else {
        errorRestoreBackup.value.notificationTitle = t('error.cannot_restore_backup')
      }
    } catch (exception: any) {
      if (exception instanceof ValidationError) {
        for (const [, value] of exception.errorBag) {
          const errorMessage = value[0]
          errorRestore.value.passphrase = t('error.backup_passphrase_' + errorMessage)
        }
      } else {
        // this is an unknown error not expected
        errorRestoreBackup.value.notificationTitle = t('error.cannot_restore_backup')
        errorRestoreBackup.value.notificationDescription = t(getAxiosErrorMessage(exception))
      }
    } finally {
      loadingRestore.value = false
    }
  }
}

async function handleFileUpload() {
  isUploadingBackupFile.value = false
  canRestoreBackupFile.value = false

  if (!formRestore.value.file) {
    return
  }

  try {
    uploadProgress.value = 0.1
    isUploadingBackupFile.value = true
    const uploadResult = await uploadFile(formRestore.value.file as File, (e) => {
      uploadProgress.value = (e.progress as number) * 100
    })
    uploadedBackupFileName.value = uploadResult.data.data
    canRestoreBackupFile.value = true
  } catch (err: any) {
    errorPage.value.notificationTitle = t('error.cannot_upload_backup')
    errorPage.value.notificationDescription = t(getAxiosErrorMessage(err))
    errorPage.value.notificationDetails = err.toString()
  } finally {
    isUploadingBackupFile.value = false
  }
}

function setRestoreTimer() {
  restoreTimeoutRef.value = setTimeout(() => {
    location.reload()
  }, RESTORE_WAIT_TIME)

  restoreIntervalRef.value = setInterval(() => {
    restoreProgress.value += 0.5
  }, RESTORE_WAIT_TIME / 200)
}
</script>

<template>
  <div>
    <NeSkeleton v-if="loading" :lines="4" size="lg" />
    <NeInlineNotification
      v-if="!loading && errorPage.notificationTitle"
      class="my-4"
      kind="error"
      :title="errorPage.notificationTitle"
      :description="errorPage.notificationDescription"
    >
      <template v-if="errorPage.notificationDetails" #details>
        {{ errorPage.notificationDetails }}
      </template>
    </NeInlineNotification>
    <template v-if="!loading && !errorPage.notificationTitle">
      <FormLayout
        :description="t('standalone.backup_and_restore.restore.description')"
        class="max-w-6xl"
      >
        <div class="flex">
          <div class="mr-auto self-start">
            <SuperuserOnlyTooltip :show="!subscription.isActive && !accountInfo?.is_superuser">
              <NeButton
                class="ml-"
                kind="primary"
                size="lg"
                type="submit"
                :disabled="!subscription.isActive && !accountInfo?.is_superuser"
                @click="showRestoreDrawer = true"
              >
                <template #prefix>
                  <FontAwesomeIcon :icon="faRotate" />
                </template>
                {{ t('standalone.backup_and_restore.restore.restore_backup') }}
              </NeButton>
            </SuperuserOnlyTooltip>
          </div>
        </div>
      </FormLayout>
    </template>
    <NeSideDrawer
      :is-shown="showRestoreDrawer"
      :title="t('standalone.backup_and_restore.restore.restore_backup')"
      @close="close()"
    >
      <div class="space-y-8">
        <template v-if="subscription.isActive">
          <NeRadioSelection
            v-model="typeRestore"
            :label="t('standalone.backup_and_restore.restore.source')"
            :options="sourceRestoreOptions"
          />
          <template v-if="typeRestore === 'from_backup'">
            <NeCombobox
              ref="backupRef"
              v-model="formRestore.backup"
              :options="listBackups"
              :label="t('standalone.backup_and_restore.restore.backup')"
              :invalid-message="errorRestore.backup"
              :no-results-label="t('ne_combobox.no_results')"
              :limited-options-label="t('ne_combobox.limited_options_label')"
              :no-options-label="t('ne_combobox.no_options_label')"
              :selected-label="t('ne_combobox.selected')"
              :user-input-label="t('ne_combobox.user_input_label')"
              :optional-label="t('common.optional')"
              class="grow"
            />
          </template>
        </template>
        <template v-if="typeRestore === 'upload_file'">
          <NeFileInput
            ref="fileRef"
            v-model="formRestore.file"
            :label="
              t('standalone.backup_and_restore.restore.upload_file', {
                extensions: '*.tar.gz, *.tar.gz.gpg, *.bin'
              })
            "
            :dropzone-label="t('ne_file_input.dropzone_label')"
            :invalid-message="errorRestore.file"
            accept=".tar.gz,.tar.gz.gpg,.bin"
            @select="handleFileUpload"
          />
        </template>
        <NeTextInput
          ref="passphraseRef"
          v-model="formRestore.passphrase"
          :invalid-message="errorRestore.passphrase"
          :label="t('standalone.backup_and_restore.restore.passphrase')"
          is-password
          :optional="!isPassphraseRequired"
          :optional-label="t('common.optional')"
        >
          <template #tooltip>
            <NeTooltip>
              <template #content>
                {{ t('standalone.backup_and_restore.restore.passphrase_helper') }}
              </template>
            </NeTooltip>
          </template>
        </NeTextInput>
        <hr />
        <NeInlineNotification
          v-if="errorRestoreBackup.notificationTitle"
          class="my-4"
          kind="error"
          :title="errorRestoreBackup.notificationTitle"
          :description="errorRestoreBackup.notificationDescription"
        >
          <template v-if="errorRestoreBackup.notificationDetails" #details>
            {{ errorRestoreBackup.notificationDetails }}
          </template>
        </NeInlineNotification>
        <div class="flex justify-end gap-4">
          <NeButton :disabled="loadingRestore" :kind="'tertiary'" @click="close()">
            {{ t('common.cancel') }}
          </NeButton>
          <NeButton
            :disabled="
              loadingRestore ||
              ((!subscription.isActive || typeRestore === 'upload_file') && !canRestoreBackupFile)
            "
            :kind="'primary'"
            :loading="loadingRestore"
            @click="restoreBackup()"
          >
            {{ t('standalone.backup_and_restore.restore.restore') }}
          </NeButton>
        </div>
      </div>
    </NeSideDrawer>
    <NeModal
      :primary-label="t('common.cancel')"
      :primary-button-disabled="true"
      :title="t('standalone.backup_and_restore.restore.restore')"
      :visible="isRestoring"
      cancel-label=""
      kind="warning"
      :close-aria-label="t('common.close')"
      @close="isRestoring = false"
    >
      {{ t('standalone.backup_and_restore.restore.restore_in_progress') }}
      <NeProgressBar class="my-4" :progress="restoreProgress" />
    </NeModal>
  </div>
</template>
