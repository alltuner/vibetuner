# Changelog

## [14.1.3](https://github.com/alltuner/vibetuner/compare/v14.1.2...v14.1.3) (2026-12-29)


### Miscellaneous Chores

* let Renovate open only security updates ([#2278](https://github.com/alltuner/vibetuner/issues/2278)) ([@davidpoblador](https://github.com/davidpoblador)) ([d813dbe](https://github.com/alltuner/vibetuner/commit/d813dbea941238756d40a3c8da67fdefef69d135))


### Documentation Updates

* mark vibetuner as archived, with 14.1.2 as the last version ([#2281](https://github.com/alltuner/vibetuner/issues/2281)) ([@davidpoblador](https://github.com/davidpoblador)) ([88fdbac](https://github.com/alltuner/vibetuner/commit/88fdbace229aa876ba727ef1a02965575fbfd630))

## [14.1.2](https://github.com/alltuner/vibetuner/compare/v14.1.1...v14.1.2) (2026-12-28)


### Bug Fixes

* **deps:** require semver 3.1.3 and lock dnspython 2.9.2 and opentelemetry-api 1.45.2 for open security advisories ([#2276](https://github.com/alltuner/vibetuner/issues/2276)) ([@davidpoblador](https://github.com/davidpoblador)) ([c9297b6](https://github.com/alltuner/vibetuner/commit/c9297b6559e21911ca02e769cb0db025c9353bf5))


### Documentation Updates

* mark vibetuner as deprecated, with 14.1.2 as the last planned release ([#2277](https://github.com/alltuner/vibetuner/issues/2277)) ([@davidpoblador](https://github.com/davidpoblador)) ([fa0e3bb](https://github.com/alltuner/vibetuner/commit/fa0e3bbb76c3134d88956f7bf12547ca72a9f013))


### CI/CD Changes

* build the docs with just site and deploy with Wrangler ([#2268](https://github.com/alltuner/vibetuner/issues/2268)) ([@davidpoblador](https://github.com/davidpoblador)) ([a671034](https://github.com/alltuner/vibetuner/commit/a671034dff270c89ae1a5c8ef2ad3e52b7954320))
* deploy the site with cf instead of wrangler ([#2274](https://github.com/alltuner/vibetuner/issues/2274)) ([@davidpoblador](https://github.com/davidpoblador)) ([85c0fe2](https://github.com/alltuner/vibetuner/commit/85c0fe24ad8fd0733d749e3067c031de019c46e3))

## [14.1.1](https://github.com/alltuner/vibetuner/compare/v14.1.0...v14.1.1) (2026-10-25)


### Bug Fixes

* **tasks:** load streaq's Lua library under versioned names ([#2257](https://github.com/alltuner/vibetuner/issues/2257)) ([6f477ac](https://github.com/alltuner/vibetuner/commit/6f477ac074bae582f0ddb5ecbb53f8949da3e90e))


### Documentation Updates

* link the sponsor page by its trailing-slash URL ([#2252](https://github.com/alltuner/vibetuner/issues/2252)) ([6fe2dd1](https://github.com/alltuner/vibetuner/commit/6fe2dd159144153cb4c55f32a9860a425d8dca52))

## [14.1.0](https://github.com/alltuner/vibetuner/compare/v14.0.1...v14.1.0) (2026-10-20)


### Features

* **template:** optional fnox-encrypted production secrets ([#2114](https://github.com/alltuner/vibetuner/issues/2114)) ([a2de64a](https://github.com/alltuner/vibetuner/commit/a2de64a5bd497073feb33d7b4fd94e167803bad6))


### Documentation Updates

* correct how to repair a dropped changelog entry ([#2249](https://github.com/alltuner/vibetuner/issues/2249)) ([18afcc3](https://github.com/alltuner/vibetuner/commit/18afcc36c0a6530012ab064b9818fcd84a3b479f))

### CI/CD Changes

* rebuild the released tag when republishing ([#2250](https://github.com/alltuner/vibetuner/issues/2250)) ([c5ef9f1](https://github.com/alltuner/vibetuner/commit/c5ef9f1f5a560436fbfb1ef7824aef705eaa84f9))

## [14.0.1](https://github.com/alltuner/vibetuner/compare/v14.0.0...v14.0.1) (2026-10-20)


### Bug Fixes

* **cli:** distinguish a missing models module from a broken one ([#2246](https://github.com/alltuner/vibetuner/issues/2246)) ([009b144](https://github.com/alltuner/vibetuner/commit/009b144b68638febbc10a324a2f40de6dcebc346)), closes [#2233](https://github.com/alltuner/vibetuner/issues/2233)


### Miscellaneous Chores

* **deps:** lock file maintenance ([#2231](https://github.com/alltuner/vibetuner/issues/2231)) ([659b491](https://github.com/alltuner/vibetuner/commit/659b491833eb813f51963f402a7e276b492aafb2))
* **deps:** update all non-major dependencies ([#2229](https://github.com/alltuner/vibetuner/issues/2229)) ([2ef0462](https://github.com/alltuner/vibetuner/commit/2ef046204b3c17d257a2ca603209747cc758dd6c))


### CI/CD Changes

* make Python interpreter bumps need explicit approval ([#2242](https://github.com/alltuner/vibetuner/issues/2242)) ([7f996e4](https://github.com/alltuner/vibetuner/commit/7f996e45a3d52090c354c078a752598c82590340))
* fail the release when a changelog entry goes missing ([#2247](https://github.com/alltuner/vibetuner/issues/2247)) ([6dee616](https://github.com/alltuner/vibetuner/commit/6dee6168f34654de283611a22334132571dadc0d))
* pin vibetuner-py's interpreter so a fresh checkout matches CI ([#2245](https://github.com/alltuner/vibetuner/issues/2245)) ([8a49038](https://github.com/alltuner/vibetuner/commit/8a4903808e4a03b6f353e966031d736060f577b4))

## [14.0.0](https://github.com/alltuner/vibetuner/compare/v13.0.1...v14.0.0) (2026-10-20)


### ⚠ BREAKING CHANGES

* **deps:** take starlette 1.x by vendoring the hot reload ([#2239](https://github.com/alltuner/vibetuner/issues/2239))

### Bug Fixes

* **deps:** take starlette 1.x by vendoring the hot reload ([#2239](https://github.com/alltuner/vibetuner/issues/2239)) ([2768436](https://github.com/alltuner/vibetuner/commit/2768436c19c3a239deb9f6a5e635497998eb53b6))
* wait out a Redis LOADING reply in the streaq worker ([#2238](https://github.com/alltuner/vibetuner/issues/2238)) ([ca531da](https://github.com/alltuner/vibetuner/commit/ca531da790427a770a4f248e79e533661fd8a7e1))

## [13.0.1](https://github.com/alltuner/vibetuner/compare/v13.0.0...v13.0.1) (2026-10-20)


### Bug Fixes

* **tasks:** detect a streaq Lua library replaced by another project ([#2234](https://github.com/alltuner/vibetuner/issues/2234)) ([c7fe45d](https://github.com/alltuner/vibetuner/commit/c7fe45d9d23fd5ae386e51662174fd16e6782f85))


### CI/CD Changes

* attach the docs site to the release that was just created ([#2236](https://github.com/alltuner/vibetuner/issues/2236)) ([d5f3ac2](https://github.com/alltuner/vibetuner/commit/d5f3ac2c5d78d859ab97d6e7ad737b88f48382ba))

## [13.0.0](https://github.com/alltuner/vibetuner/compare/v12.0.0...v13.0.0) (2026-10-13)


### ⚠ BREAKING CHANGES

* **mongo:** datetimes loaded from MongoDB are now timezone-aware UTC instead of naive. Existing app code that compares loaded datetimes with naive datetimes (`datetime.utcnow()`, bare `datetime.now()`, naive literals) using `<`, `>`, `<=`, `>=` or subtraction will raise `TypeError`; `==` / `!=` against naive values won't raise but will never match. Use `vibetuner.time.now()` or `datetime.now(UTC)`. Workarounds that reattached UTC to loaded values can be removed. No data migration is needed.

### Features

* **sitemap:** emit hreflang alternates in the default sitemap ([#2221](https://github.com/alltuner/vibetuner/issues/2221)) ([021a96a](https://github.com/alltuner/vibetuner/commit/021a96a5c42e6a92ff1eacf129a4f71d4cb23b6f)), closes [#2218](https://github.com/alltuner/vibetuner/issues/2218)
* **sitemap:** let app routes override core meta routes ([#2195](https://github.com/alltuner/vibetuner/issues/2195)) ([58dd0b4](https://github.com/alltuner/vibetuner/commit/58dd0b441530b1d8f269349ba6daab6d57be446a)), closes [#2184](https://github.com/alltuner/vibetuner/issues/2184)
* **site:** publish through the fleet's registry instead of GitHub Pages ([#2156](https://github.com/alltuner/vibetuner/issues/2156)) ([d3e43d8](https://github.com/alltuner/vibetuner/commit/d3e43d8e84f2173d86f7b7f94b29778ffc9585fd))


### Bug Fixes

* **app-config:** accept read-only Sequence/Mapping in VibetunerApp ([#2197](https://github.com/alltuner/vibetuner/issues/2197)) ([790d501](https://github.com/alltuner/vibetuner/commit/790d501541daa16b94f0f1c3a3003cbbe7563f5e)), closes [#2151](https://github.com/alltuner/vibetuner/issues/2151) [#2152](https://github.com/alltuner/vibetuner/issues/2152)
* **cache:** cache streamed responses and run the handler only once on errors ([#2196](https://github.com/alltuner/vibetuner/issues/2196)) ([7176546](https://github.com/alltuner/vibetuner/commit/7176546896005e852c2cee100254bccc90b291b1)), closes [#2185](https://github.com/alltuner/vibetuner/issues/2185) [#2186](https://github.com/alltuner/vibetuner/issues/2186)
* **deps:** require streaq 7.2 so coredis 6.9 can't crash the worker ([#2199](https://github.com/alltuner/vibetuner/issues/2199)) ([8218e70](https://github.com/alltuner/vibetuner/commit/8218e701ea0341c2674a5041e13e2520023afb25)), closes [#2191](https://github.com/alltuner/vibetuner/issues/2191)
* **deps:** update all non-major dependencies ([#2203](https://github.com/alltuner/vibetuner/issues/2203)) ([718d52c](https://github.com/alltuner/vibetuner/commit/718d52cfee9a192f155b32d922f63b546ca399e6))
* **mongo:** load MongoDB datetimes as timezone-aware UTC ([#2200](https://github.com/alltuner/vibetuner/issues/2200)) ([02f574e](https://github.com/alltuner/vibetuner/commit/02f574e5bf7122e4acb36d2ded829f0e48e6791d))
* **redis:** reset the shared client on redis-py connection errors and resolve it per publish in SSE ([#2223](https://github.com/alltuner/vibetuner/issues/2223)) ([d46851d](https://github.com/alltuner/vibetuner/commit/d46851d09f01a42a8627a89c8edf9cb38a9e8438)), closes [#2214](https://github.com/alltuner/vibetuner/issues/2214) [#2215](https://github.com/alltuner/vibetuner/issues/2215)
* **rendering:** request-first TemplateResponse and top-level imports in block renders ([#2198](https://github.com/alltuner/vibetuner/issues/2198)) ([1975bac](https://github.com/alltuner/vibetuner/commit/1975bac1c42af41583487a8804797ef64cb83965)), closes [#2188](https://github.com/alltuner/vibetuner/issues/2188) [#2189](https://github.com/alltuner/vibetuner/issues/2189)
* **tasks:** remove orphaned streaq redis_health_check cron on worker start ([#2212](https://github.com/alltuner/vibetuner/issues/2212)) ([68d2f5e](https://github.com/alltuner/vibetuner/commit/68d2f5e63128a1debcc68e651295a985c807bb21)), closes [#2155](https://github.com/alltuner/vibetuner/issues/2155)
* **template:** lint Jinja with the locked djlint in pre-commit ([#2222](https://github.com/alltuner/vibetuner/issues/2222)) ([dab3d01](https://github.com/alltuner/vibetuner/commit/dab3d0161c38330ac9bbeeaaf5b1c1064b771c37))
* **template:** scan config.js for Tailwind classes and extract _-prefixed template dirs ([#2201](https://github.com/alltuner/vibetuner/issues/2201)) ([0f403be](https://github.com/alltuner/vibetuner/commit/0f403bec79ef96e156f58cb47697802287a03e78)), closes [#2171](https://github.com/alltuner/vibetuner/issues/2171) [#2166](https://github.com/alltuner/vibetuner/issues/2166)
* **template:** stop dumping env, deploy :latest, give worker healthcheck a real timeout ([#2194](https://github.com/alltuner/vibetuner/issues/2194)) ([475c329](https://github.com/alltuner/vibetuner/commit/475c3291cf845ae4202e62de9edcc05ac69c85f2)), closes [#2190](https://github.com/alltuner/vibetuner/issues/2190) [#2172](https://github.com/alltuner/vibetuner/issues/2172) [#2153](https://github.com/alltuner/vibetuner/issues/2153)
* **testing:** keep vibetuner_db and the shared Redis client off closed event loops ([#2202](https://github.com/alltuner/vibetuner/issues/2202)) ([76901eb](https://github.com/alltuner/vibetuner/commit/76901eb001ee97b695e792a45f802594e5e38534)), closes [#2187](https://github.com/alltuner/vibetuner/issues/2187) [#2192](https://github.com/alltuner/vibetuner/issues/2192)
* **worker-health:** look worker health keys up by id instead of scanning Redis ([#2211](https://github.com/alltuner/vibetuner/issues/2211)) ([3ac652d](https://github.com/alltuner/vibetuner/commit/3ac652d16c46c8532737deea75bb55f67389c04c)), closes [#2209](https://github.com/alltuner/vibetuner/issues/2209)


### Miscellaneous Chores

* **deps:** bump asyncer from 0.0.17 to 0.0.18 ([#2084](https://github.com/alltuner/vibetuner/issues/2084)) ([6088c71](https://github.com/alltuner/vibetuner/commit/6088c7109263d3deb0ca9cf2e3ec043e2d7ab290))
* **deps:** bump asyncer from 0.0.17 to 0.0.18 in /vibetuner-py ([#2083](https://github.com/alltuner/vibetuner/issues/2083)) ([7365ba7](https://github.com/alltuner/vibetuner/commit/7365ba743e5549e004395ce907b10a31a6ebd203))
* **deps:** bump click from 8.4.1 to 8.4.2 ([#2090](https://github.com/alltuner/vibetuner/issues/2090)) ([848f5c0](https://github.com/alltuner/vibetuner/commit/848f5c0c46ffcae5b3ca6ab1c2ffb8d56412daf3))
* **deps:** bump cloudflare from 5.2.0 to 5.4.0 in /vibetuner-py ([#2089](https://github.com/alltuner/vibetuner/issues/2089)) ([b8f7516](https://github.com/alltuner/vibetuner/commit/b8f7516591a28dee0bdd021f637f580b7c5b086a))
* **deps:** bump copier from 9.15.1 to 9.16.0 ([#2088](https://github.com/alltuner/vibetuner/issues/2088)) ([09c41d6](https://github.com/alltuner/vibetuner/commit/09c41d69e27d38a1972e3f2932c1fdf7007c210d))
* **deps:** bump djlint from 1.39.2 to 1.39.4 in /vibetuner-py ([#2082](https://github.com/alltuner/vibetuner/issues/2082)) ([2798663](https://github.com/alltuner/vibetuner/commit/27986634239b37de7401e7f0c3d6a84bab3fdc15))
* **deps:** bump gitpython from 3.1.50 to 3.1.54 ([#2110](https://github.com/alltuner/vibetuner/issues/2110)) ([7aa3180](https://github.com/alltuner/vibetuner/commit/7aa3180351e16321cf014a9f4f0a7f211a4eff5b))
* **deps:** bump gitpython from 3.1.50 to 3.1.54 in /vibetuner-py ([#2109](https://github.com/alltuner/vibetuner/issues/2109)) ([11dce6d](https://github.com/alltuner/vibetuner/commit/11dce6d367f87bcb786f417aac25a64cc42116c5))
* **deps:** bump ruff to 0.16 and keep scaffolded pre-commit in sync ([#2208](https://github.com/alltuner/vibetuner/issues/2208)) ([eff52c7](https://github.com/alltuner/vibetuner/commit/eff52c75927fa13252e5bc423cd8a44d8525431f))
* **deps:** bump ruff to 0.17 and ty to 0.0.86 ([#2224](https://github.com/alltuner/vibetuner/issues/2224)) ([a368b43](https://github.com/alltuner/vibetuner/commit/a368b43a8d11cda2151be5d85dc36afb8196ddf4)), closes [#2216](https://github.com/alltuner/vibetuner/issues/2216) [#2217](https://github.com/alltuner/vibetuner/issues/2217)
* **deps:** bump rumdl from 0.2.9 to 0.2.25 ([#2091](https://github.com/alltuner/vibetuner/issues/2091)) ([8e537e7](https://github.com/alltuner/vibetuner/commit/8e537e76bd32cff682e75b5adff043f6e2a45558))
* **deps:** bump slowapi from 0.1.9 to 0.1.10 in /vibetuner-py ([#2087](https://github.com/alltuner/vibetuner/issues/2087)) ([60b2b27](https://github.com/alltuner/vibetuner/commit/60b2b27c4e28b0be96d3e0219bb0d7115cd14928))
* **deps:** bump typer from 0.26.7 to 0.26.8 in /vibetuner-py ([#2085](https://github.com/alltuner/vibetuner/issues/2085)) ([66c6246](https://github.com/alltuner/vibetuner/commit/66c6246092a47faa22544288c3e8d95444912073))
* **deps:** refresh lockfiles ([#2210](https://github.com/alltuner/vibetuner/issues/2210)) ([a6466ae](https://github.com/alltuner/vibetuner/commit/a6466aed374a12d597515efcd288687bf43b8307))
* **deps:** sync vibetuner-py lockfile with pyproject constraints ([#2115](https://github.com/alltuner/vibetuner/issues/2115)) ([23d0fa6](https://github.com/alltuner/vibetuner/commit/23d0fa680bfa7a1777de6b6d6814508977ca4385))
* **deps:** update actions/setup-node action to v7 ([#2100](https://github.com/alltuner/vibetuner/issues/2100)) ([f8893d1](https://github.com/alltuner/vibetuner/commit/f8893d1c7302ade41adbda20ce04ec3c74e7d55d))
* **deps:** update actions/setup-python action to v7 ([#2104](https://github.com/alltuner/vibetuner/issues/2104)) ([70b353f](https://github.com/alltuner/vibetuner/commit/70b353ffeba076137077e784b3e4063348547b3c))
* **deps:** update anthropics/claude-code-action action to v1.0.183 ([#2093](https://github.com/alltuner/vibetuner/issues/2093)) ([9cc7551](https://github.com/alltuner/vibetuner/commit/9cc7551591a6f6a6a2b4cf4d99f49f9932630405))
* **deps:** update astral-sh/setup-uv action to v10 ([#2145](https://github.com/alltuner/vibetuner/issues/2145)) ([717a015](https://github.com/alltuner/vibetuner/commit/717a0156d487b1e94825dee67c854cfee5c26a9d))
* **deps:** update astral-sh/setup-uv action to v9 ([#2105](https://github.com/alltuner/vibetuner/issues/2105)) ([f2db067](https://github.com/alltuner/vibetuner/commit/f2db067ccb662b3d0e15f2c4e9d8060f1698d8fe))
* **deps:** update granian[pname] requirement from &gt;=2.7.5 to &gt;=2.7.9 ([#2086](https://github.com/alltuner/vibetuner/issues/2086)) ([18ae2cf](https://github.com/alltuner/vibetuner/commit/18ae2cf30996519285361f7f48f25115955c3b57))
* **deps:** update mongo docker tag to v8.3.7 ([#2111](https://github.com/alltuner/vibetuner/issues/2111)) ([af180db](https://github.com/alltuner/vibetuner/commit/af180db45cff4ce7a64a3d4ee1aaeef0070d323b))
* drop the GitHub Pages jobs from the release workflow ([#2157](https://github.com/alltuner/vibetuner/issues/2157)) ([5d55864](https://github.com/alltuner/vibetuner/commit/5d55864e8bc3a3709a62dc9368c35d130f3a6c49))
* fix shellcheck in release workflow and stale docs ([#2225](https://github.com/alltuner/vibetuner/issues/2225)) ([9f2cc91](https://github.com/alltuner/vibetuner/commit/9f2cc91c551ea2cbdc2c70bee6291d7b7adb6ee7))


### Documentation Updates

* remove the After Login Hook section, which documents a nonexistent API ([#2227](https://github.com/alltuner/vibetuner/issues/2227)) ([f31ecf1](https://github.com/alltuner/vibetuner/commit/f31ecf12194950037e4fbe05f811ad20a238582c))
* short note in `vibetuner-docs/docs/upgrading.md`. ([68d2f5e](https://github.com/alltuner/vibetuner/commit/68d2f5e63128a1debcc68e651295a985c807bb21))
* the docs site publishes from a release asset, not GitHub Pages ([#2158](https://github.com/alltuner/vibetuner/issues/2158)) ([a9dc7e8](https://github.com/alltuner/vibetuner/commit/a9dc7e813d3386ced60b81c53b327655c45bd81b))


### CI/CD Changes

* consolidate dependency updates on Renovate ([#2193](https://github.com/alltuner/vibetuner/issues/2193)) ([55165d8](https://github.com/alltuner/vibetuner/commit/55165d8523d76524666a91255c30eeeed4617196))
* run integration tests against real Mongo and Redis ([#2220](https://github.com/alltuner/vibetuner/issues/2220)) ([53efd41](https://github.com/alltuner/vibetuner/commit/53efd41fc27393cb2022c2dde49d6a40b7cb3121)), closes [#2213](https://github.com/alltuner/vibetuner/issues/2213)


### Styling Changes

* ruff-format the tune.py example in vibetuner-py/AGENTS.md ([#2226](https://github.com/alltuner/vibetuner/issues/2226)) ([924f83c](https://github.com/alltuner/vibetuner/commit/924f83c3b7f1e6f871955417532d01ca3145b5c2))

## [12.0.0](https://github.com/alltuner/vibetuner/compare/v11.1.0...v12.0.0) (2026-06-30)


### ⚠ BREAKING CHANGES

* **htmx:** htmx 4 server-side support — own request detection, drop dead response helpers ([#2073](https://github.com/alltuner/vibetuner/issues/2073))
* **security:** Apps running with environment=prod now refuse to start if SESSION_KEY is still a known placeholder (old `ct-!secret-must-change-me` or new `CHANGE_ME_RUN_vibetuner_crypto_generate`). Set a unique SESSION_KEY (`vibetuner crypto generate-key`) before deploying. Auth endpoints (magic-link send, OAuth init) are now rate-limited to 5/minute per IP by default; tune via RATE_LIMIT_AUTH_LIMITS. See the v11->v12 upgrade guide ([#2034](https://github.com/alltuner/vibetuner/issues/2034)).

### Features

* **api:** export sse_endpoint, broadcast, create_crud_routes, require_htmx from the top-level package ([#2021](https://github.com/alltuner/vibetuner/issues/2021)) ([f8a1511](https://github.com/alltuner/vibetuner/commit/f8a1511f634294354ebf0268ddc48e5bcbeb77cc))
* **htmx:** htmx 4 server-side support — own request detection, drop dead response helpers ([#2073](https://github.com/alltuner/vibetuner/issues/2073)) ([e7812da](https://github.com/alltuner/vibetuner/commit/e7812da0a72abc24c480f21c17b70ae35d3bc4d8))
* ship a safe .worktreeinclude for worktree-based dev ([#2064](https://github.com/alltuner/vibetuner/issues/2064)) ([622000b](https://github.com/alltuner/vibetuner/commit/622000beaeed4112e3b557fa4262cfd4867181b4))
* targeted cache invalidation for vary'd keys and O(variants) pattern invalidation ([#2009](https://github.com/alltuner/vibetuner/issues/2009)) ([5d7a813](https://github.com/alltuner/vibetuner/commit/5d7a81380d58cbf060bb329bc403162c7b6400be))


### Bug Fixes

* **cli:** preserve scaffold error tracebacks and surface template-task execution ([#2068](https://github.com/alltuner/vibetuner/issues/2068)) ([bf567a7](https://github.com/alltuner/vibetuner/commit/bf567a78d4dc41549ab9b81485ece32625cd1e2d))
* **deps:** update dependency htmx.org to v4.0.0-beta5 ([#2062](https://github.com/alltuner/vibetuner/issues/2062)) ([fd2d43c](https://github.com/alltuner/vibetuner/commit/fd2d43c86eeb841155fc13f8f1f9eb19152403a5))
* **docker:** run runtime image as non-root and add a HEALTHCHECK ([#2019](https://github.com/alltuner/vibetuner/issues/2019)) ([7a39121](https://github.com/alltuner/vibetuner/commit/7a391215c30cb9eb8072fff6f3f2f72812073a2c))
* **docker:** run scaffolded template image as non-root with a HEALTHCHECK ([#2067](https://github.com/alltuner/vibetuner/issues/2067)) ([9602507](https://github.com/alltuner/vibetuner/commit/96025077af338883b4811547728ca3ddd64c12d8))
* **htmx:** don't swap 4xx/5xx error bodies into fragment targets ([#2079](https://github.com/alltuner/vibetuner/issues/2079)) ([d68c70b](https://github.com/alltuner/vibetuner/commit/d68c70be646e26cd3032d4725f3970ab3ccc41ad))
* **release:** track scaffolded @alltuner/vibetuner pin in release-please extra-files ([#2071](https://github.com/alltuner/vibetuner/issues/2071)) ([ee48d32](https://github.com/alltuner/vibetuner/commit/ee48d3206e6495a65ef08d364848989a6af74c84))
* render future datetimes as "in N &lt;unit&gt;" in timeago filter ([#2008](https://github.com/alltuner/vibetuner/issues/2008)) ([593ad53](https://github.com/alltuner/vibetuner/commit/593ad535ea647e9fe7f555987fbec3ea811cf339))
* **rendering:** log and narrow exception handling in date/timeago filters ([#2074](https://github.com/alltuner/vibetuner/issues/2074)) ([b20237e](https://github.com/alltuner/vibetuner/commit/b20237ee895df5c39cd73f0f1b84da02f17a4e54))
* scope dprint yaml linting to non-gitignored project files ([#2007](https://github.com/alltuner/vibetuner/issues/2007)) ([1cbb86c](https://github.com/alltuner/vibetuner/commit/1cbb86c74f80c12773f463aada1bb7dac75eb809))
* **security:** allow enabled OAuth providers' avatar hosts in default CSP img-src ([#2072](https://github.com/alltuner/vibetuner/issues/2072)) ([4c0adec](https://github.com/alltuner/vibetuner/commit/4c0adec8840a80df828cd3092f29c1c32d1f0ba1))
* **security:** validate post-auth redirects, fail closed on default session key, rate-limit auth endpoints ([#2020](https://github.com/alltuner/vibetuner/issues/2020)) ([9f9b80c](https://github.com/alltuner/vibetuner/commit/9f9b80c16787a73b516aea73114372dabd1e3929))
* **sse:** log and back off when the Redis listener loses its connection ([#2069](https://github.com/alltuner/vibetuner/issues/2069)) ([d6a07f7](https://github.com/alltuner/vibetuner/commit/d6a07f7f4144718deee555ba11177f341dc92eaa))
* **worker:** derive stream_timeout/max_idle_time from idle_timeout to prevent premature connection closure ([#2070](https://github.com/alltuner/vibetuner/issues/2070)) ([4b4010d](https://github.com/alltuner/vibetuner/commit/4b4010d73060f863d1916a1689b6ee21fdd6ab82))


### Miscellaneous Chores

* **deps:** bump @alltuner/vibetuner from 10.22.4 to 11.1.0 in /vibetuner-template ([#2039](https://github.com/alltuner/vibetuner/issues/2039)) ([069d35f](https://github.com/alltuner/vibetuner/commit/069d35f19a9d26efb6597f1d362e40967850a988))
* **deps:** bump aiohttp from 3.14.0 to 3.14.1 ([#2053](https://github.com/alltuner/vibetuner/issues/2053)) ([217255b](https://github.com/alltuner/vibetuner/commit/217255b0227b0bd22b09731d403f7c5c130954d0))
* **deps:** bump aiohttp from 3.14.0 to 3.14.1 in /vibetuner-py ([#2054](https://github.com/alltuner/vibetuner/issues/2054)) ([e5eb5ab](https://github.com/alltuner/vibetuner/commit/e5eb5ab75fb3ef71f6b10222478db0e981f35746))
* **deps:** bump cloudflare from 5.2.0 to 5.3.0 ([#2049](https://github.com/alltuner/vibetuner/issues/2049)) ([b2e1f5f](https://github.com/alltuner/vibetuner/commit/b2e1f5f69756f0eae34486c22d3bfcce27deba53))
* **deps:** bump cryptography from 48.0.0 to 49.0.0 ([#2044](https://github.com/alltuner/vibetuner/issues/2044)) ([b508f66](https://github.com/alltuner/vibetuner/commit/b508f661878d779022da8351d4da906ee1c527a8))
* **deps:** bump cryptography from 48.0.0 to 49.0.0 in /vibetuner-py ([#2050](https://github.com/alltuner/vibetuner/issues/2050)) ([f1ece7e](https://github.com/alltuner/vibetuner/commit/f1ece7e822ff63464bf4d70b02463035b8cbbfed))
* **deps:** bump djlint from 1.39.0 to 1.39.2 in /vibetuner-py ([#2048](https://github.com/alltuner/vibetuner/issues/2048)) ([1d3f749](https://github.com/alltuner/vibetuner/commit/1d3f74940addd161c89d549aad4b1f0d10e74a34))
* **deps:** bump mailjet-rest from 1.6.0 to 1.7.0 ([#2042](https://github.com/alltuner/vibetuner/issues/2042)) ([f466fcd](https://github.com/alltuner/vibetuner/commit/f466fcde91632496320deeec4505cb0d7b037d33))
* **deps:** bump mailjet-rest from 1.6.0 to 1.7.0 in /vibetuner-py ([#2043](https://github.com/alltuner/vibetuner/issues/2043)) ([765b1f8](https://github.com/alltuner/vibetuner/commit/765b1f8b123dc09e7ca19b64af055972b205010f))
* **deps:** bump pydantic-settings from 2.14.1 to 2.14.2 ([#2058](https://github.com/alltuner/vibetuner/issues/2058)) ([b2acde1](https://github.com/alltuner/vibetuner/commit/b2acde1c6e6e4c0bbe95b025b6ca3bd1c194880b))
* **deps:** bump pydantic-settings from 2.14.1 to 2.14.2 in /vibetuner-py ([#2057](https://github.com/alltuner/vibetuner/issues/2057)) ([9ed083c](https://github.com/alltuner/vibetuner/commit/9ed083c1925f4ace4e9f455f811744c166a94872))
* **deps:** bump pytest from 9.0.3 to 9.1.0 in /vibetuner-py ([#2045](https://github.com/alltuner/vibetuner/issues/2045)) ([633506b](https://github.com/alltuner/vibetuner/commit/633506bcc85db5c242bd71e41bf135f9a9236c58))
* **deps:** bump pytest from 9.0.3 to 9.1.1 ([#2047](https://github.com/alltuner/vibetuner/issues/2047)) ([ca6ff43](https://github.com/alltuner/vibetuner/commit/ca6ff43d559c1bb0a0eacbbc04b582420f49c419))
* **deps:** bump rumdl from 0.2.9 to 0.2.16 in /vibetuner-py ([#2041](https://github.com/alltuner/vibetuner/issues/2041)) ([238e12a](https://github.com/alltuner/vibetuner/commit/238e12ad17bc31f15b78b78e173febab13a48506))
* **deps:** bump slowapi from 0.1.9 to 0.1.10 ([#2052](https://github.com/alltuner/vibetuner/issues/2052)) ([2f35e3c](https://github.com/alltuner/vibetuner/commit/2f35e3ce45ce5ec3ffcf7665053e56feab2188cc))
* **deps:** sync vibetuner-py/uv.lock with bumped pytest floor ([#2066](https://github.com/alltuner/vibetuner/issues/2066)) ([d199d2c](https://github.com/alltuner/vibetuner/commit/d199d2c66e1cc906a82f03229506e8f0e8002b7c))
* **deps:** update actions/checkout action to v7 ([#2056](https://github.com/alltuner/vibetuner/issues/2056)) ([eadaeb5](https://github.com/alltuner/vibetuner/commit/eadaeb53ae1d3a5e20a735c5f0f1ce76c15b674a))
* **deps:** update anthropics/claude-code-action action to v1.0.159 ([#2036](https://github.com/alltuner/vibetuner/issues/2036)) ([94f70a3](https://github.com/alltuner/vibetuner/commit/94f70a3191350cf6fe5acc70f6bb1e7dc65cf2c4))
* **deps:** update mongo docker tag to v8.3.4 ([#2038](https://github.com/alltuner/vibetuner/issues/2038)) ([c9241e5](https://github.com/alltuner/vibetuner/commit/c9241e5994a8c4eb5c3e71aa95bb83cab8098530))


### Documentation Updates

* add framework upgrade workflow, v11 background-tasks migration callout, and troubleshooting page ([#2076](https://github.com/alltuner/vibetuner/issues/2076)) ([f33e1a6](https://github.com/alltuner/vibetuner/commit/f33e1a6f48a9c1ddb3de89bb999142809f373cf1))
* add v11 to v12 upgrade guide ([#2034](https://github.com/alltuner/vibetuner/issues/2034)) ([a6e3ccc](https://github.com/alltuner/vibetuner/commit/a6e3cccff942e33e3b4a6dfa107b1451b7f67852))
* **htmx:** document htmx 4 attribute-inheritance removal in migration guide and agent rules ([#2075](https://github.com/alltuner/vibetuner/issues/2075)) ([7b3707a](https://github.com/alltuner/vibetuner/commit/7b3707a7ea43b1db4dbb86b4a2b2886d9fe06f52))


### CI/CD Changes

* add test, lint, and type-check workflow for PRs and pushes ([#2077](https://github.com/alltuner/vibetuner/issues/2077)) ([ea289fb](https://github.com/alltuner/vibetuner/commit/ea289fbddaed2ec356a040885dd0e05f9d5a0388))
* fix lint job failing on no-commit-to-branch and lint-po ([#2081](https://github.com/alltuner/vibetuner/issues/2081)) ([b5c5c24](https://github.com/alltuner/vibetuner/commit/b5c5c24fdb086c339c7c2756a8ee44d67cbc2620))
* run the full pre-commit suite in CI and fix dev-tooling drift ([#2078](https://github.com/alltuner/vibetuner/issues/2078)) ([d576973](https://github.com/alltuner/vibetuner/commit/d5769730a0a02a55fb721bbbe5044b38aa8af4ee))

## [11.1.0](https://github.com/alltuner/vibetuner/compare/v11.0.0...v11.1.0) (2026-06-09)


### Features

* add TEST_REDIS_URL test-only Redis DSN to mirror TEST_MONGODB_URL ([#2001](https://github.com/alltuner/vibetuner/issues/2001)) ([257704b](https://github.com/alltuner/vibetuner/commit/257704b21e7d7c1e56403b2e045920feb88635d8))

## [11.0.0](https://github.com/alltuner/vibetuner/compare/v10.22.4...v11.0.0) (2026-06-09)


### ⚠ BREAKING CHANGES

* upgrade streaq to v7 ([#1996](https://github.com/alltuner/vibetuner/issues/1996))

  streaq v7 removes the `WorkerDepends()` / `TaskDepends()` dependency-injection
  helpers. Background tasks written with `ctx=WorkerDepends()` will break.
  **Migration:** drop the `ctx=WorkerDepends()` parameter and read the worker
  lifespan context via `worker.context` (and the per-task `TaskContext` via the
  registered task/middleware's `.context` property) instead. The framework's
  own `robust_task` middleware and the task docs were updated accordingly.

### Features

* upgrade streaq to v7 ([#1996](https://github.com/alltuner/vibetuner/issues/1996)) ([517fac7](https://github.com/alltuner/vibetuner/commit/517fac7cfddf0cb008f6e9c7fed18cd6a75eb3ab))


### Bug Fixes

* **deps:** update redis[hiredis] to v8 ([#1995](https://github.com/alltuner/vibetuner/issues/1995)) ([3d1e240](https://github.com/alltuner/vibetuner/commit/3d1e2400bfe7ef6fbe931a362c86d9cde0072b56))
* resolve type errors so ty can advance past 0.0.42 ([#1998](https://github.com/alltuner/vibetuner/issues/1998)) ([f3c722e](https://github.com/alltuner/vibetuner/commit/f3c722e0c7012849f427eee743fc36ba5981c488))


### Miscellaneous Chores

* **deps:** batch safe dependency bumps (aiohttp, granian, pytest-asyncio, ruff, rumdl, ty, typer) ([#1994](https://github.com/alltuner/vibetuner/issues/1994)) ([2ba8a76](https://github.com/alltuner/vibetuner/commit/2ba8a762cc60626370be0d07ef2bd79c3a4b5cc2))
* **deps:** update anthropics/claude-code-action action to v1.0.140 ([#1991](https://github.com/alltuner/vibetuner/issues/1991)) ([be527f2](https://github.com/alltuner/vibetuner/commit/be527f2f1a3138b0578d47d2487ab2cad46376a2))
* **deps:** update astral-sh/setup-uv action to v8.2.0 ([#1992](https://github.com/alltuner/vibetuner/issues/1992)) ([41ac097](https://github.com/alltuner/vibetuner/commit/41ac097a82a45cc49a70b9b41fe9345f533412ff))
* update deps 2026-06-09 ([#1999](https://github.com/alltuner/vibetuner/issues/1999)) ([0fe586a](https://github.com/alltuner/vibetuner/commit/0fe586a436f2eb66885dd67da6bfcee254242d93))


### Documentation Updates

* update llms-full.txt for streaq v7 + markdown cleanup ([#1997](https://github.com/alltuner/vibetuner/issues/1997)) ([27f0a6e](https://github.com/alltuner/vibetuner/commit/27f0a6ea4651800ea57baf730478371d884d357a))

## [10.22.4](https://github.com/alltuner/vibetuner/compare/v10.22.3...v10.22.4) (2026-06-02)


### Bug Fixes

* fast-path worker-health to skip CLI bootstrap ([#1974](https://github.com/alltuner/vibetuner/issues/1974)) ([#1977](https://github.com/alltuner/vibetuner/issues/1977)) ([ee77f6c](https://github.com/alltuner/vibetuner/commit/ee77f6c6915d4c8ff5a937af2da3d55ee2baacf4))
* load ProjectConfiguration deploy-config from .env ([#1970](https://github.com/alltuner/vibetuner/issues/1970)) ([#1971](https://github.com/alltuner/vibetuner/issues/1971)) ([13b67a7](https://github.com/alltuner/vibetuner/commit/13b67a7afa602d7495117ee4429fb4ca761110c0))
* negotiate Accept-Language with language-only subtag fallback ([#1973](https://github.com/alltuner/vibetuner/issues/1973)) ([#1975](https://github.com/alltuner/vibetuner/issues/1975)) ([0738181](https://github.com/alltuner/vibetuner/commit/073818112e63f6faa1f1fc9130c7d50a27968eb1))


### Documentation Updates

* warn that backgrounded SSE tabs drop events and document resync ([#1978](https://github.com/alltuner/vibetuner/issues/1978)) ([6bb1a91](https://github.com/alltuner/vibetuner/commit/6bb1a91c958cb8fe0a280aae8c474907d5ae97cd))

## [10.22.3](https://github.com/alltuner/vibetuner/compare/v10.22.2...v10.22.3) (2026-06-02)


### Bug Fixes

* keep i18n catalogs single-line with --no-wrap ([#1967](https://github.com/alltuner/vibetuner/issues/1967)) ([#1968](https://github.com/alltuner/vibetuner/issues/1968)) ([12c211b](https://github.com/alltuner/vibetuner/commit/12c211bcefd60050abbb9441d551bacf2fff6c36))

## [10.22.2](https://github.com/alltuner/vibetuner/compare/v10.22.1...v10.22.2) (2026-06-02)


### Bug Fixes

* stop SSE pub/sub subscriber dying on socket read timeout ([#1958](https://github.com/alltuner/vibetuner/issues/1958)) ([#1965](https://github.com/alltuner/vibetuner/issues/1965)) ([fec9228](https://github.com/alltuner/vibetuner/commit/fec9228254662df38e36bd5a27b02a012ebcc43a))

## [10.22.1](https://github.com/alltuner/vibetuner/compare/v10.22.0...v10.22.1) (2026-06-02)


### Bug Fixes

* keep SSE Redis listener alive per worker, de-dup self-published events ([#1958](https://github.com/alltuner/vibetuner/issues/1958)) ([#1963](https://github.com/alltuner/vibetuner/issues/1963)) ([cd16b2f](https://github.com/alltuner/vibetuner/commit/cd16b2f07297a721e29f337bd386dc02f5a7b753))

## [10.22.0](https://github.com/alltuner/vibetuner/compare/v10.21.1...v10.22.0) (2026-06-02)


### Features

* log Resend rate-limit and quota response headers ([#1952](https://github.com/alltuner/vibetuner/issues/1952)) ([4e62682](https://github.com/alltuner/vibetuner/commit/4e6268226ac0141b8a6126fa85258b73a6060210))
* support TEST_MONGODB_URL for isolated local test runs ([#1957](https://github.com/alltuner/vibetuner/issues/1957)) ([b89d1b7](https://github.com/alltuner/vibetuner/commit/b89d1b71cc7d2624d4a87299306181e6a037ea5c))


### Bug Fixes

* disable msgmerge fuzzy matching in i18n recipes ([#1960](https://github.com/alltuner/vibetuner/issues/1960)) ([7704f30](https://github.com/alltuner/vibetuner/commit/7704f309071bde59ba4cf60102981929e5d8e329))
* make hx-on/hx-live CSP-safe by default via hx-csp + safeEval ([#1962](https://github.com/alltuner/vibetuner/issues/1962)) ([9b4c5a9](https://github.com/alltuner/vibetuner/commit/9b4c5a9da7f55aa7b425cb7ab10c7edf2062e919))
* record file-only locations in i18n catalogs ([#1950](https://github.com/alltuner/vibetuner/issues/1950)) ([a1d12d6](https://github.com/alltuner/vibetuner/commit/a1d12d6bba61fc8a60ac16adb477d65a63505ff5))
* set anti-buffering headers on SSE responses ([#1961](https://github.com/alltuner/vibetuner/issues/1961)) ([4661b27](https://github.com/alltuner/vibetuner/commit/4661b27bc0838c0b4d13d98e5c1b68e223b503a5))


### Documentation Updates

* note Beanie class-level query false positives in ty ([#1955](https://github.com/alltuner/vibetuner/issues/1955)) ([4633ca2](https://github.com/alltuner/vibetuner/commit/4633ca21a49eb6e98dbe8671873cf34186cd7a34))

## [10.21.1](https://github.com/alltuner/vibetuner/compare/v10.21.0...v10.21.1) (2026-06-01)


### Bug Fixes

* pass coredis-compatible kwargs to the streaq worker ([#1946](https://github.com/alltuner/vibetuner/issues/1946)) ([496b1dc](https://github.com/alltuner/vibetuner/commit/496b1dce9c48639934191695179194586cbec5d7))

## [10.21.0](https://github.com/alltuner/vibetuner/compare/v10.20.0...v10.21.0) (2026-05-31)


### Features

* ship a no-flash theme setter in the skeleton ([#1943](https://github.com/alltuner/vibetuner/issues/1943)) ([8538c52](https://github.com/alltuner/vibetuner/commit/8538c529912e1120a1a3c2961b76d3996eb4229a))

## [10.20.0](https://github.com/alltuner/vibetuner/compare/v10.19.0...v10.20.0) (2026-05-30)


### Features

* make strict-CSP hx-csp adoption ergonomic ([#1940](https://github.com/alltuner/vibetuner/issues/1940)) ([80e4bd4](https://github.com/alltuner/vibetuner/commit/80e4bd41925d3a246afb0df318768d93b58952e3))

## [10.19.0](https://github.com/alltuner/vibetuner/compare/v10.18.0...v10.19.0) (2026-05-29)


### Features

* add worker liveness watchdog and healthcheck ([#1939](https://github.com/alltuner/vibetuner/issues/1939)) ([8b3a5ff](https://github.com/alltuner/vibetuner/commit/8b3a5ff907039a09162993884cdf68e9de29c21d))


### Bug Fixes

* add Redis socket resilience to the streaq worker connection ([#1936](https://github.com/alltuner/vibetuner/issues/1936)) ([0efc685](https://github.com/alltuner/vibetuner/commit/0efc685b2fb6954bb0da5ef9ea8c2dcf8bd0bfee))

## [10.18.0](https://github.com/alltuner/vibetuner/compare/v10.17.1...v10.18.0) (2026-05-28)


### Features

* **scaffold:** enforce 2-day cooldown on Renovate updates ([#1933](https://github.com/alltuner/vibetuner/issues/1933)) ([4108820](https://github.com/alltuner/vibetuner/commit/4108820f344492d23a6260ce5204ce6f998591df))

## [10.17.1](https://github.com/alltuner/vibetuner/compare/v10.17.0...v10.17.1) (2026-05-27)


### Bug Fixes

* gate prek auto-update with 3-day cooldown and roll back rumdl-pre-commit ([#1931](https://github.com/alltuner/vibetuner/issues/1931)) ([aa671cb](https://github.com/alltuner/vibetuner/commit/aa671cbbdf07eca30c5c967ace1040b7139cd56d))

## [10.17.0](https://github.com/alltuner/vibetuner/compare/v10.16.6...v10.17.0) (2026-05-27)


### Features

* **deps:** bump htmx.org to 4.0.0-beta4 and rename hx-nonce to hx-csp ([#1925](https://github.com/alltuner/vibetuner/issues/1925)) ([efaa0f8](https://github.com/alltuner/vibetuner/commit/efaa0f8301fcaf0ce32bf5f82e804d454166be7b))


### Bug Fixes

* **ci:** always publish JS and Jinja packages when their versions bump ([#1928](https://github.com/alltuner/vibetuner/issues/1928)) ([8e5cbe9](https://github.com/alltuner/vibetuner/commit/8e5cbe91b7aef79e9685690500bf326e0ff95d76))
* triage ty diagnostics and wire ty into the lint flow ([#1929](https://github.com/alltuner/vibetuner/issues/1929)) ([d0fdd96](https://github.com/alltuner/vibetuner/commit/d0fdd962930816a5c02dd7c9ca5e3992c17b2dd3))


### Miscellaneous Chores

* **deps:** bump anthropics/claude-code-action from 1.0.124 to 1.0.133 ([#1908](https://github.com/alltuner/vibetuner/issues/1908)) ([3ba8336](https://github.com/alltuner/vibetuner/commit/3ba8336f39b457d3e6e98677b0540f5f719774dd))
* **deps:** bump cloudflare from 5.1.0 to 5.2.0 in /vibetuner-py ([#1916](https://github.com/alltuner/vibetuner/issues/1916)) ([1830c7e](https://github.com/alltuner/vibetuner/commit/1830c7e01b19dd5d6e4bba2c7cb6f649b48a6850))
* **deps:** bump greenlet from 3.5.0 to 3.5.1 ([#1917](https://github.com/alltuner/vibetuner/issues/1917)) ([bfbaba5](https://github.com/alltuner/vibetuner/commit/bfbaba5b6a1659fe6748d5a6e640516da523a772))
* **deps:** bump mongo from 8.3 to 8.3.2 ([#1922](https://github.com/alltuner/vibetuner/issues/1922)) ([16613d0](https://github.com/alltuner/vibetuner/commit/16613d0dca07f48a509c5198bed7ab115c96837d))
* **deps:** bump mongo from 8.3 to 8.3.2 in /vibetuner-template ([#1920](https://github.com/alltuner/vibetuner/issues/1920)) ([f60b00e](https://github.com/alltuner/vibetuner/commit/f60b00ef32ac6de83d586e24bab1ef8e6b2e27a8))
* **deps:** bump redis from 8.6-alpine to 8.8-alpine ([#1921](https://github.com/alltuner/vibetuner/issues/1921)) ([d9d4020](https://github.com/alltuner/vibetuner/commit/d9d4020b9bf843dfed3b9bf5e7646976507cbe70))
* **deps:** bump redis from 8.6-alpine to 8.8-alpine in /vibetuner-template ([#1923](https://github.com/alltuner/vibetuner/issues/1923)) ([ca15a03](https://github.com/alltuner/vibetuner/commit/ca15a038fc645edeea9f65d19ec9686721a479a0))
* **deps:** bump resend from 2.30.0 to 2.30.1 ([#1918](https://github.com/alltuner/vibetuner/issues/1918)) ([220f399](https://github.com/alltuner/vibetuner/commit/220f3998918dd23f57837257adeb22981f2bec53))
* **deps:** bump ruff from 0.15.12 to 0.15.14 in /vibetuner-py ([#1914](https://github.com/alltuner/vibetuner/issues/1914)) ([1f6489e](https://github.com/alltuner/vibetuner/commit/1f6489edb8c3cc44b783dd8b0e5c2b35068c8c93))
* **deps:** bump rumdl from 0.1.93 to 0.2.0 ([#1915](https://github.com/alltuner/vibetuner/issues/1915)) ([8b2c42c](https://github.com/alltuner/vibetuner/commit/8b2c42c1dcbf99d96f9f6c3505fb2cdb61201332))
* **deps:** bump rumdl from 0.1.93 to 0.2.0 in /vibetuner-py ([#1912](https://github.com/alltuner/vibetuner/issues/1912)) ([caf9ca7](https://github.com/alltuner/vibetuner/commit/caf9ca7eb7fd8f344faeeb9ba84e1c8948e27ab9))
* **deps:** bump ty from 0.0.35 to 0.0.39 in /vibetuner-py ([#1910](https://github.com/alltuner/vibetuner/issues/1910)) ([39ede3d](https://github.com/alltuner/vibetuner/commit/39ede3d439f92cb93fb1cbe0f06e5dd5b10c2b12))
* **deps:** bump types-authlib from 1.6.11.20260514 to 1.6.11.20260518 in /vibetuner-py ([#1909](https://github.com/alltuner/vibetuner/issues/1909)) ([9c454e9](https://github.com/alltuner/vibetuner/commit/9c454e9962eb45c9d9371f033675871e82a13d05))
* **deps:** update dependencies and pre-commit hooks ([#1926](https://github.com/alltuner/vibetuner/issues/1926)) ([d483230](https://github.com/alltuner/vibetuner/commit/d4832300952df1bd54566cd3d1e369a46f6d1b41))
* **deps:** update fastapi[standard-no-fastapi-cloud-cli] requirement from &gt;=0.136.1 to &gt;=0.136.3 ([#1919](https://github.com/alltuner/vibetuner/issues/1919)) ([c43f430](https://github.com/alltuner/vibetuner/commit/c43f4307345230447165e00c5f157083df050eaa))
* **deps:** update streaq[web] requirement from &lt;7.0.0,&gt;=6.4.0 to &gt;=6.5.0,&lt;7.0.0 ([#1913](https://github.com/alltuner/vibetuner/issues/1913)) ([2e0d681](https://github.com/alltuner/vibetuner/commit/2e0d681239465adafade03716b306ae40ab6fe16))

## [10.16.6](https://github.com/alltuner/vibetuner/compare/v10.16.5...v10.16.6) (2026-05-21)


### Miscellaneous Chores

* **deps:** update anthropics/claude-code-action action to v1.0.124 ([#1820](https://github.com/alltuner/vibetuner/issues/1820)) ([b1e89e3](https://github.com/alltuner/vibetuner/commit/b1e89e328009a4e6262889739efa0348a7f78995))

## [10.16.5](https://github.com/alltuner/vibetuner/compare/v10.16.4...v10.16.5) (2026-05-20)


### Miscellaneous Chores

* **deps:** bump anthropics/claude-code-action from 1 to 1.0.123 ([#1895](https://github.com/alltuner/vibetuner/issues/1895)) ([022ce19](https://github.com/alltuner/vibetuner/commit/022ce19c4ea67ddb257c788a3c31b58cf677bfa9))
* **deps:** bump click from 8.3.3 to 8.4.0 in /vibetuner-py ([#1898](https://github.com/alltuner/vibetuner/issues/1898)) ([a4ca528](https://github.com/alltuner/vibetuner/commit/a4ca5281b4fd912db79f65e2439fe8b0ae2e6d0a))
* **deps:** bump copier from 9.15.0 to 9.15.1 ([#1901](https://github.com/alltuner/vibetuner/issues/1901)) ([12b46e7](https://github.com/alltuner/vibetuner/commit/12b46e7c597d395efed3105120f76ffdf869d041))
* **deps:** bump idna from 3.14 to 3.15 ([#1892](https://github.com/alltuner/vibetuner/issues/1892)) ([9db78ad](https://github.com/alltuner/vibetuner/commit/9db78ad810bcd6ffa13972aa3f55a35397527f9d))
* **deps:** bump idna from 3.14 to 3.15 in /vibetuner-py ([#1893](https://github.com/alltuner/vibetuner/issues/1893)) ([1bfab13](https://github.com/alltuner/vibetuner/commit/1bfab13d3f50a39e627002e3645e20e06d5f3777))
* **deps:** bump resend from 2.30.0 to 2.30.1 in /vibetuner-py ([#1894](https://github.com/alltuner/vibetuner/issues/1894)) ([eb70dfa](https://github.com/alltuner/vibetuner/commit/eb70dfab9ecf9ba84dc865fb381837eb270cf302))
* **deps:** bump ruff from 0.15.12 to 0.15.13 ([#1899](https://github.com/alltuner/vibetuner/issues/1899)) ([30259c3](https://github.com/alltuner/vibetuner/commit/30259c34c878a50d7ebfe407ce537e0693639dd7))
* **deps:** bump rumdl from 0.1.91 to 0.1.93 ([#1900](https://github.com/alltuner/vibetuner/issues/1900)) ([0baac3f](https://github.com/alltuner/vibetuner/commit/0baac3fc1726cc1e3026cafe2eea5630a09ab19e))
* **deps:** bump rumdl from 0.1.91 to 0.1.93 in /vibetuner-py ([#1896](https://github.com/alltuner/vibetuner/issues/1896)) ([d27dd87](https://github.com/alltuner/vibetuner/commit/d27dd87e3ef6ee76e528ad8685ea411c8e161b3f))
* **deps:** bump ty from 0.0.35 to 0.0.37 ([#1902](https://github.com/alltuner/vibetuner/issues/1902)) ([7f9da73](https://github.com/alltuner/vibetuner/commit/7f9da738b7999128dc2bb29e1264df506de6197c))
* **deps:** bump types-authlib from 1.6.11.20260512 to 1.6.11.20260514 in /vibetuner-py ([#1897](https://github.com/alltuner/vibetuner/issues/1897)) ([2401f66](https://github.com/alltuner/vibetuner/commit/2401f66923edb1e575e287a8b05b8ef3b678098e))
* **deps:** prek autoupdate pre-commit hooks ([#1904](https://github.com/alltuner/vibetuner/issues/1904)) ([0f71d70](https://github.com/alltuner/vibetuner/commit/0f71d700d4649284bd06d7bc67badd3e6b607dc7))

## [10.16.4](https://github.com/alltuner/vibetuner/compare/v10.16.3...v10.16.4) (2026-05-19)


### Documentation Updates

* **scaffold:** fix non-existent extra_head block in frontend AGENTS.md ([#1890](https://github.com/alltuner/vibetuner/issues/1890)) ([bae9a1f](https://github.com/alltuner/vibetuner/commit/bae9a1ffbc35a1fe1906e1dadf6f0a097df09b63))

## [10.16.3](https://github.com/alltuner/vibetuner/compare/v10.16.2...v10.16.3) (2026-05-19)


### Bug Fixes

* **worker:** scope dev reloader to paths.reload_paths ([#1887](https://github.com/alltuner/vibetuner/issues/1887)) ([9a0a1e1](https://github.com/alltuner/vibetuner/commit/9a0a1e1ee2687f8f88e579b10fc04e229e06b43e))

## [10.16.2](https://github.com/alltuner/vibetuner/compare/v10.16.1...v10.16.2) (2026-05-19)


### Bug Fixes

* **auth:** make /auth/logout POST-only with GET confirmation shim ([#1884](https://github.com/alltuner/vibetuner/issues/1884)) ([da163cb](https://github.com/alltuner/vibetuner/commit/da163cb411c040ae9738daae64ce9de59000175f)), closes [#1880](https://github.com/alltuner/vibetuner/issues/1880)
* **debug:** render operator-friendly fallback when streaq UI times out ([#1882](https://github.com/alltuner/vibetuner/issues/1882)) ([dd0e6ae](https://github.com/alltuner/vibetuner/commit/dd0e6ae45e822bd87cde28343549f5561ef8b9ed)), closes [#1878](https://github.com/alltuner/vibetuner/issues/1878)
* **debug:** show env/CLI/.env setup steps on secret config detail page ([#1883](https://github.com/alltuner/vibetuner/issues/1883)) ([5e18da9](https://github.com/alltuner/vibetuner/commit/5e18da9ae5e948bf961d0844fd595983efb35541)), closes [#1879](https://github.com/alltuner/vibetuner/issues/1879)
* **debug:** use path-relative URLs and surface tasks/users tiles ([#1881](https://github.com/alltuner/vibetuner/issues/1881)) ([3659d3a](https://github.com/alltuner/vibetuner/commit/3659d3a78c3e4d4af0cfa248536bbba959dbff88)), closes [#1877](https://github.com/alltuner/vibetuner/issues/1877)

## [10.16.1](https://github.com/alltuner/vibetuner/compare/v10.16.0...v10.16.1) (2026-05-18)


### Bug Fixes

* **auth:** keep admin session when impersonating a nameless user ([#1874](https://github.com/alltuner/vibetuner/issues/1874)) ([9242569](https://github.com/alltuner/vibetuner/commit/9242569f45d5e8421373cd8550017f3ccc1711e6))
* **debug:** restore admin session on stop-impersonation ([#1876](https://github.com/alltuner/vibetuner/issues/1876)) ([9e11261](https://github.com/alltuner/vibetuner/commit/9e11261990ce8a9c0f16b4419ada697ec9c92abf))
* **i18n:** default language form to empty string so clear branch fires ([#1871](https://github.com/alltuner/vibetuner/issues/1871)) ([fa7f39a](https://github.com/alltuner/vibetuner/commit/fa7f39a9ca64c4b607cafa97e22e529f4e95081d))

## [10.16.0](https://github.com/alltuner/vibetuner/compare/v10.15.7...v10.16.0) (2026-05-18)


### Features

* **i18n:** ship translation catalogs for framework-built-in templates ([#1869](https://github.com/alltuner/vibetuner/issues/1869)) ([86c45f7](https://github.com/alltuner/vibetuner/commit/86c45f7897970b337790cce46dc08c802e17065f))


### Bug Fixes

* **debug:** bound /debug/tasks queue and workers requests with a 5s timeout ([#1867](https://github.com/alltuner/vibetuner/issues/1867)) ([ce39ac7](https://github.com/alltuner/vibetuner/commit/ce39ac7e62305495aaeae3a4c1a080193bbaf908))
* **debug:** correct route names in users.html.jinja template (closes [#1860](https://github.com/alltuner/vibetuner/issues/1860)) ([#1864](https://github.com/alltuner/vibetuner/issues/1864)) ([184ffbb](https://github.com/alltuner/vibetuner/commit/184ffbbab2f58b46f66710287b4883ad620cf812))
* **i18n:** allow clearing user language preference via empty submission ([#1865](https://github.com/alltuner/vibetuner/issues/1865)) ([f45951c](https://github.com/alltuner/vibetuner/commit/f45951c6f322cec493ef31c167776efe7c0845ef))
* **i18n:** apply URL-prefix locale before LocaleMiddleware evaluates selectors ([#1866](https://github.com/alltuner/vibetuner/issues/1866)) ([d61df4f](https://github.com/alltuner/vibetuner/commit/d61df4f0a713a82273402139ce3c6404457a356a))

## [10.15.7](https://github.com/alltuner/vibetuner/compare/v10.15.6...v10.15.7) (2026-05-18)


### Bug Fixes

* **blob:** warn when BlobService falls back to global R2_DEFAULT_BUCKET_NAME ([#1857](https://github.com/alltuner/vibetuner/issues/1857)) ([9a87af4](https://github.com/alltuner/vibetuner/commit/9a87af4c39090d878579caa9607fecc68261df2b))


### Documentation Updates

* **theming:** warn against Tailwind v3 raw-RGB tokens in custom [@theme](https://github.com/theme) blocks ([#1854](https://github.com/alltuner/vibetuner/issues/1854)) ([de1f2fe](https://github.com/alltuner/vibetuner/commit/de1f2feef20b5926a61fa890fa066b56802863bf))

## [10.15.6](https://github.com/alltuner/vibetuner/compare/v10.15.5...v10.15.6) (2026-05-18)


### Performance Improvements

* **docker:** keep buildx alive between runner jobs ([#1851](https://github.com/alltuner/vibetuner/issues/1851)) ([eb79355](https://github.com/alltuner/vibetuner/commit/eb79355e3b756e0e25add137f56987790e6cff4d))

## [10.15.5](https://github.com/alltuner/vibetuner/compare/v10.15.4...v10.15.5) (2026-05-18)


### Bug Fixes

* **template:** pin compose.prod.yml frontend target to runtime ([#1849](https://github.com/alltuner/vibetuner/issues/1849)) ([0f52fea](https://github.com/alltuner/vibetuner/commit/0f52feadc6865c80fa169057d24cf6178efe9228))


### Performance Improvements

* **ci:** default self-hosted docker cache-to to mode=min ([#1845](https://github.com/alltuner/vibetuner/issues/1845)) ([906f2b6](https://github.com/alltuner/vibetuner/commit/906f2b6f544fdae14839740e3cfac34dfa9d67d4))
* **template:** drop linux/arm64 from default prod build ([#1850](https://github.com/alltuner/vibetuner/issues/1850)) ([9aa060f](https://github.com/alltuner/vibetuner/commit/9aa060fd21607c332e908565c5e3ac5e39c608fd))

## [10.15.4](https://github.com/alltuner/vibetuner/compare/v10.15.3...v10.15.4) (2026-05-18)


### Bug Fixes

* **py:** make render_template signature explicit and accept context= alias ([#1843](https://github.com/alltuner/vibetuner/issues/1843)) ([ddb758f](https://github.com/alltuner/vibetuner/commit/ddb758fd37da2833e1a7f4bac55be899051afc96))
* **py:** omit timeout when robust_cron caller does not set one ([#1841](https://github.com/alltuner/vibetuner/issues/1841)) ([6e43187](https://github.com/alltuner/vibetuner/commit/6e43187a64385e77c6be170241e1ca8e4fb26024))

## [10.15.3](https://github.com/alltuner/vibetuner/compare/v10.15.2...v10.15.3) (2026-05-18)


### Documentation Updates

* **theming:** document cascade override for DaisyUI brand palette ([#1839](https://github.com/alltuner/vibetuner/issues/1839)) ([1a35a78](https://github.com/alltuner/vibetuner/commit/1a35a78989181b457f89b440a695e394a729cbba))

## [10.15.2](https://github.com/alltuner/vibetuner/compare/v10.15.1...v10.15.2) (2026-05-18)


### Bug Fixes

* **py:** pair nosniff with text/plain fallback for bare Responses ([#1834](https://github.com/alltuner/vibetuner/issues/1834)) ([7e64ed3](https://github.com/alltuner/vibetuner/commit/7e64ed30fcdeab92daf56bc52aecd458056eccd9))

## [10.15.1](https://github.com/alltuner/vibetuner/compare/v10.15.0...v10.15.1) (2026-05-15)


### Bug Fixes

* **py:** auto-register settings.project as a template global ([#1828](https://github.com/alltuner/vibetuner/issues/1828)) ([b91b643](https://github.com/alltuner/vibetuner/commit/b91b6438175fb5e33ae4956cd005ecc4c7db3e47))
* **template:** run uv-lock only on pre-commit ([#1831](https://github.com/alltuner/vibetuner/issues/1831)) ([ad46ab8](https://github.com/alltuner/vibetuner/commit/ad46ab89bce0dd4f2bbcfce903f410e379908fba))


### Miscellaneous Chores

* autoupdate pre-commit hook revs ([#1832](https://github.com/alltuner/vibetuner/issues/1832)) ([670a78d](https://github.com/alltuner/vibetuner/commit/670a78d6487a4a1533856327dd9468d10278a19b))

## [10.15.0](https://github.com/alltuner/vibetuner/compare/v10.14.2...v10.15.0) (2026-05-15)


### Features

* adopt htmx hx-live as default-on for client-side reactivity ([#1826](https://github.com/alltuner/vibetuner/issues/1826)) ([16325aa](https://github.com/alltuner/vibetuner/commit/16325aab311493a87936394818c5da0c4f4f0e07))


### CI/CD Changes

* unpin claude-code-action now that symlink bug is fixed upstream ([#1824](https://github.com/alltuner/vibetuner/issues/1824)) ([4cee0ad](https://github.com/alltuner/vibetuner/commit/4cee0ad4c7d5aa73624b4c843d54148cdf6211fd))

## [10.14.2](https://github.com/alltuner/vibetuner/compare/v10.14.1...v10.14.2) (2026-05-14)


### Bug Fixes

* **py:** relax cryptography floor to &gt;=46.0.7 for atproto coexistence ([#1822](https://github.com/alltuner/vibetuner/issues/1822)) ([29be603](https://github.com/alltuner/vibetuner/commit/29be60364dd9dd5e656a610bfd54efbecdbcd12c))

## [10.14.1](https://github.com/alltuner/vibetuner/compare/v10.14.0...v10.14.1) (2026-05-13)


### Bug Fixes

* **ci:** drop bun install from build-js to avoid race with publish-jinja ([#1818](https://github.com/alltuner/vibetuner/issues/1818)) ([a8f4116](https://github.com/alltuner/vibetuner/commit/a8f41163e83a257f9ca485ffa7c2a031062c8e96))

## [10.14.0](https://github.com/alltuner/vibetuner/compare/v10.13.0...v10.14.0) (2026-05-13)


### Features

* replace concurrently with bun run --parallel in localdev ([#1815](https://github.com/alltuner/vibetuner/issues/1815)) ([f54f9c2](https://github.com/alltuner/vibetuner/commit/f54f9c2588ba19e1bda477350afaa1fbe3ccc0e0))


### Bug Fixes

* **vibetuner-js:** pin vibetuner-jinja to the matching release version ([#1814](https://github.com/alltuner/vibetuner/issues/1814)) ([930b6d2](https://github.com/alltuner/vibetuner/commit/930b6d2e0ce0c53c0370d0d66ff959629c96762d))

## [10.13.0](https://github.com/alltuner/vibetuner/compare/v10.12.0...v10.13.0) (2026-05-13)


### Features

* **vibetuner-js:** re-export htmx hx-sse via package subpath ([#1809](https://github.com/alltuner/vibetuner/issues/1809)) ([51a2d50](https://github.com/alltuner/vibetuner/commit/51a2d5094ece62d938abc4ac7320b484085ef3d3))


### Bug Fixes

* format .copier-answers.yml after scaffold/update ([#1810](https://github.com/alltuner/vibetuner/issues/1810)) ([a69958f](https://github.com/alltuner/vibetuner/commit/a69958f2ea1e289a1f570ff0a852081690321f44))

## [10.12.0](https://github.com/alltuner/vibetuner/compare/v10.11.4...v10.12.0) (2026-05-13)


### Features

* bundle vibetuner-jinja with vibetuner-js and ship core.css ([#1803](https://github.com/alltuner/vibetuner/issues/1803)) ([02a7ab3](https://github.com/alltuner/vibetuner/commit/02a7ab3cb9f6e151c95a50e0416ce8d8128cbe51))
* **vibetuner-js:** expose tailwindcss bin via wrapper ([#1806](https://github.com/alltuner/vibetuner/issues/1806)) ([f3cfacb](https://github.com/alltuner/vibetuner/commit/f3cfacb47c560de39f369cbca5a3ba27b555697b))
* **vibetuner-js:** re-export htmx via package subpaths ([#1804](https://github.com/alltuner/vibetuner/issues/1804)) ([a65b117](https://github.com/alltuner/vibetuner/commit/a65b117c7df37f3f27ae94fde07a3deba2a4424c))


### Miscellaneous Chores

* **deps:** add 2-day cooldown for Renovate and Dependabot ([#1799](https://github.com/alltuner/vibetuner/issues/1799)) ([964da82](https://github.com/alltuner/vibetuner/commit/964da82c2566729f127fcb1f300e5450678bfd03))
* include revert commits in CHANGELOG ([#1805](https://github.com/alltuner/vibetuner/issues/1805)) ([829e2bb](https://github.com/alltuner/vibetuner/commit/829e2bb264c234029ec7288d2b8100a1d688cbd5))


### CI/CD Changes

* add Dependabot watch with 2-day cooldown for Dockerfile and Compose ([#1800](https://github.com/alltuner/vibetuner/issues/1800)) ([d480d56](https://github.com/alltuner/vibetuner/commit/d480d56a9d9a11341b6398b30b024635af903680))

## [10.11.4](https://github.com/alltuner/vibetuner/compare/v10.11.3...v10.11.4) (2026-05-12)


### Bug Fixes

* **oauth:** force https scheme for relay state behind public tunnels ([#1794](https://github.com/alltuner/vibetuner/issues/1794)) ([7b50c9a](https://github.com/alltuner/vibetuner/commit/7b50c9a2ee816d0bb68e6e594d5a33fa0f4b8d69))

## [10.11.3](https://github.com/alltuner/vibetuner/compare/v10.11.2...v10.11.3) (2026-05-12)


### Bug Fixes

* **scaffolding:** exclude .venv/node_modules from deps-scaffolding conflict scan ([#1792](https://github.com/alltuner/vibetuner/issues/1792)) ([42a1668](https://github.com/alltuner/vibetuner/commit/42a1668db73924d8144de1929375ddca57e5efe9))

## [10.11.2](https://github.com/alltuner/vibetuner/compare/v10.11.1...v10.11.2) (2026-05-12)


### Bug Fixes

* derive OAuth relay return URL from incoming request ([#1790](https://github.com/alltuner/vibetuner/issues/1790)) ([0fd843c](https://github.com/alltuner/vibetuner/commit/0fd843ca1dfbfdc64a351ff451464220818b7bb6))
* **scaffolding:** stop deps-scaffolding from matching its own grep pattern ([#1787](https://github.com/alltuner/vibetuner/issues/1787)) ([018aa95](https://github.com/alltuner/vibetuner/commit/018aa95d35902e4ab9a762111f3f089687bdf8e9))


### Miscellaneous Chores

* **scaffolding:** remove broken just merge recipe from gitflow.justfile ([#1791](https://github.com/alltuner/vibetuner/issues/1791)) ([344bcc6](https://github.com/alltuner/vibetuner/commit/344bcc6caca23c5ab17c84ccd7b25a2bb06b54d1))

## [10.11.1](https://github.com/alltuner/vibetuner/compare/v10.11.0...v10.11.1) (2026-05-12)


### Miscellaneous Chores

* **deps:** bump urllib3 from 2.6.3 to 2.7.0 ([#1780](https://github.com/alltuner/vibetuner/issues/1780)) ([98c01c3](https://github.com/alltuner/vibetuner/commit/98c01c3bf128200be0b7643d14d1f49d40aafcfa))
* **deps:** bump urllib3 from 2.6.3 to 2.7.0 in /vibetuner-py ([#1781](https://github.com/alltuner/vibetuner/issues/1781)) ([ef72344](https://github.com/alltuner/vibetuner/commit/ef72344020144c1ae74ca402b534bc70a801db77))
* update deps 2026-05-12 ([ad43826](https://github.com/alltuner/vibetuner/commit/ad4382665be4486f429cab48896d4747a4a81fe2))

## [10.11.0](https://github.com/alltuner/vibetuner/compare/v10.10.0...v10.11.0) (2026-05-11)


### Features

* **htmx:** prepare framework templates for hx-nonce extension ([#1773](https://github.com/alltuner/vibetuner/issues/1773)) ([16137e8](https://github.com/alltuner/vibetuner/commit/16137e8db76ffd174f129b226eb3f370d22c29d0))
* **security:** add CSP_STYLE_SRC_STRICT to drop 'unsafe-inline' from style-src ([#1774](https://github.com/alltuner/vibetuner/issues/1774)) ([3f74886](https://github.com/alltuner/vibetuner/commit/3f7488619b9dd638ebd65f9b983e48f98a8aa34e))


### Bug Fixes

* **deps:** update dependency htmx.org to v4.0.0-beta3 ([#1770](https://github.com/alltuner/vibetuner/issues/1770)) ([d21d883](https://github.com/alltuner/vibetuner/commit/d21d883c6d1798369b0089994a86637f1c3ba482))


### Documentation Updates

* gate htmx-nonce + strict style-src behind a min-version note ([#1779](https://github.com/alltuner/vibetuner/issues/1779)) ([bc6d365](https://github.com/alltuner/vibetuner/commit/bc6d3653ee3cdc5118b52f49b0aa67fa15d87ac9))
* **htmx:** document beta3 features and correct migration guide ([#1771](https://github.com/alltuner/vibetuner/issues/1771)) ([2921dbc](https://github.com/alltuner/vibetuner/commit/2921dbce9a71dbadd34d8823444dd85c4f5daa5e))
* put htmx Nonce Protection before Strict style-src ([#1775](https://github.com/alltuner/vibetuner/issues/1775)) ([d1254c9](https://github.com/alltuner/vibetuner/commit/d1254c9e2c8e54e605ebbef1eca7496b17782cfd))
* sync llms.txt, llms-full.txt, and frontend rules with htmx beta3 ([#1776](https://github.com/alltuner/vibetuner/issues/1776)) ([b486470](https://github.com/alltuner/vibetuner/commit/b48647055f47d6a0f6f92987456ecb7ca8ac7f08))

## [10.10.0](https://github.com/alltuner/vibetuner/compare/v10.9.0...v10.10.0) (2026-05-06)


### Features

* **ci:** make all publish jobs idempotent on duplicate versions ([#1764](https://github.com/alltuner/vibetuner/issues/1764)) ([db945a8](https://github.com/alltuner/vibetuner/commit/db945a8cd8919d4fa2dfc9b552db87b467372389))


### Bug Fixes

* **ci:** expose jinja-needed as plan-release job output ([#1762](https://github.com/alltuner/vibetuner/issues/1762)) ([a69a464](https://github.com/alltuner/vibetuner/commit/a69a46461ca5d2cd6671d582063d7c4f1329b79b))
* **ci:** make deps-pr cleanup robust and PR self-documenting ([#1768](https://github.com/alltuner/vibetuner/issues/1768)) ([8dfbd4c](https://github.com/alltuner/vibetuner/commit/8dfbd4c3d5a89872af5dec509028d4202c65dec5))


### Miscellaneous Chores

* update deps 2026-05-06 ([d8cf79f](https://github.com/alltuner/vibetuner/commit/d8cf79fa980faac3692f0a11547600f268b0575d))


### Documentation Updates

* note stale-CI-on-release-PR wart and the App-token escape hatch ([#1766](https://github.com/alltuner/vibetuner/issues/1766)) ([8bbcf3c](https://github.com/alltuner/vibetuner/commit/8bbcf3cfdb7d23ea324f045cc5756ad6d6f0bd53))
* note tailwind v4 config.css watch quirk in template AGENTS.md ([#1765](https://github.com/alltuner/vibetuner/issues/1765)) ([6f2602a](https://github.com/alltuner/vibetuner/commit/6f2602a3707ebb556f831dcdd8cea6c183671e7a))
* sync references to today's package + dev-loop changes ([#1769](https://github.com/alltuner/vibetuner/issues/1769)) ([5cb2d0a](https://github.com/alltuner/vibetuner/commit/5cb2d0ab0bc2e56db6a0e8d77015021f7581413f))

## [10.9.0](https://github.com/alltuner/vibetuner/compare/v10.8.5...v10.9.0) (2026-05-06)


### Features

* docker compose up --watch dev iteration + @alltuner/vibetuner-jinja package ([#1759](https://github.com/alltuner/vibetuner/issues/1759)) ([8cb3ebe](https://github.com/alltuner/vibetuner/commit/8cb3ebe90f78ea9c35428f836b8bdd8c344ccf63))


### Bug Fixes

* **release:** track vibetuner-jinja/package.json in extra-files ([#1761](https://github.com/alltuner/vibetuner/issues/1761)) ([3a8ab41](https://github.com/alltuner/vibetuner/commit/3a8ab41f614ecf2156ad2ece43bd9b23fa73eb3e))

## [10.8.5](https://github.com/alltuner/vibetuner/compare/v10.8.4...v10.8.5) (2026-05-06)


### CI/CD Changes

* stop plan-release crashing on empty grep counts ([#1755](https://github.com/alltuner/vibetuner/issues/1755)) ([ad3dfc8](https://github.com/alltuner/vibetuner/commit/ad3dfc817ddd5d79a4441f3b349b570af7ecb5f8))

## [10.8.4](https://github.com/alltuner/vibetuner/compare/v10.8.3...v10.8.4) (2026-05-06)


### Bug Fixes

* reserve scrollbar gutter to prevent horizontal layout shift ([#1744](https://github.com/alltuner/vibetuner/issues/1744)) ([6878bf6](https://github.com/alltuner/vibetuner/commit/6878bf6a93867608fcceddc41007de2b0bfbf438))


### Miscellaneous Chores

* **deps:** bump cryptography from 47.0.0 to 48.0.0 ([#1751](https://github.com/alltuner/vibetuner/issues/1751)) ([6768455](https://github.com/alltuner/vibetuner/commit/6768455e59f06f729761fc7d584612fe0556c4bb))
* **deps:** bump cryptography from 47.0.0 to 48.0.0 in /vibetuner-py ([#1747](https://github.com/alltuner/vibetuner/issues/1747)) ([d5525d3](https://github.com/alltuner/vibetuner/commit/d5525d3223d57c3eb792f83cdb3dcc701b2e2ba7))
* **deps:** bump resend from 2.29.0 to 2.30.0 ([#1750](https://github.com/alltuner/vibetuner/issues/1750)) ([dfcd20b](https://github.com/alltuner/vibetuner/commit/dfcd20ba70fac92b395351ebe6000cbdc2a35d8f))
* **deps:** bump resend from 2.29.0 to 2.30.0 in /vibetuner-py ([#1749](https://github.com/alltuner/vibetuner/issues/1749)) ([a724ba1](https://github.com/alltuner/vibetuner/commit/a724ba1550245d6fde878ff2a099096223726ad4))
* **deps:** bump rumdl from 0.1.87 to 0.1.88 ([#1752](https://github.com/alltuner/vibetuner/issues/1752)) ([aa9d738](https://github.com/alltuner/vibetuner/commit/aa9d738d25549c538bf34f954efa6cf36215b6ed))
* **deps:** bump rumdl from 0.1.87 to 0.1.88 in /vibetuner-py ([#1748](https://github.com/alltuner/vibetuner/issues/1748)) ([ff2a8cc](https://github.com/alltuner/vibetuner/commit/ff2a8cc872a609f41bc67f45d0c8080f7acf48ec))
* **deps:** drop lint-po git pin in favor of PyPI 0.1.5 ([#1745](https://github.com/alltuner/vibetuner/issues/1745)) ([add3c9b](https://github.com/alltuner/vibetuner/commit/add3c9b6d57eb9d6798156321661ef9350dedb45))
* **deps:** update mongo docker tag to v8.3 ([#1753](https://github.com/alltuner/vibetuner/issues/1753)) ([1cb20d0](https://github.com/alltuner/vibetuner/commit/1cb20d0eac915a9a925ad93f6744702d2bb06385))
* update deps 2026-05-06 ([fb303df](https://github.com/alltuner/vibetuner/commit/fb303df54ca722ccc72c059521c8ab731633d485))

## [10.8.3](https://github.com/alltuner/vibetuner/compare/v10.8.2...v10.8.3) (2026-05-04)


### Miscellaneous Chores

* update deps 2026-05-04 ([d345d46](https://github.com/alltuner/vibetuner/commit/d345d464c24e0f85439037859f2c1f136a7db140))

## [10.8.2](https://github.com/alltuner/vibetuner/compare/v10.8.1...v10.8.2) (2026-05-04)


### Documentation Updates

* standardize README to alltuner brand structure ([#1738](https://github.com/alltuner/vibetuner/issues/1738)) ([3ba3886](https://github.com/alltuner/vibetuner/commit/3ba388614011f3a936b99616e5c440e6f09eae40))

## [10.8.1](https://github.com/alltuner/vibetuner/compare/v10.8.0...v10.8.1) (2026-05-03)


### Miscellaneous Chores

* **deps:** bump click from 8.3.2 to 8.3.3 in /vibetuner-py ([#1729](https://github.com/alltuner/vibetuner/issues/1729)) ([222553a](https://github.com/alltuner/vibetuner/commit/222553aa1cd7a68819631ed3c1067f171dcd3339))
* **deps:** bump gitpython from 3.1.47 to 3.1.48 in /vibetuner-py ([#1732](https://github.com/alltuner/vibetuner/issues/1732)) ([71613d5](https://github.com/alltuner/vibetuner/commit/71613d5189429d68d4456af891e8550cfee9f74f))
* **deps:** bump mailjet-rest from 1.5.1 to 1.6.0 in /vibetuner-py ([#1728](https://github.com/alltuner/vibetuner/issues/1728)) ([a85c5c3](https://github.com/alltuner/vibetuner/commit/a85c5c3f3ed4230ebadefd2514c911d6da94e65d))
* **deps:** bump ruff from 0.15.11 to 0.15.12 in /vibetuner-py ([#1731](https://github.com/alltuner/vibetuner/issues/1731)) ([07fc245](https://github.com/alltuner/vibetuner/commit/07fc24581b34beafb0d15012c67a3e0d7d17c1cb))
* **deps:** bump ty from 0.0.32 to 0.0.33 in /vibetuner-py ([#1730](https://github.com/alltuner/vibetuner/issues/1730)) ([7106995](https://github.com/alltuner/vibetuner/commit/71069951ce4a37cedce85f8086675ab5ef1517a9))
* update dep versions ([#1737](https://github.com/alltuner/vibetuner/issues/1737)) ([f3021dd](https://github.com/alltuner/vibetuner/commit/f3021dd53bcd06471f4c576824482eeed49edb28))


### CI/CD Changes

* allow revert as a conventional PR title type ([#1736](https://github.com/alltuner/vibetuner/issues/1736)) ([1fb0ae2](https://github.com/alltuner/vibetuner/commit/1fb0ae2448333d275f8de716f29c6cc774deaeae))

## [10.8.0](https://github.com/alltuner/vibetuner/compare/v10.7.0...v10.8.0) (2026-04-28)


### Features

* add BrandSettings env-var surface for favicon and email branding ([#1720](https://github.com/alltuner/vibetuner/issues/1720)) ([3d22717](https://github.com/alltuner/vibetuner/commit/3d22717636a99365ccbce1ccde27e5562bcc70f1))
* i18n primitives for per-tenant locale flows ([#1718](https://github.com/alltuner/vibetuner/issues/1718)) ([177fe5e](https://github.com/alltuner/vibetuner/commit/177fe5ea44010b94219e15d56c45d46b6b805dd3))


### Bug Fixes

* restore gettext plural-form support in lint-po ([#1725](https://github.com/alltuner/vibetuner/issues/1725)) ([fe0dacb](https://github.com/alltuner/vibetuner/commit/fe0dacbb5a49bd0f9fd8dcb2f7483524ccf38cdb))
* **template:** scope babel.cfg python extraction to src/ ([#1722](https://github.com/alltuner/vibetuner/issues/1722)) ([b729964](https://github.com/alltuner/vibetuner/commit/b729964b53bc3e017ab7d6b7125fd833f53bec61))
* theme default screens with DaisyUI semantic tokens ([#1714](https://github.com/alltuner/vibetuner/issues/1714)) ([4467168](https://github.com/alltuner/vibetuner/commit/4467168536e5570b330acabc5b692d3c7f7e3613))


### Performance Improvements

* **testing:** share MongoDB across vibetuner_db tests ([#1726](https://github.com/alltuner/vibetuner/issues/1726)) ([c9064e4](https://github.com/alltuner/vibetuner/commit/c9064e407d72df057b12d6955d9e825e7853c3ec))


### Miscellaneous Chores

* **py:** use PEP 639 SPDX license expression ([#1727](https://github.com/alltuner/vibetuner/issues/1727)) ([855f9f4](https://github.com/alltuner/vibetuner/commit/855f9f4237e79173d7550abf5374447ecdc0838c))


### Documentation Updates

* **i18n:** clarify locale_names vs language_picker overlap ([#1723](https://github.com/alltuner/vibetuner/issues/1723)) ([87733bd](https://github.com/alltuner/vibetuner/commit/87733bde7549c8fe777c2793665bd7418936d8c5))
* **template:** document i18n primitives in scaffolded agent rules ([#1724](https://github.com/alltuner/vibetuner/issues/1724)) ([27a3b98](https://github.com/alltuner/vibetuner/commit/27a3b98c815b23486211f4d636a7070b2ed12446))

## [10.7.0](https://github.com/alltuner/vibetuner/compare/v10.6.0...v10.7.0) (2026-04-28)


### Features

* add Cloudflare Email Service provider ([#1709](https://github.com/alltuner/vibetuner/issues/1709)) ([1107c66](https://github.com/alltuner/vibetuner/commit/1107c66b7945c36322f4bfa34b34926d4d50136e))
* skeleton extension points (blocks + context vars) ([#1713](https://github.com/alltuner/vibetuner/issues/1713)) ([ff9c5ca](https://github.com/alltuner/vibetuner/commit/ff9c5cae4420d5950e00f4f711cd329c121ee3fe))


### Bug Fixes

* /health/ready crashed on stale settings.mailjet_api_key reference ([#1711](https://github.com/alltuner/vibetuner/issues/1711)) ([98f2b44](https://github.com/alltuner/vibetuner/commit/98f2b445b8ae48497505e440c02a9580a39b20e0))

## [10.6.0](https://github.com/alltuner/vibetuner/compare/v10.5.0...v10.6.0) (2026-04-28)


### Features

* enforce CSP in debug by default with opt-out flag ([#1702](https://github.com/alltuner/vibetuner/issues/1702)) ([2d939ea](https://github.com/alltuner/vibetuner/commit/2d939eafa8abd261b3e3b371f4a1dcb7ac06750c))
* per-tenant theming via runtime CSS-variable injection ([#1707](https://github.com/alltuner/vibetuner/issues/1707)) ([6a44e6c](https://github.com/alltuner/vibetuner/commit/6a44e6c7e643c29e55f98075a698b43a368ad2be))


### Miscellaneous Chores

* add `vibetuner core-templates-path` CLI for setup-tw-sources ([#1708](https://github.com/alltuner/vibetuner/issues/1708)) ([b095d32](https://github.com/alltuner/vibetuner/commit/b095d322e9d384fdd9bb2a8160f20fdf8f30d917))
* **deps:** bump gitpython from 3.1.46 to 3.1.47 ([#1689](https://github.com/alltuner/vibetuner/issues/1689)) ([b44149d](https://github.com/alltuner/vibetuner/commit/b44149da4c92de0aea32b25fd0e776dcc0dc1a3f))
* **deps:** bump gitpython from 3.1.46 to 3.1.47 in /vibetuner-py ([#1688](https://github.com/alltuner/vibetuner/issues/1688)) ([14aaf96](https://github.com/alltuner/vibetuner/commit/14aaf96b51235318a199106b232f29560c4f6d05))

## [10.5.0](https://github.com/alltuner/vibetuner/compare/v10.4.7...v10.5.0) (2026-04-24)


### Features

* **scaffolding:** reorder deps-scaffolding-pr and add deps-scaffolding variant ([#1686](https://github.com/alltuner/vibetuner/issues/1686)) ([5134f11](https://github.com/alltuner/vibetuner/commit/5134f11c77f9f4d1a5d40a2b74686ab8bab6cb4c))


### Miscellaneous Chores

* include commit authors in release-please changelog ([#1684](https://github.com/alltuner/vibetuner/issues/1684)) ([63c6402](https://github.com/alltuner/vibetuner/commit/63c6402fb9870715f72dffd5bdf00f0c9848d781))


### CI/CD Changes

* simplify template release workflow and clean actionlint warnings ([#1687](https://github.com/alltuner/vibetuner/issues/1687)) ([bbd5b59](https://github.com/alltuner/vibetuner/commit/bbd5b595b06125ab5c70e18902b6faf84ca7d890))

## [10.4.7](https://github.com/alltuner/vibetuner/compare/v10.4.6...v10.4.7) (2026-04-24)


### Miscellaneous Chores

* **deps:** bump rumdl from 0.1.77 to 0.1.78 in /vibetuner-py ([#1680](https://github.com/alltuner/vibetuner/issues/1680)) ([50fc356](https://github.com/alltuner/vibetuner/commit/50fc3561c73ffa32e3c5a8d3ba8ec3a17f454c3e))
* **deps:** update astral-sh/setup-uv action to v8 ([#1671](https://github.com/alltuner/vibetuner/issues/1671)) ([5272abd](https://github.com/alltuner/vibetuner/commit/5272abd16f831119292ff2f95faea6bbf63eb867))
* **deps:** update googleapis/release-please-action action to v5 ([#1681](https://github.com/alltuner/vibetuner/issues/1681)) ([0417e51](https://github.com/alltuner/vibetuner/commit/0417e5138c511767c991e87960cd0624eeffc664))

## [10.4.6](https://github.com/alltuner/vibetuner/compare/v10.4.5...v10.4.6) (2026-04-21)


### Bug Fixes

* **deps:** update dependency htmx.org to v4.0.0-beta2 ([#1663](https://github.com/alltuner/vibetuner/issues/1663)) ([aaea3da](https://github.com/alltuner/vibetuner/commit/aaea3da11c5dfe1c0585ee21c5a6c6617205d875))
* relax pydantic-extra-types pin to 2.11.1 ([#1678](https://github.com/alltuner/vibetuner/issues/1678)) ([9a9f8f1](https://github.com/alltuner/vibetuner/commit/9a9f8f192aa03e8f27b403b067ec5e9d88c5baed))


### Miscellaneous Chores

* **deps:** bump actions/upload-pages-artifact from 4 to 5 ([#1664](https://github.com/alltuner/vibetuner/issues/1664)) ([c702119](https://github.com/alltuner/vibetuner/commit/c702119a0607fb6214fb524dd50f4aab4aa38e71))
* **deps:** bump authlib from 1.6.9 to 1.6.11 ([#1675](https://github.com/alltuner/vibetuner/issues/1675)) ([7cb5629](https://github.com/alltuner/vibetuner/commit/7cb562938d86fd618e533ff0687a56248f33e40d))
* **deps:** bump authlib from 1.6.9 to 1.6.11 in /vibetuner-py ([#1674](https://github.com/alltuner/vibetuner/issues/1674)) ([d97172c](https://github.com/alltuner/vibetuner/commit/d97172c9acd9386c2e2c1469f09d2af797bb54a6))
* **deps:** bump resend from 2.27.0 to 2.28.0 in /vibetuner-py ([#1666](https://github.com/alltuner/vibetuner/issues/1666)) ([b9ef0d7](https://github.com/alltuner/vibetuner/commit/b9ef0d7aac773a17e1c4de4ee7b7cf303daa5d40))
* **deps:** bump rumdl from 0.1.70 to 0.1.72 in /vibetuner-py ([#1669](https://github.com/alltuner/vibetuner/issues/1669)) ([5548e4b](https://github.com/alltuner/vibetuner/commit/5548e4ba65e15fe72d0161f811745f84af8c48c1))
* **deps:** bump types-authlib from 1.6.9.20260408 to 1.6.10.20260414 in /vibetuner-py ([#1665](https://github.com/alltuner/vibetuner/issues/1665)) ([2b6cd4e](https://github.com/alltuner/vibetuner/commit/2b6cd4e1cc9b5256b123b933c91f62939078620a))
* update deps 2026-04-21 ([bed24bb](https://github.com/alltuner/vibetuner/commit/bed24bb9bed68a4207b3d816f7d24428865fbac6))


### CI/CD Changes

* skip claude-review for dependabot and renovate PRs ([#1677](https://github.com/alltuner/vibetuner/issues/1677)) ([c098624](https://github.com/alltuner/vibetuner/commit/c098624b434d6cc5000df928ff617b3231e5a336))

## [10.4.5](https://github.com/alltuner/vibetuner/compare/v10.4.4...v10.4.5) (2026-04-13)


### Bug Fixes

* remove stale run scripts for coding agents ([#1658](https://github.com/alltuner/vibetuner/issues/1658)) ([3b8d880](https://github.com/alltuner/vibetuner/commit/3b8d880f919cbb32b087fb990495d567a28d8f03))

## [10.4.4](https://github.com/alltuner/vibetuner/compare/v10.4.3...v10.4.4) (2026-04-12)


### Bug Fixes

* preserve entry_points.txt in Dockerfile venv cleanup ([#1655](https://github.com/alltuner/vibetuner/issues/1655)) ([5d18964](https://github.com/alltuner/vibetuner/commit/5d18964907f639b8a1a6af33a008a10c95022745))

## [10.4.3](https://github.com/alltuner/vibetuner/compare/v10.4.2...v10.4.3) (2026-04-09)


### Bug Fixes

* checkout release tag before reading project config in docker workflow ([#1651](https://github.com/alltuner/vibetuner/issues/1651)) ([3d14a0e](https://github.com/alltuner/vibetuner/commit/3d14a0e081c038d4e6052325f786107316ad8f72))


### Miscellaneous Chores

* update deps 2026-04-09 ([e963d59](https://github.com/alltuner/vibetuner/commit/e963d596a1860cffa576f316d8717a22b4eca1f3))

## [10.4.2](https://github.com/alltuner/vibetuner/compare/v10.4.1...v10.4.2) (2026-04-09)


### Bug Fixes

* docker workflow fires on every main push and reads config from wrong ref ([#1648](https://github.com/alltuner/vibetuner/issues/1648)) ([d10abed](https://github.com/alltuner/vibetuner/commit/d10abedbaeecd48fdcc59f5d1ac73d8da9a8f49f))

## [10.4.1](https://github.com/alltuner/vibetuner/compare/v10.4.0...v10.4.1) (2026-04-09)


### Bug Fixes

* clarify boundary comments in scaffolded config files ([#1644](https://github.com/alltuner/vibetuner/issues/1644)) ([371fb61](https://github.com/alltuner/vibetuner/commit/371fb61b2d293e5ab2689629083d3319590af344))

## [10.4.0](https://github.com/alltuner/vibetuner/compare/v10.3.3...v10.4.0) (2026-04-09)


### Features

* scaffold Docker build workflow for self-hosted runners ([#1640](https://github.com/alltuner/vibetuner/issues/1640)) ([cb0761c](https://github.com/alltuner/vibetuner/commit/cb0761c59d35125de25e67bc1d1decf91adbe557))


### Bug Fixes

* declare default network in compose.prod.yml for buildx bake ([#1636](https://github.com/alltuner/vibetuner/issues/1636)) ([1207ca6](https://github.com/alltuner/vibetuner/commit/1207ca696553b5367aae17bea0c6f75a684d54cf))
* initialize runtime config cache in worker base_lifespan ([#1639](https://github.com/alltuner/vibetuner/issues/1639)) ([c5f9b22](https://github.com/alltuner/vibetuner/commit/c5f9b224a298d1f2849e3a70d6e0e3b79a3526b3))
* make env_file optional in compose.prod.yml for CI builds ([#1631](https://github.com/alltuner/vibetuner/issues/1631)) ([1312d14](https://github.com/alltuner/vibetuner/commit/1312d148deb22320bf28de793668acdb954a487e))
* restore .dockerignore removed with Docker CI workflow ([#1628](https://github.com/alltuner/vibetuner/issues/1628)) ([88cf1d0](https://github.com/alltuner/vibetuner/commit/88cf1d08ec687c92f7a3afcb74d27a2c6989f5ce))


### Miscellaneous Chores

* **deps:** bump cryptography from 46.0.6 to 46.0.7 ([#1634](https://github.com/alltuner/vibetuner/issues/1634)) ([c5df762](https://github.com/alltuner/vibetuner/commit/c5df762cac9955eb6417731869504b3434cc46ce))
* **deps:** bump cryptography from 46.0.6 to 46.0.7 in /vibetuner-py ([#1633](https://github.com/alltuner/vibetuner/issues/1633)) ([da0df92](https://github.com/alltuner/vibetuner/commit/da0df920e634ddc4b62d6b84559ad4bc3384bfa6))
* **deps:** update dependency cryptography to v46.0.7 [security] ([#1635](https://github.com/alltuner/vibetuner/issues/1635)) ([74427f3](https://github.com/alltuner/vibetuner/commit/74427f303128bf1fb46905faaba52183a40c087e))
* **deps:** update docker/setup-buildx-action action to v4 ([#1641](https://github.com/alltuner/vibetuner/issues/1641)) ([da757b4](https://github.com/alltuner/vibetuner/commit/da757b4d095fb3bebcf28bb718eef9124e197e1e))
* **deps:** update docker/setup-qemu-action action to v4 ([#1642](https://github.com/alltuner/vibetuner/issues/1642)) ([59d71ec](https://github.com/alltuner/vibetuner/commit/59d71ec19cadb24a8e517b65d01b1071e6852f54))

## [10.3.3](https://github.com/alltuner/vibetuner/compare/v10.3.2...v10.3.3) (2026-04-08)


### Miscellaneous Chores

* remove CI Docker build workflow from scaffolding template ([#1626](https://github.com/alltuner/vibetuner/issues/1626)) ([63db9c7](https://github.com/alltuner/vibetuner/commit/63db9c7ea21f1c15026e983c81376b514267b6c8))

## [10.3.2](https://github.com/alltuner/vibetuner/compare/v10.3.1...v10.3.2) (2026-04-08)


### Bug Fixes

* trigger Docker workflow on version tag push instead of release event ([#1622](https://github.com/alltuner/vibetuner/issues/1622)) ([7896364](https://github.com/alltuner/vibetuner/commit/7896364234894c16bb713a18e873b0712dfe0715))
* trigger Docker workflow via workflow_run instead of release event ([#1624](https://github.com/alltuner/vibetuner/issues/1624)) ([c432b8b](https://github.com/alltuner/vibetuner/commit/c432b8b60ea64855d61c6d5505124a08284cfed4))

## [10.3.1](https://github.com/alltuner/vibetuner/compare/v10.3.0...v10.3.1) (2026-04-08)


### Bug Fixes

* add trailing newline to docker.yml.j2 template output ([#1619](https://github.com/alltuner/vibetuner/issues/1619)) ([e26f533](https://github.com/alltuner/vibetuner/commit/e26f533446c48478a93e42d08d10fc222a742f29))
* bump actions/checkout to v6 in docker.yml.j2 template ([#1621](https://github.com/alltuner/vibetuner/issues/1621)) ([5cd699b](https://github.com/alltuner/vibetuner/commit/5cd699b30749de14119aaeaad65651a8e1b773ec))

## [10.3.0](https://github.com/alltuner/vibetuner/compare/v10.2.1...v10.3.0) (2026-04-08)


### Features

* add CI Docker build and push workflow to scaffolding ([#1615](https://github.com/alltuner/vibetuner/issues/1615)) ([90fabab](https://github.com/alltuner/vibetuner/commit/90fababaa87d6dcc07684d1656be53209b975cca))


### Bug Fixes

* locale_selector reads stripped path, set-language ignores session ([#1610](https://github.com/alltuner/vibetuner/issues/1610)) ([0859f7f](https://github.com/alltuner/vibetuner/commit/0859f7f58dd4ba9151d7cee3f0030b595fbe49d6))
* pin claude-code-action to v1.0.88 to avoid symlink ENOENT bug ([#1613](https://github.com/alltuner/vibetuner/issues/1613)) ([b8846bb](https://github.com/alltuner/vibetuner/commit/b8846bb84d6958e468272f2201d9e5f238c89f7f))
* use PyPI package for lint-po instead of git+https ([#1609](https://github.com/alltuner/vibetuner/issues/1609)) ([12fa28a](https://github.com/alltuner/vibetuner/commit/12fa28aaae5726280015dd028b2c459256926682))


### Miscellaneous Chores

* **deps:** bump pytest from 9.0.2 to 9.0.3 in /vibetuner-py ([#1605](https://github.com/alltuner/vibetuner/issues/1605)) ([c99e9f3](https://github.com/alltuner/vibetuner/commit/c99e9f3575a8800f0ecdb5babaf63389e07a275e))
* remove /update-scaffolding skill from scaffolded projects ([#1617](https://github.com/alltuner/vibetuner/issues/1617)) ([d4dd174](https://github.com/alltuner/vibetuner/commit/d4dd1748068ee83aa39e6a5c279dbbaad115b239))

## [10.2.1](https://github.com/alltuner/vibetuner/compare/v10.2.0...v10.2.1) (2026-04-07)


### Miscellaneous Chores

* update build deps ([#1604](https://github.com/alltuner/vibetuner/issues/1604)) ([6377007](https://github.com/alltuner/vibetuner/commit/6377007dd4fb1afb356c6624a9f4bd28d8dae9f0))
* update deps 2026-04-07 ([0c5bab4](https://github.com/alltuner/vibetuner/commit/0c5bab4044ccf7b46a089269c9999f7dedc05942))

## [10.2.0](https://github.com/alltuner/vibetuner/compare/v10.1.1...v10.2.0) (2026-04-07)


### Features

* add robust_cron decorator for cron tasks with retry and dead letter support ([#1592](https://github.com/alltuner/vibetuner/issues/1592)) ([e03ee69](https://github.com/alltuner/vibetuner/commit/e03ee6971d88bbd76b71f2be716833663c95762b))


### Documentation Updates

* document recent features across docs site, llms.txt, and AGENTS.md ([#1597](https://github.com/alltuner/vibetuner/issues/1597)) ([2483cec](https://github.com/alltuner/vibetuner/commit/2483cec3abf2a75b5464c511f77590e32f47c3ed))
* split template AGENTS.md into modular rules, add issue-filing and doc requirements ([#1600](https://github.com/alltuner/vibetuner/issues/1600)) ([ab29f58](https://github.com/alltuner/vibetuner/commit/ab29f5861b6c6c1d6fd18e1a4517aa5259edf185))

## [10.1.1](https://github.com/alltuner/vibetuner/compare/v10.1.0...v10.1.1) (2026-04-07)


### Bug Fixes

* refresh stale cache in RuntimeConfig.get() and get_all_config() ([#1589](https://github.com/alltuner/vibetuner/issues/1589)) ([91cb4bc](https://github.com/alltuner/vibetuner/commit/91cb4bc0bdd9503634654a0ba5362dfcdd4299d4))

## [10.1.0](https://github.com/alltuner/vibetuner/compare/v10.0.0...v10.1.0) (2026-04-07)


### Features

* add CLI commands for managing runtime config values ([#1587](https://github.com/alltuner/vibetuner/issues/1587)) ([ee48710](https://github.com/alltuner/vibetuner/commit/ee487100cb7f4866438c39df17999d59289ab679))


### Miscellaneous Chores

* **deps:** update dependency @alltuner/vibetuner to v10 ([#1580](https://github.com/alltuner/vibetuner/issues/1580)) ([7904469](https://github.com/alltuner/vibetuner/commit/79044697be017de529ab8247aa395521dc78ac0c))


### Documentation Updates

* clarify OAuthProviderAppModel as general-purpose encrypted credential store ([#1584](https://github.com/alltuner/vibetuner/issues/1584)) ([4db3177](https://github.com/alltuner/vibetuner/commit/4db31778a51f05b4e3aff5e6dac6cfa4ff299167))

## [10.0.0](https://github.com/alltuner/vibetuner/compare/v9.18.1...v10.0.0) (2026-04-06)


### ⚠ BREAKING CHANGES

* replace static debug token with HMAC-signed magic links ([#1578](https://github.com/alltuner/vibetuner/issues/1578))

### Features

* replace static debug token with HMAC-signed magic links ([#1578](https://github.com/alltuner/vibetuner/issues/1578)) ([92bdb3b](https://github.com/alltuner/vibetuner/commit/92bdb3b7a7a99a36cd21f8ff7fd66b55ce3e6172))


### Bug Fixes

* **deps:** update dependency htmx.org to v4.0.0-beta1 ([#1569](https://github.com/alltuner/vibetuner/issues/1569)) ([05bc72f](https://github.com/alltuner/vibetuner/commit/05bc72fdc8262c7f253eb9c51f0763eddc5ba860))
* improve MongoDB connection error handling during startup ([#1573](https://github.com/alltuner/vibetuner/issues/1573)) ([c958073](https://github.com/alltuner/vibetuner/commit/c958073b83e433c892ffc3c93dbaec92306bc6b0))
* reset MongoDB client in vibetuner_db fixture teardown ([#1576](https://github.com/alltuner/vibetuner/issues/1576)) ([e7083e8](https://github.com/alltuner/vibetuner/commit/e7083e8270098b32eb411ca13ded3f6fbc9e0647))
* update robust_task middleware for streaq TaskContext rename ([#1577](https://github.com/alltuner/vibetuner/issues/1577)) ([0cb6180](https://github.com/alltuner/vibetuner/commit/0cb6180eaa70bcd315694bc41a40637222d90a33))


### Miscellaneous Chores

* sync workspace hooks with template improvements ([#1570](https://github.com/alltuner/vibetuner/issues/1570)) ([b7e1bbc](https://github.com/alltuner/vibetuner/commit/b7e1bbc74876b26283eac53e01e9a3b6861c0247))


### Documentation Updates

* update htmx migration guide for 4.0.0-beta1 and remove stale config ([#1572](https://github.com/alltuner/vibetuner/issues/1572)) ([6fffe3d](https://github.com/alltuner/vibetuner/commit/6fffe3d6d3da6b55c99ea3cadae0babd49d3b7d6))

## [9.18.1](https://github.com/alltuner/vibetuner/compare/v9.18.0...v9.18.1) (2026-04-05)


### Bug Fixes

* handle pre-encrypted data and missing in-memory key in crypto set-key ([#1566](https://github.com/alltuner/vibetuner/issues/1566)) ([c86dc61](https://github.com/alltuner/vibetuner/commit/c86dc61a9cc002e59654f56c4ffd0f8534f201d8))
* make decrypt_or_passthrough resilient to decryption failures ([#1567](https://github.com/alltuner/vibetuner/issues/1567)) ([54a00a0](https://github.com/alltuner/vibetuner/commit/54a00a0c040d821a4d218767493483926d41fda5))
* rename underscore-prefixed Beanie event hooks so they actually fire ([#1568](https://github.com/alltuner/vibetuner/issues/1568)) ([cf2b0f0](https://github.com/alltuner/vibetuner/commit/cf2b0f0d2096ab96877fe03a2bd225355e0ef57b))


### Documentation Updates

* document pymongo migration - get_pymongo_collection() replaces get_motor_collection() ([#1562](https://github.com/alltuner/vibetuner/issues/1562)) ([9bc12d3](https://github.com/alltuner/vibetuner/commit/9bc12d3f6a4927828ee210f04f48083c64f62a63))

## [9.18.0](https://github.com/alltuner/vibetuner/compare/v9.17.4...v9.18.0) (2026-04-04)


### Features

* encrypt is_secret config values at rest using EncryptedStr ([#1557](https://github.com/alltuner/vibetuner/issues/1557)) ([9ced851](https://github.com/alltuner/vibetuner/commit/9ced85126a5811cd6c8f682f9e595df86ec97fa2))

## [9.17.4](https://github.com/alltuner/vibetuner/compare/v9.17.3...v9.17.4) (2026-04-02)


### Bug Fixes

* document CSP nonce auto-injection and expose csp_nonce template variable ([#1547](https://github.com/alltuner/vibetuner/issues/1547)) ([207d0a1](https://github.com/alltuner/vibetuner/commit/207d0a16835fce2ded3a8430182b0005a1a62efb))


### Code Refactoring

* use vibetuner.logging instead of stdlib logging in middleware ([#1549](https://github.com/alltuner/vibetuner/issues/1549)) ([81f4216](https://github.com/alltuner/vibetuner/commit/81f4216aac42ad3f638073e70345c19a29636fc5))

## [9.17.3](https://github.com/alltuner/vibetuner/compare/v9.17.2...v9.17.3) (2026-04-02)


### Bug Fixes

* add localhost:5050 default for DOCKER_REGISTRY and drop copier question ([#1545](https://github.com/alltuner/vibetuner/issues/1545)) ([231ef01](https://github.com/alltuner/vibetuner/commit/231ef01f3e78a1cbc3bd4648324bf8337daa2255))


### Code Refactoring

* remove managed_by label from compose.prod.yml ([#1543](https://github.com/alltuner/vibetuner/issues/1543)) ([8fb9658](https://github.com/alltuner/vibetuner/commit/8fb9658850ddc620501f40fe7877dbef62e84cc8))

## [9.17.2](https://github.com/alltuner/vibetuner/compare/v9.17.1...v9.17.2) (2026-04-02)


### Code Refactoring

* remove alltuner-specific infrastructure from compose.prod.yml ([#1541](https://github.com/alltuner/vibetuner/issues/1541)) ([d28fcb9](https://github.com/alltuner/vibetuner/commit/d28fcb90547fbba32bbe97ca55b550653b2ae3ec))

## [9.17.1](https://github.com/alltuner/vibetuner/compare/v9.17.0...v9.17.1) (2026-04-01)


### Bug Fixes

* allow CLI to run outside a project directory ([#1539](https://github.com/alltuner/vibetuner/issues/1539)) ([06900b3](https://github.com/alltuner/vibetuner/commit/06900b3f7df663c40c6177f4ea0666f419b9a3f2))

## [9.17.0](https://github.com/alltuner/vibetuner/compare/v9.16.0...v9.17.0) (2026-04-01)


### Features

* ergonomic way to include/exclude routes from OpenAPI schema ([#1517](https://github.com/alltuner/vibetuner/issues/1517)) ([fffd935](https://github.com/alltuner/vibetuner/commit/fffd9358560c3aade4df2c4a8e40f3f5c982468d))
* expose __version__ attribute on the vibetuner package ([#1514](https://github.com/alltuner/vibetuner/issues/1514)) ([6e0227f](https://github.com/alltuner/vibetuner/commit/6e0227fcc688638dc3b2d6cbc2229a0e1509ae05))


### Bug Fixes

* resolve .env relative to project root, not CWD ([#1526](https://github.com/alltuner/vibetuner/issues/1526)) ([2efea2b](https://github.com/alltuner/vibetuner/commit/2efea2b6138f6d90246674ed2aa4e6669846b651))


### Miscellaneous Chores

* **deps:** bump actions/configure-pages from 5 to 6 ([#1537](https://github.com/alltuner/vibetuner/issues/1537)) ([79fc6ff](https://github.com/alltuner/vibetuner/commit/79fc6ffa5c2b0cc2fa7f532ace1143070cef23b0))
* **deps:** bump actions/deploy-pages from 4 to 5 ([#1536](https://github.com/alltuner/vibetuner/issues/1536)) ([a12b595](https://github.com/alltuner/vibetuner/commit/a12b59515fc2b8b04cb29f88bfcd99d3d2db98bf))
* **deps:** bump cryptography from 46.0.5 to 46.0.6 ([#1531](https://github.com/alltuner/vibetuner/issues/1531)) ([a870761](https://github.com/alltuner/vibetuner/commit/a8707613ade7800a136f78d8cdabdf2d6879b856))
* **deps:** bump cryptography from 46.0.5 to 46.0.6 in /vibetuner-py ([#1532](https://github.com/alltuner/vibetuner/issues/1532)) ([ebe2640](https://github.com/alltuner/vibetuner/commit/ebe2640a124f57539cd0c870e8b501bc0c1245e6))
* **deps:** bump pygments from 2.19.2 to 2.20.0 ([#1534](https://github.com/alltuner/vibetuner/issues/1534)) ([3faddc3](https://github.com/alltuner/vibetuner/commit/3faddc3b0601b1a4b97c665c3447bfbed41effd0))
* **deps:** bump pygments from 2.19.2 to 2.20.0 in /vibetuner-py ([#1535](https://github.com/alltuner/vibetuner/issues/1535)) ([df049e5](https://github.com/alltuner/vibetuner/commit/df049e579ac4c433137d35f9a820f09307f0b935))
* **deps:** bump requests from 2.32.5 to 2.33.0 ([#1528](https://github.com/alltuner/vibetuner/issues/1528)) ([ee660ca](https://github.com/alltuner/vibetuner/commit/ee660ca9aed1e13a86b20c9d5df0892c3415f0b5))
* **deps:** bump requests from 2.32.5 to 2.33.0 in /vibetuner-py ([#1529](https://github.com/alltuner/vibetuner/issues/1529)) ([b0b78de](https://github.com/alltuner/vibetuner/commit/b0b78de8492a7b50afdac81fe8501dc57321aa2c))
* **deps:** bump resend from 2.25.0 to 2.26.0 in /vibetuner-py ([#1520](https://github.com/alltuner/vibetuner/issues/1520)) ([30f8260](https://github.com/alltuner/vibetuner/commit/30f8260552824e7006e76c4eb640fee32fc6e78c))
* **deps:** bump ruff from 0.15.6 to 0.15.7 in /vibetuner-py ([#1522](https://github.com/alltuner/vibetuner/issues/1522)) ([ad2bb09](https://github.com/alltuner/vibetuner/commit/ad2bb0914915162507073d8f0a804984d26915cf))
* **deps:** bump rumdl from 0.1.55 to 0.1.59 in /vibetuner-py ([#1521](https://github.com/alltuner/vibetuner/issues/1521)) ([4c0a926](https://github.com/alltuner/vibetuner/commit/4c0a926ae1cd9d2fc94be02d87db3ac900e37a01))
* **deps:** bump ty from 0.0.23 to 0.0.24 in /vibetuner-py ([#1523](https://github.com/alltuner/vibetuner/issues/1523)) ([a445a68](https://github.com/alltuner/vibetuner/commit/a445a6896620eeff62557d58523975add72f1573))
* **deps:** update actions/deploy-pages action to v5 ([#1527](https://github.com/alltuner/vibetuner/issues/1527)) ([855967b](https://github.com/alltuner/vibetuner/commit/855967b84c46ad249fe2a4d35f7c66f19e0f697d))
* **deps:** update dependency cryptography to v46.0.6 [security] ([#1533](https://github.com/alltuner/vibetuner/issues/1533)) ([f7cef4b](https://github.com/alltuner/vibetuner/commit/f7cef4b5eb3c6090b9ec547197c42e373cde2f80))
* **deps:** update dependency uv_build to &gt;=0.11,&lt;0.12 ([#1518](https://github.com/alltuner/vibetuner/issues/1518)) ([51528e9](https://github.com/alltuner/vibetuner/commit/51528e979d8f9c2fa685a8b0f637c50f5791032e))
* **deps:** update ghcr.io/astral-sh/uv docker tag to v0.11 ([#1519](https://github.com/alltuner/vibetuner/issues/1519)) ([26c03f9](https://github.com/alltuner/vibetuner/commit/26c03f990e86d6b29bec45ee3092bb93bac0644c))
* update dependencies and pre-commit hooks ([#1538](https://github.com/alltuner/vibetuner/issues/1538)) ([fbfe5c1](https://github.com/alltuner/vibetuner/commit/fbfe5c1204a15863480b3a14b9c341e89f16a63e))

## [9.16.0](https://github.com/alltuner/vibetuner/compare/v9.15.0...v9.16.0) (2026-03-19)


### Features

* add `now` and `today` as built-in Jinja template globals ([#1511](https://github.com/alltuner/vibetuner/issues/1511)) ([77251ac](https://github.com/alltuner/vibetuner/commit/77251acf632bc99072d5020499c07c6b6e30d290))

## [9.15.0](https://github.com/alltuner/vibetuner/compare/v9.14.0...v9.15.0) (2026-03-19)


### Features

* add public set_config() and support runtime config registration in VibetunerApp ([#1508](https://github.com/alltuner/vibetuner/issues/1508)) ([d0e732c](https://github.com/alltuner/vibetuner/commit/d0e732cb63bd034ab1966a65a33c216f9f5b1fa8))

## [9.14.0](https://github.com/alltuner/vibetuner/compare/v9.13.0...v9.14.0) (2026-03-19)


### Features

* soft delete support via Beanie's DocumentWithSoftDelete ([#1504](https://github.com/alltuner/vibetuner/issues/1504)) ([6babd47](https://github.com/alltuner/vibetuner/commit/6babd478ecad0587e522aca46b0f01f7f1b8f570))


### Documentation Updates

* document HTMX 4 event handling breaking changes and disable view transitions ([#1506](https://github.com/alltuner/vibetuner/issues/1506)) ([056b52d](https://github.com/alltuner/vibetuner/commit/056b52d18d5a9a326a2f97db98deb3f8df2fba59))
* document that Beanie Document.get() accepts plain strings ([#1501](https://github.com/alltuner/vibetuner/issues/1501)) ([900b519](https://github.com/alltuner/vibetuner/commit/900b51916d6bb1fe291ff8c5ffc0380feb00f1be))

## [9.13.0](https://github.com/alltuner/vibetuner/compare/v9.12.1...v9.13.0) (2026-03-19)


### Features

* generic encrypted field support for Beanie models ([#1498](https://github.com/alltuner/vibetuner/issues/1498)) ([2ce3db3](https://github.com/alltuner/vibetuner/commit/2ce3db3376d30e3e6048c20639096da4648a5f45))

## [9.12.1](https://github.com/alltuner/vibetuner/compare/v9.12.0...v9.12.1) (2026-03-19)


### Bug Fixes

* defer load_app_config() to prevent circular import on submodule access ([#1496](https://github.com/alltuner/vibetuner/issues/1496)) ([a12fbae](https://github.com/alltuner/vibetuner/commit/a12fbae7877f1f16c662699fa8920158ee649ffa))

## [9.12.0](https://github.com/alltuner/vibetuner/compare/v9.11.0...v9.12.0) (2026-03-19)


### Features

* add dedicated scopes field to OauthProviderModel ([#1493](https://github.com/alltuner/vibetuner/issues/1493)) ([875caa6](https://github.com/alltuner/vibetuner/commit/875caa6378258a6ae421157ab64e86bf117dc8be))


### Bug Fixes

* prevent browser password manager on OAuth app form ([#1492](https://github.com/alltuner/vibetuner/issues/1492)) ([f813873](https://github.com/alltuner/vibetuner/commit/f81387356723b9e1d56d23401d845619bc4bdc29))

## [9.11.0](https://github.com/alltuner/vibetuner/compare/v9.10.0...v9.11.0) (2026-03-19)


### Features

* add generic OAuth app capability detection interface ([#1485](https://github.com/alltuner/vibetuner/issues/1485)) ([2e4dfc0](https://github.com/alltuner/vibetuner/commit/2e4dfc064f959860fc57417b1bc73c6edab1e18b))
* encrypt OAuth client secrets at rest ([#1490](https://github.com/alltuner/vibetuner/issues/1490)) ([c325a3d](https://github.com/alltuner/vibetuner/commit/c325a3da9c84d685b79865eed934730ccaebada8))
* show DB-backed OAuth apps on the login page ([#1486](https://github.com/alltuner/vibetuner/issues/1486)) ([3431113](https://github.com/alltuner/vibetuner/commit/3431113d5b19516f9293cd5c03adffd9eed74c4f))


### Documentation Updates

* document env-var registration requirement for login page OAuth apps ([#1488](https://github.com/alltuner/vibetuner/issues/1488)) ([c9d9594](https://github.com/alltuner/vibetuner/commit/c9d959430f18607fbdb104803e0dd24a1acbafea))

## [9.10.0](https://github.com/alltuner/vibetuner/compare/v9.9.2...v9.10.0) (2026-03-18)


### Features

* allow registering OAuth providers without login routes ([#1481](https://github.com/alltuner/vibetuner/issues/1481)) ([048dd79](https://github.com/alltuner/vibetuner/commit/048dd7967da7409ca249be3b22f8dc44b396aefb))

## [9.9.2](https://github.com/alltuner/vibetuner/compare/v9.9.1...v9.9.2) (2026-03-18)


### Bug Fixes

* suppress browser password save prompt on OAuth app secret field ([#1478](https://github.com/alltuner/vibetuner/issues/1478)) ([e88a72a](https://github.com/alltuner/vibetuner/commit/e88a72a336b60d91c93786760a5378d730476955))

## [9.9.1](https://github.com/alltuner/vibetuner/compare/v9.9.0...v9.9.1) (2026-03-18)


### Documentation Updates

* add OAuth compliance_fix, DB-backed apps, and resolve_oauth_client ([#1475](https://github.com/alltuner/vibetuner/issues/1475)) ([96d40ca](https://github.com/alltuner/vibetuner/commit/96d40cab9dca5b9a3ac8d2821b455fd9d6509798))

## [9.9.0](https://github.com/alltuner/vibetuner/compare/v9.8.0...v9.9.0) (2026-03-18)


### Features

* OAuth compliance_fix, public resolve_oauth_client, htmx-ext-preload ([#1472](https://github.com/alltuner/vibetuner/issues/1472)) ([3abcd1e](https://github.com/alltuner/vibetuner/commit/3abcd1e001927e4d77e01ac29931fd89cee42786))


### Bug Fixes

* use bundled htmx 4 preload extension instead of htmx-ext-preload ([#1474](https://github.com/alltuner/vibetuner/issues/1474)) ([98476cc](https://github.com/alltuner/vibetuner/commit/98476cc15114f53ac388655414d150645144c09c))

## [9.8.0](https://github.com/alltuner/vibetuner/compare/v9.7.2...v9.8.0) (2026-03-18)


### Features

* database-backed OAuth app registry with multi-app-per-provider support ([#1466](https://github.com/alltuner/vibetuner/issues/1466)) ([73bf22b](https://github.com/alltuner/vibetuner/commit/73bf22bb5a2f2993e11dc70b5cce680a1726b7a9))
* link OAuthAccountModel to OAuthProviderApp via app_id ([#1468](https://github.com/alltuner/vibetuner/issues/1468)) ([5f22bbf](https://github.com/alltuner/vibetuner/commit/5f22bbf82e55c916e567508b72e988c3395a140f))


### Bug Fixes

* **deps:** update dependency htmx.org to v4.0.0-alpha8 ([#1452](https://github.com/alltuner/vibetuner/issues/1452)) ([1b884b8](https://github.com/alltuner/vibetuner/commit/1b884b8c771b2c5c08d5be41fd756d78558b22c2))


### Miscellaneous Chores

* **deps:** bump copier from 9.13.1 to 9.14.0 in /vibetuner-py ([#1458](https://github.com/alltuner/vibetuner/issues/1458)) ([ebb1395](https://github.com/alltuner/vibetuner/commit/ebb139509056ae93f24d7530508b5a6c0576219d))
* **deps:** bump htmx.org from 4.0.0-alpha7 to 4.0.0-alpha8 in /vibetuner-js ([#1459](https://github.com/alltuner/vibetuner/issues/1459)) ([63348f1](https://github.com/alltuner/vibetuner/commit/63348f18123e9343b225d6ffdf33575eb4919d8c))
* **deps:** bump resend from 2.23.0 to 2.24.0 in /vibetuner-py ([#1455](https://github.com/alltuner/vibetuner/issues/1455)) ([f0cf3a9](https://github.com/alltuner/vibetuner/commit/f0cf3a95dff15b6825e93f4308b6233fa5407386))
* **deps:** bump ruff from 0.15.5 to 0.15.6 in /vibetuner-py ([#1460](https://github.com/alltuner/vibetuner/issues/1460)) ([5b72696](https://github.com/alltuner/vibetuner/commit/5b726961c677a538ffb740e3513b68cd34859be7))
* **deps:** bump rumdl from 0.1.45 to 0.1.53 in /vibetuner-py ([#1457](https://github.com/alltuner/vibetuner/issues/1457)) ([6c3e671](https://github.com/alltuner/vibetuner/commit/6c3e671e1fc7b73b24fe61c39def5df0efe16804))
* **deps:** bump starlette-babel from 1.0.3 to 1.1.0 in /vibetuner-py ([#1456](https://github.com/alltuner/vibetuner/issues/1456)) ([9252f4d](https://github.com/alltuner/vibetuner/commit/9252f4d52c1bde8361bb9af1957059478658281b))


### Documentation Updates

* add support section and FUNDING.yml ([#1453](https://github.com/alltuner/vibetuner/issues/1453)) ([34518f5](https://github.com/alltuner/vibetuner/commit/34518f5ba7c8909a999da2af68c32dda3cd64e9d))

## [9.7.2](https://github.com/alltuner/vibetuner/compare/v9.7.1...v9.7.2) (2026-03-12)


### Bug Fixes

* avoid literal conflict markers in deps.justfile template ([#1450](https://github.com/alltuner/vibetuner/issues/1450)) ([7c4f0f8](https://github.com/alltuner/vibetuner/commit/7c4f0f86add601151ee9eb1c40992480f49d8a5f))
* disable djlint CSS/JS formatting to preserve Jinja delimiters ([#1451](https://github.com/alltuner/vibetuner/issues/1451)) ([57a6e8f](https://github.com/alltuner/vibetuner/commit/57a6e8f17dc378032c246c58ba35035e0d5b6750))
* set daemon=True on worker child processes to prevent orphans ([#1448](https://github.com/alltuner/vibetuner/issues/1448)) ([61777c7](https://github.com/alltuner/vibetuner/commit/61777c79a658e486b4129d9a11a50bccdb8a00ca))

## [9.7.1](https://github.com/alltuner/vibetuner/compare/v9.7.0...v9.7.1) (2026-03-12)


### Bug Fixes

* use correct emdash config schema ([#1446](https://github.com/alltuner/vibetuner/issues/1446)) ([81fbae7](https://github.com/alltuner/vibetuner/commit/81fbae7c4d22a6e122f3e05fc6e89fb51243b288))

## [9.7.0](https://github.com/alltuner/vibetuner/compare/v9.6.0...v9.7.0) (2026-03-11)


### Features

* add Emdash ADE integration ([#1443](https://github.com/alltuner/vibetuner/issues/1443)) ([6e6a3e5](https://github.com/alltuner/vibetuner/commit/6e6a3e5d5711ad9b02a32161738c8fb8b29223ed))


### Bug Fixes

* symlink .env in workspace hook instead of Emdash copy ([#1445](https://github.com/alltuner/vibetuner/issues/1445)) ([b1803e4](https://github.com/alltuner/vibetuner/commit/b1803e497e445e049e4191f8238114ac02dcd511))

## [9.6.0](https://github.com/alltuner/vibetuner/compare/v9.5.0...v9.6.0) (2026-03-11)


### Features

* add repo icon convention for Conductor integration ([#1438](https://github.com/alltuner/vibetuner/issues/1438)) ([1d6f5ed](https://github.com/alltuner/vibetuner/commit/1d6f5ed58b08631dc9a36cce5590324ffccdb200))


### Bug Fixes

* prevent orphaned granian workers on local-all shutdown ([#1442](https://github.com/alltuner/vibetuner/issues/1442)) ([be7552e](https://github.com/alltuner/vibetuner/commit/be7552e6ca042f55b5fca819d15b0181fbea48a6))

## [9.5.0](https://github.com/alltuner/vibetuner/compare/v9.4.0...v9.5.0) (2026-03-11)


### Features

* add Conductor and Superset workspace support for monorepo ([#1434](https://github.com/alltuner/vibetuner/issues/1434)) ([eb0137c](https://github.com/alltuner/vibetuner/commit/eb0137c909883c8ffd038ef752c099d15ea1c8d0))


### Bug Fixes

* prevent workspace-setup hooks from blocking worktree creation ([#1435](https://github.com/alltuner/vibetuner/issues/1435)) ([57aae6e](https://github.com/alltuner/vibetuner/commit/57aae6e78620124490458b9021beacd6bc2f4861))
* regenerate bun.lock files on release PR ([#1431](https://github.com/alltuner/vibetuner/issues/1431)) ([1a98b11](https://github.com/alltuner/vibetuner/commit/1a98b113759991c1da30bdde8700b42eb5aa6d9d))
* regenerate bun.lock in template release workflow ([#1433](https://github.com/alltuner/vibetuner/issues/1433)) ([39fa07f](https://github.com/alltuner/vibetuner/commit/39fa07fa54c0242c73cefb542bb43ac615e951b0))

## [9.4.0](https://github.com/alltuner/vibetuner/compare/v9.3.1...v9.4.0) (2026-03-11)


### Features

* add Conductor and Superset workspace support ([#1428](https://github.com/alltuner/vibetuner/issues/1428)) ([9528e00](https://github.com/alltuner/vibetuner/commit/9528e00de344bb588c318c51874eb0f006dac068))


### Miscellaneous Chores

* **deps:** bump rumdl from 0.1.44 to 0.1.45 in /vibetuner-py ([#1427](https://github.com/alltuner/vibetuner/issues/1427)) ([57ac3f3](https://github.com/alltuner/vibetuner/commit/57ac3f3e6dc782ee19b32e054d9cbb84c2a8c8ab))

## [9.3.1](https://github.com/alltuner/vibetuner/compare/v9.3.0...v9.3.1) (2026-03-10)


### Performance Improvements

* optimize Dockerfile for multi-platform builds ([#1420](https://github.com/alltuner/vibetuner/issues/1420)) ([dc3af10](https://github.com/alltuner/vibetuner/commit/dc3af107ddd0acde1bea8818588259b8cd38577f))

## [9.3.0](https://github.com/alltuner/vibetuner/compare/v9.2.0...v9.3.0) (2026-03-10)


### Features

* auto-inject CSP nonce and add media-src directive ([#1417](https://github.com/alltuner/vibetuner/issues/1417)) ([f43864d](https://github.com/alltuner/vibetuner/commit/f43864db60292bbad903245fec6c2d2c6130c1c2))

## [9.2.0](https://github.com/alltuner/vibetuner/compare/v9.1.4...v9.2.0) (2026-03-10)


### Features

* add testing scaffolding and ruff test exemptions ([#1413](https://github.com/alltuner/vibetuner/issues/1413)) ([7e3ee64](https://github.com/alltuner/vibetuner/commit/7e3ee6498f721d273d8ed2f54d366276d25073fe))

## [9.1.4](https://github.com/alltuner/vibetuner/compare/v9.1.3...v9.1.4) (2026-03-10)


### Bug Fixes

* always clean up existing worktree in deps-scaffolding-pr ([#1408](https://github.com/alltuner/vibetuner/issues/1408)) ([5504655](https://github.com/alltuner/vibetuner/commit/55046557ba551bd7de66b57999ded0b7b4893f45))
* preserve language settings during scaffolding updates ([#1410](https://github.com/alltuner/vibetuner/issues/1410)) ([a0b91c4](https://github.com/alltuner/vibetuner/commit/a0b91c45e2597e1642f010ed8c46443c5cf60275))

## [9.1.3](https://github.com/alltuner/vibetuner/compare/v9.1.2...v9.1.3) (2026-03-10)


### Bug Fixes

* remove .venv and node_modules before worktree cleanup in deps-pr ([#1405](https://github.com/alltuner/vibetuner/issues/1405)) ([8ad1410](https://github.com/alltuner/vibetuner/commit/8ad1410d046c9c8e55aa4194b718a6c308634b5f))
* stop copier from deleting locale .po files on update ([#1406](https://github.com/alltuner/vibetuner/issues/1406)) ([7db58b5](https://github.com/alltuner/vibetuner/commit/7db58b5007fe53907e3073d056d92baa7f99921b))

## [9.1.2](https://github.com/alltuner/vibetuner/compare/v9.1.1...v9.1.2) (2026-03-10)


### Code Refactoring

* improve deps-scaffolding-pr ergonomics ([#1403](https://github.com/alltuner/vibetuner/issues/1403)) ([f0774af](https://github.com/alltuner/vibetuner/commit/f0774afd9f7b209f7645fe32c9ec65151d56cf57))

## [9.1.1](https://github.com/alltuner/vibetuner/compare/v9.1.0...v9.1.1) (2026-03-10)


### Bug Fixes

* prevent exit code 128 in deps-pr cleanup trap ([#1402](https://github.com/alltuner/vibetuner/issues/1402)) ([3012945](https://github.com/alltuner/vibetuner/commit/301294516fcb6a290d98e429f64c5394c00e95c5))


### Miscellaneous Chores

* update deps 2026-03-10 ([afd8fb6](https://github.com/alltuner/vibetuner/commit/afd8fb65f4703ce6c12ada6210ecc9a7d93eb74b))

## [9.1.0](https://github.com/alltuner/vibetuner/compare/v9.0.6...v9.1.0) (2026-03-07)


### Features

* add /update-scaffolding Claude Code skill to template ([#1398](https://github.com/alltuner/vibetuner/issues/1398)) ([47db2aa](https://github.com/alltuner/vibetuner/commit/47db2aa798c0621b5f67e05b67dddcdfa6579db8))

## [9.0.6](https://github.com/alltuner/vibetuner/compare/v9.0.5...v9.0.6) (2026-03-06)


### Miscellaneous Chores

* **deps:** update dependency @alltuner/vibetuner to v9 ([#1395](https://github.com/alltuner/vibetuner/issues/1395)) ([d9df70b](https://github.com/alltuner/vibetuner/commit/d9df70be30db4bc3027342c075513e1292478ba9))
* update deps ([#1396](https://github.com/alltuner/vibetuner/issues/1396)) ([6a7f03f](https://github.com/alltuner/vibetuner/commit/6a7f03f2cf028afce9c5eb215e2ac7762896683a))

## [9.0.5](https://github.com/alltuner/vibetuner/compare/v9.0.4...v9.0.5) (2026-03-05)


### Bug Fixes

* remove starlette-admin integration ([#1393](https://github.com/alltuner/vibetuner/issues/1393)) ([3a728cb](https://github.com/alltuner/vibetuner/commit/3a728cbad291ca36e5d161e58358000a01a522e5))

## [9.0.4](https://github.com/alltuner/vibetuner/compare/v9.0.3...v9.0.4) (2026-03-05)


### Bug Fixes

* revert to SlowAPIMiddleware to fix streaming response crash ([#1390](https://github.com/alltuner/vibetuner/issues/1390)) ([3b0eb12](https://github.com/alltuner/vibetuner/commit/3b0eb12d68fc9ce03f891449af1c771eddf9cddb))

## [9.0.3](https://github.com/alltuner/vibetuner/compare/v9.0.2...v9.0.3) (2026-03-05)


### Bug Fixes

* convert BaseHTTPMiddleware classes to pure ASGI for SlowAPIASGIMiddleware compatibility ([#1388](https://github.com/alltuner/vibetuner/issues/1388)) ([78946bc](https://github.com/alltuner/vibetuner/commit/78946bc7e6e1b3add37f70669e5ff8399f01aa81))

## [9.0.2](https://github.com/alltuner/vibetuner/compare/v9.0.1...v9.0.2) (2026-03-05)


### Bug Fixes

* add bypass prefixes to AdjustLangCookieMiddleware for static files ([#1385](https://github.com/alltuner/vibetuner/issues/1385)) ([4fc1dae](https://github.com/alltuner/vibetuner/commit/4fc1dae153c885ab8bdd04c4e99e6290fb75f893))

## [9.0.1](https://github.com/alltuner/vibetuner/compare/v9.0.0...v9.0.1) (2026-03-05)


### Documentation Updates

* condense AGENTS.md/CLAUDE.md template from 45k to 12k chars ([#1382](https://github.com/alltuner/vibetuner/issues/1382)) ([5cd82d5](https://github.com/alltuner/vibetuner/commit/5cd82d5e593372b19d1f49e70b443f586c22eec5))

## [9.0.0](https://github.com/alltuner/vibetuner/compare/v8.9.0...v9.0.0) (2026-03-05)


### ⚠ BREAKING CHANGES

* replace mailjet with multi-provider email service (Resend + Mailjet) ([#1372](https://github.com/alltuner/vibetuner/issues/1372))

### Features

* add auto-generated admin panel with starlette-admin ([#1377](https://github.com/alltuner/vibetuner/issues/1377)) ([ae116c8](https://github.com/alltuner/vibetuner/commit/ae116c8b026b3ffa6a0b8e759102e17574c2d5af))
* add rate limiting support ([#1374](https://github.com/alltuner/vibetuner/issues/1374)) ([522fc89](https://github.com/alltuner/vibetuner/commit/522fc899f59bf336fd103f34fca4e4d329bec3aa))
* add request ID / correlation ID middleware ([#1373](https://github.com/alltuner/vibetuner/issues/1373)) ([a9b5945](https://github.com/alltuner/vibetuner/commit/a9b594527f6c5fba5bce9ab442bfc4ae94f83252))
* add response caching decorator with shared Redis client ([#1370](https://github.com/alltuner/vibetuner/issues/1370)) ([352027a](https://github.com/alltuner/vibetuner/commit/352027a95f6147d42ac13638742ac8eb41e81258))
* replace mailjet with multi-provider email service (Resend + Mailjet) ([#1372](https://github.com/alltuner/vibetuner/issues/1372)) ([93fb441](https://github.com/alltuner/vibetuner/commit/93fb441c03ff86a4c6a222df656789d9209110d2))


### Bug Fixes

* replace hardcoded admin URLs with url_for and document sub-mount routing ([#1381](https://github.com/alltuner/vibetuner/issues/1381)) ([a6c0ebc](https://github.com/alltuner/vibetuner/commit/a6c0ebcb882445f7e76e32afcd160591ad8f9929))


### Code Refactoring

* migrate Redis consumers to shared vibetuner.redis client ([#1376](https://github.com/alltuner/vibetuner/issues/1376)) ([54f123f](https://github.com/alltuner/vibetuner/commit/54f123ff72461f169aa5b3a497f019d9b3481d69))

## [8.9.0](https://github.com/alltuner/vibetuner/compare/v8.8.3...v8.9.0) (2026-03-04)


### Features

* add rendering decorators, streaming, block rendering, cache control, and HTMX helpers ([#1366](https://github.com/alltuner/vibetuner/issues/1366)) ([fea2467](https://github.com/alltuner/vibetuner/commit/fea246787a8481bc60736b0b93ac41745138a346))

## [8.8.3](https://github.com/alltuner/vibetuner/compare/v8.8.2...v8.8.3) (2026-03-04)


### Documentation Updates

* move ad-hoc database operations to template AGENTS.md ([#1353](https://github.com/alltuner/vibetuner/issues/1353)) ([2c46071](https://github.com/alltuner/vibetuner/commit/2c460719f5fc8f521c34443c4f9168cf9e68a948))

## [8.8.2](https://github.com/alltuner/vibetuner/compare/v8.8.1...v8.8.2) (2026-03-04)


### Miscellaneous Chores

* **deps:** bump ty from 0.0.19 to 0.0.20 in /vibetuner-py ([#1348](https://github.com/alltuner/vibetuner/issues/1348)) ([4414e57](https://github.com/alltuner/vibetuner/commit/4414e5711923938c7f2d0aafbd9338e3e63ae7ef))
* **deps:** bump types-authlib from 1.6.8.20260215 to 1.6.9.20260303 in /vibetuner-py ([#1349](https://github.com/alltuner/vibetuner/issues/1349)) ([26fe1c5](https://github.com/alltuner/vibetuner/commit/26fe1c5cd01377310d2d33b5f98dd80c79c9aafd))
* Update scaffolding deps ([#1351](https://github.com/alltuner/vibetuner/issues/1351)) ([62b2184](https://github.com/alltuner/vibetuner/commit/62b2184151bad4c96ad36e5b070541326da6fa3b))

## [8.8.1](https://github.com/alltuner/vibetuner/compare/v8.8.0...v8.8.1) (2026-03-02)


### Miscellaneous Chores

* switch lint-po back to upstream repo ([#1346](https://github.com/alltuner/vibetuner/issues/1346)) ([11c7d68](https://github.com/alltuner/vibetuner/commit/11c7d68a5f9316936297988fbf4387e38e3344ae))

## [8.8.0](https://github.com/alltuner/vibetuner/compare/v8.7.1...v8.8.0) (2026-03-02)


### Features

* ship AllTuner-branded favicon set with modern browser support ([#1344](https://github.com/alltuner/vibetuner/issues/1344)) ([add5139](https://github.com/alltuner/vibetuner/commit/add513995fe68405fc57ded7173aa6f48b6b58e4))

## [8.7.1](https://github.com/alltuner/vibetuner/compare/v8.7.0...v8.7.1) (2026-03-02)


### Miscellaneous Chores

* update dependencies ([#1342](https://github.com/alltuner/vibetuner/issues/1342)) ([31386b6](https://github.com/alltuner/vibetuner/commit/31386b6166767929504a46c638b13fc36586dc08))

## [8.7.0](https://github.com/alltuner/vibetuner/compare/v8.6.5...v8.7.0) (2026-03-02)


### Features

* **sse:** migrate to native FastAPI SSE with Last-Event-ID resumption ([#1341](https://github.com/alltuner/vibetuner/issues/1341)) ([ba5240a](https://github.com/alltuner/vibetuner/commit/ba5240a2c640233a5ee210bec718d5c672835bd7))


### Performance Improvements

* reduce vibetuner Python import time with lazy imports ([#1339](https://github.com/alltuner/vibetuner/issues/1339)) ([47ab3ff](https://github.com/alltuner/vibetuner/commit/47ab3ff06fe3633865078e08ba700e54192849e9))

## [8.6.5](https://github.com/alltuner/vibetuner/compare/v8.6.4...v8.6.5) (2026-02-27)


### Performance Improvements

* reduce local-all startup time from ~2.5s to sub-second ([#1330](https://github.com/alltuner/vibetuner/issues/1330)) ([f7a256f](https://github.com/alltuner/vibetuner/commit/f7a256f693c344dfc0bd51a99e5654fc6e631ada))


### Documentation Updates

* fix settings import and improve configuration documentation ([#1319](https://github.com/alltuner/vibetuner/issues/1319)) ([22c8e6b](https://github.com/alltuner/vibetuner/commit/22c8e6bc1b7346e6b004c8b73efb30454ae784cf))

## [8.6.4](https://github.com/alltuner/vibetuner/compare/v8.6.3...v8.6.4) (2026-02-26)


### Bug Fixes

* use --watch=always to prevent tailwindcss watcher from dying silently ([#1315](https://github.com/alltuner/vibetuner/issues/1315)) ([3c65ce7](https://github.com/alltuner/vibetuner/commit/3c65ce7d2d3b3ad55f355d3e09e2ba69004fdb4d))
* use lint-po fork with gettext plural form support ([#1314](https://github.com/alltuner/vibetuner/issues/1314)) ([10487a4](https://github.com/alltuner/vibetuner/commit/10487a4d22ebde3d31514a78d9a31245d4f4a729)), closes [#1312](https://github.com/alltuner/vibetuner/issues/1312)


### Miscellaneous Chores

* **deps:** update github artifact actions (major) ([#1316](https://github.com/alltuner/vibetuner/issues/1316)) ([e4b2922](https://github.com/alltuner/vibetuner/commit/e4b2922bcb1f58bb8f7de1ef5838db6eeff5186e))


### Documentation Updates

* add ad-hoc database operations guide for AI agents ([#1310](https://github.com/alltuner/vibetuner/issues/1310)) ([6cbaff5](https://github.com/alltuner/vibetuner/commit/6cbaff56ed1a4186002a9629873cc2a3ff488adc))

## [8.6.3](https://github.com/alltuner/vibetuner/compare/v8.6.2...v8.6.3) (2026-02-26)


### Bug Fixes

* add --frozen flag to uv run in setup-tw-sources script ([#1306](https://github.com/alltuner/vibetuner/issues/1306)) ([2a18ee6](https://github.com/alltuner/vibetuner/commit/2a18ee65705c8a903e36cba9c7beefd54ffbf9cd))
* add missing trailing newlines and VSCode newline settings ([#1307](https://github.com/alltuner/vibetuner/issues/1307)) ([402a4db](https://github.com/alltuner/vibetuner/commit/402a4dbf7a3e72ab7bdcb83abf21ec2ec9b0f15e))

## [8.6.2](https://github.com/alltuner/vibetuner/compare/v8.6.1...v8.6.2) (2026-02-26)


### Bug Fixes

* justfile simplification and improvements ([#1300](https://github.com/alltuner/vibetuner/issues/1300)) ([8811465](https://github.com/alltuner/vibetuner/commit/881146558b2eec0a9ba7c88d9bac2cb18bbc1d73))


### Code Refactoring

* constrain dev_port and worker_port to unprivileged port range ([#1298](https://github.com/alltuner/vibetuner/issues/1298)) ([12fed20](https://github.com/alltuner/vibetuner/commit/12fed20fe0b90ba497150393e6ea9123f1241a8f))


### CI/CD Changes

* regenerate uv.lock after Release Please bumps and upgrade Claude workflows ([#1303](https://github.com/alltuner/vibetuner/issues/1303)) ([4c68c51](https://github.com/alltuner/vibetuner/commit/4c68c516c2406e3f0c495447323bb8ae76272a83))

## [8.6.1](https://github.com/alltuner/vibetuner/compare/v8.6.0...v8.6.1) (2026-02-26)


### Bug Fixes

* OAuth relay works in dev without EXPOSE_URL ([#1288](https://github.com/alltuner/vibetuner/issues/1288)) ([67e4812](https://github.com/alltuner/vibetuner/commit/67e4812b4bd23965804305d369e10ec6a7b2fc1c))


### Documentation Updates

* fix broken llms.txt URLs and add missing documentation pages ([#1284](https://github.com/alltuner/vibetuner/issues/1284)) ([fec5d3d](https://github.com/alltuner/vibetuner/commit/fec5d3d15a0f89beb0a9d0fdd8462006dd23f998))

## [8.6.0](https://github.com/alltuner/vibetuner/compare/v8.5.1...v8.6.0) (2026-02-25)


### Features

* encode tailnet target in OAuth state for relay redirect ([#1281](https://github.com/alltuner/vibetuner/issues/1281)) ([ec69b60](https://github.com/alltuner/vibetuner/commit/ec69b60b6c1497f080d12154286da299a5ece9be))

## [8.5.1](https://github.com/alltuner/vibetuner/compare/v8.5.0...v8.5.1) (2026-02-25)


### Bug Fixes

* bind to localhost only in dev-exposed to avoid port conflict ([#1279](https://github.com/alltuner/vibetuner/issues/1279)) ([745c526](https://github.com/alltuner/vibetuner/commit/745c52635176436f0bd5caf225b5aa707fc8428f))

## [8.5.0](https://github.com/alltuner/vibetuner/compare/v8.4.2...v8.5.0) (2026-02-25)


### Features

* replace localdev_url with tailscale expose recipes ([#1278](https://github.com/alltuner/vibetuner/issues/1278)) ([2f45879](https://github.com/alltuner/vibetuner/commit/2f4587973bbe6dc0c9700e42d4d2f52b6bafed77))


### Bug Fixes

* remove invalid --optional-scopes and fix arg ordering in conventional-pre-commit hook ([#1274](https://github.com/alltuner/vibetuner/issues/1274)) ([de63632](https://github.com/alltuner/vibetuner/commit/de636320397f462df4bdd2889e06a1fd631a00e9))

## [8.4.2](https://github.com/alltuner/vibetuner/compare/v8.4.1...v8.4.2) (2026-02-24)


### Miscellaneous Chores

* **deps:** bump rumdl from 0.1.26 to 0.1.28 in /vibetuner-py ([#1264](https://github.com/alltuner/vibetuner/issues/1264)) ([ddfa045](https://github.com/alltuner/vibetuner/commit/ddfa045277d701fe3b8f9af95c392adebdd8c515))


### Documentation Updates

* update localdev port references from 12000 to 28000 ([#1262](https://github.com/alltuner/vibetuner/issues/1262)) ([ed79b8a](https://github.com/alltuner/vibetuner/commit/ed79b8a3a89a6ddb637ed25b6b981763827a4314))

## [8.4.1](https://github.com/alltuner/vibetuner/compare/v8.4.0...v8.4.1) (2026-02-24)


### Bug Fixes

* stage .pre-commit-config.yaml in update-and-commit-repo-deps ([#1259](https://github.com/alltuner/vibetuner/issues/1259)) ([dbcb2db](https://github.com/alltuner/vibetuner/commit/dbcb2db13b7b7b67a0aa816c0b109b1f116b5913))

## [8.4.0](https://github.com/alltuner/vibetuner/compare/v8.3.0...v8.4.0) (2026-02-24)


### Features

* auto-calculate dev ports from project path via config ([#1256](https://github.com/alltuner/vibetuner/issues/1256)) ([342b250](https://github.com/alltuner/vibetuner/commit/342b250624edd90a2fdc2b08e9813cdff3716bed))

## [8.3.0](https://github.com/alltuner/vibetuner/compare/v8.2.6...v8.3.0) (2026-02-24)


### Features

* add built-in security headers middleware with CSP nonce support ([#1254](https://github.com/alltuner/vibetuner/issues/1254)) ([839cccd](https://github.com/alltuner/vibetuner/commit/839cccd80af713147de9669692cb82e5da63315c))

## [8.2.6](https://github.com/alltuner/vibetuner/compare/v8.2.5...v8.2.6) (2026-02-24)


### Bug Fixes

* use frozen lockfiles, enable bytecode compilation, remove git from Dockerfile ([#1248](https://github.com/alltuner/vibetuner/issues/1248)) ([2634084](https://github.com/alltuner/vibetuner/commit/26340841aaf97a59106e12a43181d8b59b7d521b))

## [8.2.5](https://github.com/alltuner/vibetuner/compare/v8.2.4...v8.2.5) (2026-02-24)


### Bug Fixes

* load .env and .env.local instead of ../.env ([#1243](https://github.com/alltuner/vibetuner/issues/1243)) ([79ab1e2](https://github.com/alltuner/vibetuner/commit/79ab1e27abcb5d65938d59d34cb29b08d7e651c9))

## [8.2.4](https://github.com/alltuner/vibetuner/compare/v8.2.3...v8.2.4) (2026-02-23)


### Bug Fixes

* prevent cp -r .core-templates failure from being masked by || true ([#1242](https://github.com/alltuner/vibetuner/issues/1242)) ([f2b74fb](https://github.com/alltuner/vibetuner/commit/f2b74fb0a74cce52389bf3a380714ff008a18c73))


### Miscellaneous Chores

* update dependencies and pre-commit hooks ([#1239](https://github.com/alltuner/vibetuner/issues/1239)) ([54c28eb](https://github.com/alltuner/vibetuner/commit/54c28ebe91adf31dddd9a7a74ae4c48350dfb2d2))

## [8.2.3](https://github.com/alltuner/vibetuner/compare/v8.2.2...v8.2.3) (2026-02-18)


### Bug Fixes

* skip OAuth relay URL in production environment ([#1237](https://github.com/alltuner/vibetuner/issues/1237)) ([d171564](https://github.com/alltuner/vibetuner/commit/d171564e3847c7c4dc6762fcab98ba9937465a1e))


### Miscellaneous Chores

* **deps:** bump authlib from 1.6.7 to 1.6.8 in /vibetuner-py ([#1233](https://github.com/alltuner/vibetuner/issues/1233)) ([ddcf27c](https://github.com/alltuner/vibetuner/commit/ddcf27c1df4de531655b21d3ccba1f696e5427e5))
* **deps:** bump htmx.org from 4.0.0-alpha6 to 4.0.0-alpha7 in /vibetuner-js ([#1236](https://github.com/alltuner/vibetuner/issues/1236)) ([3546c1b](https://github.com/alltuner/vibetuner/commit/3546c1b8aac3cca7f14b9be8f33c6e232771b0b2))
* **deps:** bump pydantic-settings from 2.12.0 to 2.13.0 in /vibetuner-py ([#1234](https://github.com/alltuner/vibetuner/issues/1234)) ([3449f2e](https://github.com/alltuner/vibetuner/commit/3449f2e1ebd79914df0610ba80c628c79b198d89))
* **deps:** bump rumdl from 0.1.18 to 0.1.22 in /vibetuner-py ([#1235](https://github.com/alltuner/vibetuner/issues/1235)) ([10d53de](https://github.com/alltuner/vibetuner/commit/10d53de45125595e7e893e7f8affa582b4160eb7))
* **deps:** bump sqlmodel from 0.0.33 to 0.0.34 in /vibetuner-py ([#1232](https://github.com/alltuner/vibetuner/issues/1232)) ([f2efd71](https://github.com/alltuner/vibetuner/commit/f2efd718b2efa0becce19f4f3385c3c4c1f8c3d8))
* **deps:** bump types-authlib from 1.6.7.20260208 to 1.6.8.20260215 in /vibetuner-py ([#1231](https://github.com/alltuner/vibetuner/issues/1231)) ([cc98884](https://github.com/alltuner/vibetuner/commit/cc98884a58c9a7f9069d2110b0226dc39fc9cad7))

## [8.2.2](https://github.com/alltuner/vibetuner/compare/v8.2.1...v8.2.2) (2026-02-12)


### Miscellaneous Chores

* add missing README.md ([#1228](https://github.com/alltuner/vibetuner/issues/1228)) ([da45e0d](https://github.com/alltuner/vibetuner/commit/da45e0daf5396eb58052f55605d5a6f6f3efcc32))

## [8.2.1](https://github.com/alltuner/vibetuner/compare/v8.2.0...v8.2.1) (2026-02-12)


### Miscellaneous Chores

* remove README template and preserve project locale files ([#1226](https://github.com/alltuner/vibetuner/issues/1226)) ([126d200](https://github.com/alltuner/vibetuner/commit/126d200db202e0c71752aca90933824d4920c8a3))

## [8.2.0](https://github.com/alltuner/vibetuner/compare/v8.1.2...v8.2.0) (2026-02-12)


### Features

* add OAuth relay for multi-app local development ([#1225](https://github.com/alltuner/vibetuner/issues/1225)) ([ccfa5f5](https://github.com/alltuner/vibetuner/commit/ccfa5f58d81109aa3b3574072856fbea89248d4c))


### Bug Fixes

* quote command substitution in setup-tw-sources script ([#1223](https://github.com/alltuner/vibetuner/issues/1223)) ([0aa9fd6](https://github.com/alltuner/vibetuner/commit/0aa9fd6f9ec170f0b0a596056cf2625a295d2a2f))

## [8.1.2](https://github.com/alltuner/vibetuner/compare/v8.1.1...v8.1.2) (2026-02-12)


### Bug Fixes

* add invoke_without_command=True to doctor_app ([#1220](https://github.com/alltuner/vibetuner/issues/1220)) ([99521db](https://github.com/alltuner/vibetuner/commit/99521db8534800f99630aa63110f61f5bf57e21f))

## [8.1.1](https://github.com/alltuner/vibetuner/compare/v8.1.0...v8.1.1) (2026-02-12)


### Bug Fixes

* prevent infinite recursion when user CLI re-exports vibetuner.cli.app ([#1217](https://github.com/alltuner/vibetuner/issues/1217)) ([894f01f](https://github.com/alltuner/vibetuner/commit/894f01f5e17c6d08139fe378063fc9726fd192e1))

## [8.1.0](https://github.com/alltuner/vibetuner/compare/v8.0.1...v8.1.0) (2026-02-12)


### Features

* print HTTPS localdev URL on startup when LOCALDEV_URL is configured ([#1214](https://github.com/alltuner/vibetuner/issues/1214)) ([fc6aeb7](https://github.com/alltuner/vibetuner/commit/fc6aeb717c1549d1ecf5e803f8fce663e534c5d0))

## [8.0.1](https://github.com/alltuner/vibetuner/compare/v8.0.0...v8.0.1) (2026-02-12)


### Bug Fixes

* add get_optional_blob_service and improve error handling ([#1207](https://github.com/alltuner/vibetuner/issues/1207)) ([d00fbab](https://github.com/alltuner/vibetuner/commit/d00fbab5db6d7ffc8b94973c4fe4d263a4d8a0b3))
* auto-create SQL tables on startup in dev mode ([#1206](https://github.com/alltuner/vibetuner/issues/1206)) ([2ddacf2](https://github.com/alltuner/vibetuner/commit/2ddacf2e87294154714c046d9a3c310e0a4918b5))


### Miscellaneous Chores

* **deps:** update dependency @alltuner/vibetuner to v8 ([#1199](https://github.com/alltuner/vibetuner/issues/1199)) ([961948a](https://github.com/alltuner/vibetuner/commit/961948afd899080d45dd685a92f959ce624b4793))


### Documentation Updates

* document CRUD factory hook signatures ([#1212](https://github.com/alltuner/vibetuner/issues/1212)) ([6d62b35](https://github.com/alltuner/vibetuner/commit/6d62b3562e43c9ca295444674056d62c61903776))
* document that template filters returning HTML must use Markup ([#1208](https://github.com/alltuner/vibetuner/issues/1208)) ([cae82f9](https://github.com/alltuner/vibetuner/commit/cae82f9c39ad34228c5841574f6a77523ca906df))
* document worker vs frontend lifespan signature difference ([#1211](https://github.com/alltuner/vibetuner/issues/1211)) ([c9bd59f](https://github.com/alltuner/vibetuner/commit/c9bd59f5d0239e9bcae50e656c8a11472c28acff))
* mention vibetuner db create-schema in Quick Start ([#1209](https://github.com/alltuner/vibetuner/issues/1209)) ([2e63ac6](https://github.com/alltuner/vibetuner/commit/2e63ac69e03a06dad3385ea9efa27b54553da7be))

## [8.0.0](https://github.com/alltuner/vibetuner/compare/v7.0.1...v8.0.0) (2026-02-12)


### ⚠ BREAKING CHANGES

* upgrade htmx from v2.0.8 to v4.0 (alpha) ([#1043](https://github.com/alltuner/vibetuner/issues/1043))

### Features

* add --auto-port support for worker monitoring UI ([#1040](https://github.com/alltuner/vibetuner/issues/1040)) ([e0d61b1](https://github.com/alltuner/vibetuner/commit/e0d61b1bec50d4c3481b554611ecc709a29b561b))
* add --template and --branch options to scaffold commands ([#1178](https://github.com/alltuner/vibetuner/issues/1178)) ([84d0bc0](https://github.com/alltuner/vibetuner/commit/84d0bc00c90f9de47684f303ee4f9929d160ea65))
* add decorator-based API for runtime config values ([#988](https://github.com/alltuner/vibetuner/issues/988)) ([de87d31](https://github.com/alltuner/vibetuner/commit/de87d31f76d517aa322e01629edc8fd871de3ca1))
* add detailed health check reporting status of all connected services ([#984](https://github.com/alltuner/vibetuner/issues/984)) ([83ab37e](https://github.com/alltuner/vibetuner/commit/83ab37e259d0fd4d809af8c3069efc0a1163d5ca))
* add FastAPI Depends() wrappers for built-in services ([#983](https://github.com/alltuner/vibetuner/issues/983)) ([8e6bf19](https://github.com/alltuner/vibetuner/commit/8e6bf19c9122a7c2874e815c29690f57665eea23))
* add generic CRUD route factory for Beanie documents ([#996](https://github.com/alltuner/vibetuner/issues/996)) ([b85596e](https://github.com/alltuner/vibetuner/commit/b85596efdeece93c2e58e2ca3ba759b9a0126a06))
* add register_globals() and register_context_provider() for app-level template context ([#987](https://github.com/alltuner/vibetuner/issues/987)) ([0ad50a0](https://github.com/alltuner/vibetuner/commit/0ad50a086a7e4f602e5b92ba9801dcb6c83f20c9))
* add robust_task decorator with retries and dead letters ([#992](https://github.com/alltuner/vibetuner/issues/992)) ([f110dad](https://github.com/alltuner/vibetuner/commit/f110dadeffc32b62aa40d087b149d653766c7569))
* add sql_models field to VibetunerApp for explicit model registration ([#1144](https://github.com/alltuner/vibetuner/issues/1144)) ([88bcacb](https://github.com/alltuner/vibetuner/commit/88bcacb693a4779e7f4023dfbf711d8c2c8110f6))
* add SSE and real-time streaming helpers for HTMX ([#994](https://github.com/alltuner/vibetuner/issues/994)) ([02745f8](https://github.com/alltuner/vibetuner/commit/02745f854ce1081bf8ab0c51abe6d1b928ad2493))
* add template blocks reference page to debug panel ([#1041](https://github.com/alltuner/vibetuner/issues/1041)) ([c545f73](https://github.com/alltuner/vibetuner/commit/c545f736d1e7b814afca97b0eeddce0e79082f75))
* add testing utilities and pytest fixtures for vibetuner apps ([#1022](https://github.com/alltuner/vibetuner/issues/1022)) ([d4ced1d](https://github.com/alltuner/vibetuner/commit/d4ced1dbf6eefa7039d04a77ed55f17cd0e31b96))
* add vibetuner doctor CLI command ([#991](https://github.com/alltuner/vibetuner/issues/991)) ([64494e6](https://github.com/alltuner/vibetuner/commit/64494e636c4d6f61f223b3a611641b723a699b2a))
* allow context providers to access the current request ([#1174](https://github.com/alltuner/vibetuner/issues/1174)) ([abfec06](https://github.com/alltuner/vibetuner/commit/abfec06c7424551b5efc761a54d86c0e78f97846))
* allow custom OAuth providers via tune.py config ([#989](https://github.com/alltuner/vibetuner/issues/989)) ([6518281](https://github.com/alltuner/vibetuner/commit/6518281c2d225abcc9745ed67538d90b03b2919d))
* allow SQL-only projects without requiring MongoDB ([#1143](https://github.com/alltuner/vibetuner/issues/1143)) ([5e909c4](https://github.com/alltuner/vibetuner/commit/5e909c4b66734ef7e4f6a0268d38c686e3c4c73f))
* enable OpenAPI docs (/docs, /redoc) in DEBUG mode ([#1028](https://github.com/alltuner/vibetuner/issues/1028)) ([32890f5](https://github.com/alltuner/vibetuner/commit/32890f58c8171fcabcdcfafc7af72fa7be417243))
* generate project README from template variables ([#1175](https://github.com/alltuner/vibetuner/issues/1175)) ([c10a0d3](https://github.com/alltuner/vibetuner/commit/c10a0d3ee5ccac09321489dce9ec223216847c1b))
* make default_language configurable via copier.yml ([#985](https://github.com/alltuner/vibetuner/issues/985)) ([9a70897](https://github.com/alltuner/vibetuner/commit/9a70897a513bf293914352c3dbf7bd9ffa2c4457))
* mount Streaq task queue UI at /debug/tasks ([#993](https://github.com/alltuner/vibetuner/issues/993)) ([88bb81b](https://github.com/alltuner/vibetuner/commit/88bb81b967f1a00e2162fa83c6af66dd0023983a))
* **sse:** add input validation for SSE channel names ([#1097](https://github.com/alltuner/vibetuner/issues/1097)) ([bf21653](https://github.com/alltuner/vibetuner/commit/bf21653c3c22f9d8320b4f659270aad1e93cd5e1))
* upgrade htmx from v2.0.8 to v4.0 (alpha) ([#1043](https://github.com/alltuner/vibetuner/issues/1043)) ([88e81c7](https://github.com/alltuner/vibetuner/commit/88e81c79791c91c497929b4e3c906ad6a06017a0))


### Bug Fixes

* add content block alias inside body block in skeleton template ([#1016](https://github.com/alltuner/vibetuner/issues/1016)) ([edd728d](https://github.com/alltuner/vibetuner/commit/edd728d96d708a364ae9a26251184c4f135826fc))
* add defensive check for missing task_context in robust middleware ([#1193](https://github.com/alltuner/vibetuner/issues/1193)) ([c588cd5](https://github.com/alltuner/vibetuner/commit/c588cd5c36a76213c09808eb982611679d7ee1a3))
* add greenlet dependency required by SQLAlchemy async ([#1133](https://github.com/alltuner/vibetuner/issues/1133)) ([61cbaf0](https://github.com/alltuner/vibetuner/commit/61cbaf058fd27fcc3b6b089fbc3c473457abd660))
* allow extra fields on worker Context model ([#1176](https://github.com/alltuner/vibetuner/issues/1176)) ([a26efcc](https://github.com/alltuner/vibetuner/commit/a26efcc60601fe97d98c356a52f0bc23de624946))
* auto-generate partial update schema for PATCH endpoints ([#1034](https://github.com/alltuner/vibetuner/issues/1034)) ([f704175](https://github.com/alltuner/vibetuner/commit/f704175b5f5d8c75fef741c42bbc09d2b613ae2d))
* call _ensure_engine() lazily in get_session() ([#1134](https://github.com/alltuner/vibetuner/issues/1134)) ([30edd84](https://github.com/alltuner/vibetuner/commit/30edd849e8e8c5bbc404ac9990bf56aee7209e76))
* clarify create_crud_routes is Beanie-only in docs and comments ([#1190](https://github.com/alltuner/vibetuner/issues/1190)) ([cf1f1bb](https://github.com/alltuner/vibetuner/commit/cf1f1bbd1d46e44c6a54be9824e4f75f917a2fed))
* **cli:** register user CLI extensions as named subcommand groups ([#1127](https://github.com/alltuner/vibetuner/issues/1127)) ([fb7c10b](https://github.com/alltuner/vibetuner/commit/fb7c10bf640135cd0790cee7988b217b2825b936))
* convert ObjectId to string in field selection responses ([#1035](https://github.com/alltuner/vibetuner/issues/1035)) ([6939836](https://github.com/alltuner/vibetuner/commit/69398363f6082e5a99e102993b8ecf86d6ce3036))
* **crud:** add error handling for lifecycle hooks ([#1083](https://github.com/alltuner/vibetuner/issues/1083)) ([03a59f1](https://github.com/alltuner/vibetuner/commit/03a59f1e585758e32d7ec5696685806c566f80b3))
* **crud:** escape user input in MongoDB regex search query ([#1081](https://github.com/alltuner/vibetuner/issues/1081)) ([bd1eb7c](https://github.com/alltuner/vibetuner/commit/bd1eb7c5ddbe420ff3c770a0fbf2763ed8d88a81))
* **crud:** use search query parameter for CRUD list filtering ([#1130](https://github.com/alltuner/vibetuner/issues/1130)) ([bf9fee5](https://github.com/alltuner/vibetuner/commit/bf9fee5c93a84e9795444ff247bbe0184e24ecbd))
* fall back to pyproject.toml name for CLI help title ([#1136](https://github.com/alltuner/vibetuner/issues/1136)) ([abb2e8e](https://github.com/alltuner/vibetuner/commit/abb2e8e6d77a316bb029e2edccf3880204ec9d59))
* **health:** add asyncio.timeout() to health check operations ([#1084](https://github.com/alltuner/vibetuner/issues/1084)) ([7975209](https://github.com/alltuner/vibetuner/commit/79752094ca4822f46ee995aa90e380bba8d74cc0))
* **health:** reuse existing Redis connections instead of creating new ones per check ([#1093](https://github.com/alltuner/vibetuner/issues/1093)) ([d9e1b46](https://github.com/alltuner/vibetuner/commit/d9e1b46df2486c4ee10bca66f5c5e703c272488c))
* **health:** sanitize error messages in health check responses ([#1100](https://github.com/alltuner/vibetuner/issues/1100)) ([3701139](https://github.com/alltuner/vibetuner/commit/3701139a9d78ad24c93e1d2d493f3a181cf105ca))
* ignore ruff B008 for FastAPI Depends() convention ([#1170](https://github.com/alltuner/vibetuner/issues/1170)) ([469fa7d](https://github.com/alltuner/vibetuner/commit/469fa7d875f5e721dc71e8f5c2aac11c9f15abc6))
* improve doctor command help, template checks, and port labels ([#1191](https://github.com/alltuner/vibetuner/issues/1191)) ([d771f06](https://github.com/alltuner/vibetuner/commit/d771f06b200e1bc996e21609122386b559949c25))
* improve error messages when required services are not configured ([#986](https://github.com/alltuner/vibetuner/issues/986)) ([a8417ba](https://github.com/alltuner/vibetuner/commit/a8417ba56e8806ecb035a6b45a35e46c15c42d2c))
* include dev deps, gitflow recipes, and YAML in scaffold justfiles ([#1192](https://github.com/alltuner/vibetuner/issues/1192)) ([786e849](https://github.com/alltuner/vibetuner/commit/786e849f7e54791438feb34f025c19797ce31256))
* make service error rich panels opt-in to reduce log noise ([#1187](https://github.com/alltuner/vibetuner/issues/1187)) ([2f28d7d](https://github.com/alltuner/vibetuner/commit/2f28d7d9fc3f06ba215cbdc43a9bc4f493355403))
* match streaq Middleware type in robust_retry_middleware ([#1173](https://github.com/alltuner/vibetuner/issues/1173)) ([1f4a629](https://github.com/alltuner/vibetuner/commit/1f4a6292e95a10250c70262e3184097afb402a1d))
* move sse.py out of vibetuner.frontend to avoid circular imports ([#1020](https://github.com/alltuner/vibetuner/issues/1020)) ([f2f0470](https://github.com/alltuner/vibetuner/commit/f2f04704cb15d7273034d051e133b489fcf606f1))
* normalize hyphens to underscores in project name for module imports ([#1021](https://github.com/alltuner/vibetuner/issues/1021)) ([1280f55](https://github.com/alltuner/vibetuner/commit/1280f55ee6c0616450c0dbdacb065abeb139f34b))
* **oauth:** add runtime validation for custom OAuth providers ([#1099](https://github.com/alltuner/vibetuner/issues/1099)) ([9f0a741](https://github.com/alltuner/vibetuner/commit/9f0a7415e93eaf46d72c0c3ecc012dc4ad5d8826))
* remove **kwargs from CRUD list route handler ([#1013](https://github.com/alltuner/vibetuner/issues/1013)) ([3844039](https://github.com/alltuner/vibetuner/commit/38440398e2d99e0027ad8438c9e7e9516382c949))
* remove `from __future__ import annotations` from CRUD factory ([#1012](https://github.com/alltuner/vibetuner/issues/1012)) ([84031a2](https://github.com/alltuner/vibetuner/commit/84031a26cdff29994988db5f043cc3149f13a22d))
* remove all from __future__ import annotations and ban via ruff ([#1024](https://github.com/alltuner/vibetuner/issues/1024)) ([7e4d8d9](https://github.com/alltuner/vibetuner/commit/7e4d8d94e9a6e9bae325e888ab3b75a6a43d1601))
* remove AllTuner-specific localdev URL from run dev output ([#1189](https://github.com/alltuner/vibetuner/issues/1189)) ([b1c18ab](https://github.com/alltuner/vibetuner/commit/b1c18ab9b38f85b2dd4d4dc1525bde1e6d6b7258))
* remove broken debug_claude link from debug nav ([#1017](https://github.com/alltuner/vibetuner/issues/1017)) ([fff01d8](https://github.com/alltuner/vibetuner/commit/fff01d811eda590c34affa254506757080e11327))
* **rendering:** add thread safety for global template context registration ([#1087](https://github.com/alltuner/vibetuner/issues/1087)) ([1b7f85b](https://github.com/alltuner/vibetuner/commit/1b7f85bc98290fd818c3e8751ab58d530f1abc2b))
* **rendering:** improve type safety for context providers ([#1092](https://github.com/alltuner/vibetuner/issues/1092)) ([52a9c1d](https://github.com/alltuner/vibetuner/commit/52a9c1d6920476bf14801441195da5f916a3cfd4))
* replace deprecated typer-slim[standard] with typer ([#1185](https://github.com/alltuner/vibetuner/issues/1185)) ([d434185](https://github.com/alltuner/vibetuner/commit/d434185d2dab0f59a4aabfd6442dd7f9a5dfecf0))
* resolve OAuth user through account link instead of email ([#990](https://github.com/alltuner/vibetuner/issues/990)) ([b071903](https://github.com/alltuner/vibetuner/commit/b0719030220f3eee0da842eb65340d11874b3854))
* **runtime_config:** validate config_value decorated functions take no parameters ([#1090](https://github.com/alltuner/vibetuner/issues/1090)) ([e1e72c5](https://github.com/alltuner/vibetuner/commit/e1e72c532b6a3392e24ee423ee8dc1e637ff3e4c))
* serialize ObjectId as string in CRUD response schemas ([#1171](https://github.com/alltuner/vibetuner/issues/1171)) ([c14150d](https://github.com/alltuner/vibetuner/commit/c14150da169a4fa6b3cda7a41500ead40c6da7ca))
* **services:** add error handling for service config failures in Depends() wrappers ([#1080](https://github.com/alltuner/vibetuner/issues/1080)) ([25f7773](https://github.com/alltuner/vibetuner/commit/25f7773db44dbf7e3a15be2a82adf227dacfac98))
* **services:** fix cache refresh concurrency issue in get_runtime_config() ([#1082](https://github.com/alltuner/vibetuner/issues/1082)) ([8687a50](https://github.com/alltuner/vibetuner/commit/8687a503ced159a9dbdde6f999deede829a91a30))
* **services:** move cache refresh lock into RuntimeConfig class ([#1115](https://github.com/alltuner/vibetuner/issues/1115)) ([4c412cc](https://github.com/alltuner/vibetuner/commit/4c412cc5ffb54f712d8ab2eb55592e101ce4219b))
* skip logging during CLI help commands ([#1172](https://github.com/alltuner/vibetuner/issues/1172)) ([0395077](https://github.com/alltuner/vibetuner/commit/03950775b8932ff3f21f1d44bbb6ee8fce0551c3))
* **sse:** validate Redis pub/sub messages before dispatching ([#1098](https://github.com/alltuner/vibetuner/issues/1098)) ([e826277](https://github.com/alltuner/vibetuner/commit/e8262775d7f0bfcf289d6668143428abf2115160))
* **sse:** warn when endpoint path duplicates router prefix ([#1128](https://github.com/alltuner/vibetuner/issues/1128)) ([7687fc4](https://github.com/alltuner/vibetuner/commit/7687fc4c6fa786fd60993fc131394cff34936a87))
* surface original import errors in load_app_config ([#1186](https://github.com/alltuner/vibetuner/issues/1186)) ([eac0081](https://github.com/alltuner/vibetuner/commit/eac0081fd996ed752761e08ebf1f55b0e0a47dcf))
* **tasks:** add missing exports to tasks/__init__.py ([#1095](https://github.com/alltuner/vibetuner/issues/1095)) ([7e32532](https://github.com/alltuner/vibetuner/commit/7e325320ff587f4a85ad9b7662ef817182642321))
* **tasks:** add threading lock to robust_task middleware registration ([#1088](https://github.com/alltuner/vibetuner/issues/1088)) ([59b87ae](https://github.com/alltuner/vibetuner/commit/59b87aedb60165f68676c42f4a07d67249c12b7d))
* **tasks:** handle empty string in robust_task name resolution ([#1091](https://github.com/alltuner/vibetuner/issues/1091)) ([81a3b6c](https://github.com/alltuner/vibetuner/commit/81a3b6cff08c7847a1bb34e806e8b270cbdd3928))
* use colon notation for streaq worker import path ([#1030](https://github.com/alltuner/vibetuner/issues/1030)) ([2a395f8](https://github.com/alltuner/vibetuner/commit/2a395f83adc73b7fe1eeef2aac016e8e43db2c69))
* use default import for htmx to expose window.htmx ([#1042](https://github.com/alltuner/vibetuner/issues/1042)) ([a98fb27](https://github.com/alltuner/vibetuner/commit/a98fb27ae0933cff6f70f994df682bb9476b2da5))
* wrap JS bundle script tag in overridable block ([#1019](https://github.com/alltuner/vibetuner/issues/1019)) ([446cfd8](https://github.com/alltuner/vibetuner/commit/446cfd808799ac3abd0672fb99c4abb2fe9f640a))


### Code Refactoring

* deduplicate data parsing in scaffold new command ([#1195](https://github.com/alltuner/vibetuner/issues/1195)) ([7d7f70b](https://github.com/alltuner/vibetuner/commit/7d7f70b45c53ded34f5a65daf5a59330bdfec68f))


### Performance Improvements

* cache provider signature checks at registration time ([#1194](https://github.com/alltuner/vibetuner/issues/1194)) ([179c4cc](https://github.com/alltuner/vibetuner/commit/179c4cc5db0efe03db3a3917c815547222bd2ab1))
* **sse:** reuse cached Redis client for broadcast publishing ([#1096](https://github.com/alltuner/vibetuner/issues/1096)) ([c42a73c](https://github.com/alltuner/vibetuner/commit/c42a73ce757919e50afb3c8026579b85cc43cf48))


### Miscellaneous Chores

* update all dependencies to latest versions ([#1198](https://github.com/alltuner/vibetuner/issues/1198)) ([b5a2e87](https://github.com/alltuner/vibetuner/commit/b5a2e87bc1510d5cf6337884ea17731e26d5a761))


### Documentation Updates

* add comprehensive background tasks documentation ([#1044](https://github.com/alltuner/vibetuner/issues/1044)) ([2bc10a1](https://github.com/alltuner/vibetuner/commit/2bc10a18a7b55c000775b37cd409ab2efd29d06b))
* align SECRET_KEY, auth, and CLI reference with implementation ([#1197](https://github.com/alltuner/vibetuner/issues/1197)) ([fff2b43](https://github.com/alltuner/vibetuner/commit/fff2b43bf0215ba8bed33c0e0e6d358219d83fb6))
* comprehensive documentation update for v7.1 features ([#1031](https://github.com/alltuner/vibetuner/issues/1031)) ([0ed8dfe](https://github.com/alltuner/vibetuner/commit/0ed8dfe756cd0b891a6b3292c4273f077cf8c8b4))
* create htmx v2-to-v4 migration guide for downstream projects ([#1094](https://github.com/alltuner/vibetuner/issues/1094)) ([9514aa3](https://github.com/alltuner/vibetuner/commit/9514aa33a960bfaefdb56c536a098049a93f6696))
* document render_template path convention ([#1014](https://github.com/alltuner/vibetuner/issues/1014)) ([b21f532](https://github.com/alltuner/vibetuner/commit/b21f532be7fa2342dc814ae292b5beefba74ee4b))
* document tune.py import ordering requirements ([#1015](https://github.com/alltuner/vibetuner/issues/1015)) ([c2829ef](https://github.com/alltuner/vibetuner/commit/c2829efd2cd999132f10cac074d784382ff0c67e))
* update documentation for recent SQLModel, CRUD, and SSE changes ([#1145](https://github.com/alltuner/vibetuner/issues/1145)) ([bf3f8d2](https://github.com/alltuner/vibetuner/commit/bf3f8d2d10978af8171e4c687479357a46c634df))
* update SSE documentation examples for htmx v4 patterns ([#1089](https://github.com/alltuner/vibetuner/issues/1089)) ([7de9b31](https://github.com/alltuner/vibetuner/commit/7de9b3107df09d150f914eb3bf451d49cf2f09d9))


### Styling Changes

* enforce ruff formatting on vibetuner-py source files ([#1125](https://github.com/alltuner/vibetuner/issues/1125)) ([e267b76](https://github.com/alltuner/vibetuner/commit/e267b7687a1b2d135eab47cd72749229f663ba1c))

## [7.0.1](https://github.com/alltuner/vibetuner/compare/v7.0.0...v7.0.1) (2026-02-11)


### Miscellaneous Chores

* **deps:** bump @alltuner/vibetuner from 6.4.0 to 7.0.0 in /vibetuner-template ([#966](https://github.com/alltuner/vibetuner/issues/966)) ([8efbbb3](https://github.com/alltuner/vibetuner/commit/8efbbb3bcb5d14de233991d98674a336fddcd776))
* **deps:** bump cryptography from 46.0.4 to 46.0.5 ([#971](https://github.com/alltuner/vibetuner/issues/971)) ([88fab70](https://github.com/alltuner/vibetuner/commit/88fab7046ff17a4927b7c826c1ac82baff4ab6e4))
* **deps:** bump cryptography from 46.0.4 to 46.0.5 in /vibetuner-py ([#970](https://github.com/alltuner/vibetuner/issues/970)) ([b485553](https://github.com/alltuner/vibetuner/commit/b4855537b4dba20208d02b1e570373bad577d3ca))
* **deps:** update dependency @alltuner/vibetuner to v7 ([#968](https://github.com/alltuner/vibetuner/issues/968)) ([9998321](https://github.com/alltuner/vibetuner/commit/9998321e608a563df4e68fccd89d15e7bff70040))
* **deps:** update redis docker tag to v8.6 ([#969](https://github.com/alltuner/vibetuner/issues/969)) ([5514103](https://github.com/alltuner/vibetuner/commit/5514103f949715a284812786abb4ec8e9a27436c))

## [7.0.0](https://github.com/alltuner/vibetuner/compare/v6.4.1...v7.0.0) (2026-02-10)


### ⚠ BREAKING CHANGES

* upgrade streaq dependency from v5 to v6 ([#956](https://github.com/alltuner/vibetuner/issues/956))

### Features

* upgrade streaq dependency from v5 to v6 ([#956](https://github.com/alltuner/vibetuner/issues/956)) ([41ec3dd](https://github.com/alltuner/vibetuner/commit/41ec3dd88b9f22dc40e4d12d14d448aa10747771))

## [6.4.1](https://github.com/alltuner/vibetuner/compare/v6.4.0...v6.4.1) (2026-02-10)


### Code Refactoring

* use pydantic-settings for OAuth credentials ([#962](https://github.com/alltuner/vibetuner/issues/962)) ([dabee2a](https://github.com/alltuner/vibetuner/commit/dabee2acd5a05802fbe462c5a2eb55b3a7324c24))

## [6.4.0](https://github.com/alltuner/vibetuner/compare/v6.3.9...v6.4.0) (2026-02-10)


### Features

* auto-register OAuth providers from oauth_providers config ([#959](https://github.com/alltuner/vibetuner/issues/959)) ([81ee179](https://github.com/alltuner/vibetuner/commit/81ee1799c16d428e9092b4d330e29980d79110bb))

## [6.3.9](https://github.com/alltuner/vibetuner/compare/v6.3.8...v6.3.9) (2026-02-10)


### Bug Fixes

* add pyproject.toml to Dockerfile runtime stage and warn on missing config ([#954](https://github.com/alltuner/vibetuner/issues/954)) ([98acee1](https://github.com/alltuner/vibetuner/commit/98acee1fde953126c76f3ab01a686cc3519c24b8))

## [6.3.8](https://github.com/alltuner/vibetuner/compare/v6.3.7...v6.3.8) (2026-02-10)


### Bug Fixes

* lazy-import git in scaffold.py to prevent CLI crash in production ([#952](https://github.com/alltuner/vibetuner/issues/952)) ([ebe4112](https://github.com/alltuner/vibetuner/commit/ebe4112e849ce9268170b1281dc3035d9d854fbb))
* remove --no-sources from Dockerfile deps stage ([#950](https://github.com/alltuner/vibetuner/issues/950)) ([e4f13ea](https://github.com/alltuner/vibetuner/commit/e4f13eaa04fcfdd37eeb4c3c1c75b863a6a81684))
* use --frozen instead of --locked in Dockerfile uv sync ([#947](https://github.com/alltuner/vibetuner/issues/947)) ([f412eb5](https://github.com/alltuner/vibetuner/commit/f412eb57d5b26587567818f2b2c115e18df4cf17))

## [6.3.7](https://github.com/alltuner/vibetuner/compare/v6.3.6...v6.3.7) (2026-02-09)


### Miscellaneous Chores

* bump uv_build ([#943](https://github.com/alltuner/vibetuner/issues/943)) ([2c35591](https://github.com/alltuner/vibetuner/commit/2c3559199468679ac96d63c64b8ecff4689c247e))

## [6.3.6](https://github.com/alltuner/vibetuner/compare/v6.3.5...v6.3.6) (2026-02-09)


### Bug Fixes

* add --frozen to all uv run commands in justfiles ([#941](https://github.com/alltuner/vibetuner/issues/941)) ([fc06a7a](https://github.com/alltuner/vibetuner/commit/fc06a7a17bcb71089973c36eea7149c2833ec3be))

## [6.3.5](https://github.com/alltuner/vibetuner/compare/v6.3.4...v6.3.5) (2026-02-09)


### Bug Fixes

* defer GitPython import to prevent crash when git is unavailable ([#940](https://github.com/alltuner/vibetuner/issues/940)) ([3e8b7e9](https://github.com/alltuner/vibetuner/commit/3e8b7e9b00e461cd223765bc3af1ad310b93a2d6))
* run copier with uvx to prevent pollution of scaffolding ([#938](https://github.com/alltuner/vibetuner/issues/938)) ([c876f76](https://github.com/alltuner/vibetuner/commit/c876f76796c4ea2c2427fa6d69df489e411c0c75))

## [6.3.4](https://github.com/alltuner/vibetuner/compare/v6.3.3...v6.3.4) (2026-02-09)


### Bug Fixes

* releasing should not install deps to avoid polluting the dir ([#936](https://github.com/alltuner/vibetuner/issues/936)) ([fafeead](https://github.com/alltuner/vibetuner/commit/fafeead2aad19ec00511d952cfba668bb2e0ae94))

## [6.3.3](https://github.com/alltuner/vibetuner/compare/v6.3.2...v6.3.3) (2026-02-09)


### Bug Fixes

* move render_template out of frontend package to prevent circular imports ([#935](https://github.com/alltuner/vibetuner/issues/935)) ([7c88d7b](https://github.com/alltuner/vibetuner/commit/7c88d7b483ebbab9734a8b240e9608e45d4bc6fe))
* use dynamic project name for model import in db CLI ([#934](https://github.com/alltuner/vibetuner/issues/934)) ([a506467](https://github.com/alltuner/vibetuner/commit/a50646730142f74b91484f58b6805895ef66a059))


### Documentation Updates

* clarify that app in paths/imports is a placeholder for project slug ([#932](https://github.com/alltuner/vibetuner/issues/932)) ([844ec4c](https://github.com/alltuner/vibetuner/commit/844ec4caa34feb8518fee32207f8220fce2ca190))

## [6.3.2](https://github.com/alltuner/vibetuner/compare/v6.3.1...v6.3.2) (2026-02-09)


### Bug Fixes

* resolve bun dev race condition producing empty bundle.css ([#927](https://github.com/alltuner/vibetuner/issues/927)) ([e5a3933](https://github.com/alltuner/vibetuner/commit/e5a3933ed77b6b773d19150d5756a1730a2c3a62))

## [6.3.1](https://github.com/alltuner/vibetuner/compare/v6.3.0...v6.3.1) (2026-02-09)


### Bug Fixes

* add missing __init__.py to template for uv_build ([#923](https://github.com/alltuner/vibetuner/issues/923)) ([9269bd6](https://github.com/alltuner/vibetuner/commit/9269bd636205d708e67fa08131735ab523ff970d))
* use uv run vibetuner in local dev recipes ([#925](https://github.com/alltuner/vibetuner/issues/925)) ([c8f54e6](https://github.com/alltuner/vibetuner/commit/c8f54e62ccb59a37058679cc10277566a52d4976))

## [6.3.0](https://github.com/alltuner/vibetuner/compare/v6.2.3...v6.3.0) (2026-02-09)


### Features

* auto-install deps and replace concurrently with bun run --parallel ([#920](https://github.com/alltuner/vibetuner/issues/920)) ([cbb7a99](https://github.com/alltuner/vibetuner/commit/cbb7a99d0571e301044ba6fcca6a689a268b899c))

## [6.2.3](https://github.com/alltuner/vibetuner/compare/v6.2.2...v6.2.3) (2026-02-08)


### Bug Fixes

* remove install-deps from local dev commands ([#917](https://github.com/alltuner/vibetuner/issues/917)) ([c01bc73](https://github.com/alltuner/vibetuner/commit/c01bc737223a06e4ddb4055135aef6283de32038))


### Miscellaneous Chores

* ignore local settings ([#919](https://github.com/alltuner/vibetuner/issues/919)) ([38a7267](https://github.com/alltuner/vibetuner/commit/38a7267fe1c994f7eb7de6ef8830213ed27b8747))

## [6.2.2](https://github.com/alltuner/vibetuner/compare/v6.2.1...v6.2.2) (2026-02-08)


### Miscellaneous Chores

* remove .claude, .opencode, .mcp.json, opencode.json, and tmp from template ([#915](https://github.com/alltuner/vibetuner/issues/915)) ([05bc9db](https://github.com/alltuner/vibetuner/commit/05bc9dbdd911ed32be2bfea46d7d24486a022ca7))

## [6.2.1](https://github.com/alltuner/vibetuner/compare/v6.2.0...v6.2.1) (2026-02-08)


### Bug Fixes

* remove --delete-branch from deps-pr gh merge ([fcbd818](https://github.com/alltuner/vibetuner/commit/fcbd81844e5304530c8ce3d431b040bb513da9bb))


### Miscellaneous Chores

* update deps 2026-02-08 ([ca43c81](https://github.com/alltuner/vibetuner/commit/ca43c81325029818ff091a4945186915f3264d40))

## [6.2.0](https://github.com/alltuner/vibetuner/compare/v6.1.5...v6.2.0) (2026-02-06)


### Features

* load parent .env before local .env in configuration ([#910](https://github.com/alltuner/vibetuner/issues/910)) ([2993ae1](https://github.com/alltuner/vibetuner/commit/2993ae1a759a51cbbd6ee40210469d5e33333600))

## [6.1.5](https://github.com/alltuner/vibetuner/compare/v6.1.4...v6.1.5) (2026-02-06)


### Documentation Updates

* clarify uv as sole Python tool in agent instructions ([#908](https://github.com/alltuner/vibetuner/issues/908)) ([fdcdd20](https://github.com/alltuner/vibetuner/commit/fdcdd20f3d931efc29a8da802c1b7aee571fe5db))

## [6.1.4](https://github.com/alltuner/vibetuner/compare/v6.1.3...v6.1.4) (2026-02-06)


### Code Refactoring

* remove mise from project toolchain ([#906](https://github.com/alltuner/vibetuner/issues/906)) ([e0438dd](https://github.com/alltuner/vibetuner/commit/e0438dd4668e702f582ce168978e475f15073267))

## [6.1.3](https://github.com/alltuner/vibetuner/compare/v6.1.2...v6.1.3) (2026-02-06)


### Code Refactoring

* remove custom worktree conventions ([#904](https://github.com/alltuner/vibetuner/issues/904)) ([fd6bfe8](https://github.com/alltuner/vibetuner/commit/fd6bfe822dc6b5346efdd87dc376b849e286dd13))

## [6.1.2](https://github.com/alltuner/vibetuner/compare/v6.1.1...v6.1.2) (2026-02-06)


### Miscellaneous Chores

* **deps:** update dependency uv_build to &gt;=0.10,&lt;0.11 ([#900](https://github.com/alltuner/vibetuner/issues/900)) ([da5845c](https://github.com/alltuner/vibetuner/commit/da5845c6dd35c37ca22957c12248db8feacb7f13))
* **deps:** update ghcr.io/astral-sh/uv docker tag to v0.10 ([#901](https://github.com/alltuner/vibetuner/issues/901)) ([0867450](https://github.com/alltuner/vibetuner/commit/0867450471f216252810b867e1751969b343fd78))
* update deps 2026-02-06 ([41d0715](https://github.com/alltuner/vibetuner/commit/41d07155498715d69998b39805a175627ba8cded))

## [6.1.1](https://github.com/alltuner/vibetuner/compare/v6.1.0...v6.1.1) (2026-02-04)


### Miscellaneous Chores

* **deps:** bump vibetuner from 6.0.2 to 6.1.0 ([#897](https://github.com/alltuner/vibetuner/issues/897)) ([68d789c](https://github.com/alltuner/vibetuner/commit/68d789cd113991583709d367908f6fb75460ba86))


### Documentation Updates

* update documentation and remove claude notification system ([#899](https://github.com/alltuner/vibetuner/issues/899)) ([7ca6ca6](https://github.com/alltuner/vibetuner/commit/7ca6ca6402b8b1d90a7ed4deb063dbeb20ad6bd4))

## [6.1.0](https://github.com/alltuner/vibetuner/compare/v6.0.3...v6.1.0) (2026-02-03)


### Features

* add short format to timeago filter ([#895](https://github.com/alltuner/vibetuner/issues/895)) ([7013131](https://github.com/alltuner/vibetuner/commit/7013131687035e9e2f74d4c87b9dc095cedd1db9))


### Bug Fixes

* ensure Ctrl+C cleanly stops dev server with SSE connections ([#894](https://github.com/alltuner/vibetuner/issues/894)) ([cac0c0c](https://github.com/alltuner/vibetuner/commit/cac0c0cc6930392a76ed7e1081297ea3725d593c))

## [6.0.3](https://github.com/alltuner/vibetuner/compare/v6.0.2...v6.0.3) (2026-02-03)


### Bug Fixes

* resolve circular imports and missing module references ([#885](https://github.com/alltuner/vibetuner/issues/885)) ([d6f7091](https://github.com/alltuner/vibetuner/commit/d6f7091040ba65a09a58816cadad042cb542b579))
* use conventional commit format for deps-pr title ([#890](https://github.com/alltuner/vibetuner/issues/890)) ([0381f53](https://github.com/alltuner/vibetuner/commit/0381f53307d268d1e240853b767a83f31ee5c8ce))


### Miscellaneous Chores

* trigger release workflow ([#888](https://github.com/alltuner/vibetuner/issues/888)) ([d023b7b](https://github.com/alltuner/vibetuner/commit/d023b7b025545e124da0ecdd4e9a05fdd5c32fd2))
* update deps 2026-02-03 ([743e0e0](https://github.com/alltuner/vibetuner/commit/743e0e0cd542e4d1e9e210b2458bcc83e3ece539))

## [6.0.2](https://github.com/alltuner/vibetuner/compare/v6.0.1...v6.0.2) (2026-02-03)


### Bug Fixes

* lazy-load worker lifespan to avoid circular imports ([#881](https://github.com/alltuner/vibetuner/issues/881)) ([807226b](https://github.com/alltuner/vibetuner/commit/807226b73d6f5b89fcf35316168958f449c56a5e))

## [6.0.1](https://github.com/alltuner/vibetuner/compare/v6.0.0...v6.0.1) (2026-02-03)


### Bug Fixes

* lazy-load custom template filters to avoid circular imports ([#877](https://github.com/alltuner/vibetuner/issues/877)) ([013f686](https://github.com/alltuner/vibetuner/commit/013f686d6768eab935742819ae8e0f80c9238897))


### Miscellaneous Chores

* **deps:** update dependency @alltuner/vibetuner to v6 ([#879](https://github.com/alltuner/vibetuner/issues/879)) ([6dd7ec8](https://github.com/alltuner/vibetuner/commit/6dd7ec84cb17d150d3fce46142f17bd493e836e5))

## [6.0.0](https://github.com/alltuner/vibetuner/compare/v5.0.3...v6.0.0) (2026-02-03)


### ⚠ BREAKING CHANGES

* replace magic imports with explicit tune.py configuration ([#873](https://github.com/alltuner/vibetuner/issues/873))

### Features

* replace magic imports with explicit tune.py configuration ([#873](https://github.com/alltuner/vibetuner/issues/873)) ([9bea69c](https://github.com/alltuner/vibetuner/commit/9bea69c22535a1b789bb34518cbf31549c40392d))

## [5.0.3](https://github.com/alltuner/vibetuner/compare/v5.0.2...v5.0.3) (2026-02-01)


### Bug Fixes

* fix loader of routes ([#871](https://github.com/alltuner/vibetuner/issues/871)) ([4c84d63](https://github.com/alltuner/vibetuner/commit/4c84d635043a163889aa6c71385af4d827a6fc46))

## [5.0.2](https://github.com/alltuner/vibetuner/compare/v5.0.1...v5.0.2) (2026-02-01)


### Bug Fixes

* make frontend lifespan optional ([#867](https://github.com/alltuner/vibetuner/issues/867)) ([7ca776a](https://github.com/alltuner/vibetuner/commit/7ca776ab202b401625d56806a45ccfcaf3d04fd5))


### Miscellaneous Chores

* update deps ([#870](https://github.com/alltuner/vibetuner/issues/870)) ([d68d881](https://github.com/alltuner/vibetuner/commit/d68d881f32944b17367e411ff7f768204a758b49))
* update deps 2026-02-01 ([ad45423](https://github.com/alltuner/vibetuner/commit/ad45423936eaa53b2367d34b4b983e1c2972aae8))

## [5.0.1](https://github.com/alltuner/vibetuner/compare/v5.0.0...v5.0.1) (2026-02-01)


### Bug Fixes

* use latest uv build backend ([#865](https://github.com/alltuner/vibetuner/issues/865)) ([4943de8](https://github.com/alltuner/vibetuner/commit/4943de8ee0a1a0e5bc36deed1f6a00739614d432))


### Miscellaneous Chores

* **deps:** update dependency @alltuner/vibetuner to v5 ([#864](https://github.com/alltuner/vibetuner/issues/864)) ([935e311](https://github.com/alltuner/vibetuner/commit/935e311d49f52a0eda1b0f8bc8843b96e3ac0e1e))

## [5.0.0](https://github.com/alltuner/vibetuner/compare/v4.0.1...v5.0.0) (2026-02-01)


### ⚠ BREAKING CHANGES

* simplify versioning - read from pyproject.toml instead of git tags ([#858](https://github.com/alltuner/vibetuner/issues/858))

### Features

* add vibetuner scaffold adopt command ([#862](https://github.com/alltuner/vibetuner/issues/862)) ([1ab4103](https://github.com/alltuner/vibetuner/commit/1ab4103cc95ea041d65a905dad2d1f22c175f9a4))
* simplify versioning - read from pyproject.toml instead of git tags ([#858](https://github.com/alltuner/vibetuner/issues/858)) ([34e12b2](https://github.com/alltuner/vibetuner/commit/34e12b2ce3bcf96077936addc8af8d895965780c))


### Bug Fixes

* cache git branch lookup in versioning module ([#860](https://github.com/alltuner/vibetuner/issues/860)) ([9ac832b](https://github.com/alltuner/vibetuner/commit/9ac832bd06051826378dba63786b9addfab21b4b))
* remove worktree placeholder ([#863](https://github.com/alltuner/vibetuner/issues/863)) ([cff196c](https://github.com/alltuner/vibetuner/commit/cff196c7653d2d1b82c5591930c08bbfb06880d3))


### Code Refactoring

* move worktrees to sibling directory with readable names ([#861](https://github.com/alltuner/vibetuner/issues/861)) ([79c28c9](https://github.com/alltuner/vibetuner/commit/79c28c940071de17c4766c013772c88da003b332))

## [4.0.1](https://github.com/alltuner/vibetuner/compare/v4.0.0...v4.0.1) (2026-02-01)


### Bug Fixes

* require vibetuner&gt;=4.0.0 in scaffolded projects ([#855](https://github.com/alltuner/vibetuner/issues/855)) ([4186839](https://github.com/alltuner/vibetuner/commit/41868390b1f31a4d5bea878978e22ffb694133ae))


### Miscellaneous Chores

* **deps:** update dependency @alltuner/vibetuner to v4 ([#857](https://github.com/alltuner/vibetuner/issues/857)) ([325cb46](https://github.com/alltuner/vibetuner/commit/325cb4662a399356c762923d0502da7bb5d8ded5))

## [4.0.0](https://github.com/alltuner/vibetuner/compare/v3.5.0...v4.0.0) (2026-02-01)


### ⚠ BREAKING CHANGES

* self-sufficient vibetuner - no more scaffolding boilerplate ([#853](https://github.com/alltuner/vibetuner/issues/853))

### Features

* self-sufficient vibetuner - no more scaffolding boilerplate ([#853](https://github.com/alltuner/vibetuner/issues/853)) ([8747a5e](https://github.com/alltuner/vibetuner/commit/8747a5ea6c134bb9bdda3260c2edaeb1c67ed899))

## [3.5.0](https://github.com/alltuner/vibetuner/compare/v3.4.3...v3.5.0) (2026-01-29)


### Features

* add locale detection configuration via environment variables ([#850](https://github.com/alltuner/vibetuner/issues/850)) ([f6b15dc](https://github.com/alltuner/vibetuner/commit/f6b15dcbae6422d87eb88d3e68c8d679783771ff))


### Miscellaneous Chores

* update deps 2026-01-28 ([557ccee](https://github.com/alltuner/vibetuner/commit/557cceeb0ed452d25110929a2cae955f78609b36))
* update deps 2026-01-29 ([6616dd1](https://github.com/alltuner/vibetuner/commit/6616dd1835bf14d42d10ed876aebb50c1a4c9fe4))

## [3.4.3](https://github.com/alltuner/vibetuner/compare/v3.4.2...v3.4.3) (2026-01-28)


### Bug Fixes

* update default python to 3.14 ([#845](https://github.com/alltuner/vibetuner/issues/845)) ([e5209b8](https://github.com/alltuner/vibetuner/commit/e5209b80d6e6c2134c41fe0d17fc0a565b321266))


### Miscellaneous Chores

* **deps:** bump rumdl from 0.1.1 to 0.1.2 in /vibetuner-py ([#843](https://github.com/alltuner/vibetuner/issues/843)) ([e93f47c](https://github.com/alltuner/vibetuner/commit/e93f47ccd9f9369cae2157cee8d9e61a1c46e157))
* **deps:** bump vibetuner from 3.4.1 to 3.4.2 ([#844](https://github.com/alltuner/vibetuner/issues/844)) ([c651914](https://github.com/alltuner/vibetuner/commit/c651914b1fda1850a947a67b03a121faff6af4ce))

## [3.4.2](https://github.com/alltuner/vibetuner/compare/v3.4.1...v3.4.2) (2026-01-27)


### Bug Fixes

* bootstrap without requiring just or mise installed ([#840](https://github.com/alltuner/vibetuner/issues/840)) ([b9e0d94](https://github.com/alltuner/vibetuner/commit/b9e0d946b17e04eab97677e0b2792a99153fcf30))


### Miscellaneous Chores

* update deps 2026-01-27 ([b6d34c8](https://github.com/alltuner/vibetuner/commit/b6d34c81d1d5070d505e6fbb74b4a7d57dd81a4b))

## [3.4.1](https://github.com/alltuner/vibetuner/compare/v3.4.0...v3.4.1) (2026-01-27)


### Miscellaneous Chores

* update deps 2026-01-27 ([b74901d](https://github.com/alltuner/vibetuner/commit/b74901da84c02c46c389ef4dc8b406a6bbe52a0f))

## [3.4.0](https://github.com/alltuner/vibetuner/compare/v3.3.0...v3.4.0) (2026-01-26)


### Features

* add Claude Code notification system ([#835](https://github.com/alltuner/vibetuner/issues/835)) ([828686f](https://github.com/alltuner/vibetuner/commit/828686f5aa48ef267e671eeaad34720e62131d70))

## [3.3.0](https://github.com/alltuner/vibetuner/compare/v3.2.1...v3.3.0) (2026-01-26)


### Features

* expose compute_auto_port function with optional path parameter ([#826](https://github.com/alltuner/vibetuner/issues/826)) ([789480a](https://github.com/alltuner/vibetuner/commit/789480a9ce10715be13af12406afe6054f737ed9))
* skip Claude Code trust prompt in worktrees via sparse checkout ([#830](https://github.com/alltuner/vibetuner/issues/830)) ([810499e](https://github.com/alltuner/vibetuner/commit/810499ee1d041d81efea6bea2fc8d851f26e7b14))


### Miscellaneous Chores

* update deps 2026-01-26 ([5d184ab](https://github.com/alltuner/vibetuner/commit/5d184ab9a4b96e4e6574b66eed30ef286a598dbe))


### Documentation Updates

* fix README project structure and command names ([#828](https://github.com/alltuner/vibetuner/issues/828)) ([0892936](https://github.com/alltuner/vibetuner/commit/08929365853a900feaa787cafada2a44a98a94d6))

## [3.2.1](https://github.com/alltuner/vibetuner/compare/v3.2.0...v3.2.1) (2026-01-26)


### Bug Fixes

* remove DEBUG and ENVIRONMENT from template .env ([#823](https://github.com/alltuner/vibetuner/issues/823)) ([4c9341f](https://github.com/alltuner/vibetuner/commit/4c9341f49f8bee4427df2770a4b4a11e4c195c12))

## [3.2.0](https://github.com/alltuner/vibetuner/compare/v3.1.1...v3.2.0) (2026-01-24)


### Features

* add /static/fonts route for custom font support ([#821](https://github.com/alltuner/vibetuner/issues/821)) ([75708b2](https://github.com/alltuner/vibetuner/commit/75708b26ae94ecfc703aa9b76f1b5bd12c182792))

## [3.1.1](https://github.com/alltuner/vibetuner/compare/v3.1.0...v3.1.1) (2026-01-22)


### Bug Fixes

* use conventional commit title in deps-pr squash merge ([#819](https://github.com/alltuner/vibetuner/issues/819)) ([d92e723](https://github.com/alltuner/vibetuner/commit/d92e7230733df743e9495d42b3fb6f492273829c))


### Documentation Updates

* update docs to reflect vibetuner as installed package ([#816](https://github.com/alltuner/vibetuner/issues/816)) ([1aa22ec](https://github.com/alltuner/vibetuner/commit/1aa22ece31986d607520d2355d8e7e378da4ddec))

## [3.1.0](https://github.com/alltuner/vibetuner/compare/v3.0.2...v3.1.0) (2026-01-21)


### Features

* add default_language question to copier scaffold ([#812](https://github.com/alltuner/vibetuner/issues/812)) ([ec8ca99](https://github.com/alltuner/vibetuner/commit/ec8ca995d373e3fcd6f06a439b107bfea396de04))


### Miscellaneous Chores

* update dependencies ([#814](https://github.com/alltuner/vibetuner/issues/814)) ([1ae65b2](https://github.com/alltuner/vibetuner/commit/1ae65b219f8186f800954d7bfdfee8e7489962b3))

## [3.0.2](https://github.com/alltuner/vibetuner/compare/v3.0.1...v3.0.2) (2026-01-21)


### Miscellaneous Chores

* **deps:** update dependency @alltuner/vibetuner to v3 ([#810](https://github.com/alltuner/vibetuner/issues/810)) ([b26065a](https://github.com/alltuner/vibetuner/commit/b26065a636aefeaf7967934af3014218d53f70a4))

## [3.0.1](https://github.com/alltuner/vibetuner/compare/v3.0.0...v3.0.1) (2026-01-21)


### Bug Fixes

* missing parameter in the locale middleware ([#808](https://github.com/alltuner/vibetuner/issues/808)) ([ffd5911](https://github.com/alltuner/vibetuner/commit/ffd5911b432c730565d509aa29dc92e53f7a614b))

## [3.0.0](https://github.com/alltuner/vibetuner/compare/v2.53.3...v3.0.0) (2026-01-21)


### ⚠ BREAKING CHANGES

* improve multi-language support with clearer SEO semantics ([#804](https://github.com/alltuner/vibetuner/issues/804))

### Features

* improve multi-language support with clearer SEO semantics ([#804](https://github.com/alltuner/vibetuner/issues/804)) ([4402f3c](https://github.com/alltuner/vibetuner/commit/4402f3cb5231e1fe86a59874b7aff6351a4a520b))


### Miscellaneous Chores

* update dependencies ([#806](https://github.com/alltuner/vibetuner/issues/806)) ([8f542ca](https://github.com/alltuner/vibetuner/commit/8f542cab6afb54976139db6cf6f25a1aa424224a))

## [2.53.3](https://github.com/alltuner/vibetuner/compare/v2.53.2...v2.53.3) (2026-01-21)


### Miscellaneous Chores

* **deps:** bump vibetuner from 2.53.1 to 2.53.2 ([#801](https://github.com/alltuner/vibetuner/issues/801)) ([b700a5b](https://github.com/alltuner/vibetuner/commit/b700a5bf0eaddd2eabf6302afb1a0f5da76f0be3))

## [2.53.2](https://github.com/alltuner/vibetuner/compare/v2.53.1...v2.53.2) (2026-01-20)


### Bug Fixes

* use correct SessionMiddleware parameter for secure cookies ([#798](https://github.com/alltuner/vibetuner/issues/798)) ([70bcb78](https://github.com/alltuner/vibetuner/commit/70bcb78e37faea4359a55f9e1c4f52ee87ccce67))


### Miscellaneous Chores

* update dependencies ([#800](https://github.com/alltuner/vibetuner/issues/800)) ([311945c](https://github.com/alltuner/vibetuner/commit/311945cd6706b8cf515b173d47298cef2e57c74d))

## [2.53.1](https://github.com/alltuner/vibetuner/compare/v2.53.0...v2.53.1) (2026-01-20)


### Bug Fixes

* mark session cookie as Secure in production ([#795](https://github.com/alltuner/vibetuner/issues/795)) ([78e63ab](https://github.com/alltuner/vibetuner/commit/78e63ab2d6215a77fc4090341a68bdc588edc0da))

## [2.53.0](https://github.com/alltuner/vibetuner/compare/v2.52.1...v2.53.0) (2026-01-20)


### Features

* add language to automatic template context ([#793](https://github.com/alltuner/vibetuner/issues/793)) ([2696751](https://github.com/alltuner/vibetuner/commit/2696751d21c6cd80f193fcc5e2eb501fad86e901))

## [2.52.1](https://github.com/alltuner/vibetuner/compare/v2.52.0...v2.52.1) (2026-01-20)


### Bug Fixes

* allow claude to use playwright more easily ([#790](https://github.com/alltuner/vibetuner/issues/790)) ([72b3c66](https://github.com/alltuner/vibetuner/commit/72b3c66199ecebd2f1fcc83e9cd6fdd75c79b11f))

## [2.52.0](https://github.com/alltuner/vibetuner/compare/v2.51.0...v2.52.0) (2026-01-20)


### Features

* add named email address support to EmailService ([#788](https://github.com/alltuner/vibetuner/issues/788)) ([b7eb84b](https://github.com/alltuner/vibetuner/commit/b7eb84bdd5c86b3245b9daf338e1d780e464fb2d))


### Bug Fixes

* make claude plugins behave a bit more nicely ([#786](https://github.com/alltuner/vibetuner/issues/786)) ([93bce3a](https://github.com/alltuner/vibetuner/commit/93bce3a7e6137a7b84fce158c04645bbaa20c812))


### Miscellaneous Chores

* update dependencies ([#789](https://github.com/alltuner/vibetuner/issues/789)) ([396ce71](https://github.com/alltuner/vibetuner/commit/396ce711876be6681e15bd6db8b9e5040981ec2b))

## [2.51.0](https://github.com/alltuner/vibetuner/compare/v2.50.1...v2.51.0) (2026-01-20)


### Features

* add traceability params to EmailService for Mailjet ([#782](https://github.com/alltuner/vibetuner/issues/782)) ([09ffd84](https://github.com/alltuner/vibetuner/commit/09ffd84c5a4ca1a234028655017ab2f58d9a8c7c))


### Miscellaneous Chores

* update dependencies ([#784](https://github.com/alltuner/vibetuner/issues/784)) ([802eef4](https://github.com/alltuner/vibetuner/commit/802eef43a7868b7b02f2c46a79b0f09077982496))

## [2.50.1](https://github.com/alltuner/vibetuner/compare/v2.50.0...v2.50.1) (2026-01-19)


### Miscellaneous Chores

* update dependencies ([#780](https://github.com/alltuner/vibetuner/issues/780)) ([f470958](https://github.com/alltuner/vibetuner/commit/f4709580f673d3ce25eea3f0dc9583b07af55d5b))

## [2.50.0](https://github.com/alltuner/vibetuner/compare/v2.49.0...v2.50.0) (2026-01-19)


### Features

* replace SES email service with Mailjet ([#778](https://github.com/alltuner/vibetuner/issues/778)) ([af00e58](https://github.com/alltuner/vibetuner/commit/af00e58b0135a4cb39536160e52b193d17f9de57))

## [2.49.0](https://github.com/alltuner/vibetuner/compare/v2.48.0...v2.49.0) (2026-01-19)


### Features

* add lint-po linter for Gettext translation files ([#776](https://github.com/alltuner/vibetuner/issues/776)) ([df6df39](https://github.com/alltuner/vibetuner/commit/df6df39c3f895ad626819292872d416b0dc1a48a))
* expose locale_names to template context ([#774](https://github.com/alltuner/vibetuner/issues/774)) ([9a42c3b](https://github.com/alltuner/vibetuner/commit/9a42c3ba664901c45de6d1f6f720f9c1a0f8e2d4))


### Miscellaneous Chores

* update dependencies ([#777](https://github.com/alltuner/vibetuner/issues/777)) ([91af7a3](https://github.com/alltuner/vibetuner/commit/91af7a3a96ce84558ce8e1994b33e5621dee10dd))

## [2.48.0](https://github.com/alltuner/vibetuner/compare/v2.47.4...v2.48.0) (2026-01-19)


### Features

* add path-prefix language routing for SEO-friendly URLs ([#770](https://github.com/alltuner/vibetuner/issues/770)) ([30544a4](https://github.com/alltuner/vibetuner/commit/30544a4ec7c412ce1d648b44111e73dfc7ccfe8f))

## [2.47.4](https://github.com/alltuner/vibetuner/compare/v2.47.3...v2.47.4) (2026-01-18)


### Bug Fixes

* resolve Dependabot alert and add configuration ([#765](https://github.com/alltuner/vibetuner/issues/765)) ([9506210](https://github.com/alltuner/vibetuner/commit/9506210918019f4d05b96356a0d85bd7aedec4fe))


### Miscellaneous Chores

* linting and claude config ([#767](https://github.com/alltuner/vibetuner/issues/767)) ([49c87ec](https://github.com/alltuner/vibetuner/commit/49c87ec3d90b87a8a4121bb19f9f7bea8ddc2347))

## [2.47.3](https://github.com/alltuner/vibetuner/compare/v2.47.2...v2.47.3) (2026-01-16)


### Bug Fixes

* dependabot is really in a bad shape, replacing completely with r… ([#762](https://github.com/alltuner/vibetuner/issues/762)) ([c16ff61](https://github.com/alltuner/vibetuner/commit/c16ff616717d17111220611b206642823220db75))

## [2.47.2](https://github.com/alltuner/vibetuner/compare/v2.47.1...v2.47.2) (2026-01-16)


### Miscellaneous Chores

* update claude review templates to latest version ([#759](https://github.com/alltuner/vibetuner/issues/759)) ([e2d4d26](https://github.com/alltuner/vibetuner/commit/e2d4d26941d5bd0d0a52236e081a934541e1c68c))

## [2.47.1](https://github.com/alltuner/vibetuner/compare/v2.47.0...v2.47.1) (2026-01-14)


### Bug Fixes

* use builtin prek hooks instead of pre-commit hooks ([#755](https://github.com/alltuner/vibetuner/issues/755)) ([7c5aad2](https://github.com/alltuner/vibetuner/commit/7c5aad2ef1c6eb049dfb52932c08a50013b24cd4))


### Miscellaneous Chores

* update dependencies ([#758](https://github.com/alltuner/vibetuner/issues/758)) ([e5920d7](https://github.com/alltuner/vibetuner/commit/e5920d76884ebc99728222a21da84d0bb4be5e9a))
* update pre-commit hooks ([#757](https://github.com/alltuner/vibetuner/issues/757)) ([16b804f](https://github.com/alltuner/vibetuner/commit/16b804fc97bcab8ac96bfe24c0415007041d6263))

## [2.47.0](https://github.com/alltuner/vibetuner/compare/v2.46.5...v2.47.0) (2026-01-13)


### Features

* add plugins to claude repo context ([#750](https://github.com/alltuner/vibetuner/issues/750)) ([f275b93](https://github.com/alltuner/vibetuner/commit/f275b93da73a4a4258aba67e4d69b745d620d9e0))


### Miscellaneous Chores

* bump copier from 9.11.0 to 9.11.1 in /vibetuner-py ([#747](https://github.com/alltuner/vibetuner/issues/747)) ([4475dbd](https://github.com/alltuner/vibetuner/commit/4475dbd13ad62634bf9ddd8a5c3beba9adb09dba))
* update dependencies ([#754](https://github.com/alltuner/vibetuner/issues/754)) ([a2df1c4](https://github.com/alltuner/vibetuner/commit/a2df1c41809faa3d1b93eed4f69ed979d4896226))

## [2.46.5](https://github.com/alltuner/vibetuner/compare/v2.46.4...v2.46.5) (2026-01-09)


### Miscellaneous Chores

* allow code to close issues and show commits ([#744](https://github.com/alltuner/vibetuner/issues/744)) ([4800743](https://github.com/alltuner/vibetuner/commit/4800743db79c2face3a01f8a01e4a97dd8b1767f))

## [2.46.4](https://github.com/alltuner/vibetuner/compare/v2.46.3...v2.46.4) (2026-01-09)


### Miscellaneous Chores

* improve claude settings ([#740](https://github.com/alltuner/vibetuner/issues/740)) ([24bfa74](https://github.com/alltuner/vibetuner/commit/24bfa7496a185d81aa50278823ad456269edb57c))

## [2.46.3](https://github.com/alltuner/vibetuner/compare/v2.46.2...v2.46.3) (2026-01-09)


### Miscellaneous Chores

* update dependencies and enable playwright ([#738](https://github.com/alltuner/vibetuner/issues/738)) ([e86548b](https://github.com/alltuner/vibetuner/commit/e86548bf112362faf850d1bcefbbf3f0d5ad051a))

## [2.46.2](https://github.com/alltuner/vibetuner/compare/v2.46.1...v2.46.2) (2026-01-08)


### Miscellaneous Chores

* update tool ecosystem to favor mise ([#736](https://github.com/alltuner/vibetuner/issues/736)) ([ae3a069](https://github.com/alltuner/vibetuner/commit/ae3a0692c9b516dfe53899d78782e09c2ff5514e))

## [2.46.1](https://github.com/alltuner/vibetuner/compare/v2.46.0...v2.46.1) (2026-01-08)


### Documentation Updates

* add worktree management documentation ([#734](https://github.com/alltuner/vibetuner/issues/734)) ([0a0dfa2](https://github.com/alltuner/vibetuner/commit/0a0dfa218b0789c0acb11b3fdb2a785dc0362102))

## [2.46.0](https://github.com/alltuner/vibetuner/compare/v2.45.0...v2.46.0) (2026-01-08)


### Features

* add feature-rebase command to sync worktree with main ([#731](https://github.com/alltuner/vibetuner/issues/731)) ([75833ca](https://github.com/alltuner/vibetuner/commit/75833ca8dcf03a34055c09d170aba4c6a4c758ac))
* creates new action to update dependencies and scaffolding for scaffolded projects ([#729](https://github.com/alltuner/vibetuner/issues/729)) ([423c037](https://github.com/alltuner/vibetuner/commit/423c0375925f9685c067c8df708ca23b7b956ddf))
* improve feature-done and feature-drop with flexible input ([#732](https://github.com/alltuner/vibetuner/issues/732)) ([5a48354](https://github.com/alltuner/vibetuner/commit/5a48354d1ec3326183af5f8e2c71b12fb4aebe36))


### Bug Fixes

* cd to main worktree before deleting branch in feature-done/drop ([#733](https://github.com/alltuner/vibetuner/issues/733)) ([c2b98bf](https://github.com/alltuner/vibetuner/commit/c2b98bf21da8fcfac4b2ed367172c885882103f1))


### Miscellaneous Chores

* **main:** release 2.45.0 ([#728](https://github.com/alltuner/vibetuner/issues/728)) ([b95acf0](https://github.com/alltuner/vibetuner/commit/b95acf0202378c23a6e896f33a346b580db8bda5))

## [2.45.0](https://github.com/alltuner/vibetuner/compare/v2.44.2...v2.45.0) (2026-01-08)


### Features

* add worktrees directory placeholder to template ([#724](https://github.com/alltuner/vibetuner/issues/724)) ([495562b](https://github.com/alltuner/vibetuner/commit/495562b6b4540690279d05dcf1171c65bed11d57))
* allow parallel development using worktrees ([#727](https://github.com/alltuner/vibetuner/issues/727)) ([df32b1a](https://github.com/alltuner/vibetuner/commit/df32b1afbe6961450764e0d480dba2dfcd57a939))

## [2.44.2](https://github.com/alltuner/vibetuner/compare/v2.44.1...v2.44.2) (2026-01-07)


### Bug Fixes

* move to the latest prek version ([#722](https://github.com/alltuner/vibetuner/issues/722)) ([fc9f6a1](https://github.com/alltuner/vibetuner/commit/fc9f6a1b9d1de8e107f358f34fe2637c5412a6b2))

## [2.44.1](https://github.com/alltuner/vibetuner/compare/v2.44.0...v2.44.1) (2026-01-07)


### Bug Fixes

* add copy-core-templates stub for backwards compatibility ([#719](https://github.com/alltuner/vibetuner/issues/719)) ([70cc5e0](https://github.com/alltuner/vibetuner/commit/70cc5e029abc7d2f3d3f5ff04f64af8d863fba1b))


### Miscellaneous Chores

* update dependencies ([#721](https://github.com/alltuner/vibetuner/issues/721)) ([0fe2db4](https://github.com/alltuner/vibetuner/commit/0fe2db4ebe3f18ea0c3637b2767617327f59fd1f))

## [2.44.0](https://github.com/alltuner/vibetuner/compare/v2.43.0...v2.44.0) (2026-01-07)


### Features

* add deps-pr command for automated dependency updates ([#714](https://github.com/alltuner/vibetuner/issues/714)) ([4e45d08](https://github.com/alltuner/vibetuner/commit/4e45d0818a4989a8c8fb0dbeefb8bc248436ef92))


### Bug Fixes

* pin prek to 0.2.25 (0.2.26 missing arm64 wheel) ([#716](https://github.com/alltuner/vibetuner/issues/716)) ([51c762a](https://github.com/alltuner/vibetuner/commit/51c762a71d79d8a9a5a3666afa6dbf367606095c))


### Miscellaneous Chores

* update dependencies ([#717](https://github.com/alltuner/vibetuner/issues/717)) ([0e6e4bf](https://github.com/alltuner/vibetuner/commit/0e6e4bfe9cfc4e42ca1d9d1ebbda6a3066135617))

## [2.43.0](https://github.com/alltuner/vibetuner/compare/v2.42.1...v2.43.0) (2026-01-07)


### Features

* improve worktree management with hash-based directories ([#712](https://github.com/alltuner/vibetuner/issues/712)) ([11c7522](https://github.com/alltuner/vibetuner/commit/11c752202f67aab8ab350d4dab84b7dc5252c6af))

## [2.42.1](https://github.com/alltuner/vibetuner/compare/v2.42.0...v2.42.1) (2026-01-07)


### Bug Fixes

* run mise trust in new worktrees ([#710](https://github.com/alltuner/vibetuner/issues/710)) ([6ff0b1e](https://github.com/alltuner/vibetuner/commit/6ff0b1ebfa289f0d241d910337f498517d3a3555))

## [2.42.0](https://github.com/alltuner/vibetuner/compare/v2.41.0...v2.42.0) (2026-01-07)


### Features

* add auto-port selection for local development ([#705](https://github.com/alltuner/vibetuner/issues/705)) ([3aeea30](https://github.com/alltuner/vibetuner/commit/3aeea3080349aba4930336bdef3d8dac8d52b0b5))
* add git worktree support for feature development ([#707](https://github.com/alltuner/vibetuner/issues/707)) ([c68f77f](https://github.com/alltuner/vibetuner/commit/c68f77fd3b12bad93ae3b63cd8b402a588091248))
* add local-all command for simplified local development ([#709](https://github.com/alltuner/vibetuner/issues/709)) ([cc763d6](https://github.com/alltuner/vibetuner/commit/cc763d6b5b45e02d5e0d5c4c167361607c1f18a1))

## [2.41.0](https://github.com/alltuner/vibetuner/compare/v2.40.0...v2.41.0) (2026-01-07)


### Features

* include playwriter mcp ([#703](https://github.com/alltuner/vibetuner/issues/703)) ([0fe01f8](https://github.com/alltuner/vibetuner/commit/0fe01f8d361b0eca31286e5d57312418d1aafbe3))

## [2.40.0](https://github.com/alltuner/vibetuner/compare/v2.39.2...v2.40.0) (2026-01-07)


### Features

* dynamic vibetuner templates for Tailwind CSS scanning ([#700](https://github.com/alltuner/vibetuner/issues/700)) ([e902e4a](https://github.com/alltuner/vibetuner/commit/e902e4a25709a9d2e966b41af60b8669e8b10cc4))


### Bug Fixes

* remove daisyui properties workaround ([#702](https://github.com/alltuner/vibetuner/issues/702)) ([678e8d0](https://github.com/alltuner/vibetuner/commit/678e8d02b91d87046cc65fef8a6e04057e1741c3))

## [2.39.2](https://github.com/alltuner/vibetuner/compare/v2.39.1...v2.39.2) (2026-01-04)


### Miscellaneous Chores

* update dependencies ([#697](https://github.com/alltuner/vibetuner/issues/697)) ([025ae8c](https://github.com/alltuner/vibetuner/commit/025ae8c9b67c3f36d799808c477c237d70a993c4))

## [2.39.1](https://github.com/alltuner/vibetuner/compare/v2.39.0...v2.39.1) (2025-12-21)


### Miscellaneous Chores

* update deps and pre-commit ([#689](https://github.com/alltuner/vibetuner/issues/689)) ([b8ab284](https://github.com/alltuner/vibetuner/commit/b8ab284ee26a5357a65e8e2b614aa37926c5bd46))

## [2.39.0](https://github.com/alltuner/vibetuner/compare/v2.38.0...v2.39.0) (2025-12-17)


### Features

* add default dependabot.yml to template with bun ecosystem ([#685](https://github.com/alltuner/vibetuner/issues/685)) ([dc6d64a](https://github.com/alltuner/vibetuner/commit/dc6d64af47889367e871eb9d3d06ed7e70314ba8))
* enhance renovate config and add documentation domains to template ([#687](https://github.com/alltuner/vibetuner/issues/687)) ([13b8f02](https://github.com/alltuner/vibetuner/commit/13b8f02e15a2601c99f618cd5e300da788abd432))

## [2.38.0](https://github.com/alltuner/vibetuner/compare/v2.37.0...v2.38.0) (2025-12-17)


### Features

* **templates:** add render_template_string helper for SSE responses ([#683](https://github.com/alltuner/vibetuner/issues/683)) ([064609e](https://github.com/alltuner/vibetuner/commit/064609e95d4519e1d9116ca8e77b1cb3e3c77527))


### Documentation Updates

* **template:** add Tailwind CSS best practices to scaffold guide ([#680](https://github.com/alltuner/vibetuner/issues/680)) ([90906c4](https://github.com/alltuner/vibetuner/commit/90906c4c7fb01d004b65439c9225d3ee00495d04)), closes [#645](https://github.com/alltuner/vibetuner/issues/645)
* **template:** fix task registration instructions to prevent circular imports ([#682](https://github.com/alltuner/vibetuner/issues/682)) ([c87eab8](https://github.com/alltuner/vibetuner/commit/c87eab82e4bbd0718c38b4e89392b2b7cbf1121d)), closes [#611](https://github.com/alltuner/vibetuner/issues/611)

## [2.37.0](https://github.com/alltuner/vibetuner/compare/v2.36.8...v2.37.0) (2025-12-16)


### Features

* add support for X-Forwarded-For headers via Granian proxy wrapper ([#679](https://github.com/alltuner/vibetuner/issues/679)) ([2619336](https://github.com/alltuner/vibetuner/commit/26193369603db818deed9370e1d206c242809e7a))


### Miscellaneous Chores

* bump @tailwindcss/cli from 4.1.17 to 4.1.18 in /vibetuner-js ([#668](https://github.com/alltuner/vibetuner/issues/668)) ([878b15a](https://github.com/alltuner/vibetuner/commit/878b15a4de342e61e890557dc47b3ffd40769172))
* bump actions/download-artifact from 6 to 7 ([#665](https://github.com/alltuner/vibetuner/issues/665)) ([e4327a0](https://github.com/alltuner/vibetuner/commit/e4327a0ca1f0ba6e4a889bd12942a8a4aaa9cef6))
* bump actions/upload-artifact from 5 to 6 ([#666](https://github.com/alltuner/vibetuner/issues/666)) ([d6622d1](https://github.com/alltuner/vibetuner/commit/d6622d1519463156017408614f8815f823f37bfc))
* bump daisyui from 5.5.11 to 5.5.14 in /vibetuner-js ([#669](https://github.com/alltuner/vibetuner/issues/669)) ([28a5f96](https://github.com/alltuner/vibetuner/commit/28a5f960570f3e1078fea203a222a592129b711c))
* bump prek from 0.2.21 to 0.2.22 in /vibetuner-py ([#674](https://github.com/alltuner/vibetuner/issues/674)) ([0cf42c6](https://github.com/alltuner/vibetuner/commit/0cf42c6d0db3c42233433a3f372d2e01bdda143d))
* bump ruff from 0.14.8 to 0.14.9 in /vibetuner-py ([#670](https://github.com/alltuner/vibetuner/issues/670)) ([d8d2e15](https://github.com/alltuner/vibetuner/commit/d8d2e157f5b146136c0b1b88758175047d9417d9))
* bump tailwindcss from 4.1.17 to 4.1.18 in /vibetuner-js ([#671](https://github.com/alltuner/vibetuner/issues/671)) ([f5618bb](https://github.com/alltuner/vibetuner/commit/f5618bbb88ac1a2f81b791582836a74602409758))
* bump ty from 0.0.1a33 to 0.0.1a34 in /vibetuner-py ([#672](https://github.com/alltuner/vibetuner/issues/672)) ([4d0b258](https://github.com/alltuner/vibetuner/commit/4d0b2583615d232c9572b1718c18bea2a72d70f4))
* bump types-authlib from 1.6.5.20251005 to 1.6.6.20251214 in /vibetuner-py ([#667](https://github.com/alltuner/vibetuner/issues/667)) ([8c08bd5](https://github.com/alltuner/vibetuner/commit/8c08bd561911ad6df87f5a8ee3cc87fbd6a0d855))
* bump uv-bump from 0.3.2 to 0.4.0 in /vibetuner-py ([#673](https://github.com/alltuner/vibetuner/issues/673)) ([2b5f838](https://github.com/alltuner/vibetuner/commit/2b5f838e42be4206116e53537a1310de3439ebca))
* **deps:** update github artifact actions (major) ([#664](https://github.com/alltuner/vibetuner/issues/664)) ([1aa893f](https://github.com/alltuner/vibetuner/commit/1aa893fb92adbb84badc0eb8ea7077b1838b1b55))
* update pre-commit and deps ([#677](https://github.com/alltuner/vibetuner/issues/677)) ([da63233](https://github.com/alltuner/vibetuner/commit/da6323327e0074937e7d6133c6d19fc7a5b99475))


### Documentation Updates

* **template:** prevent circular imports in task registration ([#678](https://github.com/alltuner/vibetuner/issues/678)) ([f602b0e](https://github.com/alltuner/vibetuner/commit/f602b0e1f68c6fa3c0822831b9b812099781f530))

## [2.36.8](https://github.com/alltuner/vibetuner/compare/v2.36.7...v2.36.8) (2025-12-10)


### Bug Fixes

* make deployments reliable cacheable and robust ([#662](https://github.com/alltuner/vibetuner/issues/662)) ([bbf23a6](https://github.com/alltuner/vibetuner/commit/bbf23a6ecb98206076984e29da71f7309578a411))


### Miscellaneous Chores

* bump pytest from 9.0.1 to 9.0.2 in /vibetuner-py ([#661](https://github.com/alltuner/vibetuner/issues/661)) ([31ff5e0](https://github.com/alltuner/vibetuner/commit/31ff5e059d9ac089cf6652fbc43d6cad212c24fc))
* bump ruff from 0.14.7 to 0.14.8 in /vibetuner-py ([#659](https://github.com/alltuner/vibetuner/issues/659)) ([53f098b](https://github.com/alltuner/vibetuner/commit/53f098b7758b411a2a85ee09d7ec29929fa7c2bf))

## [2.36.7](https://github.com/alltuner/vibetuner/compare/v2.36.6...v2.36.7) (2025-12-02)


### Bug Fixes

* await mongo_client.close() in teardown_mongodb ([#648](https://github.com/alltuner/vibetuner/issues/648)) ([6b69692](https://github.com/alltuner/vibetuner/commit/6b696927c943380af9d454e7f71472f14c9bf596))


### Miscellaneous Chores

* **template:** add frontend-design skill to permissions whitelist ([#643](https://github.com/alltuner/vibetuner/issues/643)) ([41334fb](https://github.com/alltuner/vibetuner/commit/41334fbdcce7fc293c1579543ed84e61826577d9))


### Documentation Updates

* improve CLI and model documentation ([#651](https://github.com/alltuner/vibetuner/issues/651)) ([2f608a7](https://github.com/alltuner/vibetuner/commit/2f608a73d08842eea910222c479360cabc9961ff))

## [2.36.6](https://github.com/alltuner/vibetuner/compare/v2.36.5...v2.36.6) (2025-12-02)


### Miscellaneous Chores

* remove direct sniffio dependency ([#641](https://github.com/alltuner/vibetuner/issues/641)) ([b8a402c](https://github.com/alltuner/vibetuner/commit/b8a402c9953cc9225ff3caac3fc3500093716796))

## [2.36.5](https://github.com/alltuner/vibetuner/compare/v2.36.4...v2.36.5) (2025-12-02)


### Bug Fixes

* include core-templates in initial scaffold commit ([#639](https://github.com/alltuner/vibetuner/issues/639)) ([6480fac](https://github.com/alltuner/vibetuner/commit/6480facc2eefd6dfe300b6fc55a87af3906e4ee3))

## [2.36.4](https://github.com/alltuner/vibetuner/compare/v2.36.3...v2.36.4) (2025-12-02)


### Miscellaneous Chores

* comment out optional MONGODB_URL and REDIS_URL in template ([#637](https://github.com/alltuner/vibetuner/issues/637)) ([8341398](https://github.com/alltuner/vibetuner/commit/8341398037df8e2df0ed8a8c4f7b9055e25f80c9))

## [2.36.3](https://github.com/alltuner/vibetuner/compare/v2.36.2...v2.36.3) (2025-12-02)


### Code Refactoring

* symlink pre-commit config and remove --no-sources from dev commands ([#636](https://github.com/alltuner/vibetuner/issues/636)) ([e809191](https://github.com/alltuner/vibetuner/commit/e8091919b1e8d6b88787312b73de8479991c8426))


### Miscellaneous Chores

* remove unused enable_job_queue and update LLM docs ([#634](https://github.com/alltuner/vibetuner/issues/634)) ([ac2682b](https://github.com/alltuner/vibetuner/commit/ac2682bb395bb15760043cef2f0307a21174e218))

## [2.36.2](https://github.com/alltuner/vibetuner/compare/v2.36.1...v2.36.2) (2025-12-02)


### Bug Fixes

* allow CLI to run outside project directory ([#632](https://github.com/alltuner/vibetuner/issues/632)) ([863cf45](https://github.com/alltuner/vibetuner/commit/863cf45c024c8edcdffac063c28d1de8a715926d))

## [2.36.1](https://github.com/alltuner/vibetuner/compare/v2.36.0...v2.36.1) (2025-12-01)


### Documentation Updates

* update documentation for SQLModel support and flexible databases ([#628](https://github.com/alltuner/vibetuner/issues/628)) ([9cd7db5](https://github.com/alltuner/vibetuner/commit/9cd7db53564758d2ec26bce4c9527af0ea3b58d7))

## [2.36.0](https://github.com/alltuner/vibetuner/compare/v2.35.1...v2.36.0) (2025-12-01)


### Features

* add optional SQLModel/SQLAlchemy support ([#623](https://github.com/alltuner/vibetuner/issues/623)) ([4fa2249](https://github.com/alltuner/vibetuner/commit/4fa2249959ab5230f31c4b2ea4e2b210ae932a78))


### Code Refactoring

* move SQLModel schema creation to CLI and improve local dev workflow ([#627](https://github.com/alltuner/vibetuner/issues/627)) ([7d89e1d](https://github.com/alltuner/vibetuner/commit/7d89e1d6498233ea54298f811a3a9e558f085765))

## [2.35.1](https://github.com/alltuner/vibetuner/compare/v2.35.0...v2.35.1) (2025-12-01)


### Documentation Updates

* fix outdated MongoDB and template documentation ([#621](https://github.com/alltuner/vibetuner/issues/621)) ([2b3d2bf](https://github.com/alltuner/vibetuner/commit/2b3d2bf033fc6fc88d1308735105b4d72b5f9928))

## [2.35.0](https://github.com/alltuner/vibetuner/compare/v2.34.4...v2.35.0) (2025-11-30)


### Features

* make MongoDB and Redis configuration optional ([#618](https://github.com/alltuner/vibetuner/issues/618)) ([570a84e](https://github.com/alltuner/vibetuner/commit/570a84ef67c65631adac84fd5d3fa6a3553eab63))


### Miscellaneous Chores

* update dependencies and pre-commit hooks ([#616](https://github.com/alltuner/vibetuner/issues/616)) ([df09832](https://github.com/alltuner/vibetuner/commit/df09832e86b8eee58f09cd27c98a5bbc47bc96c1))

## [2.34.4](https://github.com/alltuner/vibetuner/compare/v2.34.3...v2.34.4) (2025-11-27)


### Bug Fixes

* **docker:** use python directly in healthcheck ([#614](https://github.com/alltuner/vibetuner/issues/614)) ([09fa99e](https://github.com/alltuner/vibetuner/commit/09fa99e38cec047a83b8837c59649b08c21fc2c2))

## [2.34.3](https://github.com/alltuner/vibetuner/compare/v2.34.2...v2.34.3) (2025-11-27)


### Bug Fixes

* **docker:** add --link to all COPY instructions in runtime stage ([#609](https://github.com/alltuner/vibetuner/issues/609)) ([61a15cc](https://github.com/alltuner/vibetuner/commit/61a15cc02fa9e8d2b13c997e989ae3e1725bd411))

## [2.34.2](https://github.com/alltuner/vibetuner/compare/v2.34.1...v2.34.2) (2025-11-27)


### Bug Fixes

* do not include all extras ([#606](https://github.com/alltuner/vibetuner/issues/606)) ([c50f0ba](https://github.com/alltuner/vibetuner/commit/c50f0ba4b7c5f09d3454d5fc3dd93e4ccbe92d59))

## [2.34.1](https://github.com/alltuner/vibetuner/compare/v2.34.0...v2.34.1) (2025-11-27)


### Miscellaneous Chores

* extend allowed WebFetch hosts for dependency documentation ([#604](https://github.com/alltuner/vibetuner/issues/604)) ([2bd66c1](https://github.com/alltuner/vibetuner/commit/2bd66c163c75a0045686e3bd7d92c244c71df675))

## [2.34.0](https://github.com/alltuner/vibetuner/compare/v2.33.0...v2.34.0) (2025-11-27)


### Features

* **docker:** optimize Dockerfile with non-editable install and multi-stage build ([#601](https://github.com/alltuner/vibetuner/issues/601)) ([cac6f51](https://github.com/alltuner/vibetuner/commit/cac6f51e9beb46cd636a27957d2ad828f3074aaa))

## [2.33.0](https://github.com/alltuner/vibetuner/compare/v2.32.0...v2.33.0) (2025-11-27)


### Features

* make production worker verbose logging configurable via settings.debug ([#596](https://github.com/alltuner/vibetuner/issues/596)) ([a2171b1](https://github.com/alltuner/vibetuner/commit/a2171b14321ed628aac8a52710f41e4fd56b6b7a))

## [2.32.0](https://github.com/alltuner/vibetuner/compare/v2.31.1...v2.32.0) (2025-11-26)


### Features

* add configurable Streaq worker concurrency ([#593](https://github.com/alltuner/vibetuner/issues/593)) ([aa2d94e](https://github.com/alltuner/vibetuner/commit/aa2d94e7e7aa3cba1023c9cdd1a7aac5993e2624))


### Bug Fixes

* **template:** use app config in lifespan modules ([#591](https://github.com/alltuner/vibetuner/issues/591)) ([9382f7d](https://github.com/alltuner/vibetuner/commit/9382f7d48be2eb269b95e591413adadd130a9c19))

## [2.31.1](https://github.com/alltuner/vibetuner/compare/v2.31.0...v2.31.1) (2025-11-26)


### Miscellaneous Chores

* update dependencies ([#587](https://github.com/alltuner/vibetuner/issues/587)) ([4cfd281](https://github.com/alltuner/vibetuner/commit/4cfd281dbc8b728efd007f34399b8fcd037f6320))

## [2.31.0](https://github.com/alltuner/vibetuner/compare/v2.30.3...v2.31.0) (2025-11-26)


### Features

* optimize Docker build caching and parallelization ([#585](https://github.com/alltuner/vibetuner/issues/585)) ([4d4e5d2](https://github.com/alltuner/vibetuner/commit/4d4e5d2f6e5223264374fc6f581d29f696cb44a7))

## [2.30.3](https://github.com/alltuner/vibetuner/compare/v2.30.2...v2.30.3) (2025-11-26)


### Bug Fixes

* use consistent ENVIRONMENT values (prod/dev) ([#579](https://github.com/alltuner/vibetuner/issues/579)) ([04bbbe0](https://github.com/alltuner/vibetuner/commit/04bbbe0fc653c4023ed1ce2b844afb2121df6991))

## [2.30.2](https://github.com/alltuner/vibetuner/compare/v2.30.1...v2.30.2) (2025-11-26)


### Miscellaneous Chores

* update dependencies ([#576](https://github.com/alltuner/vibetuner/issues/576)) ([f9b46e0](https://github.com/alltuner/vibetuner/commit/f9b46e081f51a3cdb5ac637742cffa1d787bde4b))

## [2.30.1](https://github.com/alltuner/vibetuner/compare/v2.30.0...v2.30.1) (2025-11-25)


### Code Refactoring

* remove custom NamespacedRedis wrapper ([#574](https://github.com/alltuner/vibetuner/issues/574)) ([8e50a96](https://github.com/alltuner/vibetuner/commit/8e50a961e6d95b092edc3fa37521a1c4d0abbfd0))

## [2.30.0](https://github.com/alltuner/vibetuner/compare/v2.29.0...v2.30.0) (2025-11-25)


### Features

* add sdiff and sdiffstore to NamespacedRedis ([#571](https://github.com/alltuner/vibetuner/issues/571)) ([1cfc143](https://github.com/alltuner/vibetuner/commit/1cfc14335b2958bdfd3b8036d5fc2be3a5de2380))


### Bug Fixes

* resolve set type hint shadowing in NamespacedRedis ([#573](https://github.com/alltuner/vibetuner/issues/573)) ([383513b](https://github.com/alltuner/vibetuner/commit/383513bbcd3519a348346db0827caf99954ab500))

## [2.29.0](https://github.com/alltuner/vibetuner/compare/v2.28.6...v2.29.0) (2025-11-25)


### Features

* add Redis key namespacing by project and environment ([#567](https://github.com/alltuner/vibetuner/issues/567)) ([4ebacd9](https://github.com/alltuner/vibetuner/commit/4ebacd95e09225e124eee92f8ecce1ccaf58b167))

## [2.28.6](https://github.com/alltuner/vibetuner/compare/v2.28.5...v2.28.6) (2025-11-25)


### Code Refactoring

* move core-template-symlink to scaffold link subcommand ([#565](https://github.com/alltuner/vibetuner/issues/565)) ([f7768d2](https://github.com/alltuner/vibetuner/commit/f7768d2eb511e514fdb41942f28ded8e69c05dfd))

## [2.28.5](https://github.com/alltuner/vibetuner/compare/v2.28.4...v2.28.5) (2025-11-24)


### Bug Fixes

* handle existing symlink in core-template-symlink command ([#562](https://github.com/alltuner/vibetuner/issues/562)) ([8e709ea](https://github.com/alltuner/vibetuner/commit/8e709ea6ae86a732105db49396dd40c77ead8188))

## [2.28.4](https://github.com/alltuner/vibetuner/compare/v2.28.3...v2.28.4) (2025-11-24)


### Bug Fixes

* implement check_bucket flag in BlobService.object_exists ([#560](https://github.com/alltuner/vibetuner/issues/560)) ([890bd1e](https://github.com/alltuner/vibetuner/commit/890bd1ef9351f13464a6a2c07a11cc97a22c3891))
* remove project-specific models from link inference ([#559](https://github.com/alltuner/vibetuner/issues/559)) ([8128ab8](https://github.com/alltuner/vibetuner/commit/8128ab86cdc7f2bd31d0764b42d29a180d69b5d4))
* secure debug routes in production with token-based auth ([#556](https://github.com/alltuner/vibetuner/issues/556)) ([0236f35](https://github.com/alltuner/vibetuner/commit/0236f351cf838700b818892e6d9bee0559cc29b0))


### Miscellaneous Chores

* update dependencies ([#561](https://github.com/alltuner/vibetuner/issues/561)) ([73354dc](https://github.com/alltuner/vibetuner/commit/73354dcd4a4594cbe9ee383e25732fc2ee849fdb))

## [2.28.3](https://github.com/alltuner/vibetuner/compare/v2.28.2...v2.28.3) (2025-11-24)


### Bug Fixes

* **deps:** update dependency copier to &gt;=9.11.0,&lt;9.11.1 ([#554](https://github.com/alltuner/vibetuner/issues/554)) ([efa7ba8](https://github.com/alltuner/vibetuner/commit/efa7ba80fa774cedb74a117bb114bfa00930bee2))
* **email:** replace blocking boto3 with async aioboto3 in SESEmailService ([#552](https://github.com/alltuner/vibetuner/issues/552)) ([9f3243b](https://github.com/alltuner/vibetuner/commit/9f3243be6311317a3b558326eb60b9f8c08c75ef)), closes [#451](https://github.com/alltuner/vibetuner/issues/451)


### Miscellaneous Chores

* **deps:** update actions/checkout action to v6 ([#553](https://github.com/alltuner/vibetuner/issues/553)) ([0201254](https://github.com/alltuner/vibetuner/commit/02012545f6980795e4d66c53eb25a3a301ed5a0d))
* remove unused ffmpeg dependency from Dockerfile ([#549](https://github.com/alltuner/vibetuner/issues/549)) ([d2cf0be](https://github.com/alltuner/vibetuner/commit/d2cf0be716496dc474e7037dd95f92fb28c0a657)), closes [#505](https://github.com/alltuner/vibetuner/issues/505)
* update dependencies ([#555](https://github.com/alltuner/vibetuner/issues/555)) ([5a6d351](https://github.com/alltuner/vibetuner/commit/5a6d351e74b467cea8beb8d6b43b77a185310a3f))

## [2.28.2](https://github.com/alltuner/vibetuner/compare/v2.28.1...v2.28.2) (2025-11-19)


### Code Refactoring

* **services:** extract S3 operations into reusable storage service ([#546](https://github.com/alltuner/vibetuner/issues/546)) ([3814174](https://github.com/alltuner/vibetuner/commit/3814174af4ffc5006886be028b1c7139e220aaee))

## [2.28.1](https://github.com/alltuner/vibetuner/compare/v2.28.0...v2.28.1) (2025-11-19)


### Miscellaneous Chores

* **deps:** update python docker tag ([#479](https://github.com/alltuner/vibetuner/issues/479)) ([20836ba](https://github.com/alltuner/vibetuner/commit/20836ba14de4377f55051fc0d3b98e767f5cc4bc))
* update dependencies ([#545](https://github.com/alltuner/vibetuner/issues/545)) ([fe6b255](https://github.com/alltuner/vibetuner/commit/fe6b255d79388e5de5a6718e5f48bb6a6129f98a))

## [2.28.0](https://github.com/alltuner/vibetuner/compare/v2.27.1...v2.28.0) (2025-11-19)


### Features

* replace pre-commit with prek ([#541](https://github.com/alltuner/vibetuner/issues/541)) ([fb3ddc2](https://github.com/alltuner/vibetuner/commit/fb3ddc2dc7cba9aae19caa16bbe16abc22cabcee))

## [2.27.1](https://github.com/alltuner/vibetuner/compare/v2.27.0...v2.27.1) (2025-11-19)


### Bug Fixes

* make context management for tasks a bit nicer to extend ([#539](https://github.com/alltuner/vibetuner/issues/539)) ([0c420fd](https://github.com/alltuner/vibetuner/commit/0c420fdefac682512eca643aa0707338f759bd9d))


### Miscellaneous Chores

* bump rumdl from 0.0.177 to 0.0.178 in /vibetuner-py ([#537](https://github.com/alltuner/vibetuner/issues/537)) ([e944739](https://github.com/alltuner/vibetuner/commit/e94473911c38d42dd8ca7fbcaf723c80e0d6e457))
* **deps:** update redis docker tag to v8.4 ([#538](https://github.com/alltuner/vibetuner/issues/538)) ([a07c799](https://github.com/alltuner/vibetuner/commit/a07c799825556b1b689420042ef22cf3f88afb2c))

## [2.27.0](https://github.com/alltuner/vibetuner/compare/v2.26.9...v2.27.0) (2025-11-17)


### Features

* add custom Jinja2 filter registration system ([#535](https://github.com/alltuner/vibetuner/issues/535)) ([64cc6d8](https://github.com/alltuner/vibetuner/commit/64cc6d8df843354ade7c3e1a0e29c88b56a7c6c2))

## [2.26.9](https://github.com/alltuner/vibetuner/compare/v2.26.8...v2.26.9) (2025-11-17)


### Bug Fixes

* docker build for core templates ([#532](https://github.com/alltuner/vibetuner/issues/532)) ([15338d5](https://github.com/alltuner/vibetuner/commit/15338d529819af24d625d1e6e8d3224da4f3bc6f))
* fix compose config ([#534](https://github.com/alltuner/vibetuner/issues/534)) ([c63e35a](https://github.com/alltuner/vibetuner/commit/c63e35ade39e30c041604d6908212ce8379400bb))

## [2.26.8](https://github.com/alltuner/vibetuner/compare/v2.26.7...v2.26.8) (2025-11-17)


### Bug Fixes

* allow frontend to have a custom context ([#530](https://github.com/alltuner/vibetuner/issues/530)) ([9014f9f](https://github.com/alltuner/vibetuner/commit/9014f9faf2c8f78bc89c4a26929e44a45d64fa75))

## [2.26.7](https://github.com/alltuner/vibetuner/compare/v2.26.6...v2.26.7) (2025-11-17)


### Bug Fixes

* allow custom middlewares ([#528](https://github.com/alltuner/vibetuner/issues/528)) ([658f36a](https://github.com/alltuner/vibetuner/commit/658f36ae3ad3d75fa34d62e7781c00e509370726))

## [2.26.6](https://github.com/alltuner/vibetuner/compare/v2.26.5...v2.26.6) (2025-11-17)


### Bug Fixes

* improve annotation for async generators ([#526](https://github.com/alltuner/vibetuner/issues/526)) ([1309233](https://github.com/alltuner/vibetuner/commit/13092335569e1dba764e1a0ae3fbaa0042262d1d))

## [2.26.5](https://github.com/alltuner/vibetuner/compare/v2.26.4...v2.26.5) (2025-11-17)


### Code Refactoring

* **tasks:** migrate from context-based to lifespan-based pattern ([#524](https://github.com/alltuner/vibetuner/issues/524)) ([a84852c](https://github.com/alltuner/vibetuner/commit/a84852cb410c7196b0b4bba9ca78ea96dfd4b8b0))

## [2.26.4](https://github.com/alltuner/vibetuner/compare/v2.26.3...v2.26.4) (2025-11-17)


### Miscellaneous Chores

* update pre-commit ([#522](https://github.com/alltuner/vibetuner/issues/522)) ([2248a73](https://github.com/alltuner/vibetuner/commit/2248a73a6434abdd4f813ad6ea5a96d69126adda))

## [2.26.3](https://github.com/alltuner/vibetuner/compare/v2.26.2...v2.26.3) (2025-11-15)


### Miscellaneous Chores

* remove backwards compatibility for legacy template and module locations ([#520](https://github.com/alltuner/vibetuner/issues/520)) ([35ca29c](https://github.com/alltuner/vibetuner/commit/35ca29cd6bef7f1c248a181a3bf063ebe1a4d3ee))

## [2.26.2](https://github.com/alltuner/vibetuner/compare/v2.26.1...v2.26.2) (2025-11-15)


### Bug Fixes

* bootstrap Release Please for template ([#518](https://github.com/alltuner/vibetuner/issues/518)) ([ce07e3c](https://github.com/alltuner/vibetuner/commit/ce07e3ca014d8772b11d6910931f693d07d610b0))

## [2.26.1](https://github.com/alltuner/vibetuner/compare/v2.26.0...v2.26.1) (2025-11-15)


### Bug Fixes

* release-please fails without that file ([#516](https://github.com/alltuner/vibetuner/issues/516)) ([46285ea](https://github.com/alltuner/vibetuner/commit/46285eae28d2f2b1848a3ea555708be23806a43d))

## [2.26.0](https://github.com/alltuner/vibetuner/compare/v2.25.0...v2.26.0) (2025-11-15)


### Features

* add Release Please integration to vibetuner-template ([#514](https://github.com/alltuner/vibetuner/issues/514)) ([cb30061](https://github.com/alltuner/vibetuner/commit/cb300616e662109b217cff71fe2eb3b7a998b826))

## [2.25.0](https://github.com/alltuner/vibetuner/compare/v2.24.1...v2.25.0) (2025-11-15)


### Features

* add symlink support for core frontend templates ([#512](https://github.com/alltuner/vibetuner/issues/512)) ([ec27d40](https://github.com/alltuner/vibetuner/commit/ec27d40801dc5dd8ad0b031f540bafb80eb361ce))

## [2.24.1](https://github.com/alltuner/vibetuner/compare/v2.24.0...v2.24.1) (2025-11-15)


### Miscellaneous Chores

* move custom commands to template directory ([#510](https://github.com/alltuner/vibetuner/issues/510)) ([dad108a](https://github.com/alltuner/vibetuner/commit/dad108ac5971c5e44fca0e311eea5f805c066969))

## [2.24.0](https://github.com/alltuner/vibetuner/compare/v2.23.0...v2.24.0) (2025-11-14)


### Features

* add OpenCode integration with enhanced tooling support ([#508](https://github.com/alltuner/vibetuner/issues/508)) ([6bff852](https://github.com/alltuner/vibetuner/commit/6bff8520dd126fb897e49edbbf23e3d5d104d6d7))
* improve dynamic import logging across vibetuner ([#507](https://github.com/alltuner/vibetuner/issues/507)) ([29a606b](https://github.com/alltuner/vibetuner/commit/29a606b8c0a305a2936164f3fdf48b702a1645ae))


### Miscellaneous Chores

* update dependencies to latest versions ([#506](https://github.com/alltuner/vibetuner/issues/506)) ([903b985](https://github.com/alltuner/vibetuner/commit/903b98555a3ffbda2d4a4b09f097ecffc7cef5b6))

## [2.23.0](https://github.com/alltuner/vibetuner/compare/v2.22.0...v2.23.0) (2025-11-13)


### Features

* add /issue command for GitHub issue workflow ([#499](https://github.com/alltuner/vibetuner/issues/499)) ([25d7fb7](https://github.com/alltuner/vibetuner/commit/25d7fb7d27980768c0cedd99a8c487f7572ccecc))
* add pr-create slash command ([#495](https://github.com/alltuner/vibetuner/issues/495)) ([ec961da](https://github.com/alltuner/vibetuner/commit/ec961dac507befae06df8d00da9733a8f9899da6))
* **allowlist:** add gh issue view and gh issue edit commands ([#504](https://github.com/alltuner/vibetuner/issues/504)) ([7a4fd25](https://github.com/alltuner/vibetuner/commit/7a4fd2572b5699126faeae14821ea3c7793853e2)), closes [#502](https://github.com/alltuner/vibetuner/issues/502)


### Bug Fixes

* **hooks:** replace missing format-files.sh with just format ([#503](https://github.com/alltuner/vibetuner/issues/503)) ([8553571](https://github.com/alltuner/vibetuner/commit/855357179896321c7c6288a6c7a0640e5467c960)), closes [#500](https://github.com/alltuner/vibetuner/issues/500)


### Miscellaneous Chores

* add git stash commands to Claude Code allowlist ([#501](https://github.com/alltuner/vibetuner/issues/501)) ([6dc7526](https://github.com/alltuner/vibetuner/commit/6dc7526b582283168eb9bf66460bf76da48cf449)), closes [#498](https://github.com/alltuner/vibetuner/issues/498)
* add git switch to Claude Code allow list ([#497](https://github.com/alltuner/vibetuner/issues/497)) ([bf7c75f](https://github.com/alltuner/vibetuner/commit/bf7c75f85210cf9f5c6dbb76d0e58118d93fd9fe))

## [2.22.0](https://github.com/alltuner/vibetuner/compare/v2.21.2...v2.22.0) (2025-11-13)


### Features

* add markdown formatting support with rumdl ([#493](https://github.com/alltuner/vibetuner/issues/493)) ([2e707c3](https://github.com/alltuner/vibetuner/commit/2e707c37c69942a2e39f4349d1fb36f6f855e105))

## [2.21.2](https://github.com/alltuner/vibetuner/compare/v2.21.1...v2.21.2) (2025-11-13)


### Miscellaneous Chores

* cleanup release workflow ([#491](https://github.com/alltuner/vibetuner/issues/491)) ([58f256e](https://github.com/alltuner/vibetuner/commit/58f256e04ce9682f2548a4d4db7aeff7e8c35ae1))

## [2.21.1](https://github.com/alltuner/vibetuner/compare/v2.21.0...v2.21.1) (2025-11-13)


### Bug Fixes

* remove cache-dependency-glob from publish-python job ([#490](https://github.com/alltuner/vibetuner/issues/490)) ([faa6ff8](https://github.com/alltuner/vibetuner/commit/faa6ff8166158837279136ab22a6c2c371381d3a))


### Miscellaneous Chores

* remove test file for minor release verification ([#488](https://github.com/alltuner/vibetuner/issues/488)) ([39b2be1](https://github.com/alltuner/vibetuner/commit/39b2be158c8ade7372ac0cfe094fbc03cfff4007))

## [2.21.0](https://github.com/alltuner/vibetuner/compare/v2.20.0...v2.21.0) (2025-11-13)


### Features

* add test file for minor release trigger verification ([#487](https://github.com/alltuner/vibetuner/issues/487)) ([6735294](https://github.com/alltuner/vibetuner/commit/67352949ff017d00530c7643ac3ca84299eefcf5))


### Bug Fixes

* enable publishing for release-please releases on push events ([#484](https://github.com/alltuner/vibetuner/issues/484)) ([b97f2b8](https://github.com/alltuner/vibetuner/commit/b97f2b8626ea3aa593545805be71133b0a874d28))
* prevent patch releases when no meaningful changes ([#485](https://github.com/alltuner/vibetuner/issues/485)) ([72795d1](https://github.com/alltuner/vibetuner/commit/72795d155569a00f32b6860873dd4a9dddc34767))

## [2.20.0](https://github.com/alltuner/vibetuner/compare/v2.19.6...v2.20.0) (2025-11-13)


### Features

* add actionlint job to justfile ([#483](https://github.com/alltuner/vibetuner/issues/483)) ([0f2b0e0](https://github.com/alltuner/vibetuner/commit/0f2b0e0c63ea2721ef7c797a45c520547d51a1c5))
* add CLI version command with project-aware display ([#480](https://github.com/alltuner/vibetuner/issues/480)) ([5652e5f](https://github.com/alltuner/vibetuner/commit/5652e5f9501d8d567dbe8d698b203d86321e2269))


### Bug Fixes

* configure UV cache dependency glob for monorepo structure ([#482](https://github.com/alltuner/vibetuner/issues/482)) ([54a19b9](https://github.com/alltuner/vibetuner/commit/54a19b97a8e6730c94eec43ac9c1e1dbb81535ed))

## [2.19.6](https://github.com/alltuner/vibetuner/compare/v2.19.5...v2.19.6) (2025-11-13)


### Bug Fixes

* add GH_TOKEN to plan-release step for gh CLI ([#477](https://github.com/alltuner/vibetuner/issues/477)) ([5ebaadb](https://github.com/alltuner/vibetuner/commit/5ebaadbc95c049b998ec4e90e79a54bb7a7b1375))

## [2.19.5](https://github.com/alltuner/vibetuner/compare/v2.19.4...v2.19.5) (2025-11-13)


### Bug Fixes

* handle missing version in workflow_dispatch ([#475](https://github.com/alltuner/vibetuner/issues/475)) ([dbe1f25](https://github.com/alltuner/vibetuner/commit/dbe1f252d05ef583754336a96f54a7e224a02e64))

## [2.19.4](https://github.com/alltuner/vibetuner/compare/v2.19.3...v2.19.4) (2025-11-13)


### Bug Fixes

* correct documentation deployment logic ([#473](https://github.com/alltuner/vibetuner/issues/473)) ([49ee4ab](https://github.com/alltuner/vibetuner/commit/49ee4abe8fafb94752237b52027aabf2925c0915))

## [2.19.3](https://github.com/alltuner/vibetuner/compare/v2.19.2...v2.19.3) (2025-11-13)


### Bug Fixes

* restore npm trusted publishing for JS package ([#472](https://github.com/alltuner/vibetuner/issues/472)) ([bd77cfb](https://github.com/alltuner/vibetuner/commit/bd77cfb46af692e9d5861d92d96f8c25a73fab79))


### Code Refactoring

* simplify version parsing in release workflow ([#470](https://github.com/alltuner/vibetuner/issues/470)) ([8c79d5f](https://github.com/alltuner/vibetuner/commit/8c79d5f9c0929ea67acd04f756e476bb5c41f8c7))

## [2.19.2](https://github.com/alltuner/vibetuner/compare/v2.19.1...v2.19.2) (2025-11-13)


### Bug Fixes

* use uvx with mkdocs-material for docs build ([#468](https://github.com/alltuner/vibetuner/issues/468)) ([3de7b1e](https://github.com/alltuner/vibetuner/commit/3de7b1ed44d29f5c9e2d8e6711f11b212302c131))

## [2.19.1](https://github.com/alltuner/vibetuner/compare/v2.19.0...v2.19.1) (2025-11-13)


### Bug Fixes

* improve release workflow with Bun setup and proper version commands ([#465](https://github.com/alltuner/vibetuner/issues/465)) ([1f84ed2](https://github.com/alltuner/vibetuner/commit/1f84ed2bc6ce65933f80a4ba672bf5f301430d14))


### Miscellaneous Chores

* **deps:** update actions/upload-pages-artifact action to v4 ([#467](https://github.com/alltuner/vibetuner/issues/467)) ([5a7e978](https://github.com/alltuner/vibetuner/commit/5a7e978d81eea93929e7c57f00bf87007a8fc511))

## [2.19.0](https://github.com/alltuner/vibetuner/compare/v2.18.4...v2.19.0) (2025-11-13)


### Features

* simplify release workflow structure ([#460](https://github.com/alltuner/vibetuner/issues/460)) ([67efee9](https://github.com/alltuner/vibetuner/commit/67efee9372843ac4e4ecf8512469eb3332db2af8))


### Bug Fixes

* resolve GitHub Actions syntax errors ([#463](https://github.com/alltuner/vibetuner/issues/463)) ([7bec8e8](https://github.com/alltuner/vibetuner/commit/7bec8e8352ee0dfb1a31c7548c80764b6606db65))


### Miscellaneous Chores

* **deps:** update actions/setup-python action to v6 ([#462](https://github.com/alltuner/vibetuner/issues/462)) ([85e5e99](https://github.com/alltuner/vibetuner/commit/85e5e996d5ca2d0cf514e5b9a66877683c15c692))

## [2.18.4](https://github.com/alltuner/vibetuner/compare/v2.18.3...v2.18.4) (2025-11-13)


### Bug Fixes

* properly handle force flags in release workflow ([#458](https://github.com/alltuner/vibetuner/issues/458)) ([589a205](https://github.com/alltuner/vibetuner/commit/589a20558007c98902c9b5315f67df5877e4b192))

## [2.18.3](https://github.com/alltuner/vibetuner/compare/v2.18.2...v2.18.3) (2025-11-13)


### Bug Fixes

* fixes bug [#449](https://github.com/alltuner/vibetuner/issues/449) ([#456](https://github.com/alltuner/vibetuner/issues/456)) ([8d7d879](https://github.com/alltuner/vibetuner/commit/8d7d8790fbfd49ddb987e74ab12b3fa1b3021afb))

## [2.18.2](https://github.com/alltuner/vibetuner/compare/v2.18.1...v2.18.2) (2025-11-12)


### Miscellaneous Chores

* add gh issue create to allowed tools without approval ([#453](https://github.com/alltuner/vibetuner/issues/453)) ([da8363e](https://github.com/alltuner/vibetuner/commit/da8363e631491ee71230befadc62ccab9090fe28))


### Documentation Updates

* clarify lifespan execution stages with inline comments ([#455](https://github.com/alltuner/vibetuner/issues/455)) ([f80abee](https://github.com/alltuner/vibetuner/commit/f80abee468356c57d25ee1894d4fd63e6afb1328))

## [2.18.1](https://github.com/alltuner/vibetuner/compare/v2.18.0...v2.18.1) (2025-11-12)


### CI/CD Changes

* consolidate release workflows into single file ([#445](https://github.com/alltuner/vibetuner/issues/445)) ([7548aaa](https://github.com/alltuner/vibetuner/commit/7548aaa752fce316692acedbd4dad376a54ddcc0))

## [2.18.0](https://github.com/alltuner/vibetuner/compare/v2.17.12...v2.18.0) (2025-11-12)


### Features

* allow users to extend FastAPI lifespan ([#442](https://github.com/alltuner/vibetuner/issues/442)) ([14c3c18](https://github.com/alltuner/vibetuner/commit/14c3c187d955a89b2f3256a2ecf0b1c807c96e25))


### Documentation Updates

* reorganize agent documentation and add comprehensive justfile references ([#444](https://github.com/alltuner/vibetuner/issues/444)) ([2c1b1e5](https://github.com/alltuner/vibetuner/commit/2c1b1e5f0bb504349cf264357d883ef1b8c4b05c))

## [2.17.12](https://github.com/alltuner/vibetuner/compare/v2.17.11...v2.17.12) (2025-11-12)


### Bug Fixes

* adds yaml linter and simplifies the ignore logic for type checking ([#441](https://github.com/alltuner/vibetuner/issues/441)) ([30628bf](https://github.com/alltuner/vibetuner/commit/30628bf204e62de33a31035e6e73611d156feb36))
* ensure jinja code is properly linted in scaffolded projects ([#439](https://github.com/alltuner/vibetuner/issues/439)) ([07cc301](https://github.com/alltuner/vibetuner/commit/07cc3016088f00a9199852473c9143da2ef55122))

## [2.17.11](https://github.com/alltuner/vibetuner/compare/v2.17.10...v2.17.11) (2025-11-11)


### Bug Fixes

* detect merge conflicts when updating scaffolding ([#434](https://github.com/alltuner/vibetuner/issues/434)) ([3ddde7c](https://github.com/alltuner/vibetuner/commit/3ddde7c931b5ba222fcbea45fd3eda13404d91bf))


### Miscellaneous Chores

* configure renovate ([#436](https://github.com/alltuner/vibetuner/issues/436)) ([358601f](https://github.com/alltuner/vibetuner/commit/358601fe584238ff166a7b32da30fb3bbd04e36a))


### CI/CD Changes

* enable dependabot ([#437](https://github.com/alltuner/vibetuner/issues/437)) ([da83795](https://github.com/alltuner/vibetuner/commit/da837954b3bb6a7f0210af80579d6f8698d4a490))
* fix trusted publishing ([#433](https://github.com/alltuner/vibetuner/issues/433)) ([0cd54ff](https://github.com/alltuner/vibetuner/commit/0cd54ff17882dde3426d8dd645e951dee96d8619))
* get changelog properly populated with all commit types ([#438](https://github.com/alltuner/vibetuner/issues/438)) ([b0bfa11](https://github.com/alltuner/vibetuner/commit/b0bfa1133cdeb59ba9aa67a874631f8d9c30c053))

## [2.17.10](https://github.com/alltuner/vibetuner/compare/v2.17.9...v2.17.10) (2025-11-11)


### Miscellaneous Chores

* better to ignore pyproject from the toml linter ([#430](https://github.com/alltuner/vibetuner/issues/430)) ([0dacfd2](https://github.com/alltuner/vibetuner/commit/0dacfd2cb464e616ce81dee1687b4e322cc0d1a6))

## [2.17.9](https://github.com/alltuner/vibetuner/compare/v2.17.8...v2.17.9) (2025-11-11)


### Bug Fixes

* fix wrong path for tasks worker redis url ([#428](https://github.com/alltuner/vibetuner/issues/428)) ([0bd5fc1](https://github.com/alltuner/vibetuner/commit/0bd5fc1bf4cabb25ac95418397fcf547d96349e9))

## [2.17.8](https://github.com/alltuner/vibetuner/compare/v2.17.7...v2.17.8) (2025-11-11)


### Bug Fixes

* restore configuration loader ([#426](https://github.com/alltuner/vibetuner/issues/426)) ([2d948e2](https://github.com/alltuner/vibetuner/commit/2d948e2ac4f0b4d64d9eacbf5572b45fee3a9830))

## [2.17.7](https://github.com/alltuner/vibetuner/compare/v2.17.6...v2.17.7) (2025-11-11)


### Bug Fixes

* resolve template synchronization for Tailwind CSS rebuilds ([#424](https://github.com/alltuner/vibetuner/issues/424)) ([f2ded92](https://github.com/alltuner/vibetuner/commit/f2ded924a70277eca356951aa2f4e2bfffa3f03b))

## [2.17.6](https://github.com/alltuner/vibetuner/compare/v2.17.5...v2.17.6) (2025-11-11)


### Bug Fixes

* enable Docker local development with environment-based configuration ([#422](https://github.com/alltuner/vibetuner/issues/422)) ([c8222a7](https://github.com/alltuner/vibetuner/commit/c8222a759bed7769b2d2767206db7f6406ad1021))

## [2.17.5](https://github.com/alltuner/vibetuner/compare/v2.17.4...v2.17.5) (2025-11-10)


### Miscellaneous Chores

* cleanup repository structure and dependencies ([#420](https://github.com/alltuner/vibetuner/issues/420)) ([8b021ad](https://github.com/alltuner/vibetuner/commit/8b021ad2ddc1a82c95db04fc243a76dcc282b584))

## [2.17.4](https://github.com/alltuner/vibetuner/compare/v2.17.3...v2.17.4) (2025-11-10)


### Code Refactoring

* modularize justfile structure and remove base.justfile import ([#418](https://github.com/alltuner/vibetuner/issues/418)) ([9719fd1](https://github.com/alltuner/vibetuner/commit/9719fd1269c7407e4619566c288dc739ec45ec87))

## [2.17.3](https://github.com/alltuner/vibetuner/compare/v2.17.2...v2.17.3) (2025-11-10)


### Code Refactoring

* simplify dependency management commands ([#416](https://github.com/alltuner/vibetuner/issues/416)) ([26a23d8](https://github.com/alltuner/vibetuner/commit/26a23d8f446766680b5cac38fcb0a887bc7ec309))

## [2.17.2](https://github.com/alltuner/vibetuner/compare/v2.17.1...v2.17.2) (2025-11-10)


### Bug Fixes

* configure Release Please to update Python package versions ([#414](https://github.com/alltuner/vibetuner/issues/414)) ([67dfc5c](https://github.com/alltuner/vibetuner/commit/67dfc5ca79360c0dec0376b038a689649a5df4cc))

## [2.17.1](https://github.com/alltuner/vibetuner/compare/v2.17.0...v2.17.1) (2025-11-10)


### Bug Fixes

* add uv setup to prepare-release job ([#412](https://github.com/alltuner/vibetuner/issues/412)) ([43f3834](https://github.com/alltuner/vibetuner/commit/43f3834812c7a40eedfa3dc752bc214d97100249))

## [2.17.0](https://github.com/alltuner/vibetuner/compare/v2.16.2...v2.17.0) (2025-11-10)


### Features

* revamp CI workflows with sequential builds and version synchronization ([#408](https://github.com/alltuner/vibetuner/issues/408)) ([9cd8540](https://github.com/alltuner/vibetuner/commit/9cd8540694f9634bb6f5365115aa50af246db419))


### Bug Fixes

* add workflow_call trigger to make release.yml reusable ([#409](https://github.com/alltuner/vibetuner/issues/409)) ([5ac41f5](https://github.com/alltuner/vibetuner/commit/5ac41f5a729c99b205ba38ccb07f80a12a414ae0))
* ensure builds always run and any build failure blocks all publishing ([#410](https://github.com/alltuner/vibetuner/issues/410)) ([b24e153](https://github.com/alltuner/vibetuner/commit/b24e1538fc682d3deb5665ed801f41e7aba286c1))


### Code Refactoring

* move change detection to publish phase for logical workflow ([#411](https://github.com/alltuner/vibetuner/issues/411)) ([8a62150](https://github.com/alltuner/vibetuner/commit/8a6215069cfd56995f889a30aa7a7d7396b9f52d))


### Miscellaneous Chores

* **deps:** update redis docker tag to v8.2 ([#406](https://github.com/alltuner/vibetuner/issues/406)) ([fe2cc99](https://github.com/alltuner/vibetuner/commit/fe2cc999c1aa22a0d523d30aeb601c31ff7d101d))

## [2.16.2](https://github.com/alltuner/vibetuner/compare/v2.16.1...v2.16.2) (2025-11-08)


### Code Refactoring

* simplify publish workflow logic ([#404](https://github.com/alltuner/vibetuner/issues/404)) ([b30cd32](https://github.com/alltuner/vibetuner/commit/b30cd3227957fa198963d2f4deec79a2fcc111ec))

## [2.16.1](https://github.com/alltuner/vibetuner/compare/v2.16.0...v2.16.1) (2025-11-08)


### Bug Fixes

* resolve version extraction and simplify workflow dependencies ([#402](https://github.com/alltuner/vibetuner/issues/402)) ([bfab621](https://github.com/alltuner/vibetuner/commit/bfab6210aa777d8f04c63b04095770c38b3339b8))

## [2.16.0](https://github.com/alltuner/vibetuner/compare/v2.15.2...v2.16.0) (2025-11-08)


### Features

* add .env.j2 template for scaffolded projects ([#395](https://github.com/alltuner/vibetuner/issues/395)) ([da335b5](https://github.com/alltuner/vibetuner/commit/da335b5604e1c48fe1ab7c4ab129b1bc8f9a4e65))
* add mongo and redis services to compose.dev.yml ([#397](https://github.com/alltuner/vibetuner/issues/397)) ([9c299f9](https://github.com/alltuner/vibetuner/commit/9c299f9c80d159fc59f1fefd3161ff29be3c00d9))
* integrate docs publishing into unified publish workflow ([#401](https://github.com/alltuner/vibetuner/issues/401)) ([e615b43](https://github.com/alltuner/vibetuner/commit/e615b437bd14f38b9932d1e3464e8c0e0af28228))


### Code Refactoring

* simplify template structure and improve organization ([#398](https://github.com/alltuner/vibetuner/issues/398)) ([16f1b27](https://github.com/alltuner/vibetuner/commit/16f1b27f6c62cd2291f0f8f5485e3161078ea539))


### Miscellaneous Chores

* **deps:** update mongo docker tag to v8.2 ([#400](https://github.com/alltuner/vibetuner/issues/400)) ([f3c9f46](https://github.com/alltuner/vibetuner/commit/f3c9f466674b8574b830acef90d6907c9de9337a))

## [2.15.2](https://github.com/alltuner/vibetuner/compare/v2.15.1...v2.15.2) (2025-11-06)


### Bug Fixes

* improve release workflow build logic ([#393](https://github.com/alltuner/vibetuner/issues/393)) ([b78ff09](https://github.com/alltuner/vibetuner/commit/b78ff0915730e4c68421505c07682362f95698cc))

## [2.15.1](https://github.com/alltuner/vibetuner/compare/v2.15.0...v2.15.1) (2025-11-06)


### Miscellaneous Chores

* remove temporary test workflow ([#391](https://github.com/alltuner/vibetuner/issues/391)) ([4b06f23](https://github.com/alltuner/vibetuner/commit/4b06f2364fe19453a4092c27100d5a222590b300))

## [2.15.0](https://github.com/alltuner/vibetuner/compare/v2.14.1...v2.15.0) (2025-11-06)


### Features

* add llms.txt and llms-full.txt for LLM integration ([#389](https://github.com/alltuner/vibetuner/issues/389)) ([34bf3bb](https://github.com/alltuner/vibetuner/commit/34bf3bb20621bad79e34164b58d217a1134a60e1))

## [2.14.1](https://github.com/alltuner/vibetuner/compare/v2.14.0...v2.14.1) (2025-11-06)


### Bug Fixes

* make version updates idempotent in build steps ([#386](https://github.com/alltuner/vibetuner/issues/386)) ([a70550b](https://github.com/alltuner/vibetuner/commit/a70550bead2e0d806be5d90e8cc974d8e62f1e1b))

## [2.14.0](https://github.com/alltuner/vibetuner/compare/v2.13.6...v2.14.0) (2025-11-06)


### Features

* add manual workflow dispatch for force publishing ([#384](https://github.com/alltuner/vibetuner/issues/384)) ([49efdb8](https://github.com/alltuner/vibetuner/commit/49efdb8190df105a984a930652b5e03f5e498b54))

## [2.13.6](https://github.com/alltuner/vibetuner/compare/v2.13.5...v2.13.6) (2025-11-06)


### Bug Fixes

* sandboxing was a real productivity killer ([#382](https://github.com/alltuner/vibetuner/issues/382)) ([adb9429](https://github.com/alltuner/vibetuner/commit/adb94295be92c812260e4a4260e4bbe41323baff))

## [2.13.5](https://github.com/alltuner/vibetuner/compare/v2.13.4...v2.13.5) (2025-11-06)


### Bug Fixes

* convert relative links to absolute URLs in changelog docs ([#373](https://github.com/alltuner/vibetuner/issues/373)) ([a3ab5cb](https://github.com/alltuner/vibetuner/commit/a3ab5cbb99d165f44602ff5956f3f821cf863139))
* include chore commits in changelog ([#379](https://github.com/alltuner/vibetuner/issues/379)) ([44ffea3](https://github.com/alltuner/vibetuner/commit/44ffea38f9e1e77713cbe7d62cb069ae0e32a0bb))
* include refactor and perf commits in changelog ([#378](https://github.com/alltuner/vibetuner/issues/378)) ([f98e9df](https://github.com/alltuner/vibetuner/commit/f98e9df0b15621615ad2fe613b48057c9802465c))


### Code Refactoring

* remove template backwards compatibility symlink ([#377](https://github.com/alltuner/vibetuner/issues/377)) ([3ba7e11](https://github.com/alltuner/vibetuner/commit/3ba7e1111f7241cf45016b49e0c27ed3d69d10e4))


### Miscellaneous Chores

* add gh pr list and gh run list permissions ([#380](https://github.com/alltuner/vibetuner/issues/380)) ([6fb0642](https://github.com/alltuner/vibetuner/commit/6fb06423e1e201bc7f9e798185353343126eb912))
* add permissions for uvx uv-bump and gh pr create ([#375](https://github.com/alltuner/vibetuner/issues/375)) ([27e392a](https://github.com/alltuner/vibetuner/commit/27e392a869b83816adc4c3100131776eecaa610f))
* **deps:** update JavaScript and Python dependencies ([#374](https://github.com/alltuner/vibetuner/issues/374)) ([0370036](https://github.com/alltuner/vibetuner/commit/0370036ad1d242ac2bccd0eb03ba6c237b5e03b2))

## [2.13.4](https://github.com/alltuner/vibetuner/compare/v2.13.3...v2.13.4) (2025-11-06)


### Bug Fixes

* resolve workflow trigger and PR title validation issues ([#372](https://github.com/alltuner/vibetuner/issues/372)) ([42816c4](https://github.com/alltuner/vibetuner/commit/42816c45ac2c67dee655635b760b199a60c9d720))
* trigger publish and docs workflows after release creation ([#370](https://github.com/alltuner/vibetuner/issues/370)) ([20ac331](https://github.com/alltuner/vibetuner/commit/20ac33178059ad31998af232befe29b676d08892))

## [2.13.3](https://github.com/alltuner/vibetuner/compare/v2.13.2...v2.13.3) (2025-11-06)


### Bug Fixes

* add pull_request_target trigger and ignore Release Please PRs in title validation ([3e681d2](https://github.com/alltuner/vibetuner/commit/3e681d2df6946a8d607aab3be6093dee9b4c4595))
* add pull_request_target trigger and ignore Release Please PRs in title validation ([344a683](https://github.com/alltuner/vibetuner/commit/344a683ce086ad3df7e09ca95a334fcfeefd94e5))
* configure release-please for unified monorepo releases ([#365](https://github.com/alltuner/vibetuner/issues/365)) ([9827da3](https://github.com/alltuner/vibetuner/commit/9827da3eccbf3a32afce54f13fc6a10626f8435f))
* release workflow ([eaadbbe](https://github.com/alltuner/vibetuner/commit/eaadbbee47d7b87196a1ba6ebd8c2ab644ef8f00))

## [2.13.2](https://github.com/alltuner/vibetuner/compare/v2.13.1...v2.13.2) (2025-11-05)


### Bug Fixes

* add push tag trigger to publish workflow ([3c9f01f](https://github.com/alltuner/vibetuner/commit/3c9f01f754282ce34417850955b0587bb403a2ff))
* add push tag trigger to publish workflow ([635840f](https://github.com/alltuner/vibetuner/commit/635840fd5c273a146476ac285d8108340ec85ae8))
* add workflow_dispatch trigger to publish workflow ([453afb0](https://github.com/alltuner/vibetuner/commit/453afb033c685884a50f28af24bf9709d6059b92))
* add workflow_dispatch trigger to publish workflow ([587609e](https://github.com/alltuner/vibetuner/commit/587609ec61b8b0eecda2ad0309d8c62bfbc4c727))

## [2.13.1](https://github.com/alltuner/vibetuner/compare/v2.13.0...v2.13.1) (2025-11-05)


### Miscellaneous Chores

* release v2.13.1 ([#348](https://github.com/alltuner/vibetuner/issues/348)) ([a9c95c3](https://github.com/alltuner/vibetuner/commit/a9c95c36794471a6cf08e64ec749d73d94303ee1))

## [2.13.0](https://github.com/alltuner/vibetuner/compare/v2.12.2...v2.13.0) (2025-11-05)

### Features

* simplify Renovate configuration to default settings ([#342](https://github.com/alltuner/vibetuner/issues/342)) ([76ffb0b](https://github.com/alltuner/vibetuner/commit/76ffb0b5261c8d9b8b6adab62166a2b81167ef6d))

## [2.12.2](https://github.com/alltuner/vibetuner/compare/v2.12.1...v2.12.2) (2025-11-05)

### Bug Fixes

* remove component prefixes from release tags ([1095b32](https://github.com/alltuner/vibetuner/commit/1095b3298dea497c5b89469fd1ae96054e95d6d7))
* remove component prefixes from release tags ([0ef87b3](https://github.com/alltuner/vibetuner/commit/0ef87b367f692d7bba2480f5500ab4927128276c))

## [2.12.1](https://github.com/alltuner/vibetuner/compare/v2.12.0...v2.12.1) (2025-11-05)

### Bug Fixes

* update PR title validation to support breaking changes and upgrade action ([#334](https://github.com/alltuner/vibetuner/issues/334)) ([2464200](https://github.com/alltuner/vibetuner/commit/24642009e8d15f891a85e574c50f5cb303379a4d))

## [2.12.0](https://github.com/alltuner/vibetuner/compare/v2.11.0...v2.12.0) (2025-11-05)

### Features

* enable automatic GitHub releases on PR merge ([#338](https://github.com/alltuner/vibetuner/issues/338)) ([e759ec1](https://github.com/alltuner/vibetuner/commit/e759ec1398acc678257eb9698ef4c4a21da4c7ac))
* implement automated changelog management with Release Please ([#333](https://github.com/alltuner/vibetuner/issues/333)) ([c498374](https://github.com/alltuner/vibetuner/commit/c4983741d87fbabcbd89e496860712d6d793eba2))

### Bug Fixes

* resolve Release Please workflow issues and improve commit validation ([#335](https://github.com/alltuner/vibetuner/issues/335)) ([57cebfe](https://github.com/alltuner/vibetuner/commit/57cebfed0fc03a1b32b534f2e738d4ced7efaa42))
