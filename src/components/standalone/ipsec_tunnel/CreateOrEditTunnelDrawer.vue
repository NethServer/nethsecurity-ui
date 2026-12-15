<!--
  Copyright (C) 2024 Nethesis S.r.l.
  SPDX-License-Identifier: GPL-3.0-or-later
-->

<script setup lang="ts">
import {
  MessageBag,
  validateHost,
  validateIp4Cidr,
  validateNoCurlyBraces,
  validatePositiveInteger,
  validateRequired,
  validateRequiredOption,
  type validationOutput
} from '@/lib/validation'
import type { IpsecTunnel } from '@/views/standalone/vpn/IPsecTunnelView.vue'
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import NeStepper from '../NeStepper.vue'
import {
  getAxiosErrorMessage,
  NeButton,
  NeCombobox,
  type NeComboboxOption,
  NeFormItemLabel,
  NeHeading,
  NeInlineNotification,
  NeRadioSelection,
  NeSideDrawer,
  NeSkeleton,
  NeTextInput,
  NeToggle,
  NeTooltip
} from '@nethesis/vue-components'
import { ubusCall } from '@/lib/standalone/ubus'
import NeMultiTextInput from '../NeMultiTextInput.vue'
import NeCopyField from '../NeCopyField.vue'
import { faCircleArrowUp, faKey } from '@fortawesome/free-solid-svg-icons'

const props = defineProps<{
  isShown: boolean
  itemToEdit: IpsecTunnel | null
}>()

type CreateEditIpsecTunnelPayload = {
  id?: string
  ike: {
    encryption_algorithm: string
    hash_algorithm: string
    dh_group: string
    ke?: string
    ke_required?: boolean
    rekeytime: string
  }
  esp: {
    encryption_algorithm: string
    hash_algorithm: string
    dh_group: string
    ke?: string
    ke_required?: boolean
    rekeytime: string
  }
  ipcomp: string
  closeaction?: string
  dpdaction: TunnelDpdAction
  remote_subnet: string[]
  local_subnet: string[]
  ns_name: string
  gateway: string
  keyexchange: string
  local_identifier: string
  local_ip: string
  enabled: '0' | '1'
  remote_identifier: string
  pre_shared_key: string
}

type IpsecAlgorithm = {
  id: string
  name: string
  deprecated?: boolean
}

type ListAlgsResponse = {
  data: {
    encryption: IpsecAlgorithm[]
    integrity: IpsecAlgorithm[]
    dh: IpsecAlgorithm[]
    // missing on units with an older API
    ke?: IpsecAlgorithm[]
  }
}

type ProposalDefaults = {
  encryption_algorithm: string
  hash_algorithm: string
  dh_group: string
  ke: string
  // missing on units that can't enforce the key exchange
  ke_required?: boolean
}

type TunnelDefaultsResponse = {
  data: {
    local_identifier: string
    remote_identifier: string
    pre_shared_key: string
    local_networks: string[]
    ike?: ProposalDefaults
    esp?: ProposalDefaults
  }
}

type DpdAction = 'clear' | 'trap' | 'restart'
type TunnelDpdAction = DpdAction | 'none'

const { t } = useI18n()

const emit = defineEmits(['close', 'add-edit-tunnel'])

const loading = ref(false)
const isSavingChanges = ref(false)
const error = ref({
  notificationTitle: '',
  notificationDescription: '',
  notificationDetails: ''
})
const step = ref(1)
const validationErrorBag = ref(new MessageBag())
const remoteNetworksValidationErrors = ref<string[]>([])
const localNetworksOptions = ref<NeComboboxOption[]>([])

const id = ref('')
const generatedPresharedKey = ref('')

// Step 1 fields
const enabled = ref(true)
const name = ref('')
const wanIpAddress = ref('')
const remoteIpAddress = ref('')
const localNetworks = ref<NeComboboxOption[]>([])
const remoteNetworks = ref<string[]>([''])
const localIdentifier = ref('')
const remoteIdentifier = ref('')

// Step 2 fields
const presharedKeyMode = ref<'generate' | 'import'>('generate')
const presharedKey = ref('')
const dpdAction = ref<DpdAction>('clear')
const enableCompression = ref(false)
const closeAction = ref('none')

// Step 3 fields
const ikeVersion = ref('')
const ikeEncryptionAlgorithm = ref('aes256')
const ikeIntegrityAlgorithm = ref('sha256')
const ikeDiffieHellmanGroup = ref('modp2048')
const ikeKeyExchange = ref('')
const ikeKeyLifetime = ref('3600')
const espEncryptionAlgorithm = ref('aes256')
const espIntegrityAlgorithm = ref('sha256')
const espDiffieHellmanGroup = ref('modp2048')
const espKeyExchange = ref('')
let previousEspKeyExchange = ''
const espKeyLifetime = ref('3600')

// Form options
const ikeVersionOptions: [NeComboboxOption, ...NeComboboxOption[]] = [
  {
    id: 'ike',
    label: 'IKEv1 & IKEv2'
  },
  {
    id: 'ikev1',
    label: 'IKEv1'
  },
  {
    id: 'ikev2',
    label: 'IKEv2'
  }
]
const presharedKeyOptions = [
  {
    id: 'generate',
    label: t('standalone.ipsec_tunnel.use_generated_key'),
    icon: faKey
  },
  {
    id: 'import',
    label: t('standalone.ipsec_tunnel.use_custom_key'),
    icon: faCircleArrowUp
  }
]
const wanOptions = ref<NeComboboxOption[]>([])
const closeActionOptions: NeComboboxOption[] = [
  { id: 'none', label: 'none' },
  { id: 'trap', label: 'trap' },
  { id: 'start', label: 'start' }
]
const dpdActionOptions: NeComboboxOption[] = [
  { id: 'clear', label: 'clear' },
  { id: 'trap', label: 'trap' },
  { id: 'restart', label: 'restart' }
]
const encryptionOptions = ref<NeComboboxOption[]>([])
const integrityOptions = ref<NeComboboxOption[]>([])
const diffieHellmanOptions = ref<NeComboboxOption[]>([])
// ids of the algorithms the API flags as deprecated
const weakAlgorithmIds = ref(new Set<string>())
const keyExchangeOptions = ref<NeComboboxOption[]>([])
const isKeyExchangeSupported = computed(() => keyExchangeOptions.value.length > 0)
const isKeRequiredSupported = ref(false)
// option id of an enforced key exchange: ke id plus this suffix
const ENFORCED_SUFFIX = ':enforced'
// with enforcement support, each key exchange is listed also as enforced
const keyExchangeChoices = computed(() =>
  isKeRequiredSupported.value
    ? keyExchangeOptions.value.flatMap((x) =>
        x.id == ''
          ? [x]
          : [
              x,
              {
                ...x,
                id: x.id + ENFORCED_SUFFIX,
                label: t('standalone.ipsec_tunnel.key_exchange_enforced', { name: x.label })
              }
            ]
      )
    : keyExchangeOptions.value
)
// additional key exchanges exist only in IKEv2
const isKeyExchangeEnabled = computed(
  () => isKeyExchangeSupported.value && ikeVersion.value != 'ikev1'
)

const fallbackProposalDefaults: ProposalDefaults = {
  encryption_algorithm: 'aes256',
  hash_algorithm: 'sha256',
  dh_group: 'modp2048',
  ke: ''
}

function algorithmToOption(algorithm: IpsecAlgorithm): NeComboboxOption {
  return {
    id: algorithm.id,
    label: algorithm.name,
    description: algorithm.deprecated ? t('standalone.ipsec_tunnel.weak') : undefined
  }
}

function toKeyExchangeId(ke: string, keRequired?: boolean): string {
  return ke && keRequired ? ke + ENFORCED_SUFFIX : ke
}

function setKeyExchange(proposal: { ke?: string; ke_required?: boolean }, id: string) {
  proposal.ke = id.replace(ENFORCED_SUFFIX, '')
  if (isKeRequiredSupported.value) {
    proposal.ke_required = id.endsWith(ENFORCED_SUFFIX)
  }
}

// label of the chosen algorithm when it is weak, empty otherwise
function weakAlgorithmLabel(algorithmId: string, options: NeComboboxOption[]): string {
  if (!weakAlgorithmIds.value.has(algorithmId)) {
    return ''
  }
  return options.find((x) => x.id == algorithmId)?.label ?? ''
}

async function fetchOptions() {
  try {
    const wansResponse = await ubusCall('ns.ipsectunnel', 'list-wans')
    wanOptions.value = wansResponse.data.wans.map((x: { device: string; ipaddr: string }) => ({
      id: x.ipaddr,
      description: x.device,
      label: x.ipaddr
    }))
  } catch (err: any) {
    error.value.notificationTitle = t('error.cannot_retrieve_wan_list')
    error.value.notificationDescription = t(getAxiosErrorMessage(err))
    error.value.notificationDetails = err.toString()
    throw err
  }

  try {
    const algsResponse = await ubusCall<ListAlgsResponse>('ns.ipsectunnel', 'list-algs')
    encryptionOptions.value = algsResponse.data.encryption.map(algorithmToOption)
    integrityOptions.value = algsResponse.data.integrity.map(algorithmToOption)
    diffieHellmanOptions.value = algsResponse.data.dh.map((x) => ({
      ...algorithmToOption(x),
      label:
        x.name == '-' ? t('standalone.ipsec_tunnel.pfs_perfect_forward_secrecy_disabled') : x.name
    }))
    weakAlgorithmIds.value = new Set(
      [...algsResponse.data.encryption, ...algsResponse.data.integrity, ...algsResponse.data.dh]
        .filter((x) => x.deprecated)
        .map((x) => x.id)
    )
    keyExchangeOptions.value = (algsResponse.data.ke ?? []).map((x) => ({
      ...algorithmToOption(x),
      label: x.id == '' ? t('standalone.ipsec_tunnel.disabled') : x.name
    }))
  } catch (err: any) {
    error.value.notificationTitle = t('error.cannot_retrieve_ipsec_algorithms')
    error.value.notificationDescription = t(getAxiosErrorMessage(err))
    error.value.notificationDetails = err.toString()
    throw err
  }
}

async function resetForm() {
  step.value = 1
  // tunnelData is null if there is no item to edit, otherwise it will contain the result from the get-tunnel call
  let tunnelData: CreateEditIpsecTunnelPayload | null = null
  let ikeDefaults = fallbackProposalDefaults
  let espDefaults = fallbackProposalDefaults

  if (props.itemToEdit) {
    try {
      tunnelData = (
        await ubusCall('ns.ipsectunnel', 'get-tunnel', {
          id: props.itemToEdit.id
        })
      ).data as CreateEditIpsecTunnelPayload

      localIdentifier.value = tunnelData.local_identifier
      remoteIdentifier.value = tunnelData.remote_identifier
      presharedKey.value = tunnelData.pre_shared_key
      presharedKeyMode.value = 'import'

      const tunnelLocalNetworks = tunnelData?.local_subnet.map((x) => ({ id: x, label: x }))
      localNetworks.value = [...tunnelLocalNetworks]
      localNetworksOptions.value = [...tunnelLocalNetworks]
    } catch (err: any) {
      error.value.notificationTitle = t('error.cannot_retrieve_tunnel_data')
      error.value.notificationDescription = t(getAxiosErrorMessage(err))
      error.value.notificationDetails = err.toString()
      throw err
    }
  } else {
    try {
      // get default values if tunnel is being added
      const defaultsResponse = await ubusCall<TunnelDefaultsResponse>(
        'ns.ipsectunnel',
        'get-defaults'
      )
      localIdentifier.value = defaultsResponse.data.local_identifier
      remoteIdentifier.value = defaultsResponse.data.remote_identifier
      generatedPresharedKey.value = defaultsResponse.data.pre_shared_key
      presharedKeyMode.value = 'generate'
      presharedKey.value = ''
      ikeDefaults = defaultsResponse.data.ike ?? fallbackProposalDefaults
      espDefaults = defaultsResponse.data.esp ?? fallbackProposalDefaults

      const defaultLocalNetworks = defaultsResponse.data.local_networks.map((x: string) => ({
        id: x,
        label: x
      }))
      localNetworksOptions.value = [...defaultLocalNetworks]
      localNetworks.value = [...defaultLocalNetworks]
    } catch (err: any) {
      error.value.notificationTitle = t('error.cannot_retrieve_tunnel_defaults')
      error.value.notificationDescription = t(getAxiosErrorMessage(err))
      error.value.notificationDetails = err.toString()
      throw err
    }
  }

  id.value = props.itemToEdit?.id ?? ''
  name.value = tunnelData?.ns_name ?? ''
  enabled.value = tunnelData ? tunnelData.enabled === '1' : true
  wanIpAddress.value = tunnelData?.local_ip ?? ''
  remoteIpAddress.value = tunnelData?.gateway ?? ''
  remoteNetworks.value = tunnelData?.remote_subnet ?? ['']
  dpdAction.value = normalizeDpdAction(tunnelData?.dpdaction)
  enableCompression.value = tunnelData ? tunnelData.ipcomp === 'true' : false
  closeAction.value = tunnelData?.closeaction ?? 'none'
  ikeVersion.value = tunnelData?.keyexchange ?? ikeVersionOptions[0].id
  isKeRequiredSupported.value = (tunnelData?.ike ?? ikeDefaults).ke_required !== undefined
  ikeEncryptionAlgorithm.value =
    tunnelData?.ike.encryption_algorithm ?? ikeDefaults.encryption_algorithm
  ikeIntegrityAlgorithm.value = tunnelData?.ike.hash_algorithm ?? ikeDefaults.hash_algorithm
  ikeDiffieHellmanGroup.value = tunnelData?.ike.dh_group ?? ikeDefaults.dh_group
  ikeKeyExchange.value = toKeyExchangeId(
    tunnelData?.ike.ke ?? ikeDefaults.ke,
    tunnelData?.ike.ke_required ?? ikeDefaults.ke_required
  )
  ikeKeyLifetime.value = tunnelData?.ike.rekeytime ?? '3600'
  espEncryptionAlgorithm.value =
    tunnelData?.esp.encryption_algorithm ?? espDefaults.encryption_algorithm
  espIntegrityAlgorithm.value = tunnelData?.esp.hash_algorithm ?? espDefaults.hash_algorithm
  espDiffieHellmanGroup.value = tunnelData?.esp.dh_group ?? espDefaults.dh_group
  espKeyExchange.value = toKeyExchangeId(
    tunnelData?.esp.ke ?? espDefaults.ke,
    tunnelData?.esp.ke_required ?? espDefaults.ke_required
  )
  // the Diffie-Hellman group watcher must not restore a value from a previous opening
  previousEspKeyExchange = espKeyExchange.value
  espKeyLifetime.value = tunnelData?.esp.rekeytime ?? '3600'
}

function runValidators(validators: validationOutput[], label: string): boolean {
  for (const validator of validators) {
    if (!validator.valid) {
      validationErrorBag.value.set(label, [t(validator.errMessage as string)])
    }
  }

  return validators.every((validator) => validator.valid)
}

function validateNetworkFields(
  networkList: string[],
  validationBagKey: string
): [boolean, string[]] {
  const validationErrors = []
  let validationResult = true
  networkList.forEach(() => {
    validationErrors.push('')
  })

  if (networkList.length == 0) {
    validationErrorBag.value.set(validationBagKey, [t('error.required')])
    return [false, []]
  }

  for (const [index, networkEntry] of networkList.entries()) {
    if (networkEntry) {
      // check ipv4 cidr
      const validator = validateIp4Cidr(networkEntry)
      if (!validator.valid) {
        validationErrors[index] = t(validator.errMessage as string)
        validationResult = false
      } else {
        // check if remote network is already in local networks
        if (localNetworks.value.find((x: NeComboboxOption) => x.id === networkEntry)) {
          validationErrors[index] = t(
            'standalone.ipsec_tunnel.ipsec_network_already_used_in_local_networks'
          )
          validationResult = false
        }
      }
    } else {
      validationErrors[index] = t('error.required')
      validationResult = false
    }
  }

  return [validationResult, validationErrors]
}

function validateFormByStep(step: number): boolean {
  if (step == 1) {
    const [remoteValidationResult, remoteValidationError] = validateNetworkFields(
      remoteNetworks.value,
      'remoteNetworks'
    )
    remoteNetworksValidationErrors.value = remoteValidationError

    const localNetworksCidrValidation = localNetworks.value.map((x: NeComboboxOption) =>
      validateIp4Cidr(x.id)
    )

    const step1Validators: [validationOutput[], string][] = [
      [[validateRequired(name.value)], 'name'],
      [[validateRequired(wanIpAddress.value)], 'wanIpAddress'],
      [
        [validateRequired(remoteIpAddress.value), validateHost(remoteIpAddress.value)],
        'remoteIpAddress'
      ],
      [
        [
          validateRequiredOption(localNetworks.value),
          localNetworksCidrValidation.find((x: validationOutput) => !x.valid) ?? { valid: true }
        ],
        'localNetworks'
      ],
      [[validateRequired(localIdentifier.value)], 'localIdentifier'],
      [[validateRequired(remoteIdentifier.value)], 'remoteIdentifier']
    ]

    return (
      step1Validators
        .map(([validator, label]) => runValidators(validator, label))
        .every((result) => result) && remoteValidationResult
    )
  } else if (step == 2) {
    if (presharedKeyMode.value === 'generate') {
      return true
    } else {
      return runValidators(
        [validateRequired(presharedKey.value), validateNoCurlyBraces(presharedKey.value)],
        'presharedKey'
      )
    }
  } else {
    const step3Validators: [validationOutput[], string][] = [
      [[validateRequired(ikeVersion.value)], 'ikeVersion'],
      [[validateRequired(ikeEncryptionAlgorithm.value)], 'ikeEncryptionAlgorithm'],
      [[validateRequired(ikeIntegrityAlgorithm.value)], 'ikeIntegrityAlgorithm'],
      [
        [validateRequired(ikeKeyLifetime.value), validatePositiveInteger(ikeKeyLifetime.value)],
        'ikeKeyLifetime'
      ],
      [[validateRequired(espEncryptionAlgorithm.value)], 'espEncryptionAlgorithm'],
      [[validateRequired(espIntegrityAlgorithm.value)], 'espIntegrityAlgorithm'],
      [
        [validateRequired(espKeyLifetime.value), validatePositiveInteger(espKeyLifetime.value)],
        'espKeyLifetime'
      ]
    ]

    return step3Validators
      .map(([validator, label]) => runValidators(validator, label))
      .every((result) => result)
  }
}

function handleNextStep() {
  cleanValidationErrors()
  if (validateFormByStep(step.value)) {
    if (step.value == 3) {
      createOrEditTunnel()
    } else {
      step.value++
    }
  }
}

function handlePreviousStep() {
  if (step.value == 1) {
    close()
  } else {
    step.value--
  }
}

function normalizeDpdAction(action?: string | null): DpdAction {
  switch (action) {
    case 'trap':
    case 'restart':
    case 'clear':
      return action
    case 'none':
    default:
      return 'clear'
  }
}

async function createOrEditTunnel() {
  error.value.notificationTitle = ''
  error.value.notificationDescription = ''
  const isEditing = id.value != ''
  const requestType = isEditing ? 'edit-tunnel' : 'add-tunnel'
  const payload: CreateEditIpsecTunnelPayload = {
    ns_name: name.value,
    ike: {
      hash_algorithm: ikeIntegrityAlgorithm.value,
      encryption_algorithm: ikeEncryptionAlgorithm.value,
      dh_group: ikeDiffieHellmanGroup.value,
      rekeytime: ikeKeyLifetime.value
    },
    esp: {
      hash_algorithm: espIntegrityAlgorithm.value,
      encryption_algorithm: espEncryptionAlgorithm.value,
      dh_group: espDiffieHellmanGroup.value,
      rekeytime: espKeyLifetime.value
    },
    ipcomp: enableCompression.value ? 'true' : 'false',
    closeaction: closeAction.value,
    enabled: enabled.value ? '1' : '0',
    dpdaction: dpdAction.value,
    keyexchange: ikeVersion.value,
    remote_subnet: remoteNetworks.value.filter((x) => x != ''),
    local_subnet: localNetworks.value
      .filter((x: NeComboboxOption) => x.id != '')
      .map((x: NeComboboxOption) => x.id),
    gateway: remoteIpAddress.value,
    local_identifier: localIdentifier.value,
    remote_identifier: remoteIdentifier.value,
    local_ip: wanIpAddress.value,
    pre_shared_key:
      presharedKeyMode.value == 'import' ? presharedKey.value : generatedPresharedKey.value
  }

  if (isEditing) {
    payload.id = id.value
  }

  if (isKeyExchangeSupported.value) {
    setKeyExchange(payload.ike, isKeyExchangeEnabled.value ? ikeKeyExchange.value : '')
    setKeyExchange(payload.esp, isKeyExchangeEnabled.value ? espKeyExchange.value : '')
  }

  try {
    isSavingChanges.value = true
    await ubusCall('ns.ipsectunnel', requestType, payload)
    emit('add-edit-tunnel')
    close()
  } catch (err: any) {
    error.value.notificationTitle = isEditing
      ? t('error.cannot_edit_tunnel')
      : t('error.cannot_create_tunnel')

    error.value.notificationDescription = t(getAxiosErrorMessage(err))
    error.value.notificationDetails = err.toString()
  } finally {
    isSavingChanges.value = false
  }
}

function cleanValidationErrors() {
  validationErrorBag.value.clear()
  remoteNetworksValidationErrors.value = []
}

function close() {
  cleanValidationErrors()
  error.value.notificationTitle = ''
  error.value.notificationDescription = ''
  emit('close')
}

// the extra key exchange needs a Diffie-Hellman group, restore it when a group is selected again
watch(espDiffieHellmanGroup, (dhGroup, previousDhGroup) => {
  if (!dhGroup) {
    previousEspKeyExchange = espKeyExchange.value
    espKeyExchange.value = ''
  } else if (!previousDhGroup) {
    espKeyExchange.value = previousEspKeyExchange
  }
})

watch(
  () => props.isShown,
  () => {
    if (props.isShown) {
      loading.value = true
      fetchOptions().then(() => {
        resetForm().then(() => {
          loading.value = false
        })
      })
    }
  }
)
</script>

<template>
  <NeSideDrawer
    :is-shown="isShown"
    :close-aria-label="t('common.shell.close_side_drawer')"
    :title="
      id
        ? t('standalone.ipsec_tunnel.edit_ipsec_tunnel')
        : t('standalone.ipsec_tunnel.add_ipsec_tunnel')
    "
    @close="close()"
  >
    <NeInlineNotification
      v-if="error.notificationTitle"
      :title="error.notificationTitle"
      :description="error.notificationDescription"
      class="mb-6"
      kind="error"
    >
      <template v-if="error.notificationDetails" #details>
        {{ error.notificationDetails }}
      </template></NeInlineNotification
    >
    <NeSkeleton v-if="loading" :lines="20" />
    <div v-else class="flex flex-col gap-y-6">
      <NeStepper :current-step="step" :total-steps="3" :step-label="t('common.step')" />
      <template v-if="step == 1">
        <div>
          <NeFormItemLabel>{{ t('standalone.ipsec_tunnel.status') }}</NeFormItemLabel>
          <NeToggle
            v-model="enabled"
            :label="
              enabled ? t('standalone.ipsec_tunnel.enabled') : t('standalone.ipsec_tunnel.disabled')
            "
          />
        </div>
        <NeTextInput
          v-model="name"
          :disabled="id != ''"
          :label="t('standalone.ipsec_tunnel.tunnel_name')"
          :invalid-message="validationErrorBag.getFirstFor('name')"
        />
        <NeCombobox
          v-model="wanIpAddress"
          :label="t('standalone.ipsec_tunnel.wan_ip_address')"
          :placeholder="t('standalone.ipsec_tunnel.choose_wan')"
          :invalid-message="validationErrorBag.getFirstFor('wanIpAddress')"
          :options="wanOptions"
          :no-options-label="t('ne_combobox.no_options_label')"
          :no-results-label="t('ne_combobox.no_results')"
          :limited-options-label="t('ne_combobox.limited_options_label')"
          :selected-label="t('ne_combobox.selected')"
          :user-input-label="t('ne_combobox.user_input_label')"
          :optional-label="t('common.optional')"
        />
        <NeTextInput
          v-model="remoteIpAddress"
          :label="t('standalone.ipsec_tunnel.remote_ip_address')"
          :invalid-message="validationErrorBag.getFirstFor('remoteIpAddress')"
          ><template #tooltip>
            <NeTooltip
              ><template #content>{{
                t('standalone.ipsec_tunnel.remote_ip_address_tooltip')
              }}</template></NeTooltip
            >
          </template>
        </NeTextInput>
        <NeCombobox
          v-model="localNetworks"
          :label="t('standalone.ipsec_tunnel.local_networks')"
          :placeholder="t('standalone.ipsec_tunnel.choose_network')"
          :multiple="true"
          :options="localNetworksOptions"
          :invalid-message="validationErrorBag.getFirstFor('localNetworks')"
          :no-options-label="t('ne_combobox.no_options_label')"
          :no-results-label="t('ne_combobox.no_results')"
          :show-selected-label="true"
          :selected-label="t('ne_combobox.selected')"
          :user-input-label="t('ne_combobox.user_input_label')"
          :accept-user-input="true"
          :limited-options-label="t('ne_combobox.limited_options_label')"
          :optional-label="t('common.optional')"
        />
        <NeMultiTextInput
          v-model="remoteNetworks"
          :add-item-label="t('standalone.ipsec_tunnel.add_network')"
          :title="t('standalone.ipsec_tunnel.remote_networks')"
          :invalid-messages="remoteNetworksValidationErrors"
          :general-invalid-message="validationErrorBag.getFirstFor('remoteNetworks')"
          @add-item="validationErrorBag.delete('remoteNetworks')"
        />
        <NeTextInput
          v-model="localIdentifier"
          :label="t('standalone.ipsec_tunnel.local_identifier')"
          :invalid-message="validationErrorBag.getFirstFor('localIdentifier')"
          ><template #tooltip>
            <NeTooltip
              ><template #content>{{
                t('standalone.ipsec_tunnel.local_identifier_tooltip')
              }}</template></NeTooltip
            >
          </template>
        </NeTextInput>
        <NeTextInput
          v-model="remoteIdentifier"
          :label="t('standalone.ipsec_tunnel.remote_identifier')"
          :invalid-message="validationErrorBag.getFirstFor('remoteIdentifier')"
        />
      </template>
      <template v-else-if="step == 2">
        <NeRadioSelection
          v-if="!id"
          v-model="presharedKeyMode"
          :label="t('standalone.ipsec_tunnel.pre_shared_key')"
          :options="presharedKeyOptions"
          :card="true"
          :grid-style="'grid-cols-1 sm:grid-cols-2 gap-3'"
        />

        <NeTextInput
          v-if="presharedKeyMode == 'import'"
          v-model="presharedKey"
          :invalid-message="validationErrorBag.getFirstFor('presharedKey')"
          :label="id ? t('standalone.ipsec_tunnel.pre_shared_key') : ''"
        >
          <template #tooltip>
            <NeTooltip>
              <template #content>
                {{ t('standalone.ipsec_tunnel.pre_shared_key_invalid_chars_tooltip') }}
              </template>
            </NeTooltip>
          </template>
        </NeTextInput>
        <NeCopyField v-else :value="generatedPresharedKey" />

        <NeCombobox
          v-model="dpdAction"
          :label="t('standalone.ipsec_tunnel.dpd_dead_peer_detection')"
          :options="dpdActionOptions"
          :no-options-label="t('ne_combobox.no_options_label')"
          :no-results-label="t('ne_combobox.no_results')"
          :limited-options-label="t('ne_combobox.limited_options_label')"
          :selected-label="t('ne_combobox.selected')"
          :user-input-label="t('ne_combobox.user_input_label')"
          :optional-label="t('common.optional')"
        >
          <template #tooltip>
            <NeTooltip>
              <template #content>
                {{ t('standalone.ipsec_tunnel.dpd_dead_peer_detection_tooltip') }}
              </template>
            </NeTooltip>
          </template>
        </NeCombobox>
        <div>
          <NeFormItemLabel>{{ t('standalone.ipsec_tunnel.compression') }}</NeFormItemLabel>
          <NeToggle
            v-model="enableCompression"
            :label="
              enableCompression
                ? t('standalone.ipsec_tunnel.enabled')
                : t('standalone.ipsec_tunnel.disabled')
            "
          />
        </div>
        <NeCombobox
          v-model="closeAction"
          :label="t('standalone.ipsec_tunnel.close_action')"
          :options="closeActionOptions"
          :no-options-label="t('ne_combobox.no_options_label')"
          :no-results-label="t('ne_combobox.no_results')"
          :limited-options-label="t('ne_combobox.limited_options_label')"
          :selected-label="t('ne_combobox.selected')"
          :user-input-label="t('ne_combobox.user_input_label')"
          :optional-label="t('common.optional')"
        >
          <template #tooltip>
            <NeTooltip>
              <template #content>
                {{ t('standalone.ipsec_tunnel.close_action_tooltip') }}
              </template>
            </NeTooltip>
          </template>
        </NeCombobox>
      </template>
      <template v-else>
        <NeHeading tag="h6" class="mb-1.5">{{
          t('standalone.ipsec_tunnel.phase_one_ike')
        }}</NeHeading>
        <NeCombobox
          v-model="ikeVersion"
          :label="t('standalone.ipsec_tunnel.ike_version')"
          :invalid-message="validationErrorBag.getFirstFor('ikeVersion')"
          :no-options-label="t('ne_combobox.no_options_label')"
          :no-results-label="t('ne_combobox.no_results')"
          :options="ikeVersionOptions"
          :limited-options-label="t('ne_combobox.limited_options_label')"
          :selected-label="t('ne_combobox.selected')"
          :user-input-label="t('ne_combobox.user_input_label')"
          :optional-label="t('common.optional')"
        />
        <div>
          <NeCombobox
            v-model="ikeEncryptionAlgorithm"
            :label="t('standalone.ipsec_tunnel.encryption_algorithm')"
            :invalid-message="validationErrorBag.getFirstFor('ikeEncryptionAlgorithm')"
            :no-options-label="t('ne_combobox.no_options_label')"
            :no-results-label="t('ne_combobox.no_results')"
            :options="encryptionOptions"
            :limited-options-label="t('ne_combobox.limited_options_label')"
            :selected-label="t('ne_combobox.selected')"
            :user-input-label="t('ne_combobox.user_input_label')"
            :optional-label="t('common.optional')"
          />
          <NeInlineNotification
            v-if="weakAlgorithmLabel(ikeEncryptionAlgorithm, encryptionOptions)"
            kind="warning"
            :title="t('standalone.ipsec_tunnel.weak_algorithm')"
            :description="
              t('standalone.ipsec_tunnel.weak_algorithm_description', {
                name: weakAlgorithmLabel(ikeEncryptionAlgorithm, encryptionOptions)
              })
            "
            class="mt-2"
          />
        </div>
        <div>
          <NeCombobox
            v-model="ikeIntegrityAlgorithm"
            :label="t('standalone.ipsec_tunnel.integrity_algorithm')"
            :invalid-message="validationErrorBag.getFirstFor('ikeIntegrityAlgorithm')"
            :no-options-label="t('ne_combobox.no_options_label')"
            :no-results-label="t('ne_combobox.no_results')"
            :options="integrityOptions"
            :limited-options-label="t('ne_combobox.limited_options_label')"
            :selected-label="t('ne_combobox.selected')"
            :user-input-label="t('ne_combobox.user_input_label')"
            :optional-label="t('common.optional')"
          />
          <NeInlineNotification
            v-if="weakAlgorithmLabel(ikeIntegrityAlgorithm, integrityOptions)"
            kind="warning"
            :title="t('standalone.ipsec_tunnel.weak_algorithm')"
            :description="
              t('standalone.ipsec_tunnel.weak_algorithm_description', {
                name: weakAlgorithmLabel(ikeIntegrityAlgorithm, integrityOptions)
              })
            "
            class="mt-2"
          />
        </div>
        <div>
          <NeCombobox
            v-model="ikeDiffieHellmanGroup"
            :label="t('standalone.ipsec_tunnel.diffie_hellman_group')"
            :invalid-message="validationErrorBag.getFirstFor('ikeDiffieHellmanGroup')"
            :no-options-label="t('ne_combobox.no_options_label')"
            :no-results-label="t('ne_combobox.no_results')"
            :options="diffieHellmanOptions.filter((x: NeComboboxOption) => x.id != '')"
            :limited-options-label="t('ne_combobox.limited_options_label')"
            :selected-label="t('ne_combobox.selected')"
            :user-input-label="t('ne_combobox.user_input_label')"
            :optional-label="t('common.optional')"
          />
          <NeInlineNotification
            v-if="weakAlgorithmLabel(ikeDiffieHellmanGroup, diffieHellmanOptions)"
            kind="warning"
            :title="t('standalone.ipsec_tunnel.weak_algorithm')"
            :description="
              t('standalone.ipsec_tunnel.weak_algorithm_description', {
                name: weakAlgorithmLabel(ikeDiffieHellmanGroup, diffieHellmanOptions)
              })
            "
            class="mt-2"
          />
        </div>
        <NeCombobox
          v-if="isKeyExchangeEnabled"
          v-model="ikeKeyExchange"
          :label="t('standalone.ipsec_tunnel.post_quantum_key_exchange')"
          :helper-text="t('standalone.ipsec_tunnel.post_quantum_key_exchange_helper')"
          :no-options-label="t('ne_combobox.no_options_label')"
          :no-results-label="t('ne_combobox.no_results')"
          :options="keyExchangeChoices"
          :limited-options-label="t('ne_combobox.limited_options_label')"
          :selected-label="t('ne_combobox.selected')"
          :user-input-label="t('ne_combobox.user_input_label')"
          :optional-label="t('common.optional')"
        >
          <template #tooltip>
            <NeTooltip>
              <template #content>
                {{ t('standalone.ipsec_tunnel.post_quantum_key_exchange_tooltip') }}
              </template>
            </NeTooltip>
          </template>
        </NeCombobox>
        <NeTextInput
          v-model="ikeKeyLifetime"
          type="number"
          :label="t('standalone.ipsec_tunnel.key_life_time_seconds')"
          :invalid-message="validationErrorBag.getFirstFor('ikeKeyLifetime')"
        />
        <NeHeading tag="h6" class="mb-1.5">{{
          t('standalone.ipsec_tunnel.phase_two_esp')
        }}</NeHeading>
        <div>
          <NeCombobox
            v-model="espEncryptionAlgorithm"
            :label="t('standalone.ipsec_tunnel.encryption_algorithm')"
            :invalid-message="validationErrorBag.getFirstFor('espEncryptionAlgorithm')"
            :no-options-label="t('ne_combobox.no_options_label')"
            :no-results-label="t('ne_combobox.no_results')"
            :options="encryptionOptions"
            :limited-options-label="t('ne_combobox.limited_options_label')"
            :selected-label="t('ne_combobox.selected')"
            :user-input-label="t('ne_combobox.user_input_label')"
            :optional-label="t('common.optional')"
          />
          <NeInlineNotification
            v-if="weakAlgorithmLabel(espEncryptionAlgorithm, encryptionOptions)"
            kind="warning"
            :title="t('standalone.ipsec_tunnel.weak_algorithm')"
            :description="
              t('standalone.ipsec_tunnel.weak_algorithm_description', {
                name: weakAlgorithmLabel(espEncryptionAlgorithm, encryptionOptions)
              })
            "
            class="mt-2"
          />
        </div>
        <div>
          <NeCombobox
            v-model="espIntegrityAlgorithm"
            :label="t('standalone.ipsec_tunnel.integrity_algorithm')"
            :invalid-message="validationErrorBag.getFirstFor('espIntegrityAlgorithm')"
            :no-options-label="t('ne_combobox.no_options_label')"
            :no-results-label="t('ne_combobox.no_results')"
            :options="integrityOptions"
            :limited-options-label="t('ne_combobox.limited_options_label')"
            :selected-label="t('ne_combobox.selected')"
            :user-input-label="t('ne_combobox.user_input_label')"
            :optional-label="t('common.optional')"
          />
          <NeInlineNotification
            v-if="weakAlgorithmLabel(espIntegrityAlgorithm, integrityOptions)"
            kind="warning"
            :title="t('standalone.ipsec_tunnel.weak_algorithm')"
            :description="
              t('standalone.ipsec_tunnel.weak_algorithm_description', {
                name: weakAlgorithmLabel(espIntegrityAlgorithm, integrityOptions)
              })
            "
            class="mt-2"
          />
        </div>
        <div>
          <NeCombobox
            v-model="espDiffieHellmanGroup"
            :label="t('standalone.ipsec_tunnel.diffie_hellman_group_pfs')"
            :invalid-message="validationErrorBag.getFirstFor('espDiffieHellmanGroup')"
            :no-options-label="t('ne_combobox.no_options_label')"
            :no-results-label="t('ne_combobox.no_results')"
            :options="diffieHellmanOptions"
            :limited-options-label="t('ne_combobox.limited_options_label')"
            :selected-label="t('ne_combobox.selected')"
            :user-input-label="t('ne_combobox.user_input_label')"
            :optional-label="t('common.optional')"
          >
            <template #tooltip>
              <NeTooltip>
                <template #content>
                  {{ t('standalone.ipsec_tunnel.diffie_hellman_group_tooltip') }}
                </template>
              </NeTooltip>
            </template>
          </NeCombobox>
          <NeInlineNotification
            v-if="weakAlgorithmLabel(espDiffieHellmanGroup, diffieHellmanOptions)"
            kind="warning"
            :title="t('standalone.ipsec_tunnel.weak_algorithm')"
            :description="
              t('standalone.ipsec_tunnel.weak_algorithm_description', {
                name: weakAlgorithmLabel(espDiffieHellmanGroup, diffieHellmanOptions)
              })
            "
            class="mt-2"
          />
        </div>
        <NeCombobox
          v-if="isKeyExchangeEnabled"
          v-model="espKeyExchange"
          :label="t('standalone.ipsec_tunnel.post_quantum_key_exchange')"
          :disabled="!espDiffieHellmanGroup"
          :helper-text="
            espDiffieHellmanGroup
              ? t('standalone.ipsec_tunnel.post_quantum_key_exchange_helper')
              : t('standalone.ipsec_tunnel.post_quantum_key_exchange_requires_dh_group')
          "
          :no-options-label="t('ne_combobox.no_options_label')"
          :no-results-label="t('ne_combobox.no_results')"
          :options="keyExchangeChoices"
          :limited-options-label="t('ne_combobox.limited_options_label')"
          :selected-label="t('ne_combobox.selected')"
          :user-input-label="t('ne_combobox.user_input_label')"
          :optional-label="t('common.optional')"
        >
          <template #tooltip>
            <NeTooltip>
              <template #content>
                {{ t('standalone.ipsec_tunnel.post_quantum_key_exchange_tooltip') }}
              </template>
            </NeTooltip>
          </template>
        </NeCombobox>
        <NeTextInput
          v-model="espKeyLifetime"
          type="number"
          :label="t('standalone.ipsec_tunnel.key_life_time_seconds')"
          :invalid-message="validationErrorBag.getFirstFor('espKeyLifetime')"
        />
      </template>
      <hr />
      <div class="flex justify-end">
        <NeButton kind="tertiary" class="mr-4" @click="handlePreviousStep">{{
          step == 1 ? t('common.cancel') : t('common.previous')
        }}</NeButton>
        <NeButton
          kind="primary"
          :disabled="isSavingChanges"
          :loading="isSavingChanges"
          @click="handleNextStep"
          >{{
            step === 3
              ? id
                ? t('common.save')
                : t('standalone.ipsec_tunnel.add_tunnel')
              : t('common.next')
          }}</NeButton
        >
      </div>
    </div>
  </NeSideDrawer>
</template>
