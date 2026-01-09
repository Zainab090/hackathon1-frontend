---
sidebar_position: 2
---

# Lesson 2: ROS - The Robot Operating System

## Learning Objectives

By the end of this lesson, you should be able to:
- Explain the core concepts of ROS (nodes, topics, services, actions)
- Implement a simple ROS node for sensor processing
- Design communication patterns between ROS nodes

## Introduction to ROS

The Robot Operating System (ROS) is not an actual operating system but rather a flexible framework for writing robot software. It provides services designed for a heterogeneous computer cluster such as hardware abstraction, device drivers, libraries, visualizers, message-passing, package management, and more.

ROS has become the de facto standard for robotic software development, providing a common framework that allows researchers and developers to share code and build upon each other's work.

## Core Concepts of ROS

### Nodes
A node is an executable that uses ROS to communicate with other nodes. Nodes are typically written in C++ or Python and perform specific functions like sensor processing, control algorithms, or user interfaces.

### Topics and Messages
Topics are named buses over which nodes exchange messages. Messages are the data structures that are passed between nodes. ROS provides a variety of standard message types and allows users to define custom message types.

### Services
Services provide a request/reply communication pattern. A node can offer a service that other nodes can call to perform specific tasks.

### Actions
Actions are used for long-running tasks that may take some time to complete. They provide feedback during execution and can be preempted if needed.

## ROS Communication Patterns

### Publisher-Subscriber Pattern
The most common pattern in ROS is the publisher-subscriber pattern, where nodes publish messages to topics and other nodes subscribe to those topics:

```python
#!/usr/bin/env python3
import rclpy
from rclpy.node import Node
from sensor_msgs.msg import LaserScan
from geometry_msgs.msg import Twist

class ObstacleAvoider(Node):
    def __init__(self):
        super().__init__('obstacle_avoider')
        self.subscription = self.create_subscription(
            LaserScan,
            'scan',
            self.laser_callback,
            10)
        self.publisher = self.create_publisher(Twist, 'cmd_vel', 10)
        
    def laser_callback(self, msg):
        # Simple obstacle avoidance
        min_distance = min(msg.ranges)
        cmd = Twist()
        
        if min_distance > 1.0:  # No obstacle nearby
            cmd.linear.x = 0.5  # Move forward
        else:  # Obstacle detected
            cmd.angular.z = 1.0  # Turn to avoid
            
        self.publisher.publish(cmd)

def main(args=None):
    rclpy.init(args=args)
    obstacle_avoider = ObstacleAvoider()
    rclpy.spin(obstacle_avoider)
    obstacle_avoider.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## ROS Packages and Workspaces

ROS organizes code into packages, which contain nodes, libraries, and other resources. Packages are organized within workspaces, which provide a build environment and runtime environment for ROS applications.

## Simulation Exercise

In this lesson's simulation, you will implement a simple ROS node that processes sensor data and controls a robot's movement in a simulated environment.

## Summary

This lesson covered the core concepts of ROS and how they enable communication in robotic systems. In the next lesson, we'll explore advanced ROS concepts and integration with AI systems.