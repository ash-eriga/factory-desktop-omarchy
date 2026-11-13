# History

## Factory Desktop 1.10.0

- The pinned upstream moves from 1.9.0 to 1.10.0 (`@factory/cli-linux-x64`
  1.10.0). The installer digest and the bundle chunk names in `versions.json`
  are those of the inspected 1.10.0 payload
  (`initLifecycle-BJCVsZI4.js`, `index-DiW9TSWF.js`, `index-DxZgV3k4.js`,
  `index-Hq_HVLMd.css`); the upstream Electron pin stays 42.11.17 and the
  official rotor geometry is unchanged, so the brand pins carry over.
- Every patch anchor is re-derived against the 1.10.0 bundle across main
  process, preload, renderer, HTML and CSS. The minifier renamed nearly every
  local: the callback opt-in is `S5e`, the minimum-version prompt `wee`, the
  manual updater `o0`, the update check `hee`, the application menu builder
  `F5e` with its locale schema `L5e`, the update notifier `Iu`, the computer
  registration `tne`/`sne`, and the vendor background pair `a5e()`/`c5e()`.
  The renderer also switched its JSX factory from `c` to `d`, its hook cache
  from `H.c` to `Q.c`, the atom creator from `Xn` to `ai`, the persisted-atom
  creator from `Qpe` to `Jhe`, the settings-store hook from `nr` to `Zo` and
  the i18n hook from `fe` to `pe`; the preload's Electron binding moved from
  `F` to `b`.
- The theme main bridge follows the renamed background handler: the vendor
  `window:setBackgroundColor` IPC keeps `c5e(k, win?)` first, the Linux hook
  runs after it, and an opaque provider state restores the `a5e()` baseline.
  The registered window set (`io`), live window reader (`Bn()`) and
  webContents liveness check (`Zo()`) keep their names.
- The renderer theme layer follows the rewritten appearance system: the
  system-theme atom is `sft`, the persisted preference `ift`, the resolved
  theme `$V`, the theme enum `hC`, the appearance settings store `H$e` with
  defaults `d8`, the follow opt-in `Q$e`, the effective palette `Obf` over
  `uCe`, the derived CSS `S7i` over `QWa`, the temporary source background
  `C7i` over `CVt`, the bounds object `Yrt` and the contrast curve `Lti`.
  The Appearance screen is `lUf` (memo cache 263→266) and the theme editor
  `YFf` (206→211); the follow row stays memoized in slot 210 and is placed
  first inside the editor's `u1` group. The sidebar painter is `vKd`, the
  title-bar painter `Tt`, and the composer surfaces come from `rjd` and
  `Eyl`. The sidebar fade marks the dedicated `AWd` scroll root over `h1t`,
  follows the `Cti` threshold and the observer's `S` horizontal flag. The
  settings navigation painter is `CWc`. The composer model chip still
  renders through a Typography call (`Dt`, body-2) and the font-smoothing
  row moves to `Kc`/`lt`/`yu`.
- The remote-control layer follows the renamed machine id (`us`), manager
  (`ae`), relay manager (`ue`), connect helper (`we`), cleanup (`ge`),
  auto-start (`ce`), daemon-available subscription (`Ae`) and preference
  hook (`aRi`); the manual hook is `RRn`, the start budget `knf`, event enums
  are `qi`/`Fp`, and the relay error classes are `kee`/`xn`/`Cx`.
- The desktop computer registration keeps its own driver and details
  `gp()`/`EC()`/`Mc()` for the local configuration, `l9` for the upstream
  auth context, `j6`/`$6` for the save/remove helpers, and the `h_o` settings
  page with its `en` mount effect and `S()` list refresh. The billing hook is
  `yUe` over `Mu`/`Xn`/`xs`.
- Rename the two upstream payload suites to 1.10.0, refresh the source
  inventory and archive digest, and document the release in the README,
  architecture and history.

A short, factual log of what changed in this repository. Internal
validation reports, machine-specific proofs and personal notes stay out
of the public tree; the methodology behind each change is described in
[validation](validation.md).

## Factory Desktop 1.9.0

- The pinned upstream moves from 1.7.1 to 1.9.0 (`@factory/cli-linux-x64`
  1.9.0). The installer digest and the bundle chunk names in `versions.json`
  are those of the inspected 1.9.0 payload (`initLifecycle-rQhV5RvN.js`,
  `index-BEyHEbDg.js`, `index-rxnsedGa.js`, `index-D9fnkQQX.css`); the
  official rotor geometry is unchanged, so the brand pins carry over.
- Every patch anchor is re-derived against the 1.9.0 bundle. The lifecycle
  now imports Electron as `A` and the shared runtime module as `r`; the
  Linux guards move (`Nhe`→`e5e`, `KK`→`eee`, `Jf`→`Kh`, `HK`→`YJ`), the
  application menu builder to `y5e` with its locale schema at `h5e`, the
  update notifier rebuild to `Au` with its auto-check gate at `vc`, and the
  computer registration to `Ote`/`jte` with `hi` broadcasting the id change.
  The browser sign-in now closes over `c`/`i`, and the customer sign-in
  through `R`/`Xg`/`kw`/`hi`.
- The theme main bridge follows the renamed collaborators: the registered
  window set is `io`, the live window reader `Bn()`, the webContents
  liveness check `Zo()`, the vendor baseline `F3e()` and the native
  background applier `U3e(color, win?)`. The background IPC keeps the
  payload's own `R`/`k` names.
- The renderer theme layer follows the rewritten appearance system: the
  system-theme atom is `sdt`, the persisted preference `odt`, the resolved
  theme `aV`, the theme enum `sC`, the appearance settings store `kUe` with
  defaults `KR`, the follow opt-in `RUe`, the effective palette `rdf` over
  `pSe`, the derived CSS `KTi` over `_sl`, the bounds object `lrt` and the
  contrast curve `Jti`. The temporary source background is `YTi` over
  `Dqt`. The Appearance screen is `X6f` (memo cache 263→266) and the theme
  editor `U6f` (206→211); the follow row is memoized in slot 210 and placed
  first inside the editor's `S1` group. The sidebar painter is `WLd`, the
  title-bar painter `kt`, and the composer surfaces come from upstream's
  own `data-composer-surface` wrapper plus the `data-composer-setup-card`
  stacks. State, storage and effects now use `Xn`/`Qpe`/`nr`/`fe`/`on`.
- The remote-control layer follows the renamed machine id (`lo`), manager
  (`re`), auto-start (`Ae`), connect helper (`xe`), cleanup (`pe`),
  daemon-available subscription (`ve`), preference hook (`D4i`), start
  budget (`wHu`) and OAuth marker (`rTn`); the manual hook is `sTn`, event
  enums are `ji`/`bh`, and the relay timeout class is `bx`. The sidebar fade
  marks the dedicated `VPd` scroll root over `hgt`, follows the `IJn`
  threshold and the observer's `S` horizontal flag. The settings navigation
  painter is `vNc`. The composer model chip returns to a Typography call
  (`Dt`, body-2) and the font-smoothing row moves to `$c`/`rt`.
- The desktop computer registration keeps its own driver and now details
  `Pc()`/`lC()`/`qw()` for the local configuration, `IR`/`BR`/`HR`/`bn`/`ec`
  for the upstream helpers, and the `GCs` settings page with its `on` mount
  effect and `S()` list refresh. The billing hook is `dFe` over `H`/`xu`/
  `Vn`/`Ro`.
- Rename the two upstream payload suites to 1.9.0, refresh the source
  inventory and archive digest, and document the release in the README,
  architecture and history.

A short, factual log of what changed in this repository. Internal
validation reports, machine-specific proofs and personal notes stay out
of the public tree; the methodology behind each change is described in
[validation](validation.md).

## Factory Desktop 1.7.1

- The pinned upstream moves from 1.6.0 to 1.7.1 (`@factory/cli-linux-x64`
  1.7.1). The installer digest and the bundle chunk names in `versions.json`
  are those of the inspected 1.7.1 payload; the official rotor geometry is
  unchanged, so the brand pins carry over.
- Every patch anchor is re-derived against the 1.7.1 bundle across main
  process, preload, renderer, HTML and CSS. The Linux guards moved
  (`mme`→`Nhe`, `gY`→`KK`, `l0`→`Jf`, `uY`→`HK`), the application menu
  builder to `Qhe` with its locale handler at `Yhe`, the update notifier
  callbacks to `Ud`/`Ha`, and the computer registration functions to
  `TZ`/`_Z` with the renderer mounting `Rcs` and the explicit action using
  `za`/`Ge`/`Ue.Primary`/`ts()`.
- The theme main bridge follows the renamed collaborators: the registered
  window set is `Jn`, the live window reader `Nn()`, the webContents
  liveness check `jr()`, the vendor baseline `She()` and the native
  background applier `The(color, win?)`. The background IPC keeps the
  payload's own `R`/`k`/`P` names, so the Linux tracking hook runs after
  the vendor call with the sender window as `W`.
- The renderer theme layer follows the renamed appearance system: the
  store is `$ot` with `WAd`/`Hde`, the resolved theme atom `eG`, the follow
  atoms `Uot`/`D2i`, the settings atom `QPe`, the defaults `Ok`, the palette
  chain `HPe`/`RBu`/`M2i` over `DZr`/`yve`/`COn`, and the bounds object
  `pZe`. The Appearance screen is `Rof` (memo cache 230→233) and the theme
  editor `yof` (206→211); the follow row is still memoized in slot 210 and
  placed first inside the editor. The composer markers follow `pw` (stacked
  panel) and `PBc=J.form` (session card); the settings navigation painter is
  `zCc`.
- The remote-control layer follows the renamed machine id (`io`), connect
  helper (`Ee`), auto-start (`ge`), online handler (`fe`), cleanup (`he`),
  daemon-available subscription (`Ae`), connect error (`_n`), preference
  hook (`Nvi`), start budget (`r2u`) and OAuth marker (`xSn`); the manual
  enable/disable hook is `wSn`. Event enums are `Di`/`dA`.
- The sidebar fade keeps its shape on the new bytes: the mask still belongs
  only to the session-list scroll root the wrapper (`wmd`) renders (`Cmd`
  over the shared `Odt` base), and the fade depth still grows with the real
  clipped distance of the upstream scroll observer (`lQn` threshold). The
  observer's horizontal flag is `C`, so the inserted guard tests it.
- The menu renderer re-anchors on `Qe`/`Jc` with the platform flag `Iu`.
  The typography layer keeps the 15px row line-height on the composer model
  chip, now rendered through `HZr`. The preload binding stays `F`.

## Factory Desktop 1.6.0

- The pinned upstream moves from 1.5.0 to 1.6.0 (`@factory/cli-linux-x64`
  1.6.0). The installer digest and the bundle chunk names in `versions.json`
  are those of the inspected 1.6.0 payload; the official rotor geometry is
  unchanged, so the brand pins carry over.
- Every patch anchor is re-derived against the 1.6.0 bundle across main
  process, preload, renderer, HTML and CSS. The registered-window set
  moved from `Jn` to `nr`, the live window reader from `or()` to `Dn()`,
  the webContents liveness check from `$r()` to `Ur()`, the vendor
  baseline from `$he()` to `tme()` and the native background applier from
  `Fhe()` to `nme()`; the Linux guards (`Qhe`→`mme`, `sY`→`gY`, `a0`→`l0`,
  `eY`→`uY`), the update notifier gate (`Va()`→`Ga()`, `qd`→`Yd`), the
  computer registration driver (`FZ`/`HZ`→`nX`/`iX`, broadcast
  `ei`→`ni`), the application menu handler (`mme`→`Pme`, schema
  `pme`→`kme`) and the theme main bridge keep their exact
  responsibilities under the new names.
- The renderer theme layer follows the renamed appearance atoms: the
  appearance store is `iit` (was `pnt`), the resolved theme atom is `xz`
  (was `YH`), the theme preference is `hRe` (was `Dke`), the org default
  override is `zHt` (was `wQt`), the theme enum is `cb` (was `lb`), the
  palette chain is `COe`/`Hxu`/`MAi` (was `z9e`/`kCu`/`U1i`) over the
  settings atom `SOe` (was `H9e`), the defaults object is `V6` (was
  `A6`), the palette generator `C7a`→`DVr` and the background source
  `$1i`→`DAi` (`MLt`→`tPt`); the theme editor is `_Wu` (was `zUu`) and
  the Appearance screen is `jWu` (was `t$u`, memo cache 232→230), with
  the same memo-cache growth (230→233 and 206→211) for the follow state
  hooks. The settings store hook is `Ws` (was `Gs`), the i18n hook is
  `ue` (was `fe`), the settings row is `Zc` (was `ad`) and the effect
  helper is `Xt` (was `nn`).
- The remote-control layer follows the renamed machine id (`oo`→`ho`),
  auto-start (`ve`→`ge`), connect (`be`→`Ce`), error log (`tt`→`nt`),
  error class (`eY`→`TY`), event enums (`ki`/`Kf`→`Ei`/`nh`), the manual
  enable/disable hook (`Lyn`→`ubn`) and its helpers (`Wgi`→`F1i`,
  `fru`→`bfu`, `Nyn`→`fbn`); the relay recovery keeps its fixed shape.
- The sidebar fade keeps its shape on the new bytes: the mask still
  belongs only to the session-list scroll root the session-list wrapper
  (`Wad`) actually renders (`zad`, was `Ytd`/`Vtd`), and the fade depth
  still grows with the real clipped distance of the upstream scroll
  observer (`NFn` threshold, was `DNn`); the observer's own local names
  moved (the horizontal flag from `C` to `S`), so the port's inserted
  guard follows them.
- The composer markers follow the renamed components (`VE` from the
  new-session stacked panel, `OLa` from the session card); nothing
  outside the port's own additions changed. The typography layer re-anchors
  on 1.6.0's own chip: the composer model chip renders through a plain
  span now (`GVr`) instead of the 1.5.0 Typography call, whose old anchor
  matches the mission status text on the new bytes, so the 15px row
  line-height follows the chip to its new render path. The preload's
  Electron binding moved from `M` to `F`, and the settings navigation
  painter is `R1c` (was `Quc`).

## Factory Desktop 1.5.0

- The pinned upstream moves from 1.3.0 to 1.5.0 (`@factory/cli-linux-x64`
  1.5.0). The installer digest and the bundle chunk names in `versions.json`
  are those of the inspected 1.5.0 payload; the official rotor geometry is
  unchanged, so the brand pins carry over.
- Every patch anchor is re-derived against the 1.5.0 bundle across main
  process, preload, renderer, HTML and CSS. The Electron namespace moved
  from `A` to `I`, the registered-window set from `Yn` to `Jn`, the live
  window reader from `Tr()` to `or()`, the webContents liveness check from
  `Mr()` to `$r()`, the vendor baseline from `Kpe()` to `$he()` and the
  native background applier from `Ype()` to `Fhe()`; the Linux guards, the
  update notifier gate (`Va()`), the computer registration driver
  (`FZ`/`HZ`), the application menu handler (`mme`) and the theme main
  bridge keep their exact responsibilities under the new names.
- The renderer theme layer follows the rewritten appearance system: the
  atom creators are `Di`/`bce` (was `Ko`/`qre`), the appearance store is
  `pnt` (was `wXe`), the resolved theme atom is `YH` (was `qq`) and now
  honours upstream's org-managed default override (`wQt`) ahead of the
  port's follow source; the theme editor is `zUu` (was `e4u`) and the
  Appearance screen is `t$u` (was `u4u`), with the same memo-cache growth
  (232→235 and 206→211) for the follow state hooks.
- The remote-control layer follows the renamed connection hook (`vjd`, was
  `I_d`), manager (`ce`, was `le`), machine id (`oo`, was `ro`), connect
  (`be`, was `Se`), auto-start (`ve`, was `Ce`) and cleanup names, plus the
  machine/connection event enums (`ki`/`Kf`, was `wi`/`vf`) and the manual
  enable/disable hook (`Lyn`, was `n0n`).
- The sidebar fade keeps the 1.2-era shape on the new 1.5.0 bytes: the mask
  still belongs only to the session-list scroll root the session-list
  wrapper (`Ytd`) actually renders (`Vtd`), and the fade depth still grows
  with the real clipped distance of the upstream scroll observer (`DNn`
  threshold) instead of popping to full height. Negative controls still
  reject a shared root with the same base and an overlay-only fixture.
- The composer markers follow the renamed components (`a4` from the
  new-session stacked panel, `kBa` from the session card); nothing outside
  the port's own additions changed. The preload's Electron binding moved
  from `F` to `M`, and the port update notifier registration follows the
  renamed menu builder (`qd`, was `Id`) and the auto-check gate (`Va`, was
  `nu`).
- A follow-up glass pass fixes two 1.5.0 regressions on a followed glassy
  window: the composer wrapper's backdrop-blur scrim assumes an opaque
  page, so over a transparent window it blurs the wallpaper and paints a
  dark gradient band with a hard edge above the composer — the glass scope
  now disables that scrim through the composer surface marker; and the
  mission-role chip paints an opaque `accent-dim` fill under 1.5.0, so it
  follows the composer chips standard with a transparent fill.
- A new typography layer aligns the composer model chip with the row it
  renders into: the chip renders through the app Typography component,
  whose shared base line-height is 1.2 (14.4px), while every neighbour in
  the row paints a 15px core-v2 line-height, leaving the chip's ink ~0.3px
  low. The chip's own Typography call receives an inline 15px line-height;
  the shared base and every other Typography instance stay untouched.

## Factory Desktop 1.3.0

- The pinned upstream moves from 1.2.0 to 1.3.0 (`@factory/cli-linux-x64`
  1.3.0). The installer digest and the bundle chunk names in `versions.json`
  are those of the inspected 1.3.0 payload; the official rotor geometry is
  unchanged, so the brand pins carry over.
- Every patch anchor is re-derived against the 1.3.0 bundle across main
  process, preload, renderer, HTML and CSS. The Linux guards, the update
  notifier gate (`nu()`), the precinct registration driver (`HG`/`qG`), the
  application menu handler (`Cfe`) and the theme main bridge (`Ype`/`Kpe`)
  keep their exact responsibilities under the new names.
- The sidebar fade keeps the 1.2-era shape on the new 1.3.0 bytes: the mask
  still belongs only to the session-list scroll root the session-list
  wrapper (`VUc`) actually renders (`$Uc`, the shared styled base `Iit`),
  and the fade depth still grows with the real clipped distance of the
  upstream scroll observer (`gMn` threshold) instead of popping to full
  height. Negative controls still reject a shared root with the same base
  and an overlay-only fixture, so the regression that shrank the sidebar
  content cannot come back silently.
- The appearance follow row is placed against 1.3.0's own memo-cache
  slots, and the composer markers follow the renamed components
  (`y4`, `c3a`); nothing outside the port's own additions changed.

- The pinned upstream moves from 1.1.0 to 1.2.0 (`@factory/cli-linux-x64`
  1.2.0). The installer digest and the bundle chunk names in `versions.json`
  are those of the inspected 1.2.0 payload.
- Every patch anchor is re-derived against the 1.2.0 bundle across main
  process, preload, renderer, HTML and CSS. The theme-main injection no
  longer pins vendor path/url aliases: the integration requires
  `node:path`/`node:url` directly and keeps only the electron namespace
  (`A`), the registered-window set (`qn`), the live-window reader (`br()`),
  the webContents liveness check (`Rr()`), the vendor baseline (`Uue()`)
  and the background applier (`zue()`).
- **Workstreams are active by default**: a new renderer layer flips the
  `missions_v2` Statsig fallback (`MissionsV2`) from off to on, so the
  sidebar ships with the Workstreams (multi-agent missions) section
  enabled from the first launch. Upstream keeps the feature behind a
  server-side gate; the organization-level `hide_missions` decision still
  wins over this default.

## Factory Desktop 1.1.0

- The pinned upstream moves from 1.0.0 to 1.1.0 (`@factory/cli-linux-x64`
  1.1.0). The installer digest and the bundle chunk names in `versions.json`
  are those of the inspected 1.1.0 payload.
- Every patch anchor is re-derived against the 1.1.0 bundle across main
  process, preload, renderer, HTML and CSS.
- Upstream 1.1.0 removed the unguarded `⌘ Enter` review-controls shortcut and
  renders the Software Factory v2 navigation fragment directly inside
  `[data-sidebar-overlay]`, so those two 1.0.0-only renderer anchors are
  retired.

## Factory Desktop 1.0.0

- The pinned upstream moves from 0.208.0 to 1.0.0. The installer digest,
  the bundle chunk names (lifecycle, auth module, renderer and stylesheet)
  and the vendor Electron pin in `versions.json` are those of the inspected
  1.0.0 payload.
- Every patch anchor is re-derived against the new bundle: the visible
  identity, the pacman updater guards, the keyboard application menu, the
  billing focus gate, the Omarchy theme bridge, the settings sidebar mask,
  the application menu, remote-control recovery and desktop computer
  registration all still match their target source exactly once.
- Two anchors needed real fixes rather than renames. The sidebar mask now
  marks the session-list scroll root the wrapper actually renders
  (`EZc`); the sibling root with the same styled base belongs to unrelated
  panels and would have masked them instead. The 1.0.0 renderer also hides
  the separate menu bar through `Bo()` and decides the external-install
  updater policy through `Pa()`, so the guards assert those spellings.
- 1.0.0 already listens to `before-input-event`, but only to forward guest
  webview input. It still has no hidden-menu keyboard affordance, so the
  port keeps its own Alt/F10 handler.

## Factory Desktop 1.0.0, port revision 2

- Revision 1 of the 1.0.0 port could not start its renderer. The preload
  members for the integrated menu named a stale Electron binding (`M`),
  while the 1.0.0 preload declares that module as `v`. Loading the page
  threw `ReferenceError: M is not defined` and the window showed only the
  application's error screen, although the main process, the daemon and
  the computer registration were healthy.
- The cause was a test gap, not a missing anchor: the preload snippet was
  text-asserted but never executed, so a mock supplying the old name made
  it look correct. The suite now loads the real preload's Electron binding
  name from the bundle and runs the menu members against it, which fails
  on any stale alias. The theme bridge members are covered the same way.
- Port revision 2 rebuilds the bundle with the fix. Nothing else changes.

## Factory Desktop 1.0.0, port revision 3

- The appearance contrast slider now reaches 150 instead of stopping at
  100. Upstream computes every surface, border and text token from that
  one number; on Omarchy palettes that sit on pure black or a dark blue
  the ceiling of 100 still leaves the composer box, its borders and the
  surrounding panels as hairlines against the followed background.
- Fills extend linearly past 100: the dark surface token goes from 2.5%
  to 5.5%, the dark border token from 15% to 33% and the dark input
  border from 22% to 48.4%. Text tokens stop at their contrast-100 value
  instead, because the text curve adds a fixed 20 points per 50 contrast
  and running it to 150 would make secondary text identical to primary
  and the disabled label stop reading as disabled.
- Nothing at or below 100 changes, so every existing appearance settings
  keeps its exact rendering. The ceiling is opt-in: a saved contrast of
  150 applies to the followed palette too, and the follow overlay still
  writes no contrast of its own.
- Port revision 3 rebuilds the bundle with the raised ceiling.

## Factory Desktop 1.0.0, port revision 4

- Revision 3 raised the contrast ceiling, but the composer box did not
  get more visible on a glassy window: it got less. The panel is painted
  with `background-color: transparent` and marked only by its border, and
  that border is mixed from the palette background. Over the glass tint
  the pixels behind the panel come from the desktop wallpaper, not from
  the palette background, so the two colours drift apart as contrast
  rises. With a bright wallpaper the measured pane is `#454d56` and the
  inner border token lands at `#495060` — 1.06:1, where a contrast of 50
  gives 1.57:1.
- The composer panel is now marked and filled by the glass layer with the
  palette background at 72%, so the card separates from the pane whatever
  the wallpaper is doing: 1.80:1 against the surrounding pixels, and the
  border token reads as a rim at 1.91:1 against its own fill. The fill is
  scoped to the glass gate, so an opaque window keeps upstream's
  transparent panel, and no surface token is faded.
- Revision 4 ships both the ceiling and the fill. The ceiling still helps
  every opaque surface; the fill is what makes the composer box legible
  on a followed glassy window.

## Factory Desktop 1.0.0, port revision 5

- Revision 4 filled the wrong element. The marker was placed on `nxl`,
  the card the composer draws inside a session, but the new-session view
  stacks its composer out of `V4`, a different styled component with the
  same `1px solid var(--border-1)` edge. On the screen the reporter was
  looking at, nothing carried the marker, so the fill never applied.
- Reading the live DOM through the DevTools protocol is what showed it:
  the panel under the composer is `sc-blfbQO`, which is `V4`. Both
  components now carry the marker, so the one rule fills the panel
  whichever view draws it.
- Revision 5 ships that correction. The contrast ceiling from revision 3
  and the fill from revision 4 are unchanged.

## Factory Desktop 1.0.0, port revision 6

- Revisions 4 and 5 gave the composer panel a translucent fill. That was
  the wrong answer: it changed the look of the box rather than the
  strength of its edge, and the fill read as a solid surface nobody asked
  for. The fill is gone.
- The outline is what the contrast control should sharpen. Inside the
  glass gate the composer panel now draws its edge with the strong border
  token instead of the inner one. Both scale with the same contrast
  curve, but the strong token starts at twice the amount, so on a bright
  wallpaper it reaches 2.85:1 against the pane at a contrast of 150 where
  the inner token only reaches 1.06:1. At 100 it is 1.70:1, so the slider
  genuinely controls how hard the edge reads.
- The panels keep upstream's transparent background in every mode. Only
  the border colour changes, and only inside the glass gate, because an
  opaque window already shows the inner token against the page it was
  mixed from.

## Factory Desktop 1.0.0, port revision 7

- Revision 6 swapped the composer border to the strong token outright,
  which also changed a contrast of 100. That was a regression: 100 is the
  upstream ceiling and a value users had already tuned to, so it must keep
  rendering exactly as it did.
- The composer outline now blends from the inner token towards the strong
  one as the contrast passes 100 — 2% of the way at 101, half at 125, the
  strong token at 150 — and emits no rule at all at or below 100. The
  composer therefore renders byte-identically to upstream across the whole
  range the slider always had, and only the range this port added changes
  how hard the edge reads.
- The blend weight is clamped, so a value outside the slider cannot
  overshoot, and it is expressed as `color-mix` between the two tokens, so
  it follows both palette modes with no extra rule.

## Security and file permissions

- Port revision `0.206.0-17` updates the shipped Electron runtime to
  `42.11.18`. This includes the mitigation for compromised eMudhra
  intermediate certificates in
  [GHSA-jr5w-w6x2-84p9](https://github.com/advisories/GHSA-jr5w-w6x2-84p9).
  The locked build dependencies `undici` and `ip-address` also receive
  their security fixes.
- Profile creation keeps private permissions without imposing the same
  restriction on files the Droid creates in your projects. The launcher
  preserves your inherited file-creation mask.
- Usage records, which can contain session titles, are written with
  owner-only permissions.
- Temporary assembly directories are removed after both successful and
  failed builds. Existing build directories are not deleted.
- CI installs the desktop tools its tests require. The source archive
  tests preserve archived permissions under both standard and restrictive
  file-creation masks.
- The uninstall instructions now restore an explicitly registered
  browser callback before the package removes the rollback helper.

## Port update notifications

- Added a separate File-menu release check and an optional daily check
  against the port's public stable releases, including package revisions.
  The native notice links to release notes and a profile-backup/update
  guide; no update is downloaded or installed automatically.
- Private repositories, missing releases and network failures are reported
  as unavailable on manual checks, never as an up-to-date installation.

## Scope cleanup

- Removed the optional Omarchy service plugin and its duplicated runtime,
  packaging and tests. The standalone usage collector and Desktop theme
  integration remain.

## Upgrading from factory-desktop-arch

The new package replaces the old package but does not migrate its profile.

### The handover, in order

The new callback helper cannot undo a registration made by the old helper:

1. Before removing or replacing the old package, run `factory-callback rollback`.
2. Install the new package: `sudo pacman -U <package-file>`.
3. Browser callbacks are available automatically on a clean install. Use
   `factory-callback register` only to override an existing default.

If you explicitly registered a callback with either package, run
`factory-callback rollback` with that package still installed before
uninstalling it.

## First-install browser sign-in

- The packaged desktop entry now advertises `factory-desktop://` support.
  A clean install can return from browser sign-in without a registration
  command. Existing protocol defaults are not overwritten, and the browser
  still controls its external-app permission prompt.
- Regression tests use real `xdg-mime`, `xdg-open` and the desktop database
  in temporary XDG directories. They cover discovery, delivery of a synthetic
  callback URI, existing defaults and removal, without touching real accounts.

## Deleted-computer recovery

- A re-registration that replaces the local computer id now reaches the
  relay while Remote Control is on. The main process broadcasts the id
  transition after any registration attempt (startup, sign-in, the
  explicit registration request), including a transition from a cleared
  or absent id: the backend's deletion clears the stored id and the
  repair attempt can fail after that, so the next successful attempt
  must still announce what the relay may be serving. The renderer's
  recovery compares the id the relay reports it serves with the current
  local id: a mismatch stops and starts the relay once, so the daemon
  re-reads the new id, while a relay that serves no id, or the current
  one, is left untouched. A disabled or disallowed state never starts
  the relay. An id change that arrives while a recovery run is already
  in flight is retained and re-checked once after that run settles, so
  it is not lost to the ids the run had already captured. The relay
  never restarts in a notification loop: the relay-status notifications
  the daemon broadcasts for the recovery's own stop and start (and for
  a failed start's cleanup, and for every later disconnect) are
  distinguished from external id-change requests and never cancel or
  bypass a failure backoff. A disconnect notification that arrives
  while a run is still comparing ids — including one that lands after
  an in-flight status read already captured connected:true — is
  retained as one pending recheck instead of dropped, so a relay that
  drops right after such a read still recovers; the retention is
  bounded, because a successful restart costs the recheck at most one
  extra status read and a failed run leaves the recheck to the armed
  backoff timer. What the status reports right after the
  restart decides the outcome: a relay that is still down, or one that
  is still serving another id, is a failure that retries on the bounded
  1s-to-60s schedule, so a restart whose id never becomes current
  cannot repeat immediately. A retained id change that outlives a
  failed run is served by the armed backoff timer, not by cancelling
  it.
- Explicit Remote Control enable now waits for upstream registration
  verification/repair, including a locally stored ID deleted in the
  backend. Failure before registration completes leaves the preference
  unchanged and never starts the relay.
- Droid Computers offers a registration action when the local computer
  is absent from the loaded account list. Opening the page does not
  force repair of a stale registration. The explicit action refreshes
  the local ID and computer list without enabling remote access.
- The preload forwards the explicit registration option; ordinary
  local-ID reads keep their existing fast path and the shared driver
  still serializes registration attempts.
- The bundled daemon (the same `droid` the Windows build ships in
  `resources/bin`) answers its first relay start from a host identity
  captured when it started. The Desktop starts the daemon before it
  registers the computer, so after a first sign-in or a re-registration
  that first start reported "No computer registered" even though the
  registration was already on disk, and the toast appeared while the
  automatic recovery connected the relay a moment later. Manual enable
  and recovery now retry that exact reply once; any other error, or a
  second identical reply, still surfaces unchanged.

## Packaging

- The recipe no longer builds from a checkout. It declares one source,
  the port's own source archive, with its pinned SHA-256, and the build,
  check and package steps run inside the extracted sources. The same
  recipe and the same archive serve the GitHub clone and the AUR, so
  both workflows ship the same bytes; the release asset does not exist
  yet, and the repository is still private.
- The archive is deterministic: sorted paths, zeroed timestamps, numeric
  root ownership, fixed modes and a gzip stream without a timestamp. The
  same tree produces the same bytes on every machine, so the pinned
  digest is a checksum of the sources and not of one directory.
- The archive is built from a checked-in source inventory
  (`packaging/source-inventory.json`), not from a directory walk and not
  from a git index. The default mode therefore works in a clone, in a
  source ZIP, in a release download and in an AUR checkout alike, and it
  needs no git at all. The maintainer's mode refreshes the inventory from
  the tracked files of the checkout.
- A source file the inventory does not name and a source file the tree
  does not hold are both refused, and so is any path that traverses, that
  is absolute, that is a link or a special file, or that carries a
  payload, a credential or personal material. Every source tree has to
  be a real directory as well, and so has every directory on the way to
  a source file. The recipe files are not part of the archive, because a
  checksum inside the recipe cannot cover the recipe.
- A personal artifact is never a source: a log, a dump, a core file,
  profiler output and generated bytecode are ignored in a working tree,
  and a source may not name one of them. The bytes of the archive are
  decided by the inventory alone: the packing step is given no override
  from the environment, not an option of tar or gzip, not a shell startup
  file and not a function an outer shell exported.
- The maintainer's mode is a transaction. A failing update (a missing or
  a broken makepkg, a source that changed under it, a read-only recipe
  or metadata file) restores the inventory, the recipe and the metadata
  exactly as they were, removes the archive that was still pending and
  leaves the published archive alone, so the recipe and the metadata can
  never disagree about the digest they pin. Every file is restored even
  when one of them cannot be written, and the pending archive is removed
  in any case.
- The archive is built without git: the default mode reads the inventory
  and nothing else, and the maintainer's mode refuses the update when
  there is no checkout to read. The test suite runs with every tool of
  the system except git, with no skipped test.
- `.SRCINFO` is checked in and is written by makepkg itself. The
  maintainer's mode regenerates the pinned checksum and the metadata
  together; the default mode reports a mismatch and never rewrites the
  recipe on someone's machine.
- `pkgrel` moved from 13 to 14 for this packaging change alone. The
  Desktop, Electron and Droid pins are unchanged.

## 0.206.0 support

- The recipe targets Factory Desktop 0.206.0, Electron 42.11.15 and the
  official Linux Droid CLI 0.249.0. The CLI pin was moved forward from
  0.248.0 to 0.249.0, the latest public npm release of
  `@factory/cli-linux-x64`. The 0.206.0 payload declares no CLI version
  requirement, so the pin is not derived from the desktop release; it is
  kept on the current upstream CLI so the port does not deliberately ship
  a release behind. The pin is exact in `versions.json`, the package is
  installed from the public registry with the published integrity hash,
  and the build still fails closed when the binary reports a different
  version than the pin.
- The payload renames its release-specific files (the renderer asset and
  the main-process lifecycle chunk), so every patch anchor was
  re-derived against the new bytes. The anchor self-check still proves
  that each anchor matches exactly once, and the patches still fail
  closed when an anchor is missing, duplicated or ambiguous.
- The brand geometry is unchanged: the official mark carries the same
  path, occurrence count and digest, so the generated icons are identical.

## 0.205.0 support

- The recipe targets Factory Desktop 0.205.0, Electron 42.11.15 and the
  official Linux Droid CLI 0.248.0.
- The upstream Linux branches of the pinned release are used as they are:
  the non-darwin title bar, the inline application menu API, the
  menu-bar hiding and the zoom alignment no longer need a rewrite, so
  the old compatibility patches for those paths were retired.
- The native module `keytar` 7.9.0 is rebuilt against the pinned Linux
  Electron; the Windows prebuilt sidecar is discarded and never shipped.

## Desktop integration

- Glassy coverage across the Settings, Analytics, Wiki, Academy and
  Software Factory navigation, with continuous sidebar content masks.
- The application menu is generated in the renderer and follows the
  Glassy tint when it is active; the duplicate native menu row stays
  hidden.
- The local relay connection recovers after a delayed registration or a
  transient failure, keeps the upstream connect budget, backs retries off
  to at most once per minute and never enables a disabled preference.
- The Omarchy theme follow was extended to the Glassy window tint, and
  the follow control was placed with the theme editor.
- The desktop computer registration runs again after the first sign-in,
  so the local PC is registered with the account without a restart and
  appears as **This Computer** in Settings → Droid Computers. Upstream
  only attempts the registration at startup, before a fresh profile can
  hold an auth token, and never retries; the upstream function itself is
  reused, with the credentials it already read passed to it, and the
  remote-access preference, the relay and the organization policy are
  left alone. A sign-in that completes while an earlier registration is
  still running gets its own attempt with its own credentials, so
  switching accounts during a registration never leaves the new account
  unregistered.

## Usage accounting

- The local accounting was rebuilt around an observed-growth ledger: the
  baseline is the per-counter high-water envelope, the day rows are
  calendar days, the per-model amounts live outside the day buckets so
  the day-chart retention cannot erase them, and the record carries the
  local day its counters belong to.
- Sessions are deduplicated by id and only each session's own token
  usage counts, so child sessions cannot double count.
- The accounting stays device-local. The ledger is keyed by a hashed
  session key, and the sessions seen in more than one local profile keep
  one coherent dominating snapshot. The records of two devices are never
  merged here: the component that would do that is a separate,
  user-local panel and is not part of this repository.
- The account session inventory was added and is explicitly marked
  incomplete; account-global history is not available for personal plans
  and is never fabricated.

## Callback registration

- The registration journals the original associations before any
  mutation, updates desktop-specific override files that already decide
  the scheme, detects third-party changes made during the registration,
  restores all owned changes when verification fails, and refuses
  symbolic links or unexpected pre-existing callback files.
- A file that another action removed after the registration stays
  removed: the rollback restores what survived and never recreates it.

## Packaging

- The recipe installs the port's own `LICENSE` next to the `NOTICE`, and
  declares `MIT` plus `LicenseRef-Proprietary` for the mixed payload.

## Rename (2026-10-24)

- The port was renamed from `factory-desktop-arch` to **Factory Droid
  Desktop**, with the technical slug `factory-droid-desktop` for the
  package, the command and the installed paths. The Arch package, the
  command `/usr/bin/factory-droid-desktop`, the bundle under
  `/opt/factory-droid-desktop`, the desktop entry
  `factory-droid-desktop.desktop`, the generated icons, the license and
  documentation directories, and the assembled bundle under `dist/` all
  follow the new name.
- The recipe declares the previous package name as `conflicts`, `replaces`
  and `provides`: both packages own `/usr/bin/factory-usage` and
  `/usr/bin/factory-callback`, so the handover must leave a single owner.
  No state was migrated: the old data directories stay where they are, and
  the CLI's own profile in `~/.factory/` is untouched. The opt-in
  `factory-desktop://` registration is user-local and is not migrated
  either: the new helper reads only its own journal directory, so the old
  registration has to be rolled back with the old helper *before* the old
  package is replaced. The upgrade guide documents that order.
- The shipped application now carries the port's own visible name. The
  official manifest's `productName` is rewritten (that field only, and
  after the pristine snapshot was taken), and the main process sets the
  same name before the first window exists. The upstream product name, the
  `factory-desktop://` scheme, the vendor's mark and the internal Electron
  binary keep their own names: they are contracts of the payload, not of
  the port.
- The independent commands `factory-usage` and `factory-callback` and the
  vendor's CLI storage were left alone.
- The nominal identity of the port has its own regression test: the
  package name, the desktop entry, the installed paths, the launcher data
  directory, the collector and callback paths, and the visible application
  name are asserted together, and the old slug may not survive in the
  shipped tree.

## Public preparation (2026-10-24)

- The repository was separated into the port and its optional Omarchy
  service. The personal panel, its staged patch and its private
  validation artifacts stay local and are not published.
- The Factory mark is no longer committed. The icons are generated during
  the build from the checksum-pinned official renderer, and the geometry
  is accepted only when its digest and occurrence count match
  `versions.json`.
- The test suite no longer depends on a private vendor checkout: the
  build copies the untouched official files the tests need into an
  ignored snapshot directory before patching.
- The documentation was reorganised into `docs/`, the README was
  rewritten for a public audience, and a minimal CI was added for the
  offline suite.
