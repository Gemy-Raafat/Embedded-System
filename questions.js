const questions = [

{
question:
"Which is an example of an 8-bit microcontroller family mentioned in the slides?",

answers: [
"ARM Cortex-M",
"8051",
"Intel Core i7",
"NVIDIA GPU"
],

correct: 1
},

{
question:
"Which factor is NOT listed as a criterion for choosing a microcontroller?",

answers: [
"Power consumption",
"Cost per unit",
"Packaging",
"Screen resolution"
],

correct: 3
},

{
question:
"The 8051 CPU can work on ____ bits of data at a time.",

answers: [
"4",
"8",
"16",
"32"
],

correct: 1
},

{
question:
"Which memory type is non-volatile and commonly used to store firmware?",

answers: [
"SRAM",
"Flash/ROM",
"CPU registers only",
"Cache only"
],

correct: 1
},

{
question:
"Which tool mainly converts C/C++ into machine code?",

answers: [
"IDE",
"Compiler",
"Debugger",
"Oscilloscope"
],

correct: 1
},

{
question:
"In AVR GPIO, which register is read to get the actual logic level on a pin?",

answers: [
"DDRx",
"PORTx",
"PINx",
"OCRx"
],

correct: 2
},

{
question:
"If DDRB bit5 = 1, then PB5 is configured as:",

answers: [
"INPUT",
"ANALOG",
"OUTPUT",
"PWM-only"
],

correct: 2
},

{
question:
"When a pin is configured as INPUT (DDRx bit = 0), setting PORTx bit = 1 will:",

answers: [
"Force the pin LOW",
"Enable internal pull-up resistor",
"Disable reading from pin",
"Turn pin into OUTPUT"
],

correct: 1
},

{
question:
"PINx register is used to:",

answers: [
"Set pin direction",
"Write output values",
"Enable ADC",
"Read the actual logic level on a pin"
],

correct: 3
},

{
question:
"When a pin is configured as OUTPUT (DDRx bit = 1), setting PORTx bit = 1 makes the pin:",

answers: [
"LOW",
"FLOATING",
"INPUT",
"HIGH"
],

correct: 3
},
// Q11

{
question:
"Which operation sets a bit (makes it 1)?",

answers: [
"REG &= ~(1<<bit)",
"REG ^= (1<<bit)",
"REG |= (1<<bit)",
"REG = ~(1<<bit)"
],

correct: 2
},

// Q12

{
question:
"The main disadvantage of using delay() is:",

answers: [
"It increases accuracy",
"It blocks CPU execution",
"It reduces memory usage",
"It enables interrupts"
],

correct: 1
},

// Q13

{
question:
"A prescaler is used to:",

answers: [
"Increase CPU speed",
"Divide the timer clock",
"Reset the timer counter",
"Enable ADC"
],

correct: 1
},

// Q14

{
question:
"In CTC mode, the timer resets when:",

answers: [
"It overflows",
"It matches OCR1A",
"It reaches 0",
"It receives an external interrupt"
],

correct: 1
},

// Q15

{
question:
"The register that stores the current Timer1 count is:",

answers: [
"OCR1A",
"TCNT1",
"TIMSK1",
"TCCR1A"
],

correct: 1
},

// Q16

{
question:
"The bit used to enable Timer1 Compare Match A interrupt is:",

answers: [
"WGM12",
"OCIE1A",
"CS10",
"OCF1A"
],

correct: 1
},

// Q17

{
question:
"The formula to compute OCR1A for a desired period T (CTC) is:",

answers: [
"OCR1A = (T x F_CPU / N) - 1",
"OCR1A = (N x F_CPU / T) - 1",
"OCR1A = T + N",
"OCR1A = F_CPU - N"
],

correct: 0
},

// Q18

{
question:
"volatile is needed for variables updated in ISR because:",

answers: [
"It makes the variable constant",
"It prevents compiler from assuming the value never changes",
"It increases clock speed",
"It changes prescaler"
],

correct: 1
},

// Q19

{
question:
"If TIMSK1 enables the interrupt but sei() is NOT called, then:",

answers: [
"ISR runs normally",
"ISR never runs",
"Timer stops counting",
"OCR1A resets to zero"
],

correct: 1
},

// Q20

{
question:
"With 16 MHz clock and prescaler 64, the timer tick frequency becomes:",

answers: [
"16 MHz",
"1 MHz",
"250 kHz",
"64 kHz"
],

correct: 2
},

// Q21

{
question:
"In Normal mode, an event occurs when:",

answers: [
"TCNT1 == OCR1A",
"Counter reaches MAX and returns to 0",
"Prescaler becomes 0",
"sei() is called"
],

correct: 1
},

// Q22

{
question:
"The register that holds the compare value for Timer1 channel A is:",

answers: [
"TCNT1",
"OCR1A",
"TIFR1",
"DDRB"
],

correct: 1
},

// Q23

{
question:
"Polling means:",

answers: [
"CPU waits by checking a flag repeatedly",
"CPU sleeps permanently",
"CPU runs ISR automatically",
"Timer stops counting"
],

correct: 0
},

// Q24

{
question:
"An interrupt-based timer is better because:",

answers: [
"It wastes CPU time",
"It blocks the program",
"It allows accurate timing while CPU does other tasks",
"It disables peripherals"
],

correct: 2
},

// Q25

{
question:
"Compared to polling, the biggest advantage of external interrupts is:",

answers: [
"Higher RAM",
"Immediate response without constant checking",
"Higher clock speed",
"More flash memory"
],

correct: 1
},
// Q26

{
question:
"Pin polling mainly wastes CPU time because it:",

answers: [
"Uses ADC",
"Blocks the CPU in repeated reads/delays",
"Disables timers",
"Forces UART off"
],

correct: 1
},

// Q27

{
question:
"The register used to enable/disable specific external interrupts INTx is:",

answers: [
"EIFR",
"EIMSK",
"EICRA",
"SREG"
],

correct: 1
},

// Q28

{
question:
"For ATmega2560, INT0..INT3 sense control bits are in:",

answers: [
"EICRA",
"EICRB",
"EIFR",
"EIMSK"
],

correct: 0
},

// Q29

{
question:
"For ATmega2560, INT4..INT7 sense control bits are in:",

answers: [
"EICRA",
"EICRB",
"EIFR",
"TIMSK1"
],

correct: 1
},

// Q30

{
question:
"The meaning of ISCx1:ISCx0 = 10 is:",

answers: [
"Low level",
"Any change",
"Falling edge",
"Rising edge"
],

correct: 2
},

// Q31

{
question:
"The meaning of ISCx1:ISCx0 = 11 is:",

answers: [
"Low level",
"Any change",
"Falling edge",
"Rising edge"
],

correct: 3
},

// Q32

{
question:
"The meaning of ISCx1:ISCx0 = 00 is:",

answers: [
"Low level",
"Any change",
"Falling edge",
"Rising edge"
],

correct: 0
},

// Q33

{
question:
"When using a pull-up resistor and a button connected to GND, the best trigger for 'press' is:",

answers: [
"Rising edge",
"Falling edge",
"Low level only",
"Any change always"
],

correct: 1
},

// Q34

{
question:
"sei() does:",

answers: [
"Enables only INT0",
"Enables global interrupts",
"Clears EIFR",
"Resets Timer0"
],

correct: 1
},

// Q35

{
question:
"cli() does:",

answers: [
"Disables global interrupts",
"Enables Timer interrupts",
"Sets OCR0A",
"Enables UART"
],

correct: 0
},

// Q36

{
question:
"The best practice for ISRs is to:",

answers: [
"Print a lot to Serial inside ISR",
"Do long computations in ISR",
"Keep ISR short and set a flag",
"Call delay() for debounce"
],

correct: 2
},

// Q37

{
question:
"In EIFR, to clear an external interrupt flag (INTFx), you typically:",

answers: [
"Write 0 to it",
"Read PINx",
"Write 1 to it",
"Call sei() twice"
],

correct: 2
},

// Q38

{
question:
"If INTx is configured as low-level, the interrupt request can:",

answers: [
"Trigger repeatedly as long as the pin stays LOW",
"Trigger only once ever",
"Never trigger",
"Only trigger on rising edge"
],

correct: 0
},

// Q39

{
question:
"For a 1ms tick using Timer0 CTC, the interrupt that fires is typically:",

answers: [
"INT4_vect",
"TIMER0_COMPA_vect",
"USART_RX_vect",
"TIMER1_OVF_vect"
],

correct: 1
},

// Q40

{
question:
"PWM stands for:",

answers: [
"Pulse Width Modem",
"Pulse Width Modulation",
"Parallel Wave Memory",
"Power Width Modulation"
],

correct: 1
},

// Q41

{
question:
"Duty cycle is:",

answers: [
"Number of timers in the MCU",
"Percentage of time the signal is HIGH in one period",
"PWM frequency value",
"The ADC resolution"
],

correct: 1
},

// Q42

{
question:
"A duty cycle of 0% means the output is:",

answers: [
"Always HIGH",
"Always LOW",
"50% HIGH and 50% LOW",
"Random"
],

correct: 1
},

// Q43

{
question:
"A duty cycle of 100% means the output is:",

answers: [
"Always HIGH",
"Always LOW",
"Pulsing",
"Disabled"
],

correct: 0
},

// Q44

{
question:
"In Fast PWM, the timer counter counts:",

answers: [
"TOP to 0 only",
"0 to TOP repeatedly",
"0 to TOP to 0",
"Randomly"
],

correct: 1
},

// Q45

{
question:
"In Phase Correct PWM, the timer counter counts:",

answers: [
"0 to TOP only",
"TOP to 0 only",
"0 to TOP to 0",
"0 to OCR only"
],

correct: 2
},

// Q46

{
question:
"Compared to Fast PWM, Phase Correct PWM frequency is usually:",

answers: [
"Higher",
"About the same",
"About half",
"Infinite"
],

correct: 2
},

// Q47

{
question:
"OCRnx register is mainly used to control:",

answers: [
"Timer prescaler",
"PWM duty cycle",
"Global interrupts",
"UART baud rate"
],

correct: 1
},

// Q48

{
question:
"The main advantage of Phase Correct PWM is:",

answers: [
"More interrupts",
"More symmetric waveform",
"Requires no timer registers",
"Works only with ADC"
],

correct: 1
},

// Q49

{
question:
"If you increase the prescaler value, PWM frequency will:",

answers: [
"Increase",
"Decrease",
"Stay the same",
"Become random"
],

correct: 1
},

// Q50

{
question:
"To change duty cycle in real time, you should update:",

answers: [
"TCCRnB only",
"OCRnx",
"DDRx",
"ICRn only"
],

correct: 1
}

];
