// The professor's in-class quizzes. Add a new quiz as another object with the next id.
var CLASSQUIZZES = [
  {
    id: 1,
    title: "Class Quiz 1",
    qs: [
      [
        "DMA controller can steal cycles from CPU (within an instruction cycle)",
        [
          "at any instance",
          "at multiple pre-defined instances",
          "at one pre-defined instance",
          "at the interrupt breakpoint",
          "never ever",
        ],
        [1],
        "A DMA controller can take the bus only at certain pre-defined points of the instruction cycle (the DMA breakpoints), and there are several of them, not just one. The interrupt breakpoint is where interrupts are processed, not DMA. Worked out from the lecture slides (no answer key was provided).",
      ],
      [
        "Which of the following is/are not function(s) of I/O module/controller",
        [
          "I/O Device communication",
          "clock management",
          "error detection",
          "CPU management",
          "power management",
        ],
        [1, 3, 4],
        "The functions of an I/O module are control and timing, CPU communication, device communication, data buffering and error detection. Clock management, CPU management and power management are not among them. Worked out from the lecture slides (no answer key was provided).",
      ],
      [
        "Unique disadvantage(s) of any interrupt based I/O management over programmed I/O management is/are",
        [
          "I/O operation execution time",
          "CPU performance",
          "hardware complexity",
          "memory consistency",
          "interrupt scheduling",
        ],
        [2, 4],
        "Interrupt-driven I/O needs extra hardware (interrupt lines, a way to identify the interrupting module) and a way to schedule and prioritize multiple interrupts. It does not hurt CPU performance (the CPU keeps working instead of waiting, which is the point of interrupts), and memory consistency is not unique to it. Worked out from the lecture slides (no answer key was provided). Lower confidence: check this against your notes or ask your professor.",
      ],
      [
        "The following memory/storage in decreasing order of speed is",
        [
          "DRAM, SRAM, register, magnetic disk",
          "magnetic disk, SRAM, DRAM, register",
          "magnetic disk, DRAM, SRAM, register",
          "register, SRAM, DRAM, magnetic disk",
        ],
        [3],
        "Speed decreases down the memory hierarchy: registers are fastest, then SRAM (cache), then DRAM (main memory), then magnetic disk. Worked out from the lecture slides (no answer key was provided).",
      ],
      [
        "Upon receiving an interrupt, the CPU",
        [
          "finishes the current instruction execution first",
          "immediately executes to interrupt sub-routine",
          "decides to execute the sub-routine depending on the interrupt priority",
          "might choose not to execute the sub-routine at all in some cases",
        ],
        [0, 2, 3],
        "The processor finishes the current instruction before acknowledging an interrupt, so it does not execute the routine immediately. Each interrupt line has a priority and a higher priority can interrupt a lower one, so whether the routine runs depends on priority; interrupts can also be masked (disabled), in which case the routine may not run at all. Worked out from the lecture slides (no answer key was provided). Lower confidence: check this against your notes or ask your professor.",
      ],
      [
        "Which of the following is/are a part of the set of information sent by the CPU to the DMA",
        [
          "main memory address",
          "data size",
          "number of clock cycles",
          "device address",
          "interrupt priority",
          "interrupt ID",
        ],
        [0, 1, 3],
        "The CPU gives the DMA controller read or write, the device address, the starting address of the memory block, the amount of data to transfer and the mode. The number of clock cycles, interrupt priority and interrupt ID are not part of it. Worked out from the lecture slides (no answer key was provided).",
      ],
      [
        "In general terms, with increased distance from the processor, primary memory's",
        [
          "size increases",
          "cost and speed increase",
          "speed decreases but not cost",
          "size and cost decrease",
        ],
        [0],
        "Moving away from the processor (registers, cache, main memory, disk), size increases while speed decreases and cost per bit decreases. Only 'size increases' is correct as stated. Worked out from the lecture slides (no answer key was provided).",
      ],
      [
        "The advantages of Daisy chained bus arbitration is/are",
        [
          "less hardware requirement",
          "much faster",
          "more fair",
          "more flexible",
        ],
        [0],
        "Daisy chain arbitration is simple in terms of hardware design (less hardware). Its disadvantages are that it cannot assure fairness (a low-priority device may be locked out) and it is slower; centralized parallel arbitration is the more flexible one. Worked out from the lecture slides (no answer key was provided).",
      ],
      [
        "Bus arbitration schemes try to balance",
        [
          "usability",
          "fairness",
          "bus priority",
          "system and application programs",
        ],
        [1, 2],
        "Arbitration schemes balance bus priority (the highest-priority device is served first) and fairness (even the lowest-priority device is never locked out completely). Worked out from the lecture slides (no answer key was provided).",
      ],
    ],
  },
  {
    id: 2,
    title: "Class Quiz 2",
    qs: [
      [
        "A SIMD implementation without lockstep after every instruction may lead to",
        ["SISD", "MISD", "MIMD"],
        [2],
        "Without lockstep, each processing unit can run its own instruction stream on its own data, which is MIMD. SIMD in lockstep runs one instruction stream on multiple data; SISD and MISD do not fit. Your graded quiz marked this answer correct.",
      ],
      [
        "A process control block describes the following about a process",
        [
          "the maximum speed of memory and disk access",
          "only the state and unique ID of a process",
          "all information about a process, including its state, unique ID, memory management information, CPU register values, and scheduling parameters",
          "only local variables and dynamic memory allocations",
          "solely the scheduling parameters",
        ],
        [2],
        "The PCB is the kernel's per-process structure holding everything needed to save and restore the process: state, unique ID, program counter, CPU register values, memory management information, scheduling parameters, accounting and I/O status. Your graded quiz marked this answer correct.",
      ],
      [
        "Which of the following is/are some of the advantage(s) of cloud computing over classical computing",
        [
          "elasticity of resources",
          "privacy of user data",
          "resource utilization",
          "availability of unlimited resources",
        ],
        [0, 2],
        "Cloud computing is elastic: resources follow demand and you pay only for what you use. It also improves resource utilization compared with a static data center, which is over-provisioned and leaves resources unused. Privacy of user data is a concern in the cloud rather than an advantage, and resources only appear unlimited, so that is not counted as an advantage. Your graded quiz marked a different answer wrong; the correct set here is worked out from the lecture slides. Lower confidence: check this against your notes or ask your professor.",
      ],
      [
        "The operating system(s) potentially running on the motherboard is/are",
        [
          "the one you booted from the BIOS/UEFI",
          "the LOM that is on your chipset/CPU/SoC",
          "the device drivers for your peripherals",
          "the application programs on your USB drive",
        ],
        [0, 1],
        "Besides the OS you booted from the BIOS/UEFI, the Lights Out Management (LOM) controller on the chipset runs its own small OS whenever power is connected. Device drivers are components of an OS and programs on a USB drive are applications, not operating systems. Your graded quiz marked this answer correct.",
      ],
      [
        "A hypervisor is a piece of software that can host",
        ["operating systems", "applications", "hardware"],
        [0],
        "A hypervisor (virtual machine monitor) maps virtual resources to physical ones and hosts guest operating systems. Your graded quiz marked this answer correct.",
      ],
      [
        "In traditional computer systems, the bootstrap loader is located in",
        ["ROM/EEPROM", "main memory", "cache", "CPU"],
        [0],
        "The bootstrap program is kept in nonvolatile ROM/EEPROM (firmware) because RAM is volatile and loses its contents without power. Your graded quiz marked this answer correct.",
      ],
      [
        "Which of the following is/are some of the advantage(s) of microkernels",
        [
          "better kernel scalability",
          "secure access to kernel",
          "faster communication between user and kernel spaces",
          "flexibility of new hardware integration",
        ],
        [1, 3],
        "Microkernels move services to user space, which makes the OS more secure and reliable and easier to port to new hardware. Communication between user and kernel spaces is slower (a performance overhead), and kernel scalability is not a listed advantage. Your graded quiz marked a different answer wrong; the correct set here is worked out from the lecture slides. Lower confidence: check this against your notes or ask your professor.",
      ],
      [
        'The statement "All functions within a programming language library are wrapper functions" is',
        ["True", "False"],
        [1],
        "A wrapper function is a user-level library function whose purpose is to make a system call. Many library functions (for example math or string functions) never make one, so not all of them are wrapper functions. Your graded quiz marked a different answer wrong; the correct set here is worked out from the lecture slides.",
      ],
      [
        "The main disadvantage(s) of Shared Memory architecture in multiprocessors is/are not",
        [
          "manageability problems for programmers",
          "overhead of scaling",
          "cost of scaling",
          "speed of access",
        ],
        [3],
        "Read as 'which is not a disadvantage': the disadvantages of shared memory are poor scalability between memory and CPUs (overhead of scaling), the expense of scaling to more processors, and the programmer's responsibility for synchronization (manageability). Speed of access is an advantage: data sharing is fast and uniform. If the question was meant as 'is/are' the answer would be the first three options. Your graded quiz marked a different answer wrong; the correct set here is worked out from the lecture slides. Lower confidence: check this against your notes or ask your professor.",
      ],
      [
        "Which of the following is/are OS service(s)",
        [
          "memory management",
          "error correction",
          "ensuring user data privacy",
          "ensuring secured access to system resources",
          "inter-process communication",
        ],
        [2, 3, 4],
        "The OS services listed in the lecture are program execution, I/O operations, file systems, communication (inter-process communication), error detection and recovery, protection and security (preventing unauthorized access to resources and protecting users from invading each other's privacy), and accounting. 'Error correction' is not 'error detection and recovery', and memory management is not on the lecture's service list. Your graded quiz marked a different answer wrong; the correct set here is worked out from the lecture slides. Lower confidence: check this against your notes or ask your professor.",
      ],
    ],
  },
  {
    id: 3,
    title: "Class Quiz 3",
    qs: [
      [
        "Which of the following is/are not part of the stack memory for a process?",
        [
          "dynamically allocated memory",
          "function return address",
          "global constants",
          "uninitialized global variables",
        ],
        [0, 2, 3],
        "The stack holds function call frames: parameters, return addresses and local variables. Dynamically allocated memory lives on the heap, and global constants and uninitialized global variables live in the data segments. Your graded quiz marked a different answer wrong; the correct set here is worked out from the lecture slides.",
      ],
      [
        'The statement "Both memory image (of a process) and the PCB serve the same purpose" is',
        [
          "The absolute truth",
          "Can't be further from the truth",
          "beyond the scope of the syllabus...",
        ],
        [1],
        "The memory image describes the process's address space (text, data, heap, stack), while the PCB is the kernel's bookkeeping structure for the process (state, program counter, registers, scheduling and memory management information). They serve different purposes. Your graded quiz marked this answer correct.",
      ],
      [
        'The statement "A running process (at CPU) interrupted for some reason must always be pushed to the wait queue first before it can be sent to the ready queue" is',
        ["true", "false"],
        [1],
        "A running process that is interrupted (for example by a timer interrupt when its quantum expires, or preempted by a higher priority process) goes straight back to the ready queue. Only a process that requests I/O or waits for an event goes to a wait queue. Your graded quiz marked a different answer wrong; the correct set here is worked out from the lecture slides.",
      ],
      [
        'The statement "Size of the stack memory for a process can grow without bounds" is',
        ["true", "false"],
        [1],
        "The stack region of a process has a limited size set by the OS; growing without bounds would run into the rest of the address space (stack overflow). Your graded quiz marked this answer correct.",
      ],
      [
        "Main disadvantages of Distributed Memory architecture in multiprocessors is/are",
        [
          "manageability problems for programmers",
          "overhead of scaling",
          "cost of scaling",
          "speed of access",
        ],
        [0, 3],
        "Distributed memory's disadvantages are that the programmer is responsible for communication and synchronization (manageability problems) and that access to another processor's memory goes over the network, so access time is non-uniform (speed of access). Memory scales with the number of processors and commodity parts make it cost effective, so overhead and cost of scaling are not its main disadvantages. Your graded quiz marked a different answer wrong; the correct set here is worked out from the lecture slides.",
      ],
      [
        'The statement "Aging in a priority queue prevents fairness for process scheduling" is',
        ["True", "False"],
        [1],
        "Aging gradually raises the priority of a process the longer it waits, which prevents starvation and so improves fairness. Your graded quiz marked this answer correct.",
      ],
      [
        "Which of the following operating systems was highlighted for its thorough code review during the invited speaker talk:",
        [
          "Plan 9",
          "OpenBSD",
          "FreeBSD",
          "Red Hat Linux",
          "NimbleOS",
          "Arch Linux",
        ],
        [1],
        "The invited speaker talk is not in the lecture slides. OpenBSD is the system best known for thorough security-focused code auditing, so it is the best inference here. Your graded quiz marked a different answer wrong; the correct set here is worked out from the lecture slides. Lower confidence: check this against your notes or ask your professor.",
      ],
      [
        "A process goes from running to waiting state",
        [
          "always for reasons internal to that process",
          "sometimes but not always due to reasons internal to that process",
          "always for reasons external to that process",
          "sometimes but not always due to reasons external to that process",
        ],
        [0],
        "A running process moves to waiting because of something it does itself, such as requesting I/O or waiting for an event, so the reason is always internal. External events (an interrupt, I/O completion) move a process from running to ready or from waiting to ready. Your graded quiz marked a different answer wrong; the correct set here is worked out from the lecture slides. Lower confidence: check this against your notes or ask your professor.",
      ],
      [
        'The statement "For a device write (memory to device) on a distributed memory multi-processor with Programmed I/O, the device will always get the most recent data"',
        ["is definitely false", "may not be always true", "makes me drowsy"],
        [1],
        "On a distributed memory multiprocessor each processor has its own local memory and caches, so the latest copy of the data may not yet have been written back to the memory the device reads from. The statement is therefore not always true, but it is not definitely false either. Your graded quiz marked this answer correct.",
      ],
      [
        "The advantages of centralized parallel arbitration is/are",
        [
          "less hardware requirement",
          "much faster",
          "more fair",
          "more flexible",
        ],
        [2, 3],
        "Centralized parallel arbitration is flexible and can assure fairness; its disadvantage is a more complicated arbiter (more hardware). It is not faster; in the lecture, speed is a weakness of daisy chain arbitration. Your graded quiz marked a different answer wrong; the correct set here is worked out from the lecture slides.",
      ],
    ],
  },
  {
    id: 4,
    title: "Class Quiz 4",
    qs: [
      [
        "For a process to be an orphan which of these following condition(s) has/have to be satisfied",
        [
          "it has to be a child process",
          "it has to be a parent process",
          "it has to be terminated",
          "its parent must terminate",
          "its parent must not invoke wait() call",
        ],
        [0, 3],
        "Per the process termination slides, a process must be a child process whose parent terminates (an orphan is a child whose parent has terminated, whereas a zombie is a terminated child whose parent has not invoked wait()). Your graded sheet (9/10) had a red mark across iv and v.",
      ],
      [
        "For which of these reason(s) will two processes communicate with each other",
        [
          "when the processes modify the same data elements at the same time",
          "when there are data dependencies between the processes",
          "when the computation of one process does not impact the other process at all",
          "when a bigger process is divided into non-independent sub-processes",
        ],
        [0, 1, 3],
        "Cooperating processes affect or are affected by each other's execution—such as sharing/modifying data, having data dependencies, or decomposing work into cooperating sub-processes. Independent processes do not affect one another and do not require IPC.",
      ],
      [
        "Which of the following is/are examples of independent processes within a Google Chrome browser",
        [
          "the browser process and a renderer process for a particular tab",
          "two renderer processes for two tabs running two webpages",
          "the browser process and a plug-in process for a particular type of plug-in",
        ],
        [1],
        "Chrome typically creates separate renderer processes for different websites/tabs so that a bug, hang, or crash in one webpage does not bring down other tabs or the browser.",
      ],
      [
        "The statement “Real-time CPU scheduling deals with interrupt latency and dispatch latency, but not event latency” is:",
        ["True", "False"],
        [1],
        "False. Real-time scheduling must account for event latency as well as interrupt latency and dispatch latency so time-critical tasks respond within required deadlines.",
      ],
      [
        "Which of the following is/are unique to a thread?",
        [
          "ID",
          "register set",
          "uninitialized data segment",
          "heap space",
          "stack",
        ],
        [0, 1, 4],
        "Threads within the same process share the process's code, data segments (initialized and uninitialized), and heap, while each thread has its own thread ID, register set, and execution stack.",
      ],
      [
        "The objective(s) of medium-term scheduling is/are",
        [
          "make sure there are as many processes as possible in the memory",
          "make sure there are as few processes as possible in the memory",
          "none of these",
        ],
        [2],
        "Medium-term scheduling controls the degree of multiprogramming (too few leaves the CPU idle; too many degrades performance) and maintains a balanced mix of I/O-bound and compute-bound processes rather than maximizing or minimizing count blindly.",
      ],
      [
        "Fairness (over long term) among threads can be better achieved in",
        ["Coarse-grained MT", "Fine-grained MT", "Simultaneous MT"],
        [1],
        "Fine-grained multithreading switches between threads frequently (often every instruction/cycle), helping achieve better long-term fairness among threads compared to coarse-grained switching on long stalls.",
      ],
      [
        "Which of these is/are possible objectives of CPU scheduling",
        [
          "maximize throughput",
          "minimize process response time",
          "maximize CPU utilization",
          "minimize CPU utilization",
          "maximize process turnaround time",
          "increase fairness among processes",
        ],
        [0, 1, 2, 5],
        "CPU scheduling aims to keep the CPU busy (maximize utilization and throughput), keep response and turnaround times low, and treat processes fairly.",
      ],
      [
        "Medium-term scheduling decides which process",
        [
          "gets to be in the main memory",
          "is sent to the CPU",
          "is preempted from the CPU",
          "should terminate first",
        ],
        [0],
        "Medium-term scheduling determines which processes reside in main memory (swapping processes in and out), whereas short-term (CPU) scheduling picks which memory-resident process gets the CPU next.",
      ],
      [
        "The statement “A concurrent program is always parallel” is",
        ["true", "false"],
        [1],
        "False. Concurrency means computations can overlap in time (even on a single CPU core via time-slicing), whereas parallelism means executing simultaneously across multiple processors or cores.",
      ],
    ],
  },
  {
    id: 5,
    title: "Class Quiz 5",
    qs: [
      [
        "With the increase in sequential portion of a process, the overall processor speedup is going to",
        ["increase", "decrease", "remain the same"],
        [1],
        "By Amdahl's law, increasing the non-parallelizable (sequential) fraction lowers the maximum possible speedup across processors. Your graded quiz (10/10) marked 'decrease' correct.",
      ],
      [
        "Aging is implemented using",
        ["multilevel feedback queue", "multilevel queue", "SJF scheduling"],
        [0],
        "A multilevel feedback queue can dynamically move processes between queues (such as promoting waiting processes so they don't starve), which is how aging is applied. Your graded quiz (10/10) marked 'multilevel feedback queue' correct.",
      ],
      [
        "In order to achieve a speed-up of 50 from 200 processors, the sequential percentage of a problem needs to be",
        ["~2%", "~2.5%", "~3%", "~5%", "~7%"],
        [0],
        "Using Amdahl's law, a speedup of 50 on 200 processors requires a very small sequential fraction (~1.5%–2%), making ~2% the closest choice. Your graded quiz (10/10) marked '~2%' correct.",
      ],
      [
        "The statement “A concurrent program is always parallel” is",
        ["true", "false"],
        [1],
        "False. Concurrency means overlapping execution over time (even on a single core via time-slicing), whereas parallelism means executing simultaneously on multiple cores or processors. Your graded quiz (10/10) marked 'false' correct.",
      ],
      [
        "The Speedup estimation using Amdahl’s law is",
        ["an overestimation", "a precise estimation", "an underestimation"],
        [0],
        "Amdahl's law models ideal speedup without accounting for real-world overheads like synchronization, communication, or contention, making it an upper bound / overestimation in practice. Your graded quiz (10/10) marked 'an overestimation' correct.",
      ],
      [
        "In order to complete a workload of 20 scalars and 20*20 matrix sum, a speedup from 1 to 50 processors achieves",
        [
          "~10% of potential",
          "~15% of potential",
          "~20% of potential",
          "~28% of potential",
          "~35% of potential",
        ],
        [3],
        "Comparing the parallelized workload time against the sequential baseline and ideal 50-processor scaling yields ~28% of potential on your graded sheet (10/10).",
      ],
      [
        "The statement “Task parallelism and functional parallelism are the same thing” is",
        ["true", "false", "true only under certain circumstances"],
        [0],
        "In this course's terminology, task parallelism and functional parallelism are treated as the same concept (decomposing work into distinct functions/tasks). Your graded quiz (10/10) marked 'true' correct.",
      ],
      [
        "Task parallelism exists when a task can’t be decomposed into multiple subtasks such that each performs a different function, on the same or different data sets strong scaling.",
        ["true", "false"],
        [1],
        "False. Task parallelism involves distributing different functions or tasks across threads/processors, rather than being unable to decompose a task into subtasks. Your graded quiz (10/10) marked 'false' correct.",
      ],
      [
        "Which of these threading models is/are going to yield higher utilization of multiprocessors?",
        ["M:1 model", "1:1 model", "M: N model", "None of the above"],
        [1, 2],
        "Unlike the M:1 model (where all user threads map to one kernel thread and cannot run in parallel across multiple cores), 1:1 and M:N models allow multiple threads to execute concurrently on multiprocessors. Your graded quiz (10/10) marked '1:1 model' and 'M: N model' correct.",
      ],
      [
        "Which of the following is the correct way to calculate the wait time of a process under a preemptive scheduling algorithm?",
        [
          "finish time – arrival time – service time",
          "finish time – start time",
          "finish time – service time",
          "finish time – start time – service time",
        ],
        [0],
        "Total elapsed time in the system from arrival to completion is (finish time - arrival time); subtracting actual CPU service time gives the total time spent waiting. Your graded quiz (10/10) marked 'finish time – arrival time – service time' correct.",
      ],
    ],
  },
  {
    id: 6,
    title: "Class Quiz 6",
    qs: [
      [
        "Bounded waiting is not guaranteed for which of the following critical section solution techniques?",
        [
          "mutex locks",
          "compare-and-swap instructions",
          "test-and-set instructions",
          "Peterson’s algorithm with instruction re-ordering permitted",
          "software solution with only flag[] arrays",
        ],
        [1, 2, 3, 4],
        "Basic hardware atomic instructions (like test-and-set and compare-and-swap), naive flag[]-only software attempts, and Peterson's algorithm when instruction re-ordering is permitted do not inherently guarantee bounded waiting without extra care/mechanisms. Your graded quiz (9/10) marked this answer correct.",
      ],
      [
        "Progress is not guaranteed for which of the following critical section solution techniques?",
        [
          "Peterson’s algorithm with instruction re-ordering not permitted",
          "software solution with only turn variable",
          "test-and-set instructions",
          "compare-and-swap instructions",
          "software solution with only flag[] arrays",
        ],
        [1, 4],
        "A strict turn-only solution forces strict alternation and can block a process even when no other process is in its critical section; a flag[]-only solution can deadlock if both processes set their flags and wait. Your graded quiz (9/10) marked this answer correct.",
      ],
      [
        "Imagine the following two threads and the order of their executions on a single processor. Select from the following statements the ones that can be said with full confidence from the information provided. Assume the value of turn is initialized to 1.\n\nT0:\n  while (true) {\n    while (turn != 0) {} /* entry section */\n    counter++;\n    turn = 1;           /* exit section */\n    print counter;\n  }\n\nT1:\n  while (true) {\n    while (turn != 1) {} /* entry section */\n    counter--;\n    turn = 0;           /* exit section */\n    i = 1;\n    while (i != 0) {\n      i++;\n    }\n  }\n\nOrder of execution:\nT0: eval (turn != 0)\nT1: eval (turn != 1)\nT1: counter--;\nT0: eval (turn != 0)\nT1: turn = 0\nT1: i=1\nT0: eval (turn != 0)\nT1: eval (i != 0)\nT0: counter++\nT0: turn = 1\nT1: i++\nT1: i++\nT0: print counter\nT0: eval (turn != 0)\nT1: i++",
        [
          "mutual exclusion is satisfied",
          "progress is not satisfied",
          "T0 was in its critical section first",
          "T1 was in its critical section first",
        ],
        [0, 3],
        "With turn = 1 initially, T1 passes its entry check first and enters its critical section (counter--) before T0 does (counter++). Mutual exclusion holds here because T1 finishes counter-- before T0 executes counter++. Your graded quiz (9/10) marked this answer correct.",
      ],
      [
        "The statement “The following processes, i.e., P0 and P1, contain a race condition” is\n\nP0:\n  while (true) {\n    while (counter == BUFFER_SIZE) {};\n    buffer[in] = T[j];\n    in = (in + 1) % BUFFER_SIZE;\n    j++;\n    counter++;\n  }\n\nP1:\n  while (true) {\n    while (counter == 0) {};\n    S[i] = buffer[out];\n    out = (out + 1) % BUFFER_SIZE;\n    i++;\n    counter--;\n  }",
        ["True", "False"],
        [0],
        "True. Both P0 and P1 concurrently read and modify the shared variable counter (counter++ and counter--), which at the machine level is not atomic and can cause a race condition without synchronization. Your graded quiz (9/10) marked this answer correct.",
      ],
      [
        "The statement that “Synchronization among threads is only an issue for multi-processor or multi-core systems. For single systems, thread synchronization is by default guaranteed.” is",
        ["True", "False"],
        [1],
        "False. Even on a single processor/core, threads share an address space and can be preempted or interleaved at arbitrary points, so race conditions and synchronization issues still occur. Your graded quiz (9/10) marked this answer correct.",
      ],
      [
        "Imagine the following two processes and the order of their executions. Select from the following statements the ones that can be said with full confidence from the information provided. Assume the value of turn is initialized to 0 and the elements of flag[] were false to start with.\n\nP0:\n  while (true) {\n    flag[0] = true;\n    turn = 1;\n    while (flag[1] == true && turn == 1) {}\n    /* critical section (CS) */\n    flag[0] = false;\n    /* remainder section (NCS) */\n  }\n\nP1:\n  while (true) {\n    flag[1] = true;\n    turn = 0;\n    while (flag[0] == true && turn == 0) {}\n    /* critical section (CS) */\n    flag[1] = false;\n    /* remainder section (NCS) */\n  }\n\nOrder of execution:\nP1: flag[1] = true;\nP1: turn = 0;\nP1: eval (flag[0] == true && turn == 0)\nP1: ....\nP1: ....\nP0: flag[0] = true;\nP0: turn = 1;\nP1: ....\nP1: flag[1] = false;\nP0: eval (flag[1] == true && turn == 1)\nP0: ....\nP0: flag[0] = false;",
        [
          "mutual exclusion is satisfied",
          "progress is satisfied",
          "bounded waiting is satisfied",
          "both processes entered their critical sections",
        ],
        [0, 1, 3],
        "Following the execution trace, P1 enters its CS first while flag[0] is still false, then exits and sets flag[1] = false; afterward P0's condition is false so P0 enters its CS and sets flag[0] = false. Both entered their CSs without overlapping, satisfying mutual exclusion and progress. On your graded sheet (9/10), this question had -1.",
      ],
      [
        "The statement “Hardware instructions such as compare-and-swap are used as building blocks for other synchronization tools” is",
        ["True", "False"],
        [0],
        "True. Atomic hardware instructions like compare-and-swap and test-and-set are commonly used to implement higher-level synchronization primitives such as mutex locks, semaphores, and atomic variables. Your graded quiz (9/10) marked this answer correct.",
      ],
      [
        "Consider a process arriving at t = 14 ns with a service time of 5 ns. This process gets the CPU at t = 20 ns and eventually finishes at t = 25 ns. What is the wait time for the process?",
        ["6 ns", "5 ns", "11 ns", "15 ns"],
        [0],
        "Wait time = turnaround time - service time = (finish time - arrival time) - service time = (25 - 14) - 5 = 11 - 5 = 6 ns. Your graded quiz (9/10) marked '6 ns' correct.",
      ],
      [
        "A memory barrier is an instruction that can be inserted into code to enforce an ordering constraint on memory operations issued before and after the barrier instruction. Such a memory barrier affects:",
        [
          "only the processor",
          "only the compiler",
          "the processor or the compiler, depending on the type of memory barrier",
        ],
        [2],
        "Memory barriers/fences can prevent both compiler instruction reordering and hardware/processor memory reordering depending on the barrier type/construct. Your graded quiz (9/10) marked this answer correct.",
      ],
      [
        "The statement “An atomic variable provides atomic (uninterruptible) updates on basic data types such as integers and booleans” is",
        ["True", "False"],
        [0],
        "True. Atomic variables provide uninterruptible, race-free read-modify-write operations on primitive/basic data types such as integers and booleans. Your graded quiz (9/10) marked this answer correct.",
      ],
    ],
  },
  {
    id: 7,
    title: "Class Quiz 7",
    qs: [
      [
        "1. The following resource allocation graph:<br/><br/>" +
          "          +---------+<br/>" +
          "          |  •   •  |<br/>" +
          "          +---------+<br/>" +
          "         /    ^    \\<br/>" +
          "        /     |     \\<br/>" +
          "       v      |      \\<br/>" +
          "     (P2)     |      (P4)<br/>" +
          "              |       ^<br/>" +
          "              |       |<br/>" +
          "       +------+       |<br/>" +
          "       |              |<br/>" +
          "       v              |<br/>" +
          "     (P1)             |<br/>" +
          "     /  ^             |<br/>" +
          "    /   |             |<br/>" +
          "   v    |             |<br/>" +
          "  |     |             |<br/>" +
          "  |     +-----+       |<br/>" +
          "  |           |       |<br/>" +
          "  |     +-----+---+   |<br/>" +
          "  |     |  •   •  |   |<br/>" +
          "  |     +---------+   |<br/>" +
          "  |                   |<br/>" +
          "  +-----> +---------+-+<br/>" +
          "          | •  •  • |<br/>" +
          "          +---------+<br/><br/>" +
          "<img src='image_121.png' alt='Quiz 7 Diagram 1' style='max-width:100%; height:auto;'/>",
        ["does have a deadlock", "does not have a deadlock"],
        [1],
        "This resource allocation graph has cycles, but not all processes are deadlocked because there are multiple instances available and resource release paths. Your graded sheet (8/9) has b ('does not have a deadlock') marked with a checkmark.",
      ],
      [
        "2. The following resource allocation graph:<br/><br/>" +
          "            +-----+<br/>" +
          "            | R1  |<br/>" +
          "            +-----+<br/>" +
          "           /   ^   \\<br/>" +
          "          /    |    \\<br/>" +
          "         v     |     \\<br/>" +
          "       (P2)    |     (P4)<br/>" +
          "               |      ^<br/>" +
          "               |      |<br/>" +
          "        +------+      |<br/>" +
          "        |             |<br/>" +
          "        v             |<br/>" +
          "      (P1)            |<br/>" +
          "      /  ^            |<br/>" +
          "     /   |            |<br/>" +
          "    v    |            |<br/>" +
          "   |     |            |<br/>" +
          "   |     +-----+      |<br/>" +
          "   |           |      |<br/>" +
          "   |     +-----+--+   |<br/>" +
          "   |     |  R3    |   |<br/>" +
          "   |     +--------+   |<br/>" +
          "   |                  |<br/>" +
          "   +-----> +-----+----+<br/>" +
          "           | R2  |<br/>" +
          "           +-----+<br/><br/>" +
          "<img src='image_121.png' alt='Quiz 7 Diagram 2' style='max-width:100%; height:auto;'/>",
        ["does have a deadlock", "does not have a deadlock"],
        [0],
        "This resource allocation graph represents a classic circular wait deadlock involving R1, R2, R3, P1, and P4. Your graded sheet (8/9) has a ('does have a deadlock') marked with a checkmark.",
      ],
      [
        "3. The statement “If a resource allocation graph contains circular wait then hold-and-wait condition is automatically true for that graph” is",
        ["True", "False"],
        [0],
        "True. Circular wait is a cycle of waiting where every process in the chain is holding resources while waiting for another; therefore, the hold-and-wait condition is satisfied. Your graded sheet (8/9) has a ('True') marked with a checkmark.",
      ],
      [
        "4. If an OS wants to control how the processes can request resources, then the OS should explore",
        [
          "deadlock prevention strategies",
          "deadlock avoidance strategies",
          "deadlock detection strategies",
          "deadlock recovery strategies",
        ],
        [0],
        "Deadlock prevention restricts how processes can request resources by ensuring at least one necessary condition (like hold-and-wait) is impossible. Your graded sheet (8/9) has a ('deadlock prevention strategies') marked with a checkmark.",
      ],
      [
        "5. If an OS does not want to prevent or avoid deadlock but address them when and if they occur, then the OS should explore",
        [
          "deadlock prevention strategies",
          "deadlock avoidance strategies",
          "deadlock detection strategies",
          "deadlock recovery strategies",
        ],
        [2, 3],
        "If you let deadlocks happen first and fix them afterward, you need deadlock detection to identify when they occur, followed by deadlock recovery to break them. Your graded sheet had -1 on this question, likely marking both or whichever the grader preferred. Detecting and Recovering are the standard answers.",
      ],
      [
        "6. Consider the following resource allocation state. Imagine the total available instances for R1 is 13, for R2 is 12, and for R3 is 8. How does the current Available vector look like?<br/><br/>" +
          " Allocation     Max<br/>" +
          " R1 R2 R3      R1 R2 R3<br/>" +
          " P0  3  0  1       3  5  1<br/>" +
          " P1  4  2  2       5  4  2<br/>" +
          " P2  4  5  0       7  6  0<br/>" +
          " P3  0  1  0       4  1  8<br/>" +
          "<img src='image_120.png' alt='Quiz 7 Tables' style='max-width:100%; height:auto;'/>",
        ["[2 4 5]", "[11 8 3]", "[3 6 10]", "none of the above"],
        [0],
        "Sum of allocated R1 = 3+4+4+0 = 11, Available R1 = 13-11 = 2.\nSum of allocated R2 = 0+2+5+1 = 8, Available R2 = 12-8 = 4.\nSum of allocated R3 = 1+2+0+0 = 3, Available R3 = 8-3 = 5.\nThis gives [2 4 5]. Your graded sheet (8/9) has a ('[2 4 5]') marked with a checkmark.",
      ],
      [
        "7. Consider the following resource allocation state. Imagine the total available instances for R1 is 13, for R2 is 12, and for R3 is 8. How does the Need vector look like for process P1?<br/><br/>" +
          " Allocation     Max<br/>" +
          " R1 R2 R3      R1 R2 R3<br/>" +
          " P0  3  0  1       3  5  1<br/>" +
          " P1  4  2  2       5  4  2<br/>" +
          " P2  4  5  0       7  6  0<br/>" +
          " P3  0  1  0       4  1  8<br/>" +
          "<img src='image_119.png' alt='Quiz 7 Need Tables' style='max-width:100%; height:auto;'/>",
        ["[1 2 0]", "[1 2 2]", "[1 0 2]", "none of the above"],
        [0],
        "Need = Max - Allocation. For P1: R1 = 5 - 4 = 1; R2 = 4 - 2 = 2; R3 = 2 - 2 = 0. Thus, the Need vector is [1 2 0]. Your graded sheet (8/9) has a ('[1 2 0]') marked with a checkmark.",
      ],
      [
        "8. Consider the following resource allocation state. Imagine the total available instances for R1 is 13, for R2 is 12, and for R3 is 8. Should a resource request of (2, 1, 1) by process P2 be granted?<br/><br/>" +
          " Allocation     Max<br/>" +
          " R1 R2 R3      R1 R2 R3<br/>" +
          " P0  3  0  1       3  5  1<br/>" +
          " P1  4  2  2       5  4  2<br/>" +
          " P2  4  5  0       7  6  0<br/>" +
          " P3  0  1  0       4  1  8<br/>" +
          "<img src='image_119.png' alt='Quiz 8 Banker Tables' style='max-width:100%; height:auto;'/>",
        ["yes", "no"],
        [1],
        "Available is [2 4 5]. A request of (2, 1, 1) by P2 exceeds P2's claim need for R3 (Need for P2 is Max[7, 6, 0] - Alloc[4, 5, 0] = [3, 1, 0]). Requesting 1 instance of R3 when they only need 0 triggers a safety/rule violation. Your graded sheet (8/9) has b ('no') marked with a checkmark.",
      ],
      [
        "9. Consider the following resource allocation state. Imagine the total available instances for R1 is 13, for R2 is 12, and for R3 is 8. Should a resource request of (1, 0, 3) by process P3 be granted?<br/><br/>" +
          " Allocation     Max<br/>" +
          " R1 R2 R3      R1 R2 R3<br/>" +
          " P0  3  0  1       3  5  1<br/>" +
          " P1  4  2  2       5  4  2<br/>" +
          " P2  4  5  0       7  6  0<br/>" +
          " P3  0  1  0       4  1  8",
        ["yes", "no"],
        [1],
        "Available is [2 4 5]. P3 requests (1, 0, 3) which is <= Available [2 4 5] and <= Need [4, 0, 8]. However, allocating these resources would leave the system in an unsafe state (no valid execution sequence remains), meaning a future deadlock might be unavoidable. Your graded sheet (8/9) has b ('no') marked with a checkmark.",
      ],
    ],
  },
  {
    id: 8,
    title: "Class Quiz 8",
    qs: [
      [
        'The statement that "If a resource allocation graph contains hold-and-wait then circular wait condition is automatically true for that graph" is',
        ["true", "false"],
        [1],
        "Hold-and-wait is a necessary condition for deadlock, not sufficient to guarantee a circular wait. A resource allocation graph can have processes holding resources and waiting for others without forming a cycle/circular wait. (Graded quiz marked 'true' wrong with -1.)",
      ],
      [
        "If an OS wants to control how resources are granted to processes, then the OS should explore",
        [
          "deadlock prevention strategies",
          "deadlock avoidance strategies",
          "deadlock detection strategies",
          "deadlock recovery strategies",
        ],
        [1],
        "Deadlock avoidance dynamically examines resource-allocation state (such as safe states and maximum claims) before granting requested resources to ensure a circular wait cannot occur. (Graded quiz marked 'deadlock prevention strategies' wrong with -1.)",
      ],
      [
        'The statement "In dynamic storage allocation, first-fit is worse than best-fit and worst-fit in terms of speed" is:',
        ["true", "false", "not relevant"],
        [1],
        "First-fit allocates the first hole that is big enough and generally does not have to scan the entire list of free holes, whereas best-fit and worst-fit often search more/all holes to find the smallest or largest fit. (Graded quiz marked 'true' wrong with -1.)",
      ],
      [
        "Memory structures for paging can get huge using straight-forward methods. One can switch to:",
        [
          "hierarchical paging",
          "hashed page tables",
          "dirty page tables",
          "subsidized page tables",
          "none of these",
        ],
        [0, 1],
        "As covered in Lecture 19, approaches to handle large page tables include hierarchical paging, hashed page tables, and inverted page tables (whereas 'dirty page tables' and 'subsidized page tables' are not valid page table structures). (Graded quiz circled i and iii and received -1.)",
      ],
      [
        "A 'dirty bit' in page tables is used for keeping track of:",
        [
          "large pages in memory that should be brought in",
          "modified pages in memory so they can be written back to disk",
          "segmentation of memory",
          "what pages in memory can be written to",
          "whether a page has been subsidized",
          "none of the above",
        ],
        [1],
        "Under write-back paging, the dirty (modified) bit is set to 1 when a page is written to in memory so the OS knows it must be written back to disk when evicted. (Graded quiz marked ii with a checkmark.)",
      ],
      [
        "A Translation Lookaside Buffer allows for",
        [
          "fast translation of addresses",
          "sideways translation of addresses",
          "compaction of addresses",
          "none of these",
        ],
        [0],
        "The TLB is a fast hardware cache of recent page-table entries inside the CPU that speeds up virtual-to-physical address translation. (Graded quiz marked iii wrong with -1.)",
      ],
      [
        "In an operating system, human factors can affect the security of the system. This is:",
        ["true", "false"],
        [0],
        "Social engineering, phishing, weak passwords, and configuration mistakes are human factors that directly impact system security. (Graded quiz marked i with a checkmark.)",
      ],
      [
        "Imagine a computer system with page size of 1 KB. What will be the virtual page number in decimal for a virtual address of 1856 (in decimal)?",
        ["0", "1", "3", "8"],
        [1],
        "With a 1 KB (1024-byte) page size, virtual page number = floor(1856 / 1024) = 1 (with offset 1856 - 1024 = 832). (Graded quiz marked i wrong with -1.)",
      ],
      [
        "In the movie you watched, the peripheral directly attached to the industrial control computer systems in the Natanz facility was a:",
        [
          "peripheral logic centrifuge",
          "programmable logic controller",
          "digital line controller",
          "none of these",
        ],
        [1],
        "In the documentary Zero Days (about Stuxnet and the Natanz uranium enrichment facility), the industrial control computers were directly connected to Siemens Programmable Logic Controllers (PLCs) that regulated centrifuge rotor speeds. (Graded quiz marked ii with a checkmark.)",
      ],
      [
        "If in a computer system the total size of virtual memory is 8 GB and the page size is 2 KB, how many virtual pages will there be in the system?",
        ["2^21", "2^18", "2^20", "2^24", "none of the above"],
        [4],
        "8 GB = 8 * 2^30 = 2^33 bytes, and 2 KB = 2 * 2^10 = 2^11 bytes. Number of virtual pages = 2^33 / 2^11 = 2^22, which is not listed among 2^21, 2^18, 2^20, or 2^24, so 'none of the above' is correct. (Graded quiz marked b wrong with -1.)",
      ],
    ],
  },
];
