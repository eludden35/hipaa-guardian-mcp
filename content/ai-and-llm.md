# AI and Large Language Models

HIPAA has no provisions specific to AI. The existing rules apply to a model, a prompt or an agent as they do to any other technology that touches PHI. This topic covers where those rules bite when you build with language models.

## Is the model provider a business associate?

Sending PHI to a hosted model is a disclosure to the company that runs it. If that company creates, receives, maintains or transmits PHI for you, it is a business associate, and you need a BAA before any PHI reaches it (45 CFR 164.502(e)). HHS's business associate guidance gives a vendor's AI chatbot on a patient portal as an example.

* **No BAA, no PHI.** This covers consumer chat products, browser extensions, coding assistants and any API used on terms that do not include a BAA.
* **Check what the BAA covers.** It may be limited to certain models, endpoints, regions or account types, and may exclude features such as web search, file storage, fine-tuning or preview models.
* **Check the conditions.** Some providers require particular settings, such as turning off data retention.
* **Check the chain.** Gateways, orchestration platforms, observability tools and vector databases that see PHI each need a BAA too.

## What may the PHI be used for?

A business associate may use PHI only as its BAA allows (164.502(a)(3)).

* **Training and product improvement.** Ask whether the provider uses your prompts and outputs to train or improve its models, and turn that off unless your BAA and the Privacy Rule permit it. A use of PHI that the rules do not otherwise permit needs each individual's authorization (164.508(a)(1)).
* **Your own training and fine-tuning.** If you are a business associate, check that your BAA with the covered entity allows it. Creating de-identified data from PHI is itself a use that the BAA must permit (164.502(d)(1)).

## Send less

* **Minimum necessary.** Send the model only the fields the task needs (164.502(b)). Strip identifiers that do not affect the answer.
* **De-identify where you can.** Data de-identified under 164.514(b) is not PHI. Free text is hard to de-identify: clinical notes contain names, dates, places and rare details throughout. Do not assume an automated scrubber meets the standard. See the `test-data-and-environments` topic.

## Everything around the model is in scope

PHI in a prompt or a completion is ePHI wherever it lands. That includes:

* prompt and response logs, traces and analytics;
* evaluation sets and saved examples;
* caches and conversation history;
* embeddings and vector stores built from PHI;
* fine-tuning datasets and the resulting model weights.

Each needs the safeguards of the Security Rule: access control, encryption, audit logging, retention limits and a place in your risk analysis (164.308(a)(1)(ii)(A)).

## Agents and tools

An agent that can call tools can move PHI to wherever those tools send it.

* **Each tool is a possible disclosure.** A remote tool or MCP server run by a third party that receives PHI is a business associate. A tool that runs locally and sends nothing out is not a disclosure.
* **Least privilege.** Give the agent the access of the user it acts for, and no more. Authorize each request on the server; do not rely on the prompt to restrict it.
* **Prompt injection.** Text the agent reads, such as a document, a web page or a message from a patient, can instruct it to send data elsewhere. Treat this as a threat in your risk analysis. Limit which destinations tools can reach, and require confirmation for actions that send PHI out.
* **Audit.** Record what the agent accessed and on whose behalf (164.312(b)).

This server runs locally and returns static reference text. It does not need PHI. Do not include patient information in queries to it.

## AI coding assistants

* Keep production PHI out of prompts and context. Assistants can read files, logs, terminal output and database results in your workspace.
* Develop against synthetic or de-identified data.
* Check your assistant's terms before using it in a repository or environment that contains PHI.

## Patient-facing and clinical uses

* **Accuracy and oversight.** HIPAA does not regulate the quality of a model's output. Other law does: FDA rules for some clinical software, state law, and professional standards.
* **Nondiscrimination.** Health programs that receive federal funding must make reasonable efforts to identify and mitigate discrimination risks in patient care decision support tools, which include AI (45 CFR 92.210).
* **Access rights.** Model output that is kept and used to make decisions about a person can be part of the designated record set, which the individual has a right to access (164.524).
* **Outside HIPAA.** A consumer AI health product is subject to the FTC Act and state law. See the `non-hipaa-health-data` topic.
