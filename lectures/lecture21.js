LECTURES.push({
  n: 21,
  title:
    "Lecture 21: Protection — Rings, Domains, Access Matrix, RBAC, MAC, Capabilities & Language Protection",
  cards: [
    [
      "Goals and Principles of Protection (lecture and Silberschatz Ch. 17)",
      "A computer consists of hardware and software objects, each with a unique name and a well-defined set of valid operations. Protection ensures each object is accessed properly and only by authorized processes.\n• Principle of least privilege: give users, programs, and systems only the privileges needed for their task (static or dynamic via domain switching / privilege escalation); limits damage from bugs or abuse.\n• Compartmentalization: isolating individual system components with specific permissions/restrictions so a compromise in one part does not immediately compromise the whole system.\n• Granularity: rough-grained (e.g., Unix user vs. root — simpler, less overhead, broader privileges) vs. fine-grained (e.g., per-file ACLs, RBAC — more complex/overhead, tighter control).\n• Audit trail & defense in depth: record protection-relevant events in logs for forensics/detection; combine multiple layers because no single mechanism is a cure-all.",
    ],
    [
      "Protection Rings & Hardware Privilege Separation (lecture and Silberschatz Ch. 17)",
      "Components are ordered by privilege and isolated via hardware support; lower ring numbers have higher privilege (ring 0 is highest in classic ring models).\n• Transitions across rings happen through controlled gates — such as syscall, processor traps, and interrupts — jumping to predefined entry points rather than arbitrary code addresses.\n• x86 protected mode defines 4 rings (Ring 0 kernel, Rings 1–2 often device drivers, Ring 3 user applications), though most modern OSes primarily use Ring 0 and Ring 3.\n• Beyond Ring 0: hypervisors use Ring -1, System Management Mode (SMM) uses Ring -2, and management engines (Intel ME / AMD PSP) operate at Ring -3.\n• ARM TrustZone & Exception Levels: ARMv7 added TrustZone (accessed from kernel mode via Secure Monitor Call, SMC) to isolate crypto keys/NFC secure elements; ARMv8 uses EL0 (user), EL1 (kernel), EL2 (hypervisor), and EL3 (secure monitor).",
    ],
    [
      "Protection Domains & Need-to-Know (lecture and Silberschatz Ch. 17)",
      "A protection domain specifies the resources a process may access as a set of access rights, where each access right is a tuple <object-name, rights-set> (e.g., D1 has <O1, {read, write}> and <O4, {print}>).\n• Need-to-know principle: a process/procedure should only access objects currently required for its task.\n• Domains can be static or dynamic (via domain switching) and can be realized as a user ID, process, or procedure.\n• UNIX examples: setuid bit temporarily switches effective user ID to file owner during execution; su switches domains using target password; sudo runs commands in another domain if authorized.\n• Android app isolation: installd assigns each app a distinct UID/GID and private /data/data/<appname> directory, uses GIDs like AID_INET (3003) for restricted capabilities, and supports isolated UIDs that block most RPC requests.",
    ],
    [
      "Access Matrix & Special Rights (lecture and Silberschatz Ch. 17)\n{{T:Domain,F1,F2,F3,printer|D1,read,{c},read,{c}|D2,{c},{c},{c},print|D3,{c},read,execute,{c}|D4,read write,{c},read write,{c}}}",
      "Rows represent domains and columns represent objects; Access(i, j) lists operations a process in domain Di may invoke on object Oj. Separating mechanism (OS enforcement) from policy (who gets what access) is a key design goal, though it does not by itself solve general confinement.\n• Special rights: owner (can add/delete rights in that object's column), copy (* — e.g. read* allows copying read to another domain in the same column; only owner can add/remove *), control (allows Di to modify Dj's access rights), and switch (allows a process in Di to switch into domain Dj).",
    ],
    [
      "Access Matrix Implementations & Trade-offs (lecture and Silberschatz Ch. 17)\n{{T:Approach,Structure,Trade-offs|Global table,List of <domain{c} object{c} rights-set> triples,Simple lookup; can grow very large and makes grouping shared objects awkward|Access lists (ACLs),Per-object list of <domain{c} rights-set> (+ optional default),Matches object/file permissions well; checking all rights of a domain or revoking cleanly can be harder|Capability lists,Per-domain list of protected object capabilities (secure pointers),Localizes a domain's rights; revoking a specific capability requires extra tracking|Lock-key,Unique bit patterns (locks on objects; keys in domains),Flexible key sharing and revocation when lock matches a held key}}",
      "Most real systems combine ACLs and capabilities: the ACL is checked on first access to create a capability/handle for the session, speeding up subsequent accesses until closed/destroyed.",
    ],
    [
      "Revocation of Access Rights (lecture and Silberschatz Ch. 17)",
      "Removing access rights varies along several dimensions: immediate vs. delayed, selective vs. general, partial vs. total, and temporary vs. permanent.\n• Access lists (ACLs): straightforward — locate the entry and remove/update the rights.\n• Capability lists: harder because capabilities may be distributed across domains, so a scheme is needed to find or invalidate them:\n  - Reacquisition: periodically delete capabilities and require re-acquisition (denied if revoked).\n  - Back-pointers: each object maintains pointers to all capabilities referencing it (e.g., Multics).\n  - Indirection: capabilities point to a global table entry pointing to the object; removing the table entry revokes access (e.g., CAL, less selective).\n  - Keys / master key: capabilities carry a key matched against the object's master key; changing the master key revokes access.",
    ],
    [
      "RBAC, MAC vs. DAC, and POSIX.1e Capabilities (lecture and Silberschatz Ch. 17)",
      "• Role-Based Access Control (RBAC): users are assigned roles bundling privileges (system calls or options) and programs; activating a role grants its privileges to processes (e.g., Solaris 10).\n• Discretionary vs. Mandatory Access Control (DAC vs. MAC): DAC (like standard UNIX permissions or Windows ACLs) leaves protection choices to users/admins and can be bypassed by root; MAC assigns security labels to subjects and objects and enforces a non-bypassable policy (even against root), used in SELinux, TrustedBSD/macOS, Trusted Solaris, and Windows Vista MAC.\n• Capabilities (POSIX.1e / Linux / Android): slice root power into fine-grained capability bits (such as CAP_NET_RAW, CAP_CHOWN, CAP_SETUID, CAP_KILL) across permitted, effective, and inheritable sets; privileges are dropped rather than reacquired once revoked.",
    ],
    [
      "System Hardening & Language-Based Protection (lecture and Silberschatz Ch. 17)",
      "• Additional OS defenses: System Integrity Protection (SIP, introduced in macOS 10.11) protects system files/paths even from root and restricts unsigned kernel extensions; syscall filtering (such as Linux seccomp-BPF) filters system calls and arguments; sandboxing restricts processes early (before main()) via VMs, MAC, or profiles (like macOS seatbelt); code signing uses cryptographic hashes/signatures to verify integrity and prevent tampered or untrusted code execution.\n• Language-based protection: expresses resource policies at the language level and enforces them via compiler/runtime/VM checks when hardware support is absent or augmented.\n• Java 2 & stack inspection: the JVM assigns classes to protection domains, enforces type safety at load/run time, and inspects the call stack on privileged operations (unless explicitly bounded by doPrivileged) so untrusted callers cannot trick trusted libraries into unauthorized actions.",
    ],
  ],
  qs: [
    [
      "Which statements describe the Principle of Least Privilege and Compartmentalization?",
      [
        "Least privilege grants users, programs, and systems only the privileges required for their task",
        "Compartmentalization isolates individual system components with specific permissions to contain damage if one part is compromised",
        "Rough-grained privilege management always provides tighter isolation than fine-grained access control",
        "A single protection principle eliminates the need for defense in depth or audit trails",
      ],
      [0, 1],
      "Least privilege minimizes granted rights, and compartmentalization limits blast radius across components; defense in depth and audit trails remain essential because no single mechanism is a panacea.",
    ],
    [
      "How do processes safely transfer into a more privileged protection ring?",
      [
        "Through controlled gates such as syscall, processor traps, or interrupts that jump to predefined entry points",
        "By jumping directly to any arbitrary kernel memory address specified by user code",
        "By overwriting the CPU's privilege status bits directly from unprivileged user mode",
        "By disabling memory protection before calling a library function",
      ],
      [0],
      "Controlled gates (syscall, traps, interrupts) transfer execution to predefined, guarded entry paths and validate arguments rather than allowing arbitrary jumps or direct privilege bit writes.",
    ],
    [
      "In ARM architecture and TrustZone, what is the role of SMC and EL0–EL3?",
      [
        "SMC (Secure Monitor Call) is used from kernel mode to request services from the TrustZone/secure monitor environment",
        "EL0 typically runs user mode, EL1 runs the OS kernel, EL2 runs the hypervisor, and EL3 runs the secure monitor",
        "Hardware-backed TrustZone helps protect cryptographic keys and security checks even if the main OS kernel is compromised",
        "EL0 is the most privileged exception level on ARMv8",
      ],
      [0, 1, 2],
      "On ARMv8, privilege increases from EL0 (user) and EL1 (kernel) to EL2 (hypervisor) and EL3 (secure monitor); SMC transitions into the secure/TrustZone layer to protect sensitive keys and state.",
    ],
    [
      "In a protection domain, what is an access right and how does UNIX implement domain switching?",
      [
        "An access right is a pair <object-name, rights-set> specifying allowed operations on an object",
        "The setuid bit on an executable can temporarily switch effective user ID to the file's owner during execution",
        "su and sudo provide ways to switch domains under password or authorization rules",
        "In Android, every installed app receives a distinct UID/GID and private data directory",
      ],
      [0, 1, 2, 3],
      "Domains group <object-name, rights-set> entries, UNIX uses setuid/su/sudo for domain switching, and Android isolates apps using per-app UIDs/GIDs and private directories.",
    ],
    [
      "In an access matrix, what do the rows, columns, and cell Access(i, j) represent?",
      [
        "Rows represent domains and columns represent objects",
        "Access(i, j) is the set of operations a process in domain Di can invoke on object Oj",
        "Separating mechanism from policy means the OS enforces the rules while policy defines who gets access",
        "An access matrix automatically solves the general confinement problem",
      ],
      [0, 1, 2],
      "Rows are domains, columns are objects, and Access(i, j) defines allowed operations; mechanism and policy are separated, but confinement requires additional controls.",
    ],
    [
      "What do the special rights owner, copy (*), control, and switch mean in an access matrix?",
      [
        "owner allows adding or deleting rights in that object's column",
        "copy (*) allows copying a right to another domain in the same column (with owner controlling * creation/removal)",
        "control in cell (i, j) allows domain Di to modify domain Dj's access rights",
        "switch in cell (i, j) allows a process in domain Di to switch into domain Dj",
      ],
      [0, 1, 2, 3],
      "Each of those special rights governs dynamic matrix administration or domain switching across objects and domain columns.",
    ],
    [
      "Which statements accurately compare access matrix implementations and revocation?",
      [
        "A global table stores <domain, object, rights-set> triples but can become large",
        "Access lists (ACLs) are stored per object, while capability lists associate capabilities with a domain",
        "Revoking from an ACL is generally direct, whereas revoking capabilities may use back-pointers, indirection, reacquisition, or keys",
        "Lock-key schemes match bit-pattern keys in a domain against locks on an object",
      ],
      [0, 1, 2, 3],
      "All four statements accurately describe the trade-offs and revocation mechanisms for global tables, ACLs, capability lists, and lock-key implementations.",
    ],
    [
      "How does Mandatory Access Control (MAC) differ from Discretionary Access Control (DAC)?",
      [
        "MAC assigns labels to subjects and objects and enforces a system policy that even root cannot circumvent",
        "DAC (such as standard UNIX permissions or Windows ACLs) relies on owners/admins setting permissions and can be bypassed by root",
        "SELinux and TrustedBSD/macOS provide MAC support",
        "MAC completely replaces the need for hardware memory protection",
      ],
      [0, 1, 2],
      "MAC enforces label-based policy that even root cannot bypass (used in SELinux, TrustedBSD, etc.), whereas DAC is discretionary and bypassable by root; hardware memory protection is still required.",
    ],
    [
      "How do POSIX.1e capabilities (used in Linux/Android) and mechanisms like SIP or seccomp-BPF help protect systems?",
      [
        "Capabilities split root privileges into fine-grained bits (such as CAP_NET_RAW) across permitted, effective, and inheritable sets",
        "Once a capability is revoked/dropped, it cannot be reacquired without re-granting",
        "SIP (macOS 10.11+) protects system files/paths even against root and restricts unsigned kernel extensions",
        "seccomp-BPF filters system calls (and arguments) much like a firewall for syscalls",
      ],
      [0, 1, 2, 3],
      "POSIX.1e-style capabilities break monolithic root power into narrower bits, while SIP, code signing, sandboxing, and seccomp-BPF add layered OS protections.",
    ],
    [
      "How does Java 2 / JVM protection enforce security via protection domains and stack inspection?",
      [
        "Classes are loaded into protection domains specifying permitted operations alongside load/run-time type safety",
        "Stack inspection checks permissions along the call stack when a privileged operation is requested, unless wrapped in a doPrivileged block",
        "doPrivileged lets trusted library code perform an authorized privileged action on behalf of a less-privileged caller without granting that caller full rights",
        "Java stack inspection disables all class encapsulation",
      ],
      [0, 1, 2],
      "The JVM combines type safety and protection domains with call-stack permission checks, using doPrivileged to scope privileged actions cleanly without exposing full rights to untrusted callers.",
    ],
  ],
});
