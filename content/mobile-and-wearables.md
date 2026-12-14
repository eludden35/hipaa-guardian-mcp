# Securing Mobile and Wearable Health Applications

Mobile and wearable apps raise particular risks: devices are lost and stolen, networks are untrusted, and screens are visible to people nearby. HIPAA does not prescribe mobile controls. The practices below are how teams usually meet the Security Rule's technical safeguards (45 CFR 164.312) on these platforms.

First confirm that HIPAA applies. A consumer health or fitness app that does not act for a covered entity is usually outside HIPAA. See the `applicability` topic.

## 1. Data on the device

Assume the device will be lost, stolen or used by someone else.

* **Store as little as possible.** Fetch ePHI from the server when it is needed and keep it in memory. Store it on the device only when the feature requires it.
* **Use the platform's secure storage.**
    * **iOS:** keep tokens and other small secrets in the Keychain, with an accessibility class that requires the device to be unlocked. Protect files with Data Protection, for example `NSFileProtectionComplete`.
    * **Android:** generate and hold keys in the Android Keystore and use them to encrypt stored data. The Jetpack Security crypto library (`EncryptedSharedPreferences`, `EncryptedFile`) was deprecated in 2025. Do not adopt it in new code.
* **Keep PHI out of backups.** Exclude PHI files from iCloud and Android device backups unless you have decided that backup is appropriate.
* **Hide PHI in the app switcher and from screenshots.** Cover the screen when the app moves to the background on iOS. Set `FLAG_SECURE` on Android.
* **Watch other leak paths:** the clipboard, keyboard caches, logs, crash reports and widgets.

## 2. Data in transit

* **Use TLS 1.2 or later for every connection.** Do not allow cleartext fallback. Keep App Transport Security on, and cleartext traffic disabled in the Android network security configuration.
* **Certificate pinning is optional.** It adds protection against a compromised or rogue certificate authority, at the cost of an outage if pins are not rotated in time. Decide through your risk analysis.

## 3. Notifications, email and SMS

Lock-screen notifications, email and SMS can be read by people other than the patient.

* **Default to no PHI.** Send a generic prompt, such as "You have a new message", and show the content after the user authenticates in the app.
* **Remember what counts as PHI.** The fact that someone is a patient of a particular clinic can be PHI, so the sender name and wording matter.
* **HIPAA does not ban these channels outright.** An individual can ask to receive their own information by unencrypted email. A covered entity may send it that way after warning the individual of the risk (78 FR 5566, 5634). Record the request. Push and SMS providers that handle PHI for you are business associates and need a BAA.

## 4. Authentication and sessions

* **Authenticate users before showing ePHI** (164.312(d)). Biometric unlock is a convenient second step on top of a server-issued session.
* **Time out idle sessions** (164.312(a)(2)(iii)). Re-authenticate after a period of inactivity that suits the setting.
* **Be able to revoke access from the server** when a device is lost or an account is closed. Do not rely on the device to wipe itself.
* **Check for a device passcode.** The app can warn, or refuse to store ePHI locally, on a device with no lock.

## 5. Backend APIs

* **Authorize every request on the server.** Check that the signed-in user may access the specific record requested. Never trust the client to enforce this.
* **Record access to ePHI** in audit logs (164.312(b)), and review them.

## 6. Third-party SDKs

Analytics, advertising, crash reporting and session replay SDKs can send PHI to their vendors. Device identifiers and IP addresses are identifiers under HIPAA when linked to health information.

* Do not send PHI to a vendor without a BAA.
* Inventory every SDK in the app and what it collects.
* Scrub PHI from crash reports and analytics events before they leave the device.

See the `third-party-sdks-and-tracking` topic.

## 7. Wearables and sensors

* **Encrypt data between the wearable and the phone,** and use the platform's pairing and bonding rather than a custom scheme.
* **Keep little on the wearable,** and clear it once synced.
* **Platform health stores have their own terms.** Apple HealthKit and Android Health Connect restrict how health data may be used and shared, separately from HIPAA.
