# UPDATE 302 (update 301 + ROMAN RUSH and BASE CAMP: plenty more questions)

## ROMAN RUSH - 8 more round types (now 23)
- **Pair values** - value of IV, IX, XL, XC, CD, CM, or "which two letters make 400?"
- **Which one is written correctly?** - `XIIX or XVIII`, `C or LL` ...
- **Split a numeral into parts** - `MCMXCIV = M + ? + XC + IV`
- **Odd or even?** - type odd / even (ganjil / genap also accepted)
- **Months of the year** - "month number XI?" (name or 3-letter short form) and "which numeral is the month March?"
- **Halfway between two numerals** - `XVIII and XXVI` -> XXII
- **Round to the nearest ten / hundred** - answer in Roman
- **Word problems** - change from a ticket, balls in a box, free seats, "kings named Leo before Leo XIX", pencils in boxes - all with Roman numbers
Existing 15 types are unchanged. New Round type choices appear in Settings.

## BASE CAMP - 24 round types (was 4), Mixed difficulty by default
1-4. decimal <-> binary, decimal <-> hex (as before, Hard now up to 1023 binary / 4095 hex)
5-6. **binary <-> hex** (groups of 4 bits)   7-8. **decimal <-> octal**
9. **Add / subtract in binary** (answer in binary or decimal)   10. **Add / subtract in hex**
11. **What comes next / before** (binary, octal, hex)   12. **Which is bigger?** mixed bases, e.g. `4 (hex) or 5 (decimal)`
13. **Count the 1s**, or how many bits a number needs   14. **Powers of two**, biggest number n bits can hold, how many values n bits store
15. **Bits, bytes and KB** (1 byte = 8 bits, 1 KB = 1024 bytes)   16. **ASCII codes** - letter <-> code, decimal and hex
17. **AND / OR / XOR / NOT and shifts** on 4 or 8 bits   18. **The digit that is NOT allowed** in a binary / octal / hex number
19. **Find the missing digit**   20. **Odd or even** from the last bit / hex digit
21. **Place values of bits**   22. **Hex colours** (#RRGGBB channels)
23. **File permissions -> octal** (`rwxr-xr--` -> 754)   24. **Negative numbers** - 4-bit two's complement
- Every instruction says which base the answer must be in. Leading zeros, spaces and prefixes (0b, 0x, #) never matter; hex in capitals or small letters.
- Settings: Difficulty (Mixed by default; harder / longer rounds get extra seconds) and Round type (Mixed by default, or one kind only). Replaces the old "Conversions" setting.

## Testing
18,000+ questions per game (every type x every level): every question has a valid answer, the game's own solver wins every round, garbage text never wins, no quick repeats.
Changed: `server/arcade/games/pack-math.js`, `romanrush-extra.js`, new file `basecamp-extra.js`. Everything else is exactly update 301.
