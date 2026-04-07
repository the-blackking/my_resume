export interface Skill {
  name: string;
  level: number; // 0 to 100
  category: "Microcontrollers" | "Languages" | "Protocols" | "Tools" | "OS" | "Networking";
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  hardware?: string;
  link?: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
}

export const resumeData = {
  name: "Arvind Mishra",
  title: "Linux BSP Engineer",
  summary: "Highly skilled Embedded Software Engineer with 5+ years of experience in OpenWrt, Networking, VPN, SD-WAN, and BSP. Expert in driver-related changes, kernel development, and working across multiple OS environments including Linux, Android, and QNX. Proven track record in hypervisor integration and high-performance networking protocols.",
  email: "m1002arvind@gmail.com",
  phone: "9452300526",
  linkedin: "https://www.linkedin.com/in/arvind1002",
  skills: [
    { name: "Embedded C", level: 95, category: "Languages" },
    { name: "Shell Script", level: 85, category: "Languages" },
    { name: "ARM / x86", level: 90, category: "Microcontrollers" },
    { name: "Qualcomm IPQ Series", level: 92, category: "Microcontrollers" },
    { name: "Samsung Exynos v920", level: 88, category: "Microcontrollers" },
    { name: "OpenWrt", level: 95, category: "OS" },
    { name: "Linux Kernel", level: 90, category: "OS" },
    { name: "QNX / Android", level: 85, category: "OS" },
    { name: "TCP/IP / DHCP / DNS", level: 95, category: "Networking" },
    { name: "IPsec / OpenVPN / Wireguard", level: 92, category: "Networking" },
    { name: "SD-WAN / VLAN", level: 90, category: "Networking" },
    { name: "Wireshark / TCPdump", level: 90, category: "Tools" },
    { name: "Git / Configuration Mgmt", level: 85, category: "Tools" },
    { name: "Device Drivers / IPC", level: 92, category: "Tools" },
  ] as Skill[],
  experience: [
    {
      company: "ThunderSoft India Pvt. Ltd.",
      role: "Senior Embedded Software Developer",
      period: "Jan 2024 - Present",
      description: [
        "Collaborating with Samsung Semiconductor India Research as an Associate Engineer.",
        "Implementing DTS in QNX BSP and enabling HPT (High Performance Timer) mode.",
        "Working on Hypervisors (QNX, Redbend) and cross-OS integration (Android, Linux, QNX).",
        "Developing and executing Kunit, CTS, VTS, and wVTS test suites.",
      ],
    },
    {
      company: "VVDN Technology Pvt. Ltd.",
      role: "Embedded Software Developer",
      period: "Jan 2020 - Jan 2024",
      description: [
        "Developed firmware for high-performance routers and WiFi devices.",
        "Worked extensively on Qualcomm SDK based on OpenWrt.",
        "Conducted code reviews and performed system testing to ensure software quality.",
        "Troubleshot and resolved complex networking and kernel-level defects.",
      ],
    },
  ] as Experience[],
  projects: [
    {
      title: "IPsec in QSDK Implementation",
      description: "Implemented IPsec Openswan Protocol in QSDK to enhance security and offload packet processing to the PPE (Packet Processing Engine) for improved throughput.",
      tech: ["Embedded C", "Linux", "IPsec", "OpenWrt"],
      hardware: "Qualcomm IPQ8074",
    },
    {
      title: "SD-WAN Architecture",
      description: "Implemented SD-WAN architecture using Zabbix, AWS, Docker, and Ansible to efficiently manage and monitor a large number of Access Points.",
      tech: ["Ansible", "AWS", "Wireguard", "Zabbix", "Qemu"],
      hardware: "Qualcomm IPQ8074",
    },
    {
      title: "Board Bringup & Driver Integration",
      description: "Successfully set up projects based on Qualcomm chipsets with interfaces like Ethernet, Wi-Fi, USB, USART, I2C, and SPI. Added support for missing drivers on older kernels.",
      tech: ["Linux Kernel", "I2C", "SPI", "U-BOOT", "Device Drivers"],
      hardware: "IPQ8074, IPQ6018",
    },
    {
      title: "QNX DTS & Ethernet Integration",
      description: "Added ethernet nodes in QNX DTS files and ensured efficient resource sharing with other VMs using HPT mode.",
      tech: ["DTS", "Hypervisor", "QNX"],
      hardware: "Samsung Exynos v920",
    },
    {
      title: "WiFi Certification (WFA)",
      description: "Collaborated in obtaining WiFi certification by ensuring compliance with WFA requirements for various protocols and security standards.",
      tech: ["WiFi Protocols", "Testing", "OpenWrt"],
    },
  ] as Project[],
};

