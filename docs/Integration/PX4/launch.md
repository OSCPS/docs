# Launch & Usage

Establish a serial connection between your target flight controller and your [OSCP IMU Products](https://www.oscp.com/products){:target="_blank"}, then verify it in [QGroundControl](https://docs.qgroundcontrol.com/master/en/qgc-user-guide/getting_started/download_and_install.html){:target="_blank"} on either Linux or Windows.

### Wire the OSCP IMU

Connect the OSCP IMU to a free UART on the flight controller (e.g. `TELEM2` or `GPS2`).

!!! note "Serial Port"
    Note which flight controller port you used. You will select it with the `SENS_OSCP_CFG` parameter in [Setup & Config](setup.md).

---

### Find the USB Port

=== "Linux"

    !!! warning "Important"
        Ensure your [InertialGate, MicroGate, or other specialized adapters](../../Accessories/index.md) are properly connected to both the flight controller and the OSCP IMU.

    1. Connect the flight controller via USB.
    2. Open a terminal.
    3. List available serial devices:
    
        ```bash
        ls /dev/ttyUSB*
        ls /dev/ttyACM*
        ```
    
    4. Look for a device such as:
    
        ```
        /dev/ttyACMX
        ```
    5. Note the device path such as `/dev/ttyACM0` or `/dev/ttyUSB0`.

=== "Windows"

    !!! warning "Important"
        Ensure your [InertialGate, MicroGate, or other specialized adapters](../../Accessories/index.md) are properly connected to both the flight controller and the OSCP IMU.

    1. Connect the flight controller via USB.
    2. Open __Device Manager__.
    3. Expand __Ports (COM & LPT)__.
    
        ![Device Manager COMX](../ArduPilot/assets/images/com_device.png)
    
    4. Look for a device such as:
    
        ```
        USB Serial Device (COMx)
        ```
    5. Note the COM number such as `COM3` or `COM7`.

---

### Autoconnect in QGroundControl

!!! tip
    QGroundControl normally detects the flight controller automatically. You only need the port you noted above if you [connect manually](#manual-connection).

1. __Launch__ QGroundControl.
2. __Connect__ the flight controller via USB. QGroundControl detects it and connects automatically.
3. __Wait__ for the top toolbar to change from __Disconnected__ to the vehicle status.

    ![QGroundControl Disconnected](assets/images/QGC_step1.png)

<details class="tip" id="manual-connection" markdown="1">
<summary>Manual Connection</summary>

If QGroundControl does not connect automatically:

1. Click __Disconnected - Click to manually connect__, then click the __>__ button to expand the panel.

    ![QGroundControl Manual Connect](assets/images/QGC_manual1.png)

2. Click __Configure__ next to __Communication Links__ and set up a serial link using the port you noted above (e.g. `/dev/ttyACM0` on Linux or `COM7` on Windows).

    ![QGroundControl Communication Links](assets/images/QGC_manual2.png)

</details>

---
!!! success "Next Steps"
    If the connection is successful, QGroundControl should communicate with the flight controller without issue. To enable OSCP IMU functionality, continue to [Setup & Config](setup.md) for parameter configuration and final setup.
---
