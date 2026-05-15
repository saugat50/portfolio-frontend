import {
  FaShieldAlt,
  FaBug,
  FaServer,
  FaNetworkWired
} from "react-icons/fa"

const projects = [

  {
    title:
      "Semi-Autonomous SIEM–SOAR Framework",

    icon: FaShieldAlt,

    stack:[
      "Python",
      "Elasticsearch",
      "Kibana",
      "Isolation Forest",
      "Flask",
      "Shuffle SOAR",
      "Docker"
    ],

    description:
      "Developed a semi-autonomous SOC framework integrating machine learning-based anomaly detection, SIEM visualization, SOAR orchestration, and analyst feedback workflows using behavioral telemetry data.",

    features:[
      "Behavioral anomaly detection",
      "Analyst feedback retraining",
      "Centralized SIEM visualization",
      "SOAR automation workflows"
    ],

    github:"https://github.com/saugat50",
    demo:"#"
  },

  {
    title:
      "Enterprise SIEM & SOAR Integration",

    icon: FaServer,

    stack:[
      "Wazuh",
      "TheHive",
      "Shuffle SOAR",
      "Suricata",
      "VirusTotal API",
      "Ubuntu Linux"
    ],

    description:
      "Configured enterprise-grade SIEM and SOAR infrastructure for centralized log monitoring, intrusion detection, automated incident response, and threat intelligence enrichment.",

    features:[
      "Wazuh SIEM integration",
      "Suricata IDS monitoring",
      "VirusTotal enrichment",
      "Automated incident workflows"
    ],

    github:"https://github.com/saugat50",
    demo:"#"
  },

  {
    title:
      "SafeLine WAF Configuration & Deployment",

    icon: FaBug,

    stack:[
      "SafeLine WAF",
      "Linux",
      "SSL/TLS",
      "DNS",
      "OWASP Security"
    ],

    description:
      "Configured and deployed SafeLine Web Application Firewall in a virtualized lab environment with SSL certificates, DNS routing, custom deny rules, and OWASP Top 10 protections.",

    features:[
      "SQL Injection protection",
      "XSS attack prevention",
      "HTTP flood mitigation",
      "Traffic monitoring & filtering"
    ],

    github:"https://github.com/saugat50",
    demo:"#"
  },

  {
    title:
      "Advanced Python Network Recon Scanner",

    icon: FaNetworkWired,

    stack:[
      "Python",
      "Scapy",
      "Socket Programming",
      "Networking"
    ],

    description:
      "Developed a modular reconnaissance and enumeration toolkit supporting TCP SYN scanning, TCP connect scanning, UDP scanning, banner grabbing, and host discovery.",

    features:[
      "TCP SYN scanning",
      "UDP service discovery",
      "Banner grabbing",
      "Host enumeration"
    ],

    github:"https://github.com/saugat50",
    demo:"#"
  }

]

export default projects