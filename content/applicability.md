# Do I Need to Be HIPAA Compliant?

This is the most critical question for any health-tech developer, as the answer determines your legal obligations and technical architecture. The compliance requirement hinges on a simple test: **your relationship with Protected Health Information (PHI) and Covered Entities**.

## The Core Compliance Test: A Simple Flowchart

To determine if your application is subject to HIPAA, answer these three questions in order:

1.  **Does my app create, receive, maintain, or transmit health-related information?**
    * If **No**, you likely do not need to be HIPAA compliant.
    * If **Yes**, proceed to question 2.

2.  **Is this information "personally identifiable"?**
    * Does it contain any of the 18 HIPAA identifiers (name, email, dates, device ID, IP address, etc.) that could link the data to a specific individual?
    * If **No** (i.e., the data is fully anonymous), you may not be subject to HIPAA for that data.
    * If **Yes**, the data is PHI. Proceed to question 3.

3.  **Am I handling this PHI on behalf of a Covered Entity?**
    * Are you providing a service *to* a doctor, hospital, clinic, or health plan? Does your app interact with them (e.g., sending patient data, scheduling appointments)?
    * If **No**, your application may be a direct-to-consumer wellness product not subject to HIPAA. (Example: A personal calorie counter that does not share data with a doctor).
    * If **Yes**, you are a **Business Associate**. You **must** be HIPAA compliant.

## Scenario-Based Examples

### Applications That MUST Be HIPAA Compliant (Business Associates)

* **A patient portal app** that you build for a specific hospital system to let patients view their lab results.
* **A telehealth platform** that connects patients with doctors for virtual consultations.
* **A cloud backup service** that specifically markets itself to medical clinics for storing their electronic health records (EHR).
* **An appointment scheduling app** that integrates directly with a dental office's practice management software.

### Applications That Are Generally NOT Subject to HIPAA

* **A consumer fitness tracker** (like Fitbit) that tracks steps and heart rate for personal use only. The data is not created on behalf of a doctor, even if the user later decides to show it to them.
* **A nutrition and calorie-counting app** that users download to manage their personal diet.
* **A medical dictionary app** that provides information but does not store or transmit any user-specific health data.

## The "Conduit Exception"

It's important to distinguish being a Business Associate from being a mere "conduit." Entities that provide only transmission services for PHI, with no persistent storage or routine access to the information, are not considered Business Associates.

* **Examples of Conduits**: Internet Service Providers (ISPs), USPS, and couriers.
* **NOT a Conduit**: A cloud hosting provider (like AWS or Google Cloud) is **not** a conduit because they maintain persistent storage of the encrypted PHI. This is why they must sign a Business Associate Agreement (BAA).
