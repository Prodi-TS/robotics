#!/bin/bash
# Menjalankan container simulasi TurtleBot3 (ROS Noetic) dengan tampilan WSLg.
# Belum diuji di komputer kelas: jalankan sekali sebelum dipakai mengajar.
# Pakai dari terminal Ubuntu (WSL). Untuk Linux biasa, lihat Cara A di
# references/simulasi-turtlebot3-ros1.md.
docker run -it --name tb3 \
  -e DISPLAY=$DISPLAY \
  -e WAYLAND_DISPLAY=$WAYLAND_DISPLAY \
  -e XDG_RUNTIME_DIR=$XDG_RUNTIME_DIR \
  -v /tmp/.X11-unix:/tmp/.X11-unix \
  -v /mnt/wslg:/mnt/wslg \
  osrf/ros:noetic-desktop-full
