import Link from "next/link";
import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/privacy-policy");

/** Word for word the text of the current website, last revised on July 1, 2026. */
export default function Page() {
  return (
    <InnerPage path="/privacy-policy" cta={null} closing={false}>
      <div className="legal container-narrow">
        <div className="prose-site">
          {" "}
          <p>INNtelligent CRM, LLC. A Texas Limited Liability Company</p>{" "}
          <p>Effective Date: May 1, 2020 | Date of Last Revision: July 1, 2026</p>{" "}
          <p>Your privacy matters to us.</p>{" "}
          <p>
            This Privacy Policy explains what information INNtelligent CRM, LLC collects, how we use
            it, how we protect it, and the choices you have regarding your information. Please read
            it carefully.
          </p>{" "}
          <h2>1. Introduction and Scope</h2>{" "}
          <p>
            INNtelligent CRM, LLC (“INNtelligent,” “we,” “us,” or “our”) is a Texas limited
            liability company that operates a cloud-based customer relationship management platform
            and related services (collectively, the “Service”).
          </p>{" "}
          <p>
            This Privacy Policy describes how we collect, use, disclose, and safeguard personal
            information when you visit our website at{" "}
            <Link href="/">https://inntelligentcrm.com</Link> (the “Site”), use the Service, or
            otherwise interact with us.
          </p>{" "}
          <p>
            This Privacy Policy applies to all users of our Site and Service, including registered
            account holders, trial users, and visitors.
          </p>{" "}
          <p>
            By accessing or using our Site or Service, you acknowledge that you have read,
            understood, and agree to the practices described in this Privacy Policy.
          </p>{" "}
          <p>
            This Privacy Policy is incorporated into and forms part of our Terms of Service
            Agreement. Capitalized terms not defined herein have the meanings given in the Terms of
            Service.
          </p>{" "}
          <p>
            This Privacy Policy applies to personal information for which INNtelligent acts as the
            controller, meaning information we collect about our account holders, their personnel,
            trial users, and Site visitors. It does not govern the personal information that our
            business clients submit to or store in the Service about their own customers, guests, or
            contacts (“Client Content”). With respect to Client Content, our client is the
            controller and INNtelligent acts only as a processor or service provider, processing
            such information on the client’s behalf and in accordance with the Terms of Service and
            the client’s instructions. If you are an individual whose personal information appears
            in Client Content, please direct your privacy requests to the business client that
            uploaded your information, and we will support that client in responding.
          </p>{" "}
          <h2>2. Information We Collect</h2> <p>We collect information in the following ways:</p>{" "}
          <h3>2.1 Information You Provide Directly</h3>{" "}
          <p>
            When you register for an account, purchase a subscription, or contact us, we may
            collect:
          </p>{" "}
          <ul>
            {" "}
            <li>Full name and job title</li> <li>Business name, address, and contact details</li>{" "}
            <li>Email address and phone number</li>{" "}
            <li>Login credentials (username and password, stored in hashed form)</li>{" "}
            <li>
              Payment and billing information (processed by our PCI-compliant payment processors; we
              do not store full card numbers)
            </li>{" "}
            <li>
              Content and data you upload, enter, or store within the Service (“Client Content”)
            </li>{" "}
            <li>Communications you send to us, including support requests and feedback</li>{" "}
          </ul>{" "}
          <h3>2.2 Information Collected Automatically</h3>{" "}
          <p>
            When you visit our Site or use the Service, we automatically collect certain technical
            information, including:
          </p>{" "}
          <ul>
            {" "}
            <li>IP address and approximate geographic location</li>{" "}
            <li>Browser type, version, and operating system</li>{" "}
            <li>Device identifiers and hardware model</li>{" "}
            <li>Pages visited, features used, and actions taken within the Service</li>{" "}
            <li>Date, time, and duration of visits and sessions</li>{" "}
            <li>Referring URLs and search terms used to find our Site</li>{" "}
            <li>Error logs and performance data</li>{" "}
          </ul>{" "}
          <p>
            We use cookies, web beacons, pixel tags, and similar tracking technologies to collect
            this information.
          </p>{" "}
          <h3>2.3 Information from Third Parties</h3>{" "}
          <p>We may receive information about you from third parties, including:</p>{" "}
          <ul>
            {" "}
            <li>Payment processors</li> <li>Identity verification and fraud prevention services</li>{" "}
            <li>Marketing partners and lead generation sources</li>{" "}
            <li>Publicly available sources, such as business directories</li>{" "}
          </ul>{" "}
          <h3>2.4 Information We Do Not Collect</h3>{" "}
          <p>
            We do not request or intentionally collect sensitive personal information such as Social
            Security numbers, government-issued identification numbers, financial account numbers,
            health or medical information, or biometric data through our Service.
          </p>{" "}
          <p>
            If you believe any such information has been inadvertently submitted, please contact us
            immediately at{" "}
            <a href="mailto:contact@inntelligentcrm.com">contact@inntelligentcrm.com</a>.
          </p>{" "}
          <p>
            Clients are responsible for ensuring they do not upload or store Social Security
            numbers, payment card numbers, or other prohibited or sensitive information in the
            Service, consistent with the Terms of Service. INNtelligent does not control, and is not
            responsible for, the categories of information that clients choose to include in Client
            Content.
          </p>{" "}
          <h2>3. How We Use Your Information</h2>{" "}
          <p>We use the information we collect for the following purposes:</p>{" "}
          <h3>3.1 Providing and Operating the Service</h3>{" "}
          <ul>
            {" "}
            <li>Creating and managing your account</li> <li>Processing transactions and billing</li>{" "}
            <li>Delivering the features and functionality of the Service</li>{" "}
            <li>Providing customer support and responding to inquiries</li>{" "}
            <li>Sending transactional communications</li>{" "}
          </ul>{" "}
          <h3>3.2 Improving and Developing the Service</h3>{" "}
          <ul>
            {" "}
            <li>Analyzing usage patterns and performance</li>{" "}
            <li>Diagnosing technical issues and bugs</li>{" "}
            <li>Developing new features and enhancements</li>{" "}
            <li>Conducting internal research and analytics</li>{" "}
          </ul>{" "}
          <h3>3.3 Marketing and Communications</h3>{" "}
          <ul>
            {" "}
            <li>Sending promotional emails and newsletters</li>{" "}
            <li>Informing you of new features, offers, and events</li>{" "}
            <li>Personalizing content and recommendations</li>{" "}
          </ul>{" "}
          <p>
            You may opt out of marketing communications at any time by clicking the unsubscribe link
            in any email or by contacting us at{" "}
            <a href="mailto:contact@inntelligentcrm.com">contact@inntelligentcrm.com</a>.
          </p>{" "}
          <h3>3.4 Legal and Compliance Purposes</h3>{" "}
          <ul>
            {" "}
            <li>Complying with applicable laws and regulations</li>{" "}
            <li>Enforcing our Terms of Service and agreements</li>{" "}
            <li>Detecting and preventing fraud and security incidents</li>{" "}
            <li>Responding to lawful requests from authorities</li>{" "}
            <li>Protecting the rights and safety of users and the public</li>{" "}
          </ul>{" "}
          <h2>4. Legal Bases for Processing</h2>{" "}
          <p>We process personal information on the following legal bases, as applicable:</p>{" "}
          <ul>
            {" "}
            <li>
              <strong>Contractual Necessity:</strong> Processing required to perform our obligations
              under the Terms of Service.
            </li>{" "}
            <li>
              <strong>Legitimate Interests:</strong> Processing necessary for improving the Service,
              preventing fraud, and ensuring security.
            </li>{" "}
            <li>
              <strong>Legal Obligation:</strong> Processing required to comply with laws.
            </li>{" "}
            <li>
              <strong>Consent:</strong> Where processing relies on your consent.
            </li>{" "}
          </ul>{" "}
          <h2>5. How We Share Your Information</h2>{" "}
          <p>
            We do not sell or share personal information as those terms are defined under applicable
            privacy laws, unless described in this Privacy Policy and unless we provide any legally
            required notice and opt-out rights.
          </p>{" "}
          <h3>5.1 Service Providers and Vendors</h3>{" "}
          <ul>
            {" "}
            <li>Cloud hosting and infrastructure providers</li>{" "}
            <li>Payment processors and billing platforms</li>{" "}
            <li>Email delivery and communication services</li>{" "}
            <li>Analytics and monitoring tools</li> <li>Customer support platforms</li>{" "}
          </ul>{" "}
          <p>
            We disclose personal information to these service providers and vendors only as
            necessary for them to provide services to us or on our behalf. These service providers
            and vendors are bound by written agreements requiring them to protect personal
            information and to use it only to provide services to us, and not for their own
            independent purposes.
          </p>{" "}
          <h3>5.2 Business Transfers</h3>{" "}
          <p>
            If INNtelligent is involved in a merger, acquisition, asset sale, financing, or other
            corporate transaction, your personal information may be transferred as part of that
            transaction.
          </p>{" "}
          <h3>5.3 Legal Requirements and Protection</h3>{" "}
          <ul>
            {" "}
            <li>Comply with legal obligations and government requests</li>{" "}
            <li>Enforce our agreements</li> <li>Protect rights, property, and safety</li>{" "}
            <li>Prevent fraud, security, and technical issues</li>{" "}
          </ul>{" "}
          <h3>5.4 With Your Consent</h3>{" "}
          <p>
            We may share your information with third parties when you have given explicit consent.
          </p>{" "}
          <h3>5.5 Aggregate and De-Identified Data</h3>{" "}
          <p>
            We may share anonymized or de-identified data for research, analytics, benchmarking, or
            marketing purposes. We maintain de-identified data in de-identified form, do not attempt
            to re-identify it except as permitted by law to test the effectiveness of our
            de-identification measures, and contractually require recipients of de-identified data
            not to attempt to re-identify it.
          </p>{" "}
          <h2>6. Data Retention</h2>{" "}
          <ul>
            {" "}
            <li>Account data retained while account remains active</li>{" "}
            <li>Client Content retained during account activity</li>{" "}
            <li>Billing records retained for seven (7) years</li>{" "}
            <li>
              Marketing preferences retained until you opt out or for as long as necessary for the
              purposes described in this Policy
            </li>{" "}
            <li>Analytics data may be retained in de-identified form</li>{" "}
          </ul>{" "}
          <p>
            We retain personal information only for as long as necessary to fulfill the purposes
            described in this Policy, to comply with our legal obligations, to resolve disputes, and
            to enforce our agreements, after which we delete or de-identify it. Client Content is
            retained and deleted in accordance with the Terms of Service and the applicable client’s
            instructions.
          </p>{" "}
          <h2>7. Data Security</h2>{" "}
          <p>
            INNtelligent maintains commercially reasonable administrative, physical, and technical
            safeguards to protect personal information.
          </p>{" "}
          <ul>
            {" "}
            <li>Encryption of data in transit using TLS</li>{" "}
            <li>Encryption of sensitive data at rest</li> <li>Role-based access controls</li>{" "}
            <li>Regular security assessments</li> <li>Incident response procedures</li>{" "}
            <li>Employee training on privacy and security</li>{" "}
          </ul>{" "}
          <p>
            In the event of a security incident affecting personal information, we will provide
            notices to affected individuals, business clients, regulators, or other parties as and
            to the extent required by applicable law. However, no method of transmission or storage
            is completely secure, and we cannot guarantee absolute security. You are responsible for
            safeguarding your account credentials and for notifying us promptly of any suspected
            unauthorized access to your account.
          </p>{" "}
          <h2>8. Cookies and Tracking Technologies</h2>{" "}
          <p>
            We use cookies and similar technologies to operate and improve our Site and Service.
          </p>{" "}
          <h3>8.1 Types of Cookies We Use</h3>{" "}
          <ul>
            {" "}
            <li>Strictly Necessary Cookies</li> <li>Performance and Analytics Cookies</li>{" "}
            <li>Functional Cookies</li> <li>Marketing Cookies</li>{" "}
          </ul>{" "}
          <h3>8.2 Managing Cookies</h3>{" "}
          <p>
            You may control cookies through your browser settings. Disabling cookies may affect the
            functionality of our Site or Service.
          </p>{" "}
          <h2>9. Third-Party Websites and Services</h2>{" "}
          <p>
            The Service may contain links to third-party websites or services not operated by
            INNtelligent.
          </p>{" "}
          <p>
            We encourage you to review the privacy policies of any third-party services you access.
          </p>{" "}
          <h2>10. Children’s Privacy</h2>{" "}
          <p>The Service is not directed to individuals under the age of 18.</p>{" "}
          <p>We do not knowingly collect personal information from minors.</p>{" "}
          <h2>11. Your Privacy Rights</h2> <h3>11.1 Rights Available to All Users</h3>{" "}
          <ul>
            {" "}
            <li>Access your personal information</li>{" "}
            <li>Correct inaccurate personal information</li>{" "}
            <li>Request deletion of your personal information</li> <li>Request data portability</li>{" "}
            <li>Opt out of marketing communications</li>{" "}
          </ul>{" "}
          <h3>11.2 Texas Data Privacy Rights</h3>{" "}
          <p>
            Texas residents may have additional rights under the Texas Data Privacy and Security Act
            (TDPSA). These may include the rights to confirm whether we process your personal
            information and to access it, to correct inaccuracies, to delete it, to obtain a
            portable copy, and to opt out of targeted advertising, the sale of personal information,
            and certain profiling.
          </p>{" "}
          <p>
            If we decline to act on your request, you may appeal our decision by contacting us at{" "}
            <a href="mailto:contact@inntelligentcrm.com">contact@inntelligentcrm.com</a> and stating
            that you are appealing our decision. If your appeal is denied, you may contact the Texas
            Attorney General.
          </p>{" "}
          <p>
            If your personal information was submitted to the Service by one of our business clients
            as Client Content, please direct your request to that client. We will assist the client
            in responding to your request as required by applicable law and our agreements with that
            client.
          </p>{" "}
          <h3>11.3 California Residents</h3>{" "}
          <p>
            California residents may have additional rights under the California Consumer Privacy
            Act (CCPA) and the California Privacy Rights Act (CPRA). These may include the right to
            know what personal information we collect, use, disclose, sell, or share; the right to
            access personal information; the right to correct inaccurate personal information; the
            right to request deletion of personal information; the right to opt out of the sale or
            sharing of personal information; and the right to limit the use and disclosure of
            sensitive personal information where required by applicable law.
          </p>{" "}
          <p>
            We will not discriminate against you for exercising your privacy rights. You may use an
            authorized agent to submit a request on your behalf. We may require verification of the
            agent’s authority and your identity before processing the request.
          </p>{" "}
          <h3>11.4 How to Exercise Your Rights</h3>{" "}
          <p>
            To exercise your rights, please contact us at{" "}
            <a href="mailto:contact@inntelligentcrm.com">contact@inntelligentcrm.com</a>. We will
            respond to verifiable requests within the time required by applicable law and may extend
            that period where permitted. We may need to verify your identity before fulfilling your
            request and may decline requests as permitted by law.
          </p>{" "}
          <h2>12. Interstate and International Data Transfers</h2>{" "}
          <p>
            INNtelligent is headquartered in Texas, and your information may be processed and stored
            in the United States.
          </p>{" "}
          <p>
            If you access the Service from outside the United States, you understand that your
            information will be transferred to and processed in the United States, where data
            protection laws may differ from those in your jurisdiction, and you consent to that
            transfer and processing.
          </p>{" "}
          <h2>13. Changes to This Privacy Policy</h2>{" "}
          <p>
            We may update this Privacy Policy from time to time to reflect changes in our practices
            or applicable law.
          </p>{" "}
          <ul>
            {" "}
            <li>Update the “Date of Last Revision”</li>{" "}
            <li>Post the revised Privacy Policy on our Site</li>{" "}
            <li>Notify users through email or Service notices</li>{" "}
          </ul>{" "}
          <h2>14. Contact Us</h2>{" "}
          <p>
            If you have any questions or concerns regarding this Privacy Policy, please contact us
            at:
          </p>{" "}
          <p>
            {" "}
            <strong>INNtelligent CRM, LLC</strong>
            <br /> Attn: Privacy
            <br /> <a href="mailto:contact@inntelligentcrm.com">contact@inntelligentcrm.com</a>
            <br /> <Link href="/">https://inntelligentcrm.com</Link>{" "}
          </p>{" "}
        </div>
      </div>
    </InnerPage>
  );
}
