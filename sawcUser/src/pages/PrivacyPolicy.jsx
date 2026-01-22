import React from "react";
import { Box, Typography,Link } from "@mui/material";

export default function PrivacyPolicy() {
  return (
    <Box sx={{ px: 3, py: 4 }}>
      <Typography variant="h3" gutterBottom>
        Privacy Policy
      </Typography>

      <Typography sx={{ mb: 3 }}>
        Last updated: December 02, 2025
      </Typography>

      <Typography paragraph>
        This Privacy Policy describes Our policies and procedures on the
        collection, use and disclosure of Your information when You use the
        Service and tells You about Your privacy rights and how the law protects
        You.
      </Typography>

      <Typography paragraph>
        We use Your Personal data to provide and improve the Service. By using the
        Service, You agree to the collection and use of information in accordance
        with this Privacy Policy. This Privacy Policy has been created with the
        help of the Privacy Policy Generator.
      </Typography>

      {/* Interpretation and Definitions */}
      <Typography variant="h5" gutterBottom>
        Interpretation and Definitions
      </Typography>

      <Typography variant="h6" gutterBottom>
        Interpretation
      </Typography>

      <Typography paragraph>
        The words whose initial letters are capitalized have meanings defined
        under the following conditions. The following definitions shall have the
        same meaning regardless of whether they appear in singular or in plural.
      </Typography>

      <Typography variant="h6" gutterBottom>
        Definitions
      </Typography>

      <Typography paragraph>
        For the purposes of this Privacy Policy:
      </Typography>

      {[
        ["Account", "a unique account created for You to access our Service or parts of our Service."],
        ["Affiliate", "an entity that controls, is controlled by, or is under common control with a party."],
        ["Company", "Selfless Animal Welfare Community, Sada Shiv Nagar bahodapur Gwalior."],
        ["Cookies", "small files placed on Your device containing browsing details."],
        ["Country", "Madhya Pradesh, India."],
        ["Device", "any device that can access the Service."],
        ["Personal Data", "information relating to an identified or identifiable individual."],
        ["Service", "the Website."],
        ["Service Provider", "any person who processes data on behalf of the Company."],
        ["Usage Data", "data collected automatically from Service usage."],
        ["Website", "sawc.in, accessible from https://www.sawc.in/"],
        ["You", "the individual or entity accessing the Service."]
      ].map(([title, desc]) => (
        <Typography paragraph key={title}>
          <strong>{title}</strong> means {desc}
        </Typography>
      ))}

      {/* Data Collection */}
      <Typography variant="h5" gutterBottom>
        Collecting and Using Your Personal Data
      </Typography>

      <Typography variant="h6" gutterBottom>
        Types of Data Collected
      </Typography>

      <Typography variant="h6" gutterBottom>
        Personal Data
      </Typography>

      <Typography paragraph>
        While using Our Service, We may ask You to provide Us with certain
        personally identifiable information including:
      </Typography>

      <ul>
        <li>Email address</li>
        <li>First name and last name</li>
        <li>Phone number</li>
        <li>Address, State, Province, ZIP/Postal code, City</li>
        <li>Usage Data</li>
      </ul>

      <Typography variant="h6" gutterBottom>
        Usage Data
      </Typography>

      <Typography paragraph>
        Usage Data is collected automatically when using the Service and may
        include IP address, browser type, pages visited, time and date of visit,
        time spent, device identifiers and diagnostic data.
      </Typography>

      {/* Cookies */}
      <Typography variant="h5" gutterBottom>
        Tracking Technologies and Cookies
      </Typography>

      <Typography paragraph>
        We use Cookies and similar tracking technologies to track activity on Our
        Service and store certain information.
      </Typography>

      <ul>
        <li>
          <strong>Cookies or Browser Cookies</strong> – small files placed on Your
          device.
        </li>
        <li>
          <strong>Web Beacons</strong> – electronic files used for analytics and
          system integrity.
        </li>
      </ul>

      <Typography paragraph>
        Cookies can be Persistent or Session Cookies. We use both for essential,
        acceptance, and functionality purposes.
      </Typography>

      {/* Use of Data */}
      <Typography variant="h5" gutterBottom>
        Use of Your Personal Data
      </Typography>

      <ul>
        <li>To provide and maintain our Service</li>
        <li>To manage Your Account</li>
        <li>To perform contractual obligations</li>
        <li>To contact You regarding updates or services</li>
        <li>To provide news and promotional information</li>
        <li>To manage requests and business transfers</li>
        <li>For analysis, improvements, and security</li>
      </ul>

      {/* Retention */}
      <Typography variant="h5" gutterBottom>
        Retention of Your Personal Data
      </Typography>

      <Typography paragraph>
        The Company will retain Personal Data only as long as necessary to comply
        with legal obligations, resolve disputes, and enforce policies.
      </Typography>

      {/* Transfer */}
      <Typography variant="h5" gutterBottom>
        Transfer of Your Personal Data
      </Typography>

      <Typography paragraph>
        Your information may be transferred to computers outside Your
        jurisdiction. By using the Service, You consent to this transfer.
      </Typography>

      {/* Delete */}
      <Typography variant="h5" gutterBottom>
        Delete Your Personal Data
      </Typography>

      <Typography paragraph>
        You have the right to delete or request deletion of Your Personal Data
        through account settings or by contacting Us.
      </Typography>

      {/* Disclosure */}
      <Typography variant="h5" gutterBottom>
        Disclosure of Your Personal Data
      </Typography>

      <Typography variant="h6">Business Transactions</Typography>
      <Typography paragraph>
        Personal Data may be transferred during mergers or acquisitions.
      </Typography>

      <Typography variant="h6">Law enforcement</Typography>
      <Typography paragraph>
        Data may be disclosed if required by law.
      </Typography>

      {/* Security */}
      <Typography variant="h5" gutterBottom>
        Security of Your Personal Data
      </Typography>

      <Typography paragraph>
        While We strive to protect Your Personal Data, no transmission method is
        100% secure.
      </Typography>

      {/* Children */}
      <Typography variant="h5" gutterBottom>
        Children&apos;s Privacy
      </Typography>

      <Typography paragraph>
        Our Service does not address anyone under the age of 13.
      </Typography>

      {/* Links */}
      <Typography variant="h5" gutterBottom>
        Links to Other Websites
      </Typography>

      <Typography paragraph>
        We are not responsible for third-party websites or their privacy
        practices.
      </Typography>

      {/* Changes */}
      <Typography variant="h5" gutterBottom>
        Changes to this Privacy Policy
      </Typography>

      <Typography paragraph>
        We may update this Privacy Policy and will notify You of changes.
      </Typography>

      {/* Contact */}
      <Link variant="h5" gutterBottom>
        Contact Us
      </Link>

      <Typography paragraph>
        If you have questions, contact us:
      </Typography>

      <ul>
       <li> <Link href="mailto:info@sawc.in" sx={{color:"black"}}>Email: info@sawc.in</Link></li>
        <li>Website: <Link href="/contact"  sx={{color:"black"}}>Contact Us</Link> </li>
        <li>Phone: 07222979886</li>
      </ul>
    </Box>
  );
}
