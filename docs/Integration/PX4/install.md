# Installation

Build, compile, and flash PX4 firmware with [OSCP IMU Products](https://www.oscp.com/products){:target="_blank"} on Linux or Windows.

---

### Development Environment

This integration is developed and tested on the following tools and platforms:

<div class="grid cards" markdown>

-   [__:material-linux: Ubuntu 22.04__](https://ubuntu.com/download/desktop){:target="_blank"}
    -
    Recommended development and build environment host used for compiling and testing firmware.
-   [__:material-git: Git__](https://git-scm.com){:target="_blank"}
    -
    Source code version control and repository management.
-   [__:material-chip: PX4 Toolchain__](https://docs.px4.io/main/en/dev_setup/dev_env_linux_ubuntu.html){:target="_blank"}
    -
    Compilers and build tools for PX4 firmware, installed by the PX4 setup script.
-   [__:material-quadcopter: QGroundControl__](https://docs.qgroundcontrol.com/master/en/qgc-user-guide/getting_started/download_and_install.html){:target="_blank"}
    -
    Ground control station for firmware flashing, configuration, and flight management.
-   [__:material-serial-port: OSCP IMU Hardware__](https://www.oscp.com/products){:target="_blank"}
    -
    External IMU sensor unit for integration testing.

</div>

### Prerequisites

=== "Linux"

    !!! note "Ubuntu Installation"
        This guide targets Ubuntu 22.04 LTS (Jammy Jellyfish). Download the Desktop image from the official Ubuntu releases page and install natively.
    
        [Download Ubuntu 22.04.5 LTS Desktop](https://releases.ubuntu.com/22.04/){:target="_blank"}

    Update your package lists and install Git:

    ```bash
    sudo apt-get update
    sudo apt-get install git
    sudo apt-get install gitk git-gui
    ```

=== "Windows"

    !!! note "WSL Installation"
        This guide targets Ubuntu 22.04 LTS (Jammy Jellyfish). Install WSL with an Ubuntu 22.04 LTS distribution via the command line.

    Install the WSL distribution with the following command:

    ```powershell
    wsl --install -d Ubuntu-22.04
    ```

    Restart your computer when prompted.

    After restarting, launch __Ubuntu__ from the Start Menu and complete the initial setup by creating a Linux username and password.

    Verify that WSL is installed successfully:

    ```powershell
    wsl --status
    ```

    Once Ubuntu has opened, update the package lists and install Git:

    ```bash
    sudo apt-get update
    sudo apt-get install git
    sudo apt-get install gitk git-gui
    ```

    !!! tip "Clone inside WSL"
        Clone and build inside the WSL file system (e.g. `~/`) and not under `/mnt/c/`. Building from the Windows file system is significantly slower.

Clone the OSCP PX4 repository with required submodules:

```bash
git clone --recursive https://github.com/OSCPS/OSCP_PX4-Autopilot.git
cd OSCP_PX4-Autopilot
```

Fetch the PX4 release tags. The PX4 build uses them to determine the firmware version and fails without them:

```bash
git remote add upstream https://github.com/PX4/PX4-Autopilot.git
git fetch upstream --tags
```

Install the PX4 build dependencies:

```bash
bash ./Tools/setup/ubuntu.sh
```

Restart your computer (or WSL) once the script completes.

---

## Hardware Configuration

To ensure proper integration, the OSCP driver must be explicitly enabled in your flight controller's board configuration.

!!! important "Pixhawk 6C (FMUv6C)"
    The OSCP driver is already enabled for `px4_fmu-v6c`. If you are building for this board, skip to [Build the OSCP Custom Firmware](#build-the-oscp-custom-firmware).

1. Navigate to your target flight controller board's directory:

```text
    boards/<VENDOR>/<BOARD_NAME>
```

!!! tip "Board Name"
      Use the directory path corresponding to your actual target flight controller board.

      ```bash
      boards/px4/fmu-v6x
      ```

2. Open the board's `default.px4board` file.

3. Append the following line to the end of the file:

```bash
    CONFIG_DRIVERS_INS_OSCP=y
```

!!! note "Menu Configuration"
    Alternatively, run `make <VENDOR>_<BOARD_NAME>_default boardconfig` and enable __drivers → Inertial Navigation Systems (INS) → oscp__.

---

## Build the OSCP Custom Firmware

Build the firmware for your target flight controller:

```bash
make <VENDOR>_<BOARD_NAME>_default
```

!!! tip "Board Name"
      Use the build target corresponding to your actual target flight controller board.

      ```bash
      make px4_fmu-v6c_default
      ```

!!! note "Build Cleanup"
    Incremental builds are the default and recommended workflow. Use `make clean` only if you encounter build issues or switch between development branches. For a full reset, use `make distclean`.

The generated OSCP firmware will be located in:

```text
build/<VENDOR>_<BOARD_NAME>_default/<VENDOR>_<BOARD_NAME>_default.px4
```

!!! tip "Board Name"
      Use the directory path corresponding to your actual target flight controller board.

      ```bash
      OSCP_PX4-Autopilot/build/px4_fmu-v6c_default/px4_fmu-v6c_default.px4
      ```

---

## Flash the OSCP Custom Firmware

Flash the generated `.px4` file with QGroundControl. This works on any board with a PX4 or ArduPilot bootloader, so no DFU mode is needed.

=== "Linux"

    1. Allow serial port access and remove the modem manager, which interferes with flight controllers:

        ```bash
        sudo usermod -aG dialout "$(id -un)"
        sudo apt-get remove modemmanager -y
        ```

    2. Log out and log back in for the group change to take effect.

    3. Download __QGroundControl AppImage__ from [here](https://docs.qgroundcontrol.com/master/en/qgc-user-guide/getting_started/download_and_install.html#ubuntu){:target="_blank"}.

    4. Make it executable and launch it:

        ```bash
        chmod +x ./QGroundControl.AppImage
        ./QGroundControl.AppImage
        ```

=== "Windows"

    !!! note "Installing QGroundControl on Windows"
        Download the latest installer from [here](https://docs.qgroundcontrol.com/master/en/qgc-user-guide/getting_started/download_and_install.html#windows){:target="_blank"}.

    !!! tip "WSL Build Output"
        The firmware file can be reached from Windows Explorer at `\\wsl$\Ubuntu-22.04\home\<USERNAME>\OSCP_PX4-Autopilot\build\`.

__Flash using QGroundControl:__

1. Open QGroundControl and click the __Q__ icon in the top-left corner.

    ![QGroundControl Menu](assets/images/QGC_step1.png)

2. Select __Vehicle Configuration__.

    ![QGroundControl Vehicle Configuration](assets/images/QGC_step2a.png)

3. Select the __Firmware__ tab.

    ![QGroundControl Firmware](assets/images/QGC_step2.png)

4. Plug the flight controller in via USB when QGroundControl prompts you.

    !!! warning "Disconnect the Flight Controller"
        If the flight controller is already connected, __disconnect__ it from USB. Only reconnect it when QGroundControl prompts you to plug in your device.

5. In the __Firmware Setup__ dialog:
    - Select __PX4 Pro__.
    - Check __Advanced settings__.
    - Choose __Custom firmware file...__ from the version dropdown.
    - Click __Ok__.

    ![QGroundControl Firmware Setup](assets/images/QGC_step3b.png)

6. Browse to the generated firmware:

    ```
    build/<VENDOR>_<BOARD_NAME>_default/<VENDOR>_<BOARD_NAME>_default.px4
    ```

    !!! tip "Board Name"
        Use the directory path corresponding to your actual target flight controller board.

        ```bash
        OSCP_PX4-Autopilot/build/px4_fmu-v6c_default/px4_fmu-v6c_default.px4
        ```

7. Select the file and allow QGroundControl to complete the upload.
8. The flight controller reboots automatically once flashing is complete.

    !!! warning "Not Reconnecting?"
        If QGroundControl doesn't reconnect after flashing, unplug the flight controller's USB cable and plug it back in.

!!! note "Flashing from the Command Line"
    On Linux you can also build and flash in one step with the flight controller connected via USB:

    ```bash
    make px4_fmu-v6c_default upload
    ```

---

!!! success "Next Steps"
    Continue to [Initialization](launch.md) for instructions on connecting your OSCP IMU in QGroundControl.

---
