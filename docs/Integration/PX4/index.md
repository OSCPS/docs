# OSCP PX4 Driver [![](assets/images/px4_logo.png){ .title-logo }](https://github.com/OSCPS/OSCP_PX4-Autopilot){ target="_blank" title="OSCP PX4 Autopilot on GitHub" aria-label="OSCP PX4 Autopilot on GitHub" }

`OSCP_PX4-Autopilot` provides a PX4 serial driver that connects [OSCP IMU Products](https://www.oscp.com/products){:target="_blank"} to the PX4 Autopilot over RS-422. The driver configures the IMU at startup and streams its accelerometer, gyroscope, and magnetometer data to PX4 EKF2. The driver also includes an INS mode for future OSCP INS products.

:material-github: [https://github.com/OSCPS/OSCP_PX4-Autopilot](https://github.com/OSCPS/OSCP_PX4-Autopilot){:target="_blank"}

!!! note "Supported Flight Controllers"
    For a complete list of compatible flight controllers, refer to the [official PX4 flight controller documentation](https://docs.px4.io/main/en/flight_controller/){:target="_blank"}.

---

## Driver Files

The OSCP driver is added to PX4 as a standard driver module.

!!!note "File Location"
    All files are located in `src/drivers/ins/oscp/`.

| File | Description |
|------|-------------|
| `OSCP.cpp` | Implements the OSCP driver: configuration, frame parsing, and sensor publication. |
| `OSCP.hpp` | Header file for the OSCP driver. |
| `liboscp` | Git submodule of the [OSCP C Library](../C-Library/index.md) (`oscp-imu-c`) used to encode commands and decode frames for the OSCP IMU suite. |
| `module.yaml` | Defines the `OSCP_*` parameters and the `SENS_OSCP_CFG` serial port setting. |
| `kconfig` | Adds the `DRIVERS_INS_OSCP` build option for PX4. |

---

## Driver Modes

The driver mode is selected with the [`OSCP_MODE`](setup.md#oscp-mode) parameter.

| Mode | `OSCP_MODE` | Description |
|------|:-----------:|-------------|
| __IMU Mode__ | 0 | Streams unfused accelerometer, gyroscope, and magnetometer data to PX4 EKF2 for state estimation. |
| __INS Mode__ | 1 | Reserved for future OSCP INS products, which will run proprietary sensor fusion onboard and replace PX4 EKF2. Current OSCP IMUs use IMU Mode only. |

---

## Build & Install

We've kept integration as simple as possible. Just clone our repository and follow the [installation guide](install.md) to get your flight controller ready to fly with OSCP.

---

## Supported OSCP Hardware

| Model | Description |
|-------|-------------|
| [**MK2M2**](https://www.oscp.com/products/mk2m2){:target="_blank"} | OSCP Tactical-Grade MEMS IMU |
| [**MK2E2**](https://www.oscp.com/products/mk2e2){:target="_blank"} | OSCP Tactical-Grade MEMS + Optical Gyroscope IMU |
| [**MK2Z**](https://www.oscp.com/products/mk2z){:target="_blank"} | OSCP Navigation-Grade MEMS + Optical Gyroscope IMU |

---

## Documentation map

<div class="grid cards" markdown>

-   [__:material-download-multiple: Installation__](install.md)

    Build and flash PX4 firmware with the OSCP driver.

-   [__:material-code-block-parentheses: Initialization__](launch.md)

    Use QGroundControl to connect to your flight controller.

-   [__:material-progress-wrench: Setup & Config__](setup.md)

    Full PX4 parameter list for OSCP IMU setup.

</div>

---
