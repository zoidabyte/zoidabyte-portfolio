FLOODNAV 2.0

Category: Robotics / Disaster Resilience

FLOODNAV 2.0 is a Raspberry Pi-oriented robotics platform featuring a browser-based control and telemetry dashboard designed to support remote operation and situational monitoring.

The Problem

Disaster-response environments can be difficult and potentially hazardous to assess directly. Remotely operated robotic platforms can provide operators with access to camera feeds, location information, and system telemetry.

Approach & Implementation

The software uses a Python and Flask backend with an HTML, CSS, and JavaScript interface.

Its documented components include:

- Differential-drive motor control with directional and speed commands.
- A watchdog mechanism that stops motors when control commands become stale.
- OpenCV-based camera capture and MJPEG streaming.
- Serial GPS communication with NMEA parsing and coordinate conversion.
- System telemetry, including uptime, CPU temperature, and battery information.
- Interface panels for LiDAR and YOLO-based object detection.
- Diagnostic information and operational monitoring.

Engineering Focus

The project brings together robotics control, software interfaces, camera streaming, GPS processing, and hardware-oriented telemetry in one platform.

The presence of software panels does not independently establish that every peripheral was connected or that every detection function achieved validated field performance.

Technologies & Tools: Python, Flask, HTML, CSS, JavaScript, OpenCV, GPS/NMEA, Raspberry Pi, GPIO, YOLO.
