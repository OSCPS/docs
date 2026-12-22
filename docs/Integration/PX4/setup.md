# Full Parameter List

Apply the following parameters in [QGroundControl](https://docs.qgroundcontrol.com/master/en/qgc-user-guide/){:target="_blank"} to enable [OSCP IMU Product](https://www.oscp.com/products){:target="_blank"} support and establish communication between the flight controller and IMU product.

---

!!! warning "Important"
    Set `SENS_OSCP_CFG` to the port the __OSCP IMU__ is connected to (e.g. `TELEM 2`).

!!! tip "OSCP Driver Setup"
    `SENS_OSCP_CFG` starts the driver on that port at boot. Baud rate is fixed at __921600__, so no baud parameter is needed.

!!! note "Setting Parameters"
    In QGroundControl, open __Vehicle Configuration → Parameters__ and use the search box to find each parameter. All `OSCP_*` parameters require a __reboot__ to take effect.

---

## Full Parameter List

Set the following parameters in QGroundControl to enable OSCP IMU support and establish proper communication with the external sensor.

| Parameter | Value | Comment |
|:----------|:-----:|:--------|
| `SENS_OSCP_CFG` | e.g. 102 | <a href="#sens-oscp-cfg">Serial Port (TELEM 2)</a> |
| `OSCP_MODE` | 0 | <a href="#oscp-mode">IMU Mode</a> |
| `OSCP_ODR` | 2 | <a href="#oscp-odr">500 Hz Output Rate</a> |
| `OSCP_GYRO_RNG` | 2000 | <a href="#oscp-gyro-rng">Gyroscope Range</a> |
| `OSCP_ACC_RNG` | 16 | <a href="#oscp-acc-rng">Accelerometer Range</a> |

---

### Parameter Details

!!! info "PX4 Parameter Reference"
    The parameters listed below are specific to OSCP IMU integration. For a complete list of all PX4 parameters, refer to the [official PX4 parameter documentation](https://docs.px4.io/main/en/advanced_config/parameter_reference.html){:target="_blank"}.

<details id="sens-oscp-cfg">
<summary>SENS_OSCP_CFG — Serial Port</summary>
<p>Selects the flight controller serial port the OSCP IMU is connected to. Choose the port from the dropdown in QGroundControl (e.g. <b>TELEM 2</b> = <code>102</code>). Value <code>0</code> disables the driver.</p>
</details>

<details id="oscp-mode">
<summary>OSCP_MODE — Driver Mode</summary>
<p>Value <code>0</code> <b>(IMU Mode)</b> streams unfused accelerometer, gyroscope, and magnetometer data to PX4 EKF2 for state estimation.</p>
<p>Value <code>1</code> <b>(NavigationGate - INS Mode)</b> is reserved for NavigationGate, OSCP's future INS products, which will run proprietary sensor fusion onboard and replace PX4 EKF2. Current OSCP IMUs use IMU Mode only.</p>
</details>

!!!warning "INS Mode Disables EKF2"
    INS Mode is only for NavigationGate, OSCP's future INS products. Keep `OSCP_MODE = 0` with current OSCP IMUs. When `OSCP_MODE = 1`, the driver automatically sets `EKF2_EN = 0`, `SENS_IMU_MODE = 0`, and `SENS_MAG_MODE = 0`, so the INS product replaces PX4 EKF2. When switching back to IMU Mode, set `EKF2_EN = 1`, `SENS_IMU_MODE = 1`, and `SENS_MAG_MODE = 1` again.

<details id="oscp-odr">
<summary>OSCP_ODR — Output Data Rate</summary>
<p>Sets the OSCP unit's operating mode. Value <code>2</code> <b>(Medium Speed)</b> outputs frames at <code>500</code> Hz and is recommended for multicopters (drones), where fast sensor fusion keeps flight responsive. Value <code>1</code> <b>(Low Speed)</b> outputs frames at <code>100</code> Hz and is recommended for fixed-wing planes.</p>
</details>

<details id="oscp-gyro-rng">
<summary>OSCP_GYRO_RNG — Gyroscope Range</summary>
<p>Gyroscope range, applied at every boot. Use <code>2000</code> deg/s for drones and planes, or a lower range for slow platforms such as boats and rovers.</p>
</details>

<details id="oscp-acc-rng">
<summary>OSCP_ACC_RNG — Accelerometer Range</summary>
<p>Accelerometer range, applied at every boot. Use <code>16</code> g for drones and planes to avoid clipping, or a lower range for slow platforms such as boats and rovers.</p>
</details>

---

## Verify the Installation

1. Reboot the flight controller and wait for QGroundControl to reconnect.
2. Click the __Q__ icon in the top-left corner and select __Analyze__.

    ![QGroundControl Analyze](assets/images/QGC_step4.png)

3. Select __MAVLink Console__.

    ![QGroundControl MAVLink Console](assets/images/QGC_step5.png)

4. Run the following command:

    ```bash
    oscp status
    ```

??? success "Successful Installation"
    The firmware boots successfully and the OSCP driver and IMU Product initialize without errors. The status shows the detected device and the `healthIMUcheck` state with the configuration confirmed:

    ```text
    INFO  [oscp] port: /dev/ttyS3 @ 921600 baud
    INFO  [oscp] device: OSCP-MK2M2-22
    INFO  [oscp] mode: IMU only, state: healthIMUcheck, config confirmed (1 attempts)
    ```

    The raw frame count keeps increasing each time you run `oscp status`.

??? failure "Unsuccessful Installation"
    Either `oscp status` reports that the driver is not running, the device shows `(no startup frame yet)`, or QGroundControl displays __OSCP configuration failed. Driver stopped.__ This is typically caused by a serial wiring issue, the IMU not being powered, an incorrect `SENS_OSCP_CFG` port, or firmware built without `CONFIG_DRIVERS_INS_OSCP`.

    To start the driver manually on a specific port for testing:

    ```bash
    oscp start -d /dev/ttyS3
    ```

!!! tip "Serial Device Name"
    The `/dev/ttyS*` device behind each port name (`TELEM 2`, `GPS 2`, ...) depends on the flight controller. Refer to the serial port mapping for your board in the [PX4 flight controller documentation](https://docs.px4.io/main/en/flight_controller/){:target="_blank"}.

---

!!! success ":material-rocket-launch: Configuration Complete"
    Your OSCP IMU is now configured and ready for operation.
    
    For more OSCP IMU products, visit [oscp.com](https://www.oscp.com){:target="_blank"}.
---
