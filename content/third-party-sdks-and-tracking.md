# Third-Party SDKs and Tracking Technologies

Analytics scripts, advertising pixels, tag managers, session replay tools and mobile SDKs send data about your users to other companies. In a health product that data can be PHI, and sending it can be an impermissible disclosure. This has been one of the most active areas of enforcement and litigation.

## Why trackers create HIPAA problems

A tracker typically sends an identifier, such as an IP address, device ID, advertising ID, cookie or email hash, together with what the user did. On a page or screen where the user's activity relates to their health care, that combination is individually identifiable health information. When a covered entity or business associate collects it, it is PHI.

Sending PHI to a tracking vendor is a disclosure. HHS's bulletin on tracking technologies says a regulated entity may do it only if:

* the Privacy Rule permits the disclosure and the vendor has signed a BAA; or
* the individual has given a valid HIPAA authorization.

A cookie banner or a privacy policy is not a HIPAA authorization. Most advertising and analytics vendors will not sign a BAA.

## Authenticated and unauthenticated pages

* **Authenticated pages and apps.** Patient portals, logged-in areas and apps offered by a regulated entity generally give a tracker access to PHI. HHS's guidance here stands.
* **Unauthenticated public pages.** In June 2024 a federal court vacated the part of the bulletin that treated an IP address combined with a visit to a public page about a health condition or provider as PHI (*American Hospital Association v. Becerra*, N.D. Tex.). HHS has said it is evaluating its next steps. Pages such as appointment booking and symptom checkers, where a visitor enters information, still carry risk.

State law and private lawsuits do not depend on the HIPAA bulletin. Hospitals and health apps have faced wiretapping and privacy claims over the same trackers.

## Outside HIPAA: the FTC

For health apps that HIPAA does not cover, the FTC has treated sharing health data with advertising platforms as both a deceptive practice and a breach.

* The FTC's Health Breach Notification Rule defines a breach of security to include an unauthorized disclosure, not only an intrusion (16 CFR 318.2).
* **GoodRx** (2023): the FTC's first action under that rule. The order bars sharing health data for advertising and imposed a $1.5 million civil penalty.
* **BetterHelp** (2023): barred from sharing health data for advertising and required to pay $7.8 million for consumer refunds.
* **Premom** (2023): the developer was barred from sharing health data for advertising, after sharing it through analytics SDKs.

State consumer health data laws add consent requirements. See the `non-hipaa-health-data` topic.

## What to do

1. **Inventory.** List every third-party script, pixel, SDK and embedded service in your web and mobile apps, with what each collects and where it sends it. Include tag managers and what they load, session replay, heat maps, A/B testing, chat widgets, embedded video, maps, crash reporting and performance monitoring.
2. **Classify.** Mark which pages and screens are authenticated or collect health information.
3. **Remove or replace.** Take advertising and marketing trackers out of those areas. For analytics you need, use a vendor that signs a BAA, or run it yourself.
4. **Filter what leaves.** If data must go to a vendor without a BAA, strip identifiers and health context on your server first, so that what leaves is de-identified. Vendor settings such as IP masking do not achieve this by themselves, because the vendor still receives the data.
5. **Scrub operational tools.** Keep PHI out of crash reports, error tracking and logs sent to third parties. See the `secure-coding` topic.
6. **Enforce it.** Use a Content Security Policy that allows only approved hosts. Review new SDKs and tags before release, and check in CI for third-party hosts that are not on the approved list.
7. **Match your privacy notice.** What your policy says about sharing must be true of what the code does.

## Mobile specifics

* SDKs can collect device and advertising identifiers, location and app events without any code of yours calling them.
* Check each SDK's default data collection and turn off what you do not need.
* App store privacy labels must match actual collection.
