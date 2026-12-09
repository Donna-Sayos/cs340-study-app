// Generated from CSCI340_Final_Practice.pdf + Lecture 21 & Lecture 23 slides
var FINAL_PRACTICE = {
  "intro": "160 topic-bank items (120 new, 40 old) plus three 40-point mock exams. Each mock has 30\npoints of new material and 10 of old material. Mock conceptual items deliberately revisit\nselected bank items; applied problems use new values. The old portion is based on Quizzes\n1–5, Exam 1 and HW2–4; older lecture decks and HW1 were not supplied. New topics use\nLectures 14B–22, Quizzes 6–8 and HW4–5. Questions are original adaptations; marked\nstudent answers are not treated as an answer key. Use binary memory units (KiB, MiB, GiB).\nAssume textbook sequential consistency for synchronization unless specified. For numerical\nexercises, show intermediate work. Answers are in a separate section; use each link and\nthen return.",
  "topics": [
    {
      "title": "Synchronization",
      "qs": [
        {
          "n": 1,
          "q": "A shared counter starts at 8. Two threads each read 8, increment locally and write 9. Is the result correct? Explain.",
          "a": "No. The expected result is 10; a lost update occurs because read-modify-write is not atomic."
        },
        {
          "n": 2,
          "q": "The statement “Synchronization is unnecessary on a single-core processor” is: (a) True; (b) False",
          "a": "False. Context switches can interleave operations on shared data."
        },
        {
          "n": 3,
          "q": "Identify the three requirements for a critical-section solution and distinguish them.",
          "a": "Mutual exclusion prevents simultaneous entry; progress prevents indefinite postponement of choosing an entrant; bounded waiting limits overtaking after a request."
        },
        {
          "n": 4,
          "q": "Which section requests permission to access shared data? Entry; (b) Exit; (c) Remainder; (d) Critical section",
          "a": "Entry. The critical section performs the protected operation."
        },
        {
          "n": 5,
          "q": "A thread is in its remainder section. Should it prevent another ready thread from entering an empty critical section?",
          "a": "No. That would violate progress."
        },
        {
          "n": 6,
          "q": "Two processes obtain the same next_available_pid before either updates it. Identify the problem and a remedy.",
          "a": "Race condition; protect the PID allocation operation with synchronization."
        },
        {
          "n": 7,
          "q": "Two threads each perform counter++ on a shared variable. Why is a single C statement insufficient to guarantee atomicity?",
          "a": "It may compile into separate load, increment and store operations."
        },
        {
          "n": 8,
          "q": "The statement “Mutual exclusion alone implies bounded waiting” is: (a) True; (b) False",
          "a": "False. A lock may prevent simultaneous entry while allowing starvation."
        },
        {
          "n": 9,
          "q": "A producer increments a shared count and a consumer decrements it. Both read 4 before writing. Give possible incorrect final values.",
          "a": "3 or 5, depending on the final write; the correct net count is 4."
        },
        {
          "n": 10,
          "q": "Distinguish starvation from a race condition.",
          "a": "Starvation is indefinite denial of service to a participant; a race condition makes results depend on timing of conflicting accesses."
        },
        {
          "n": 11,
          "q": "What is the purpose of the exit section?",
          "a": "Release permission or update synchronization state so another contender can enter."
        },
        {
          "n": 12,
          "q": "Can concurrency exist without simultaneous execution? Relate this to synchronization.",
          "a": "Yes. Interleaving on one processor is concurrent and still requires synchronization."
        }
      ]
    },
    {
      "title": "Software synchronization",
      "qs": [
        {
          "n": 13,
          "q": "Strict alternation uses only turn. P1 never wants entry, turn=1, and P0 is ready. Which requirement fails? Mutual exclusion; (b) Progress; (c) Atomicity; (d) None",
          "a": "Progress. P0 cannot enter although the critical section is free."
        },
        {
          "n": 14,
          "q": "True or false: strict alternation guarantees mutual exclusion under sequential consistency.",
          "a": "True. Only the process whose ID equals turn can enter."
        },
        {
          "n": 15,
          "q": "Both processes set their own flag true and then wait for the other flag to become false. What happens if both flags become true before either checks?",
          "a": "Both wait indefinitely; progress fails."
        },
        {
          "n": 16,
          "q": "For Peterson’s algorithm, what does flag[i] indicate?",
          "a": "Process i intends to enter its critical section."
        },
        {
          "n": 17,
          "q": "In Peterson’s algorithm, why does Pi set turn = j?",
          "a": "It yields priority to the other process when both want entry."
        },
        {
          "n": 18,
          "q": "Peterson: both flags true and turn = 0. Which process can enter?",
          "a": "P0. P1 waits because flag[0] is true and turn is 0."
        },
        {
          "n": 19,
          "q": "Peterson: flag[1]=false and turn=1. Can P0 enter? Yes; (b) No; (c) Only after P1 enters",
          "a": "Yes. Its waiting condition is false because flag[1] is false."
        },
        {
          "n": 20,
          "q": "Peterson: P0 sets flag[0], then turn=1; P1 sets flag[1], then turn=0. Who enters first if both subsequently evaluate their conditions?",
          "a": "P0, because the last assignment gives it priority."
        },
        {
          "n": 21,
          "q": "Explain why Peterson’s algorithm provides mutual exclusion under its textbook assumptions.",
          "a": "If both intend to enter, turn has only one value; the process that yielded last must wait until the other withdraws its flag."
        },
        {
          "n": 22,
          "q": "Explain why Peterson’s algorithm provides progress.",
          "a": "If only one is interested, the other flag is false; if both are interested, turn selects one."
        },
        {
          "n": 23,
          "q": "Explain bounded waiting in Peterson’s algorithm.",
          "a": "Once Pi has announced interest and yielded, Pj cannot repeatedly overtake it: Pj must set turn=i on reentry, allowing Pi to enter."
        },
        {
          "n": 24,
          "q": "True or false: ordinary Peterson code is guaranteed correct on every modern compiler and processor.",
          "a": "False. Memory ordering and visibility assumptions can fail without appropriate atomic operations and ordering."
        },
        {
          "n": 25,
          "q": "What does a memory barrier enforce?",
          "a": "Ordering constraints on memory operations across the barrier, according to its type."
        },
        {
          "n": 26,
          "q": "Can memory barriers affect the compiler as well as the CPU?",
          "a": "Yes. Compiler barriers constrain compiler reordering; hardware barriers constrain processor memory ordering."
        },
        {
          "n": 27,
          "q": "In Dekker’s algorithm, why may a process temporarily clear its own flag?",
          "a": "When the other has priority, withdrawing intent lets it enter, breaking the symmetric wait."
        },
        {
          "n": 28,
          "q": "Compare Dekker and Peterson with a flag-only algorithm.",
          "a": "Both use intent and a tie-breaking turn to resolve contention; the flag-only approach can leave both waiting."
        }
      ]
    },
    {
      "title": "Hardware synchronization",
      "qs": [
        {
          "n": 29,
          "q": "What does test-and-set return and what does it write?",
          "a": "Returns the old Boolean value and atomically sets the target true."
        },
        {
          "n": 30,
          "q": "A test-and-set lock is initially false. T0 executes the operation and T1 executes next. What do they receive?",
          "a": "T0 receives false and obtains the lock; T1 receives true and waits."
        },
        {
          "n": 31,
          "q": "Which properties are guaranteed by the basic test-and-set spinlock under textbook assumptions? Select all that apply. (a) Mutual exclusion; (b) Progress; (c) Bounded waiting",
          "a": "(a), (b). Bounded waiting is not guaranteed because a contender can repeatedly lose the race for the lock."
        },
        {
          "n": 32,
          "q": "CAS on x=12 expects 12 and replaces with 20. What is returned in the lecture’s CAS semantics?",
          "a": "12 is returned and x becomes 20."
        },
        {
          "n": 33,
          "q": "CAS on x=12 expects 7 and replaces with 20. What changes?",
          "a": "Nothing; the old value 12 is returned."
        },
        {
          "n": 34,
          "q": "Why are test-and-set and compare-and-swap hardware instructions useful?",
          "a": "Their indivisible updates allow higher-level synchronization tools to coordinate concurrent access."
        },
        {
          "n": 35,
          "q": "True or false: a basic CAS spinlock guarantees bounded waiting.",
          "a": "False. Repeated contention can starve one thread."
        },
        {
          "n": 36,
          "q": "Which of the following are true of atomic variables? Select all that apply. (a) Supported updates are indivisible; (b) Every sequence of operations on them is indivisible; (c) They can be built using CAS; (d) All ordinary C integers are atomic",
          "a": "(a), (c). A sequence of atomic operations is not necessarily atomic, and ordinary C integers do not automatically provide atomic read-modify-write."
        },
        {
          "n": 37,
          "q": "Does making two separate operations atomic make the whole pair atomic?",
          "a": "No. Another thread can execute between them unless the entire compound operation is protected."
        },
        {
          "n": 38,
          "q": "Explain acquire and release in a mutex.",
          "a": "Acquire obtains exclusive ownership or waits; release makes the lock available to another contender."
        },
        {
          "n": 39,
          "q": "Why can busy waiting be wasteful?",
          "a": "A waiting thread consumes CPU cycles repeatedly testing the lock instead of doing useful work."
        },
        {
          "n": 40,
          "q": "When might a spinlock be preferable to blocking?",
          "a": "For a short expected wait on a multiprocessor, avoiding context-switch overhead can be worthwhile."
        }
      ]
    },
    {
      "title": "Deadlock",
      "qs": [
        {
          "n": 41,
          "q": "Which are necessary conditions for deadlock? Select all that apply. (a) Mutual exclusion; (b) Hold-and-wait; (c) No preemption; (d) Circular wait; (e) Bounded waiting",
          "a": "(a), (b), (c), (d). Bounded waiting is a critical-section requirement, not a deadlock condition."
        },
        {
          "n": 42,
          "q": "The statement “Hold-and-wait automatically implies circular wait” is: (a) True; (b) False",
          "a": "False. A process may wait for another that is not waiting."
        },
        {
          "n": 43,
          "q": "The statement “Circular wait implies hold-and-wait in the standard model” is: (a) True; (b) False",
          "a": "True. Each cycle participant holds a resource and requests another."
        },
        {
          "n": 44,
          "q": "In a resource-allocation graph, what does P1 → R2 mean?",
          "a": "P1 requests an instance of R2."
        },
        {
          "n": 45,
          "q": "What does R2 → P1 mean?",
          "a": "An instance of R2 is allocated to P1."
        },
        {
          "n": 46,
          "q": "If a resource-allocation graph has no cycle, can it contain a deadlock?",
          "a": "No, under the standard graph model."
        },
        {
          "n": 47,
          "q": "Analyze this resource-allocation graph (each resource has one instance). P0 → R1 → P1 ↑ ↓ R0 ←────────┘ 1. 1. Does it contain deadlock? Which processes are affected?",
          "a": "Yes. P0 requests R1, which P1 holds; P1 requests R0, which P0 holds. Both are deadlocked."
        },
        {
          "n": 48,
          "q": "Resource R0 has two instances: one allocated to P0, one to P2. R1 has one instance allocated to P1. P0 requests R1 and P1 requests R0. P2 requests nothing. Draw the graph and decide whether the cycle guarantees deadlock.",
          "a": "No. P2 can finish and free its R0 instance; P1 can then finish and release R1, allowing P0 to finish. A cycle with multiple instances need not be deadlocked."
        },
        {
          "n": 49,
          "q": "Two workers hold different mutexes and each waits for the other’s mutex. Explain the deadlock and a prevention policy.",
          "a": "Neither can proceed; impose a consistent global lock acquisition order to eliminate circular wait."
        },
        {
          "n": 50,
          "q": "A policy requires a process to obtain all resources before beginning. Which condition is eliminated and what is a drawback?",
          "a": "Hold-and-wait; resources may be held unnecessarily and starvation is possible."
        },
        {
          "n": 51,
          "q": "A process must release its resources if its next request cannot be granted. Which condition is targeted?",
          "a": "No preemption, by allowing resources to be reclaimed or surrendered before completion."
        },
        {
          "n": 52,
          "q": "Distinguish prevention, avoidance, detection and recovery.",
          "a": "Prevention restricts requests to rule out a necessary condition; avoidance checks allocation safety; detection identifies existing deadlock; recovery removes it."
        }
      ]
    },
    {
      "title": "Banker’s algorithm",
      "qs": [
        {
          "n": 53,
          "q": "P0, P1, P2 have Allocation [(2, 0), (1, 2), (0, 1)] and Max [(4, 1), (1, 3), (3, 1)], respectively. Total resources = (4, 4). Find Available and Need.",
          "a": "Available = Total − column sums = (1, 1). Need = Max − Allocation = [(2, 1), (0, 1), (3, 0)]."
        },
        {
          "n": 54,
          "q": "P0, P1, P2 have Allocation [(2, 0), (1, 2), (0, 1)] and Max [(4, 1), (1, 3), (3, 1)], respectively. Total resources = (4, 4). Determine a safe sequence.",
          "a": "Work starts (1, 1). P1 completes: Work=(2,3). P0 completes: Work=(4,3). P2 completes: Work=(4,4). Thus P1, P0, P2 is safe."
        },
        {
          "n": 55,
          "q": "P0, P1, P2 have Allocation [(2, 0), (1, 2), (0, 1)] and Max [(4, 1), (1, 3), (3, 1)], respectively. Total resources = (4, 4). Can P2 receive (2,0) immediately?",
          "a": "No. The request is within Need but exceeds Available in the first resource; P2 must wait."
        },
        {
          "n": 56,
          "q": "P0, P1, P2 have Allocation [(2, 0), (1, 2), (0, 1)] and Max [(4, 1), (1, 3), (3, 1)], respectively. Total resources = (4, 4). Can P0 receive (1,1) immediately?",
          "a": "No. Tentatively granting leaves Work=(0,0); P0 still needs (1,0), P1 needs (0,1), P2 needs (3,0). None can finish. Roll back the allocation."
        },
        {
          "n": 57,
          "q": "P0, P1, P2 have Allocation [(3, 0), (1, 2), (0, 1)] and Max [(5, 1), (1, 3), (3, 1)], respectively. Total resources = (5, 4). Find Available and Need.",
          "a": "Available = Total − column sums = (1, 1). Need = Max − Allocation = [(2, 1), (0, 1), (3, 0)]."
        },
        {
          "n": 58,
          "q": "P0, P1, P2 have Allocation [(3, 0), (1, 2), (0, 1)] and Max [(5, 1), (1, 3), (3, 1)], respectively. Total resources = (5, 4). Determine a safe sequence.",
          "a": "Work starts (1, 1). P1 completes: Work=(2,3). P0 completes: Work=(5,3). P2 completes: Work=(5,4). Thus P1, P0, P2 is safe."
        },
        {
          "n": 59,
          "q": "P0, P1, P2 have Allocation [(3, 0), (1, 2), (0, 1)] and Max [(5, 1), (1, 3), (3, 1)], respectively. Total resources = (5, 4). Can P2 receive (2,0) immediately?",
          "a": "No. The request is within Need but exceeds Available in the first resource; P2 must wait."
        },
        {
          "n": 60,
          "q": "P0, P1, P2 have Allocation [(3, 0), (1, 2), (0, 1)] and Max [(5, 1), (1, 3), (3, 1)], respectively. Total resources = (5, 4). Can P0 receive (1,1) immediately?",
          "a": "No. Tentatively granting leaves Work=(0,0); P0 still needs (1,0), P1 needs (0,1), P2 needs (3,0). None can finish. Roll back the allocation."
        },
        {
          "n": 61,
          "q": "P0, P1, P2 have Allocation [(4, 0), (1, 2), (0, 1)] and Max [(6, 1), (1, 3), (3, 1)], respectively. Total resources = (6, 4). Find Available and Need.",
          "a": "Available = Total − column sums = (1, 1). Need = Max − Allocation = [(2, 1), (0, 1), (3, 0)]."
        },
        {
          "n": 62,
          "q": "P0, P1, P2 have Allocation [(4, 0), (1, 2), (0, 1)] and Max [(6, 1), (1, 3), (3, 1)], respectively. Total resources = (6, 4). Determine a safe sequence.",
          "a": "Work starts (1, 1). P1 completes: Work=(2,3). P0 completes: Work=(6,3). P2 completes: Work=(6,4). Thus P1, P0, P2 is safe."
        },
        {
          "n": 63,
          "q": "P0, P1, P2 have Allocation [(4, 0), (1, 2), (0, 1)] and Max [(6, 1), (1, 3), (3, 1)], respectively. Total resources = (6, 4). Can P2 receive (2,0) immediately?",
          "a": "No. The request is within Need but exceeds Available in the first resource; P2 must wait."
        },
        {
          "n": 64,
          "q": "P0, P1, P2 have Allocation [(4, 0), (1, 2), (0, 1)] and Max [(6, 1), (1, 3), (3, 1)], respectively. Total resources = (6, 4). Can P0 receive (1,1) immediately?",
          "a": "No. Tentatively granting leaves Work=(0,0); P0 still needs (1,0), P1 needs (0,1), P2 needs (3,0). None can finish. Roll back the allocation."
        },
        {
          "n": 65,
          "q": "P0, P1, P2 have Allocation [(5, 0), (1, 2), (0, 1)] and Max [(7, 1), (1, 3), (3, 1)], respectively. Total resources = (7, 4). Find Available and Need.",
          "a": "Available = Total − column sums = (1, 1). Need = Max − Allocation = [(2, 1), (0, 1), (3, 0)]."
        },
        {
          "n": 66,
          "q": "P0, P1, P2 have Allocation [(5, 0), (1, 2), (0, 1)] and Max [(7, 1), (1, 3), (3, 1)], respectively. Total resources = (7, 4). Determine a safe sequence.",
          "a": "Work starts (1, 1). P1 completes: Work=(2,3). P0 completes: Work=(7,3). P2 completes: Work=(7,4). Thus P1, P0, P2 is safe."
        },
        {
          "n": 67,
          "q": "P0, P1, P2 have Allocation [(5, 0), (1, 2), (0, 1)] and Max [(7, 1), (1, 3), (3, 1)], respectively. Total resources = (7, 4). Can P2 receive (2,0) immediately?",
          "a": "No. The request is within Need but exceeds Available in the first resource; P2 must wait."
        },
        {
          "n": 68,
          "q": "P0, P1, P2 have Allocation [(5, 0), (1, 2), (0, 1)] and Max [(7, 1), (1, 3), (3, 1)], respectively. Total resources = (7, 4). Can P0 receive (1,1) immediately?",
          "a": "No. Tentatively granting leaves Work=(0,0); P0 still needs (1,0), P1 needs (0,1), P2 needs (3,0). None can finish. Roll back the allocation."
        }
      ]
    },
    {
      "title": "Memory allocation and segmentation",
      "qs": [
        {
          "n": 69,
          "q": "Distinguish internal and external fragmentation.",
          "a": "Internal is unused space within an allocated block; external is free space split into separated holes."
        },
        {
          "n": 70,
          "q": "Which type of fragmentation is associated with variable-size segments?",
          "a": "External fragmentation."
        },
        {
          "n": 71,
          "q": "Which type remains with paging?",
          "a": "Internal fragmentation, particularly in the last page."
        },
        {
          "n": 72,
          "q": "What is compaction intended to solve?",
          "a": "External fragmentation by consolidating separated free holes, at relocation cost."
        },
        {
          "n": 73,
          "q": "Which allocation strategy stops at the first sufficiently large hole?",
          "a": "First-fit, generally fast because it need not scan all holes."
        },
        {
          "n": 74,
          "q": "Which strategy chooses the smallest adequate hole?",
          "a": "Best-fit; may create tiny unusable holes."
        },
        {
          "n": 75,
          "q": "Which strategy chooses the largest available hole?",
          "a": "Worst-fit; it attempts to leave a relatively large remainder."
        },
        {
          "n": 76,
          "q": "Holes are 100, 400, 200, 500 KB. Requests are 180, 350, 90 KB. Use first-fit, splitting holes.",
          "a": "180→400 (220 left); 350→500 (150 left); 90→100 (10 left). Remaining 10,220,200,150."
        },
        {
          "n": 77,
          "q": "Repeat with best-fit for holes 100,400,200,500 and requests 180,350,90 KB.",
          "a": "180→200 (20 left); 350→400 (50 left); 90→100 (10 left). Remaining 10,50,20,500."
        },
        {
          "n": 78,
          "q": "Repeat with worst-fit for holes 100,400,200,500 and requests 180,350,90 KB.",
          "a": "180→500 (320 left); 350→400 (50 left); 90→320 (230 left). Remaining 100,50,200,230."
        },
        {
          "n": 79,
          "q": "A segment has base 2400 and limit 300. Translate offsets 299 and 300.",
          "a": "2699; the second is invalid because offset must be less than limit."
        },
        {
          "n": 80,
          "q": "STLR=4. A logical address names segment 4 with offset 0. Is it valid?",
          "a": "No. Valid segment numbers are 0–3."
        }
      ]
    },
    {
      "title": "Paging",
      "qs": [
        {
          "n": 81,
          "q": "Which of the following describe a TLB? Select all that apply. (a) Caches page translations; (b) Speeds address translation; (c) Compacts physical memory; (d) Prevents all page faults",
          "a": "(a), (b). Neither compaction nor elimination of page faults is a TLB function."
        },
        {
          "n": 82,
          "q": "A TLB miss necessarily causes a page fault. True; (b) False",
          "a": "False. The page table may contain a valid resident mapping."
        },
        {
          "n": 83,
          "q": "A dirty bit is used to identify: (a) Modified pages; (b) Executable pages; (c) Large pages; (d) Pages with invalid addresses.",
          "a": "Modified pages; they may need write-back when replaced."
        },
        {
          "n": 84,
          "q": "Does a TLB miss necessarily mean a page fault?",
          "a": "No. A valid resident mapping may be present in the page table."
        },
        {
          "n": 85,
          "q": "What does a dirty bit indicate?",
          "a": "The page has been modified; it may need write-back before replacement."
        },
        {
          "n": 86,
          "q": "What is a page fault in demand paging?",
          "a": "A reference to a nonresident page triggers OS handling to bring it into memory, if the reference is legal."
        },
        {
          "n": 87,
          "q": "Why does paging avoid external fragmentation of frame allocation?",
          "a": "Any free frame can hold any page; contiguous physical frames are unnecessary."
        },
        {
          "n": 88,
          "q": "An inverted page table has an entry for each: (a) Virtual page; (b) Physical frame; (c) Process; (d) Byte.",
          "a": "Physical frame. The entry identifies the virtual mapping and process."
        },
        {
          "n": 89,
          "q": "Why use hashed page tables?",
          "a": "Hash virtual page numbers to locate mappings efficiently, especially for large address spaces."
        },
        {
          "n": 90,
          "q": "What is an inverted page table indexed by?",
          "a": "Physical frames; it stores information identifying the mapped virtual page and process."
        },
        {
          "n": 91,
          "q": "A 32-bit virtual address uses 4 KiB pages. How many offset and page-number bits?",
          "a": "12 offset bits and 20 virtual page-number bits."
        },
        {
          "n": 92,
          "q": "A virtual address is 8197, page size 4096 bytes. Find page and offset.",
          "a": "Page 2, offset 5, because 8197 = 2×4096+5."
        },
        {
          "n": 93,
          "q": "A 2 KiB page has virtual page 3 mapped to frame 9. Translate virtual address 6400.",
          "a": "Offset 256; physical address 9×2048+256=18688."
        },
        {
          "n": 94,
          "q": "A system has 8 GiB virtual memory and 2 KiB pages. How many virtual pages?",
          "a": "2^33 / 2^11 = 2^22 pages."
        },
        {
          "n": 95,
          "q": "A 32-bit virtual address, 4 KiB page, 256 MiB physical memory: compare conventional and inverted table entry counts.",
          "a": "Conventional: 2^20. Inverted: 2^28 / 2^12 = 2^16."
        },
        {
          "n": 96,
          "q": "A 5 KiB allocation uses 2 KiB pages. Find the number of pages and internal fragmentation.",
          "a": "3 pages; 6−5=1 KiB unused in the last page."
        }
      ]
    },
    {
      "title": "Security",
      "qs": [
        {
          "n": 97,
          "q": "An unauthorized reader views confidential records. Classify the breach.",
          "a": "Confidentiality."
        },
        {
          "n": 98,
          "q": "Someone changes records without permission. Classify the breach.",
          "a": "Integrity."
        },
        {
          "n": 99,
          "q": "A service becomes unavailable to legitimate users. Which violation applies?",
          "a": "Denial of service; availability is affected."
        },
        {
          "n": 100,
          "q": "Distinguish masquerading and session hijacking.",
          "a": "Masquerading impersonates an authorized identity; session hijacking takes over an established session."
        },
        {
          "n": 101,
          "q": "What is a replay attack at a conceptual level, and how can it be mitigated?",
          "a": "Reuse of previously valid messages; freshness checks such as nonces or sequence numbers can reject repeats."
        },
        {
          "n": 102,
          "q": "Name the four security layers and give a defense at each.",
          "a": "Physical: restricted access; application: input validation; OS: patching and permissions; network: encryption and filtering."
        },
        {
          "n": 103,
          "q": "Distinguish a worm, virus and Trojan horse.",
          "a": "A worm spreads independently; a virus attaches to host code; a Trojan disguises harmful behavior as legitimate software."
        },
        {
          "n": 104,
          "q": "Why can bounds checking and stack protection reduce buffer-overflow risk?",
          "a": "Bounds checks prevent writes beyond allocated storage; stack protection can detect certain corruptions before unsafe control flow occurs."
        }
      ]
    },
    {
      "title": "Protection",
      "qs": [
        {
          "n": 105,
          "q": "State the principle of least privilege.",
          "a": "Grant only the rights needed for the current task."
        },
        {
          "n": 106,
          "q": "Contrast fine-grained and coarse-grained permissions.",
          "a": "Fine-grained rights are more precise but complex; coarse-grained rights are simpler but may grant excess privilege."
        },
        {
          "n": 107,
          "q": "In a protection ring model, which is more privileged, ring 0 or ring 3?",
          "a": "Ring 0; typical x86 systems use ring 0 for kernel and ring 3 for user applications."
        },
        {
          "n": 108,
          "q": "How does ARM TrustZone relate to protection?",
          "a": "It separates secure and normal worlds using hardware support; sensitive services can be isolated from the normal-world OS."
        },
        {
          "n": 109,
          "q": "What do rows, columns and cells represent in the access matrix?",
          "a": "Domains, objects, and sets of permitted operations respectively."
        },
        {
          "n": 110,
          "q": "Which mechanism organizes rights by object? (a) Capability list; (b) ACL; (c) Protection ring; (d) Audit trail.",
          "a": "ACL. A capability list organizes rights by domain."
        },
        {
          "n": 111,
          "q": "Contrast RBAC and mandatory access control.",
          "a": "RBAC grants rights via roles; MAC enforces centrally defined rules such as security labels, not arbitrary owner discretion."
        },
        {
          "n": 112,
          "q": "Why keep an audit trail?",
          "a": "To record security-relevant activity for accountability, diagnosis and detection."
        },
        {
          "q": "In modern protection ring extensions, which privilege levels sit below ring 0 or isolate keys/hypervisors? Name at least two.",
          "a": "Ring -1 for hypervisors, Ring -2 for System Management Mode (SMM), Ring -3 for Intel ME / AMD PSP, or ARM TrustZone / EL2 (hypervisor) and EL3 (secure monitor) accessed via SMC/HVC.",
          "n": 113
        },
        {
          "q": "How does Android implement per-application protection domains at install time?",
          "a": "installd assigns a distinct UID and GID with a private /data/data/<appname> directory, uses GIDs like AID_INET (3003) to gate resources such as sockets, and supports isolated UIDs with minimal RPC access.",
          "n": 114
        },
        {
          "q": "In an access matrix, distinguish the special rights copy (*), owner, control, and transfer.",
          "a": "Copy (*) allows copying an access right to another cell in the same column; owner lets a domain add/remove rights in an object's column; control lets Di modify Dj's domain rights; transfer allows switching from Di to Dj.",
          "n": 115
        },
        {
          "q": "Contrast Discretionary Access Control (DAC) and Mandatory Access Control (MAC).",
          "a": "DAC relies on owner/admin discretion (such as UNIX permissions or ACLs), whereas MAC assigns labels to subjects and objects and enforces centrally defined policy that even root cannot bypass.",
          "n": 116
        },
        {
          "q": "How do POSIX.1e / Linux capabilities refine traditional root privileges?",
          "a": "They divide root powers into granular capability bits (such as CAP_NET_RAW, CAP_CHOWN, CAP_SETUID, CAP_KILL, CAP_NET_ADMIN) across permitted, effective, and inheritable sets.",
          "n": 117
        },
        {
          "q": "Distinguish System Integrity Protection (SIP), SECCOMP-BPF, sandboxing, and code signing.",
          "a": "SIP restricts system files/extensions even for root; SECCOMP-BPF filters system calls (and arguments); sandboxing restricts a process early to a limited resource set; code signing verifies executable integrity and provenance via cryptographic signatures.",
          "n": 118
        },
        {
          "q": "How does Java protection use protection domains and stack inspection (including doPrivileged)?",
          "a": "Loaded classes receive a protection domain specifying allowed operations; stack inspection checks caller permissions along the call stack unless a trusted frame uses doPrivileged to assert required permissions.",
          "n": 119
        }
      ]
    },
    {
      "title": "Cryptography",
      "qs": [
        {
          "n": 120,
          "q": "Compare symmetric and asymmetric encryption.",
          "a": "Symmetric uses a shared secret key; asymmetric uses a related public/private pair."
        },
        {
          "n": 121,
          "q": "Which key encrypts a confidential message for Bob in public-key encryption?",
          "a": "Bob’s public key; Bob decrypts with his private key."
        },
        {
          "n": 122,
          "q": "Why is asymmetric encryption generally not used for bulk data?",
          "a": "It is computationally more expensive; symmetric encryption is typically used for bulk data."
        },
        {
          "n": 123,
          "q": "What are the AES key sizes and block size from the lecture?",
          "a": "128, 192 or 256-bit keys; 128-bit blocks."
        },
        {
          "n": 124,
          "q": "Which statements are true? Select all that apply. (a) A hash is designed to be one-way; (b) An unkeyed hash alone authenticates a sender; (c) A MAC can authenticate a digest; (d) A hash encrypts the original message.",
          "a": "(a), (c). An attacker may recompute an unkeyed digest, and hashing is not encryption."
        },
        {
          "n": 125,
          "q": "Distinguish a MAC and a digital signature.",
          "a": "A MAC uses shared secret material; a signature is generated with the signer’s private key and verified with the public key."
        },
        {
          "n": 126,
          "q": "For toy RSA, p=5, q=11, e=3. Find N, phi and a suitable private exponent.",
          "a": "N=55, phi=40; d=27 since 3×27=81≡1 mod 40. Toy values are educational, not secure."
        },
        {
          "n": 127,
          "q": "For toy RSA with public key (3,55), encrypt m=7.",
          "a": "7^3 mod 55=343 mod 55=13."
        }
      ]
    },
    {
      "title": "Virtual machines",
      "qs": [
        {
          "q": "Compare Type 0, Type 1, and Type 2 hypervisors.",
          "a": "Type 0 runs in firmware with dedicated hardware (e.g., IBM LPARs, Oracle LDOMs); Type 1 runs natively or as an OS/VMM layer managing VMs directly (e.g., ESXi, Xen, KVM, Hyper-V); Type 2 runs as an application process on a host OS (e.g., VirtualBox, VMware Workstation).",
          "n": 128
        },
        {
          "q": "Define live migration, templating, snapshotting, and VM sprawl.",
          "a": "Live migration moves a running VM between hosts without interrupting access; templating creates reusable VM images; snapshotting saves/restores VM state; VM sprawl is unmonitored growth of VMs as creation/deletion becomes easy.",
          "n": 129
        },
        {
          "q": "Why did early x86 CPUs (such as with popf) challenge pure trap-and-emulate, and how does binary translation address it?",
          "a": "Some instructions change behavior silently depending on privilege level instead of trapping; binary translation dynamically rewrites/caches special guest kernel instructions while running non-special and user-mode code natively.",
          "n": 130
        },
        {
          "q": "Explain how Nested Page Tables (NPTs) work and a performance trade-off they introduce.",
          "a": "NPTs translate guest physical addresses to host physical addresses alongside guest virtual-to-guest-physical tables, enabling guest page-table control at the cost of multi-level walks and potentially more TLB misses.",
          "n": 131
        },
        {
          "q": "How do Intel VT-x / AMD-V hardware virtualization extensions improve VMM design?",
          "a": "They introduce host and guest modes and hardware VCPU/MMU/I-O support so guests execute natively in guest mode while privileged operations or virtualized device accesses trap cleanly to the VMM.",
          "n": 132
        },
        {
          "q": "How does Xen paravirtualization optimize I/O and memory management on older hardware?",
          "a": "It uses shared-memory circular descriptor buffers between guest and VMM for I/O and keeps guest page tables read-only with hypercalls for updates.",
          "n": 133
        },
        {
          "q": "Distinguish virtualization, emulation, programming-environment VMs, and application containment.",
          "a": "Virtualization abstracts same-ISA hardware; emulation translates instructions across different CPU architectures; programming-environment VMs (like JVM/.NET) run bytecode/managed code; application containment (like Zones/Jails) isolates apps on a single shared host kernel.",
          "n": 134
        }
      ]
    },
    {
      "title": "Old: fundamentals",
      "qs": [
        {
          "n": 135,
          "q": "Arrange magnetic disk, SRAM, registers and DRAM in increasing speed.",
          "a": "Magnetic disk, DRAM, SRAM, registers."
        },
        {
          "n": 136,
          "q": "How do speed and cost per bit generally change farther from the CPU in the memory hierarchy?",
          "a": "They decrease; capacity generally increases."
        },
        {
          "n": 137,
          "q": "What does a bootstrap loader do in a dual-boot system?",
          "a": "It selects or lets the user select a boot target and loads the chosen OS kernel from storage."
        },
        {
          "n": 138,
          "q": "What does a hypervisor host?",
          "a": "Virtual machines running guest operating systems."
        },
        {
          "n": 139,
          "q": "Name two benefits and one drawback of a microkernel.",
          "a": "Modularity and isolation; additional IPC overhead can reduce performance."
        },
        {
          "n": 140,
          "q": "What is elasticity in cloud computing?",
          "a": "Adjusting allocated resources to match changing demand."
        },
        {
          "n": 141,
          "q": "All functions in a programming-language library are system-call wrappers. (a) True; (b) False",
          "a": "False. Some functions perform computation without a system call."
        },
        {
          "n": 142,
          "q": "What distinguishes SIMD and MIMD?",
          "a": "SIMD uses one instruction stream over multiple data elements; MIMD uses multiple instruction streams over multiple data streams."
        }
      ]
    },
    {
      "title": "Old: I/O and architecture",
      "qs": [
        {
          "n": 143,
          "q": "What advantage does interrupt-driven I/O have over continuous polling?",
          "a": "CPU can do other work while the device is busy, improving utilization."
        },
        {
          "n": 144,
          "q": "What is the role of a DMA controller?",
          "a": "Transfer blocks between device and memory without CPU copying every unit."
        },
        {
          "n": 145,
          "q": "What information does the CPU normally supply for a DMA transfer?",
          "a": "Memory address, device/channel, direction and transfer size; implementation details vary."
        },
        {
          "n": 146,
          "q": "What is cycle stealing in DMA?",
          "a": "DMA obtains bus access for a transfer cycle, temporarily delaying CPU memory access."
        },
        {
          "n": 147,
          "q": "When is a normal hardware interrupt serviced relative to instruction execution in the textbook model?",
          "a": "At an instruction boundary, after the current instruction completes, subject to masking and priority."
        },
        {
          "n": 148,
          "q": "Explain one advantage and two disadvantages of daisy-chain arbitration.",
          "a": "Simple hardware; fixed priority can be unfair and propagation delay can slow grants."
        },
        {
          "n": 149,
          "q": "What advantage does centralized parallel arbitration have over daisy chaining?",
          "a": "Parallel requests support faster and more flexible priority decisions, at greater hardware cost."
        },
        {
          "n": 150,
          "q": "Give two disadvantages of distributed-memory multiprocessors.",
          "a": "Communication overhead for nonlocal data and greater programming complexity for distributing and coordinating data."
        }
      ]
    },
    {
      "title": "Old: processes",
      "qs": [
        {
          "n": 151,
          "q": "What information is stored in a PCB?",
          "a": "State, PID, registers, program counter, scheduling and memory-management information."
        },
        {
          "n": 152,
          "q": "Distinguish the PCB from a process memory image.",
          "a": "PCB tracks execution and management state; the image contains code, data, heap and stack."
        },
        {
          "n": 153,
          "q": "Where are dynamically allocated objects typically stored?",
          "a": "Heap."
        },
        {
          "n": 154,
          "q": "Where are return addresses and ordinary automatic local variables typically stored?",
          "a": "Stack (or registers depending on implementation)."
        },
        {
          "n": 155,
          "q": "A parent terminates before its living child. What is the child called?",
          "a": "An orphan process, typically reparented by the OS."
        },
        {
          "n": 156,
          "q": "What is the difference between an orphan and a zombie?",
          "a": "An orphan is a living child whose parent terminated; a zombie has terminated but its status has not been collected."
        },
        {
          "n": 157,
          "q": "What does a successful fork return to the parent and child?",
          "a": "Child PID to the parent; zero to the child."
        },
        {
          "n": 158,
          "q": "Assume all forks succeed: fork(); if (fork()==0) fork(); How many processes exist including the original?",
          "a": "First fork yields 2; second yields 4; the two children of the second fork each create one more."
        }
      ]
    },
    {
      "title": "Old: scheduling",
      "qs": [
        {
          "n": 159,
          "q": "What are the goals of CPU scheduling regarding utilization, throughput and waiting time?",
          "a": "Maximize utilization and throughput; minimize waiting time, among other objectives."
        },
        {
          "n": 160,
          "q": "A job arrives at 4, first runs at 7, finishes at 16, and requires 5 CPU units with no I/O waits. Find response, turnaround and waiting.",
          "a": "Response 3; turnaround 12; waiting 7."
        },
        {
          "n": 161,
          "q": "Three jobs A(0,5), B(1,2), C(2,1) give arrival and burst. Draw FCFS schedule and find average waiting.",
          "a": "A 0–5, B 5–7, C 7–8. Waits 0,4,5; average 3."
        },
        {
          "n": 162,
          "q": "Use nonpreemptive SJF for A(0,5), B(1,2), C(2,1). Find average waiting.",
          "a": "A 0–5, C 5–6, B 6–8. Waits A=0,B=5,C=3; average 8/3."
        },
        {
          "n": 163,
          "q": "Use SRTF for A(0,5), B(1,2), C(2,1); ties keep running job. Find schedule.",
          "a": "A 0–1, B 1–3, C 3–4, A 4–8. Remaining times tie at t=2, so B continues."
        },
        {
          "n": 164,
          "q": "Why does aging reduce starvation?",
          "a": "Waiting jobs gain priority until they can compete for service."
        },
        {
          "n": 165,
          "q": "What does medium-term scheduling control?",
          "a": "Which processes are resident in main memory, often using swapping to adjust multiprogramming."
        },
        {
          "n": 166,
          "q": "What happens to Round Robin as its time quantum becomes very large?",
          "a": "It approaches FCFS because jobs finish their bursts before the quantum expires."
        }
      ]
    },
    {
      "title": "Old: threads and parallelism",
      "qs": [
        {
          "n": 167,
          "q": "Which items are unique to a thread? Select all that apply. (a) Stack; (b) Registers; (c) Heap; (d) Thread ID; (e) Global data.",
          "a": "(a), (b), (d). Heap and global data are shared among threads in a process."
        },
        {
          "n": 168,
          "q": "Can a concurrent program run on a single core?",
          "a": "Yes, by interleaving tasks; parallel execution requires simultaneous execution resources."
        },
        {
          "n": 169,
          "q": "A program applies the same filter independently to 100 photos. Identify the parallelism.",
          "a": "Data parallelism."
        },
        {
          "n": 170,
          "q": "One thread receives network data while another processes it. Identify the parallelism.",
          "a": "Task (functional) parallelism."
        },
        {
          "n": 171,
          "q": "Why can many-to-one threading underutilize multiple cores?",
          "a": "Only one kernel thread represents the user threads, limiting simultaneous execution."
        },
        {
          "n": 172,
          "q": "A many-to-many program has 12 user threads, 3 kernel threads and 8 cores. Maximum simultaneous execution?",
          "a": "3 threads of that program, limited by its kernel threads."
        },
        {
          "n": 173,
          "q": "A program is 20% sequential. Calculate speedup on 4 processors and upper bound.",
          "a": "1/(0.2+0.8/4)=2.5; upper bound 5."
        },
        {
          "n": 174,
          "q": "A program is 10% sequential. How many processors are needed for at least 5× ideal speedup?",
          "a": "1/(0.1+0.9/N)≥5 means N≥9; minimum 9."
        }
      ]
    }
  ],
  "mocks": [
    {
      "id": 1,
      "title": "Mock exam 1",
      "meta": "40 points • Suggested time: 60 minutes.",
      "qs": [
        {
          "n": 1,
          "pts": 1,
          "q": "Identify the three requirements for a critical-section solution and distinguish them.",
          "a": "Mutual exclusion prevents simultaneous entry; progress prevents indefinite postponement of choosing an entrant; bounded waiting limits overtaking after a request."
        },
        {
          "n": 2,
          "pts": 1,
          "q": "Both processes set their own flag true and then wait for the other flag to become false. What happens if both flags become true before either checks?",
          "a": "Both wait indefinitely; progress fails."
        },
        {
          "n": 3,
          "pts": 1,
          "q": "The statement “Hold-and-wait automatically implies circular wait” is: (a) True; (b) False",
          "a": "False. A process may wait for another that is not waiting."
        },
        {
          "n": 4,
          "pts": 1,
          "q": "P0, P1, P2 have Allocation [(2, 0), (1, 2), (0, 1)] and Max [(4, 1), (1, 3), (3, 1)], respectively. Total resources = (4, 4). Can P2 receive (2,0) immediately?",
          "a": "No. The request is within Need but exceeds Available in the first resource; P2 must wait."
        },
        {
          "n": 5,
          "pts": 1,
          "q": "Does a TLB miss necessarily mean a page fault?",
          "a": "No. A valid resident mapping may be present in the page table."
        },
        {
          "n": 6,
          "pts": 1,
          "q": "Why is asymmetric encryption generally not used for bulk data?",
          "a": "It is computationally more expensive; symmetric encryption is typically used for bulk data."
        },
        {
          "n": 7,
          "pts": 1,
          "q": "What distinguishes SIMD and MIMD?",
          "a": "SIMD uses one instruction stream over multiple data elements; MIMD uses multiple instruction streams over multiple data streams."
        },
        {
          "n": 8,
          "pts": 1,
          "q": "What does medium-term scheduling control?",
          "a": "Which processes are resident in main memory, often using swapping to adjust multiprogramming."
        },
        {
          "n": 9,
          "pts": 8,
          "q": "Peterson’s algorithm under sequential consistency. Initially both flags false. P0 sets its flag and turn to the other process, then P1 sets its flag and turn to P0. Both now test the entry condition. (2) State final shared values. (2) Identify first entrant. (2) Explain how the waiting process enters after the first exits. (2) Explain why ordinary code may fail on modern hardware.",
          "a": "Both flags true; turn=0. (2) P0 enters because its waiting condition is false. (2) It clears its flag on exit, so the other process can enter. (2) Compiler/processor reordering or visibility can violate assumed ordering; appropriate atomic operations and barriers are needed."
        },
        {
          "n": 10,
          "pts": 8,
          "q": "P0, P1, P2 have Allocation [(1, 1), (2, 0), (0, 2)], Max [(3, 2), (3, 0), (3, 3)]; Available=(1, 1). (2) Calculate Need. (4) Determine safety with Work updates. (2) Decide whether P2 can receive (2,1) now.",
          "a": "Need=[(2, 1), (1, 0), (3, 1)]. (4) Work=(1,1); P1 completes → (3,1); P0 completes → (4,2); P2 completes → (4,4). Safe. (2) Request is within Need but exceeds Available for resource 1, so wait."
        },
        {
          "n": 11,
          "pts": 8,
          "q": "Byte-addressed system, 32-bit virtual addresses, 1024-byte pages, 256 MiB physical memory. Virtual address 5197 maps to frame 12. (2) Find VPN and offset. (2) Find physical address. (2) Conventional table entries. (2) Inverted table entries.",
          "a": "VPN=5, offset=77. (2) Physical address=12×1024+77=12365. (2) 2^22 entries. (2) 2^18 entries."
        },
        {
          "n": 12,
          "pts": 8,
          "q": "Nonpreemptive SJF, no I/O or switching overhead. A arrives at 0 with burst 5, B arrives at 1 with burst 2, C arrives at 2 with burst 1. (3) Draw a Gantt chart. (3) Find waiting times. (2) Find average turnaround.",
          "a": "A 0–5, C 5–6, B 6–8. (3) A=0, B=5, C=3. (2) Turnaround A=5, B=7, C=4; average=16/3 time units."
        }
      ]
    },
    {
      "id": 2,
      "title": "Mock exam 2",
      "meta": "40 points • Suggested time: 60 minutes.",
      "qs": [
        {
          "n": 1,
          "pts": 1,
          "q": "The statement “Mutual exclusion alone implies bounded waiting” is: (a) True; (b) False",
          "a": "False. A lock may prevent simultaneous entry while allowing starvation."
        },
        {
          "n": 2,
          "pts": 1,
          "q": "Explain why Peterson’s algorithm provides mutual exclusion under its textbook assumptions.",
          "a": "If both intend to enter, turn has only one value; the process that yielded last must wait until the other withdraws its flag."
        },
        {
          "n": 3,
          "pts": 1,
          "q": "Which of the following are true of atomic variables? Select all that apply. (a) Supported updates are indivisible; (b) Every sequence of operations on them is indivisible; (c) They can be built using CAS; (d) All ordinary C integers are atomic",
          "a": "(a), (c). A sequence of atomic operations is not necessarily atomic, and ordinary C integers do not automatically provide atomic read-modify-write."
        },
        {
          "n": 4,
          "pts": 1,
          "q": "A process must release its resources if its next request cannot be granted. Which condition is targeted?",
          "a": "No preemption, by allowing resources to be reclaimed or surrendered before completion."
        },
        {
          "n": 5,
          "pts": 1,
          "q": "What is an inverted page table indexed by?",
          "a": "Physical frames; it stores information identifying the mapped virtual page and process."
        },
        {
          "n": 6,
          "pts": 1,
          "q": "In a protection ring model, which is more privileged, ring 0 or ring 3?",
          "a": "Ring 0; typical x86 systems use ring 0 for kernel and ring 3 for user applications."
        },
        {
          "n": 7,
          "pts": 1,
          "q": "Explain one advantage and two disadvantages of daisy-chain arbitration.",
          "a": "Simple hardware; fixed priority can be unfair and propagation delay can slow grants."
        },
        {
          "n": 8,
          "pts": 1,
          "q": "A job arrives at 4, first runs at 7, finishes at 16, and requires 5 CPU units with no I/O waits. Find response, turnaround and waiting.",
          "a": "Response 3; turnaround 12; waiting 7."
        },
        {
          "n": 9,
          "pts": 8,
          "q": "Peterson’s algorithm under sequential consistency. Initially both flags false. P1 sets its flag and turn to the other process, then P0 sets its flag and turn to P1. Both now test the entry condition. (2) State final shared values. (2) Identify first entrant. (2) Explain how the waiting process enters after the first exits. (2) Explain why ordinary code may fail on modern hardware.",
          "a": "Both flags true; turn=1. (2) P1 enters because its waiting condition is false. (2) It clears its flag on exit, so the other process can enter. (2) Compiler/processor reordering or visibility can violate assumed ordering; appropriate atomic operations and barriers are needed."
        },
        {
          "n": 10,
          "pts": 8,
          "q": "P0, P1, P2 have Allocation [(2, 1), (2, 0), (0, 2)], Max [(4, 2), (3, 0), (3, 3)]; Available=(1, 1). (2) Calculate Need. (4) Determine safety with Work updates. (2) Decide whether P2 can receive (2,1) now.",
          "a": "Need=[(2, 1), (1, 0), (3, 1)]. (4) Work=(1,1); P1 completes → (3,1); P0 completes → (5,2); P2 completes → (5,4). Safe. (2) Request is within Need but exceeds Available for resource 1, so wait."
        },
        {
          "n": 11,
          "pts": 8,
          "q": "Byte-addressed system, 32-bit virtual addresses, 2048-byte pages, 256 MiB physical memory. Virtual address 10317 maps to frame 13. (2) Find VPN and offset. (2) Find physical address. (2) Conventional table entries. (2) Inverted table entries.",
          "a": "VPN=5, offset=77. (2) Physical address=13×2048+77=26701. (2) 2^21 entries. (2) 2^17 entries."
        },
        {
          "n": 12,
          "pts": 8,
          "q": "Nonpreemptive SJF, no I/O or switching overhead. A arrives at 0 with burst 6, B arrives at 1 with burst 2, C arrives at 2 with burst 1. (3) Draw a Gantt chart. (3) Find waiting times. (2) Find average turnaround.",
          "a": "A 0–6, C 6–7, B 7–9. (3) A=0, B=6, C=4. (2) Turnaround A=6, B=8, C=5; average=19/3 time units."
        }
      ]
    },
    {
      "id": 3,
      "title": "Mock exam 3",
      "meta": "40 points • Suggested time: 60 minutes.",
      "qs": [
        {
          "n": 1,
          "pts": 1,
          "q": "What is the purpose of the exit section?",
          "a": "Release permission or update synchronization state so another contender can enter."
        },
        {
          "n": 2,
          "pts": 1,
          "q": "In Dekker’s algorithm, why may a process temporarily clear its own flag?",
          "a": "When the other has priority, withdrawing intent lets it enter, breaking the symmetric wait."
        },
        {
          "n": 3,
          "pts": 1,
          "q": "CAS on x=12 expects 7 and replaces with 20. What changes?",
          "a": "Nothing; the old value 12 is returned."
        },
        {
          "n": 4,
          "pts": 1,
          "q": "If a resource-allocation graph has no cycle, can it contain a deadlock?",
          "a": "No, under the standard graph model."
        },
        {
          "n": 5,
          "pts": 1,
          "q": "A system has 8 GiB virtual memory and 2 KiB pages. How many virtual pages?",
          "a": "2^33 / 2^11 = 2^22 pages."
        },
        {
          "n": 6,
          "pts": 1,
          "q": "Which statements are true? Select all that apply. (a) A hash is designed to be one-way; (b) An unkeyed hash alone authenticates a sender; (c) A MAC can authenticate a digest; (d) A hash encrypts the original message.",
          "a": "(a), (c). An attacker may recompute an unkeyed digest, and hashing is not encryption."
        },
        {
          "n": 7,
          "pts": 1,
          "q": "Distinguish the PCB from a process memory image.",
          "a": "PCB tracks execution and management state; the image contains code, data, heap and stack."
        },
        {
          "n": 8,
          "pts": 1,
          "q": "One thread receives network data while another processes it. Identify the parallelism.",
          "a": "Task (functional) parallelism."
        },
        {
          "n": 9,
          "pts": 8,
          "q": "Peterson’s algorithm under sequential consistency. Initially both flags false. P0 sets its flag and turn to the other process, then P1 sets its flag and turn to P0. Both now test the entry condition. (2) State final shared values. (2) Identify first entrant. (2) Explain how the waiting process enters after the first exits. (2) Explain why ordinary code may fail on modern hardware.",
          "a": "Both flags true; turn=0. (2) P0 enters because its waiting condition is false. (2) It clears its flag on exit, so the other process can enter. (2) Compiler/processor reordering or visibility can violate assumed ordering; appropriate atomic operations and barriers are needed."
        },
        {
          "n": 10,
          "pts": 8,
          "q": "P0, P1, P2 have Allocation [(3, 1), (2, 0), (0, 2)], Max [(5, 2), (3, 0), (3, 3)]; Available=(1, 1). (2) Calculate Need. (4) Determine safety with Work updates. (2) Decide whether P2 can receive (2,1) now.",
          "a": "Need=[(2, 1), (1, 0), (3, 1)]. (4) Work=(1,1); P1 completes → (3,1); P0 completes → (6,2); P2 completes → (6,4). Safe. (2) Request is within Need but exceeds Available for resource 1, so wait."
        },
        {
          "n": 11,
          "pts": 8,
          "q": "Byte-addressed system, 32-bit virtual addresses, 4096-byte pages, 256 MiB physical memory. Virtual address 20557 maps to frame 14. (2) Find VPN and offset. (2) Find physical address. (2) Conventional table entries. (2) Inverted table entries.",
          "a": "VPN=5, offset=77. (2) Physical address=14×4096+77=57421. (2) 2^20 entries. (2) 2^16 entries."
        },
        {
          "n": 12,
          "pts": 8,
          "q": "Nonpreemptive SJF, no I/O or switching overhead. A arrives at 0 with burst 7, B arrives at 1 with burst 2, C arrives at 2 with burst 1. (3) Draw a Gantt chart. (3) Find waiting times. (2) Find average turnaround.",
          "a": "A 0–7, C 7–8, B 8–10. (3) A=0, B=7, C=5. (2) Turnaround A=7, B=9, C=6; average=22/3 time units."
        }
      ]
    }
  ]
};
