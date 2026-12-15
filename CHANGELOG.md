# Changes

<!-- towncrier release notes start -->
## 20261215.1 (2026-12-15)

### Backend


#### Bug fixes:

- Latest Plone 6.1 patch release @fredvd 



### Frontend

#### Bugfix

- Fix contrast on form field descriptions. @datakurre [#22](https://github.com/plone/2025.ploneconf.org/issues/22)
- latest frontend 18 patch release @fredvd 



### Project

No significant changes.





## 20250926.2 (2025-09-26)

### Frontend

- Update dropdown menu styles @rioksane [#21](https://github.com/plone/2025.ploneconf.org/issues/21)

## 20250926.1 (2025-09-26)

### Frontend

- Update dropdown menu styles @rioksane [#20](https://github.com/plone/2025.ploneconf.org/issues/20)

## 20250919.2 (2025-09-19)

### Backend

- Enable working copy support also for Trainings. @datakurre [#17](https://github.com/plone/2025.ploneconf.org/issues/17)
- Fix registration for upgrade step 20250919001 [#18](https://github.com/plone/2025.ploneconf.org/issues/18)
- Fix Attendee type to allow working copies of Trainings. @datakurre [#19](https://github.com/plone/2025.ploneconf.org/issues/19)

## 20250919.1 (2025-09-19)

### Backend

- Add plone.app.iterate for working copy support. @datakurre [#14](https://github.com/plone/2025.ploneconf.org/issues/14)
- Fix migration step to update attendees container permissions to allow working copies. @datakurre [#15](https://github.com/plone/2025.ploneconf.org/issues/15)
- Fix another issue in migration step to update attendees container permissions to allow working copies. @datakurre [#16](https://github.com/plone/2025.ploneconf.org/issues/16)

## 20250917.1 (2025-09-17)

### Backend

- Update collective.techevent to version 1.0.0-alpha.21. @datakurre

### Frontend

- Update @plone-collective/volto-techevent to version 1.0.0-alpha.21. @datakurre

## 20250916.2 (2025-09-16)

### Frontend

- Upgrade @plone/volto to version 18.26.0. @ericof

## 20250916.1 (2025-09-16)

### Backend

- Update collective.techevent to version 1.0.0a20. @ericof
- Update kitconcept.voltolighttheme to version 7.0.0b2. @ericof
- Enable membrane users for speakers with iterate support on talks, keynotes and speakers @datakurre [#7](https://github.com/plone/2025.ploneconf.org/issues/7)

### Frontend

- Update @plone-collective/volto-techevent to version 1.0.0-alpha.20. @ericof
- Update @kitconcept/volto-light-theme to version 7.0.0-beta.2. @ericof
- Update techevent to version 1.0.0a19 @datakurre [#10](https://github.com/plone/2025.ploneconf.org/issues/10)
- Fix regression caused by setting z-index for react-select-container with too loose selector @datakurre [#11](https://github.com/plone/2025.ploneconf.org/issues/11)
- Fix issue where search facet dropdown opens behind SessionTile, because SessionTile uses Container with z-index: 10 in volto-light-theme @datakurre [#8](https://github.com/plone/2025.ploneconf.org/issues/8)
- Fix session language on session tile to render capitalized @datakurre [#9](https://github.com/plone/2025.ploneconf.org/issues/9)

### Project

- GHA: Do not run the main workflow on new tag creation. @ericof
- Update Volto to 18.24.0. @fredvd

## 20250828.2 (2025-08-28)

### Backend

- Use base images with uv support. @ericof

## 20250828.1 (2025-08-28)

### Backend

- Upgrade pas.plugins.authomatic to 2.0.0. @ericof
- Upgrade Products.CMFPlone to 6.1.2. @ericof
- Add plonegovbr.socialmedia 2.0.0a5. @ericof
- Add collective.techevent 1.0.0a18. @ericof
- Add kitconcept.voltolighttheme 7.0.0a21. @ericof

### Frontend

- Add @plone-collective/volto-authomatic version 3.0.0-alpha.3 @ericof
- Upgrade @plone-collective/volto-eventbrite-block to 1.0.0-alpha.2 @ericof
- Upgrade @kitconcept/volto-social-blocks to 1.0.0-alpha.8 @ericof
- Add @plonegovbr/volto-social-media version 2.0.0-alpha.6 @ericof
- Add @plone-collective/volto-techevent version 1.0.0-alpha.18. @ericof
- Upgrade @kitconcept/volto-light-theme to 7.0.0-alpha.21 @ericof
- Upgrade @plone/volto to 18.23.0 @ericof

### Project

- GHA: Do not run deploy action for pull requests. @ericof
- Add repoplone (repository.toml) support to this repo. @ericof

## 0.5.5 (2025-04-18)


- Update DB settings. [fredvd]


## 0.5.4 (2025-03-20)

- Update Volto to 18.10.1 [fredvd]

- Configure volto-matomo with site id on stats.plone.org. [fredvd]


## 0.5.3 (2025-03-17)


- Remove volto-authomatic from frontend. [fredvd]


## 0.5.2 (2025-03-15)


- Test release. [fredvd]


## 0.5.1 (2025-03-15)


- Update tag release GHA workflow. [fredvd]


## 0.5.0 (2025-03-15)

- Adaptation for plone foundation CI/CD [ericof, fredvd]

- Initial version [ericof, fredvd]
