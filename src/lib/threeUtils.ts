// Utility functions for Three.js scenes

export function initThreeScene(container: HTMLDivElement) {
  // This function would initialize a Three.js scene
  // It's implemented in the ThreeScene component, but we can export utility functions here
  
  return {
    // Example utility functions that could be used in Three.js scenes
    createSphere: (radius: number, color: string) => {
      // This would create a sphere geometry and material
      // Implementation would require importing Three.js
    },
    
    createLight: (type: 'ambient' | 'directional', intensity: number) => {
      // This would create a light
      // Implementation would require importing Three.js
    },
    
    animate: (callback: () => void) => {
      // This would set up an animation loop
      // Implementation would require importing Three.js
    }
  };
}

// Helper function to dispose of Three.js resources
export function disposeThreeResources(renderer: any, scene: any) {
  if (renderer) {
    renderer.dispose();
  }
  
  if (scene) {
    // Dispose of geometries
    scene.traverse((object: any) => {
      if (object.geometry) {
        object.geometry.dispose();
      }
      
      if (object.material) {
        if (Array.isArray(object.material)) {
          object.material.forEach((material: any) => material.dispose());
        } else {
          object.material.dispose();
        }
      }
    });
  }
}

// Helper function to handle window resize for Three.js scenes
export function handleResize(camera: any, renderer: any, container: HTMLDivElement) {
  if (camera && renderer && container) {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  }
}