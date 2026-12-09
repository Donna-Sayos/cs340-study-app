// Generated from Slides-Lecture23.pdf
var LECTURE_23 = {
  "id": "lecture23",
  "title": "Lecture 23: Virtual Machines",
  "cards": [
    {
      "q": "Host (in virtualization)",
      "a": "The underlying physical hardware system on which virtual machines and the virtual machine manager run.",
      "hint": "Think of the physical machine beneath the hypervisor."
    },
    {
      "q": "Virtual Machine Manager (VMM) / Hypervisor",
      "a": "Software or firmware that creates, runs, and manages virtual machines while controlling system resources.",
      "hint": "The layer sitting between hardware and guest operating systems."
    },
    {
      "q": "Guest (in virtualization)",
      "a": "A process or operating system running inside a virtual machine that is provided a virtualized view of the host.",
      "hint": "Usually a guest OS and its applications."
    },
    {
      "q": "Virtual CPU (VCPU)",
      "a": "A representation of per-guest CPU state maintained by the VMM and context-switched onto physical CPUs.",
      "hint": "Stores what a guest believes its CPU state to be."
    },
    {
      "q": "Type 0 hypervisor",
      "a": "A firmware-implemented hardware partitioning mechanism that dedicates hardware resources to guests, such as IBM LPARs or Oracle LDOMs.",
      "hint": "Implemented in firmware rather than a standalone OS or user-space app."
    },
    {
      "q": "Type 1 hypervisor",
      "a": "A hypervisor running natively on hardware or as part of a host OS to directly manage virtual machines, such as VMware ESXi, Xen, KVM, or Hyper-V.",
      "hint": "Commonly used in enterprise datacenters."
    },
    {
      "q": "Type 2 hypervisor",
      "a": "A virtualization application running as a normal process atop a standard host OS, such as VirtualBox, VMware Workstation/Fusion, or Parallels Desktop.",
      "hint": "Runs like an application on Windows, macOS, or Linux."
    },
    {
      "q": "Live migration",
      "a": "Moving a running virtual machine from one physical host to another without interrupting user access.",
      "hint": "Transferring an active VM across hosts seamlessly."
    },
    {
      "q": "Snapshot (VM feature)",
      "a": "A saved point-in-time state of a virtual machine to which the VM can later be restored.",
      "hint": "Lets you roll a VM back to an earlier state."
    },
    {
      "q": "Cloning (VM feature)",
      "a": "Creating a copy of a virtual machine so both the original and the copy can run concurrently.",
      "hint": "Duplicates a VM into a separate runnable instance."
    },
    {
      "q": "Templating (VM feature)",
      "a": "Packaging a preconfigured OS and application environment as a reusable image to instantiate multiple VMs.",
      "hint": "A blueprint image for spinning up standardized VMs."
    },
    {
      "q": "Virtual machine sprawl",
      "a": "Uncontrolled proliferation of virtual machines caused by how easily VMs can be created, making state and history hard to track.",
      "hint": "Too many untracked VMs accumulating over time."
    },
    {
      "q": "Trap-and-emulate virtualization",
      "a": "A technique where a guest runs in real user mode and attempts at privileged instructions trap to the VMM, which emulates the operation and updates the VCPU.",
      "hint": "Privileged instructions cause a trap handled by the VMM."
    },
    {
      "q": "Virtual user mode vs. virtual kernel mode",
      "a": "Two execution modes simulated for a guest while both actually run in real CPU user mode under a trap-and-emulate VMM.",
      "hint": "Prevents a guest kernel from taking real kernel privileges."
    },
    {
      "q": "Special instructions (in x86 virtualization)",
      "a": "Sensitive instructions whose behavior differs by privilege level without generating a trap, preventing pure trap-and-emulate.",
      "hint": "Instructions that fail silently or behave differently in user mode instead of trapping."
    },
    {
      "q": "x86 popf instruction challenge",
      "a": "Loading the CPU flags register via popf replaces all flags in privileged mode but only some in user mode without trapping.",
      "hint": "A classic example of a non-trapping sensitive x86 instruction."
    },
    {
      "q": "Binary translation",
      "a": "Dynamically inspecting guest kernel code and rewriting special instructions into equivalent safe code while running other instructions natively.",
      "hint": "Solves sensitive non-trapping instructions by rewriting code on the fly."
    },
    {
      "q": "Translation caching (in binary translation)",
      "a": "Storing translated code blocks so repeated execution reuses the cached translation rather than re-translating every time.",
      "hint": "Key optimization used by VMMs like VMware to cut overhead."
    },
    {
      "q": "Nested Page Tables (NPTs)",
      "a": "Per-guest page-table structures maintained by the VMM to map guest physical addresses to host physical addresses while guests manage their own virtual-to-guest-physical tables.",
      "hint": "Two-stage address translation from guest virtual to host physical."
    },
    {
      "q": "Performance trade-off of nested page tables",
      "a": "Translating across both guest and nested page tables can increase page-walk cost and cause more TLB misses.",
      "hint": "Multi-level lookups across two sets of tables."
    },
    {
      "q": "Intel VT-x and AMD-V",
      "a": "Hardware virtualization extensions that add host and guest CPU modes and hardware support for VCPUs, traps, and memory/I-O virtualization.",
      "hint": "Introduced around 2005–2006 to eliminate binary translation."
    },
    {
      "q": "Paravirtualization",
      "a": "A virtualization approach in which the guest OS is modified to cooperate explicitly with the VMM for higher performance.",
      "hint": "Requires modifying the guest operating system."
    },
    {
      "q": "Xen paravirtualized I/O and memory management",
      "a": "Uses shared-memory circular descriptor buffers between guest and VMM for I/O and read-only guest page tables updated via hypercalls.",
      "hint": "Ring buffers for requests/responses and hypercalls for page-table updates."
    },
    {
      "q": "Emulation vs. hardware virtualization",
      "a": "Emulation translates instructions across different CPU architectures, whereas virtualization runs guests on the same underlying CPU architecture.",
      "hint": "Different ISA vs. same ISA."
    },
    {
      "q": "Programming-environment virtualization and application containment",
      "a": "Programming-environment VMs (like JVM or .NET) provide a managed runtime API for code, while application containment (like Zones or Jails) isolates apps on a single shared host kernel.",
      "hint": "Runtime VM vs. single-kernel OS-level isolation."
    }
  ]
};
