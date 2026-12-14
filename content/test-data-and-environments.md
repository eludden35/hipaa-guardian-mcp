# Test Data and Non-Production Environments

HIPAA has no exemption for development, test, staging or demonstration systems. If an environment holds PHI, every requirement applies to it: the safeguards of the Security Rule, BAAs with the vendors involved, and a place in your risk analysis. The simplest way to comply is to keep PHI out.

## Options, best first

### 1. Synthetic data

Data generated from scratch, with no real person behind any record, is not PHI. Use it by default for development, automated tests, demonstrations and training. Open-source generators such as Synthea produce realistic patient records.

Data made by altering real records is not synthetic. Treat it as de-identification, below.

### 2. De-identified data

Data de-identified under 45 CFR 164.514 is not PHI. There are two methods.

* **Safe Harbor** (164.514(b)(2)). Remove all 18 listed identifiers of the individual and of their relatives, employers and household members, and have no actual knowledge that what remains could identify someone. The `definitions` topic lists the identifiers.
* **Expert Determination** (164.514(b)(1)). A qualified statistical expert determines, and documents, that the risk of re-identification is very small.

Points that catch teams out:

* **Dates.** All elements of dates related to an individual, except the year, must go. This includes birth, admission, discharge and death dates.
* **Geography.** Nothing smaller than a state, except the first three digits of a ZIP code where the area they cover holds more than 20,000 people.
* **Ages over 89** must be grouped as 90 or older.
* **Free text.** Notes, comments and message bodies contain identifiers throughout. Remove these fields or replace their contents.
* **Files and images.** Scanned documents, photographs and imaging metadata carry identifiers.
* **Identifiers and codes.** Record numbers, account numbers, device identifiers and any other unique code must go. A re-identification code is allowed only if it is not derived from information about the individual and the mechanism is kept secret (164.514(c)).

Creating de-identified data is a use of PHI. A business associate may do it only if its BAA allows (164.502(d)(1)).

### 3. A limited data set

A limited data set removes 16 direct identifiers but may keep dates and some geography (164.514(e)). It is still PHI. It may be used only for research, public health or health care operations, under a data use agreement. It is rarely the right tool for a test environment.

### 4. Masked or subset production data

Masking some fields, shuffling values or taking a sample does not make data de-identified unless the result meets one of the two methods above. Otherwise it is PHI.

## How production PHI reaches non-production systems

* a database snapshot restored to staging or a laptop to debug a problem;
* test fixtures or seed files copied from real records and committed to source control;
* screenshots and exports attached to bug tickets and chat messages;
* a staging service pointed at a production database or bucket;
* logs and traces replayed from production;
* analytics exports and spreadsheets;
* prompts and files given to AI tools;
* demonstration accounts built from a real customer's data.

Block these where you can: separate cloud accounts and credentials for each environment, no network path from non-production to production data, and scanning of repositories and tickets for patterns that look like PHI.

## When you must use real PHI

Some work needs it, for example reproducing a production defect, rehearsing a migration, or acceptance testing by a covered entity. In that case:

1. Do the work in an environment with production-grade controls: encryption, access control, audit logging and vendors under BAA.
2. Use the minimum necessary (164.502(b)).
3. Limit who has access and for how long.
4. Delete the data when the work ends, and confirm it.
5. Record what was done and why.

## Test accounts in production

Test patients and test users in a production system should be clearly flagged, kept out of reports and outbound messages, and removed when no longer needed.
