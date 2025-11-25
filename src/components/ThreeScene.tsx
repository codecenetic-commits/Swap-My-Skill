"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

// Define a custom type for our sphere objects
type AnimatedSphere = {
  mesh: THREE.Mesh;
  speed: number;
  direction: THREE.Vector3;
};

export default function ThreeScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(
      containerRef.current.clientWidth,
      containerRef.current.clientHeight
    );
    renderer.setClearColor(0x000000, 0); // Transparent background
    containerRef.current.appendChild(renderer.domElement);

    // Create floating spheres
    const spheres: AnimatedSphere[] = [];
    const sphereGroup = new THREE.Group();
    scene.add(sphereGroup);

    const colors = [
      new THREE.Color(0x3b82f6), // blue-500
      new THREE.Color(0x8b5cf6), // violet-500
      new THREE.Color(0xec4899), // pink-500
      new THREE.Color(0x06b6d4), // cyan-500
    ];

    for (let i = 0; i < 8; i++) {
      const geometry = new THREE.SphereGeometry(
        Math.random() * 0.5 + 0.3,
        32,
        32
      );
      const material = new THREE.MeshPhongMaterial({
        color: colors[Math.floor(Math.random() * colors.length)],
        transparent: true,
        opacity: 0.8,
        shininess: 100,
      });
      const sphere = new THREE.Mesh(geometry, material);
      
      // Position spheres in a 3D space
      sphere.position.set(
        (Math.random() - 0.5) * 5,
        (Math.random() - 0.5) * 5,
        (Math.random() - 0.5) * 5
      );
      
      spheres.push({
        mesh: sphere,
        speed: Math.random() * 0.02 + 0.01,
        direction: new THREE.Vector3(
          Math.random() - 0.5,
          Math.random() - 0.5,
          Math.random() - 0.5
        ).normalize(),
      });
      
      sphereGroup.add(sphere);
    }

    // Add ambient and directional light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    // Position camera
    camera.position.z = 5;

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current) return;
      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(
        containerRef.current.clientWidth,
        containerRef.current.clientHeight
      );
    };

    window.addEventListener("resize", handleResize);

    // Animation loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Rotate sphere group
      sphereGroup.rotation.x += 0.005;
      sphereGroup.rotation.y += 0.007;

      // Move spheres individually
      spheres.forEach((sphereObj) => {
        sphereObj.mesh.position.add(
          sphereObj.direction.clone().multiplyScalar(sphereObj.speed)
        );

        // Bounce off imaginary boundaries
        if (
          sphereObj.mesh.position.x > 2 ||
          sphereObj.mesh.position.x < -2
        ) {
          sphereObj.direction.x *= -1;
        }
        if (
          sphereObj.mesh.position.y > 2 ||
          sphereObj.mesh.position.y < -2
        ) {
          sphereObj.direction.y *= -1;
        }
        if (
          sphereObj.mesh.position.z > 2 ||
          sphereObj.mesh.position.z < -2
        ) {
          sphereObj.direction.z *= -1;
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    // Clean up
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      if (containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return <div ref={containerRef} className="w-full h-full" />;
}