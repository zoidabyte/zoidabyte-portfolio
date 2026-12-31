MO.V.E.R.

MOisture Vermicompost Environment Regulator

Category: Embedded Systems / Environmental Automation

M.O.V.E.R. is an Arduino-based automated moisture regulation system designed to maintain suitable environmental conditions for vermicomposting.

The Problem

Manual moisture monitoring can result in inconsistent watering and uneven moisture distribution, potentially affecting earthworm survival and composting conditions.

Approach & Implementation

The system uses four capacitive moisture sensors to monitor four separate zones. An Arduino Uno processes sensor readings, converts them into calibrated moisture percentages, and controls water delivery through relay-driven solenoid valves.

An ESP32 provides a local Wi-Fi dashboard and communicates with the Arduino Uno through I²C. The system operates within a target moisture range of 70–80%, activating irrigation below 70% and stopping when the reading reaches 80%.

Results & Recognition

A six-day experimental comparison recorded:

- Automated treatment: 390/390 earthworms survived (100%).
- Manual control: 335/390 earthworms survived (85.9%).

The experiment involved one automated bin and one control bin. These results represent the observed outcome of that comparison, not replicated proof of general causation.

Recognition:

- 1st Place — DSTF Research
- 3rd Place Overall — 5th Robolution
- DOST-TAPI Choice Award

Technologies & Tools: Arduino IDE, Arduino Uno, ESP32, Embedded C/C++, Capacitive Moisture Sensors, Relay Modules, Solenoid Valves, I²C, IoT.
