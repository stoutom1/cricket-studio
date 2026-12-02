import Link from "next/link";
import { absoluteCric4AllUrl } from "@/lib/seo";

export const metadata = {
  title: "Terms and Conditions | Cric4All",
  alternates: { canonical: absoluteCric4AllUrl("/terms") },
  description:
    "Terms and conditions for Cric4All, including the Cric4All SMS notification program.",
};

export default function TermsPage() {
  return (
    <main className="legal-page">
      <article className="legal-card">
        <header className="legal-header">
          <p className="legal-eyebrow">
            Cric4All Legal
          </p>

          <h1>Terms and Conditions</h1>

          <p className="legal-effective-date">
            Effective date: July 30, 2026
          </p>
        </header>

        <section>
          <h2>1. Acceptance of these terms</h2>

          <p>
            These Terms and Conditions govern your
            access to and use of the Cric4All website,
            mobile application, cricket scoring tools,
            league-management services, and related
            notification services.
          </p>

          <p>
            By accessing or using Cric4All, you agree
            to these Terms and Conditions and the
            Cric4All Privacy Policy. If you do not
            agree, you must not use the service.
          </p>
        </section>

        <section>
          <h2>2. About Cric4All</h2>

          <p>
            Cric4All provides cricket league,
            tournament, team, player, scheduling,
            scoring, statistics, communication, and
            notification services.
          </p>

          <p>
            Features may include match reminders,
            schedule updates, kit reminders, league
            announcements, score notifications,
            account notices, email notifications,
            push notifications, SMS notifications,
            and WhatsApp notifications.
          </p>
        </section>

        <section>
          <h2>3. Account responsibilities</h2>

          <p>
            You are responsible for providing accurate
            information, maintaining the security of
            your account credentials, and promptly
            notifying Cric4All of suspected
            unauthorized account access.
          </p>

          <p>
            You may not use Cric4All to violate any
            law, impersonate another person, interfere
            with the operation of the service, or send
            unauthorized or abusive communications.
          </p>
        </section>

        <section id="sms-terms">
          <h2>
            4. Cric4All SMS notification program
          </h2>

          <p>
            The Cric4All SMS notification program is
            an optional messaging program for users
            who expressly choose to receive text
            messages from Cric4All.
          </p>

          <p>
            SMS messages may include:
          </p>

          <ul>
            <li>Match reminders</li>
            <li>Match schedule updates</li>
            <li>Kit assignment reminders</li>
            <li>Weather or cancellation notices</li>
            <li>League announcements</li>
            <li>Account and security notifications</li>
            <li>Other Cric4All service notifications</li>
          </ul>

          <p>
            Message frequency varies depending on your
            account settings, league activity, match
            schedule, and the notifications you have
            enabled.
          </p>

          <p>
            Message and data rates may apply.
          </p>

          <p>
            Consent to receive SMS messages is not a
            condition of creating a Cric4All account,
            using Cric4All, or purchasing any product
            or service.
          </p>

          <p>
            Cric4All will only send recurring SMS
            notifications when the mobile-number owner
            has provided direct and affirmative
            consent for the Cric4All SMS notification
            program.
          </p>
        </section>

        <section>
          <h2>5. SMS opt-out instructions</h2>

          <p>
            <strong>
              To stop receiving Cric4All SMS messages,
              reply STOP.
            </strong>
          </p>

          <p>
            After you reply STOP, Cric4All or its
            messaging provider may send one final
            confirmation message. You will not receive
            additional program messages unless you
            subsequently opt in again.
          </p>
        </section>

        <section>
          <h2>6. SMS help instructions</h2>

          <p>
            <strong>
              For assistance with Cric4All SMS
              messages, reply HELP.
            </strong>
          </p>

          <p>
            You may also contact Cric4All at:
          </p>

          <p>
            <a href="mailto:surprisecricket11@gmail.com">
              surprisecricket11@gmail.com
            </a>
          </p>
        </section>

        <section>
          <h2>7. Mobile information and consent</h2>

          <p>
            Cric4All does not sell, rent, or share
            mobile phone numbers, SMS opt-in data, or
            SMS consent records with third parties or
            affiliates for their own marketing or
            promotional purposes.
          </p>

          <p>
            Cric4All may provide limited information
            to service providers that help operate the
            Cric4All service, such as telecommunications
            and messaging providers. Such providers
            may use the information only to perform
            services for Cric4All and not for their
            own marketing or promotional purposes.
          </p>

          <p>
            SMS consent is specific to Cric4All and is
            not transferred to another business or
            campaign.
          </p>
        </section>

        <section>
          <h2>8. Carrier disclaimer</h2>

          <p>
            Carriers are not liable for delayed or
            undelivered messages.
          </p>

          <p>
            Delivery of SMS messages may depend on
            your wireless carrier, device availability,
            network conditions, and other factors
            outside Cric4All&apos;s control.
          </p>
        </section>

        <section>
          <h2>9. WhatsApp notifications</h2>

          <p>
            Users who separately enable WhatsApp
            notifications may receive approved
            WhatsApp Business messages related to
            matches, kit assignments, league activity,
            or account services.
          </p>

          <p>
            WhatsApp participation is optional and may
            be disabled through available account
            settings or other provided opt-out
            mechanisms.
          </p>
        </section>

        <section>
          <h2>10. Email and push notifications</h2>

          <p>
            Cric4All may send operational email and
            push notifications, including welcome
            messages, password-reset messages, account
            alerts, league invitations, match updates,
            and service notices.
          </p>
        </section>

        <section>
          <h2>11. Privacy</h2>

          <p>
            Cric4All&apos;s collection and use of
            personal information is described in the
            Cric4All Privacy Policy:
          </p>

          <p>
            <Link href="/privacy">
              https://cric4all.app/privacy
            </Link>
          </p>
        </section>

        <section>
          <h2>12. Availability of the service</h2>

          <p>
            Cric4All is provided on an
            &quot;as is&quot; and
            &quot;as available&quot; basis. We do not
            guarantee that every feature will always
            be available, uninterrupted, or error-free.
          </p>
        </section>

        <section>
          <h2>13. Limitation of liability</h2>

          <p>
            To the maximum extent permitted by
            applicable law, Cric4All will not be
            liable for indirect, incidental, special,
            consequential, or punitive damages arising
            from the use of or inability to use the
            service.
          </p>
        </section>

        <section>
          <h2>14. Changes to these terms</h2>

          <p>
            Cric4All may update these Terms and
            Conditions from time to time. The updated
            version will be posted on this page with a
            revised effective date.
          </p>
        </section>

        <section>
          <h2>15. Contact</h2>

          <p>
            Cric4All
          </p>

          <p>
            Website:{" "}
            <a href="https://cric4all.app">
              https://cric4all.app
            </a>
          </p>

          <p>
            Email:{" "}
            <a href="mailto:surprisecricket11@gmail.com">
              surprisecricket11@gmail.com
            </a>
          </p>
        </section>
      </article>
    </main>
  );
}