import type { Service } from './services';

const S = (s: Service) => s;

// English translation of services.hu.ts – flagged for native review in TODO.md
export const servicesEn: Service[] = [
  S({
    id: 'api',
    slug: 'api-security-testing',
    title: 'API security testing',
    lead: 'Uncovering vulnerabilities at the key connection points of corporate systems – full assessment of REST and SOAP APIs.',
    intro: [
      'APIs are the backbone of modern application and service architectures, which makes their security critical. Our service uncovers vulnerabilities in your application programming interfaces (APIs) whose exploitation could lead to unauthorised access, data loss or system-wide compromise.',
      'During the assessment we pay particular attention to authentication flows, authorisation, data handling, encryption and the protection of communication channels.',
    ],
    sections: [
      {
        title: 'Main areas of testing',
        items: [
          'Security review of RESTful and SOAP APIs.',
          'Assessment of risks related to JSON and XML data formats.',
          'Analysis of authentication and authorisation mechanisms (e.g. OAuth, JWT, API keys).',
          'Review of data handling logic, input validation and encryption.',
          'Assessment of the configuration and protection of TLS and other communication channels.',
          'Detailed technical report with actionable remediation advice.',
        ],
      },
      {
        title: 'What you get',
        items: [
          'A comprehensive picture of the real risks of your APIs.',
          'Manual and automated testing based on the OWASP API Security Top 10.',
          'A report that is clear at both technical and management level.',
          'Concrete recommendations for a more secure API implementation and integration.',
        ],
      },
      {
        title: 'Who is it for?',
        items: [
          'Developers and integrators who design or operate APIs.',
          'DevSecOps and QA teams who want to build security controls into the development process.',
          'Companies that provide services through customer, partner or public APIs.',
          'Organisations where sensitive business or personal data is exchanged via APIs.',
        ],
      },
    ],
    cta: 'Request a quote for API security testing',
    seoTitle: 'API security testing – REST and SOAP API assessment',
    seoDescription:
      'API security testing based on the OWASP API Security Top 10: assessment of REST and SOAP APIs, authentication, authorisation and encryption. Request a quote from Gammaorg.',
  }),
  S({
    id: 'source-code',
    slug: 'source-code-security-review',
    title: 'Source code security review (white-box)',
    lead: 'Identifying security weaknesses early in development – with a code-level review.',
    intro: [
      'Our white-box source code review uncovers the often hidden security flaws introduced during development in a structured way. We combine automated static analysis tools with manual expert review, using a range of pattern-matching techniques.',
      'This combined approach allows an in-depth, context-aware analysis of codebases written in many programming languages – so issues can be fixed in time, preventing future vulnerabilities and costly mistakes.',
    ],
    sections: [
      {
        title: 'Key features of the review',
        items: [
          'Static code analysis tools combined with a manual code audit.',
          'Pattern-matching techniques to detect typical security flaws.',
          'Support for many languages: C, C++, Java, C#, Python, JavaScript, PHP and more.',
          'Categorisation of vulnerabilities and classification by severity.',
          'A clear report with technical descriptions and concrete remediation advice.',
        ],
      },
      {
        title: 'What you get',
        items: [
          'An in-depth security review at codebase level.',
          'Timely identification of development mistakes.',
          'Remediation advice that can be built directly into your development cycle.',
          'Cost-effective prevention of future incidents.',
          'Documentation that is clear at both management and technical level.',
        ],
      },
      {
        title: 'Who is it for?',
        items: [
          'Development teams and software companies that want to ship secure code.',
          'CTOs and engineering leads who want to embed secure coding in their processes.',
          'QA and DevSecOps teams looking for automated security controls.',
          'Start-ups and product companies where security matters alongside fast delivery.',
          'Any organisation whose source code is a business-critical asset.',
        ],
      },
    ],
    cta: 'Request a quote for a source code security review',
    seoTitle: 'Source code security review (white-box) – code audit',
    seoDescription:
      'White-box source code review with static analysis tools and a manual code audit: C, C++, Java, C#, Python, JavaScript, PHP. Find security flaws before release.',
  }),
  S({
    id: 'network',
    slug: 'network-security-assessment',
    title: 'Network security assessment',
    lead: 'Assessing the full defensive capability of your corporate network – against internal and external threats.',
    intro: [
      'Network infrastructure is the backbone of an organisation – its stability and security are a core business interest. A network security assessment reveals the weak points of your corporate network and insufficiently protected surfaces, and gives an accurate picture of your current defensive capabilities.',
      'We analyse network devices, firewalls, VPN settings, traffic rules and segmentation logic – from both a technical and a business perspective.',
    ],
    sections: [
      {
        title: 'Main areas of the assessment',
        items: [
          'Identifying outdated or inadequate configurations and unnecessarily open ports and services.',
          'Modelling port scanning, network sniffing and man-in-the-middle attack techniques.',
          'Security evaluation of switch, router, firewall and other network device settings.',
          'Review of VPN solutions, firewall rules and segmentation policies.',
          'Review of access control rules and permission structures.',
          'Detailed report with risk ratings and concrete remediation advice.',
        ],
      },
      {
        title: 'What you get',
        items: [
          'A comprehensive picture of the current security state of your network.',
          'Vulnerabilities prioritised by severity.',
          'A list of actionable measures to improve network protection.',
          'Documentation that is clear at both professional and management level.',
        ],
      },
      {
        title: 'Who is it for?',
        items: [
          'Medium and large enterprises running complex network infrastructure.',
          'IT leaders working on the strategic development of network defence.',
          'System administrators and network engineers who want practical feedback.',
          'Organisations that must meet compliance, audit or regulatory requirements.',
        ],
      },
    ],
    cta: 'Request a quote for a network security assessment',
    seoTitle: 'Network security assessment – network vulnerability assessment',
    seoDescription:
      'Network security assessment: evaluation of firewalls, VPNs, routers, open ports and segmentation, with risk ratings and concrete remediation advice.',
  }),
  S({
    id: 'segregation',
    slug: 'network-segregation-testing',
    title: 'Network segregation testing',
    lead: 'Testing the separation between segments – strengthening zone boundaries to protect your corporate network.',
    intro: [
      'Network segregation is a fundamental security principle in corporate environments: it minimises the attack surface and prevents a breach from spreading across the entire network. Our test verifies whether your network segments – such as office, development, guest or production zones – are truly isolated from each other in practice.',
      'We examine VLAN settings, firewall rules, traffic control logic and permission mechanisms in detail.',
    ],
    sections: [
      {
        title: 'Main areas of the assessment',
        items: [
          'Evaluation of logical and physical segregation between VLANs and subnets.',
          'Review of firewall rules, ACLs and segmentation rule sets.',
          'Practical testing of communication between security zones.',
          'Discovery of unauthorised crossing paths and access loopholes.',
          'Detailed report with risk analysis and concrete remediation advice.',
        ],
      },
      {
        title: 'What you get',
        items: [
          'An objective evaluation of whether your network segmentation meets security and regulatory expectations.',
          'Support in building a segregation model that works in practice.',
          'Actionable advice for fine-tuning rule sets and permission logic.',
          'Documentation that can also be used for audit and compliance purposes.',
        ],
      },
      {
        title: 'Who is it for?',
        items: [
          'IT and network security leaders who want to strengthen the boundaries between zones.',
          'Companies running critical systems where full segregation is required (e.g. industrial, financial, healthcare environments).',
          'System engineers and network operators looking for practical feedback on their configurations.',
          'Organisations where network segmentation is part of the IT security strategy.',
        ],
      },
    ],
    cta: 'Request a quote for network segregation testing',
    seoTitle: 'Network segregation testing – VLANs and firewall rules',
    seoDescription:
      'We verify whether your network segments – office, development, guest and production zones – are really isolated from each other in practice.',
  }),
  S({
    id: 'infrastructure',
    slug: 'infrastructure-security-assessment',
    title: 'Infrastructure security assessment',
    lead: 'An in-depth infrastructure audit from an external perspective, focusing on servers, networks and services.',
    intro: [
      'An infrastructure security assessment provides a complex security evaluation of your network and server-side environment. We typically test with a black-box approach, from the perspective of an external attacker, combining automated tools with manual analysis. This ensures the assessment is thorough and practically useful. Increase the security of your systems – we work with transparent results focused on real risks.',
    ],
    sections: [
      {
        title: 'This service is ideal for organisations that:',
        items: [
          'want to uncover their externally reachable, potentially vulnerable surfaces,',
          'want to make their network and server infrastructure more secure,',
          'or need to meet audit or compliance requirements.',
        ],
      },
      {
        title: 'Main areas of the assessment',
        items: [
          'Assessing the exposure of open network ports and services.',
          'Reviewing server configurations, firewalls and permission settings.',
          'Identifying known vulnerabilities of operating systems and services.',
          'Mapping outdated, unsupported components.',
          'Analysing access control mechanisms and permission levels.',
          'Detailed, easy-to-understand documentation of the gaps and recommended steps.',
        ],
      },
      {
        title: 'What you get',
        text: ['At the end of the assessment you receive a structured report, clear at both technical and management level, which:'],
        items: [
          'clearly presents the issues found and their risk levels,',
          'contains concrete, prioritised recommendations,',
          'lays the groundwork for the strategic planning of security improvements.',
        ],
      },
      {
        title: 'Who is it for?',
        items: [
          'IT leaders responsible for the network security of the organisation.',
          'System administrators and infrastructure managers.',
          'Compliance officers working towards regulatory compliance.',
          'Medium and large enterprises, service providers and hosting companies.',
          'Any organisation where the availability and security of IT infrastructure is business-critical.',
        ],
      },
    ],
    cta: 'Request a quote for an infrastructure security assessment',
    seoTitle: 'Infrastructure security assessment – server and network audit',
    seoDescription:
      'Black-box infrastructure security assessment from an external attacker’s perspective: open ports, server configurations, known vulnerabilities and outdated components.',
  }),
  S({
    id: 'iot',
    slug: 'iot-security-assessment',
    title: 'IoT security assessment',
    lead: 'A complete security evaluation of devices, networks and communication – protecting the entire IoT ecosystem.',
    intro: [
      'The complexity of IoT environments brings new kinds of security challenges.',
      'Our service uncovers vulnerabilities in IoT devices, networks and the related infrastructure, and helps our clients manage real risks and reduce attack surfaces. We evaluate every layer of the IoT system – including communication channels, authentication and encryption, as well as firmware-level security weaknesses.',
    ],
    sections: [
      {
        title: 'Main elements of the assessment',
        items: [
          'Review of the network configuration and privacy settings of IoT devices.',
          'Assessment of communication protocols (e.g. MQTT, CoAP, HTTP, BLE) and encryption.',
          'Testing of authentication mechanisms and access control.',
          'Analysis of firmware and debug interfaces, uncovering hidden or vulnerable components.',
          'Security review of remote access solutions and protocols (e.g. SSH, VPN, API).',
          'Detailed technical report with actionable, standards-based (e.g. NIST, ENISA) recommendations.',
        ],
      },
      {
        title: 'Result: a clear risk picture and targeted remediation options',
        text: ['After the assessment you receive a detailed report containing:'],
        items: [
          'a technical description of the security issues found,',
          'their potential exploitation paths,',
          'recommended protective measures that can be built into development and operations.',
        ],
      },
      {
        title: 'Who is it for?',
        items: [
          'IoT product developers and manufacturers who want to bring secure devices to market.',
          'Organisations operating smart infrastructure (e.g. smart homes, industrial IoT, healthcare systems).',
          'DevSecOps and IT security teams who want a complete picture of their IoT exposure.',
          'Companies where the online availability of physical devices and networks is critical.',
        ],
      },
      {
        title: 'Why does it matter?',
        text: [
          'The vulnerability of IoT systems is often underestimated, yet they can open a real gateway to the rest of your IT infrastructure. Our assessment helps identify and address these hidden risks before they become the target of a real attack.',
        ],
      },
    ],
    cta: 'Request a quote for an IoT security assessment',
    seoTitle: 'IoT security assessment – devices, firmware, protocols',
    seoDescription:
      'IoT security assessment: firmware and debug interfaces, MQTT, CoAP and BLE communication, authentication and remote access, with NIST and ENISA based recommendations.',
  }),
  S({
    id: 'consulting',
    slug: 'it-security-consulting',
    title: 'IT security consulting',
    lead: 'Strategic and operational support for improving information security, compliance and audit readiness.',
    intro: [
      'Our IT security consulting provides organisations with comprehensive, tailored support in reaching their information security goals. We support compliance with constantly changing regulatory, industry and business requirements – including NIS2, DORA and ISO/IEC 27001.',
    ],
    sections: [
      {
        title: 'Main consulting areas',
        items: [
          'Building or fine-tuning an information security strategy and governance.',
          'Integrating a risk-based approach into business and technology decision-making.',
          'Developing, introducing and training security policies and procedures.',
          'Designing, operating and auditing technical and organisational controls.',
          'Support for critical infrastructure and regulated environments.',
        ],
      },
      {
        title: 'DORA – Digital Operational Resilience Act',
        items: [
          'Preparing financial sector players to build digital operational resilience.',
          'Risk management framework, third-party exposure, TLPT (Threat-Led Penetration Testing) preparation.',
          'Support for operational security procedures, reporting and supervisory compliance.',
        ],
      },
      {
        title: 'ISO/IEC 27001 – Information security management system (ISMS)',
        items: [
          'Preparation for a new ISO/IEC 27001 certification or recertification.',
          'Help in designing and applying a risk assessment methodology.',
          'Implementation of policies and controls (Annex A controls).',
          'Internal audit support, gap assessment and definition of corrective actions.',
        ],
      },
      {
        title: 'What you get',
        items: [
          'An industry-specific set of recommendations matched to your maturity level.',
          'Documentation that is clear at both management and technical level.',
          'An actionable plan to improve information security.',
          'Preparation for audits, compliance checks and regulatory reviews.',
        ],
      },
      {
        title: 'Who is it for?',
        items: [
          'Medium and large enterprises where security and compliance are of strategic importance.',
          'Financial, energy, healthcare and public utility organisations.',
          'IT, compliance and risk management leaders.',
          'Companies subject to ISO 27001, NIS2, DORA or other regulations.',
        ],
      },
    ],
    cta: 'Request a quote for IT security consulting',
    seoTitle: 'IT security consulting – NIS2, DORA, ISO 27001',
    seoDescription:
      'IT and information security consulting: NIS2 compliance, DORA preparation, ISO/IEC 27001 consulting, security policies and audit preparation.',
  }),
  S({
    id: 'malware',
    slug: 'malware-analysis',
    title: 'Malware analysis',
    lead: 'In-depth analysis of the behaviour of unknown files and programs, so an infection does not stay hidden.',
    intro: [
      'Malware analysis gives a detailed picture of how a suspicious file or program works, what risks it carries and what impact it may have. We use static and dynamic techniques in a controlled environment to map the behaviour, communication and hidden functions of malicious code precisely.',
      'This analysis is especially important when a new, unknown or targeted attack is suspected, or when a quick decision is needed on further defence.',
    ],
    sections: [
      {
        title: 'Main elements of the analysis',
        items: [
          'Static analysis of suspicious binaries and scripts: structure, dependencies, obfuscation.',
          'Dynamic analysis in a sandbox with real-time behaviour monitoring.',
          'Examination of file and network operations, system calls and external connections.',
          'Persistence mechanisms, backdoors and traces of data theft.',
          'Mapping of IoCs (Indicators of Compromise), signatures and C2 communication.',
          'Detailed technical report with risk assessment and defensive recommendations.',
        ],
      },
      {
        title: 'What you get',
        items: [
          'A fast and accurate assessment of the nature of a potential infection.',
          'Deep technical insight into how the code works and what it affects.',
          'Help in deciding on response steps: isolation, removal, communication restrictions.',
          'Documentation that supports internal incident response and compliance processes.',
        ],
      },
      {
        title: 'Who is it for?',
        items: [
          'IT security teams, SOC and CERT units.',
          'System administrators who find unknown or suspicious files on the network.',
          'Companies that may be exposed to targeted attacks.',
          'Organisations where a fast and reliable incident response capability matters.',
        ],
      },
    ],
    cta: 'Request a quote for malware analysis',
    seoTitle: 'Malware analysis – static and dynamic analysis',
    seoDescription:
      'Malware analysis of suspicious files and programs in a sandbox: uncovering IoCs, C2 communication, persistence and backdoors, with defensive recommendations.',
  }),
  S({
    id: 'mobile',
    slug: 'mobile-application-security-testing',
    title: 'Mobile application security testing',
    lead: 'Comprehensive security testing of iOS, Android and Huawei apps – data protection, encryption and network security from one partner.',
    intro: [
      'Mobile applications play a key role in modern business, which is why their secure operation is so important. Our service uncovers vulnerabilities in apps running on iOS and Android, with special attention to data handling, encryption, authentication and network communication.',
      'The assessment covers not only the client side but also the app’s connection to the backend systems it uses, giving a complete picture of the real risks of your mobile application.',
    ],
    sections: [
      {
        title: 'Main areas of the assessment',
        items: [
          'Security evaluation of local data storage and privacy settings.',
          'Review of network communication channels (e.g. TLS, HTTPS) and encryption.',
          'Testing of login and authentication mechanisms.',
          'Assessment of the security risks of third-party libraries (SDKs).',
          'Uncovering vulnerabilities in the web and cloud backends used by the app.',
          'Detailed report of the weaknesses found, with practical, actionable remediation advice.',
          'Security review of Huawei Mobile Services (HMS) integrations, with special focus on alternative APIs and permission handling.',
        ],
      },
      {
        title: 'Who is it for?',
        items: [
          'Mobile development teams and app development companies.',
          'Product and IT security leaders who want to guarantee a secure user experience.',
          'DevSecOps and QA teams looking for a reliable security check before release.',
          'Companies where the mobile app plays a business-critical role (e.g. finance, healthcare, retail, logistics).',
        ],
      },
    ],
    cta: 'Request a quote for mobile application security testing',
    seoTitle: 'Mobile application security testing – iOS, Android, Huawei',
    seoDescription:
      'Security testing of iOS, Android and Huawei (HMS) apps: data storage, encryption, authentication, SDKs and backend systems.',
  }),
  S({
    id: 'workstation',
    slug: 'workstation-security-assessment',
    title: 'Workstation security assessment',
    lead: 'Assessing the security state of endpoints – so a workstation does not become an attacker’s entry point.',
    intro: [
      'Corporate workstations are often the first target of attacks. Our service uncovers the vulnerabilities, misconfigurations and configuration gaps that could be exploited in an attack launched from a compromised workstation.',
      'We pay special attention to privilege escalation paths, access control, and the adequacy of local security rules and endpoint protection.',
    ],
    sections: [
      {
        title: 'Main areas of the assessment',
        items: [
          'Identifying privilege escalation paths (local and system level).',
          'Security review of access control mechanisms and roles.',
          'Review of local security rules and policies (e.g. GPOs, antivirus settings).',
          'Assessment of restrictions on connectable devices (USB, network adapters).',
          'Mapping outdated, vulnerable software and misconfigurations.',
          'Detailed technical report weighted by business impact, with remediation advice.',
        ],
      },
      {
        title: 'What you get',
        items: [
          'An objective evaluation of the security state of your endpoints.',
          'Practical guidance on fixing issues and raising the level of protection.',
          'A full overview of workstation configuration, patching and access status.',
          'Documentation that also supports compliance or audit requirements.',
        ],
      },
      {
        title: 'Who is it for?',
        items: [
          'IT security and system operations teams.',
          'Medium and large enterprises managing hundreds or thousands of endpoints.',
          'Organisations handling sensitive data where endpoint protection compliance is expected.',
          'Companies that want to strengthen internal defences to prevent attacks from spreading.',
        ],
      },
    ],
    cta: 'Request a quote for a workstation security assessment',
    seoTitle: 'Workstation security assessment – endpoint protection',
    seoDescription:
      'Security assessment of workstations and endpoints: privilege escalation, GPOs, antivirus settings, USB restrictions and outdated software.',
  }),
  S({
    id: 'phishing',
    slug: 'phishing-and-social-engineering-testing',
    title: 'Phishing and social engineering testing',
    lead: 'Realistic simulations to assess human-factor risks – awareness building and prevention first-hand.',
    intro: [
      'Technical protection alone is not enough – attackers often target employees. Our phishing and social engineering testing provides an objective, controlled assessment of your organisation’s human line of defence: the security awareness of your staff.',
      'We simulate realistic attack scenarios aimed at manipulation and obtaining confidential data – via email, phone or fake websites.',
      'The test not only reveals gaps, it also lays the foundation for a more security-aware organisational culture.',
    ],
    sections: [
      {
        title: 'What the service includes',
        items: [
          'Simulation of email-based, phone and web social engineering attacks.',
          'Analysis of user reactions: clicks, data entry, lack of reporting.',
          'Attempts to obtain sensitive data and permissions.',
          'Identification of weak points and evaluation of the related risks.',
          'Detailed report of the results, with practical recommendations for raising awareness.',
        ],
      },
      {
        title: 'What we focus on',
        items: [
          'Measuring the security awareness level of users.',
          'Evaluating the effectiveness of current defence mechanisms.',
          'Reducing the risk of potential data loss and unauthorised access.',
        ],
      },
      {
        title: 'Who is it for?',
        items: [
          'HR and IT security leaders who want an objective view of employee preparedness.',
          'Medium and large enterprises handling critical data or customer communication.',
          'Education, healthcare, finance or public administration organisations.',
          'Companies where continuous improvement and auditing of the internal line of defence matters.',
        ],
      },
      {
        title: 'Why does it matter?',
        text: [
          'Attackers often target people as the weakest link. Social engineering testing helps you understand how your organisation would react to a real attack – and what can be done to prevent it.',
        ],
      },
    ],
    cta: 'Request a quote for phishing and social engineering testing',
    seoTitle: 'Phishing and social engineering testing – phishing simulation',
    seoDescription:
      'Phishing simulation and social engineering testing via email, phone and fake websites: measure the security awareness of your employees.',
  }),
  S({
    id: 'red-team',
    slug: 'red-teaming-dora-tlpt',
    title: 'Red Teaming – DORA / Threat-Led Penetration Testing (TLPT)',
    lead: 'Targeted testing that models real attack scenarios to evaluate your organisation’s full defensive capability.',
    intro: [
      'Red Teaming is a series of complex, coordinated operations that fully takes on the role of the attacker to test your organisation’s detection, response and incident handling capabilities. The test uses multiple attack vectors (network, applications, processes, human factors) and reveals how your defence chain really works – and where it fails.',
    ],
    sections: [
      {
        title: 'Key features of the service',
        items: [
          'Comprehensive, targeted penetration testing with an attacker’s mindset.',
          'Phishing campaigns and social engineering techniques.',
          'Controlled simulation of malware-like attacks while keeping the environment safe.',
          'Testing the defence chain: detection, response, incident handling and recovery.',
          'Testing methodology and documentation that meet DORA and TLPT requirements.',
          'Detailed report: technical descriptions, business impact analysis and prioritised remediation advice.',
        ],
      },
      {
        title: 'What you get',
        items: [
          'A practical assessment of your organisation’s exposure under near-real conditions.',
          'Measurements and observations of detection and response capabilities.',
          'A prioritised remediation plan covering technology, processes and people.',
          'Support in preparing compliance documentation (DORA/TLPT requirements).',
        ],
      },
      {
        title: 'Who is it for?',
        items: [
          'Financial institutions and service providers that must comply with DORA.',
          'IT and security leaders who want a realistic picture of their risks.',
          'Incident response teams and SOCs that want to test their response processes.',
          'Large enterprises and critical infrastructure operators where the defence ecosystem needs a live test.',
        ],
      },
      {
        title: 'Why Red Teaming?',
        text: [
          'Because only mapping real attack scenarios gives a reliable picture of how your defences work in a live situation. Red Teaming not only reveals technical gaps, it also gives concrete direction for improving processes and human responses – increasing your organisation’s resilience.',
        ],
      },
    ],
    cta: 'Request a quote for Red Teaming – DORA / TLPT',
    seoTitle: 'Red Teaming and DORA TLPT – Threat-Led Penetration Testing',
    seoDescription:
      'Red Teaming and DORA Threat-Led Penetration Testing (TLPT): real attack scenarios to measure your organisation’s detection, response and incident handling capability.',
  }),
  S({
    id: 'thick-client',
    slug: 'thick-client-application-security-testing',
    title: 'Thick client application security testing',
    lead: 'Analysing locally running applications from a technical and logical perspective – to strengthen client-side security.',
    intro: [
      'Thick client application security testing uncovers vulnerabilities in installed, locally running software. The assessment focuses on client-side behaviour, communication with the server, and data handling and authentication processes.',
      'We examine how the application works from both a technical and a logical perspective, to minimise the risk of unauthorised access, data leakage and manipulation.',
    ],
    sections: [
      {
        title: 'Main areas of the assessment',
        items: [
          'Identifying vulnerable or outdated components.',
          'Uncovering configuration errors and insecure defaults.',
          'Examining application security issues (e.g. input validation, error handling, logic flaws).',
          'Analysing encryption gaps and insecure communication channels.',
          'Evaluating authentication and authorisation mechanisms.',
          'Checking the security of access to client-side resources.',
          'Detailed report covering both technical and business aspects, with concrete remediation advice.',
        ],
      },
    ],
    cta: 'Request a quote for thick client application security testing',
    seoTitle: 'Thick client application security testing',
    seoDescription:
      'Security testing of installed, locally running (thick client) applications: client–server communication, encryption, authentication and logic flaws.',
  }),
  S({
    id: 'web-app',
    slug: 'web-application-security-testing',
    title: 'Web application security testing',
    lead: 'Web application security is no longer just a technical question – business, privacy and reputational risks are at stake too.',
    intro: [
      'Web application security is no longer just a technical question – business, privacy and reputational risks are at stake too. Our service uncovers and explains vulnerabilities and proposes practical solutions before they turn into real incidents.',
      'We follow the OWASP Testing Guide methodology, with a black-box, grey-box or white-box approach tailored to your project.',
    ],
    sections: [
      {
        title: 'What we check',
        items: [
          'Flaws in application logic, authorisation and input validation.',
          'The presence of outdated or vulnerable libraries, frameworks and third-party components.',
          'The security of authentication, session and state management.',
          'Infrastructure risks: server misconfigurations, open ports, version disclosure.',
          'The technical and business-level risk of the vulnerabilities found, based on CVSS.',
        ],
      },
      {
        title: 'What you get',
        items: [
          'A detailed, clear report: technical description, reproducible steps and remediation advice.',
          'A vulnerability list prioritised by business impact, with a management summary.',
          'Optional retesting to verify the effectiveness of the fixes.',
        ],
      },
      {
        title: 'Who is it for?',
        items: [
          'IT and information security leaders (CISO, CIO) who think strategically.',
          'CTOs and engineering leads who manage secure software development.',
          'Compliance and audit officers for whom regulatory compliance matters (e.g. ISO 27001, GDPR).',
          'Start-ups and software companies that want to secure their apps before going to market.',
          'Players in regulated industries (finance, healthcare, e-commerce) working with sensitive data.',
        ],
      },
      {
        title: 'Why work with us?',
        text: [
          'Because we don’t just find the vulnerabilities – we also help you interpret and prioritise their business risk. So you can make well-founded decisions about development, fixes and risk reduction.',
        ],
      },
    ],
    cta: 'Request a quote for web application security testing',
    seoTitle: 'Web application security testing – OWASP penetration testing',
    seoDescription:
      'Web application security testing following the OWASP Testing Guide, with black-, grey- or white-box approach, CVSS based risk rating and retesting.',
  }),
  S({
    id: 'wifi',
    slug: 'wifi-security-assessment',
    title: 'Wi-Fi network security assessment',
    lead: 'Security testing of wireless networks against modern attack scenarios – uncovering real risks, practical protection.',
    intro: [
      'A Wi-Fi network security assessment uncovers vulnerabilities in your wireless infrastructure and helps prevent unauthorised access, data loss and data leakage.',
      'We analyse the network’s configuration, encryption and authentication protocols, and the physical and logical protection of access points. In practical testing we model real attack scenarios.',
    ],
    sections: [
      {
        title: 'What we evaluate',
        items: [
          'Wireless network settings, SSID configurations and encryption protocols (e.g. WPA2/WPA3, PSK, EAP).',
          'Authentication methods (e.g. RADIUS, captive portal) and the protection of access points.',
          'The network’s practical resistance to man-in-the-middle (MITM) attacks, password cracking (brute force), and the deployment and detection of rogue access points.',
        ],
      },
      {
        title: 'What the result documentation contains',
        items: [
          'A detailed technical report of the vulnerabilities found.',
          'The possible outcomes of the attacks and their business risks.',
          'Actionable recommendations based on industry standards (e.g. NIST, OWASP).',
          'Recommended measures to strengthen network protection and keep data secure.',
        ],
      },
      {
        title: 'Who is it for?',
        items: [
          'IT leaders and system administrators responsible for wireless infrastructure security.',
          'Institutions and companies running guest or internal Wi-Fi networks.',
          'Education, healthcare, finance and manufacturing environments where Wi-Fi is critical.',
          'Any organisation where wireless network access is sensitive for business or privacy reasons.',
        ],
      },
      {
        title: 'Why does it matter?',
        text: [
          'The wireless network is often an attacker’s first target. An inadequately protected Wi-Fi connection can open a gateway to your entire IT system. Our goal is to uncover and fix this in time, without risk.',
        ],
      },
    ],
    cta: 'Request a quote for a Wi-Fi security assessment',
    seoTitle: 'Wi-Fi network security assessment – wireless penetration testing',
    seoDescription:
      'Wi-Fi security assessment: WPA2/WPA3, RADIUS, captive portal, MITM, brute force and rogue access point tests, with NIST and OWASP based recommendations.',
  }),
];
