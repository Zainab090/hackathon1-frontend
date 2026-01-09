---
sidebar_position: 2
---

# Lesson 2: Control Systems in Physical AI

## Learning Objectives

By the end of this lesson, you should be able to:
- Implement feedback control systems for robotic applications
- Design trajectory generation algorithms
- Apply advanced control techniques to robotic systems

## Introduction to Control Systems

Control systems in Physical AI transform plans into physical motion. While perception and cognition process information, control and actuation transform plans into physical motion. This lesson explores the principles of robotic control, from low-level motor control to high-level task execution.

## Control Theory Fundamentals

### Feedback Control

Feedback control uses sensor measurements to adjust system behavior:

```python
class PIDController:
    def __init__(self, kp, ki, kd, dt=0.01):
        self.kp = kp  # Proportional gain
        self.ki = ki  # Integral gain
        self.kd = kd  # Derivative gain
        self.dt = dt  # Time step
        
        self.previous_error = 0
        self.integral = 0
    
    def compute(self, setpoint, measurement):
        """Compute control output using PID."""
        error = setpoint - measurement
        
        # Proportional term
        p_term = self.kp * error
        
        # Integral term
        self.integral += error * self.dt
        i_term = self.ki * self.integral
        
        # Derivative term
        derivative = (error - self.previous_error) / self.dt
        d_term = self.kd * derivative
        
        # Store error for next iteration
        self.previous_error = error
        
        return p_term + i_term + d_term
```

### System Modeling

Accurate models are essential for effective control:

```python
class RobotDynamics:
    """Simple model of a wheeled robot."""
    def __init__(self, mass=1.0, friction=0.1):
        self.mass = mass
        self.friction = friction
    
    def update(self, state, control_input, dt):
        """Update robot state based on control input."""
        x, y, theta, v, omega = state
        force, torque = control_input
        
        # Simple dynamics model
        linear_accel = (force - self.friction * v) / self.mass
        angular_accel = torque  # Simplified
        
        # Update state
        v_new = v + linear_accel * dt
        omega_new = omega + angular_accel * dt
        
        x_new = x + v_new * np.cos(theta) * dt
        y_new = y + v_new * np.sin(theta) * dt
        theta_new = theta + omega_new * dt
        
        return np.array([x_new, y_new, theta_new, v_new, omega_new])
```

## Types of Control Systems

### Position Control

Position control aims to move a system to a desired position:

```python
class PositionController:
    def __init__(self, kp=10.0, ki=0.1, kd=0.5):
        self.pid_x = PIDController(kp, ki, kd)
        self.pid_y = PIDController(kp, ki, kd)
        self.pid_theta = PIDController(kp, ki, kd)
    
    def compute_control(self, desired_pose, current_pose):
        """Compute control for position and orientation."""
        dx = self.pid_x.compute(desired_pose[0], current_pose[0])
        dy = self.pid_y.compute(desired_pose[1], current_pose[1])
        dtheta = self.pid_theta.compute(desired_pose[2], current_pose[2])
        
        return np.array([dx, dy, dtheta])
```

### Force Control

Force control regulates the forces applied by the robot:

```python
class ForceController:
    def __init__(self, kp=1.0, ki=0.01, kd=0.1):
        self.pid = PIDController(kp, ki, kd)
    
    def compute_control(self, desired_force, measured_force):
        """Compute control to achieve desired force."""
        force_error = desired_force - measured_force
        return self.pid.compute(desired_force, measured_force)
```

## Trajectory Generation

Trajectory generation creates smooth paths for robot motion:

### Polynomial Trajectories

```python
class PolynomialTrajectory:
    def __init__(self, start_pos, end_pos, duration, start_vel=0, end_vel=0):
        self.start_pos = start_pos
        self.end_pos = end_pos
        self.duration = duration
        
        # Compute cubic polynomial coefficients
        # q(t) = a0 + a1*t + a2*t^2 + a3*t^3
        self.a0 = start_pos
        self.a1 = start_vel
        self.a2 = (3*(end_pos - start_pos) - (2*start_vel + end_vel)*duration) / (duration**2)
        self.a3 = (2*(start_pos - end_pos) + (start_vel + end_vel)*duration) / (duration**3)
    
    def position(self, t):
        """Get position at time t."""
        if t < 0:
            return self.start_pos
        elif t > self.duration:
            return self.end_pos
        else:
            return self.a0 + self.a1*t + self.a2*(t**2) + self.a3*(t**3)
    
    def velocity(self, t):
        """Get velocity at time t."""
        if t < 0 or t > self.duration:
            return 0
        else:
            return self.a1 + 2*self.a2*t + 3*self.a3*(t**2)
    
    def acceleration(self, t):
        """Get acceleration at time t."""
        if t < 0 or t > self.duration:
            return 0
        else:
            return 2*self.a2 + 6*self.a3*t
```

## Advanced Control Techniques

### Model Predictive Control (MPC)

MPC optimizes control actions over a finite horizon:

```python
import numpy as np
from scipy.optimize import minimize

class MPCController:
    def __init__(self, prediction_horizon=10, control_horizon=5):
        self.N = prediction_horizon
        self.M = control_horizon
    
    def compute_control(self, current_state, reference_trajectory, system_model):
        """Compute optimal control using MPC."""
        def cost_function(u_sequence):
            # Reshape control sequence
            u_sequence = u_sequence.reshape(self.M, -1)
            
            total_cost = 0
            state = current_state.copy()
            
            for k in range(self.N):
                # Apply control if within control horizon
                if k < self.M:
                    control = u_sequence[k]
                else:
                    control = u_sequence[-1]  # Hold last control
                
                # Predict next state
                state = system_model.update(state, control, dt=0.1)
                
                # Add tracking cost
                if k < len(reference_trajectory):
                    tracking_error = state - reference_trajectory[k]
                    total_cost += tracking_error @ tracking_error
            
            # Add control effort cost
            for u in u_sequence:
                total_cost += 0.1 * u @ u
            
            return total_cost
        
        # Initial guess for control sequence
        initial_u = np.zeros(self.M * system_model.control_dim)
        
        # Optimize control sequence
        result = minimize(cost_function, initial_u, method='SLSQP')
        
        # Return first control action
        optimal_controls = result.x.reshape(self.M, -1)
        return optimal_controls[0]
```

## Simulation Exercise

In this lesson's simulation, you will implement a PID controller to control a robot's movement to a target position.

## Summary

This lesson covered control systems in Physical AI, from basic PID control to advanced techniques like MPC. In the next lesson, we'll explore the integration of perception and control systems.