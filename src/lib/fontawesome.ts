//  Copyright (C) 2026 Nethesis S.r.l.
//  SPDX-License-Identifier: GPL-3.0-or-later

import { config } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

export async function loadFontAwesome(app: any) {
  app.component('FontAwesomeIcon', FontAwesomeIcon)
  config.autoAddCss = false
}
