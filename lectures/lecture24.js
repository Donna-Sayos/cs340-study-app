// CSCI 340 Study Guide - Lecture 24
LECTURES.push({
  "n": 24,
  "title": "Lecture 24: Virtualization (OS Components, Live Migration & Examples)",
  "cards": [
    [
      "Application Containment (OS-Level Virtualization)",
      "• Achieves app segregation, resource management, and easy start/stop/move without full hardware virtualization when apps are compiled for the host OS.\n• Runs only ONE shared kernel (the host OS), creating a virtual layer between the OS and apps.\n• Example: Oracle Solaris Containers / Zones — each zone gets its own apps, network stack/addresses/ports, user accounts, CPU/memory allocations, and even its own scheduler, giving the impression of being the only processes on the system."
    ],
    [
      "Solaris 10 Zones Architecture (Global Zone vs. Non-Global Zones)",
      "• Solaris kernel manages zone management and underlying network addresses/devices.\n• Global Zone: Administrative zone running user programs, system programs, CPU resources, and memory resources directly over the kernel.\n• Non-Global Zones (Zone 1, Zone 2): Run atop a virtual platform / device management layer with isolated user programs, system programs, network addresses, device access, CPU resources, and memory resources."
    ],
    [
      "VMM CPU Scheduling & VCPU Overcommitment",
      "• Even single-CPU hardware acts like a multiprocessor when virtualized because each guest is configured with one or more virtual CPUs (VCPUs), adjustable over the VM's lifetime.\n• Dedicated allocation: If enough physical CPUs exist for all guests, the VMM dedicates CPUs so each guest schedules like a native OS.\n• CPU overcommitment (oversubscription): Usually physical CPUs are fewer than total VCPUs, so the VMM schedules VCPU threads onto physical CPUs using standard scheduling algorithms (often with fairness mechanisms)."
    ],
    [
      "Impacts of CPU Oversubscription on Guests",
      "• Cycle stealing by the VMM and CPU oversubscription mean guests do not receive the exact CPU cycles they expect.\n• Guest schedulers (e.g., a timesharing scheduler expecting 100 ms time slices) may see slices take 100 ms, 1 second, or longer, causing poor interactive response times.\n• Time-of-day clocks inside guests drift and become inaccurate; VMMs often provide guest integration tools/daemons to resynchronize clocks and improve guest integration."
    ],
    [
      "VMM Memory Management & Oversubscription",
      "• Because total configured guest physical memory can exceed host physical RAM (oversubscription), the VMM must reclaim and share memory efficiently.\n• Three techniques used by VMware ESXi:\n  1. Double-paging: Guest page table marks a page in a physical frame, while the VMM silently pages it out to host backing store.\n  2. Balloon memory manager: A pseudo-device driver installed in the guest kernel allocates/deallocates memory on VMM command to force the guest OS to free or reclaim physical frames.\n  3. Page deduplication: VMM detects identical pages loaded across guests and maps a single shared physical copy into multiple guests."
    ],
    [
      "Balloon Memory Manager (Pseudo-Device Driver)",
      "• Installed inside each guest OS as a pseudo-device driver (appears as a driver to the guest kernel, adding kernel-mode control code).\n• Inflating the balloon: VMM tells the balloon driver to allocate pinned guest memory, forcing the guest OS to page out less-used pages and surrender physical frames back to the VMM.\n• Deflating the balloon: VMM tells the driver to deallocate memory so the guest OS has more physical memory available again."
    ],
    [
      "VMM I/O Management & Networking (Bridging vs. NAT)",
      "• Device drivers already decouple OSes from hardware, allowing VMMs to expose virtual devices, though bypassing VMM overhead via hardware-assisted direct device access, DMA pass-through, and direct interrupt delivery improves performance.\n• Bridged networking: VMM bridges the guest directly to the physical network so the guest has its own external network presence/address.\n• Network Address Translation (NAT): Guest gets a private address local to the host machine, and the VMM translates network traffic to hide the guest's internal address."
    ],
    [
      "VMM Storage Management (Type 1 vs. Type 2 & P-to-V / V-to-P)",
      "• Standard disk partitioning cannot scale to dozens of VMs per host, so VMMs virtualize boot and data disks.\n• Type 1 VMM: Stores guest root disks and configuration inside a VMM-provided file system as disk images.\n• Type 2 VMM: Stores guest virtual disks as regular files in the host OS file system (duplicating the file clones a guest; moving the file migrates it).\n• P-to-V (Physical-to-Virtual): Converts native physical disk blocks into VMM disk image format.\n• V-to-P (Virtual-to-Physical): Converts virtual disk images back to native physical disk format (plus access to NAS, disk partitions, etc.)."
    ],
    [
      "Live Migration (7-Step Pre-Copy Process)",
      "• Moves a running VM between physical hosts without interrupting user access (useful for load balancing and maintenance windows):\n  1. Source VMM establishes a connection with Target VMM.\n  2. Target VMM creates a new guest shell (VCPU, structures).\n  3. Source sends all read-only (R/O) guest memory pages to Target.\n  4. Source sends all read-write (R/W) pages to Target, marking them clean.\n  5. Source repeats step 4 iteratively for pages dirtied while transfer was in progress.\n  6. Once the dirty-page cycle is very short, Source freezes the guest, sends final VCPU/device state and final dirty pages, and tells Target to resume.\n  7. Once Target acknowledges the guest is running, Source terminates its copy."
    ],
    [
      "VMware Workstation Architecture (Type 2 Example)",
      "• Runs on x86 as a standard user-level application atop a native host OS (e.g., Linux or Windows) — a Type 2 hypervisor.\n• Can run multiple heterogeneous guest OSes concurrently (e.g., FreeBSD, Windows NT, Windows XP) alongside normal host applications.\n• Virtualization layer abstracts hardware to give each guest virtual CPUs, virtual memory, virtual disks (files on the host FS or raw physical disks), and virtual NICs."
    ],
    [
      "Java Virtual Machine (JVM) — Programming-Environment Virtualization",
      "• Invented by Sun Microsystems (1995) for 'write once, run anywhere' portability via a language spec, API library, and per-architecture JVM runtime.\n• Java source classes compile into architecture-neutral bytecode (.class files), loaded by the JVM class loader and executed by the bytecode interpreter.\n• Includes automatic garbage collection to reclaim unused heap memory.\n• Accelerated by a Just-In-Time (JIT) compiler that compiles hot bytecode into native machine code and caches it."
    ],
    [
      "Virtualization Research: Unikernels, Quest-V & MicroVM Sandboxing",
      "• Unikernels: Built on library OSes; compile the application, needed libraries, and minimal kernel services into a single specialized single-address-space binary, shrinking attack surface and resource footprint.\n• Quest-V & Partitioning Hypervisors: Fully commit (partition) physical resources rather than overcommitting, enabling real-time execution and fault tolerance (e.g., running a lightweight RTOS alongside Linux).\n• MicroVM Sandboxing & Confidential Computing: Lightweight hardware-isolated VMs used to securely isolate untrusted or AI workloads."
    ]
  ],
  "qs": [
    [
      "Which statements accurately describe Application Containment (such as Oracle Solaris Zones)?",
      [
        "Only one kernel (the host OS kernel) runs on the system",
        "Applications must be compiled for the host operating system rather than running a separate guest OS kernel",
        "Each zone can have its own applications, network addresses/ports, user accounts, CPU/memory limits, and scheduler",
        "Every zone runs its own independent guest kernel atop a Type 1 bare-metal hypervisor"
      ],
      [
        0,
        1,
        2
      ],
      "Application containment (OS-level virtualization like Solaris Zones) shares a single host OS kernel while isolating user/system processes, networking stacks, accounts, and CPU/memory resources per zone."
    ],
    [
      "In the Solaris 10 Zones architecture, what distinguishes the Global Zone from non-global zones (Zone 1, Zone 2)?",
      [
        "The global zone interacts directly with the Solaris kernel for administrative control without sitting atop the virtual platform / device management layer",
        "Non-global zones run atop a virtual platform and device management layer with isolated network addresses and device access",
        "Non-global zones each boot a separate Linux kernel",
        "The global zone cannot access CPU or memory resources"
      ],
      [
        0,
        1
      ],
      "In Solaris 10, the global zone is the primary administrative environment directly over the Solaris kernel, whereas non-global zones run over the virtual platform/device management layer with isolated network addresses and resources."
    ],
    [
      "What happens when a VMM overcommits (oversubscribes) physical CPUs across guest VCPUs?",
      [
        "Guests may experience cycle stealing, causing time slices (e.g., 100 ms) to take 1 second or longer and degrading interactive response times",
        "Guest time-of-day clocks can drift and become inaccurate, often requiring a VMM guest utility/daemon to synchronize time",
        "The VMM uses standard scheduling algorithms (often with fairness) to multiplex VCPU threads onto physical CPUs",
        "Guests automatically gain dedicated physical cores that cannot be preempted"
      ],
      [
        0,
        1,
        2
      ],
      "CPU oversubscription multiplexes more VCPUs than physical cores, leading to cycle stealing, stretched guest time slices, sluggish response times, and clock drift."
    ],
    [
      "Which three memory management techniques does VMware ESXi use to handle memory oversubscription across guests?",
      [
        "Double-paging (VMM moves pages the guest believes are in physical frames to VMM backing store)",
        "Balloon memory manager (a pseudo-device driver in the guest allocates/deallocates memory to adjust guest physical memory usage)",
        "Page deduplication (mapping one physical copy of identical pages into multiple guests)",
        "Disabling guest virtual memory and forcing all guests to share one flat address space"
      ],
      [
        0,
        1,
        2
      ],
      "VMware ESXi handles memory oversubscription via double-paging, a guest balloon pseudo-device driver, and transparent page deduplication."
    ],
    [
      "How does a VMM's balloon memory manager reclaim physical memory from a guest OS?",
      [
        "A pseudo-device driver inside the guest kernel allocates memory when instructed by the VMM, forcing the guest OS to free physical frames for the VMM to reclaim",
        "It reboots the guest VM with a smaller BIOS RAM setting",
        "When told to deallocate memory, it releases pinned pages back so the guest OS has more memory available",
        "It directly modifies user-space application pointers without involving the guest kernel"
      ],
      [
        0,
        2
      ],
      "The balloon driver acts as a kernel-mode pseudo-device driver inside the guest: inflating it forces the guest OS to page out and surrender physical frames, while deflating it returns memory availability to the guest."
    ],
    [
      "Which statements correctly describe VMM I/O and networking mechanisms?",
      [
        "Hardware support enables direct device access, DMA pass-through, and direct interrupt delivery to reduce hypervisor I/O overhead",
        "Bridged networking connects the guest directly to the external network with its own network identity",
        "NAT gives the guest a local private address on the host and translates traffic to hide the guest's address",
        "VMMs cannot provide virtualized device drivers to guests"
      ],
      [
        0,
        1,
        2
      ],
      "VMMs can expose virtual devices or use hardware-assisted pass-through (DMA pass-through, direct interrupt delivery) for speed, and support both bridged networking and NAT."
    ],
    [
      "How do storage management, P-to-V, and V-to-P work in virtualized systems?",
      [
        "Type 1 VMMs store guest root disks and configuration as disk images inside a VMM-provided file system",
        "Type 2 VMMs store virtual disks as files in the host OS file system, making cloning or moving a VM as simple as copying or moving a file",
        "Physical-to-Virtual (P-to-V) converts native physical disk blocks into VMM virtual disk format, while Virtual-to-Physical (V-to-P) converts the reverse",
        "Standard MBR disk partitioning on a single physical disk is used directly for hundreds of guests without disk images"
      ],
      [
        0,
        1,
        2
      ],
      "Standard disk partitioning does not scale to dozens of VMs, so Type 1 and Type 2 VMMs use virtual disk images/files alongside P-to-V and V-to-P conversion tools."
    ],
    [
      "What is the correct order of phases during a VMM live migration of a running guest?",
      [
        "Establish connection -> Create target guest -> Send R/O pages -> Send R/W pages -> Iteratively send dirty pages -> Freeze guest, send final VCPU/state & last dirty pages, start target -> Terminate source guest after acknowledgment",
        "Freeze guest immediately -> Terminate source guest -> Copy entire disk over network -> Boot target guest from scratch",
        "Send R/W pages -> Establish connection -> Terminate source guest -> Send R/O pages",
        "Create target guest -> Terminate source guest -> Send dirty pages -> Establish connection"
      ],
      [
        0
      ],
      "Live migration pre-copies R/O pages and iteratively copies modified (dirty) R/W pages while the guest continues running, then briefly freezes the guest to transfer final VCPU/dirty state before starting the target and terminating the source."
    ],
    [
      "Which statements accurately characterize VMware Workstation and the Java Virtual Machine (JVM)?",
      [
        "VMware Workstation is a Type 2 hypervisor running as an application on a host OS while running multiple guest OSes (e.g., FreeBSD, Windows) concurrently",
        "The JVM is an example of programming-environment virtualization that loads architecture-neutral .class bytecode files",
        "The JVM uses garbage collection for memory management and a Just-In-Time (JIT) compiler to translate bytecode into cached native code for speed",
        "The JVM is a Type 0 firmware hypervisor that partitions bare-metal PCIe buses"
      ],
      [
        0,
        1,
        2
      ],
      "VMware Workstation is a hosted Type 2 VMM, whereas the JVM is a programming-environment VM executing .class bytecode with garbage collection and JIT compilation."
    ],
    [
      "Which statements accurately reflect current virtualization research topics (Unikernels, Quest-V, and MicroVMs)?",
      [
        "Unikernels compile an application, required libraries, and minimal kernel services into a single specialized single-address-space image to shrink the attack surface and footprint",
        "Partitioning hypervisors (like Quest-V) fully commit physical resources rather than overcommitting, supporting real-time and fault-tolerant execution",
        "MicroVM sandboxing and confidential computing are used to isolate untrusted or AI workloads",
        "Unikernels require running a full multi-user desktop OS kernel inside every container"
      ],
      [
        0,
        1,
        2
      ],
      "Unikernels build single-address-space library-OS binaries, partitioning hypervisors like Quest-V dedicate resources for real-time/fault tolerance, and microVMs/confidential computing isolate workloads such as AI."
    ]
  ]
});
