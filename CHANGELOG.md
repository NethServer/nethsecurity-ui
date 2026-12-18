# Changelog

## [2.33.2](https://github.com/NethServer/nethsecurity-ui/compare/2.33.1...2.33.2) (2026-12-18)


### Bug Fixes

* **i18n:** update DPI rules description for clarity ([#895](https://github.com/NethServer/nethsecurity-ui/issues/895)) ([3869657](https://github.com/NethServer/nethsecurity-ui/commit/3869657cb1ab85e1fb268539df6017dfcbc119bc))
* **interfaces:** showing VLAN's own RX/TX bytes ([#892](https://github.com/NethServer/nethsecurity-ui/issues/892)) ([56c6cf5](https://github.com/NethServer/nethsecurity-ui/commit/56c6cf5c244e51172605261574666dd073f5afc5))

## [2.33.1](https://github.com/NethServer/nethsecurity-ui/compare/2.33.0...2.33.1) (2026-12-16)


### Bug Fixes

* **controller:** read unit SSH keys on ns-api 3.12 ([#890](https://github.com/NethServer/nethsecurity-ui/issues/890)) ([6872c0b](https://github.com/NethServer/nethsecurity-ui/commit/6872c0b10cd950ecefd768e016b2bdb3a42cd268))

## [2.33.0](https://github.com/NethServer/nethsecurity-ui/compare/2.32.1...2.33.0) (2026-12-14)


### Features

* **update:** add automatic image updates ([#884](https://github.com/NethServer/nethsecurity-ui/issues/884)) ([6f5f7cc](https://github.com/NethServer/nethsecurity-ui/commit/6f5f7ccd5e4b80297cd72df3cbad929bea57b713))

## [2.32.1](https://github.com/NethServer/nethsecurity-ui/compare/2.32.0...2.32.1) (2026-12-09)


### Bug Fixes

* **openvpn_rw:** offer TLS 1.3 minimum version ([#882](https://github.com/NethServer/nethsecurity-ui/issues/882)) ([7a107d5](https://github.com/NethServer/nethsecurity-ui/commit/7a107d566ee9903ba9a470b73bff697b53da5844))

## [2.32.0](https://github.com/NethServer/nethsecurity-ui/compare/2.31.0...2.32.0) (2026-12-09)


### Features

* **controller:** show storage usage in platform info ([#870](https://github.com/NethServer/nethsecurity-ui/issues/870)) ([39f0ca4](https://github.com/NethServer/nethsecurity-ui/commit/39f0ca4cd2ad29b3f9c3ea02cca94f372cd89768))
* **openvpn_tunnel:** deprecate P2P topology ([#876](https://github.com/NethServer/nethsecurity-ui/issues/876)) ([a9c547c](https://github.com/NethServer/nethsecurity-ui/commit/a9c547c75763fbb277d583cab43c78b248cd08a5))


### Bug Fixes

* **firewall:** show NOTRACK rule icon ([#873](https://github.com/NethServer/nethsecurity-ui/issues/873)) ([aaba3ce](https://github.com/NethServer/nethsecurity-ui/commit/aaba3ce52391a13d67fe39fccf0ea9a891580dae))
* **openvpn_tunnel:** keep TLS 1.3 minimum on edit ([#880](https://github.com/NethServer/nethsecurity-ui/issues/880)) ([91b232e](https://github.com/NethServer/nethsecurity-ui/commit/91b232e23ac98ff751ac905fc4539dafc28b8e70))

## [2.31.0](https://github.com/NethServer/nethsecurity-ui/compare/2.30.0...2.31.0) (2026-12-01)


### Features

* added more features to the log view ([ee5000a](https://github.com/NethServer/nethsecurity-ui/commit/ee5000af57f6cc665bbe0c8a605bcb61b6c3e140))
* added new log view ([c85647a](https://github.com/NethServer/nethsecurity-ui/commit/c85647a4f625bb625cc93143eae014ba283ebb2c))
* adjusted time picker for logs, metrics will need it too ([9cce63b](https://github.com/NethServer/nethsecurity-ui/commit/9cce63ba9fc3bd86006f4892cf8ac6184c5cc2b8))
* **dpi:** enhance DPI rules with source objects support and UI updates ([#856](https://github.com/NethServer/nethsecurity-ui/issues/856)) ([e924002](https://github.com/NethServer/nethsecurity-ui/commit/e924002724e6d99cdc3ce573b533fdec58e13a0d))
* **monitoring:** add live trace page ([#854](https://github.com/NethServer/nethsecurity-ui/issues/854)) ([c590163](https://github.com/NethServer/nethsecurity-ui/commit/c59016310d4308b5c22bf1b113f9b03f99afb206))
* **openvpn:** added DCO toggle ([#862](https://github.com/NethServer/nethsecurity-ui/issues/862)) ([02eae95](https://github.com/NethServer/nethsecurity-ui/commit/02eae950b7ddd4620681c77e83ed78d17dba2d2b))
* superuser management ([#838](https://github.com/NethServer/nethsecurity-ui/issues/838)) ([359c20b](https://github.com/NethServer/nethsecurity-ui/commit/359c20b3a58b6114edfa342c929941828c382b6d))
* **threat_shield:** add Blocklist bans tab ([0b1345a](https://github.com/NethServer/nethsecurity-ui/commit/0b1345a97d0ac6974e13cbc651d63b91407202be))
* **threat_shield:** custom allow and block lists ([d5846ca](https://github.com/NethServer/nethsecurity-ui/commit/d5846ca7c7fac4d390bdc1e64b883b74b2282551))
* **threat_shield:** fail2ban jails settings ([#850](https://github.com/NethServer/nethsecurity-ui/issues/850)) ([7831d4b](https://github.com/NethServer/nethsecurity-ui/commit/7831d4bbf2646058f8f321861b76fd336cb51bcb))


### Bug Fixes

* few adjustments to log style, brush bug resolved ([58b4dfa](https://github.com/NethServer/nethsecurity-ui/commit/58b4dfa54a736a91d5e45752538719e557f19164))
* **logs:** adjusted colors in the day separator ([7ca33be](https://github.com/NethServer/nethsecurity-ui/commit/7ca33be160fe84b4c3aaa3128fb73d0bc32f2904))
* **setup_wizard:** update SSH root login and web interface settings ([#863](https://github.com/NethServer/nethsecurity-ui/issues/863)) ([4b203c9](https://github.com/NethServer/nethsecurity-ui/commit/4b203c96cdd259254419447fe7bdb26015a5e88b))
* **threat_shield:** label outbound lists Outgoing ([e7402ba](https://github.com/NethServer/nethsecurity-ui/commit/e7402ba614f67ade758920fcd3d06808fa3df7a9))
* **threat_shield:** name DNS lists Blocklist feeds ([a651253](https://github.com/NethServer/nethsecurity-ui/commit/a651253219be67a1738f80e57cedb47bbcdeebc5))


### Performance Improvements

* virtualized table elements ([dc1ba86](https://github.com/NethServer/nethsecurity-ui/commit/dc1ba86ef26ce629eb45c9cf24c6b5bdd249ebcf))

## [2.30.0](https://github.com/NethServer/nethsecurity-ui/compare/2.29.1...2.30.0) (2026-11-19)


### Features

* **i18n:** add Spanish translation ([#864](https://github.com/NethServer/nethsecurity-ui/issues/864)) ([f93c4b9](https://github.com/NethServer/nethsecurity-ui/commit/f93c4b994fa75800cae8c3584fb159fc94af7fbf))


### Bug Fixes

* added essential branding for flashstart ([#859](https://github.com/NethServer/nethsecurity-ui/issues/859)) ([c9c6bf4](https://github.com/NethServer/nethsecurity-ui/commit/c9c6bf49ab594735de78bf62855aa4b636e03bb2))
* adjusted some styles, made top bar look like my ([d64ac66](https://github.com/NethServer/nethsecurity-ui/commit/d64ac668d6dafab3f1dfbeec2e1d24fa8e2e18b8))
* **typo:** no_updates_label it translation ([845bef8](https://github.com/NethServer/nethsecurity-ui/commit/845bef841fb5e58f8053642ac2f4dbac0070b446))

## [2.29.1](https://github.com/NethServer/nethsecurity-ui/compare/2.29.0...2.29.1) (2026-10-30)


### Bug Fixes

* **controller,ssh:** restoring ssh password access ([#849](https://github.com/NethServer/nethsecurity-ui/issues/849)) ([40d5748](https://github.com/NethServer/nethsecurity-ui/commit/40d5748a17b9f9b0eaf94a482e3abb8de30b948f))
* **dashboard:** remove yellow warning, syncing it to alerts ([#846](https://github.com/NethServer/nethsecurity-ui/issues/846)) ([680cbe1](https://github.com/NethServer/nethsecurity-ui/commit/680cbe1010f50e46d568dbaabf70d74c1078e983))
* **mwan:** prevent saving custom policy without gateways ([#848](https://github.com/NethServer/nethsecurity-ui/issues/848)) ([83a1de8](https://github.com/NethServer/nethsecurity-ui/commit/83a1de801bd396fa94008e97f618034d9e83723c))

## [2.29.0](https://github.com/NethServer/nethsecurity-ui/compare/2.28.2...2.29.0) (2026-10-27)


### Features

* **dpi:** add description for DPI filter and update UI layout ([a574a9a](https://github.com/NethServer/nethsecurity-ui/commit/a574a9acddd0b7e7b3463e6cf82558a63fb014a5))


### Bug Fixes

* **users:** show why a user can't be deleted ([0ee7053](https://github.com/NethServer/nethsecurity-ui/commit/0ee7053fc143630920ef0753819714f92fc7b0c6))

## [2.28.2](https://github.com/NethServer/nethsecurity-ui/compare/2.28.1...2.28.2) (2026-10-23)


### Bug Fixes

* **hotspot:** fixed issue with form missing when expired ([b3ea098](https://github.com/NethServer/nethsecurity-ui/commit/b3ea098d4efb53db343db6c873aff2c50d9df10e))

## [2.28.1](https://github.com/NethServer/nethsecurity-ui/compare/2.28.0...2.28.1) (2026-10-23)


### Bug Fixes

* **hotspot:** restored unregister button for user/pass logins ([#841](https://github.com/NethServer/nethsecurity-ui/issues/841)) ([b812fc1](https://github.com/NethServer/nethsecurity-ui/commit/b812fc1fae8c2fcc79415bc88291211fdaaa34ea))
* **openvpn:** ensure at least one public IP is provided and not empty ([#839](https://github.com/NethServer/nethsecurity-ui/issues/839)) ([49e42bc](https://github.com/NethServer/nethsecurity-ui/commit/49e42bce6d193e1be85efc4b046aec87487b78ce))

## [2.28.0](https://github.com/NethServer/nethsecurity-ui/compare/2.27.1...2.28.0) (2026-10-19)


### Features

* **firewall:** add support for source MAC addresses in firewall rules ([#832](https://github.com/NethServer/nethsecurity-ui/issues/832)) ([52249db](https://github.com/NethServer/nethsecurity-ui/commit/52249db0db3dc5b34d746f8232633d26fe41db3f))
* **firewall:** add tag filtering to firewall rules table and content ([#834](https://github.com/NethServer/nethsecurity-ui/issues/834)) ([2aee6c6](https://github.com/NethServer/nethsecurity-ui/commit/2aee6c6ac90bf596d8702b1035f5b951bba99fa3))
* webssh replacement with own implementation ([be632ed](https://github.com/NethServer/nethsecurity-ui/commit/be632ede90501c87d8f21da57071ca16db9a61b4))

## [2.27.1](https://github.com/NethServer/nethsecurity-ui/compare/2.27.0...2.27.1) (2026-10-13)


### Bug Fixes

* **dpi:** fix modal and drawer titles for application groups and rules ([#828](https://github.com/NethServer/nethsecurity-ui/issues/828)) ([e72e04c](https://github.com/NethServer/nethsecurity-ui/commit/e72e04c05b07097f1e199874990250924483c1ab))

## [2.27.0](https://github.com/NethServer/nethsecurity-ui/compare/2.26.1...2.27.0) (2026-10-08)


### Features

* **dpi:** refactor DPI UI ([#815](https://github.com/NethServer/nethsecurity-ui/issues/815)) ([4b65e38](https://github.com/NethServer/nethsecurity-ui/commit/4b65e3827c3ef063c26b5a92cbe999a83d18fd91))

## [2.26.1](https://github.com/NethServer/nethsecurity-ui/compare/2.26.0...2.26.1) (2026-10-07)


### Bug Fixes

* **i18n:** add migration error translations for English and Italian ([#824](https://github.com/NethServer/nethsecurity-ui/issues/824)) ([5d6546e](https://github.com/NethServer/nethsecurity-ui/commit/5d6546eafdd4cc9834a28ed7fe41c64dd98271b0))

## [2.26.0](https://github.com/NethServer/nethsecurity-ui/compare/2.25.1...2.26.0) (2026-10-01)


### Features

* **migration:** adapting UI to the new MY ([#746](https://github.com/NethServer/nethsecurity-ui/issues/746)) ([c364a55](https://github.com/NethServer/nethsecurity-ui/commit/c364a554e6a81fbdbb06dcb9b793cab6898ddd80))

## [2.25.1](https://github.com/NethServer/nethsecurity-ui/compare/2.25.0...2.25.1) (2026-10-01)


### Bug Fixes

* last bump version for the controller ([4c8342d](https://github.com/NethServer/nethsecurity-ui/commit/4c8342d7adf87cc96a7ef75781dfbeb1902dac9d))

## [2.25.0](https://github.com/NethServer/nethsecurity-ui/compare/2.24.1...2.25.0) (2026-10-01)


### Features

* separated UI from controller ([d214d25](https://github.com/NethServer/nethsecurity-ui/commit/d214d252fba0fba705442434c37cb9a052463af7))


### Bug Fixes

* bump ui version for passthrough ([0fbf3bd](https://github.com/NethServer/nethsecurity-ui/commit/0fbf3bd9fbcb50511c2172701f9842926fa3d7b1))


### Miscellaneous Chores

* lockfile maintainance ([5ae2f0e](https://github.com/NethServer/nethsecurity-ui/commit/5ae2f0e933dd71c519580bdc241e5f2b1575eb3c))

## [2.24.1](https://github.com/NethServer/nethsecurity-ui/compare/2.24.0...2.24.1) (2026-09-18)


### Bug Fixes

* bump required api version ([caf2819](https://github.com/NethServer/nethsecurity-ui/commit/caf28195c49e223f52d3d6983d45e191855f34da))

## [2.24.0](https://github.com/NethServer/nethsecurity-ui/compare/2.23.4...2.24.0) (2026-09-16)


### Features

* **threat-shield:** enhance blocklist functionality with direction and ports attributes ([975f59c](https://github.com/NethServer/nethsecurity-ui/commit/975f59cbf2d88fc79d917b2ef7234fbdde1c74ee))
* **threat-shield:** integrate victoriametrics queries for service counter ([155ec6d](https://github.com/NethServer/nethsecurity-ui/commit/155ec6df371853659caca188db0f30d6ec609ebf))


### Bug Fixes

* **threat-shield:** rename log variables and update translations for input chain ([620ac37](https://github.com/NethServer/nethsecurity-ui/commit/620ac37a708440f1bf074a41646d60f3f5a8d53d))
* **threat-shield:** update logging description labels ([334745c](https://github.com/NethServer/nethsecurity-ui/commit/334745c4084f9233e2bbca103739399f54936d69))
* **ui:** update button styles and improve SSH key labels in i18n files ([04622ad](https://github.com/NethServer/nethsecurity-ui/commit/04622adcf659205e1e39e072088989867f5f329c))
* **ui:** update ips button labels and drawer stepper with dynamic label color classes ([00405fc](https://github.com/NethServer/nethsecurity-ui/commit/00405fc06f667fd8041ec0c0da9e0f1afe3dd11f))

## [2.23.4](https://github.com/NethServer/nethsecurity-ui/compare/2.23.3...2.23.4) (2026-08-13)


### Bug Fixes

* **deps:** update dependency pinia to v4 ([#802](https://github.com/NethServer/nethsecurity-ui/issues/802)) ([650f694](https://github.com/NethServer/nethsecurity-ui/commit/650f694b67bb1078d448cb08f01bd2187aec09da))
* **port-forward:** add case insensitive search for filter functionality ([#808](https://github.com/NethServer/nethsecurity-ui/issues/808)) ([0fd36b3](https://github.com/NethServer/nethsecurity-ui/commit/0fd36b3b879297581ce0c43d47bf8f800f8bf191))

## [2.23.3](https://github.com/NethServer/nethsecurity-ui/compare/2.23.2...2.23.3) (2026-08-04)


### Bug Fixes

* adjusting rate of data, assumed wrong format from the API ([#804](https://github.com/NethServer/nethsecurity-ui/issues/804)) ([4302211](https://github.com/NethServer/nethsecurity-ui/commit/43022119831922a58292fa98674d8db208d549a4))
* removing error notifications ([#803](https://github.com/NethServer/nethsecurity-ui/issues/803)) ([b2f6763](https://github.com/NethServer/nethsecurity-ui/commit/b2f6763fbde6630d67cb4baf7938dfae9d0e1990))

## [2.23.2](https://github.com/NethServer/nethsecurity-ui/compare/2.23.1...2.23.2) (2026-07-27)


### Bug Fixes

* **deps:** update dependency @vuepic/vue-datepicker to v14 ([#778](https://github.com/NethServer/nethsecurity-ui/issues/778)) ([0837adb](https://github.com/NethServer/nethsecurity-ui/commit/0837adb60510cc9b7745d82328164df75cac87f6))
* **metrics:** wrong variable usage for italian translation ([a90b193](https://github.com/NethServer/nethsecurity-ui/commit/a90b1934f1d9035afe5802c229f4c577e42f0fff))
* **ui:** preserve page size for lease tables ([#798](https://github.com/NethServer/nethsecurity-ui/issues/798)) ([3eeca38](https://github.com/NethServer/nethsecurity-ui/commit/3eeca38e6d08177d9ea4a2bb7fa04de8338ba530))


### Performance Improvements

* dashboard speedup ([#796](https://github.com/NethServer/nethsecurity-ui/issues/796)) ([e927873](https://github.com/NethServer/nethsecurity-ui/commit/e927873e5adc2095e225086f367f336b42e8da76))

## [2.23.1](https://github.com/NethServer/nethsecurity-ui/compare/2.23.0...2.23.1) (2026-07-09)


### Bug Fixes

* adjusted props ([6a542a5](https://github.com/NethServer/nethsecurity-ui/commit/6a542a5033ef42443479c2582942d7ae7bea9707))
* alerts removed from controller dashboard ([35173dd](https://github.com/NethServer/nethsecurity-ui/commit/35173ddb34cf0238acc9b6d4792e7a5d46a875fb))
* updated help link in standalone login ([329adf1](https://github.com/NethServer/nethsecurity-ui/commit/329adf1113456c3351086a27facd73eb2bbbc493))

## [2.23.0](https://github.com/NethServer/nethsecurity-ui/compare/2.22.2...2.23.0) (2026-07-02)


### Features

* **threatshield:** update geoblocking description for clarity ([#793](https://github.com/NethServer/nethsecurity-ui/issues/793)) ([a9f793b](https://github.com/NethServer/nethsecurity-ui/commit/a9f793bee3461f60b524537a5a892f697292b174))


### Bug Fixes

* **ovpn-rw:** update error message for certificate regeneration failure ([#791](https://github.com/NethServer/nethsecurity-ui/issues/791)) ([1c21af4](https://github.com/NethServer/nethsecurity-ui/commit/1c21af4760e0db07d4cc1969ed02e1c76e501f7d))

## [2.22.2](https://github.com/NethServer/nethsecurity-ui/compare/2.22.1...2.22.2) (2026-06-23)


### Features

* **dhcp:** support multiple dhcp ranges ([#788](https://github.com/NethServer/nethsecurity-ui/issues/788)) ([e8f97d8](https://github.com/NethServer/nethsecurity-ui/commit/e8f97d8ef628ddd818a3bc65ce8236478dd1d114))


### Performance Improvements

* **interfaces:** calling VPNs info once ([#785](https://github.com/NethServer/nethsecurity-ui/issues/785)) ([ee06628](https://github.com/NethServer/nethsecurity-ui/commit/ee06628522527615c672a1fb85fd32a4982ad5c7))


### Miscellaneous Chores

* translations update from Hosted Weblate ([#786](https://github.com/NethServer/nethsecurity-ui/issues/786)) ([11227c3](https://github.com/NethServer/nethsecurity-ui/commit/11227c398d96c1364454ebc3f270e84e130cb084))

## [2.22.1](https://github.com/NethServer/nethsecurity-ui/compare/2.22.0...2.22.1) (2026-06-17)


### Bug Fixes

* disable alert pooling during updates ([#784](https://github.com/NethServer/nethsecurity-ui/issues/784)) ([c07d0ad](https://github.com/NethServer/nethsecurity-ui/commit/c07d0adeacc2f91e1bdb461e121544ded518e582))
* **monitoring:** using correct label for netifyd analyzed traffic ([#782](https://github.com/NethServer/nethsecurity-ui/issues/782)) ([4dce9dd](https://github.com/NethServer/nethsecurity-ui/commit/4dce9dd4acdf25688e4ce34925728aa191eb4718))

## [2.22.0](https://github.com/NethServer/nethsecurity-ui/compare/2.21.0...2.22.0) (2026-06-11)


### Features

* **threatshield:** geo blocking enabled for threat shield ip ([#777](https://github.com/NethServer/nethsecurity-ui/issues/777)) ([272e1d6](https://github.com/NethServer/nethsecurity-ui/commit/272e1d6efc2cf3e48133587f0b94ab109359d35c))


### Bug Fixes

* **firewall-section:** update tooltips visibility and styles ([#773](https://github.com/NethServer/nethsecurity-ui/issues/773)) ([ec2c822](https://github.com/NethServer/nethsecurity-ui/commit/ec2c822567f3c66f1dfeb1d5f4914928ff6e6583))

## [2.21.0](https://github.com/NethServer/nethsecurity-ui/compare/2.20.1...2.21.0) (2026-06-11)


### Features

* added alerts in dashboard, replaced dpi status ([4a53cb5](https://github.com/NethServer/nethsecurity-ui/commit/4a53cb567bdf36c49a3b0727d02fef7fe9aab43b))
* expose metrics from Victoria ([#754](https://github.com/NethServer/nethsecurity-ui/issues/754)) ([5ba4d4e](https://github.com/NethServer/nethsecurity-ui/commit/5ba4d4e3c1397df60a6cead7ea5a275062ce426c))
* **firewall-logging:** unify traffic logging option visualization ([#756](https://github.com/NethServer/nethsecurity-ui/issues/756)) ([37cc708](https://github.com/NethServer/nethsecurity-ui/commit/37cc70835b6b43300971002a9264cee8fa41951d))
* **firewall:** added NOTRACK for firewall rules ([#767](https://github.com/NethServer/nethsecurity-ui/issues/767)) ([7e751b7](https://github.com/NethServer/nethsecurity-ui/commit/7e751b7c26a1f20d81fd0f5350d575996c39adfa))
* **ipsec:** convert DPD to combobox ([#768](https://github.com/NethServer/nethsecurity-ui/issues/768)) ([f2d5173](https://github.com/NethServer/nethsecurity-ui/commit/f2d5173c52a41470fbe18e3b6c25f9effb5c5a55))
* **threat shield dns:** use staged commits ([#766](https://github.com/NethServer/nethsecurity-ui/issues/766)) ([5c30b4c](https://github.com/NethServer/nethsecurity-ui/commit/5c30b4cda59568028809cb8c668d51620aa175ce))


### Bug Fixes

* **dashboard:** removed button from alert card ([ff8fc76](https://github.com/NethServer/nethsecurity-ui/commit/ff8fc7666f3ddfff28773d46772a39e419dc872f))
* **firewall:** adding validation when creating NOTRACK rule ([8de2706](https://github.com/NethServer/nethsecurity-ui/commit/8de27067e443207fad94fc74101bfcda79c28afd))
* **flows:** fixed configure drawer empty in some situations ([7c7f487](https://github.com/NethServer/nethsecurity-ui/commit/7c7f48755f725707bfa2f1d30c628fc5e47a74bc))
* **flows:** updated banner of real time monitor few apps ([6108c88](https://github.com/NethServer/nethsecurity-ui/commit/6108c8809b0b9cdd23f8c955ba4a8f2c265c029e))
* updated required api version ([4af3408](https://github.com/NethServer/nethsecurity-ui/commit/4af34082d39559806031f9a4736bf706ca9d578f))

## [2.20.1](https://github.com/NethServer/nethsecurity-ui/compare/2.20.0...2.20.1) (2026-05-14)


### Bug Fixes

* **ipsec:** reject curly braces in pre-shared keys ([#763](https://github.com/NethServer/nethsecurity-ui/issues/763)) ([37420eb](https://github.com/NethServer/nethsecurity-ui/commit/37420eb22721c019636f73dfa01ce8b11ee8a92d))

## [2.20.0](https://github.com/NethServer/nethsecurity-ui/compare/2.19.0...2.20.0) (2026-05-13)


### Features

* **openvpn:** add tun_mtu and mssfix configuration management for instances ([#753](https://github.com/NethServer/nethsecurity-ui/issues/753)) ([4fd7ed9](https://github.com/NethServer/nethsecurity-ui/commit/4fd7ed964bf4cb5528cc91406e84a773bef5d322))


### Bug Fixes

* label typo ([#755](https://github.com/NethServer/nethsecurity-ui/issues/755)) ([3c8ec41](https://github.com/NethServer/nethsecurity-ui/commit/3c8ec418d2f5a82ab058278a59af3f9e2b91fad6))
* using NeCheckbox instead of input and improved network error message ([#758](https://github.com/NethServer/nethsecurity-ui/issues/758)) ([c2a5624](https://github.com/NethServer/nethsecurity-ui/commit/c2a562498bb8d704c1d6dea6638b9806ec0d6eeb))

## [2.19.0](https://github.com/NethServer/nethsecurity-ui/compare/2.18.2...2.19.0) (2026-04-30)


### Features

* added icons and better labels to daily traffic view ([#743](https://github.com/NethServer/nethsecurity-ui/issues/743)) ([ffa3354](https://github.com/NethServer/nethsecurity-ui/commit/ffa33549f6bff52bc9a5a4490938804c5bd967f8))

## [2.18.2](https://github.com/NethServer/nethsecurity-ui/compare/2.18.1...2.18.2) (2026-04-30)


### Bug Fixes

* **certificates:** added message labels for certificate drawer ([#748](https://github.com/NethServer/nethsecurity-ui/issues/748)) ([5e9cfa1](https://github.com/NethServer/nethsecurity-ui/commit/5e9cfa19c5344782804fd028bdac2c9db1498f68))

## [2.18.1](https://github.com/NethServer/nethsecurity-ui/compare/2.18.0...2.18.1) (2026-04-29)


### Bug Fixes

* forgot to bump required api version ([8081b0d](https://github.com/NethServer/nethsecurity-ui/commit/8081b0dbc5e74449c211ca7bd525f43f9b708910))

## [2.18.0](https://github.com/NethServer/nethsecurity-ui/compare/2.17.0...2.18.0) (2026-04-16)


### Features

* **ovpnrw:** connections history from storage if available ([#720](https://github.com/NethServer/nethsecurity-ui/issues/720)) ([be886b5](https://github.com/NethServer/nethsecurity-ui/commit/be886b562031dc5f0b10b304666a1cf5d08c5726))

## [2.17.0](https://github.com/NethServer/nethsecurity-ui/compare/2.16.0...2.17.0) (2026-04-07)


### Features

* **ipsec-tunnels:** enhance table structure and add sorting functionality ([#728](https://github.com/NethServer/nethsecurity-ui/issues/728)) ([4c3d71d](https://github.com/NethServer/nethsecurity-ui/commit/4c3d71d09ba6925cc8c25d05298ef86f74fcd2a0))


### Bug Fixes

* correct a typo in Italian translation for 'no_last_sent' message ([#739](https://github.com/NethServer/nethsecurity-ui/issues/739)) ([116bbee](https://github.com/NethServer/nethsecurity-ui/commit/116bbeeda09c3a0a1a976f057f67476fd55328e0))
* **flows:** using 'internal' instead of 'local' for local traffic ([#736](https://github.com/NethServer/nethsecurity-ui/issues/736)) ([0213054](https://github.com/NethServer/nethsecurity-ui/commit/021305444b76e5aaf7a16afa449ed9061f258fa1))

## [2.16.0](https://github.com/NethServer/nethsecurity-ui/compare/2.15.6...2.16.0) (2026-04-01)


### Features

* **remote-support:** add session expiration information and related translations ([#715](https://github.com/NethServer/nethsecurity-ui/issues/715)) ([421e3c5](https://github.com/NethServer/nethsecurity-ui/commit/421e3c545c46ebf349b0d03057ab8a30fb9b703a))

## [2.15.6](https://github.com/NethServer/nethsecurity-ui/compare/2.15.5...2.15.6) (2026-03-24)


### Bug Fixes

* **flows:** showing url domain if available ([066c5e9](https://github.com/NethServer/nethsecurity-ui/commit/066c5e9ce5bcf60074592039182f59440fdee0ad))

## [2.15.5](https://github.com/NethServer/nethsecurity-ui/compare/2.15.4...2.15.5) (2026-03-18)


### Bug Fixes

* **dashboard:** get total memory from meminfo ([#726](https://github.com/NethServer/nethsecurity-ui/issues/726)) ([e1e9074](https://github.com/NethServer/nethsecurity-ui/commit/e1e90745952c286aece5d3671b335a876eb1f219))

## [2.15.4](https://github.com/NethServer/nethsecurity-ui/compare/2.15.3...2.15.4) (2026-03-13)


### Bug Fixes

* **bond:** added placeholder ([3db9949](https://github.com/NethServer/nethsecurity-ui/commit/3db9949b77734167d37753fb10f6bea7f2fe9301))

## [2.15.3](https://github.com/NethServer/nethsecurity-ui/compare/2.15.2...2.15.3) (2026-03-13)


### Bug Fixes

* limiting bond name to 2 characters ([51247e0](https://github.com/NethServer/nethsecurity-ui/commit/51247e0568cedaa1dc6a251b514f7b2863aec636))

## [2.15.2](https://github.com/NethServer/nethsecurity-ui/compare/2.15.1...2.15.2) (2026-03-12)


### Bug Fixes

* **flows:** adjusted few apps warning ([b9948a7](https://github.com/NethServer/nethsecurity-ui/commit/b9948a7c57d4bc8f2c89396d0a46077aacb96ae1))

## [2.15.1](https://github.com/NethServer/nethsecurity-ui/compare/2.15.0...2.15.1) (2026-03-11)


### Bug Fixes

* flows adjustments ([02eeda0](https://github.com/NethServer/nethsecurity-ui/commit/02eeda083e7c870b0adb9278d9478081ef7eba87))
* **port-forward:** update traffic type handling in form reset logic ([#717](https://github.com/NethServer/nethsecurity-ui/issues/717)) ([b4ee4d6](https://github.com/NethServer/nethsecurity-ui/commit/b4ee4d63691bae6419b4226f12c1d5ba7d5d2ee0))

## [2.15.0](https://github.com/NethServer/nethsecurity-ui/compare/2.14.0...2.15.0) (2026-03-06)


### Features

* added netifyd flows ([#675](https://github.com/NethServer/nethsecurity-ui/issues/675)) ([6a51f53](https://github.com/NethServer/nethsecurity-ui/commit/6a51f5346cdbe921c94dc4270887f25ab51c24b6))
* **openvpn-rw:** add certificates renewal functionalities ([#707](https://github.com/NethServer/nethsecurity-ui/issues/707)) ([d82b627](https://github.com/NethServer/nethsecurity-ui/commit/d82b6278dd14bd400f89f5897e17d2aceebb21d6))
* **port-forward:** improve usability of the create and edit port-forward modal ([#704](https://github.com/NethServer/nethsecurity-ui/issues/704)) ([c32d365](https://github.com/NethServer/nethsecurity-ui/commit/c32d365ec369f87434edb9f142f2e95f432d25b1))


### Bug Fixes

* **dpi:** updated application count ([#712](https://github.com/NethServer/nethsecurity-ui/issues/712)) ([e17bc2a](https://github.com/NethServer/nethsecurity-ui/commit/e17bc2adcf4661a0142f87d0aee902e9f3c80fad))
* **multiwan-rules:** improve condition checks for source and destination objects on edit drawer ([#709](https://github.com/NethServer/nethsecurity-ui/issues/709)) ([7bf1635](https://github.com/NethServer/nethsecurity-ui/commit/7bf163554041f9513063a4979587542329174fea))

## [2.14.0](https://github.com/NethServer/nethsecurity-ui/compare/2.13.1...2.14.0) (2026-02-18)


### Features

* **conntrack:** added netifyd labels and IDs ([#702](https://github.com/NethServer/nethsecurity-ui/issues/702)) ([1e10808](https://github.com/NethServer/nethsecurity-ui/commit/1e10808b328f0cfd3cc0d59a4745f684015a2157))

## [2.13.1](https://github.com/NethServer/nethsecurity-ui/compare/2.13.0...2.13.1) (2026-02-12)


### Bug Fixes

* **ipsec:** better explanation of the "trap" option ([#698](https://github.com/NethServer/nethsecurity-ui/issues/698)) ([277b41e](https://github.com/NethServer/nethsecurity-ui/commit/277b41eb7755b32ba1905dea3996b36f86f17a43))

## [2.13.0](https://github.com/NethServer/nethsecurity-ui/compare/2.12.0...2.13.0) (2026-02-09)


### Features

* **wireguard:** mtu for peers and amenities ([#693](https://github.com/NethServer/nethsecurity-ui/issues/693)) ([b101f30](https://github.com/NethServer/nethsecurity-ui/commit/b101f309f533673bb476d903da4f6cf77ef6b948))

## [2.12.0](https://github.com/NethServer/nethsecurity-ui/compare/2.11.0...2.12.0) (2026-02-06)


### Features

* **ovpntunnel:** show all cert expiration ([#690](https://github.com/NethServer/nethsecurity-ui/issues/690)) ([ba84e1b](https://github.com/NethServer/nethsecurity-ui/commit/ba84e1bf1e398fd0257b08503db662332c3ad371))

## [2.11.0](https://github.com/NethServer/nethsecurity-ui/compare/2.10.0...2.11.0) (2026-02-04)


### Features

* **ips:** unify bypass types ([ed49461](https://github.com/NethServer/nethsecurity-ui/commit/ed49461d6e2f34d155636c7b5e33b8a6f6d90b43))
* **snort:** allow home net configuration ([89fb0d5](https://github.com/NethServer/nethsecurity-ui/commit/89fb0d50aa4c8842ff37c539ef82afdadf706588))


### Bug Fixes

* minimum version bump ([64fb88e](https://github.com/NethServer/nethsecurity-ui/commit/64fb88eeab34bbbe9d5dcdafc4c8f38c45a81de6))

## [2.10.0](https://github.com/NethServer/nethsecurity-ui/compare/2.9.0...2.10.0) (2026-02-04)


### Features

* **openvpn-tunnel:** update certs duration and add certs regeneration functionality ([#679](https://github.com/NethServer/nethsecurity-ui/issues/679)) ([c1fb8ff](https://github.com/NethServer/nethsecurity-ui/commit/c1fb8ff93a71bbb467cae7c6bd75ba579d8410b5))


### Bug Fixes

* **ipsec:** correct icon and text colors ([#687](https://github.com/NethServer/nethsecurity-ui/issues/687)) ([8ab10f3](https://github.com/NethServer/nethsecurity-ui/commit/8ab10f3e8d506f82641f3960173244ade0c79e19))
* minor improvements in backup/restore and shutdown/reboot  ([#681](https://github.com/NethServer/nethsecurity-ui/issues/681)) ([bb886c3](https://github.com/NethServer/nethsecurity-ui/commit/bb886c37cfde8ce5c38ccc8c5d0953e0a72d91dc))
* **routes:** show system routes table even if no custom routes are defined ([#682](https://github.com/NethServer/nethsecurity-ui/issues/682)) ([381412a](https://github.com/NethServer/nethsecurity-ui/commit/381412ac33036da01607767ea0dc10e95a2b1093))
* **scan-network:** block network scan for large network (/19 or lower) ([#680](https://github.com/NethServer/nethsecurity-ui/issues/680)) ([38ec99d](https://github.com/NethServer/nethsecurity-ui/commit/38ec99d91aab69391bd5cafbfa5199022ad4b6a8))

## [2.9.0](https://github.com/NethServer/nethsecurity-ui/compare/2.8.2...2.9.0) (2026-01-26)


### Features

* multiple IPsec improvements ([#676](https://github.com/NethServer/nethsecurity-ui/issues/676)) ([95e6d57](https://github.com/NethServer/nethsecurity-ui/commit/95e6d579ac2255c9ea5c37e6c7505d6804bf15d6))

## [2.8.2](https://github.com/NethServer/nethsecurity-ui/compare/2.8.1...2.8.2) (2026-01-15)


### Bug Fixes

* **certificates:** fix renaming of default certificate ([fcbc1d2](https://github.com/NethServer/nethsecurity-ui/commit/fcbc1d2c18548450a3aa77daf8fa0cc70dfc99db))

## [2.8.1](https://github.com/NethServer/nethsecurity-ui/compare/2.8.0...2.8.1) (2025-12-03)


### Bug Fixes

* **certificates:** updated certificate label ([#665](https://github.com/NethServer/nethsecurity-ui/issues/665)) ([b6fa5b7](https://github.com/NethServer/nethsecurity-ui/commit/b6fa5b793c1bc4553a77ddd94ae80c80aa73b390))

## [2.8.0](https://github.com/NethServer/nethsecurity-ui/compare/2.7.2...2.8.0) (2025-11-26)


### Features

* **interfaces:** added WAN metric ([#663](https://github.com/NethServer/nethsecurity-ui/issues/663)) ([90b729d](https://github.com/NethServer/nethsecurity-ui/commit/90b729d30fdc01422bbcf19f34007efe0e94f830))
* **scan-network:** add sorting, search functionality and reservation info ([#661](https://github.com/NethServer/nethsecurity-ui/issues/661)) ([188d255](https://github.com/NethServer/nethsecurity-ui/commit/188d255612d303bfe4333e4648e3b71ebfd56bec))


### Bug Fixes

* **flashstart:** removed banner for DHCP option, not needed anymore ([fe67f1a](https://github.com/NethServer/nethsecurity-ui/commit/fe67f1a89cfc5bc1eeef9e34130f6f40e1bb3a1f))

## [2.7.2](https://github.com/NethServer/nethsecurity-ui/compare/2.7.1...2.7.2) (2025-11-14)


### Bug Fixes

* **lang:** wrong label in openvpn tunnel client section ([#658](https://github.com/NethServer/nethsecurity-ui/issues/658)) ([9d00c69](https://github.com/NethServer/nethsecurity-ui/commit/9d00c69064369ac0b311745bd5ab73f5bf96f0a6))
* **leases:** fixed IP sorting in leases table ([#660](https://github.com/NethServer/nethsecurity-ui/issues/660)) ([b75a18b](https://github.com/NethServer/nethsecurity-ui/commit/b75a18ba5f60038ea63603e59a1f6923552e0403))

## [2.7.1](https://github.com/NethServer/nethsecurity-ui/compare/2.7.0...2.7.1) (2025-10-07)


### Bug Fixes

* **dhcp:** fixed reactivity for filtering ([#655](https://github.com/NethServer/nethsecurity-ui/issues/655)) ([a70059d](https://github.com/NethServer/nethsecurity-ui/commit/a70059d80f237c4a8673cca6d78b842e83aee9b7))
* **wireguard:** ui error fixes ([#654](https://github.com/NethServer/nethsecurity-ui/issues/654)) ([ea91bdf](https://github.com/NethServer/nethsecurity-ui/commit/ea91bdfd3e622fc8266435b22dd8a58a98eee14d))

## [2.7.0](https://github.com/NethServer/nethsecurity-ui/compare/2.6.0...2.7.0) (2025-10-02)


### Features

* added live update for wireguard views ([#652](https://github.com/NethServer/nethsecurity-ui/issues/652)) ([592bd46](https://github.com/NethServer/nethsecurity-ui/commit/592bd46adb4715cff6619cf64976c22f956ecf1d))

## [2.6.0](https://github.com/NethServer/nethsecurity-ui/compare/2.5.8...2.6.0) (2025-10-01)


### Features

* wireguard tunnels ([#644](https://github.com/NethServer/nethsecurity-ui/issues/644)) ([ed67430](https://github.com/NethServer/nethsecurity-ui/commit/ed674308acab9976b9e3c7868ce2d65bb5bbf0ac))


### Bug Fixes

* **standalone:** dashboard, improve HA widget ([0e46e7d](https://github.com/NethServer/nethsecurity-ui/commit/0e46e7d3386a4d70738043b1b02e7bbea1936d02))

## [2.5.8](https://github.com/NethServer/nethsecurity-ui/compare/2.5.7...2.5.8) (2025-09-18)


### Bug Fixes

* **ns-plug:** changing labeling for description save field ([8605668](https://github.com/NethServer/nethsecurity-ui/commit/860566861e737f068bb42a33c0e2d716a50d2250))

## [2.5.7](https://github.com/NethServer/nethsecurity-ui/compare/2.5.6...2.5.7) (2025-09-17)


### Bug Fixes

* bumped min api version ([9a0da5c](https://github.com/NethServer/nethsecurity-ui/commit/9a0da5c20fede8353d53ec65c2732b9b3e276936))
* **ns-plug:** allow edit of description for controller ([#646](https://github.com/NethServer/nethsecurity-ui/issues/646)) ([e9a8b21](https://github.com/NethServer/nethsecurity-ui/commit/e9a8b21828b96844c61c6a0a4c61fb38b0e8f196))

## [2.5.6](https://github.com/NethServer/nethsecurity-ui/compare/2.5.5...2.5.6) (2025-09-15)


### Bug Fixes

* **deps:** lockfile maintainance ([6e03b04](https://github.com/NethServer/nethsecurity-ui/commit/6e03b048e2d1f84cd33a457a125d51e71f43a63f))
* missing clear search label ([6e87002](https://github.com/NethServer/nethsecurity-ui/commit/6e8700244a38d64482dd428fe1e6b76ccc464413))
* **ovpnrw:** defer loading of server in case API takes long to respond ([c9fbdb4](https://github.com/NethServer/nethsecurity-ui/commit/c9fbdb45fb062ed8c36cd205348abae9a6afee81))

## [2.5.5](https://github.com/NethServer/nethsecurity-ui/compare/2.5.4...2.5.5) (2025-09-03)


### Bug Fixes

* **deps:** updated vuei18n ([#629](https://github.com/NethServer/nethsecurity-ui/issues/629)) ([b2fdd13](https://github.com/NethServer/nethsecurity-ui/commit/b2fdd138d843fee8792f6b94b38723566c7d953e))

## [2.5.4](https://github.com/NethServer/nethsecurity-ui/compare/2.5.3...2.5.4) (2025-08-28)


### Bug Fixes

* **redirects:** better destination IP validation [#639](https://github.com/NethServer/nethsecurity-ui/issues/639) ([22828ed](https://github.com/NethServer/nethsecurity-ui/commit/22828ed54e6c0c1d85ff7513b5fe94b3cc1b3936))

## [2.5.3](https://github.com/NethServer/nethsecurity-ui/compare/2.5.2...2.5.3) (2025-08-26)


### Bug Fixes

* **backup:** remove primary configure passphrase button ([df3b84e](https://github.com/NethServer/nethsecurity-ui/commit/df3b84e4b816f544f743f4cbe88283376909bb24))
* replaced qrcode library ([a2ce50b](https://github.com/NethServer/nethsecurity-ui/commit/a2ce50b0d56e1967000fc839acdbca9bb6573cd2))

## [2.5.2](https://github.com/NethServer/nethsecurity-ui/compare/2.5.1...2.5.2) (2025-08-26)


### Bug Fixes

* **certificates:** correctly show not used badge ([5b71659](https://github.com/NethServer/nethsecurity-ui/commit/5b7165985c7a053d53b7e82ddf1b1eaef0eb0fe0))

## [2.5.1](https://github.com/NethServer/nethsecurity-ui/compare/2.5.0...2.5.1) (2025-08-26)


### Bug Fixes

* **backup:** always show download button ([5b65496](https://github.com/NethServer/nethsecurity-ui/commit/5b65496eb18965fe5757d3acd5076b9e0f9d0ea5))
* **ovpn tunnel:** change compression alg id ([7ac85de](https://github.com/NethServer/nethsecurity-ui/commit/7ac85dea44723ae9d4fc1be185266cf122d9f6e4))

## [2.5.0](https://github.com/NethServer/nethsecurity-ui/compare/2.4.5...2.5.0) (2025-08-22)


### Features

* **backup:** allow download of unencrypted backup ([#625](https://github.com/NethServer/nethsecurity-ui/issues/625)) ([3bb4a24](https://github.com/NethServer/nethsecurity-ui/commit/3bb4a24b99e4ca45050c87814f7fd446d9e85e51))


### Bug Fixes

* **lang:** missing starting brace of escaped character ([f4e1502](https://github.com/NethServer/nethsecurity-ui/commit/f4e150243d7d9df5ba51939f7f07b2e6749a9658))

## [2.4.5](https://github.com/NethServer/nethsecurity-ui/compare/2.4.4...2.4.5) (2025-08-19)


### Bug Fixes

* **standalone:** port forward, fix ns_tag field ([d271bcb](https://github.com/NethServer/nethsecurity-ui/commit/d271bcba8bf13464157d36cbd092a290a3731dbf))
* **controller:** automatically empty group list ([e474b5a](https://github.com/NethServer/nethsecurity-ui/commit/e474b5a8d42f2e63a3d17d3f973dc8095f22eebd))
* **deps:** updated pinia to v3 ([9d7e660](https://github.com/NethServer/nethsecurity-ui/commit/9d7e66053988948dce5f93b6e41c0fa3d6a431eb))
* **deps:** updated vueuse to v13 ([f414d29](https://github.com/NethServer/nethsecurity-ui/commit/f414d2990be2721c49668e8d6896b4e54ae972c8))

## [2.4.4](https://github.com/NethServer/nethsecurity-ui/compare/2.4.3...2.4.4) (2025-08-18)


### Miscellaneous Chores

* translations update from Hosted Weblate ([#623](https://github.com/NethServer/nethsecurity-ui/issues/623)) ([a39dfb9](https://github.com/NethServer/nethsecurity-ui/commit/a39dfb9de863be8f06bc427f12402e3b6aa16bdc))

## [2.4.3](https://github.com/NethServer/nethsecurity-ui/compare/2.4.2...2.4.3) (2025-08-18)


### Bug Fixes

* **backup:** updated backup page, adding clarity ([#621](https://github.com/NethServer/nethsecurity-ui/issues/621)) ([af4457a](https://github.com/NethServer/nethsecurity-ui/commit/af4457a6d0b2f63054a69d353cd820d977dec1b1))

## [2.4.2](https://github.com/NethServer/nethsecurity-ui/compare/2.4.1...2.4.2) (2025-08-07)


### Bug Fixes

* **controller:** add optional label to drawer ([f0a2928](https://github.com/NethServer/nethsecurity-ui/commit/f0a29287624dc09573017495a5c8162dd06319c3))
* **controller:** allow empty unit groups ([80f0038](https://github.com/NethServer/nethsecurity-ui/commit/80f0038c2a0d77046f36ed7bd26c93d2e9a575f3))
* **controller:** always allow unit deletion ([6456e94](https://github.com/NethServer/nethsecurity-ui/commit/6456e940d323506df52a10eae28409415a66a052))
* **controller:** improve labels for unit groups ([84af76a](https://github.com/NethServer/nethsecurity-ui/commit/84af76a43717cd48dd92dbf3f74dcbf90da67f26))

## [2.4.1](https://github.com/NethServer/nethsecurity-ui/compare/2.4.0...2.4.1) (2025-08-06)


### Bug Fixes

* **controller:** hide unit button for non-admins ([2f9da2b](https://github.com/NethServer/nethsecurity-ui/commit/2f9da2b3b26415890f1260ad2487a6e1df843ca2))
* **controller:** hide unit counter for non-admins ([91e44e5](https://github.com/NethServer/nethsecurity-ui/commit/91e44e5bfed0cb4d30f42b9ea24f45b7ac92d642))
* **controller:** prevent unit deletion if in use ([adcfebc](https://github.com/NethServer/nethsecurity-ui/commit/adcfebc1a5564047222169ab5b1163aa46fe0d81))
* **controller:** remove add unit for non-admins ([87bafc8](https://github.com/NethServer/nethsecurity-ui/commit/87bafc8dd2bf06829381594143a515d24926eaaf))
* **controller:** show join code for new units ([a86a323](https://github.com/NethServer/nethsecurity-ui/commit/a86a323a2afdcefd55685de19b65c7ac8e969fa2))

## [2.4.0](https://github.com/NethServer/nethsecurity-ui/compare/2.3.2...2.4.0) (2025-08-05)


### Features

* **backup:** improved UI for backups ([#612](https://github.com/NethServer/nethsecurity-ui/issues/612)) ([768bc85](https://github.com/NethServer/nethsecurity-ui/commit/768bc85b8b24d737ca798d239a99196aebb352e0))

## [2.3.2](https://github.com/NethServer/nethsecurity-ui/compare/2.3.1...2.3.2) (2025-08-05)


### Bug Fixes

* **controller:** show selected unit groups ([#613](https://github.com/NethServer/nethsecurity-ui/issues/613)) ([a260496](https://github.com/NethServer/nethsecurity-ui/commit/a260496a34740a0018df6b13380d354d78e3e3ab))

## [2.3.1](https://github.com/NethServer/nethsecurity-ui/compare/2.3.0...2.3.1) (2025-08-01)


### Bug Fixes

* **firewall:** generating `ns_link` accordingly to response ([#608](https://github.com/NethServer/nethsecurity-ui/issues/608)) ([fdc128b](https://github.com/NethServer/nethsecurity-ui/commit/fdc128b876a6c91731fd601f4fc37297f76717e0))

## [2.3.0](https://github.com/NethServer/nethsecurity-ui/compare/2.2.2...2.3.0) (2025-08-01)


### Features

* **ts_dns:** add local allowlist ([cf6560d](https://github.com/NethServer/nethsecurity-ui/commit/cf6560d2d19ab44ac54454fba8982ec76e75ad5f))


### Bug Fixes

* **ts_dns:** change button labels ([7496767](https://github.com/NethServer/nethsecurity-ui/commit/7496767f50aeeacd02caf2c67cde5751c0a56290))

## [2.2.2](https://github.com/NethServer/nethsecurity-ui/compare/2.2.1...2.2.2) (2025-07-30)


### Bug Fixes

* **controller:** prevent deletion of used groups ([17c5df6](https://github.com/NethServer/nethsecurity-ui/commit/17c5df61e3f2be4102d1c8ad5ebd0ff54b19bc3a))

## [2.2.1](https://github.com/NethServer/nethsecurity-ui/compare/2.2.0...2.2.1) (2025-07-30)


### Bug Fixes

* **controller:** fix edit user unit group type ([c7698e6](https://github.com/NethServer/nethsecurity-ui/commit/c7698e6073daa91d861a607e48192374b00e9a9d))

## [2.2.0](https://github.com/NethServer/nethsecurity-ui/compare/2.1.1...2.2.0) (2025-07-29)


### Features

* **zones:** added guest and dmz automations when creating a zone ([#602](https://github.com/NethServer/nethsecurity-ui/issues/602)) ([6e1f67d](https://github.com/NethServer/nethsecurity-ui/commit/6e1f67db93ba8186c23b002da5d0605ffa4fb5b8))

## [2.1.1](https://github.com/NethServer/nethsecurity-ui/compare/2.1.0...2.1.1) (2025-07-28)


### Bug Fixes

* **standalone:** restore, sort backup list ([#600](https://github.com/NethServer/nethsecurity-ui/issues/600)) ([acbb136](https://github.com/NethServer/nethsecurity-ui/commit/acbb136a3b845271f381c73a7d12bf711ee20b9a))

## [2.1.0](https://github.com/NethServer/nethsecurity-ui/compare/2.0.0...2.1.0) (2025-07-28)


### Features

* **threat shield ip:** added management of DoS limits ([#599](https://github.com/NethServer/nethsecurity-ui/issues/599)) ([8a1e765](https://github.com/NethServer/nethsecurity-ui/commit/8a1e7658729f1bfc19c7e08827890d59222d05da))


### Bug Fixes

* **deps:** update dependency axios to v1.11.0 [security] ([c87d622](https://github.com/NethServer/nethsecurity-ui/commit/c87d62219d1910422dee9f6bce06818e03fba0b0))
* **threat shield ip:** updated labels ([#598](https://github.com/NethServer/nethsecurity-ui/issues/598)) ([3b7b51f](https://github.com/NethServer/nethsecurity-ui/commit/3b7b51fc0050efcc0ba03cba9c2d819234a5cb38))
* wrong styling for icon in NeMultiTextInput ([#596](https://github.com/NethServer/nethsecurity-ui/issues/596)) ([288a9cc](https://github.com/NethServer/nethsecurity-ui/commit/288a9cc13e90ec725b42bc3e5bf2e3a0c111c42e))

## [2.0.0](https://github.com/NethServer/nethsecurity-ui/compare/1.28.3...2.0.0) (2025-07-16)


### ⚠ BREAKING CHANGES

* **controller:** added user permissions and unit groups #591

### Features

* **controller:** added user permissions and unit groups [#591](https://github.com/NethServer/nethsecurity-ui/issues/591) ([79b889b](https://github.com/NethServer/nethsecurity-ui/commit/79b889b7d46ede32a40f36fe0946af3837f9211e))
* **standalone:** controller, add unit description ([#595](https://github.com/NethServer/nethsecurity-ui/issues/595)) ([a49db17](https://github.com/NethServer/nethsecurity-ui/commit/a49db17898290cc72b05db32e3440d8ea11b3c51))


### Bug Fixes

* **controller:** correct Italian translation ([5a901ad](https://github.com/NethServer/nethsecurity-ui/commit/5a901ad387d1f5b6fd3a0181a121b7e4b4eab95b))
* **controller:** improve unit description label ([6f29a55](https://github.com/NethServer/nethsecurity-ui/commit/6f29a55bf794d30388b873340f4cf2327bdf6c02))
* **controller:** improve unit page description ([9a22f46](https://github.com/NethServer/nethsecurity-ui/commit/9a22f469dedfbe8b7ff54e0552cdbd585cfbb13a))
* **port forward:** added automated tag if entry is managed by system ([#594](https://github.com/NethServer/nethsecurity-ui/issues/594)) ([46f6d9c](https://github.com/NethServer/nethsecurity-ui/commit/46f6d9cd76c82548a70e94c9b22d2a9ab041dd1f))

## [1.28.3](https://github.com/NethServer/nethsecurity-ui/compare/1.28.2...1.28.3) (2025-06-30)


### Bug Fixes

* added info message for DNS setting ([#589](https://github.com/NethServer/nethsecurity-ui/issues/589)) ([7bfc4f3](https://github.com/NethServer/nethsecurity-ui/commit/7bfc4f3fc43abea19abfa667f9a8966eb91c52ff))

## [1.28.2](https://github.com/NethServer/nethsecurity-ui/compare/1.28.1...1.28.2) (2025-06-19)


### Bug Fixes

* **dpi:** allowed insertion of CIDRs in exceptions ([#587](https://github.com/NethServer/nethsecurity-ui/issues/587)) ([292294a](https://github.com/NethServer/nethsecurity-ui/commit/292294aaa3a3c7f0ddccd1c0e771875373df61e8))
* **flashstart:** add BETA label ([9f4146b](https://github.com/NethServer/nethsecurity-ui/commit/9f4146b1f072d1c5d49852a42426fc0a93e5ab7c))
* **i18n:** improve OVPN OTP label ([#585](https://github.com/NethServer/nethsecurity-ui/issues/585)) ([7f24315](https://github.com/NethServer/nethsecurity-ui/commit/7f24315161fcc13ea6834e3b65908b2c5afdbff1))

## [1.28.1](https://github.com/NethServer/nethsecurity-ui/compare/1.28.0...1.28.1) (2025-06-11)


### Bug Fixes

* **i18n:** mwan, improve translation ([#581](https://github.com/NethServer/nethsecurity-ui/issues/581)) ([16ade4e](https://github.com/NethServer/nethsecurity-ui/commit/16ade4e59babbf774e4e0318110959606dacbbc9))
* **wizard:** few improvements to UX ([#583](https://github.com/NethServer/nethsecurity-ui/issues/583)) ([04bf45c](https://github.com/NethServer/nethsecurity-ui/commit/04bf45c6d173f03756a5fa2539383dd123484ba7))

## [1.28.0](https://github.com/NethServer/nethsecurity-ui/compare/1.27.3...1.28.0) (2025-06-10)


### Features

* **ha:** show card on dashboard ([#533](https://github.com/NethServer/nethsecurity-ui/issues/533)) ([8f9064f](https://github.com/NethServer/nethsecurity-ui/commit/8f9064fbb3e7663b63a3540b3f47ed37c546f711))


### Bug Fixes

* **controller:** remember me checkbox on login ([#577](https://github.com/NethServer/nethsecurity-ui/issues/577)) ([97f9ab0](https://github.com/NethServer/nethsecurity-ui/commit/97f9ab0c16174743e0c2d79a0ddb3a7b25d20b15))
* **lang:** add error for duplicate IP reservation ([#580](https://github.com/NethServer/nethsecurity-ui/issues/580)) ([d670cef](https://github.com/NethServer/nethsecurity-ui/commit/d670cefc1f26f10acd002186db35d7772d0ca2b7))
* passphrase (public key) access to unit ssh ([#575](https://github.com/NethServer/nethsecurity-ui/issues/575)) ([e954e12](https://github.com/NethServer/nethsecurity-ui/commit/e954e12045f48748e277fb63c500c715d4eb7a69))
* **zones:** allow names not starting with number ([#579](https://github.com/NethServer/nethsecurity-ui/issues/579)) ([dfc7686](https://github.com/NethServer/nethsecurity-ui/commit/dfc7686aaee55b86a8df74c2ab223616ec18fac6))

## [1.27.3](https://github.com/NethServer/nethsecurity-ui/compare/1.27.2...1.27.3) (2025-06-04)


### Bug Fixes

* **port forward:** enabled possibility to set rules for firewall ([#571](https://github.com/NethServer/nethsecurity-ui/issues/571)) ([451fa89](https://github.com/NethServer/nethsecurity-ui/commit/451fa893e9d4d21c297bb34d39bcd78ed85d93bd))
* skip wizard check while on controller ([#573](https://github.com/NethServer/nethsecurity-ui/issues/573)) ([a22a8c9](https://github.com/NethServer/nethsecurity-ui/commit/a22a8c9edc50435930fd42d57686e978901a232a))
* ssh keys list while opening unit ssh terminal ([#572](https://github.com/NethServer/nethsecurity-ui/issues/572)) ([e9b727e](https://github.com/NethServer/nethsecurity-ui/commit/e9b727eff32539ce687868a4fc23140b82d44d28))

## [1.27.2](https://github.com/NethServer/nethsecurity-ui/compare/1.27.1...1.27.2) (2025-05-29)


### Bug Fixes

* **dashboard:** fixed storage usage bar if is zero ([#564](https://github.com/NethServer/nethsecurity-ui/issues/564)) ([31fd04e](https://github.com/NethServer/nethsecurity-ui/commit/31fd04ea0e899ca60e80fbd7924d4abd31af9721))
* **flashstart:** showing validation ([#568](https://github.com/NethServer/nethsecurity-ui/issues/568)) ([e6f85fc](https://github.com/NethServer/nethsecurity-ui/commit/e6f85fcc0a8cfee7ac79175157e0396cbb3432d1))
* improve first configuration wizard ([#567](https://github.com/NethServer/nethsecurity-ui/issues/567)) ([b937230](https://github.com/NethServer/nethsecurity-ui/commit/b9372303ea63b0e835ae3a4184a4df4b8cadf7bc))

## [1.27.1](https://github.com/NethServer/nethsecurity-ui/compare/1.27.0...1.27.1) (2025-05-29)


### Bug Fixes

* **certificates:** inverted delete modal check ([d454054](https://github.com/NethServer/nethsecurity-ui/commit/d45405417c2dcc90da278946e2f7b29c9e315226))

## [1.27.0](https://github.com/NethServer/nethsecurity-ui/compare/1.26.1...1.27.0) (2025-05-28)


### Features

* **nat:** added device specification for NATs ([#563](https://github.com/NethServer/nethsecurity-ui/issues/563)) ([70289c0](https://github.com/NethServer/nethsecurity-ui/commit/70289c0d99a26536eaa85ee7cb19906fe3a906e3))


### Bug Fixes

* **dhcp:** enhance lease filtering and sorting functionality ([#562](https://github.com/NethServer/nethsecurity-ui/issues/562)) ([b3e38f6](https://github.com/NethServer/nethsecurity-ui/commit/b3e38f63f04e8201b7324d48932c38ec75950dd9))
* parameter of go_to_page i18n string ([#560](https://github.com/NethServer/nethsecurity-ui/issues/560)) ([b1583d4](https://github.com/NethServer/nethsecurity-ui/commit/b1583d45ab8ddd70214de587817374a9d7145702))

## [1.26.1](https://github.com/NethServer/nethsecurity-ui/compare/1.26.0...1.26.1) (2025-05-26)


### Bug Fixes

* **banip:** added tooltip into search ([#558](https://github.com/NethServer/nethsecurity-ui/issues/558)) ([66c63b0](https://github.com/NethServer/nethsecurity-ui/commit/66c63b070607a8bdb599418c9af062e8d8bd98c6))

## [1.26.0](https://github.com/NethServer/nethsecurity-ui/compare/1.25.0...1.26.0) (2025-05-23)


### Features

* added subscription icon on top ([#557](https://github.com/NethServer/nethsecurity-ui/issues/557)) ([8d5621d](https://github.com/NethServer/nethsecurity-ui/commit/8d5621dbc11b44e695eaa1cf3d110e5efe9f613b))
* **flashstart:** proplus UI ([#550](https://github.com/NethServer/nethsecurity-ui/issues/550)) ([af65ac6](https://github.com/NethServer/nethsecurity-ui/commit/af65ac68b5e8e27b4ee88097d5c5ce83e2042394))
* **subscription:** added sync status ([#555](https://github.com/NethServer/nethsecurity-ui/issues/555)) ([61ba3e7](https://github.com/NethServer/nethsecurity-ui/commit/61ba3e74ebccfcabec7ceefad3d00437188777a7))


### Bug Fixes

* **certificates:** enable deletion of pending certificates ([#552](https://github.com/NethServer/nethsecurity-ui/issues/552)) ([f540393](https://github.com/NethServer/nethsecurity-ui/commit/f540393e7c686718b59f3d845823a7d3c3c07f06))
* **flashstart:** removed lorem ipsum text ([8b646fd](https://github.com/NethServer/nethsecurity-ui/commit/8b646fd7f91aa8c4da7c04b61e31cd8d91e3ccd0))

## [1.25.0](https://github.com/NethServer/nethsecurity-ui/compare/1.24.2...1.25.0) (2025-05-21)


### Features

* add setup wizard ([#539](https://github.com/NethServer/nethsecurity-ui/issues/539)) ([e5f88a1](https://github.com/NethServer/nethsecurity-ui/commit/e5f88a1e8a915454425f8333bf2c772a823503ef))
* **dhcp:** enhance filtering and sorting by device ([#549](https://github.com/NethServer/nethsecurity-ui/issues/549)) ([99dfd66](https://github.com/NethServer/nethsecurity-ui/commit/99dfd665eec59a3f35895d9f8c7f67877b954fe9))
* **ovpnrw:** show invalid users ([#548](https://github.com/NethServer/nethsecurity-ui/issues/548)) ([b75c649](https://github.com/NethServer/nethsecurity-ui/commit/b75c649601d82b59c28f0c1db5839ca660fb4137))
* **threatshield:** add currently banned ip list and ban search ([#538](https://github.com/NethServer/nethsecurity-ui/issues/538)) ([e641e45](https://github.com/NethServer/nethsecurity-ui/commit/e641e45864e6a7226e6444f251ec8b1f0b463d37))

## [1.24.2](https://github.com/NethServer/nethsecurity-ui/compare/1.24.1...1.24.2) (2025-05-15)


### Bug Fixes

* improve message in axios error modal ([#545](https://github.com/NethServer/nethsecurity-ui/issues/545)) ([65c15ba](https://github.com/NethServer/nethsecurity-ui/commit/65c15bab14e4386bf9a2f69a6d9bdf527ded5b00))
* replace string icons with IconDefinition ([#547](https://github.com/NethServer/nethsecurity-ui/issues/547)) ([9536cd7](https://github.com/NethServer/nethsecurity-ui/commit/9536cd7d18014a0d2645015efa1ba49e3af3e58f))
* **ssh:** wrong section name ([abf9673](https://github.com/NethServer/nethsecurity-ui/commit/abf967381bedcd8e0de4961a30524957c7709abb))

## [1.24.1](https://github.com/NethServer/nethsecurity-ui/compare/1.24.0...1.24.1) (2025-05-08)


### Bug Fixes

* **dhcp:** correct reservation name sorting ([#543](https://github.com/NethServer/nethsecurity-ui/issues/543)) ([343ed99](https://github.com/NethServer/nethsecurity-ui/commit/343ed99107efaede993d41718692c3484cdd3461))
* **two fa:** remove error in case of unauthorized action ([#542](https://github.com/NethServer/nethsecurity-ui/issues/542)) ([f78b8b9](https://github.com/NethServer/nethsecurity-ui/commit/f78b8b9c4a8dcb740dbc659b7aaec28f614843e3))

## [1.24.0](https://github.com/NethServer/nethsecurity-ui/compare/1.23.0...1.24.0) (2025-05-07)


### Features

* **dhcp:** sorting functionality, column reordering ([#535](https://github.com/NethServer/nethsecurity-ui/issues/535)) ([2ad2b69](https://github.com/NethServer/nethsecurity-ui/commit/2ad2b694fefe08b486fb9f40214fb4910b466c4c))


### Bug Fixes

* **ssh:** configure only main dropbear server ([#541](https://github.com/NethServer/nethsecurity-ui/issues/541)) ([ccb4844](https://github.com/NethServer/nethsecurity-ui/commit/ccb4844e866180c12c86aa3db5dc0190ebfeb916))
* **sudo:** fixed some corner cases ([#540](https://github.com/NethServer/nethsecurity-ui/issues/540)) ([c8bff45](https://github.com/NethServer/nethsecurity-ui/commit/c8bff451fbf2583e3ba531cadff6e450ba64fec7))

## [1.23.0](https://github.com/NethServer/nethsecurity-ui/compare/1.22.2...1.23.0) (2025-04-18)


### Features

* sudo mode ([#528](https://github.com/NethServer/nethsecurity-ui/issues/528)) ([b6503eb](https://github.com/NethServer/nethsecurity-ui/commit/b6503eb525cb7a96c57ffe516a75f8d581949a9c))

## [1.22.2](https://github.com/NethServer/nethsecurity-ui/compare/1.22.1...1.22.2) (2025-04-16)


### Bug Fixes

* **certificates:** prevent deletion of used certs ([#529](https://github.com/NethServer/nethsecurity-ui/issues/529)) ([a6793ae](https://github.com/NethServer/nethsecurity-ui/commit/a6793ae162cf69fd19242c145f1f25457bec510f))
* **dhcp:** improve visualization of custom options ([#532](https://github.com/NethServer/nethsecurity-ui/issues/532)) ([fae57e0](https://github.com/NethServer/nethsecurity-ui/commit/fae57e03fbb44834e78b996a5bd3045e281bb3c1))
* **monitoring:** adjusting public IP resolution ([#531](https://github.com/NethServer/nethsecurity-ui/issues/531)) ([76f9e20](https://github.com/NethServer/nethsecurity-ui/commit/76f9e2076533e26c939510eb7235a8a9ea95a2cd))

## [1.22.1](https://github.com/NethServer/nethsecurity-ui/compare/1.22.0...1.22.1) (2025-04-08)


### Bug Fixes

* **monitoring:** improve IP field retrieval ([#526](https://github.com/NethServer/nethsecurity-ui/issues/526)) ([178feb8](https://github.com/NethServer/nethsecurity-ui/commit/178feb8bd73f3f113f8ea4aed74bf07699e55457))

## [1.22.0](https://github.com/NethServer/nethsecurity-ui/compare/1.21.0...1.22.0) (2025-03-12)


### Features

* **backups:** made passphrase for backups mandatory ([#522](https://github.com/NethServer/nethsecurity-ui/issues/522)) ([399a589](https://github.com/NethServer/nethsecurity-ui/commit/399a58968e01ef8deda8f48be6f12715d08849e6))


### Bug Fixes

* **tunnel:** fixed missing validation messages ([#523](https://github.com/NethServer/nethsecurity-ui/issues/523)) ([1bf8588](https://github.com/NethServer/nethsecurity-ui/commit/1bf85880f42d646a39e15e2f1ba57cf8870736c2))

## [1.21.0](https://github.com/NethServer/nethsecurity-ui/compare/1.20.6...1.21.0) (2025-03-05)


### Features

* **dhcp:** MAC-IP Binding ([#520](https://github.com/NethServer/nethsecurity-ui/issues/520)) ([9e65d02](https://github.com/NethServer/nethsecurity-ui/commit/9e65d02f2da980ad8bb73ea9604bdda4a6c78fcc))

## [1.20.6](https://github.com/NethServer/nethsecurity-ui/compare/1.20.5...1.20.6) (2025-02-21)


### Bug Fixes

* adding error for DHCP overlap ([#517](https://github.com/NethServer/nethsecurity-ui/issues/517)) ([60989fa](https://github.com/NethServer/nethsecurity-ui/commit/60989fa807d7270297eb93a8853778e29f104d57))

## [1.20.5](https://github.com/NethServer/nethsecurity-ui/compare/1.20.4...1.20.5) (2025-02-12)


### Code Refactoring

* **ssh:** removing old api calls ([#515](https://github.com/NethServer/nethsecurity-ui/issues/515)) ([dcdfc01](https://github.com/NethServer/nethsecurity-ui/commit/dcdfc01ddf5dde232f4257d17db367b09bb3f4ec))

## [1.20.4](https://github.com/NethServer/nethsecurity-ui/compare/1.20.3...1.20.4) (2025-02-12)


### Bug Fixes

* **account:** added old password input ([#513](https://github.com/NethServer/nethsecurity-ui/issues/513)) ([b0b0bbd](https://github.com/NethServer/nethsecurity-ui/commit/b0b0bbdee86579c327591a7b406a2e3918183d4b))

## [1.20.3](https://github.com/NethServer/nethsecurity-ui/compare/1.20.2...1.20.3) (2025-02-05)


### Bug Fixes

* **ts-dns:** improve blocklist table output ([#511](https://github.com/NethServer/nethsecurity-ui/issues/511)) ([e6816c6](https://github.com/NethServer/nethsecurity-ui/commit/e6816c6ed2f882ce3c29fdde8612b39e3a83c32f))

## [1.20.2](https://github.com/NethServer/nethsecurity-ui/compare/1.20.1...1.20.2) (2025-01-30)


### Bug Fixes

* **threat shield:** load ts dns zones from api ([#509](https://github.com/NethServer/nethsecurity-ui/issues/509)) ([330e90a](https://github.com/NethServer/nethsecurity-ui/commit/330e90ae73cb5f010fbd9d95154d6e216a974fb2))

## [1.20.1](https://github.com/NethServer/nethsecurity-ui/compare/1.20.0...1.20.1) (2025-01-29)


### Bug Fixes

* **ips:** fixed styling ([#506](https://github.com/NethServer/nethsecurity-ui/issues/506)) ([c1d90a0](https://github.com/NethServer/nethsecurity-ui/commit/c1d90a02c0cd27c62bc6c1394a40f285ec6139e3))

## [1.20.0](https://github.com/NethServer/nethsecurity-ui/compare/1.19.1...1.20.0) (2025-01-28)


### Features

* **host set:** add validation for IP range compatibility with port forwards ([#496](https://github.com/NethServer/nethsecurity-ui/issues/496)) ([5cab769](https://github.com/NethServer/nethsecurity-ui/commit/5cab769134e51225ff084d6752be740f47463f23))

## [1.19.1](https://github.com/NethServer/nethsecurity-ui/compare/1.19.0...1.19.1) (2025-01-27)


### Bug Fixes

* **firewall:** allow rules with same src/dest zone ([#500](https://github.com/NethServer/nethsecurity-ui/issues/500)) ([b48f6d5](https://github.com/NethServer/nethsecurity-ui/commit/b48f6d5811b086ad84ce31832a4c4a905bda0a67))
* **lang:** translations update from Hosted Weblate ([#502](https://github.com/NethServer/nethsecurity-ui/issues/502)) ([061e78c](https://github.com/NethServer/nethsecurity-ui/commit/061e78c6f537be5afca3b454d44d0cf28ecfd340))

## [1.19.0](https://github.com/NethServer/nethsecurity-ui/compare/1.18.1...1.19.0) (2025-01-23)


### Features

* added IPS management ([#498](https://github.com/NethServer/nethsecurity-ui/issues/498)) ([f018a2a](https://github.com/NethServer/nethsecurity-ui/commit/f018a2a4d73267899fbd310287b5610aa8c759b1))


### Bug Fixes

* **flashstart:** fix empty state ([773020f](https://github.com/NethServer/nethsecurity-ui/commit/773020fe8d3df517cc61964288fbc1e622a4f1d4))

## [1.18.1](https://github.com/NethServer/nethsecurity-ui/compare/1.18.0...1.18.1) (2025-01-20)


### Bug Fixes

* **lang:** translations update from Hosted Weblate ([#494](https://github.com/NethServer/nethsecurity-ui/issues/494)) ([d84b4d2](https://github.com/NethServer/nethsecurity-ui/commit/d84b4d2cd116905cf7ee685e2d1c839f82a777c7))
* **lang:** translations update from Hosted Weblate ([#495](https://github.com/NethServer/nethsecurity-ui/issues/495)) ([ebd1d9a](https://github.com/NethServer/nethsecurity-ui/commit/ebd1d9a014ec941833727bdfbd06fbeeee66a1d2))
* **threat shield:** add i18n strings ([#492](https://github.com/NethServer/nethsecurity-ui/issues/492)) ([019476f](https://github.com/NethServer/nethsecurity-ui/commit/019476f5aac4e48341705aa24f5b4909a14004be))

## [1.18.0](https://github.com/NethServer/nethsecurity-ui/compare/1.17.5...1.18.0) (2025-01-20)


### Features

* add threat shield dns ([#479](https://github.com/NethServer/nethsecurity-ui/issues/479)) ([8513354](https://github.com/NethServer/nethsecurity-ui/commit/85133543903a6d593410842237dc39ec3620ac6d))

## [1.17.5](https://github.com/NethServer/nethsecurity-ui/compare/1.17.4...1.17.5) (2025-01-20)


### Bug Fixes

* **port forward:** removing tooltip for disabled port forwards ([#489](https://github.com/NethServer/nethsecurity-ui/issues/489)) ([4a3930a](https://github.com/NethServer/nethsecurity-ui/commit/4a3930a65cf6b00adda4f429775e445099760121)), closes [#482](https://github.com/NethServer/nethsecurity-ui/issues/482)

## [1.17.4](https://github.com/NethServer/nethsecurity-ui/compare/1.17.3...1.17.4) (2025-01-16)


### Bug Fixes

* **controller:** improve version mismatch message ([#486](https://github.com/NethServer/nethsecurity-ui/issues/486)) ([5c3d1e0](https://github.com/NethServer/nethsecurity-ui/commit/5c3d1e091778b7ca0db60bce13e142fe5dc9fc19))
* **port forward:** adding tooltip for disabled port forwards ([#482](https://github.com/NethServer/nethsecurity-ui/issues/482)) ([27a7e64](https://github.com/NethServer/nethsecurity-ui/commit/27a7e64a5958130452ed94595ac2ee2312a9aa3e))

## [1.17.3](https://github.com/NethServer/nethsecurity-ui/compare/1.17.2...1.17.3) (2025-01-09)


### Bug Fixes

* **netify:** update notification titles and improve metadata sending descriptions ([#480](https://github.com/NethServer/nethsecurity-ui/issues/480)) ([45d9cec](https://github.com/NethServer/nethsecurity-ui/commit/45d9ceca6f547cbd342c50da3cd708baa9b80a79))
* **rules:** correctly set action color ([#477](https://github.com/NethServer/nethsecurity-ui/issues/477)) ([ee03e7c](https://github.com/NethServer/nethsecurity-ui/commit/ee03e7c7245708255559b4fecfc63753a90ac79c))

## [1.17.2](https://github.com/NethServer/nethsecurity-ui/compare/1.17.1...1.17.2) (2025-01-08)


### Bug Fixes

* **updates:** correctly enable updates page even with errors ([#474](https://github.com/NethServer/nethsecurity-ui/issues/474)) ([ab4aeca](https://github.com/NethServer/nethsecurity-ui/commit/ab4aeca401417cd4489a00eee0160ac013490e6b))

## [1.17.1](https://github.com/NethServer/nethsecurity-ui/compare/1.17.0...1.17.1) (2025-01-08)


### Bug Fixes

* **lang:** fix typo in i18n string ([#471](https://github.com/NethServer/nethsecurity-ui/issues/471)) ([e9bde29](https://github.com/NethServer/nethsecurity-ui/commit/e9bde2987e7a7e9cc138a1d07b9c6b0023091712))
* **updates:** typos in tranlsation strings ([#473](https://github.com/NethServer/nethsecurity-ui/issues/473)) ([a452129](https://github.com/NethServer/nethsecurity-ui/commit/a4521294c4789c2201ba79abb9f2b96cd26ac6e5))

## [1.17.0](https://github.com/NethServer/nethsecurity-ui/compare/1.16.2...1.17.0) (2025-01-08)


### Features

* added netify interface ([#467](https://github.com/NethServer/nethsecurity-ui/issues/467)) ([09e3cad](https://github.com/NethServer/nethsecurity-ui/commit/09e3cad0a887730f4969a25f8e7084015285d5e2))
* **firewall:** highlight rules on non-existent zones ([#468](https://github.com/NethServer/nethsecurity-ui/issues/468)) ([8019f6d](https://github.com/NethServer/nethsecurity-ui/commit/8019f6da9a46e049f24f3c9c1e16a4abd21fd1e2))

## [1.16.2](https://github.com/NethServer/nethsecurity-ui/compare/1.16.1...1.16.2) (2025-01-07)


### Bug Fixes

* **monitoring:** missing css for hosts ([#463](https://github.com/NethServer/nethsecurity-ui/issues/463)) ([dbf54e0](https://github.com/NethServer/nethsecurity-ui/commit/dbf54e0203a294860a1a3f974ec599bc5aa2d6d2))
* **updates:** gracefully handle error for updates ([#466](https://github.com/NethServer/nethsecurity-ui/issues/466)) ([15ee0fa](https://github.com/NethServer/nethsecurity-ui/commit/15ee0fab27276d81b5e13976dc2e86ba719f57df))
* **users:** preventing database deletion if used ([#469](https://github.com/NethServer/nethsecurity-ui/issues/469)) ([743cebb](https://github.com/NethServer/nethsecurity-ui/commit/743cebb0f214a09990b8bf6a8f607be6cf0dbd5a))

## [1.16.1](https://github.com/NethServer/nethsecurity-ui/compare/1.16.0...1.16.1) (2024-12-12)


### Bug Fixes

* **controller:** adding space as non-valid character ([#457](https://github.com/NethServer/nethsecurity-ui/issues/457)) ([0b94a5d](https://github.com/NethServer/nethsecurity-ui/commit/0b94a5d52505cff51e2aa11ad5acba0244d47883))
* **controller:** bump ns-api requirements ([#462](https://github.com/NethServer/nethsecurity-ui/issues/462)) ([f3c9269](https://github.com/NethServer/nethsecurity-ui/commit/f3c92697ac57fa5f104f32a6bdd00186949c7e7d))
* **controller:** updated cannot connect message ([#461](https://github.com/NethServer/nethsecurity-ui/issues/461)) ([d713648](https://github.com/NethServer/nethsecurity-ui/commit/d713648587a9220f1167b2bb516af59717bb884b))
* **lang:** change names in monitoring section ([#458](https://github.com/NethServer/nethsecurity-ui/issues/458)) ([d499b54](https://github.com/NethServer/nethsecurity-ui/commit/d499b5459804eda862880d5b916a65b10b9b0acc))
* **lang:** translations update from weblate ([#450](https://github.com/NethServer/nethsecurity-ui/issues/450)) ([f9dd4b1](https://github.com/NethServer/nethsecurity-ui/commit/f9dd4b1e779c8b0bdda01bb25d46e61af29c649b))
* **monitoring:** shrank text and rearranged cards ([#459](https://github.com/NethServer/nethsecurity-ui/issues/459)) ([30c0c41](https://github.com/NethServer/nethsecurity-ui/commit/30c0c41c4dcee04d26a2438d88ea3f9aaf710755))

## [1.16.0](https://github.com/NethServer/nethsecurity-ui/compare/1.15.1...1.16.0) (2024-12-05)


### Features

* **monitoring:** instant traffic tab and filtering options  ([#455](https://github.com/NethServer/nethsecurity-ui/issues/455)) ([2ddd342](https://github.com/NethServer/nethsecurity-ui/commit/2ddd342042468d6e92f150cb45873e32f043ce90))

## [1.15.1](https://github.com/NethServer/nethsecurity-ui/compare/1.15.0...1.15.1) (2024-12-04)


### Bug Fixes

* **monitoring:** handle ovpn server not configured ([#453](https://github.com/NethServer/nethsecurity-ui/issues/453)) ([3b457c1](https://github.com/NethServer/nethsecurity-ui/commit/3b457c16ee5f5c245b65dfa0de3dc23bf98352e8))

## [1.15.0](https://github.com/NethServer/nethsecurity-ui/compare/1.14.4...1.15.0) (2024-12-02)


### Features

* **flashstart:** add info fetching and new translations ([027108f](https://github.com/NethServer/nethsecurity-ui/commit/027108f3b174ecd9f57f8382bb219b7588be3525))

## [1.14.4](https://github.com/NethServer/nethsecurity-ui/compare/1.14.3...1.14.4) (2024-11-22)


### Bug Fixes

* **controller:** fixing missed save of credentials ([#443](https://github.com/NethServer/nethsecurity-ui/issues/443)) ([98ed159](https://github.com/NethServer/nethsecurity-ui/commit/98ed15965f233f78addf991b3905440a1ef1dcee))

## [1.14.3](https://github.com/NethServer/nethsecurity-ui/compare/1.14.2...1.14.3) (2024-11-20)


### Bug Fixes

* **monitoring:** remove debug print ([9e73389](https://github.com/NethServer/nethsecurity-ui/commit/9e733895f41d738ccd50b0a70ba0a79c3770c07d))

## [1.14.2](https://github.com/NethServer/nethsecurity-ui/compare/1.14.1...1.14.2) (2024-11-20)


### Bug Fixes

* **monitoring:** fix y scale of ping delivery rate ([#439](https://github.com/NethServer/nethsecurity-ui/issues/439)) ([86b5068](https://github.com/NethServer/nethsecurity-ui/commit/86b50687f0c850ea4848ba9565876751a9d9cfd9))

## [1.14.1](https://github.com/NethServer/nethsecurity-ui/compare/1.14.0...1.14.1) (2024-11-20)


### Bug Fixes

* **monitoring:** show wan public ip address ([#438](https://github.com/NethServer/nethsecurity-ui/issues/438)) ([cede102](https://github.com/NethServer/nethsecurity-ui/commit/cede10240c93a70b390cf223b01856784d435dbd))

## [1.14.0](https://github.com/NethServer/nethsecurity-ui/compare/1.13.0...1.14.0) (2024-11-19)


### Features

* **monitoring:** add latency & ping delivery rate charts ([#436](https://github.com/NethServer/nethsecurity-ui/issues/436)) ([7cade8c](https://github.com/NethServer/nethsecurity-ui/commit/7cade8c3d217479f20f32fd4b6dc200a03e5dc2f))

## [1.13.0](https://github.com/NethServer/nethsecurity-ui/compare/1.12.0...1.13.0) (2024-11-13)


### Features

* **monitoring:** show qos info of wan ifaces ([#434](https://github.com/NethServer/nethsecurity-ui/issues/434)) ([d84df72](https://github.com/NethServer/nethsecurity-ui/commit/d84df729e94ad029c0341e388abb532b2d71d529))

## [1.12.0](https://github.com/NethServer/nethsecurity-ui/compare/1.11.0...1.12.0) (2024-11-12)


### Features

* **monitoring:** show ip addresses of wan ifaces ([#433](https://github.com/NethServer/nethsecurity-ui/issues/433)) ([4773bb7](https://github.com/NethServer/nethsecurity-ui/commit/4773bb7472f022b6fd5aa172dcbb378313260ba6))


### Bug Fixes

* **mwan:** fixing validation on default rule ([#431](https://github.com/NethServer/nethsecurity-ui/issues/431)) ([767d4a1](https://github.com/NethServer/nethsecurity-ui/commit/767d4a14e122e545174695ea1b1bb53a66873f79))

## [1.11.0](https://github.com/NethServer/nethsecurity-ui/compare/1.10.6...1.11.0) (2024-11-08)


### Features

* **controller:** added 2fa auth ([#426](https://github.com/NethServer/nethsecurity-ui/issues/426)) ([0037e05](https://github.com/NethServer/nethsecurity-ui/commit/0037e05bce9b8371fcac44a88d5d1ded321a52a8))


### Bug Fixes

* remove some validations for domain sets ([#430](https://github.com/NethServer/nethsecurity-ui/issues/430)) ([7c5ebf6](https://github.com/NethServer/nethsecurity-ui/commit/7c5ebf69ccb8af131b00a2e94cd0548c2d1c2ab8))
* translated with Weblate ([#427](https://github.com/NethServer/nethsecurity-ui/issues/427)) ([c0a1d6f](https://github.com/NethServer/nethsecurity-ui/commit/c0a1d6f26db113f7bbe8cacfd18e73218854fc1a))

## [1.10.6](https://github.com/NethServer/nethsecurity-ui/compare/1.10.5...1.10.6) (2024-11-04)


### Bug Fixes

* **lang:** fixing translation fields under "languages" ([#424](https://github.com/NethServer/nethsecurity-ui/issues/424)) ([8610efd](https://github.com/NethServer/nethsecurity-ui/commit/8610efdcde033b291e32850936307ece9d633074))
* **openvpn:** adding server-side validation ([#420](https://github.com/NethServer/nethsecurity-ui/issues/420)) ([f84a2ce](https://github.com/NethServer/nethsecurity-ui/commit/f84a2ceacc13bb03a8fbe19c377cc19fe62939c8))

## [1.10.5](https://github.com/NethServer/nethsecurity-ui/compare/1.10.4...1.10.5) (2024-10-31)


### Bug Fixes

* improve domain sets validation ([#419](https://github.com/NethServer/nethsecurity-ui/issues/419)) ([fcfdc6c](https://github.com/NethServer/nethsecurity-ui/commit/fcfdc6c0a387f065414b2cc2a3ddadd8ef3c75fc))

## [1.10.4](https://github.com/NethServer/nethsecurity-ui/compare/1.10.3...1.10.4) (2024-10-31)


### Bug Fixes

* improve validation of host/domain set name ([#416](https://github.com/NethServer/nethsecurity-ui/issues/416)) ([4dbfde5](https://github.com/NethServer/nethsecurity-ui/commit/4dbfde5aa195ba5e3497a94ed876cf5862ae8f87))
* make certificates table sortable ([#413](https://github.com/NethServer/nethsecurity-ui/issues/413)) ([c20e006](https://github.com/NethServer/nethsecurity-ui/commit/c20e006ee4e285897789177aeb798e9aab895298))
* translated with Weblate ([#410](https://github.com/NethServer/nethsecurity-ui/issues/410)) ([44406d6](https://github.com/NethServer/nethsecurity-ui/commit/44406d688fe62347065232c94b67c7e4ddcd95c5))

## [1.10.3](https://github.com/NethServer/nethsecurity-ui/compare/1.10.2...1.10.3) (2024-10-18)


### Bug Fixes

* **dhcp:** ensure MAC is saved with columns syntax ([#409](https://github.com/NethServer/nethsecurity-ui/issues/409)) ([dde5954](https://github.com/NethServer/nethsecurity-ui/commit/dde595454c57f2c207d67f4a7ef479ebe608c0ce))

## [1.10.2](https://github.com/NethServer/nethsecurity-ui/compare/1.10.1...1.10.2) (2024-10-18)


### Bug Fixes

* improve new release available warning ([#401](https://github.com/NethServer/nethsecurity-ui/issues/401)) ([22c57b6](https://github.com/NethServer/nethsecurity-ui/commit/22c57b63162f5d4a4705ecb9252eefccd1e92b2f))

## [1.10.1](https://github.com/NethServer/nethsecurity-ui/compare/1.10.0...1.10.1) (2024-10-17)


### Miscellaneous Chores

* force release to test Vue 3.5 ([73037e0](https://github.com/NethServer/nethsecurity-ui/commit/73037e067590ccfadece5a8c58aa517208cfe694))

## [1.10.0](https://github.com/NethServer/nethsecurity-ui/compare/1.9.1...1.10.0) (2024-10-17)


### Features

* **validation:** add length validation for mwan name rule ([#397](https://github.com/NethServer/nethsecurity-ui/issues/397)) ([56bfaea](https://github.com/NethServer/nethsecurity-ui/commit/56bfaea137907f5612ed458778d1e16451d8f574))

## [1.9.1](https://github.com/NethServer/nethsecurity-ui/compare/1.9.0...1.9.1) (2024-10-14)


### Bug Fixes

* **threatshield:** fixing wrong label in toggle ([#402](https://github.com/NethServer/nethsecurity-ui/issues/402)) ([c571547](https://github.com/NethServer/nethsecurity-ui/commit/c5715476f4234d50ce9cb590e8e0113f3f6bf50b))

## [1.9.0](https://github.com/NethServer/nethsecurity-ui/compare/1.8.0...1.9.0) (2024-10-10)


### Features

* **controller:** added updating image badge during image upgrade ([#398](https://github.com/NethServer/nethsecurity-ui/issues/398)) ([05bb433](https://github.com/NethServer/nethsecurity-ui/commit/05bb433c0523e5e61f2bfdaa641abd16bfe544cf))


### Bug Fixes

* **lang:** updating translations ([#400](https://github.com/NethServer/nethsecurity-ui/issues/400)) ([0ff708a](https://github.com/NethServer/nethsecurity-ui/commit/0ff708a2f823a8700e8a22157957f15c8c848ec7))

## [1.8.0](https://github.com/NethServer/nethsecurity-ui/compare/1.7.1...1.8.0) (2024-10-08)


### Features

* **openvpn:** add download all user configurations option ([#392](https://github.com/NethServer/nethsecurity-ui/issues/392)) ([4a9dd7c](https://github.com/NethServer/nethsecurity-ui/commit/4a9dd7c546e1a0e8d6c20e2f124f39e3430511f5))


### Bug Fixes

* **standalone,monitoring:** increasing instant traffic page limit ([#395](https://github.com/NethServer/nethsecurity-ui/issues/395)) ([af7c1dd](https://github.com/NethServer/nethsecurity-ui/commit/af7c1dd753e03ba47c3c6ceab1b4dd53e2b9b59d))

## [1.7.1](https://github.com/NethServer/nethsecurity-ui/compare/1.7.0...1.7.1) (2024-10-08)


### Bug Fixes

* **controller:** disable update packages once launched ([0f5fa72](https://github.com/NethServer/nethsecurity-ui/commit/0f5fa728bc84f5b4339864c9c89b960a9798c498))
* **controller:** remote update adjustments ([#391](https://github.com/NethServer/nethsecurity-ui/issues/391)) ([0f5fa72](https://github.com/NethServer/nethsecurity-ui/commit/0f5fa728bc84f5b4339864c9c89b960a9798c498))
* **controller:** show banner if updates are applied ([0f5fa72](https://github.com/NethServer/nethsecurity-ui/commit/0f5fa728bc84f5b4339864c9c89b960a9798c498))

## [1.7.0](https://github.com/NethServer/nethsecurity-ui/compare/1.6.2...1.7.0) (2024-10-08)


### Features

* **controller:** add remote unit update ([#370](https://github.com/NethServer/nethsecurity-ui/issues/370)) ([f1a1721](https://github.com/NethServer/nethsecurity-ui/commit/f1a1721a815d8b1be83ca83b6ad65450594b94cd))

## [1.6.2](https://github.com/NethServer/nethsecurity-ui/compare/1.6.1...1.6.2) (2024-10-07)


### Bug Fixes

* **zones:** correctly display log field ([#387](https://github.com/NethServer/nethsecurity-ui/issues/387)) ([e36b933](https://github.com/NethServer/nethsecurity-ui/commit/e36b9335be5cd637102c0ccdf4c758de12b255d7))

## [1.6.1](https://github.com/NethServer/nethsecurity-ui/compare/1.6.0...1.6.1) (2024-10-07)


### Bug Fixes

* **zones:** improve tooltip label ([84985ce](https://github.com/NethServer/nethsecurity-ui/commit/84985ce40c956eb5f4156850f78faf6b9d25c26d))

## [1.6.0](https://github.com/NethServer/nethsecurity-ui/compare/1.5.2...1.6.0) (2024-10-04)


### Features

* **port forward:** support multiple object types ([e0b0031](https://github.com/NethServer/nethsecurity-ui/commit/e0b003114f0730b56d40a8b0751ba8c8fa4dd4f7))


### Bug Fixes

* **port forward:** add tooltip on restrict object ([fd24cbb](https://github.com/NethServer/nethsecurity-ui/commit/fd24cbbf0609d962083cf17f6542a777e102fbb2))
* **port forward:** fix ObjectTooltip for dhcp objects ([27ded1f](https://github.com/NethServer/nethsecurity-ui/commit/27ded1f23ec498ebf18f69f34b88b8b93a05567e))

## [1.5.2](https://github.com/NethServer/nethsecurity-ui/compare/1.5.1...1.5.2) (2024-10-04)


### Bug Fixes

* show Account menu on top of toast notifications ([#380](https://github.com/NethServer/nethsecurity-ui/issues/380)) ([eeea321](https://github.com/NethServer/nethsecurity-ui/commit/eeea3219bad420f9c0968ee0eea4bc0f2cb6362a))

## [1.5.1](https://github.com/NethServer/nethsecurity-ui/compare/1.5.0...1.5.1) (2024-10-03)


### Bug Fixes

* more bugfixes to monitoring ([#374](https://github.com/NethServer/nethsecurity-ui/issues/374)) ([6cb1230](https://github.com/NethServer/nethsecurity-ui/commit/6cb123012202ae212365b5070f61e2a82a01597a))

## [1.5.0](https://github.com/NethServer/nethsecurity-ui/compare/1.4.1...1.5.0) (2024-10-03)


### Features

* add new threat shield configurations ([#369](https://github.com/NethServer/nethsecurity-ui/issues/369)) ([78f23e1](https://github.com/NethServer/nethsecurity-ui/commit/78f23e1014535f6c0f3e3be8623149b6edb0d76b))
* **controller:** added label indicating last push of metrics from the unit to the controller ([de5cb97](https://github.com/NethServer/nethsecurity-ui/commit/de5cb97efd5d6e8f4be84d98a8d7064953f4ec2f))


### Bug Fixes

* **controller:** enhanced connection process ([#372](https://github.com/NethServer/nethsecurity-ui/issues/372)) ([de5cb97](https://github.com/NethServer/nethsecurity-ui/commit/de5cb97efd5d6e8f4be84d98a8d7064953f4ec2f))
* **controller:** unit now shows a modal of confirmation when connecting to a controller ([de5cb97](https://github.com/NethServer/nethsecurity-ui/commit/de5cb97efd5d6e8f4be84d98a8d7064953f4ec2f))
* **dhcp:** make search case insensitive ([#377](https://github.com/NethServer/nethsecurity-ui/issues/377)) ([10e8d6d](https://github.com/NethServer/nethsecurity-ui/commit/10e8d6d546e94b022be52bcefc45fac4893cc52d))
* ensure pppoe iface name has a max of 5 chars ([#378](https://github.com/NethServer/nethsecurity-ui/issues/378)) ([898bc85](https://github.com/NethServer/nethsecurity-ui/commit/898bc8593bc8cbdb212ff84e604d0adf4af9ad77))
* translated with Weblate ([#375](https://github.com/NethServer/nethsecurity-ui/issues/375)) ([b14f683](https://github.com/NethServer/nethsecurity-ui/commit/b14f683a9b14b91bbc16b2d0647095a67552b275))

## [1.4.1](https://github.com/NethServer/nethsecurity-ui/compare/1.4.0...1.4.1) (2024-10-02)


### Bug Fixes

* bugfixes to monitoring section ([#371](https://github.com/NethServer/nethsecurity-ui/issues/371)) ([9b4fbc0](https://github.com/NethServer/nethsecurity-ui/commit/9b4fbc0111d92263edf32136420139614b394f31))

## [1.4.0](https://github.com/NethServer/nethsecurity-ui/compare/1.3.3...1.4.0) (2024-09-26)


### Features

* monitoring UI ([#364](https://github.com/NethServer/nethsecurity-ui/issues/364)) ([934ed49](https://github.com/NethServer/nethsecurity-ui/commit/934ed49c49d9610b2cbeb08b132456911d38f566))


### Bug Fixes

* updating required api version ([eefd206](https://github.com/NethServer/nethsecurity-ui/commit/eefd2061e0c7aec84d9d3578cd6d4609e526b312))

## [1.3.3](https://github.com/NethServer/nethsecurity-ui/compare/1.3.2...1.3.3) (2024-09-19)


### Bug Fixes

* **controller:** parsing semver when connecting to unit ([#366](https://github.com/NethServer/nethsecurity-ui/issues/366)) ([474d24d](https://github.com/NethServer/nethsecurity-ui/commit/474d24dae4689b451e5821c192c6d6c3298d3634))

## [1.3.2](https://github.com/NethServer/nethsecurity-ui/compare/1.3.1...1.3.2) (2024-09-12)


### Bug Fixes

* improve warning for modules disabled but loaded ([#362](https://github.com/NethServer/nethsecurity-ui/issues/362)) ([1d33296](https://github.com/NethServer/nethsecurity-ui/commit/1d332963323409b98d3af64729a569f9e14c6ec1))

## [1.3.1](https://github.com/NethServer/nethsecurity-ui/compare/1.3.0...1.3.1) (2024-09-12)


### Bug Fixes

* minor improvements to nat helpers ui ([#361](https://github.com/NethServer/nethsecurity-ui/issues/361)) ([7c6fbf4](https://github.com/NethServer/nethsecurity-ui/commit/7c6fbf40c752b7d16f50c90dab2a2ede86589398))
* **openvpn:** fixed default mode in tunnel creation ([#359](https://github.com/NethServer/nethsecurity-ui/issues/359)) ([e63c8e5](https://github.com/NethServer/nethsecurity-ui/commit/e63c8e5afce1de8275d32bb340e828e940501af1))

## [1.3.0](https://github.com/NethServer/nethsecurity-ui/compare/1.2.2...1.3.0) (2024-09-11)


### Features

* netmap ui ([#352](https://github.com/NethServer/nethsecurity-ui/issues/352)) ([2117b27](https://github.com/NethServer/nethsecurity-ui/commit/2117b27791c835eb55df5eb281f8760ac3ae541e))


### Bug Fixes

* **openvpn:** solved wrong mode when editing client tunnel ([#357](https://github.com/NethServer/nethsecurity-ui/issues/357)) ([6ec1700](https://github.com/NethServer/nethsecurity-ui/commit/6ec1700c82079142407a58f72559c2057a15fa96))

## [1.2.2](https://github.com/NethServer/nethsecurity-ui/compare/1.2.1...1.2.2) (2024-09-10)


### Bug Fixes

* **controller:** fixed issue with opening unit with tooltip available ([#355](https://github.com/NethServer/nethsecurity-ui/issues/355)) ([4bf864a](https://github.com/NethServer/nethsecurity-ui/commit/4bf864ace4d5a07bda2fa923ec3388f98cbe8483))
* openvpn rw ip pool ([#354](https://github.com/NethServer/nethsecurity-ui/issues/354)) ([b1e2607](https://github.com/NethServer/nethsecurity-ui/commit/b1e2607aa66c27bb3c7eec9ea06e91194879baab))

## [1.2.1](https://github.com/NethServer/nethsecurity-ui/compare/1.2.0...1.2.1) (2024-09-10)


### Bug Fixes

* leases table pagination ([#351](https://github.com/NethServer/nethsecurity-ui/issues/351)) ([953f36c](https://github.com/NethServer/nethsecurity-ui/commit/953f36cbaa0023ee00fff583d3de52608c1752b6))

## [1.2.0](https://github.com/NethServer/nethsecurity-ui/compare/v1.1.0...v1.2.0) (2024-09-09)


### Features

* **controller:** added check for api version mismatch in units ([1031fe5](https://github.com/NethServer/nethsecurity-ui/commit/1031fe5d533a3577b6d449910ec242019a022419))

## [1.1.0](https://github.com/NethServer/nethsecurity-ui/compare/v1.0.28...v1.1.0) (2024-09-05)

Using release-please for the release process from now on.
