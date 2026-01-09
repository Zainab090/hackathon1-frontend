---
sidebar_position: 3
---

# Lesson 3: Advanced ROS Concepts and AI Integration

## Learning Objectives

By the end of this lesson, you should be able to:
- Implement advanced ROS communication patterns
- Integrate AI models with ROS nodes
- Design complex robotic behaviors using ROS

## Advanced ROS Concepts

### Actions vs Services
While services provide a simple request/reply pattern, actions are designed for long-running tasks that may take time to complete. Actions provide feedback during execution and can be preempted:

```python
#!/usr/bin/env python3
import rclpy
from rclpy.action import ActionServer
from rclpy.node import Node
from nav2_msgs.action import NavigateToPose
import time

class NavigationServer(Node):
    def __init__(self):
        super().__init__('navigation_server')
        self._action_server = ActionServer(
            self,
            NavigateToPose,
            'navigate_to_pose',
            self.execute_callback)

    def execute_callback(self, goal_handle):
        self.get_logger().info('Executing goal...')
        
        # Simulate navigation
        for i in range(1, 11):
            feedback = NavigateToPose.Feedback()
            feedback.current_pose = f"Step {i}/10"
            goal_handle.publish_feedback(feedback)
            time.sleep(0.5)  # Simulate movement
            
            if goal_handle.is_cancel_requested:
                goal_handle.canceled()
                self.get_logger().info('Goal canceled')
                return NavigateToPose.Result()
        
        goal_handle.succeed()
        result = NavigateToPose.Result()
        result.result = True
        return result
```

### Parameter Server
ROS provides a parameter server for storing configuration values that can be accessed by any node:

```python
# Getting parameters
safety_distance = self.get_parameter('safety_distance').value

# Setting parameters
self.set_parameters([Parameter('max_velocity', value=1.0)])
```

## AI Integration with ROS

Modern robotic systems increasingly integrate AI models for perception, planning, and control:

### Perception with Deep Learning
```python
import tensorflow as tf
from sensor_msgs.msg import Image
from cv_bridge import CvBridge
import cv2

class ObjectDetector(Node):
    def __init__(self):
        super().__init__('object_detector')
        self.subscription = self.create_subscription(
            Image,
            'camera/image_raw',
            self.image_callback,
            10)
        self.bridge = CvBridge()
        self.model = tf.keras.models.load_model('object_detection_model.h5')
        
    def image_callback(self, msg):
        cv_image = self.bridge.imgmsg_to_cv2(msg, 'bgr8')
        # Run object detection
        results = self.model.predict(cv_image)
        # Process results and publish detections
```

### Behavior Trees
Behavior trees provide a structured approach to complex robotic behaviors:

```
Root
├── Selector
    ├── Sequence
    │   ├── CheckBattery
    │   └── GoToChargingStation
    └── Sequence
        ├── CheckGoal
        ├── NavigateToGoal
        └── PerformTask
```

## ROS 2 vs ROS 1

ROS 2 addresses many limitations of ROS 1:

- **Real-time support**: Better support for real-time systems
- **Multi-robot systems**: Improved support for multi-robot applications
- **Security**: Built-in security features
- **Quality of Service**: Configurable communication reliability
- **Cross-platform**: Better support for different operating systems

## Simulation Exercise

In this lesson's simulation, you will implement a ROS node that integrates an AI model for object detection and uses the results to control robot navigation.

## Summary

This lesson covered advanced ROS concepts and AI integration, completing Module 3: Robotic Nervous Systems. In the next module, we'll explore perception and control systems in Physical AI.