LECTURES.push({
  n: 23,
  title: "Lecture 23: Virtual Machines",
  cards: [
    [
      "Host (in virtualization)",
      "The underlying physical hardware system on which virtual machines and the virtual machine manager run.\n\nHint: Think of the physical machine beneath the hypervisor.",
    ],
    [
      "Virtual Machine Manager (VMM) / Hypervisor",
      "Software or firmware that creates, runs, and manages virtual machines while controlling system resources.\n\nHint: The layer sitting between hardware and guest operating systems.",
    ],
    [
      "Guest (in virtualization)",
      "A process or operating system running inside a virtual machine that is provided a virtualized view of the host.\n\nHint: Usually a guest OS and its applications.",
    ],
    [
      "Virtual CPU (VCPU)",
      "A representation of per-guest CPU state maintained by the VMM and context-switched onto physical CPUs.\n\nHint: Stores what a guest believes its CPU state to be.",
    ],
    [
      "Type 0 hypervisor",
      "A firmware-implemented hardware partitioning mechanism that dedicates hardware resources to guests, such as IBM LPARs or Oracle LDOMs.\n\nHint: Implemented in firmware rather than a standalone OS or user-space app.",
    ],
    [
      "Type 1 hypervisor",
      "A hypervisor running natively on hardware or as part of a host OS to directly manage virtual machines, such as VMware ESXi, Xen, KVM, or Hyper-V.\n\nHint: Commonly used in enterprise datacenters.",
    ],
    [
      "Type 2 hypervisor",
      "A virtualization application running as a normal process atop a standard host OS, such as VirtualBox, VMware Workstation/Fusion, or Parallels Desktop.\n\nHint: Runs like an application on Windows, macOS, or Linux.",
    ],
    [
      "Live migration",
      "Moving a running virtual machine from one physical host to another without interrupting user access.\n\nHint: Transferring an active VM across hosts seamlessly.",
    ],
    [
      "Snapshot (VM feature)",
      "A saved point-in-time state of a virtual machine to which the VM can later be restored.\n\nHint: Lets you roll a VM back to an earlier state.",
    ],
    [
      "Cloning (VM feature)",
      "Creating a copy of a virtual machine so both the original and the copy can run concurrently.\n\nHint: Duplicates a VM into a separate runnable instance.",
    ],
    [
      "Templating (VM feature)",
      "Packaging a preconfigured OS and application environment as a reusable image to instantiate multiple VMs.\n\nHint: A blueprint image for spinning up standardized VMs.",
    ],
    [
      "Virtual machine sprawl",
      "Uncontrolled proliferation of virtual machines caused by how easily VMs can be created, making state and history hard to track.\n\nHint: Too many untracked VMs accumulating over time.",
    ],
    [
      "Trap-and-emulate virtualization",
      "A technique where a guest runs in real user mode and attempts at privileged instructions trap to the VMM, which emulates the operation and updates the VCPU.\n\nHint: Privileged instructions cause a trap handled by the VMM.",
    ],
    [
      "Virtual user mode vs. virtual kernel mode",
      "Two execution modes simulated for a guest while both actually run in real CPU user mode under a trap-and-emulate VMM.\n\nHint: Prevents a guest kernel from taking real kernel privileges.",
    ],
    [
      "Special instructions (in x86 virtualization)",
      "Sensitive instructions whose behavior differs by privilege level without generating a trap, preventing pure trap-and-emulate.\n\nHint: Instructions that fail silently or behave differently in user mode instead of trapping.",
    ],
    [
      "x86 popf instruction challenge",
      "Loading the CPU flags register via popf replaces all flags in privileged mode but only some in user mode without trapping.\n\nHint: A classic example of a non-trapping sensitive x86 instruction.",
    ],
    [
      "Binary translation",
      "Dynamically inspecting guest kernel code and rewriting special instructions into equivalent safe code while running other instructions natively.\n\nHint: Solves sensitive non-trapping instructions by rewriting code on the fly.",
    ],
    [
      "Translation caching (in binary translation)",
      "Storing translated code blocks so repeated execution reuses the cached translation rather than re-translating every time.\n\nHint: Key optimization used by VMMs like VMware to cut overhead.",
    ],
    [
      "Nested Page Tables (NPTs)",
      "Per-guest page-table structures maintained by the VMM to map guest physical addresses to host physical addresses while guests manage their own virtual-to-guest-physical tables.\n\nHint: Two-stage address translation from guest virtual to host physical.",
    ],
    [
      "Performance trade-off of nested page tables",
      "Translating across both guest and nested page tables can increase page-walk cost and cause more TLB misses.\n\nHint: Multi-level lookups across two sets of tables.",
    ],
    [
      "Intel VT-x and AMD-V",
      "Hardware virtualization extensions that add host and guest CPU modes and hardware support for VCPUs, traps, and memory/I-O virtualization.\n\nHint: Introduced around 2005–2006 to eliminate binary translation.",
    ],
    [
      "Paravirtualization",
      "A virtualization approach in which the guest OS is modified to cooperate explicitly with the VMM for higher performance.\n\nHint: Requires modifying the guest operating system.",
    ],
    [
      "Xen paravirtualized I/O and memory management",
      "Uses shared-memory circular descriptor buffers between guest and VMM for I/O and read-only guest page tables updated via hypercalls.\n\nHint: Ring buffers for requests/responses and hypercalls for page-table updates.",
    ],
    [
      "Emulation vs. hardware virtualization",
      "Emulation translates instructions across different CPU architectures, whereas virtualization runs guests on the same underlying CPU architecture.\n\nHint: Different ISA vs. same ISA.",
    ],
    [
      "Programming-environment virtualization and application containment",
      "Programming-environment VMs (like JVM or .NET) provide a managed runtime API for code, while application containment (like Zones or Jails) isolates apps on a single shared host kernel.\n\nHint: Runtime VM vs. single-kernel OS-level isolation.",
    ],
  ],
  qs: [
    [
      "Which of the following accurately define the core components of a virtualized system?",
      [
        "Host: the underlying physical hardware system on which virtual machines and the VMM run",
        "Virtual Machine Manager (VMM) / Hypervisor: software or firmware that creates, runs, and manages VMs while controlling system resources",
        "Guest: a process or operating system running inside a VM with a virtualized view of the host",
        "Virtual CPU (VCPU): a separate physical processor soldered onto the motherboard for each guest",
      ],
      [0, 1, 2],
      "The host is the physical hardware, the VMM/hypervisor manages resources and VMs, and the guest runs inside a VM; a VCPU is per-guest CPU state maintained in software/hardware by the VMM and context-switched onto physical CPUs.",
    ],
    [
      "Which statements correctly classify Type 0, Type 1, and Type 2 hypervisors?",
      [
        "Type 0 hypervisors are firmware-implemented hardware partitioning mechanisms (such as IBM LPARs or Oracle LDOMs)",
        "Type 1 hypervisors run natively on hardware or as part of a host OS to directly manage VMs (such as VMware ESXi, Xen, KVM, or Hyper-V)",
        "Type 2 hypervisors run as standard user-level applications atop a host OS (such as VirtualBox, VMware Workstation/Fusion, or Parallels Desktop)",
        "Type 2 hypervisors execute directly in firmware before any host operating system boots",
      ],
      [0, 1, 2],
      "Type 0 is firmware-based partitioning, Type 1 is bare-metal/datacenter virtualization, and Type 2 runs as an application on top of a standard host OS.",
    ],
    [
      "Which VM management feature allows moving a running virtual machine from one physical host to another without interrupting user access?",
      ["Live migration", "Snapshot", "Templating", "Virtual machine sprawl"],
      [0],
      "Live migration transfers an active VM between physical hosts seamlessly without downtime, whereas snapshots save a point-in-time state and templating packages a reusable preconfigured image.",
    ],
    [
      "How do snapshots, cloning, templating, and virtual machine sprawl differ?",
      [
        "A snapshot saves a point-in-time state of a VM so it can later be restored",
        "Cloning creates a copy of a VM so both the original and copy can run concurrently",
        "Templating packages a preconfigured OS and application environment as a reusable blueprint to instantiate multiple VMs",
        "Virtual machine sprawl is the uncontrolled proliferation of untracked VMs caused by how easily VMs can be created",
      ],
      [0, 1, 2, 3],
      "All four accurately describe these VM lifecycle concepts and the administrative challenge of VM sprawl.",
    ],
    [
      "In trap-and-emulate virtualization, how does the VMM safely execute a guest operating system?",
      [
        "Both virtual user mode and virtual kernel mode actually execute in real CPU user mode",
        "When the guest attempts a privileged instruction, it traps to the VMM, which emulates the operation and updates the VCPU state",
        "The guest kernel runs directly in real CPU kernel mode (Ring 0) alongside the VMM",
        "All guest instructions are interpreted one by one without ever running natively on the CPU",
      ],
      [0, 1],
      "Under trap-and-emulate, non-privileged instructions execute natively in real user mode while privileged instructions trap into the VMM for safe emulation.",
    ],
    [
      "Why did classic x86 architectures prevent pure trap-and-emulate virtualization before hardware extensions?",
      [
        "Certain sensitive instructions (such as popf) behave differently depending on privilege level without generating a trap",
        "In user mode, popf modifies only a subset of flags rather than all flags and fails silently without trapping to the VMM",
        "x86 processors had no user mode or kernel mode separation",
        "x86 processors did not support page tables",
      ],
      [0, 1],
      "Pure trap-and-emulate requires all sensitive instructions to trap when executed in user mode; x86 special instructions like popf silently behave differently instead of trapping.",
    ],
    [
      "How does binary translation solve the x86 virtualization problem, and what optimization keeps it fast?",
      [
        "It dynamically inspects guest kernel code and rewrites special instructions into equivalent safe code while running other instructions natively",
        "Translation caching stores translated code blocks so repeated executions reuse the cached translation instead of re-translating",
        "It requires modifying the guest OS source code before compilation",
        "It disables all guest kernel execution",
      ],
      [0, 1],
      "Binary translation rewrites non-trapping sensitive instructions on the fly and caches translated blocks (as pioneered by VMware) to minimize translation overhead.",
    ],
    [
      "What is the role and performance trade-off of Nested Page Tables (NPTs)?",
      [
        "The VMM maintains per-guest nested page tables mapping guest physical addresses to host physical addresses",
        "Guests continue to manage their own virtual-to-guest-physical page tables",
        "Two-stage address translation across both guest and nested page tables can increase page-walk cost and cause more TLB misses",
        "Nested page tables completely eliminate TLB misses",
      ],
      [0, 1, 2],
      "NPTs handle the second translation stage (guest physical -> host physical) in hardware/VMM, which avoids shadow page-table sync overhead but makes page-table walks deeper on TLB misses.",
    ],
    [
      "How do Intel VT-x / AMD-V hardware extensions differ from paravirtualization (such as Xen)?",
      [
        "Intel VT-x and AMD-V add host and guest CPU modes in hardware, eliminating the need for binary translation of unmodified guests",
        "Paravirtualization modifies the guest OS to cooperate explicitly with the VMM (e.g., hypercalls and shared-memory circular descriptor buffers in Xen)",
        "Paravirtualization runs completely unmodified closed-source guest kernels without hardware extensions",
        "Intel VT-x and AMD-V require rewriting every guest OS in Java",
      ],
      [0, 1],
      "Hardware virtualization extensions (VT-x / AMD-V) support unmodified guests via new CPU modes, whereas paravirtualization modifies the guest OS to use hypercalls and shared ring buffers for efficiency.",
    ],
    [
      "Which statements accurately distinguish emulation, programming-environment virtualization, and application containment?",
      [
        "Emulation translates instructions across different CPU architectures (ISAs), whereas hardware virtualization runs guests on the same underlying CPU architecture",
        "Programming-environment virtualization (such as JVM or .NET) provides a managed runtime API rather than virtualizing raw hardware",
        "Application containment (such as Solaris Zones or FreeBSD Jails) isolates applications on a single shared host OS kernel",
        "Application containment runs a separate full guest kernel for every container",
      ],
      [0, 1, 2],
      "Emulation bridges different ISAs, programming-environment VMs provide managed runtime environments, and OS-level containment isolates processes over one shared host kernel.",
    ],
  ],
});
