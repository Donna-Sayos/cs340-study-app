LECTURES.push({
  n: 22,
  title: "Lecture 22: Security, Cryptography & Authentication",
  cards: [
    [
      "Masquerading vs. Man-in-the-Middle (MITM) Attack",
      "• Masquerading: An attacker pretends to be the legitimate sender and communicates directly with the receiver.\n• Man-in-the-Middle (MITM): An attacker sits between sender and receiver, intercepting and relaying/altering communication between both parties.",
    ],
    [
      "Why Cryptography is Needed on Networks",
      "• Inside a single OS, the kernel knows and protects process IDs and ports.\n• On a network (LAN/WAN), IP addresses cannot be trusted (unauthorized hosts can be added or spoofed), so cryptography is required to constrain senders/receivers and establish trust.",
    ],
    [
      "Encryption vs. Authentication",
      "• Encryption: Constrains the set of possible RECEIVERS of a message (provides confidentiality; only someone with key k can decrypt c = E_k(m)).\n• Authentication: Constrains the set of possible SENDERS of a message and proves the message was not modified (provides integrity & authenticity).",
    ],
    [
      "Symmetric Encryption & Key Algorithms",
      "• Uses the SAME secret key k to encrypt and decrypt (k must be kept secret).\n• Block ciphers:\n  - DES: 56-bit key, 64-bit block (insecure today).\n  - Triple-DES: Applies DES 3 times with 2 or 3 keys: c = E_k3(D_k2(E_k1(m))).\n  - AES (2001 NIST): 128, 192, or 256-bit keys on 128-bit blocks.\n• Stream cipher:\n  - RC4: Key seeds a PRNG to generate a keystream for byte-by-byte encryption (vulnerable).",
    ],
    [
      "Asymmetric (Public-Key) Encryption & RSA",
      "• Uses two keys: a public key (k_e, N) to encrypt and a private key (k_d, N) to decrypt.\n• Based on mathematical functions (prime factorization is hard; primality testing is efficient).\n• RSA formulas:\n  - N = p × q (two large primes)\n  - k_e × k_d mod (p - 1)(q - 1) = 1\n  - Encrypt: E(m) = m^(k_e) mod N\n  - Decrypt: D(c) = c^(k_d) mod N\n• Much more compute-intensive than symmetric encryption, so not used for bulk data.",
    ],
    [
      "RSA Worked Example (p = 7, q = 13, m = 69)",
      "• N = 7 × 13 = 91; (p - 1)(q - 1) = 6 × 12 = 72.\n• Choose k_e = 5 (relatively prime to 72, < 72).\n• Find k_d = 29 since 5 × 29 = 145 ≡ 1 (mod 72).\n• Public key: (5, 91) | Private key: (29, 91).\n• Encrypt m = 69: 69^5 mod 91 = 62.\n• Decrypt c = 62: 62^29 mod 91 = 69.",
    ],
    [
      "Cryptographic Hash Functions",
      "• Produces a small, fixed-size message digest H(m).\n• Must be collision-resistant: infeasible to find m' ≠ m such that H(m) = H(m').\n• Examples: MD5 (128-bit) and SHA-1 (160-bit) — both now insecure; replaced by SHA-3 and HMAC.\n• A bare hash H(m) is NOT an authenticator because anyone can modify m to m' and recompute H(m').",
    ],
    [
      "MAC vs. Digital Signatures",
      "• Message Authentication Code (MAC): Uses symmetric encryption (shared secret key k) to generate a cryptographic checksum—often over H(m) to authenticate long messages. Anyone with k can both generate and verify.\n• Digital Signature: Uses asymmetric keys with reversed key roles:\n  - Sign with PRIVATE key k_s: S(m) = H(m)^(k_s) mod N\n  - Verify with PUBLIC key k_v: a^(k_v) mod N == H(m)\n  - Allows anyone to verify authenticity and supports non-repudiation.",
    ],
    [
      "Why Use Authentication Instead of Full Encryption?",
      "• Fewer computations (except RSA digital signatures).\n• Authenticator is much shorter than the full message.\n• Sometimes you want integrity/authenticity without confidentiality (e.g., signed OS patches).\n• Supports non-repudiation (sender cannot deny signing).",
    ],
    [
      "Key Distribution Challenges",
      "• Symmetric keys: Hard to deliver securely without leaking k; often requires out-of-band delivery.\n• Asymmetric keys: Public keys can be distributed openly and stored on a key ring, but still require care to prevent Man-in-the-Middle (MITM) attacks.",
    ],
  ],
  qs: [
    [
      "In which type of attack does an attacker sit between the sender and receiver, intercepting and relaying messages so both parties believe they are talking directly to each other?",
      [
        "Masquerading",
        "Man-in-the-middle attack",
        "Replay attack",
        "Denial of service",
      ],
      [1],
      "In a man-in-the-middle (MITM) attack, the attacker intercepts and relays communication between sender and receiver, whereas in masquerading the attacker simply impersonates the sender directly to the receiver.",
    ],
    [
      "Why is cryptography necessary to establish source and destination authenticity over a network (LAN or WAN)?",
      [
        "The OS kernel cannot manage process IDs or communication ports locally",
        "IP addresses on a network cannot be trusted and unauthorized hosts can be added",
        "Network packets do not contain source or destination fields",
        "Symmetric encryption is required for all local inter-process communication",
      ],
      [1],
      "Internal to a single computer, the OS manages and protects process IDs and ports, but on a network IP addresses can be spoofed or unauthorized hosts can join, making cryptography necessary.",
    ],
    [
      "What is the primary purpose of encryption versus authentication?",
      [
        "Encryption constrains possible senders; authentication constrains possible receivers",
        "Encryption constrains possible receivers; authentication constrains possible senders and proves the message was unmodified",
        "Both encryption and authentication only prevent message modification",
        "Encryption provides non-repudiation; authentication provides confidentiality",
      ],
      [1],
      "Encryption ensures only holders of the decryption key can read the message (constraining receivers), while authentication verifies who sent the message and that it has not been altered (constraining senders).",
    ],
    [
      "Which of the following statements about symmetric encryption algorithms are true?",
      [
        "AES uses 128, 192, or 256-bit keys and operates on 128-bit blocks",
        "DES uses a 56-bit key and is now considered insecure due to short key length",
        "RC4 is a symmetric block cipher that encrypts 128-bit blocks",
        "Triple-DES applies the DES algorithm three times using 2 or 3 keys",
      ],
      [0, 1, 3],
      "AES (128/192/256-bit keys, 128-bit blocks), DES (56-bit key, 64-bit blocks, insecure), and Triple-DES are symmetric block ciphers. RC4 is a stream cipher (not a block cipher) that generates a pseudo-random keystream.",
    ],
    [
      "In asymmetric (public-key) encryption, which key is used by the sender to encrypt a message, and which key is used by the receiver to decrypt it?",
      [
        "Sender encrypts with the receiver's private key; receiver decrypts with their public key",
        "Sender encrypts with the receiver's public key; receiver decrypts with their own private key",
        "Both sender and receiver use the same shared secret key",
        "Sender encrypts with their own private key; receiver decrypts with the sender's private key",
      ],
      [1],
      "In asymmetric encryption, anyone can encrypt a message using the recipient's openly published public key (k_e, N), and only the recipient can decrypt it using their secret private key (k_d, N).",
    ],
    [
      "Using the RSA parameters p = 7 and q = 13, what are N and (p - 1)(q - 1)?",
      [
        "N = 20 and (p - 1)(q - 1) = 72",
        "N = 91 and (p - 1)(q - 1) = 72",
        "N = 91 and (p - 1)(q - 1) = 90",
        "N = 72 and (p - 1)(q - 1) = 91",
      ],
      [1],
      "N = p × q = 7 × 13 = 91, and (p - 1)(q - 1) = (7 - 1)(13 - 1) = 6 × 12 = 72.",
    ],
    [
      "Why is asymmetric cryptography typically NOT used for bulk data encryption?",
      [
        "It requires an out-of-band key exchange for every message",
        "It relies on mathematical functions that are much more compute-intensive than symmetric transformations",
        "It cannot encrypt messages larger than 56 bits",
        "It does not protect against an attacker reading ciphertext on an insecure channel",
      ],
      [1],
      "Symmetric cryptography relies on fast bit-level transformations, whereas asymmetric cryptography relies on modular exponentiation with large integers, making it far more compute-intensive.",
    ],
    [
      "Why is sending a plain cryptographic hash H(m) alongside a message m NOT sufficient as an authenticator on its own?",
      [
        "Hash functions produce outputs larger than the original message",
        "Hash functions are not deterministic",
        "If H is known, an attacker can modify m to m' and simply recompute H(m')",
        "Collision resistance prevents two computers from computing the same hash",
      ],
      [2],
      "Because the hash function H is public, anyone intercepting the message can alter m to m', compute the new digest H(m'), and send both without detection unless H(m) itself is authenticated with a key.",
    ],
    [
      "How does an RSA digital signature differ from RSA encryption?",
      [
        "Digital signatures use symmetric keys instead of prime numbers",
        "Key usage is reversed: the sender signs with their private key k_s, and anyone can verify using the sender's public key k_v",
        "Digital signatures encrypt the entire message rather than its hash H(m)",
        "Only the sender can verify a digital signature",
      ],
      [1],
      "In RSA digital signatures, the signer computes a = H(m)^(k_s) mod N using their private key k_s, and any verifier checks whether a^(k_v) mod N = H(m) using the signer's public key k_v.",
    ],
    [
      "Which of the following are valid reasons to use authentication without full message encryption?",
      [
        "It requires fewer computations (except for RSA digital signatures)",
        "The authenticator is usually much shorter than the message",
        "Some use cases require integrity and authenticity without confidentiality (e.g., signed software patches)",
        "It can serve as the basis for non-repudiation",
      ],
      [0, 1, 2, 3],
      "All four are key advantages of authentication: lower overhead, compact authenticators, verifying public data like OS/software patches without hiding their contents, and enabling non-repudiation.",
    ],
  ],
});
