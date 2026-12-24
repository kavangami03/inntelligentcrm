import Link from "next/link";
import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/terms-of-service");

/** Word for word the text of the current website, last revised on July 1, 2026. */
export default function Page() {
  return (
    <InnerPage path="/terms-of-service" cta={null} closing={false}>
      <div className="legal container-narrow">
        <div className="prose-site">
          {" "}
          <p>
            <strong>INNtelligent CRM, LLC</strong>
            <br /> A Texas Limited Liability Company
          </p>{" "}
          <p>
            <strong>Effective Date:</strong> May 1, 2020 | <strong>Date of Last Revision:</strong>{" "}
            July 1, 2026
          </p>{" "}
          <h2>1. Agreement and Acceptance</h2>{" "}
          <p>
            INNtelligent CRM, LLC, a Texas limited liability company (“INNtelligent,” “we,” “us,” or
            “our”), provides its cloud-based customer relationship management platform and related
            services (collectively, the “Service”) to its clients through the INNtelligent website
            and associated applications (the “Site”), subject to this Terms of Service Agreement
            (“TOS” or “Agreement”). This Agreement is governed by the laws of the State of Texas.
          </p>{" "}
          <p>
            <strong>
              BY CLICKING “I AGREE,” SIGNING AN ORDER FORM, OR ACCESSING OR USING THE SERVICE,
              CLIENT ACKNOWLEDGES THAT CLIENT HAS READ, UNDERSTOOD, AND AGREES TO BE BOUND BY THIS
              TOS, INCLUDING OUR PRIVACY POLICY AVAILABLE AT{" "}
              <Link href="/privacy-policy">https://inntelligentcrm.com/privacy-policy/</Link>, WHICH
              IS INCORPORATED HEREIN BY REFERENCE.
            </strong>
          </p>{" "}
          <p>
            If Client is entering into this TOS on behalf of a company, business, or other legal
            entity, Client represents that Client has the authority to bind such entity and its
            affiliates to this TOS, in which case the term “Client” refers to such entity and its
            affiliates. If Client does not have such authority or does not agree with this TOS,
            Client must not accept this TOS and may not use the Service.
          </p>{" "}
          <p>
            <strong>
              CLIENT MAY NOT USE THE SERVICE IF CLIENT IS A DIRECT COMPETITOR OF INNTELLIGENT.
            </strong>
          </p>{" "}
          <p>
            <strong>CLIENT MAY NOT USE THE SERVICE IF CLIENT IS UNDER THE AGE OF 18.</strong>
          </p>{" "}
          <h2>2. Description of the Service</h2> <p>The “Service” includes:</p>{" "}
          <p>
            {" "}
            (a) the Site;
            <br /> (b) the INNtelligent CRM software platform and account features;
            <br /> (c) all data, reports, text, images, sounds, video, and content made available
            through the Site and INNtelligent CRM accounts;
            <br /> (d) any new features added to or augmenting the Service; and
            <br /> (e) all enhancements, modifications, updates, and derivative works thereof.{" "}
          </p>{" "}
          <h2>3. Access and Restrictions</h2>{" "}
          <p>
            Subject to Client’s compliance with all terms and conditions of this TOS, including all
            applicable payment obligations, INNtelligent grants Client a limited, non-exclusive,
            non-transferable right to access and use the Service solely for its intended internal
            business purpose during the term of Client’s active subscription.
          </p>{" "}
          <p>Client agrees and acknowledges the following restrictions:</p>{" "}
          <ul>
            {" "}
            <li>
              Client may access the Service only through the interface provided by INNtelligent.
            </li>{" "}
            <li>
              Client may not share individual login credentials; each authorized user must have
              separate login credentials.
            </li>{" "}
            <li>
              Client must provide true, accurate, complete, and current information at the time of
              registration and at all times thereafter.
            </li>{" "}
            <li>
              Client may not misrepresent Client’s identity or affiliation with any person or
              entity.
            </li>{" "}
            <li>
              Client will not display, distribute, reproduce, duplicate, copy, create derivative
              works from, modify, sublicense, sell, resell, rent, lease, transfer, assign,
              time-share, or otherwise make the Service available to any third party for commercial
              exploitation.
            </li>{" "}
            <li>
              Client will not use the Service for competitive research, benchmarking, or developing
              a similar or competitive product or service.
            </li>{" "}
            <li>
              Client will not use automated tools (robots, spiders, scrapers, deep links, or similar
              extraction tools) to access or monitor the Service.
            </li>{" "}
            <li>
              Client will not interfere with or disrupt the Service, servers, or networks connected
              to the Service.
            </li>{" "}
            <li>
              Client will not harvest or collect email addresses or contact information of other
              users for unsolicited communications.
            </li>{" "}
            <li>
              Client will not upload content that infringes intellectual property rights, contains
              malicious code, is unlawful, harassing, defamatory, obscene, pornographic, or
              otherwise objectionable.
            </li>{" "}
            <li>Client will not exceed the scope of Client’s authorized use.</li>{" "}
          </ul>{" "}
          <p>
            INNtelligent reserves all rights not expressly granted in this TOS. INNtelligent may
            suspend Client’s access to the Service, in whole or in part, immediately and without
            liability, if INNtelligent reasonably determines that Client has violated this Section,
            that Client’s use poses a security risk or threatens the integrity or performance of the
            Service, or that Client has failed to pay amounts when due. Client remains responsible
            for the acts and omissions of its users and for ensuring its users comply with this TOS.
          </p>{" "}
          <h2>4. Payments, Billing, and Pricing</h2>{" "}
          <p>
            Except with respect to any “free trial” period expressly offered by INNtelligent, Client
            will be required to select a payment plan and provide valid payment instrument
            information accepted by INNtelligent. Client represents and warrants that all payment
            information provided is true, complete, accurate, and current, and that Client is
            authorized to use the payment instrument.
          </p>{" "}
          <p>
            Client authorizes INNtelligent to charge Client’s payment instrument in advance on a
            periodic basis (monthly or annually, as applicable) in accordance with the terms of
            Client’s selected payment plan, until Client’s account is terminated in accordance with
            this TOS.
          </p>{" "}
          <p>
            All charges are final, non-cancelable, and non-refundable. Notwithstanding the
            foregoing, if INNtelligent terminates Client’s account without cause, Client will be
            entitled to a prorated refund of any unused prepaid subscription amounts. For purposes
            of this Section, “without cause” means a termination by INNtelligent for reasons other
            than Client’s breach of this Agreement, Client’s non-payment, Client’s violation of
            applicable law, Client’s misuse of the Service, or any act or omission by Client that
            creates a legal, security, operational, or reputational risk to INNtelligent, the
            Service, or any third party. No refund will be owed if Client’s account is suspended or
            terminated for cause, including breach of this Agreement or non-payment.
          </p>{" "}
          <h3>4.1 Pricing Changes</h3>{" "}
          <p>
            INNtelligent CRM reserves the right to change, modify, or adjust its pricing, fees, and
            subscription rates at any time. INNtelligent will provide Client with at least thirty
            (30) days’ prior written notice of any pricing change via email to the address on file
            or through a prominent notice within the Service. Any pricing change will take effect in
            the Client’s next billing cycle that begins after the expiration of the thirty (30) day
            notice period. Client’s continued use of the Service after the new pricing takes effect
            constitutes Client’s acceptance of the revised pricing. If Client does not agree to the
            new pricing, Client must terminate the account in accordance with Section 12
            (Termination) before the new pricing takes effect.
          </p>{" "}
          <h3>4.2 Taxes</h3>{" "}
          <p>
            All fees are exclusive of applicable federal, state, local, or other governmental taxes,
            levies, or duties. Client is responsible for paying all such taxes associated with
            Client’s purchases, excluding taxes based on INNtelligent’s net income. If Client is
            exempt from any such taxes, Client must provide INNtelligent with valid documentation of
            its exemption, and INNtelligent may rely on that documentation until notified otherwise.
          </p>{" "}
          <h3>4.3 Late Payments and Non-Payment</h3>{" "}
          <p>
            If any charge is not paid when due, or if Client’s payment instrument is declined,
            INNtelligent may charge interest on the past-due amount at the rate of one and one-half
            percent (1.5%) per month, or the maximum rate permitted by applicable law, whichever is
            less, from the due date until paid in full. INNtelligent may also suspend Client’s
            access to the Service until all past-due amounts are paid. Client shall reimburse
            INNtelligent for all reasonable costs of collection, including reasonable attorneys’
            fees. All fees are payable in U.S. dollars and, except as expressly stated in this TOS,
            are non-refundable.
          </p>{" "}
          <h3>4.4 Billing Disputes</h3>{" "}
          <p>
            If Client disputes any charge in good faith, Client must notify INNtelligent in writing
            within thirty (30) days of the date of the charge, identifying the disputed amount and
            the basis for the dispute; otherwise the charge is deemed accepted and the dispute is
            waived. Client must timely pay all undisputed amounts.
          </p>{" "}
          <h2>5. Proprietary Rights and Intellectual Property</h2>{" "}
          <p>
            Subject to the limited rights expressly granted herein, INNtelligent and its licensors
            reserve all rights, title, and interest in and to the Site, the Service, the
            INNtelligent CRM platform, all related software, technology, designs, workflows,
            templates, reports, documentation, content, features, enhancements, modifications,
            updates, and derivative works, and all related intellectual property rights, including
            copyrights, trademarks, trade secrets, patents, and other proprietary rights. No rights
            are granted to Client except as expressly set forth in this TOS. No license or right to
            use any trademark, service mark, trade name, or branding of INNtelligent or any third
            party is granted to Client in connection with the Service.
          </p>{" "}
          <p>
            All comments, feedback, information, ideas, requests, recommendations, materials, or
            other submissions that Client provides about the Site or Service (“Feedback”) shall be
            considered non-confidential and non-proprietary. By submitting such Feedback, Client:
          </p>{" "}
          <p>
            {" "}
            (i) represents and warrants that INNtelligent’s use of the submission does not breach
            any agreement or infringe any third-party rights;
            <br /> (ii) grants INNtelligent an irrevocable, perpetual, worldwide, royalty-free
            license to use such Feedback in any manner; and
            <br /> (iii) waives all privacy and moral rights related thereto.{" "}
          </p>{" "}
          <p>
            <strong>Client Data; License to INNtelligent.</strong> As between the parties, Client
            owns all data, content, and information that Client or its users submit to or store in
            the Service (“Client Data”). Client grants INNtelligent a non-exclusive, worldwide,
            royalty-free license to host, copy, process, transmit, display, and use Client Data as
            necessary to provide, maintain, secure, and improve the Service and to comply with
            applicable law. INNtelligent may also collect and use data relating to Client’s use of
            the Service and may compile statistical and other information in aggregated and
            de-identified form that does not identify Client or any individual. INNtelligent owns
            such aggregated and de-identified data and may use it for any lawful business purpose,
            including operating, improving, securing, and marketing the Service. Client is
            responsible for the accuracy, quality, and legality of Client Data and for obtaining all
            rights and consents necessary for INNtelligent to use Client Data as contemplated by
            this TOS.
          </p>{" "}
          <h2>6. Confidentiality</h2>{" "}
          <p>
            “Confidential Information” means the terms of this TOS, Client’s content and data, each
            party’s proprietary technology, business processes, technical product information,
            designs, all communications between the parties regarding the Service, and any
            information clearly identified in writing as confidential at the time of disclosure.
          </p>{" "}
          <p>Confidential Information does not include information that:</p>{" "}
          <p>
            {" "}
            (1) is or becomes publicly known without fault of the receiving party;
            <br /> (2) is generally known in the industry prior to disclosure;
            <br /> (3) the receiving party lawfully obtains from a third party not bound by
            confidentiality obligations; or
            <br /> (4) is aggregate, anonymized data that does not contain personally identifiable
            or customer-specific information.{" "}
          </p>{" "}
          <p>Each party agrees to:</p>{" "}
          <p>
            {" "}
            (a) keep all Confidential Information strictly confidential;
            <br /> (b) not use or disclose Confidential Information except as necessary to perform
            obligations under this TOS;
            <br /> (c) protect Confidential Information with at least the same degree of care used
            to protect its own confidential information (but in no event less than reasonable care);
            and
            <br /> (d) limit disclosure to authorized personnel on a need-to-know basis who are
            bound by confidentiality obligations no less protective than those in this TOS.{" "}
          </p>{" "}
          <p>
            If a party is required by law, regulation, or legal process to disclose Confidential
            Information, it shall, to the extent legally permitted, give the other party prompt
            written notice, disclose only the portion legally required, and reasonably cooperate, at
            the disclosing party’s request and expense, in seeking confidential treatment or a
            protective order. Each party’s confidentiality obligations under this Section survive
            termination of this TOS for three (3) years, and indefinitely with respect to trade
            secrets for so long as the information remains a trade secret under applicable law.
          </p>{" "}
          <h2>7. Account Security and Monitoring</h2>{" "}
          <p>
            Client is solely responsible for maintaining the confidentiality of all login
            credentials and for all activities occurring under Client’s account. Client agrees to
            immediately notify INNtelligent at{" "}
            <a href="mailto:contact@inntelligentcrm.com">contact@inntelligentcrm.com</a> within
            twenty-four (24) hours of discovering any unauthorized access, security breach, or
            compromise of Client’s login credentials.
          </p>{" "}
          <p>
            INNtelligent reserves the right to access Client’s account to respond to technical
            support requests or to ensure proper functioning of the Service. INNtelligent has the
            right, but not the obligation, to monitor the Service, content, and Client’s content if
            required by law or if INNtelligent reasonably believes such monitoring is necessary to
            protect INNtelligent, the Service, or other clients.
          </p>{" "}
          <p>
            INNtelligent will maintain commercially reasonable administrative, physical, and
            technical safeguards designed to protect the security, confidentiality, and integrity of
            Client’s data as further described in INNtelligent’s documentation.
          </p>{" "}
          <p>
            Client acknowledges that use of the Service requires the transmission of data over the
            Internet and other networks that INNtelligent does not own or control, and Client
            consents to that transmission. Although INNtelligent encrypts data in transit,
            INNtelligent is not responsible for any Client data that is delayed, lost, altered,
            intercepted, or stored during transmission across networks not owned or operated by
            INNtelligent, including the Internet and Client’s own local network and equipment.
          </p>{" "}
          <h2>8. Compliance with Laws</h2>{" "}
          <p>
            Client agrees to comply with all applicable federal, state, and local laws, rules, and
            regulations in connection with Client’s access and use of the Service, including without
            limitation:
          </p>{" "}
          <ul>
            {" "}
            <li>
              <strong>Payment Card Industry Data Security Standards (PCI DSS):</strong> Client is
              solely responsible for ensuring its use of the Service complies with applicable PCI
              DSS requirements. Client agrees not to store credit card or Social Security numbers
              within the Service.
            </li>{" "}
            <li>
              <strong>HIPAA:</strong> Client acknowledges and agrees that:{" "}
              <p>
                {" "}
                (i) INNtelligent is not acting as a business associate or subcontractor as defined
                under HIPAA;
                <br /> (ii) the Service is not HIPAA-compliant; and
                <br /> (iii) Client may not use the Service in any manner that would require
                INNtelligent or the Service to be HIPAA-compliant.
              </p>
            </li>{" "}
            <li>
              <strong>Export Controls:</strong> Client acknowledges that the Service and data
              transmission may be subject to U.S. export controls. Client agrees to comply with all
              applicable U.S. and foreign export laws and regulations. Client represents and
              warrants that Client is not located in a U.S.-embargoed country and is not listed on
              any U.S. Government list of prohibited or restricted parties.
            </li>{" "}
            <li>
              <strong>Texas Law:</strong> Client acknowledges that INNtelligent is organized under
              the laws of the State of Texas and that this Agreement is subject to applicable Texas
              statutes and regulations.
            </li>{" "}
            <li>
              <strong>Data Privacy and Protection:</strong> As between the parties, Client is the
              controller of any personal information it or its users submit to or process through
              the Service, and INNtelligent acts as a processor or service provider that processes
              such personal information solely on Client’s behalf and in accordance with this TOS
              and Client’s reasonable instructions. Client is solely responsible for determining the
              lawful basis for, and for providing all notices and obtaining all consents required
              for, the collection, use, and disclosure of personal information through the Service,
              and for complying with all applicable privacy and data protection laws, including the
              Texas Data Privacy and Security Act and any other state or foreign privacy laws
              applicable to Client. INNtelligent’s processing of personal information in connection
              with the Service is further described in INNtelligent’s Privacy Policy. The parties
              have not entered into a separate data processing addendum; where one is required by
              applicable law, the parties will negotiate and enter into one in good faith, and it
              will control over this Section to the extent of any conflict.
            </li>{" "}
          </ul>{" "}
          <h2>9. Third-Party Services and Links</h2>{" "}
          <p>
            The Service may provide links or access to third-party websites, services, or resources
            (“Third-Party Services”). INNtelligent does not control, endorse, or assume any
            responsibility for Third-Party Services. Client acknowledges and agrees that
            INNtelligent shall not be responsible or liable, directly or indirectly, for any damage
            or loss caused by or in connection with the use of or reliance on any Third-Party
            Services.
          </p>{" "}
          <p>
            If Client enables or integrates any Third-Party Service with the Service, Client
            authorizes INNtelligent to allow the third-party provider to access Client Data as
            necessary for the interoperation of that Third-Party Service, and any exchange of data
            between Client and the third-party provider is solely between Client and that provider
            and governed by the provider’s terms.
          </p>{" "}
          <p>
            INNtelligent is not responsible for any access, use, or disclosure of Client Data by a
            Third-Party Service that Client enables, and the continued availability of any
            integration depends on the third party’s continued cooperation. All dealings with third
            parties are solely between Client and such third party.
          </p>{" "}
          <h2>10. Mobile Services</h2>{" "}
          <p>
            The Service may include features accessible via mobile devices, including uploading
            content, browsing the Service, and accessing features through a downloadable application
            (collectively, “Mobile Services”). Client’s wireless carrier’s standard charges, data
            rates, and other fees may apply. INNtelligent does not guarantee that all Mobile
            Services will be available on all carriers or devices.
          </p>{" "}
          <h2>11. Representations and Warranties; Disclaimer</h2>{" "}
          <p>Client represents and warrants to INNtelligent that:</p>{" "}
          <p>
            {" "}
            (i) Client has full legal power and authority to enter into this TOS;
            <br /> (ii) Client owns all Client content or has obtained all necessary permissions,
            releases, rights, and licenses required to post and use such content in connection with
            the Service;
            <br /> (iii) Client’s content and use of the Service do not and will not infringe,
            misappropriate, or violate any third party’s intellectual property rights, rights of
            privacy or publicity, or any applicable law;
            <br /> (iv) Client is eighteen (18) years of age or older; and
            <br /> (v) all information provided to INNtelligent in connection with Client’s account
            is true, accurate, and current.{" "}
          </p>{" "}
          <p>
            <strong>
              THE SERVICE, INCLUDING THE SITE, INNTELLIGENT CONTENT, AND ALL SERVER AND NETWORK
              COMPONENTS, ARE PROVIDED ON AN “AS IS” AND “AS AVAILABLE” BASIS WITHOUT WARRANTY OF
              ANY KIND.
            </strong>
          </p>{" "}
          <p>
            <strong>
              TO THE FULLEST EXTENT PERMITTED UNDER TEXAS AND APPLICABLE FEDERAL LAW, INNTELLIGENT
              EXPRESSLY DISCLAIMS ALL WARRANTIES, WHETHER EXPRESS, IMPLIED, STATUTORY, OR OTHERWISE,
              INCLUDING WITHOUT LIMITATION ANY IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A
              PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT.
            </strong>
          </p>{" "}
          <p>
            <strong>
              INNTELLIGENT DOES NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, TIMELY, SECURE,
              ERROR-FREE, OR FREE OF VIRUSES OR OTHER HARMFUL COMPONENTS.
            </strong>
          </p>{" "}
          <p>
            Any implementation, onboarding, data-migration, or training services are performed in
            accordance with INNtelligent’s customary practices for the level of services purchased
            and, unless otherwise agreed in writing, remotely. INNtelligent is not responsible for
            Client’s configuration decisions, for whether the Service enables Client to comply with
            the laws and regulations applicable to Client’s particular circumstances, or for delays
            caused by Client, including delays in providing complete and accurate data or in making
            necessary configuration decisions.
          </p>{" "}
          <h2>12. Termination</h2>{" "}
          <p>
            Client may cancel Client’s subscription by providing INNtelligent with at least thirty
            (30) days’ prior written notice via email to{" "}
            <a href="mailto:contact@inntelligentcrm.com">contact@inntelligentcrm.com</a>.
            Cancellation will be effective at the end of the then-current billing period following
            the required notice period.
          </p>{" "}
          <p>
            INNtelligent reserves the right to suspend or terminate Client’s account and access to
            the Service, with or without notice, for any reason, including if INNtelligent believes
            in good faith that Client has violated this TOS, failed to pay amounts due, or if
            INNtelligent discontinues the Service. INNtelligent will use commercially reasonable
            efforts to provide advance notice of suspension or termination where practicable.
          </p>{" "}
          <p>Upon termination for any reason:</p>{" "}
          <p>
            {" "}
            (a) all rights and licenses granted to Client under this TOS immediately terminate;
            <br /> (b) Client must cease all use of the Service; and
            <br /> (c) all Client content stored in the Service may be permanently deleted at
            INNtelligent’s sole discretion.{" "}
          </p>{" "}
          <p>
            INNtelligent shall have no liability for deletion of Client content following
            termination.
          </p>{" "}
          <h2>13. Survival</h2>{" "}
          <p>
            The provisions of this TOS that by their nature should survive termination will survive,
            including Sections 4 (Payments, as to amounts accrued), 5 (Proprietary Rights and
            Intellectual Property), 6 (Confidentiality), 11 (Representations and Warranties;
            Disclaimer), 14 (Limitation of Liability), 15 (Indemnification), 16 (Dispute Resolution
            and Arbitration), and 19 (General Provisions).
          </p>{" "}
          <h2>14. Limitation of Liability</h2>{" "}
          <p>
            <strong>
              TO THE MAXIMUM EXTENT PERMITTED UNDER APPLICABLE LAW, INCLUDING THE LAWS OF THE STATE
              OF TEXAS:
            </strong>
          </p>{" "}
          <p>
            <strong>(A)</strong> UNDER NO CIRCUMSTANCES AND UNDER NO LEGAL THEORY (WHETHER IN
            CONTRACT, TORT, STRICT LIABILITY, OR OTHERWISE) WILL INNTELLIGENT, ITS AFFILIATES,
            OFFICERS, DIRECTORS, EMPLOYEES, AGENTS, SUPPLIERS, OR LICENSORS BE LIABLE TO CLIENT OR
            ANY THIRD PARTY FOR ANY INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, CONSEQUENTIAL, OR
            PUNITIVE DAMAGES, INCLUDING LOST PROFITS, LOST SALES OR BUSINESS, LOSS OF DATA, LOSS OF
            GOODWILL, OR BUSINESS INTERRUPTION, EVEN IF INNTELLIGENT HAS BEEN ADVISED OF THE
            POSSIBILITY OF SUCH DAMAGES.
          </p>{" "}
          <p>
            <strong>(B)</strong> IN NO EVENT WILL INNTELLIGENT’S AGGREGATE LIABILITY TO CLIENT FOR
            ALL CLAIMS ARISING OUT OF OR RELATING TO THIS TOS OR THE SERVICE EXCEED THE TOTAL
            AMOUNTS PAID BY CLIENT TO INNTELLIGENT IN THE TWELVE (12) MONTHS IMMEDIATELY PRECEDING
            THE EVENT GIVING RISE TO THE CLAIM.
          </p>{" "}
          <p>
            Some jurisdictions, including certain U.S. states, do not allow the exclusion of implied
            warranties or limitation of liability for incidental or consequential damages. To the
            extent that the laws of such jurisdictions apply, INNtelligent’s liability will be
            limited to the greatest extent permitted by applicable law.
          </p>{" "}
          <h2>15. Indemnification</h2>{" "}
          <p>
            Client agrees to defend, indemnify, and hold harmless INNtelligent, its affiliates,
            officers, directors, employees, agents, licensors, and service providers from and
            against any and all claims, liabilities, damages, judgments, awards, losses, costs,
            expenses, and fees (including reasonable attorneys’ fees and accounting fees) arising
            out of or relating to:
          </p>{" "}
          <p>
            {" "}
            (a) Client’s breach of this TOS;
            <br /> (b) Client’s content;
            <br /> (c) Client’s use or misuse of the Service;
            <br /> (d) Client’s violation of any applicable law or regulation;
            <br /> (e) Client’s violation of any third-party rights; or
            <br /> (f) Client Data or Client’s collection, processing, storage, transfer, or use of
            any personal information through the Service, including any failure to obtain required
            consents or to comply with applicable privacy or data protection laws.{" "}
          </p>{" "}
          <p>
            INNtelligent will provide prompt written notice to Client of any claim subject to
            indemnification and reserves the right to assume exclusive control of the defense and
            settlement of any such matter. Client agrees to cooperate fully with INNtelligent in the
            defense of any such claim at Client’s expense.
          </p>{" "}
          <p>
            If Client is a California resident, Client waives California Civil Code § 1542. If
            Client resides in another jurisdiction, Client waives any comparable statute or
            doctrine.
          </p>{" "}
          <h2>16. Dispute Resolution and Arbitration</h2> <h3>16.1 Governing Law and Venue</h3>{" "}
          <p>
            This TOS shall be governed by and construed in accordance with the laws of the State of
            Texas, without regard to its conflict-of-laws principles. Subject to the arbitration
            provisions below, any legal action or proceeding arising out of or relating to this TOS
            that is not subject to arbitration shall be brought exclusively in the state or federal
            courts located in the State of Texas, and Client hereby irrevocably consents to personal
            jurisdiction and venue in such courts.
          </p>{" "}
          <h3>16.2 Mandatory Arbitration</h3>{" "}
          <p>
            <strong>
              PLEASE READ THIS SECTION CAREFULLY. IT AFFECTS CLIENT’S LEGAL RIGHTS AND REQUIRES
              INDIVIDUAL ARBITRATION OF DISPUTES.
            </strong>
          </p>{" "}
          <p>
            Most concerns can be resolved quickly by contacting INNtelligent at{" "}
            <a href="mailto:contact@inntelligentcrm.com">contact@inntelligentcrm.com</a>.
          </p>{" "}
          <p>
            Before initiating arbitration or any other proceeding, the initiating party shall give
            the other party at least thirty (30) days’ prior written notice describing the dispute,
            and the parties shall confer in good faith during that period in an effort to resolve
            it.
          </p>{" "}
          <p>
            In the event INNtelligent is unable to resolve a dispute to Client’s satisfaction,
            Client and INNtelligent agree that any and all disputes, claims, or controversies
            arising out of or relating to this TOS, the Service, or the relationship between the
            parties, whether based in contract, tort, statute, fraud, misrepresentation, or any
            other legal theory, shall be resolved exclusively by final and binding arbitration
            administered by the American Arbitration Association (AAA) in accordance with its
            Commercial Arbitration Rules, rather than in a court of general jurisdiction.
          </p>{" "}
          <p>
            The arbitration shall be conducted in the State of Texas, unless the parties mutually
            agree in writing to another location. The arbitrator’s award shall be final and binding
            and may be entered as a judgment in any court of competent jurisdiction.
          </p>{" "}
          <p>
            Each party will bear its own attorneys’ fees and costs in arbitration, except that the
            arbitrator may award fees and costs to the prevailing party to the extent permitted by
            applicable law and the AAA rules. The existence and content of any arbitration,
            including any award, shall be kept confidential by the parties, except as necessary to
            confirm or enforce the award or as required by law.
          </p>{" "}
          <p>
            Notwithstanding the foregoing, either party may seek emergency injunctive or other
            equitable relief in a court of competent jurisdiction in Texas to prevent irreparable
            harm pending the outcome of arbitration.
          </p>{" "}
          <h3>16.3 Class Action Waiver</h3>{" "}
          <p>
            <strong>ALL CLAIMS MUST BE BROUGHT IN THE PARTIES’ INDIVIDUAL CAPACITY.</strong>
          </p>{" "}
          <p>
            <strong>
              CLIENT WAIVES ANY RIGHT TO BRING OR PARTICIPATE IN ANY CLASS, COLLECTIVE,
              CONSOLIDATED, OR REPRESENTATIVE ACTION OR ARBITRATION.
            </strong>
          </p>{" "}
          <p>
            <strong>
              THE ARBITRATOR MAY NOT CONSOLIDATE MORE THAN ONE PERSON’S CLAIMS AND MAY NOT PRESIDE
              OVER ANY FORM OF CLASS OR REPRESENTATIVE PROCEEDING.
            </strong>
          </p>{" "}
          <h2>17. Marketing and Publicity</h2>{" "}
          <p>
            INNtelligent reserves the right to identify Client as an INNtelligent user or customer
            and to use Client’s name, company name, logo, and trademarks for marketing or
            promotional purposes on the INNtelligent website and in communications and collateral
            materials provided to existing or potential INNtelligent customers, partners, and
            investors.
          </p>{" "}
          <p>
            To opt out of this right, Client must notify INNtelligent in writing at{" "}
            <a href="mailto:contact@inntelligentcrm.com">contact@inntelligentcrm.com</a>.
          </p>{" "}
          <h2>18. Modifications to the TOS</h2>{" "}
          <p>
            INNtelligent reserves the right to modify this TOS at any time. If INNtelligent makes
            material changes, INNtelligent will:
          </p>{" "}
          <p>
            {" "}
            (a) update the “Date of Last Revision” at the top of this document;
            <br /> (b) post the updated TOS on the Site; and
            <br /> (c) use commercially reasonable efforts to notify Client via the Service user
            interface, email, or other reasonable means.{" "}
          </p>{" "}
          <p>Any modifications will become effective upon the earlier of:</p>{" "}
          <p>
            {" "}
            (i) Client’s use of the Site and/or Service with actual knowledge of the change; or
            <br /> (ii) thirty (30) days after posting.{" "}
          </p>{" "}
          <p>
            Client’s continued use of the Service after the effective date of any modification
            constitutes Client’s acceptance of the revised TOS.
          </p>{" "}
          <h2>19. General Provisions</h2> <h3>19.1 Entire Agreement</h3>{" "}
          <p>
            This TOS, together with the Privacy Policy and any applicable Order Forms or
            Subscription Agreements, constitutes the entire agreement between Client and
            INNtelligent with respect to the Service and supersedes all prior and contemporaneous
            agreements, representations, and understandings of the parties. Any term contained in a
            Client purchase order or similar document that purports to add to, conflict with, or
            modify this TOS is void and of no effect.
          </p>{" "}
          <h3>19.2 Severability</h3>{" "}
          <p>
            If any provision of this TOS is found by a court or arbitrator of competent jurisdiction
            to be invalid, illegal, or unenforceable, such provision shall be modified to the
            minimum extent necessary to make it enforceable, and the remaining provisions of this
            TOS shall continue in full force and effect.
          </p>{" "}
          <h3>19.3 Waiver</h3>{" "}
          <p>
            The failure of INNtelligent to exercise or enforce any right or provision of this TOS
            shall not constitute a waiver of such right or provision. Any waiver must be in writing
            and signed by an authorized representative of INNtelligent to be effective.
          </p>{" "}
          <h3>19.4 Electronic Acceptance</h3>{" "}
          <p>
            Client acknowledges that this TOS is a legally binding contract between Client and
            INNtelligent, notwithstanding that it is entered into electronically and is not
            physically signed by the parties.
          </p>{" "}
          <h3>19.5 Assignment</h3>{" "}
          <p>
            Client may not assign or transfer this TOS, or any rights or obligations hereunder,
            without INNtelligent’s prior written consent.
          </p>{" "}
          <p>
            INNtelligent may assign this TOS in connection with a merger, acquisition, or sale of
            all or substantially all of its assets without Client’s consent. Any assignment in
            violation of this section shall be void.
          </p>{" "}
          <h3>19.6 Force Majeure</h3>{" "}
          <p>
            INNtelligent shall not be liable for any delay or failure to perform its obligations
            under this TOS to the extent such delay or failure is caused by circumstances beyond
            INNtelligent’s reasonable control, including without limitation acts of God, natural
            disasters, government actions, labor disputes, internet outages, or third-party service
            failures.
          </p>{" "}
          <h3>19.7 Notices</h3>{" "}
          <p>
            All legal notices to INNtelligent under this TOS must be in writing and delivered to:
          </p>{" "}
          <p>
            {" "}
            <strong>INNtelligent CRM, LLC</strong>
            <br /> Attn: Legal Department
            <br /> <a href="mailto:contact@inntelligentcrm.com">contact@inntelligentcrm.com</a>{" "}
          </p>{" "}
          <p>
            INNtelligent may provide notices to Client via email to the address on file or through
            the Service interface.
          </p>{" "}
          <h3>19.8 No Third-Party Beneficiaries</h3>{" "}
          <p>
            This TOS is for the sole benefit of the parties hereto and their respective permitted
            successors and assigns. Nothing in this TOS, express or implied, is intended to or shall
            confer upon any other person or entity any legal or equitable right, benefit, or remedy
            of any nature whatsoever.
          </p>{" "}
          <h3>19.9 Relationship of the Parties</h3>{" "}
          <p>
            The parties are independent contractors. Nothing in this TOS creates any partnership,
            joint venture, agency, fiduciary, or employment relationship between the parties, and
            neither party has authority to bind the other.
          </p>{" "}
          <h3>19.10 Order of Precedence</h3>{" "}
          <p>
            In the event of a conflict among the documents comprising this Agreement, the following
            order of precedence applies:
          </p>{" "}
          <p>
            {" "}
            (1) the applicable Order Form or Subscription Agreement;
            <br /> (2) this TOS; and
            <br /> (3) the Privacy Policy, except that the Privacy Policy controls with respect to
            the handling of personal information.{" "}
          </p>{" "}
          <hr />{" "}
          <p>
            If you have any questions about this Terms of Service Agreement, please contact us at:
          </p>{" "}
          <p>
            {" "}
            <strong>INNtelligent CRM, LLC</strong>
            <br /> <a href="mailto:contact@inntelligentcrm.com">contact@inntelligentcrm.com</a>
            <br /> <Link href="/">https://inntelligentcrm.com</Link>{" "}
          </p>{" "}
          <p>© 2026 INNtelligent CRM, LLC. All rights reserved.</p>{" "}
        </div>
      </div>
    </InnerPage>
  );
}
